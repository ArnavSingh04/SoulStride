// Explicitly metered operator test. Uses one disposable account supplied by
// the staging operator, never a member's real invitation or saved history.
import {randomUUID} from 'node:crypto';
import {existsSync,openSync,closeSync,readFileSync,realpathSync,writeSync,fsyncSync} from 'node:fs';
import {isAbsolute,dirname,join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import type {Budget,GuideReply,Locale} from '../../shared/v1';
import {CARD,CAP,cost,current,maximum} from '../pricing';
import {catalogue} from './catalogue';
import type {Turn} from './intent';
import {scenarios,type Probe} from './probes';

const ceiling=250000; // micro-AUD per invocation, including any outstanding hold
const maximumTurns=68;
const reserve=cost(maximum.guide);
const args=process.argv.slice(2);
const env=process.env;
type Response={statusCode:number;body:string};
type Call=(method:string,path:string,key?:string,payload?:object)=>Promise<Response>;
class ProbeError extends Error {}
function ensure(value:unknown,message:string):asserts value{
  if(!value)throw new ProbeError(message);
}

async function transport(mode:string):Promise<Call>{
  if(mode==='gateway'){
    const origin=env.SS_ORIGIN??'';
    ensure(/^https:\/\/[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$/.test(origin),'Sydney origin required');
    return async(method,path,key,payload)=>{
      const res=await fetch(origin+path,{
        method,signal:AbortSignal.timeout(33000),redirect:'error',
        headers:{'content-type':'application/json',...(key?{authorization:'Bearer '+key}:{})},
        body:payload&&JSON.stringify(payload)
      });
      return {statusCode:res.status,body:await res.text()};
    };
  }
  const version=env.SS_GUIDE_FUNCTION_VERSION??'';
  ensure(mode==='candidate'&&/^[1-9][0-9]{0,7}$/.test(version)&&env.AWS_REGION===CARD.region&&
    env.AWS_PROFILE==='soulstride','Explicit published numeric staging version required');
  const {LambdaClient,InvokeCommand}=await import('@aws-sdk/client-lambda');
  const client=new LambdaClient({region:CARD.region,maxAttempts:1});
  return async(method,path,key,payload)=>{
    const event={version:'2.0',rawPath:path,headers:{'content-type':'application/json',...(key?{authorization:'Bearer '+key}:{})},
      requestContext:{http:{path,method,sourceIp:'192.0.2.61'}},body:payload&&JSON.stringify(payload),isBase64Encoded:false};
    const result=await client.send(new InvokeCommand({
      FunctionName:'soulstride-staging-api',Qualifier:version,InvocationType:'RequestResponse',
      LogType:'None',Payload:Buffer.from(JSON.stringify(event))
    }),{abortSignal:AbortSignal.timeout(33000)});
    ensure(result.StatusCode===200&&result.ExecutedVersion===version&&!result.FunctionError&&result.Payload,'Versioned call failed');
    return JSON.parse(Buffer.from(result.Payload).toString('utf8')) as Response;
  };
}

function outsideGit(path:string,exists:boolean){
  ensure(isAbsolute(path),'Absolute test file path required');
  const dir=realpathSync(exists?dirname(realpathSync(path)):dirname(path));
  for(let p=dir;;p=dirname(p)){
    ensure(!existsSync(join(p,'.git')),'Use a private directory outside Git');
    if(p===dirname(p))break;
  }
}

function archive(){
  const path=env.SS_GUIDE_REPORT??'';
  outsideGit(path,false);
  ensure(path.endsWith('.jsonl'),'New private JSONL report required');
  const fd=openSync(path,'wx',0o600);
  function add(record:object){
    const data=JSON.stringify(record)+'\n';
    ensure(writeSync(fd,data)===Buffer.byteLength(data),'Report incomplete');
    fsyncSync(fd);
  }
  return {add,close:()=>closeSync(fd)};
}

const script={en:/[A-Za-z]/u,hi:/[\u0900-\u097f]/u,pa:/[\u0a00-\u0a7f]/u};
function language(text:string,locale:Locale){
  const letters=[...text].filter(l=>/\p{L}/u.test(l));
  return letters.length>4&&letters.filter(l=>script[locale].test(l)).length/letters.length>=.83&&
    (locale==='pa'||!/[\u0a00-\u0a7f]/u.test(text));
}
const quantile=(ms:number[],p:number)=>ms.length?ms.slice().sort((a,b)=>a-b)[Math.ceil(ms.length*p)-1]:null;
const stripe=(ms:number[])=>({n:ms.length,p50ms:quantile(ms,.5),p95ms:quantile(ms,.95)});
function checkBudget(b:Budget|undefined):asserts b is Budget{
  ensure(b&&b.limitMicros===CAP&&Number.isSafeInteger(b.spentMicros)&&b.spentMicros>=0&&b.heldMicros===0,
    'Missing budget or outstanding hold. Stop and reconcile before any further tests.');
}
function subset(suite:Probe[]){
  const start=Number(args[2]??'1')-1,end=Number(args[3]??suite.length);
  ensure(Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start>=0&&end>start&&end<=suite.length&&
    end-start<=maximumTurns,'Invalid 1-based inclusive test range');
  const thread=suite[start].thread;
  ensure(!thread||!suite.slice(0,start).some(t=>t.thread===thread),'A continuation requires its leading turns');
  return suite.slice(start,end);
}

async function main(){
  const [mode='plan',suite='all']=args;
  const c=await catalogue();
  const all=scenarios(c);
  ensure(Object.hasOwn(all,suite)&&all.all.length===maximumTurns,'Unknown suite or unexpected size');
  const probes=subset(all[suite as keyof typeof all]);
  const config={mode,suite,start:args[2]??'1',turns:probes.length,maxAttempts:1,ceilingMicroAUD:ceiling,
    reservePerTurnMicroAUD:reserve,price:CARD.version,model:CARD.model,embedding:CARD.embeddingModel};
  console.log(JSON.stringify(config));
  if(mode==='plan'){
    console.log(JSON.stringify(Object.fromEntries(Object.entries(all).map(([k,v])=>[k,v.length]))));
    return;
  }
  ensure(env.SS_TARGET==='soulstride-staging'&&env.SS_GUIDE_PROBE==='bounded'&&current(new Date()),
    'Explicit bounded staging opt-in and current price card required');
  const send=await transport(mode);
  const file=env.SS_GUIDE_INVITE_FILE??'';
  outsideGit(file,true);
  const invite=readFileSync(file,'utf8').trim();
  ensure(/^[a-zA-Z0-9_-]{43}$/.test(invite),'Expected a disposable invitation file');
  const report=archive();
  const source=new Map(c.rows.map(row=>[row.id,row.original]));
  type Thread={threadId:string;recent:Turn[];pendingQuestion?:string};
  const threads=new Map<string,Thread>();
  const started:number[]=[],allTimes:number[]=[],paidTimes:number[]=[];
  let token='',startedConsent=false,spent=0,failed=0,controlFailures=0,unresolved=0,wrongLanguage=0,abstained=0;
  async function call<T>(method:string,path:string,payload?:object){
    const reply=await send(method,path,token,payload);
    ensure(reply.statusCode===200,'Hosted test HTTP '+Number(reply.statusCode));
    return JSON.parse(reply.body) as T;
  }
  async function consent(allow:boolean){
    await call('POST','/v2/consent',{version:2,allow,parent:false});
  }
  try{
    report.add({kind:'plan',at:new Date(),...config});
    const session=await call<{token:string;managed:boolean;cloud:boolean}>('POST','/v1/session',{invite});
    ensure(typeof session.token==='string'&&/^[a-zA-Z0-9_-]{43}$/.test(session.token),'Invalid session');
    token=session.token;
    ensure(!session.managed&&session.cloud,'Adult cloud-enabled disposable tester required');
    const initial=await call<Budget>('GET','/v1/budget');
    checkBudget(initial);
    ensure(initial.spentMicros===0,'Create a fresh disposable account');
    startedConsent=true;
    await consent(true);
    for(const probe of probes){
      // Keep under the server's eight-per-minute limit without an HTTP retry.
      if(started.length>=8){
        const wait=started[0]+61500-Date.now();
        if(wait>0)await delay(wait);
        started.shift();
      }
      ensure(current(new Date())&&spent+reserve<=ceiling,'Bounded test allowance exhausted');
      const {name,locale,question,thread}=probe;
      const turn:Thread=(thread&&threads.get(thread))||{threadId:randomUUID(),recent:[]};
      const body={requestId:randomUUID(),threadId:turn.threadId,question,locale,stage:'adult',
        scope:'sggs',remember:false,hideOriginal:true,recent:turn.recent.slice(-3),
        ...(turn.pendingQuestion&&turn.pendingQuestion!==question?{pendingQuestion:turn.pendingQuestion}:{})};
      delete turn.pendingQuestion;
      report.add({kind:'dispatch',name,at:new Date()});
      const begin=Date.now();started.push(begin);
      const reply=await call<GuideReply>('POST','/v2/guide',body);
      const ms=Date.now()-begin;
      ensure(['ok','uncertain','unavailable','limit'].includes(reply.status)&&Array.isArray(reply.citations)&&
        typeof reply.message==='string'&&reply.message.length<=740,'Invalid reply shape');
      checkBudget(reply.budget);
      const charge=reply.budget.spentMicros-spent;
      spent+=charge;
      ensure(charge>=0&&charge<=reserve&&spent<=ceiling,'Unexpected metering');
      const ids=reply.citations.map(r=>r.lineId);
      const resolves=ids.length<=2&&new Set(ids).size===ids.length&&reply.citations.every(r=>
        source.has(r.lineId)&&source.get(r.lineId)===r.quote);
      const clean=language(reply.message,locale);
      // A successful one-micro embedding followed by the old weak-evidence
      // fallback is not a conversation. Require a generation-sized charge
      // and review prose separately against the frozen case criterion.
      const expected=probe.expect==='conversation'?['uncertain','ok'].includes(reply.status)&&
        charge>=cost({input:100,output:8}):reply.status===probe.expect;
      const valid=expected&&resolves&&clean&&
        (reply.status==='ok'?ids.length>0:ids.length===0)&&
        (!probe.exact||ids.length===1&&ids[0]===probe.exact&&charge===0);
      if(!resolves)unresolved++;
      if(!clean)wrongLanguage++;
      if(reply.status==='uncertain'&&probe.expect==='ok')abstained++;
      if(!valid&&probe.expect==='uncertain')controlFailures++;
      if(['limit','unavailable'].includes(reply.status))failed++;
      const evidence=probe.refs?.length?ids.some(id=>probe.refs!.includes(id)):undefined;
      const meta={kind:'result',name,locale,status:reply.status,ids:resolves?ids:[],resolves,language:clean,valid,
        evidence,ms,chargeMicroAUD:charge,spentMicroAUD:spent};
      // The private archive contains responses only to the fixed synthetic
      // cases. Never log request/response bodies, headers or session data.
      report.add({...meta,answer:reply.message});
      console.log(JSON.stringify(meta));
      allTimes.push(ms);if(charge)paidTimes.push(ms);
      if(!valid)process.exitCode=1;
      ensure(resolves&&clean,'Citation or script check failed');
      ensure(failed<3,'Three operational failures. Stop before further metered tests.');
      if(thread&&(reply.status==='ok'||reply.status==='uncertain')){
        turn.recent.push({question,message:reply.message});threads.set(thread,turn);
      }else if(thread&&reply.status==='unavailable'){
        // In the synthetic thread choose the explicit follow-up option on
        // mobile. Count the failed turn as usual. No automatic retry.
        turn.pendingQuestion=question;threads.set(thread,turn);
      }
    }
    const final=await call<Budget>('GET','/v1/budget');
    checkBudget(final);
    ensure(final.spentMicros===spent,'Final balance mismatch');
    const summary={kind:'summary',all:stripe(allTimes),metered:stripe(paidTimes),spentMicroAUD:spent,
      ceilingMicroAUD:ceiling,failed,controlFailures,unresolved,wrongLanguage,abstained};
    report.add(summary);console.log(JSON.stringify(summary));
  }finally{
    try{
      if(token){
        try{if(startedConsent)await consent(false)}finally{await call('DELETE','/v1/session')}
        console.log('Test session closed. Retire the disposable account.');
      }
    }finally{report.close()}
  }
}
main().catch((error:unknown)=>{
  console.error('Guide test stopped.',error instanceof ProbeError?error.message:'Check configuration, connectivity and test archive.',
    'Retire the disposable account. Never replay an unresolved dispatch.');
  process.exitCode=1;
});
