import {strict as assert} from 'node:assert';
import {randomBytes} from 'node:crypto';
import {test} from 'node:test';
import {fresh,member,date} from './fixture';
import {seed,published} from '../indexer';
import {api} from '../api';
import {integrityConfig} from '../integrity';
import {CEILINGS,limits,type Limits} from '../limits';
import {pruneAccess} from '../identity';
import {openReports,resolveReport} from '../reports';
import type {Provider} from '../provider';
import type {DB} from '../db';

const secret=()=>randomBytes(32).toString('base64url');
type Reply={statusCode:number;body:string};
const json=(r:Reply)=>JSON.parse(r.body);
const allow={version:2,allow:true,parent:false,adult:true};
const ask=(requestId:string,extra:object={})=>({requestId,threadId:'t-'+requestId,question:'I envy my friend',locale:'en',stage:'adult',...extra});

async function setup(provider:Provider,clock:()=>Date,tuned:Partial<Limits>={}){
  const db=await fresh();
  await seed(db,await published());
  const adult=await member(db), child=await member(db,true,true);
  await db.exec('SET ROLE soul_api');
  const handle=api(db,provider,clock,undefined,{integrity:integrityConfig({SS_INTEGRITY:'optional'}),limits:{...limits({}),...tuned}});
  const call=(method:string,path:string,body?:unknown,token?:string,ip='198.51.100.7'):Promise<Reply>=>handle({method,path,ip,
    bearer:token&&'Bearer '+token,body:body===undefined?undefined:JSON.stringify(body)});
  const identity=async(value=secret(),ip?:string)=>{
    const r=await call('POST','/v2/identity',{secret:value},undefined,ip);
    assert.equal(r.statusCode,200,r.body);
    return {...json(r),secret:value} as {token:string;subject:string;expiresAt:string;anonymous:boolean;managed:boolean;cloud:boolean;secret:string};
  };
  const owner=async<T>(fn:()=>Promise<T>)=>{
    await db.exec('RESET ROLE');
    try{return await fn()}finally{await db.exec('SET ROLE soul_api')}
  };
  return {db,call,identity,owner,adult,child};
}
const count=async(db:DB,sql:string,args:unknown[]=[])=>Number((await db.query(sql,args)).rows[0].n);

test('a fresh install consents and asks immediately, with no invitation, history or child access',{timeout:120000},async t=>{
  let now=date,calls=0;
  const {db,call,identity}=await setup(async()=>{calls++;return {complete:true,input:100,output:12,text:'Pause and listen before replying.'}},()=>now);
  t.after(()=>db.close());
  const me=await identity();
  assert.equal(me.anonymous,true);assert.equal(me.managed,false);assert.equal(me.cloud,true);
  assert.equal(Date.parse(me.expiresAt)-now.valueOf(),CEILINGS.bearerSeconds*1000);
  assert.equal(json(await call('GET','/v2/consent',undefined,me.token)).allow,false);
  assert.equal((await call('POST','/v2/guide',ask('before'),me.token)).statusCode,403);
  // An adult statement is required. An anonymous identity has no parent path.
  assert.equal((await call('POST','/v2/consent',{...allow,adult:undefined},me.token)).statusCode,403);
  assert.equal((await call('POST','/v2/consent',{...allow,parent:true},me.token)).statusCode,403);
  assert.equal(json(await call('POST','/v2/consent',allow,me.token)).allow,true);
  const first=await call('POST','/v2/guide',ask('first',{remember:true}),me.token);
  assert.equal(first.statusCode,200);
  assert.equal(json(first).status,'ok');
  assert.equal(json(first).citations[0].lineId,'jp.292');
  assert.equal(calls,1);
  // Saved history is never kept for an anonymous identity, even on request.
  assert.equal((await db.query<{history:unknown}>("SELECT history FROM soul.threads WHERE thread='t-first'")).rows[0].history,null);
  assert.deepEqual(json(await call('GET','/v1/guide/t-first',undefined,me.token)).history,[]);
  const usage=(await db.query<{pool:string;reserved:unknown;status:string}>("SELECT pool,reserved,status FROM soul.usage WHERE request_id='first'")).rows[0];
  assert.equal(usage.pool,'preview');assert.equal(usage.status,'settled');assert.ok(usage.reserved);
  // Restricted stages fail before any thread, hold or provider call.
  for(const stage of ['teen','child']){
    assert.equal((await call('POST','/v2/guide',ask('r-'+stage,{stage}),me.token)).statusCode,403);
  }
  assert.equal((await call('POST','/v1/guide',ask('v1'),me.token)).statusCode,403);
  assert.equal(calls,1);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.usage WHERE request_id IN ('r-teen','r-child','v1')"),0);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.threads WHERE thread IN ('t-r-teen','t-r-child','t-v1')"),0);
  // Progress stays on the phone.
  assert.equal((await call('POST','/v1/progress',{events:[]},me.token)).statusCode,403);
  assert.equal((await call('POST','/v2/reviews',{reviews:[]},me.token)).statusCode,403);
  // Expiry is renewed silently with the same secret: same subject, no loop.
  now=new Date(Date.parse(me.expiresAt));
  assert.equal((await call('GET','/v2/consent',undefined,me.token)).statusCode,401);
  const again=await identity(me.secret);
  assert.equal(again.subject,me.subject);assert.notEqual(again.token,me.token);
  assert.equal(json(await call('GET','/v2/consent',undefined,again.token)).allow,true);
  assert.equal(json(await call('POST','/v2/guide',ask('after-renewal'),again.token)).status,'ok');
  // Only the newest bearers survive repeated renewal.
  const tokens=[again.token];
  for(let i=0;i<5;i++){now=new Date(+now+1000);tokens.push((await identity(me.secret)).token)}
  assert.equal(await count(db,'SELECT count(*) AS n FROM soul.sessions WHERE subject=$1',[me.subject]),CEILINGS.sessionsPerSubject);
  assert.equal((await call('GET','/v2/consent',undefined,tokens[0])).statusCode,401);
  assert.equal((await call('GET','/v2/consent',undefined,tokens.at(-1))).statusCode,200);
});

