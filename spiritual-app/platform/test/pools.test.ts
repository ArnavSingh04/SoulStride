import {strict as assert} from 'node:assert';
import {randomBytes,randomUUID} from 'node:crypto';
import {test} from 'node:test';
import {CompactEncrypt,CompactSign,exportSPKI,generateKeyPair} from 'jose';
import {fresh,member,date} from './fixture';
import {Meter,poolBalance} from '../meter';
import {CAP,cost,maximum} from '../pricing';
import {limits,type Limits} from '../limits';
import {checkIntegrity,integrityHash,type IntegrityConfig} from '../integrity';
import {api} from '../api';
import {digest,type DB} from '../db';

async function anonymous(db:DB,pool:'anonymous'|'preview',now:Date){
  const subject=randomUUID();
  await db.query('SELECT soul.create_anonymous($1,$2,$3,$4,$5)',[subject,digest(subject),pool,now,new Date(+now+86400000)]);
  return subject;
}

test('anonymous pools bound reset abuse; members keep their own ceiling; lost receipts stay counted',async t=>{
  const db=await fresh();t.after(()=>db.close());
  let now=date;
  const hold=cost(maximum.guide);
  const tuned:Limits={...limits({}),pool:{month:hold*3,day:hold*3,previewMonth:hold*2},inflightAnonymous:50};
  const meter=new Meter(db,()=>now,tuned);
  const [p1,p2,p3]=[await anonymous(db,'preview',now),await anonymous(db,'preview',now),await anonymous(db,'preview',now)];
  const [v1,v2]=[await anonymous(db,'anonymous',now),await anonymous(db,'anonymous',now)];
  const {subject:m}=await member(db);
  await db.exec('SET ROLE soul_api');
  const a=await meter.reserve(p1,'a','guide');
  const b=await meter.reserve(p2,'b','guide');
  // Each new install has its own A$10, but not its own pool.
  await assert.rejects(meter.reserve(p3,'c','guide'),{code:402});
  const c=await meter.reserve(v1,'c','guide');
  await assert.rejects(meter.reserve(v2,'d','guide'),{code:402});
  const invited=await meter.reserve(m,'m','guide');
  assert.equal((await poolBalance(db,now)).monthMicros,hold*3);
  // A hold that was never dispatched can be released at once.
  assert.equal(await meter.release(a),true);
  assert.equal(await meter.release(a),false);
  await meter.reserve(v2,'d','guide');
  // A dispatched hold whose receipt is lost stays counted after its deadline.
  await meter.send(b);
  assert.equal(await meter.release(b),false,'a dispatched hold cannot be released');
  now=new Date(+now+30000);
  assert.equal((await poolBalance(db,now)).monthMicros,hold);
  assert.equal((await meter.budget(p2)).heldMicros,hold);
  // A late receipt reconciles. The same receipt is idempotent, a different one is refused.
  const actual=await meter.settle(b,{input:100,output:10});
  assert.equal((await poolBalance(db,now)).monthMicros,actual);
  assert.equal(await meter.settle(b,{input:100,output:10}),actual);
  await assert.rejects(meter.settle(b,{input:101,output:10}),{code:409});
  await assert.rejects(meter.reserve(p2,'b','guide'),{code:409});
  assert.equal((await poolBalance(db,now)).inflight,0);
  void c;void invited;
  // The daily ceiling resets at UTC midnight; the monthly one at the month.
  const daily=new Meter(db,()=>now,{...tuned,pool:{month:hold*10,day:hold+actual,previewMonth:hold*10}});
  await daily.reserve(p3,'day1','guide');
  await assert.rejects(daily.reserve(v1,'day2','guide'),{code:402});
  now=new Date('2026-12-13T00:00:01Z');
  await daily.reserve(v1,'day2','guide');
  now=new Date('2027-01-01T00:00:01Z');
  assert.deepEqual(await poolBalance(db,now),{monthMicros:0,previewMicros:0,dayMicros:0,inflight:0});
});

test('concurrency caps, Live windows and request validation',async t=>{
  const db=await fresh();t.after(()=>db.close());
  const now=date;
  const one=cost({seconds:1});
  const meter=new Meter(db,()=>now,{...limits({}),inflightPerSubject:3,inflightAnonymous:4});
  const s1=await anonymous(db,'preview',now),s2=await anonymous(db,'preview',now);
  const {subject:m}=await member(db),{subject:x}=await member(db);
  await db.exec('SET ROLE soul_api');
  for(let i=0;i<3;i++)await meter.reserve(s1,'l'+i,'live',{seconds:1});
  await assert.rejects(meter.reserve(s1,'l3','live',{seconds:1}),{code:429});
  await meter.reserve(s2,'k0','live',{seconds:1});
  // Four anonymous holds in flight across the service: a fifth waits.
  await assert.rejects(meter.reserve(s2,'k1','live',{seconds:1}),{code:429});
  for(let i=0;i<3;i++)await meter.reserve(m,'m'+i,'live',{seconds:1});
  await assert.rejects(meter.reserve(m,'m3','live',{seconds:1}),{code:429});
  // Live holds the requested window only and settles in whole seconds.
  const live=await meter.reserve(x,'w','live',{seconds:5});
  assert.equal(live.deadline,now.valueOf()+15000);
  assert.equal((await meter.budget(x)).heldMicros,cost({seconds:5}));
  await meter.send(live);
  await assert.rejects(meter.settle(live,{seconds:6}),{code:409});
  await assert.rejects(meter.settle(live,{input:1,output:1}),{code:422});
  assert.equal(await meter.settle(live,{seconds:4}),cost({seconds:4}));
  for(const seconds of [0,16,1.5])await assert.rejects(meter.reserve(x,'bad'+seconds,'live',{seconds}),{code:422});
  await assert.rejects(meter.reserve(x,'g','guide',{seconds:5}),{code:422});
  assert.ok(one>0&&cost({seconds:15})<=CAP);
});

