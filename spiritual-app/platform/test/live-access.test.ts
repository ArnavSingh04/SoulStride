import {strict as assert} from 'node:assert';
import {randomBytes} from 'node:crypto';
import {test} from 'node:test';
import {fresh,member,date} from './fixture';
import {api} from '../api';
import {integrityConfig} from '../integrity';
import {limits} from '../limits';
import {liveAccess} from '../live-access';
import {Meter} from '../meter';
import {CAP,CARD,cost} from '../pricing';

async function setup(clock:()=>Date){
  const db=await fresh();
  const adult=await member(db),child=await member(db,true,true);
  await db.exec('SET ROLE soul_api');
  const access=liveAccess(db,limits({}));
  const windows:unknown[]=[];
  const handle=api(db,async()=>{throw Error('no Guide')},clock,undefined,{integrity:integrityConfig({SS_INTEGRITY:'optional'}),limits:limits({}),
    live:{capability:()=>({cloud:'available'}),window:async(input)=>{windows.push(input);return {statusCode:200,body:'{"cue":"","seconds":0,"charged":false}'}}}});
  const call=async(method:string,path:string,body?:unknown,token?:string)=>{
    const r=await handle({method,path,ip:'192.0.2.50',bearer:token&&'Bearer '+token,body:body===undefined?undefined:JSON.stringify(body)});
    return {status:r.statusCode,json:JSON.parse(r.body)};
  };
  const session=async(invite:string)=>(await call('POST','/v1/session',{invite})).json.token as string;
  const owner=async<T>(fn:()=>Promise<T>)=>{await db.exec('RESET ROLE');try{return await fn()}finally{await db.exec('SET ROLE soul_api')}};
  return {db,access,call,session,adult,child,handle,windows,owner};
}
const id=()=>randomBytes(16).toString('base64url');

test('cloud audio needs its own consent, an adult and no managed profile; every window is reserved first',async t=>{
  let now=date;
  const {db,access,call,session,adult,child}=await setup(()=>now);
  t.after(()=>db.close());
  const anon=(await call('POST','/v2/identity',{secret:randomBytes(32).toString('base64url')})).json.token as string;
  const member=await session(adult.invite),kid=await session(child.invite);
  for(const token of [anon,member,kid]){
    const who=await access.subject('Bearer '+token,now);
    assert.equal(who.cloudAudio,false);
    await assert.rejects(access.reserve(who,{session:id(),seq:0,seconds:5},now),{code:403});
  }
  await assert.rejects(access.subject(undefined,now),{code:401});
  assert.equal((await call('POST','/v2/live/consent',{version:1,allow:true},anon)).status,403);
  assert.equal((await call('POST','/v2/live/consent',{version:1,allow:true,adult:true},kid)).status,403);
  assert.equal((await call('POST','/v2/live/consent',{version:1,allow:true,adult:true},anon)).json.allow,true);
  assert.equal((await call('POST','/v2/live/consent',{version:1,allow:true},member)).json.allow,true);
  // Guide consent is separate and untouched.
  assert.equal((await call('GET','/v2/consent',undefined,anon)).json.allow,false);
  const who=await access.subject('Bearer '+anon,now);
  assert.deepEqual({...who,subject:undefined},{subject:undefined,managed:false,adult:true,cloudAudio:true});
  const s1=id();
  const lease=await access.reserve(who,{session:s1,seq:0,seconds:5},now);
  assert.equal(lease.id,'live:'+s1+':0');
  assert.equal(lease.deadline,now.valueOf()+15000);
  const row=(await db.query<{status:string;hold:number;pool:string}>('SELECT status,hold,pool FROM soul.usage WHERE request_id=$1',[lease.id])).rows[0];
  assert.deepEqual(row,{status:'sent',hold:cost({seconds:5}),pool:'preview'});
  assert.equal(await access.settle(lease,4),cost({seconds:4}));
  assert.equal(await access.settle(lease,4),cost({seconds:4}),'idempotent');
  await assert.rejects(access.settle(lease,3),{code:409});
  await assert.rejects(access.reserve(who,{session:s1,seq:0,seconds:5},now),{code:409});
  for(const bad of [{session:'short',seq:1,seconds:5},{session:s1,seq:-1,seconds:5},{session:s1,seq:1,seconds:7},{session:s1,seq:1,seconds:0}])
    await assert.rejects(access.reserve(who,bad,now));
  // Provably never sent: the hold is dropped. Otherwise it stays counted.
  const unsent=await access.reserve(who,{session:s1,seq:1,seconds:5},now);
  await access.release(unsent);
  const lost=await access.reserve(who,{session:s1,seq:2,seconds:5},now);
  now=new Date(lost.deadline+1);
  const budget=await new Meter(db,()=>now).budget(who.subject);
  assert.equal(budget.heldMicros,cost({seconds:5}),'a lost receipt stays reserved after its deadline');
  assert.equal(budget.spentMicros,cost({seconds:4}));
  assert.equal(await access.settle(lost,5),cost({seconds:5}),'a late receipt still reconciles');
  assert.equal(CARD.minimumSeconds,0);
});