test('lost responses and concurrent retries reuse one identity; reinstalls are new and issuance is bounded',{timeout:120000},async t=>{
  const now=date;
  const {db,call,identity}=await setup(async()=>{throw Error('no provider')},()=>now,
    {issuePerIpHour:3,issuePerIpDay:20,issuePerDay:{anonymous:500,preview:5}});
  t.after(()=>db.close());
  const value=secret();
  const replies=await Promise.all(Array.from({length:5},()=>call('POST','/v2/identity',{secret:value},undefined,'203.0.113.1')));
  assert.ok(replies.every(r=>r.statusCode===200));
  assert.equal(new Set(replies.map(r=>json(r).subject)).size,1);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.members WHERE kind='anonymous'"),1);
  // A reinstall has no secret. It is a separate identity with a separate allowance.
  const reinstall=await identity(secret(),'203.0.113.1');
  assert.notEqual(reinstall.subject,json(replies[0]).subject);
  await identity(secret(),'203.0.113.1');
  assert.equal((await call('POST','/v2/identity',{secret:secret()},undefined,'203.0.113.1')).statusCode,429);
  // Renewal never consumes issuance.
  assert.equal((await call('POST','/v2/identity',{secret:value},undefined,'203.0.113.1')).statusCode,200);
  await identity(secret(),'203.0.113.2');await identity(secret(),'203.0.113.3');
  // The service-wide daily total for unverified installs holds across addresses.
  assert.equal((await call('POST','/v2/identity',{secret:secret()},undefined,'203.0.113.4')).statusCode,429);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.members WHERE kind='anonymous'"),5);
  for(const bad of [{},{secret:'short'},{secret:value,extra:1},{secret:value,integrity:'x'}])
    assert.equal((await call('POST','/v2/identity',bad,undefined,'203.0.113.9')).statusCode,400);
  // No address, secret or token appears in stored limits.
  const keys=(await db.query<{bucket:string}>('SELECT bucket FROM soul.limits')).rows.map(r=>String(r.bucket)).join(' ');
  assert.doesNotMatch(keys,/203\.0\.113|198\.51/);assert.ok(!keys.includes(value));
});

