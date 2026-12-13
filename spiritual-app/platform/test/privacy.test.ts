import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import type {Provider} from '../provider';
import {fixture} from './integration';
import {date} from './fixture';

function gate() {
  let open!:()=>void;
  const wait=new Promise<void>(res=>{open=res});
  return {open,wait};
}
test('Guide deletion, consent and session changes defeat in-flight replies', {timeout:60000}, async t=>{
  let waiting=gate(), resume=gate(), now=date;
  const provider:Provider=async req=>{
    if(req.requestId.startsWith('pause')){
      waiting.open();
      await resume.wait;
    }
    return {complete:true,input:100,output:12,text:'Pause and listen before replying.'};
  };
  const {db,call}=await fixture(provider,()=>now);
  t.after(()=>db.close());
  let n=0;
  const ask=(threadId:string,pause=false)=>{
    now=new Date(+now+61000);
    const requestId=(pause?'pause':'now')+(++n);
    return call('POST','/v1/guide',{requestId,threadId,question:'I envy my friend',locale:'en',stage:'adult',remember:true});
  };
  const get=async(id:string)=>JSON.parse((await call('GET','/v1/guide/'+id)).body).history;
  const pause=async(id:string)=>{
    waiting=gate();resume=gate();
    const pending=ask(id,true);
    await Promise.race([waiting.wait,pending.then(r=>{throw Error('Turn ended early '+r.statusCode)})]);
    return async()=>{resume.open();return pending};
  };
  const change=async(sql:string)=>{
    await db.exec('RESET ROLE');
    try{await db.exec("UPDATE soul.members SET "+sql+" WHERE subject=(SELECT subject FROM soul.usage WHERE request_id='now1')")}
    finally{await db.exec('SET ROLE soul_api')}
  };
  const blocked=async(release:()=>Promise<{statusCode:number;body:string}>)=>{
    const r=await release();
    assert.doesNotMatch(r.body,/Pause and listen|jp\.292/);
    assert.ok([401,409].includes(r.statusCode)||JSON.parse(r.body).status==='unavailable');
  };
  const remove=async(id:string)=>{
    assert.equal((await call('DELETE','/v1/guide/'+id)).statusCode,200);
    assert.deepEqual(await get(id),[]);
  };
  assert.equal((await ask('temp')).statusCode,200);
  assert.equal((await get('temp')).length,1);
  const pending=await pause('temp');
  await remove('temp');
  await blocked(pending);
  assert.deepEqual(await get('temp'),[]);
  const first=await pause('fresh');
  await remove('fresh');
  assert.equal((await ask('fresh')).statusCode,200);
  await blocked(first);
  assert.equal((await get('fresh')).length,1);
  const disabled=await pause('fresh');
  await change('cloud=false');
  assert.deepEqual(await get('fresh'),[]);
  await change('cloud=true');
  await blocked(disabled);
  assert.deepEqual(await get('fresh'),[]);
  const managed=await pause('child');
  await change('managed=true');
  await blocked(managed);
  await change('managed=false');
  assert.deepEqual(await get('child'),[]);
  const revoked=await pause('revoked');
  await change('active=false');
  await blocked(revoked);
  await change('active=true');
  assert.deepEqual(await get('revoked'),[]);
  const loggedOut=await pause('expired');
  await call('DELETE','/v1/session');
  await blocked(loggedOut);
  assert.equal((await call('GET','/v1/guide/expired')).statusCode,401);
  assert.equal((await db.query("SELECT * FROM soul.threads WHERE thread='expired' AND history IS NOT NULL")).rows.length,0);
  const usage=await db.query("SELECT status FROM soul.usage WHERE request_id LIKE 'pause%'");
  assert.equal(usage.rows.length,6);
  assert.ok(usage.rows.every(r=>(r as {status:string}).status==='settled'));
});

test('expired threads lose the previous context and cannot accept a stale reply',async t=>{
  let now=date;
  const {db,call}=await fixture(async()=>({complete:true,input:90,output:10,text:'Listen before speaking.'}),()=>now);
  t.after(()=>db.close());
  const ask=(requestId:string,question:string)=>call('POST','/v1/guide',{
    requestId,threadId:'expiry',question,locale:'en',stage:'adult',remember:true
  });
  const thread=async()=>(await db.query<{generation:string;anchor:string;history:unknown}>(
    "SELECT generation,anchor,history FROM soul.threads WHERE thread='expiry'"
  )).rows[0];
  assert.equal(JSON.parse((await ask('first','I envy my friend')).body).status,'ok');
  const before=await thread();
  assert.equal(before.anchor,'jp.292');
  await db.query("UPDATE soul.threads SET expires=$1 WHERE thread='expiry'",[now]);
  now=new Date(+now+1000);
  assert.equal(JSON.parse((await ask('next','Tell me more')).body).status,'uncertain');
  const after=await thread();
  assert.notEqual(after.generation,before.generation);
  assert.equal(after.anchor,'');
  assert.equal(after.history,null);
});
