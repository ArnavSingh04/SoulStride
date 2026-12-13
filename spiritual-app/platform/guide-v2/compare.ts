// Direct operator comparison with the same staging evidence. It never
// publishes a model choice, touches member data or accepts custom questions.
// Distinct from the metered production API acceptance test in hosted.ts.
import {BedrockRuntimeClient,ConverseCommand} from '@aws-sdk/client-bedrock-runtime';
import {openSync,closeSync,fsyncSync,writeSync,realpathSync,existsSync} from 'node:fs';
import {dirname,join,isAbsolute} from 'node:path';
import {CARD,current,maximum,MAX_EMBED} from '../pricing';
import {completion,prompt} from '../provider';
import {retrieve} from '../retrieve';
import {cachePath,readCache} from './cache';
import {catalogue} from './catalogue';
import {holdout} from './holdout';
import {activeIndex,planTurn,type Incoming,type Thread} from './intent';
import {withStaging} from './operator';
import {scenarios,type Probe} from './probes';
import {activeRevision} from './publication';
import {inputDigest,titan} from './titan';
import {assess} from './validation';

// Sydney catalog 20261211204013 on-demand, USD nanodollars per token.
// Lite VE26ZEBZ95PNKV6H + 8QD3UNYB3WE6E2YA, Pro GYXPG7Q84HT36QA9 + 87XC7TRUVX2ECEK7.
// Qwen standard S6S262W8M2584SQV + CTDGQ966MVU9K297. Per-token rates are
// the same for bedrock-runtime and bedrock-mantle. Round both rates up.
// GPT OSS 120B standard HV93RAEBVP3WAUFS + VCVKQBFBZWXEDMTW.
const options={
  lite:{modelId:'amazon.nova-lite-v1:0',input:63,output:252},
  pro:{modelId:'amazon.nova-pro-v1:0',input:840,output:3360},
  qwen:{modelId:'qwen.qwen3-235b-a22b-2507-v1:0',input:227,output:907},
  oss:{modelId:'openai.gpt-oss-120b-1:0',input:155,output:618}
};
const ceiling=550000;
const env=process.env;

function journal(){
  const file=env.SS_GUIDE_REPORT??'';
  if(!isAbsolute(file)||!file.endsWith('.jsonl'))throw Error('Report path');
  for(let p=realpathSync(dirname(file));;p=dirname(p)){
    if(existsSync(join(p,'.git')))throw Error('Outside Git required');
    if(p===dirname(p))break;
  }
  const fd=openSync(file,'wx',0o600);
  return {close:()=>closeSync(fd),record:(item:object)=>{
    const data=JSON.stringify(item)+'\n';
    if(writeSync(fd,data)!==Buffer.byteLength(data))throw Error('Short write');
    fsyncSync(fd);
  }};
}