test('revocation, impersonation and isolation between identities and members',{timeout:120000},async t=>{
  const now=date;
  let calls=0;
  const {db,call,identity,owner,adult}=await setup(async()=>{calls++;return {complete:true,input:90,output:10,text:'Listen before speaking.'}},()=>now);
  t.after(()=>db.close());
  const a=await identity(),b=await identity(secret(),'198.51.100.8');
  for(const who of [a,b])assert.equal(json(await call('POST','/v2/consent',allow,who.token)).allow,true);
  assert.equal(json(await call('POST','/v2/guide',{...ask('a1'),threadId:'shared'},a.token)).status,'ok');
  // B cannot see, delete or cancel A's thread. Thread IDs are scoped to the bearer's subject.
  assert.deepEqual(json(await call('GET','/v1/guide/shared',undefined,b.token)).history,[]);
  await call('DELETE','/v1/guide/shared',undefined,b.token);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.threads WHERE thread='shared' AND subject=$1",[a.subject]),1);
  await call('DELETE','/v1/guide/shared/pending/a2',undefined,b.token);
  assert.equal(json(await call('POST','/v2/guide',{...ask('a2'),threadId:'shared'},a.token)).status,'ok');
  // Forged and cross-namespace credentials.
  assert.equal((await call('GET','/v2/consent',undefined,secret())).statusCode,401);
  assert.equal((await call('GET','/v2/consent',undefined,a.secret)).statusCode,401);
  assert.equal((await call('POST','/v1/session',{invite:a.secret})).statusCode,401);
  const misuse=await identity(adult.invite,'198.51.100.9');
  assert.notEqual(misuse.subject,adult.subject);assert.equal(misuse.anonymous,true);
  // A reused request ID from another subject is a different request; A's is refused.
  assert.equal((await call('POST','/v2/guide',{...ask('a1'),threadId:'shared'},a.token)).statusCode,409);
  // Operator revocation stops the bearer and refuses renewal. No replacement is minted.
  await owner(()=>db.query('UPDATE soul.members SET active=false WHERE subject=$1',[a.subject]));
  assert.equal((await call('GET','/v2/consent',undefined,a.token)).statusCode,401);
  assert.equal((await call('POST','/v2/identity',{secret:a.secret})).statusCode,403);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.members WHERE kind='anonymous'"),3);
  // The runtime role still cannot rewrite member permissions or reports.
  await assert.rejects(db.query('UPDATE soul.members SET managed=true WHERE subject=$1',[b.subject]));
  await assert.rejects(db.query('SELECT * FROM soul.reports'));
  await assert.rejects(db.query("SELECT soul.create_anonymous(gen_random_uuid(),repeat('a',64),'member',now(),now()+interval '1 day')"));
  assert.equal(calls,2);
});

test('legacy members upgrade without the invitation loop; guest and member stay separate',{timeout:120000},async t=>{
  let now=date;
  const {db,call,identity,child,adult}=await setup(async()=>({complete:true,input:90,output:10,text:'Listen before speaking.'}),()=>now);
  t.after(()=>db.close());
  const guest=await identity();
  assert.equal(json(await call('POST','/v2/consent',allow,guest.token)).allow,true);
  assert.equal(json(await call('POST','/v2/guide',ask('g1'),guest.token)).status,'ok');
  // Valid legacy session: the phone binds its own renewable credential.
  const legacy=json(await call('POST','/v1/session',{invite:adult.invite}));
  assert.equal(json(await call('GET','/v2/consent',undefined,legacy.token)).allow,false,'guest consent never transfers');
  const device=secret();
  assert.equal(json(await call('POST','/v2/identity/device',{secret:device},legacy.token)).ok,true);
  assert.equal(json(await call('POST','/v2/identity/device',{secret:device},legacy.token)).ok,true,'binding is idempotent');
  assert.equal((await call('POST','/v2/identity/device',{secret:guest.secret},legacy.token)).statusCode,409);
  assert.equal((await call('POST','/v2/identity/device',{secret:secret()},guest.token)).statusCode,409);
  assert.equal(json(await call('POST','/v2/consent',{version:2,allow:true,parent:false},legacy.token)).allow,true);
  // After the one-day session expires, the same phone renews silently.
  now=new Date(Date.parse(legacy.expiresAt)+1000);
  assert.equal((await call('GET','/v2/consent',undefined,legacy.token)).statusCode,401);
  const renewed=json(await call('POST','/v2/identity',{secret:device}));
  assert.equal(renewed.subject,adult.subject);assert.equal(renewed.anonymous,false);
  assert.equal(json(await call('GET','/v2/consent',undefined,renewed.token)).allow,true);
  assert.equal(json(await call('POST','/v2/guide',ask('m1'),renewed.token)).status,'ok');
  // Usage and consent stay with each subject. The guest cannot read the member's progress.
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.usage WHERE request_id='g1' AND subject=$1",[guest.subject]),1);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.usage WHERE request_id='m1' AND subject=$1",[adult.subject]),1);
  assert.equal(json(await call('POST','/v1/progress',{events:[]},renewed.token)).events.length,0);
  assert.equal((await call('POST','/v1/progress',{events:[]},guest.token)).statusCode,401,'the guest bearer expired too');
  assert.equal((await call('POST','/v1/progress',{events:[]},(await identity(guest.secret)).token)).statusCode,403);
  // An expired legacy session without a credential cannot bind. The phone uses its guest identity instead.
  const stale=json(await call('POST','/v1/session',{invite:adult.invite}));
  now=new Date(Date.parse(stale.expiresAt)+1000);
  assert.equal((await call('POST','/v2/identity/device',{secret:secret()},stale.token)).statusCode,401);
  // A managed (parent) profile keeps its per-visit approval and gets no renewable credential.
  const kid=json(await call('POST','/v1/session',{invite:child.invite}));
  assert.equal((await call('POST','/v2/identity/device',{secret:secret()},kid.token)).statusCode,403);
  // Signing out of the member retires that phone's credential and bearers.
  assert.equal((await call('DELETE','/v1/session',undefined,renewed.token)).statusCode,401,'the renewed bearer expired too');
  const today=json(await call('POST','/v2/identity',{secret:device}));
  assert.equal(today.subject,adult.subject);
  assert.equal((await call('DELETE','/v1/session',undefined,today.token)).statusCode,200);
  assert.equal(await count(db,'SELECT count(*) AS n FROM soul.devices WHERE subject=$1',[adult.subject]),0);
  assert.equal(await count(db,'SELECT count(*) AS n FROM soul.sessions WHERE device IS NOT NULL AND subject=$1',[adult.subject]),0);
  assert.equal((await call('POST','/v2/identity',{secret:device,renew:true})).statusCode,401);
  assert.equal(json(await call('POST','/v2/identity',{secret:guest.secret,renew:true})).subject,guest.subject);
  // The guest identity is untouched by the member's sign-out.
  assert.equal((await call('GET','/v2/consent',undefined,(await identity(guest.secret)).token)).statusCode,200);
});

