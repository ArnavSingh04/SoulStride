// Invite-free Guide smoke for a published staging version (before the alias
// moves) or the live gateway: register an anonymous identity, consent as an
// adult, ask one question, report the answer, then delete the identity.
// One paid Guide request. Prints statuses, sizes and timings only — never the
// question's answer text, the bearer or the device secret.
//   SS_GUIDE_FUNCTION_VERSION=38 tsx test/anonymous.ts candidate
//   SS_ORIGIN=https://… tsx test/anonymous.ts gateway
import {randomBytes,randomUUID} from 'node:crypto';
import {strict as a} from 'node:assert';
import {LambdaClient,InvokeCommand} from '@aws-sdk/client-lambda';

const [target]=process.argv.slice(2);
const env=process.env,version=env.SS_GUIDE_FUNCTION_VERSION,real=target==='gateway',origin=env.SS_ORIGIN??'';
const client=new LambdaClient({region:'ap-southeast-2',maxAttempts:1});
async function call(method:string,path:string,token?:string,data?:unknown){
  const headers:Record<string,string>={'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})};
  const body=data===undefined?undefined:JSON.stringify(data);
  const signal=AbortSignal.timeout(32000),started=Date.now();
  if(real){
    const r=await fetch(origin+path,{method,headers,body,redirect:'error',signal});
    return {status:r.status,body:await r.text(),ms:Date.now()-started};
  }
  const event={version:'2.0',rawPath:path,headers,requestContext:{http:{method,path,sourceIp:'192.0.2.63'}},body,isBase64Encoded:false};
  const r=await client.send(new InvokeCommand({FunctionName:'soulstride-staging-api',Qualifier:version,
    Payload:Buffer.from(JSON.stringify(event)),InvocationType:'RequestResponse',LogType:'None'}),{abortSignal:signal});
  a.ok(r.Payload&&r.ExecutedVersion===version&&!r.FunctionError);
  const reply=JSON.parse(Buffer.from(r.Payload).toString('utf8')) as {statusCode:number;body:string};
  return {status:reply.statusCode,body:reply.body,ms:Date.now()-started};
}
async function run(){
  a.ok(env.AWS_PROFILE==='soulstride'&&env.AWS_REGION==='ap-southeast-2');
  a.ok(real?/^https:\/\/[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$/.test(origin):target==='candidate'&&/^\d+$/.test(version??''));
  const secret=randomBytes(32).toString('base64url');
  const id=await call('POST','/v2/identity',undefined,{secret});
  a.equal(id.status,200,'identity');
  const grant=JSON.parse(id.body) as {token:string;anonymous:boolean;managed:boolean;cloud:boolean};
  a.ok(grant.anonymous&&!grant.managed&&grant.cloud);
  console.log('identity',id.status,id.ms+'ms');
  const blocked=await call('POST','/v2/guide',grant.token,{requestId:randomUUID(),threadId:randomUUID(),question:'What helps when I feel jealous?',locale:'en',stage:'adult'});
  a.notEqual(blocked.status,200,'guide before consent');
  console.log('guide before consent',blocked.status);
  const child=await call('POST','/v2/consent',grant.token,{version:2,allow:true,parent:false});
  a.notEqual(child.status,200,'consent without the adult statement');
  const yes=await call('POST','/v2/consent',grant.token,{version:2,allow:true,parent:false,adult:true});
  a.equal(yes.status,200,'adult consent');
  console.log('consent',child.status,yes.status);
  const asked=await call('POST','/v2/guide',grant.token,{requestId:randomUUID(),threadId:randomUUID(),
    question:'My friend got the job I wanted and I feel bitter. What can I do tonight?',locale:'en',stage:'adult'});
  a.equal(asked.status,200,'guide');
  const reply=JSON.parse(asked.body) as {status?:string;message?:string;citations?:{lineId:string}[];sources?:{lineId?:string}[]};
  const cites=(reply.citations??reply.sources??[]).length;
  console.log('guide',asked.status,asked.ms+'ms','status',reply.status??'(none)','chars',(reply.message??'').length,'sources',cites);
  const renew=await call('POST','/v2/identity',undefined,{secret,renew:true});
  a.equal(renew.status,200,'renew');
  const token=(JSON.parse(renew.body) as {token:string}).token;
  const report=await call('POST','/v2/reports',token,{reason:'other',locale:'en',answer:(reply.message??'unavailable').slice(0,2000)});
  a.equal(report.status,200,'report');
  console.log('renew',renew.status,'report',report.status);
  const gone=await call('DELETE','/v2/account',token,{confirm:'delete'});
  a.equal(gone.status,200,'delete');
  const after=await call('POST','/v2/identity',undefined,{secret,renew:true});
  a.notEqual(after.status,200,'renew after delete');
  console.log('delete',gone.status,'renew after delete',after.status);
}
run().catch(e=>{console.error('FAILED',(e as Error).message);process.exitCode=1});
