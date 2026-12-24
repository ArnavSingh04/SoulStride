import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {liveCapability,liveFlag,liveWindow,type LiveAccess,type LiveSubject,type LiveDeps} from '../live';
import {audioEvent,decodeEvent,presign,type Recogniser} from '../transcribe';
import {cost,CAP} from '../pricing';
import {Denied} from '../db';

// A stub of the access owner's interface (platform/LIVE-INTERFACE.md) with an
// in-memory ledger, until the access branch is merged.
function stub(overrides:Partial<LiveSubject>={}){
  const calls:string[]=[];
  const held=new Map<string,number>(),used=new Set<string>();
  let revoked=false,spent=0;
  const access:LiveAccess={
    limits:{windowSeconds:6,sessionSeconds:3600,concurrentSessions:1,windowsPerMinute:20},
    async subject(bearer){
      calls.push('subject');
      if(bearer!=='Bearer ok')throw new Denied(401);
      return {subject:'s1',managed:false,adult:true,cloudAudio:!revoked,...overrides};
    },
    async reserve(_s,w){
      calls.push('reserve:'+w.seconds);
      const id=`live:${w.session}:${w.seq}`;
      if(used.has(id))throw new Denied(409);
      used.add(id);
      const amount=cost({seconds:w.seconds});
      if(spent+amount>CAP)throw new Denied(402);
      held.set(id,amount);
      return {subject:'s1',id,deadline:Date.now()+15000};
    },
    async settle(lease,seconds){calls.push('settle:'+seconds);const a=cost({seconds});spent+=a;held.delete(lease.id);return a},
    async release(lease){calls.push('release');held.delete(lease.id)},
    async revoke(){calls.push('revoke');revoked=true}
  };
  return {access,calls,spent:()=>spent,setSpent:(n:number)=>{spent=n}};
}
function speech(seconds:number){
  const pcm=Buffer.alloc(seconds*32000);
  for(let i=0;i<pcm.length/2;i++)pcm.writeInt16LE(Math.round(8000*Math.sin(i/7)),2*i);
  return pcm;
}
const words='ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ';
function recogniser(log:string[],fail?:'before'|'after'):Recogniser{
  return {async recognise(pcm){
    log.push('provider:'+pcm.length);
    if(fail)throw Object.assign(Error('provider'),{connected:fail==='after'});
    return {text:words,audioSeconds:pcm.length/32000};
  }};
}
const now=new Date('2026-12-27T01:00:00Z');
const input={bearer:'Bearer ok',session:'abcdefghijklmnop',seq:'0',rate:'16000'};

test('disabled by default: unavailable without authenticating, reserving or calling a provider',async()=>{
  assert.equal(liveFlag({}),false);
  assert.equal(liveFlag({SS_LIVE_CLOUD:'on'}),false);
  assert.equal(liveFlag({SS_LIVE_CLOUD:'transcribe'}),true);
  const {access,calls}=stub(),log:string[]=[];
  const deps:LiveDeps={enabled:false,access,recogniser:recogniser(log)};
  assert.deepEqual(liveCapability(deps),{cloud:'unavailable',windowSeconds:0,sessionSeconds:0,sampleRate:16000});
  const r=await liveWindow(deps,{...input,bytes:speech(5)},now);
  assert.equal(r.statusCode,503);
  assert.deepEqual(JSON.parse(r.body),{error:'unavailable'});
  assert.deepEqual(calls,[]);assert.deepEqual(log,[]);
  assert.equal(liveCapability({enabled:true}).cloud,'unavailable');
});

test('enabled: one window is authorised, reserved, transcribed once and settled',async()=>{
  const {access,calls}=stub(),log:string[]=[];
  const deps={enabled:true,access,recogniser:recogniser(log)};
  assert.equal(liveCapability(deps).cloud,'available');
  const r=await liveWindow(deps,{...input,bytes:speech(5)},now);
  assert.equal(r.statusCode,200);
  assert.deepEqual(JSON.parse(r.body),{cue:words,seconds:5,charged:true});
  assert.deepEqual(calls,['subject','reserve:5','settle:5']);
  assert.deepEqual(log,['provider:160000']);
  // The same window cannot be charged twice, and a refused duplicate never reaches the provider.
  const again=await liveWindow(deps,{...input,bytes:speech(5)},now);
  assert.equal(again.statusCode,409);
  assert.deepEqual(log,['provider:160000']);
  // A conservative minimum, if AWS ever bills one, is applied at settlement.
  const min=stub();
  await liveWindow({...deps,access:min.access,minimumSeconds:15},{...input,seq:'1',bytes:speech(5)},now);
  assert.deepEqual(min.calls,['subject','reserve:5','settle:15']);
});