test('consent withdrawal, cancellation, in-flight deletion and member deletion',{timeout:120000},async t=>{
  let now=date,hold:(()=>void)|undefined,started:(()=>void)|undefined,calls=0;
  const provider:Provider=async req=>{
    calls++;
    if(req.requestId.startsWith('pause')){
      await new Promise<void>(go=>{hold=go;started?.()});
    }
    return {complete:true,input:100,output:12,text:'Pause and listen before replying.'};
  };
  const {db,call,identity,adult}=await setup(provider,()=>now);
  t.after(()=>db.close());
  const me=await identity();
  await call('POST','/v2/consent',allow,me.token);
  assert.equal(json(await call('POST','/v2/guide',ask('one'),me.token)).status,'ok');
  assert.equal(await count(db,'SELECT count(*) AS n FROM soul.threads WHERE subject=$1',[me.subject]),1);
  // Withdrawal removes Guide data and blocks further questions until consent is given again.
  assert.equal(json(await call('POST','/v2/consent',{version:2,allow:false,parent:false},me.token)).allow,false);
  assert.equal(await count(db,'SELECT count(*) AS n FROM soul.threads WHERE subject=$1',[me.subject]),0);
  assert.equal((await call('POST','/v2/guide',ask('two'),me.token)).statusCode,403);
  await call('POST','/v2/consent',allow,me.token);
  // A cancellation that arrives first means the request is never dispatched.
  now=new Date(+now+61000);
  assert.equal((await call('DELETE','/v1/guide/t-three/pending/three',undefined,me.token)).statusCode,200);
  const before=calls;
  assert.equal((await call('POST','/v2/guide',ask('three'),me.token)).statusCode,409);
  assert.equal(calls,before);
  // Deletion during a reply: nothing is saved, the dispatched work still settles.
  const waiting=new Promise<void>(go=>{started=go});
  const pending=call('POST','/v2/guide',ask('pause'),me.token);
  await waiting;
  assert.equal((await call('DELETE','/v2/account',{},me.token)).statusCode,400);
  assert.equal(json(await call('DELETE','/v2/account',{confirm:'delete'},me.token)).ok,true);
  hold!();
  const late=await pending;
  assert.doesNotMatch(late.body,/Pause and listen|jp\.292/);
  for(const table of ['threads','guide_consent','sessions','devices'])
    assert.equal(await count(db,`SELECT count(*) AS n FROM soul.${table} WHERE subject=$1`,[me.subject]),0,table);
  assert.equal((await db.query<{status:string}>("SELECT status FROM soul.usage WHERE request_id='pause'")).rows[0].status,'settled');
  assert.equal((await call('GET','/v2/consent',undefined,me.token)).statusCode,401);
  // The old secret can never resurrect the erased identity or its consent.
  // A renewal-only request is refused; only an explicit new registration creates one.
  assert.equal((await call('POST','/v2/identity',{secret:me.secret,renew:true})).statusCode,401);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.members WHERE kind='anonymous' AND active"),0);
  const next=await identity(me.secret);
  assert.notEqual(next.subject,me.subject);
  assert.equal(json(await call('GET','/v2/consent',undefined,next.token)).allow,false);
  // An invited member can delete too. The invitation cannot sign in again.
  const session=json(await call('POST','/v1/session',{invite:adult.invite}));
  const event={eventId:'e1',objectiveId:'japji.28',kind:'complete',at:date.toISOString(),score:80};
  await call('POST','/v1/progress',{events:[event]},session.token);
  assert.equal(json(await call('DELETE','/v2/account',{confirm:'delete'},session.token)).ok,true);
  assert.equal(await count(db,'SELECT count(*) AS n FROM soul.progress WHERE subject=$1',[adult.subject]),0);
  assert.equal((await call('POST','/v1/session',{invite:adult.invite})).statusCode,401);
});