async function main(){
  const [action,which='pro',suite='sample',selected,...other]=process.argv.slice(2);
  if(!['plan','run'].includes(action)||!Object.hasOwn(options,which))throw Error('Invalid test model');
  if(other.length||!!selected!==(suite==='single'))throw Error('Unexpected test selection');
  const rate=options[which as keyof typeof options];
  const c=await catalogue();
  const plan=scenarios(c);
  const focused=[0,6,9,12,17,21,32,34,36].map<Probe>(i=>({name:'held-'+(i+1),locale:holdout[i].locale,
    question:holdout[i].question,expect:'ok'}));
  const single=plan.all.filter((t,i)=>t.name===selected&&t.expect==='ok'&&!t.exact&&
    (!t.thread||!plan.all.slice(0,i).some(x=>x.thread===t.thread)));
  if(suite==='single'&&single.length!==1)throw Error('Choose a fixed standalone case');
  const suites={food:plan.food,variants:plan.variants,sample:[...plan.food,...plan.variants],focused,single};
  if(!Object.hasOwn(suites,suite))throw Error('Invalid suite');
  const tests=suites[suite as keyof typeof suites];
  if(tests.length>9)throw Error('Size');
  function price(input:number,output:number,embedding:number){
    if([input,output,embedding].some(v=>!Number.isSafeInteger(v)||v<0)||input>maximum.guide.input||
       output>maximum.guide.output||embedding>MAX_EMBED)throw Error('Bad receipt');
    return Math.ceil((input*rate.input+output*rate.output+embedding*CARD.embedding)*
      (10000+CARD.fxBasisPoints)/(1000*CARD.usdPer10000Aud));
  }
  const reserve=price(maximum.guide.input,maximum.guide.output,MAX_EMBED);
  const diagnostics=env.SS_GUIDE_REJECTED==='synthetic-only';
  const spec={mode:'operator-only',provider:rate.modelId,turns:tests.length,suite,diagnostics,ceilingMicroAUD:ceiling,
    reservePerTurnMicroAUD:reserve,maxAttempts:1};
  console.log(JSON.stringify(spec));
  if(action==='plan')return;
  if(!current(new Date())||env.SS_GUIDE_COMPARE!=='bounded'||env.SS_TARGET!=='soulstride-staging'||
    env.AWS_PROFILE!=='soulstride'||env.AWS_REGION!==CARD.region)throw Error('Operator opt-in required');
  const cached=env.SS_GUIDE_DIR?readCache(cachePath()).done:undefined;
  const aws=new BedrockRuntimeClient({region:CARD.region,maxAttempts:1});
  const embed=titan(aws),output=journal();
  const threads=new Map<string,Thread>();
  let spent=0,failures=0;
  try{
    await withStaging(async db=>{
      await db.query('SET default_transaction_read_only=on');
      const revision=await activeRevision(db),index=await activeIndex(db);
      if(!index?.semantic||revision==='pilot')throw Error('No active semantic index');
      output.record({kind:'plan',at:new Date(),revision,...spec});
      for(const test of tests){
        if(!current(new Date())||spent+reserve>ceiling||failures>=2)throw Error('Bounded stop');
        const {name,thread,locale,question}=test;
        const prior=(thread&&threads.get(thread))||{anchor:'',history:null};
        const req:Incoming={question,locale,stage:'adult',scope:'sggs',remember:false,hideOriginal:true,
          threadId:'synthetic-eval',requestId:'synthetic-'+name};
        const turn=await planTurn(db,index,req,prior);
        if('direct' in turn)throw Error('Expected a model-backed case');
        const query=turn.plan.embeddingText;
        const known=cached?.get(inputDigest(query));
        output.record({kind:'dispatch',at:new Date(),name,reserveMicroAUD:reserve,cacheHit:!!known});
        const start=Date.now();
        const sample=known??await embed(query,AbortSignal.timeout(3500));
        const embedding=known?0:sample.tokens;
        const evidence=await retrieve(db,turn.plan,sample.vector);
        if(!evidence){
          const charge=price(0,0,embedding);
          spent+=charge;
          const row={kind:'result',name,status:'no_evidence',chargeMicroAUD:charge,spentMicroAUD:spent};
          output.record(row);console.log(JSON.stringify(row));continue;
        }
        const modelStart=Date.now();
        const request={...prompt(req,evidence),modelId:rate.modelId};
        const auto=which==='qwen'||which==='oss';
        if(auto){
          // Client tools are supported. Forced tool selection varies by
          // model. Require a single call in the response, without retries.
          request.toolConfig={tools:request.toolConfig!.tools,toolChoice:{auto:{}}};
          request.system=[{text:request.system![0].text!+
            '\nRespond only with one call of reply. Use the exact requested fields. No extra text, explanation, reasoning or code.'}];
          if(which==='oss')request.additionalModelRequestFields={reasoning_effort:'low'};
        }
        const generated=await aws.send(new ConverseCommand(request),
          {abortSignal:AbortSignal.timeout(26000)});
        const modelMs=Date.now()-modelStart;
        const result=completion(generated,req,evidence);
        // Converse may also supply private reasoning blocks. Ignore them and
        // reject extra prose. Never return or persist those blocks, even if
        // the operator enables rejected-answer diagnostics for other models.
        if(auto&&result.complete&&generated.output?.message?.content?.some(b=>!b.toolUse&&!b.reasoningContent&&b.text?.trim()!=='')){
          result.complete=false;result.issue='invalid_shape';
        }
        const charge=price(result.input,result.output,embedding);
        spent+=charge;
        const checked=assess(result,evidence,req,false);
        const reply='reply' in checked?checked.reply:undefined;
        if(!reply)failures++;
        const meta={kind:'result',name,locale,status:reply?.status??'unavailable',
          reason:'reason' in checked?checked.reason:undefined,ids:reply?.citations.map(v=>v.lineId)??[],
          ms:Date.now()-start,modelMs,exceedsRuntimeDeadline:modelMs>13500,chargeMicroAUD:charge,spentMicroAUD:spent};
        // Private archive only. No raw provider response or metadata. Input
        // questions are compile-time synthetic fixtures, never member text.
        const rejected=diagnostics&&which!=='oss'&&!reply&&result.complete?
          {answer:result.text,suggestedWords:result.suggestedWords}:undefined;
        output.record({...meta,units:{input:result.input,output:result.output,embedding},answer:reply?.message,rejected});
        console.log(JSON.stringify(meta));
        if(thread&&reply?.status==='ok'){
          threads.set(thread,{anchor:reply.citations[0].lineId,
            history:[...prior.history??[],{question,message:reply.message}].slice(-3)});
        }
      }
      if(await activeRevision(db)!==revision)throw Error('Revision moved');
      const summary={kind:'summary',...spec,spentMicroAUD:spent,failures};
      output.record(summary);console.log(JSON.stringify(summary));
      if(failures)process.exitCode=1;
    });
  }finally{output.close();aws.destroy()}
}

main().catch(()=>{
  console.error('Comparison stopped. Check operator settings and reconcile any unacknowledged dispatch before further use.');
  process.exitCode=1;
});