test('one session at a time, one hour each, a per-minute window limit, and revocation',async t=>{
  let now=date;
  const {db,access,call,session,adult,owner}=await setup(()=>now);
  t.after(()=>db.close());
  const token=await session(adult.invite);
  await call('POST','/v2/live/consent',{version:1,allow:true},token);
  const who=await access.subject('Bearer '+token,now);
  const first=id(),second=id();
  await access.reserve(who,{session:first,seq:0,seconds:5},now);
  await assert.rejects(access.reserve(who,{session:second,seq:0,seconds:5},now),{code:403});
  now=new Date(+now+16000);
  await access.reserve(who,{session:second,seq:0,seconds:5},now);
  // The first window of a session starts its hour.
  now=new Date(+now+3600000-1);
  await access.reserve(who,{session:second,seq:1,seconds:5},now);
  now=new Date(+now+1);
  await assert.rejects(access.reserve(who,{session:second,seq:2,seconds:5},now),{code:403});
  // Twenty windows a minute per subject.
  now=new Date(Math.ceil(+now/60000)*60000);
  for(let i=0;i<20;i++)await access.subject('Bearer '+token,now).catch(()=>undefined);
  await assert.rejects(access.subject('Bearer '+token,now),{code:429});
  now=new Date(+now+60000);
  // Revocation refuses the next window and clears sessions.
  await access.revoke(who.subject);
  assert.equal((await access.subject('Bearer '+token,now)).cloudAudio,false);
  await assert.rejects(access.reserve(who,{session:id(),seq:0,seconds:5},now),{code:403});
  assert.equal((await call('GET','/v2/live/consent',undefined,token)).json.allow,false);
  // A profile change to managed by the operator also revokes cloud audio.
  await call('POST','/v2/live/consent',{version:1,allow:true},token);
  await owner(()=>db.query('UPDATE soul.members SET managed=true WHERE subject=$1',[who.subject]));
  await owner(()=>db.query('UPDATE soul.members SET managed=false WHERE subject=$1',[who.subject]));
  assert.equal((await call('GET','/v2/live/consent',undefined,token)).json.allow,false);
  // Deletion removes Live consent and sessions too.
  await call('POST','/v2/live/consent',{version:1,allow:true},token);
  await access.reserve(who,{session:id(),seq:0,seconds:5},now);
  assert.equal((await call('DELETE','/v2/account',{confirm:'delete'},token)).status,200);
  for(const table of ['live_consent','live_sessions'])
    assert.equal((await db.query(`SELECT 1 FROM soul.${table} WHERE subject=$1`,[who.subject])).rows.length,0,table);
});

test('Guide and Live share one ceiling; the binary window route is dispatched before the JSON limit',async t=>{
  const now=date;
  const {db,access,call,session,adult,handle,windows}=await setup(()=>now);
  t.after(()=>db.close());
  const token=await session(adult.invite);
  await call('POST','/v2/live/consent',{version:1,allow:true},token);
  const who=await access.subject('Bearer '+token,now);
  await db.exec('RESET ROLE');
  await db.query(`INSERT INTO soul.usage(subject,request_id,service,month,price_version,hold,actual,status,deadline)
    VALUES($1,'guide-spent','guide','2026-12',$2,$3,$3,'settled',$4)`,[who.subject,CARD.version,CAP-cost({seconds:5})+1,now]);
  await db.exec('SET ROLE soul_api');
  await assert.rejects(access.reserve(who,{session:id(),seq:0,seconds:5},now),{code:402});
  await access.reserve(who,{session:id(),seq:0,seconds:4},now);
  const pcm=Buffer.alloc(40000);
  const r=await handle({method:'POST',path:'/v2/live/window',ip:'192.0.2.9',bearer:'Bearer '+token,bytes:pcm,
    headers:{'x-live-session':'abcdefghijklmnop','x-live-seq':'3','x-live-rate':'16000'}});
  assert.equal(r.statusCode,200);assert.equal(r.headers['cache-control'],'no-store');
  assert.deepEqual(windows,[{bearer:'Bearer '+token,bytes:pcm,session:'abcdefghijklmnop',seq:'3',rate:'16000'}]);
  const bare=api(db,async()=>{throw Error()},()=>now);
  assert.equal((await bare({method:'POST',path:'/v2/live/window',ip:'x',bytes:pcm})).statusCode,503);
  assert.equal(JSON.parse((await bare({method:'GET',path:'/v2/live',ip:'x'})).body).cloud,'unavailable');
});