test('reports store only the answer and reason, are rate limited and reviewable by the operator',{timeout:120000},async t=>{
  const now=date;
  const {db,call,identity,owner}=await setup(async()=>({complete:true,input:90,output:10,text:'Listen before speaking.'}),()=>now,{reportsPerDay:3});
  t.after(()=>db.close());
  const me=await identity();
  await call('POST','/v2/consent',allow,me.token);
  const answer=json(await call('POST','/v2/guide',ask('real'),me.token));
  const report={reason:'source',locale:'en',answer:answer.message,lineIds:['jp.292'],requestId:'real',note:'Wrong verse?'};
  assert.equal((await call('POST','/v2/reports',report)).statusCode,401);
  assert.equal(json(await call('POST','/v2/reports',report,me.token)).ok,true);
  assert.equal(json(await call('POST','/v2/reports',{...report,reason:'harmful',requestId:'invented',note:undefined},me.token)).ok,true);
  for(const bad of [{...report,reason:'spam'},{...report,answer:'x'.repeat(2001)},{...report,lineIds:Array(9).fill('jp.292')},{...report,locale:'fr'}])
    assert.equal((await call('POST','/v2/reports',bad,me.token)).statusCode,400);
  assert.equal(json(await call('POST','/v2/reports',{...report,reason:'other'},me.token)).ok,true);
  assert.equal((await call('POST','/v2/reports',report,me.token)).statusCode,429);
  const rows=await owner(()=>openReports(db));
  assert.equal(rows.length,3);
  assert.equal(rows[0].reason,'harmful');assert.equal(rows[0].matched,false);
  const sourced=rows.find(r=>r.reason==='source')!;
  assert.equal(sourced.matched,true);assert.deepEqual(sourced.lineIds,['jp.292']);assert.equal(sourced.note,'Wrong verse?');
  const columns=(await owner(()=>db.query<{column_name:string}>("SELECT column_name FROM information_schema.columns WHERE table_schema='soul' AND table_name='reports'"))).rows.map(r=>String(r.column_name));
  for(const c of ['subject','question','token','ip','device'])assert.ok(!columns.includes(c),c);
  assert.equal(await owner(()=>resolveReport(db,sourced.id,'actioned','Source card corrected',now)),true);
  assert.equal(await owner(()=>resolveReport(db,sourced.id,'dismissed',undefined,now)),false);
  await assert.rejects(owner(()=>resolveReport(db,sourced.id,'deleted',undefined,now)));
  assert.equal((await owner(()=>openReports(db))).length,2);
});

