// Run explicitly against a published staging version before the alias changes,
// then through API Gateway. Uses no inference and never prints response text.
import {randomUUID,randomBytes} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {strict as a} from 'node:assert';
import {LambdaClient,InvokeCommand} from '@aws-sdk/client-lambda';
import {withStaging} from '../guide-v2/operator';
import {digest,lock} from '../db';
import {angKey,lessonKey,validateAngs,validateBlock,validateManifest,groupSize,digestPattern} from '../../shared/v2';

const [target,sha]=process.argv.slice(2);
const env=process.env,version=env.SS_GUIDE_FUNCTION_VERSION;
const real=target==='gateway',origin=env.SS_ORIGIN??'';
type Reply={statusCode:number;body:string;isBase64Encoded?:boolean};
const client=new LambdaClient({region:'ap-southeast-2',maxAttempts:1});
let requests=0;
async function call(method:string,path:string,token?:string,data?:unknown,status=200,claim?:string){
  const auth=token?{authorization:'Bearer '+token}:undefined;
  const headers={'content-type':'application/json',...auth,...(claim?{'x-guest-claim':claim}:{})};
  const body=data===undefined?undefined:JSON.stringify(data);
  const event={version:'2.0',rawPath:path,headers,requestContext:{http:{method,path,sourceIp:'192.0.2.62'}},body,isBase64Encoded:false};
  const signal=AbortSignal.timeout(32000);
  requests++;
  if(real){
    const r=await fetch(origin+path,{method,headers,body,redirect:'error',signal});
    a.equal(r.status,status,path);
    if(path.startsWith('/v2/objects/')&&status===200)a.equal(r.headers.get('content-encoding'),'gzip');
    return await r.text();
  }
  const r=await client.send(new InvokeCommand({FunctionName:'soulstride-staging-api',Qualifier:version,
    Payload:Buffer.from(JSON.stringify(event)),InvocationType:'RequestResponse',LogType:'None'}),{abortSignal:signal});
  a.ok(r.Payload&&r.ExecutedVersion===version&&!r.FunctionError);
  const response:Reply=JSON.parse(Buffer.from(r.Payload).toString('utf8'));
  a.equal(response.statusCode,status,path);
  return response.isBase64Encoded?gunzipSync(Buffer.from(response.body,'base64')).toString('utf8'):response.body;
}
async function run(){
  a.ok(env.AWS_PROFILE==='soulstride'&&env.AWS_REGION==='ap-southeast-2');
  a.ok(real?/^https:\/\/[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$/.test(origin):
    ['preflight','candidate'].includes(target)&&/^\d+$/.test(version??''));
  a.ok(digestPattern.test(sha));
  const health=JSON.parse(await call('GET','/health'));
  a.ok(health.ok&&health.guideIndexed);
  await call('GET','/v2/current',undefined,undefined,401);
  await call('GET','/v2/teaching',undefined,undefined,401);
  const grant=JSON.parse(await call('POST','/v2/access',undefined,{}));
  a.ok(grant.token.length===43&&grant.ttl===900);
  await call('GET','/v1/manifest',grant.token,undefined,401);
  console.log('Health and guest isolation passed');
  await withStaging(async db=>{
    const invite=randomBytes(32).toString('base64url'),subject=randomUUID(),claim=randomUUID();
    await db.query("INSERT INTO soul.members(subject,invite_hash,cloud,expires) VALUES ($1,$2,true,now()+interval '12 minutes')",[subject,digest(invite)]);
    try{
      const session=JSON.parse(await call('POST','/v1/session',undefined,{invite}));
      const token=session.token;
      a.ok(session.subject===subject&&token.length===43&&session.cloud&&!session.managed);
      const old=JSON.parse(await call('GET','/v1/manifest',token));
      a.equal(old.version,'1.8.0');
      a.equal(old.sha256,'e3531a13019a168d2208d0c214a6c89f207be8a68f75a9a71da46c22cc27cf40');
      a.equal(digest(await call('GET','/v1/packs/'+old.version,token)),old.sha256);
      a.equal(JSON.parse(await call('GET','/v2/consent',token)).allow,false);
      const toggle=async(allow:boolean)=>a.equal(JSON.parse(await call('POST','/v2/consent',token,{version:2,allow,parent:false})).allow,allow);
      await toggle(true);
      await call('DELETE','/v1/guide/temp/pending/test',token);
      await toggle(false);
      await call('POST','/v2/guide',token,{question:'Synthetic check',threadId:'temp',requestId:'after',locale:'en',stage:'adult'},403);
      const events=[{objectiveId:'japji.28',eventId:'fixture.complete',kind:'complete',at:new Date().toISOString(),score:75}];
      const reviews=[{objectiveId:'japji.28',round:2,at:new Date().toISOString(),score:100}];
      for(let i=0;i<2;i++){
        a.deepEqual(JSON.parse(await call('POST','/v1/progress',token,{events},200,claim)).events,events);
        a.deepEqual(JSON.parse(await call('POST','/v2/reviews',token,{reviews},200,claim)).reviews,reviews);
      }
      const b=JSON.parse(await call('GET','/v1/budget',token));
      a.equal(b.spentMicros+b.heldMicros,0);
      await call('DELETE','/v1/session',token);
      await call('GET','/v1/budget',token,undefined,401);
      console.log('108 bytes, sign in, revoke, cancellation, claim, repeat, logout passed. Zero inference.');
    }finally{
      await db.transaction(async tx=>{
        await lock(tx,subject);
        await tx.query('UPDATE soul.members SET active=false,cloud=false WHERE subject=$1',[subject]);
        await tx.query('DELETE FROM soul.sessions WHERE subject=$1',[subject]);
      });
    }
  });
  if(target!=='preflight'){
    const access=grant.token;
    const archive=JSON.parse(await call('GET','/v2/current',access));
    a.equal(archive.sha256,'5d973899ec5bff58e6d5e06b6e60f712f6b340d2513ce995f4225c347f4f55ef');
    const desc=JSON.parse(await call('GET','/v2/teaching',access));
    a.equal(desc.sha256,sha);
    const object=async(d:{sha256:string;bytes:number})=>{
      const bytes=await call('GET','/v2/objects/'+d.sha256,access);
      a.equal(digest(bytes),d.sha256);
      a.equal(Buffer.byteLength(bytes),d.bytes);
      return JSON.parse(bytes);
    };
    const classic=validateManifest(await object(archive));
    a.equal(classic.version,'2.7.0');
    const first=classic.catalog.slice(0,groupSize);
    const legacy={locale:'en',stage:'young'} as const;
    validateBlock(await object(classic.chunks[lessonKey(first[0],legacy)]),first,legacy);
    const m=validateManifest(await object(desc));
    if(m.version==='2.9.0'){
      const prior=validateManifest(await object({
        sha256:'8147798aacd068c570b4323922963a958072f37b817d772c07cf88d354e74f6d',bytes:358797
      }),classic);
      a.equal(prior.version,m.previous);
      validateManifest(m,prior);
      const before=prior.catalog.filter(e=>e.strand==='siree');
      const after=m.catalog.filter(e=>e.strand==='siree');
      const content=({order,batch,...e}:(typeof before)[number])=>e;
      a.equal(after.length,108);
      a.deepEqual(after.map(content),before.map(content));
      const batch=before[0].batch;
      validateBlock(await object(prior.chunks[lessonKey(before[0],legacy)]),
        prior.catalog.filter(e=>e.batch===batch),legacy);
      console.log('2.8 access, continuity and 108 deferred Siree entries passed');
    }else if(m.previous==='2.9.0'){
      // The Ang 100 successor continues the published 2.9.0 edition.
      const prior=validateManifest(await object({
        sha256:'5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a',bytes:327544
      }));
      a.equal(prior.version,m.previous);
      validateManifest(m,prior);
      console.log('Successor',m.version,'continues 2.9.0 with',m.catalog.length,'lessons');
    }else if(m.version!==classic.version)validateManifest(m,classic);
    for(const ang of [1,709,1429])validateAngs(await object(m.chunks[angKey(ang)]),ang);
    for(const [batch,locale,stage] of [[0,'en','young'],[1,'hi','teen'],[m.catalog.at(-1)!.batch,'pa','adult']] as const){
      const entries=m.catalog.slice(batch*groupSize,(batch+1)*groupSize);
      validateBlock(await object(m.chunks[lessonKey(entries[0],{locale,stage})]),entries,{locale,stage});
    }
    await call('GET','/v2/objects/'+'0'.repeat(64),access,undefined,404);
    const results=JSON.parse(await call('POST','/v2/search',access,{raw:'man jeetai',initials:false,limit:40}));
    a.ok(results.matches.some((x:{id:string})=>x.id==='jp.292'));
    console.log('Three compressed Ang windows, EN/HI/PA blocks, unknown digest and Roman search passed',m.version,m.catalog.length);
  }
  console.log('Checked',target,requests,'requests');
}
run().catch(error=>{
  console.error('Candidate verification failed at request',requests,
    error?.name==='AssertionError'?String(error.message).match(/^\/[a-z0-9./_-]+/)?.[0]??'assertion':'transport or database');
  process.exitCode=1;
});
