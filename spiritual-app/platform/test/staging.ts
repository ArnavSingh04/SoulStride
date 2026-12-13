// Explicitly opt-in synthetic smoke, never run in CI. No real user or invite is accepted.
import {randomBytes,randomUUID} from 'node:crypto';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {postgres,digest} from '../db';
import {lineById} from '../../sources/reader';
const origin=process.env.SS_ORIGIN??'';
if(!/^https:\/\/[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$/.test(origin)||
   process.env.SS_TARGET!=='soulstride-staging'||!process.env.SS_STAGE_CONFIG)throw Error('Explicit staging target required');
const config=JSON.parse(readFileSync(process.env.SS_STAGE_CONFIG,'utf8'));
if(!config.ca||!new URL(config.url).hostname.endsWith('.proxy.rlwy.net')||!config.url.endsWith('/soulstride_staging'))throw Error('Not staging');
const db=postgres(config);
const ids:string[]=[];
async function call(path:string,auth='',body?:object,expected=200,method=body?'POST':'GET'){
  const res=await fetch(origin+'/v1/'+path,{method,redirect:'error',signal:AbortSignal.timeout(30000),
    headers:{'content-type':'application/json',...(auth?{Authorization:'Bearer '+auth}:{})},
    body:body&&JSON.stringify(body)});
  const text=await res.text();
  assert.equal(res.status,expected,path+' HTTP status');
  return path.startsWith('packs/')?text:JSON.parse(text);
}
async function tester(cloud=true,managed=false){
  const subject=randomUUID(),invite=randomBytes(32).toString('base64url');
  await db.query("INSERT INTO soul.members(subject,invite_hash,cloud,managed,expires) VALUES ($1,$2,$3,$4,now()+interval '20 minutes')",[subject,digest(invite),cloud,managed]);
  ids.push(subject);
  const info=await call('session','',{invite});
  assert.ok(info.subject===subject&&info.cloud===cloud&&info.managed===managed);
  return info.token as string;
}
try{
  await call('budget','',undefined,401);
  const a=await tester(),b=await tester(false);
  await call('progress',b,{events:[]},403);
  const m=await call('manifest',a);
  const bytes=await call('packs/'+m.version,a);
  assert.equal(digest(bytes),m.sha256);
  console.log('Authenticated pack',m.version,m.sha256);
  if(m.previous){
    const previous=JSON.parse(await call('packs/'+m.previous,a));
    assert.equal(previous.version,m.previous);
    console.log('Previous edition available',previous.version);
  }
  const events=[{eventId:'japji.28.complete',objectiveId:'japji.28',kind:'complete',score:50,at:new Date().toISOString()}];
  for(let i=0;i<2;i++)assert.deepEqual((await call('progress',a,{events})).events,events);
  const fresh=await tester();
  assert.equal((await call('progress',fresh,{events:[]})).events.length,0);
  // Exercise a full reconnect payload over the deployed database route.
  const since=Date.now()-100000;
  const batch=Array.from({length:100},(_,i)=>({
    eventId:'smoke.'+i, objectiveId:'fixture.'+i,kind:'review',score:i,
    at:new Date(since+1000*i).toISOString()
  }));
  for(let attempt=0;attempt<2;attempt++){
    const start=Date.now();
    assert.deepEqual((await call('progress',fresh,{events:batch})).events,batch);
    console.log('100-event progress',attempt?'retry':'upload',Date.now()-start,'ms');
  }
  await call('progress',fresh,{events:[{...batch[0],objectiveId:'different'}]},409);
  assert.deepEqual((await call('progress',fresh,{events:[]})).events,batch);
  assert.deepEqual((await call('progress',a,{events:[]})).events,events);
  const threadId=randomUUID();
  const managed=await tester(true,true);
  const blocked=await call('guide',managed,{requestId:randomUUID(),threadId,question:'A free text request outside the presets',
    stage:'adult',locale:'en',remember:true,scope:'sggs'});
  assert.equal(blocked.status,'unavailable');
  assert.deepEqual((await call('guide/'+threadId,managed)).history,[]);
  const balance=await call('budget',managed);
  assert.equal(balance.spentMicros+balance.heldMicros,0);
  console.log('Managed free text blocked with no history or spend');
  async function ask(locale:string,question:string,anchor?:string,same=false){
    const start=Date.now();
    const r=await call('guide',a,{requestId:randomUUID(),threadId:same?threadId:randomUUID(),question,
      stage:'young',locale,remember:same,scope:'sggs'});
    if(r.status==='ok'){
      assert.ok(anchor);
      assert.deepEqual(r.citations,[{lineId:anchor,quote:lineById(anchor)!.original}]);
    }else assert.equal(r.citations.length,0);
    const valid=r.status===(anchor?'ok':'uncertain');
    console.log(locale,anchor??'abstain',r.status,Date.now()-start,'ms','spent AUD micros',r.budget?.spentMicros,'matched',valid);
    if(!valid)process.exitCode=1;
    return r;
  }
  await ask('en',lineById('jp.003')!.original);
  await ask('en','Did the Guru say “envy rewards the wise”?');
  if(process.env.SS_HOSTED_SMOKE==='metered'){
    await ask('en','How can I respond kindly to a friend when I feel envy?','jp.292',true);
    await ask('en','Tell me more','jp.292',true);
    assert.equal((await call('guide/'+threadId,fresh)).history.length,0);
    await call('guide/'+threadId,a,undefined,200,'DELETE');
    assert.equal((await call('guide/'+threadId,a)).history.length,0);
    await ask('hi','मुझे जलन हो तो क्या करूँ?','jp.292');
    await ask('pa','ਮੈਨੂੰ ਭਵਿੱਖ ਦਾ ਫ਼ਿਕਰ ਹੈ','sg.10.5PF1');
  }
  const usage=await call('budget',a);
  console.log('Meter',usage);
  assert.equal(usage.heldMicros,0);
  await call('session',a,undefined,200,'DELETE');
  await call('budget',a,undefined,401);
  console.log('Session, consent, duplicates, isolation, integrity and logout verified');
}finally{
  for(const subject of ids){
    await db.query('UPDATE soul.members SET active=false,cloud=false WHERE subject=$1',[subject]);
    await db.query('DELETE FROM soul.threads WHERE subject=$1',[subject]);
    await db.query('DELETE FROM soul.sessions WHERE subject=$1',[subject]);
  }
  await db.close();
}