test('pruning erases idle anonymous identities, expired reports and spent tombstones',{timeout:120000},async t=>{
  let now=date;
  const {db,call,identity,owner}=await setup(async()=>({complete:true,input:90,output:10,text:'Listen.'}),()=>now);
  t.after(()=>db.close());
  const idle=await identity(),used=await identity(secret(),'198.51.100.20');
  await call('POST','/v2/consent',allow,used.token);
  await call('POST','/v2/guide',ask('kept'),used.token);
  await call('POST','/v2/reports',{reason:'other',locale:'en',answer:'Listen.'},used.token);
  now=new Date(+date+(CEILINGS.anonymousIdleDays+1)*86400000);
  const result=await owner(()=>pruneAccess(db,now));
  assert.equal(result.idleErased,2);
  // The identity without spending is removed entirely. Spending rows keep a tombstone.
  assert.equal(result.tombstonesRemoved,1);
  assert.equal(await count(db,'SELECT count(*) AS n FROM soul.members WHERE subject=$1',[idle.subject]),0);
  assert.equal(await count(db,"SELECT count(*) AS n FROM soul.members WHERE subject=$1 AND invite_hash LIKE 'erased:%'",[used.subject]),1);
  now=new Date(+date+366*86400000);
  assert.equal((await owner(()=>pruneAccess(db,now))).reportsExpired,1);
  now=new Date(+date+500*86400000);
  await owner(()=>pruneAccess(db,now));
  assert.equal(await count(db,'SELECT count(*) AS n FROM soul.members WHERE subject=$1',[used.subject]),0);
});

test('migration 005 is additive and idempotent over existing members, sessions, consent and usage',{timeout:120000},async t=>{
  const {PGlite}=await import('@electric-sql/pglite');
  const {vector}=await import('@electric-sql/pglite-pgvector');
  const {readFileSync}=await import('node:fs');
  const {authenticate}=await import('../auth');
  const {Meter}=await import('../meter');
  const {CARD}=await import('../pricing');
  const db=new PGlite({extensions:{vector}});
  t.after(()=>db.close());
  for(const file of ['001.sql','003-content.sql','004-teaching.sql'])await db.exec(readFileSync(new URL('../'+file,import.meta.url),'utf8'));
  // A preview 120 database: an invited member with a live session, consent, progress and spending.
  const {subject,invite}=await member(db);
  const token=randomBytes(32).toString('base64url');
  const {digest}=await import('../db');
  await db.query("INSERT INTO soul.sessions VALUES($1,$2,'2027-01-01')",[digest(token),subject]);
  await db.query("INSERT INTO soul.guide_consent VALUES($1,2,true,NULL,$2)",[subject,date]);
  await db.query("INSERT INTO soul.progress VALUES($1,'japji.28','complete','e1',$2,80)",[subject,date]);
  await db.query(`INSERT INTO soul.usage VALUES($1,'old','guide','2026-12',$2,500,120,'settled',$3,'{"input":1,"output":1}')`,[subject,CARD.version,date]);
  const before=await db.query<Record<string,unknown>>('SELECT * FROM soul.members');
  const access=readFileSync(new URL('../005-access.sql',import.meta.url),'utf8');
  await db.exec(access);await db.exec(access);
  const after=await db.query<Record<string,unknown>>('SELECT * FROM soul.members');
  assert.deepEqual(after.rows.map(r=>({...r,kind:undefined,pool:undefined})),before.rows.map(r=>({...r,kind:undefined,pool:undefined})));
  assert.equal(after.rows[0].kind,'invite');assert.equal(after.rows[0].pool,null);
  await db.exec('SET ROLE soul_api');
  const user=await authenticate(db,'Bearer '+token,date);
  assert.equal(user.kind,'invite');
  assert.equal((await new Meter(db,()=>date).budget(subject)).spentMicros,120);
  const handle=api(db,async()=>{throw Error()},()=>date,undefined,{limits:limits({})});
  const signIn=await handle({method:'POST',path:'/v1/session',ip:'x',body:JSON.stringify({invite})});
  assert.equal(signIn.statusCode,200);
  const consent=await handle({method:'GET',path:'/v2/consent',ip:'x',bearer:'Bearer '+token});
  assert.equal(JSON.parse(consent.body).allow,true);
  assert.equal((await db.query<{n:number}>('SELECT count(*)::int AS n FROM soul.progress')).rows[0].n,1);
});

test('limits can only be lowered by configuration',()=>{
  assert.deepEqual(limits({}),{...CEILINGS,issuePerDay:{...CEILINGS.issuePerDay},pool:{...CEILINGS.pool},live:{...CEILINGS.live}});
  const lowered=limits({SS_POOL_MONTH_MICROS:'5000000',SS_POOL_DAY_MICROS:'99000000',SS_ISSUE_PREVIEW_DAY:'abc',SS_INFLIGHT_ANONYMOUS:'-1'});
  assert.equal(lowered.pool.month,5_000_000);
  assert.equal(lowered.pool.day,CEILINGS.pool.day);
  assert.equal(lowered.issuePerDay.preview,0);
  assert.equal(lowered.inflightAnonymous,0);
});