test('refusals happen before any reservation or provider call',async()=>{
  const log:string[]=[];
  for(const [who,code] of [[{managed:true},403],[{adult:false},403],[{cloudAudio:false},403]] as const){
    const {access,calls}=stub(who);
    const r=await liveWindow({enabled:true,access,recogniser:recogniser(log)},{...input,bytes:speech(5)},now);
    assert.equal(r.statusCode,code);
    assert.deepEqual(calls,['subject']);
  }
  const {access,calls}=stub();
  const deps={enabled:true,access,recogniser:recogniser(log)};
  assert.equal((await liveWindow(deps,{...input,bearer:undefined,bytes:speech(5)},now)).statusCode,401);
  for(const bad of [{session:'short'},{seq:'-1'},{rate:'44100'},{bytes:Buffer.alloc(3)},{bytes:Buffer.alloc(32001)}])
    assert.equal((await liveWindow(deps,{...input,bytes:speech(5),...bad},now)).statusCode,400);
  assert.equal((await liveWindow(deps,{...input,bytes:speech(7)},now)).statusCode,413);
  // Silence is answered without spending anything.
  const quiet=await liveWindow(deps,{...input,bytes:Buffer.alloc(160000)},now);
  assert.deepEqual(JSON.parse(quiet.body),{cue:'',seconds:0,charged:false});
  assert.ok(calls.every(c=>c==='subject'));
  assert.deepEqual(log,[]);
});

test('exhausted funds, duplicates and revocation stop spending; failures never retry',async()=>{
  const s=stub(),log:string[]=[];
  const deps={enabled:true,access:s.access,recogniser:recogniser(log)};
  s.setSpent(CAP-cost({seconds:2}));
  const limit=await liveWindow(deps,{...input,bytes:speech(5)},now);
  assert.equal(limit.statusCode,402);
  assert.deepEqual(JSON.parse(limit.body),{error:'limit'});
  assert.deepEqual(log,[]);
  s.setSpent(0);
  await s.access.revoke('s1');
  assert.equal((await liveWindow(deps,{...input,seq:'2',bytes:speech(5)},now)).statusCode,403);
  const before=stub(),after=stub(),l2:string[]=[];
  const r1=await liveWindow({enabled:true,access:before.access,recogniser:recogniser(l2,'before')},{...input,bytes:speech(5)},now);
  const r2=await liveWindow({enabled:true,access:after.access,recogniser:recogniser(l2,'after')},{...input,bytes:speech(5)},now);
  assert.equal(r1.statusCode,503);assert.equal(r2.statusCode,503);
  assert.deepEqual(before.calls,['subject','reserve:5','release']);
  assert.deepEqual(after.calls,['subject','reserve:5','settle:5']);
  assert.equal(l2.length,2);
  for(const r of [r1,r2,limit])assert.ok(!r.body.includes('ਸਚ'));
});

test('no audio or words reach the console',async t=>{
  const seen:string[]=[];
  for(const k of ['log','info','warn','error'] as const)t.mock.method(console,k,(...a:unknown[])=>{seen.push(a.join(' '))});
  const {access}=stub();
  await liveWindow({enabled:true,access,recogniser:recogniser([])},{...input,bytes:speech(5)},now);
  await liveWindow({enabled:true,access,recogniser:recogniser([],'after')},{...input,seq:'3',bytes:speech(5)},now);
  assert.deepEqual(seen,[]);
});

test('Transcribe event framing round-trips with valid CRCs and rejects corruption',()=>{
  const pcm=speech(1).subarray(0,3200);
  const frame=audioEvent(pcm);
  const decoded=decodeEvent(frame);
  assert.deepEqual(decoded.headers,{':content-type':'application/octet-stream',':event-type':'AudioEvent',':message-type':'event'});
  assert.ok(decoded.payload.equals(pcm));
  const broken=Buffer.from(frame);broken[20]^=1;
  assert.throws(()=>decodeEvent(broken),/Corrupt/);
  assert.equal(decodeEvent(audioEvent(Buffer.alloc(0))).payload.length,0);
});

test('presigned URL is server-side, short-lived and scoped to pa-IN streaming',()=>{
  const url=new URL(presign({accessKeyId:'AKIDEXAMPLE',secretAccessKey:'secret',sessionToken:'token'},
    {region:'ap-southeast-2',language:'pa-IN',sampleRate:16000,now:new Date('2026-12-24T03:00:00Z')}));
  assert.equal(url.host,'transcribestreaming.ap-southeast-2.amazonaws.com:8443');
  assert.equal(url.pathname,'/stream-transcription-websocket');
  assert.equal(url.searchParams.get('language-code'),'pa-IN');
  assert.equal(url.searchParams.get('X-Amz-Expires'),'60');
  assert.equal(url.searchParams.get('X-Amz-Credential'),'AKIDEXAMPLE/20261224/ap-southeast-2/transcribe/aws4_request');
  assert.match(url.searchParams.get('X-Amz-Signature')!,/^[0-9a-f]{64}$/);
});

test('Sunday cost of contiguous 5 s windows under the shared A$10 ceiling',()=>{
  const window=cost({seconds:5});
  assert.equal(window,1412);
  const hour=720*window;
  assert.equal(hour,1016640);
  assert.ok(4*hour<CAP&&5*hour<CAP);
  assert.equal(Math.round(4*hour/1e4)/100,4.07);
  assert.equal(Math.round(5*hour/1e4)/100,5.08);
  // If AWS billed a 15 s minimum per request, five Sundays would exceed the ceiling.
  assert.ok(5*720*cost({seconds:15})>CAP);
});
