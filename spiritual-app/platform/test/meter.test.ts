import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {fresh,member,date} from './fixture';
import {Meter} from '../meter';
import {CAP,cost,maximum,CARD} from '../pricing';
import type {DB} from '../db';

export async function race(db:DB) {
  const {subject}=await member(db);
  const meter=new Meter(db,()=>date);
  const left=cost(maximum.guide);
  await db.query(`INSERT INTO soul.usage VALUES
    ($1,'prior','live','2026-12',$2,$3,$3,'settled',$4,null)`,[subject,CARD.version,CAP-left,date]);
  const results=await Promise.allSettled(Array.from({length:12},(_,i)=>meter.reserve(subject,'g'+i,'guide')));
  assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
  const won=results.find(r=>r.status==='fulfilled')!.value;
  await assert.rejects(meter.reserve(subject,won.id,'guide'),{code:409});
  await assert.rejects(meter.reserve(subject,'more','live'),{code:402});
  await meter.send(won);
  await assert.rejects(meter.send(won),{code:409});
  const units={input:405,output:69};
  const amount=await meter.settle(won,units);
  assert.equal(amount,cost(units));
  assert.equal(await meter.settle(won,units),amount);
  await assert.rejects(meter.settle(won,{input:555,output:55}),{code:409});
  assert.equal((await meter.budget(subject)).spentMicros,CAP-left+amount);
  const audio=await meter.window(subject,'relay',async()=>1.05);
  assert.equal(audio,cost({seconds:2}));
  assert.equal((await meter.budget(subject)).spentMicros,CAP-left+amount+audio);
}
test('simultaneous requests contend for one remaining reservation, never bypass the shared limit',async t=>{
  const db=await fresh();t.after(()=>db.close());await race(db);
});
test('expiry, unknown provider result, latest possible reconciliation, new month and price expiry',async t=>{
  const db=await fresh();t.after(()=>db.close());
  let now=date;
  const meter=new Meter(db,()=>now);
  const {subject}=await member(db);
  const unstarted=await meter.reserve(subject,'held','guide');
  const inFlight=await meter.reserve(subject,'sent','live');
  await meter.send(inFlight);
  now=new Date(+date+30000);
  assert.equal((await meter.budget(subject)).heldMicros,cost(maximum.live));
  await assert.rejects(meter.send(unstarted),{code:409});
  await meter.settle(inFlight,{seconds:15});
  assert.equal((await meter.budget(subject)).heldMicros,0);
  const cap=await meter.budget(subject);assert.equal(cap.spentMicros,cost(maximum.live));
  now=new Date('2026-12-31T23:59:55.000Z');
  const cutoff=await meter.reserve(subject,'dec-end','live');
  assert.equal(cutoff.deadline,Date.parse(cap.resetAt));
  now=new Date(cap.resetAt);
  assert.equal((await meter.budget(subject)).spentMicros,0);
  await assert.rejects(meter.reserve(subject,'sent','live'),{code:409});
  now=new Date(CARD.expires);
  await assert.rejects(meter.reserve(subject,'stale','guide'),{code:503});
  assert.throws(()=>cost({seconds:16}));
  assert.throws(()=>cost({input:1,output:NaN}));
  assert.throws(()=>cost({input:301000,output:50}));
});
test('a paid relay is aborted at its server deadline',async t=>{
  const db=await fresh();t.after(()=>db.close());
  const {subject}=await member(db);
  const meter=new Meter(db,()=>new Date('2026-12-31T23:59:58.900Z'));
  let closed=false;
  const heartbeat=setInterval(()=>{},300);
  t.after(()=>clearInterval(heartbeat));
  await assert.rejects(meter.window(subject,'relay',async signal=>new Promise(()=>{
    signal.addEventListener('abort',()=>{closed=true});
  })),{code:408});
  assert.equal(closed,true);
});