// Play Integrity verdicts are built with a locally generated key pair in the
// same JWE(A256KW, A256GCM) around JWS(ES256) shape that Play returns.
test('integrity verdicts admit Play installs and the signed preview, and refuse everything else',async t=>{
  const pkg='com.soulstride.spiritualapp.preview', now=date;
  const {publicKey,privateKey}=await generateKeyPair('ES256',{extractable:true});
  const aes=randomBytes(32);
  const config:IntegrityConfig={mode:'required',packageName:pkg,playCertificates:['PLAYCERT'],previewCertificates:['PREVIEWCERT'],
    decryptionKey:aes.toString('base64'),verificationKey:(await exportSPKI(publicKey)).replace(/-----[^-]+-----|\s/g,'')};
  const secret=randomBytes(32).toString('base64url');
  type V={requestDetails?:object;appIntegrity?:object;deviceIntegrity?:object};
  const verdict=(over:V={}):V=>({
    requestDetails:{requestPackageName:pkg,requestHash:integrityHash(secret),timestampMillis:String(now.valueOf())},
    appIntegrity:{appRecognitionVerdict:'PLAY_RECOGNIZED',packageName:pkg,certificateSha256Digest:['PLAYCERT'],versionCode:'121'},
    deviceIntegrity:{deviceRecognitionVerdict:['MEETS_DEVICE_INTEGRITY']},...over});
  const seal=async(v:object,key=privateKey)=>{
    const jws=await new CompactSign(new TextEncoder().encode(JSON.stringify(v))).setProtectedHeader({alg:'ES256'}).sign(key);
    return new CompactEncrypt(new TextEncoder().encode(jws)).setProtectedHeader({alg:'A256KW',enc:'A256GCM'}).encrypt(new Uint8Array(aes));
  };
  assert.equal(await checkIntegrity(config,await seal(verdict()),secret,now),'anonymous');
  const preview={appRecognitionVerdict:'UNRECOGNIZED_VERSION',packageName:pkg,certificateSha256Digest:['PREVIEWCERT']};
  assert.equal(await checkIntegrity(config,await seal(verdict({appIntegrity:preview})),secret,now),'anonymous');
  const other=await generateKeyPair('ES256');
  const refused:[string,Promise<string>][]=[
    ['re-signed sideload',seal(verdict({appIntegrity:{...preview,certificateSha256Digest:['SOMEONEELSE']}}))],
    ['Play build from another signer',seal(verdict({appIntegrity:{appRecognitionVerdict:'PLAY_RECOGNIZED',packageName:pkg,certificateSha256Digest:['X']}}))],
    ['another package',seal(verdict({appIntegrity:{appRecognitionVerdict:'PLAY_RECOGNIZED',packageName:'evil.app',certificateSha256Digest:['PLAYCERT']}}))],
    ['emulator or rooted device',seal(verdict({deviceIntegrity:{deviceRecognitionVerdict:['MEETS_BASIC_INTEGRITY']}}))],
    ['replayed for another secret',seal(verdict({requestDetails:{requestPackageName:pkg,requestHash:integrityHash('x'.repeat(43)),timestampMillis:String(now.valueOf())}}))],
    ['stale',seal(verdict({requestDetails:{requestPackageName:pkg,requestHash:integrityHash(secret),timestampMillis:String(now.valueOf()-600000)}}))],
    ['forged signature',seal(verdict(),other.privateKey)],
    ['not a token',Promise.resolve('a'.repeat(40))]
  ];
  for(const [name,token] of refused)await assert.rejects(checkIntegrity(config,await token,secret,now),{code:403},name);
  await assert.rejects(checkIntegrity(config,undefined,secret,now),{code:403});
  assert.equal(await checkIntegrity({...config,mode:'optional'},undefined,secret,now),'preview');
  await assert.rejects(checkIntegrity({...config,mode:'optional'},await refused[0][1],secret,now),{code:403});
  assert.equal(await checkIntegrity({...config,mode:'off'},undefined,secret,now),'preview');
  await assert.rejects(checkIntegrity({...config,decryptionKey:undefined},await seal(verdict()),secret,now),{code:403});
  // Through the API: a verified install joins the larger pool; required mode refuses others.
  const db=await fresh();t.after(()=>db.close());
  await db.exec('SET ROLE soul_api');
  const handle=api(db,async()=>{throw Error()},()=>now,undefined,{integrity:config,limits:limits({})});
  const register=(body:object)=>handle({method:'POST',path:'/v2/identity',ip:'192.0.2.1',body:JSON.stringify(body)});
  assert.equal((await register({secret:randomBytes(32).toString('base64url')})).statusCode,403);
  const ok=await register({secret,integrity:await seal(verdict())});
  assert.equal(ok.statusCode,200);
  await db.exec('RESET ROLE');
  const {rows:[row]}=await db.query<{pool:string}>('SELECT pool FROM soul.members WHERE subject=$1',[JSON.parse(ok.body).subject]);
  assert.equal(row.pool,'anonymous');
});
