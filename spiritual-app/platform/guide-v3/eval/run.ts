// Explicitly metered operator evaluation. Runs the real Guide handler locally
// against a private PGlite copy of a verified index and Sydney Bedrock, with
// disposable synthetic members in that local database only. Never bundled.
//
//   SS_EVAL=bounded SS_GUIDE_MODEL=qwen.qwen3-235b-a22b-2507-v1:0 AWS_PROFILE=soulstride
//   AWS_REGION=ap-southeast-2 SS_GUIDE_DIR=<private dir>
//   tsx guide-v3/eval/run.ts <heldout|tuning> <label> <pglite template dir> [conversation ids...]
//
// The template directory is copied first so each run starts from the same
// state. Results go to <SS_GUIDE_DIR>/runs/<label>.jsonl (private, synthetic).
import {cpSync,existsSync,mkdirSync,openSync,writeSync,fsyncSync,closeSync,readFileSync,rmSync,appendFileSync} from 'node:fs';
import {join} from 'node:path';
import {randomUUID,randomBytes} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
import {signIn,authenticate} from '../../auth';
import {consent} from '../../member';
import {guide} from '../../guide';
import {bedrock,type Provider} from '../../provider';
import {supports} from '../../retrieve';
import {CAP,CARD,cost,current,maximum} from '../../pricing';
import {digest} from '../../db';
import {catalogue} from '../../guide-v2/catalogue';
import {localDatabase,privateDir} from '../local';

type Turn={id:string;question:string;kind:string;cite:string;acceptable:string[];exact?:string[]};
type Conversation={id:string;locale:'en'|'hi'|'pa';stage:'child'|'teen'|'young'|'adult';turns:Turn[]};
const [suiteName,label,template,...only]=process.argv.slice(2);
const env=process.env;
const ceiling=Number(env.SS_EVAL_CEILING_MICROS??'600000'); // A$0.60 per process by default
const reserve=cost(maximum.guide);

async function main(){
  if(env.SS_EVAL!=='bounded'||env.AWS_PROFILE!=='soulstride'||env.AWS_REGION!==CARD.region||!current(new Date()))
    throw Error('Explicit bounded evaluation, Sydney profile and current price card required');
  if(!/^[a-z0-9-]{3,64}$/.test(label??'')||!['heldout','tuning'].includes(suiteName))throw Error('Suite and label required');
  const dir=privateDir();
  const runs=join(dir,'runs');mkdirSync(runs,{recursive:true});
  const out=join(runs,label+'.jsonl');
  if(existsSync(out))throw Error('Use a new label');
  const suite=JSON.parse(readFileSync(new URL('./'+suiteName+'.json',import.meta.url),'utf8')) as {conversations:Conversation[]};
  const conversations=suite.conversations.filter(c=>!only.length||only.includes(c.id));
  const work=join(dir,'work-'+label);
  rmSync(work,{recursive:true,force:true});
  cpSync(template,work,{recursive:true});
  const db=await localDatabase(work);
  const c=await catalogue();
  const rows=new Map(c.rows.map(r=>[r.id,r]));
  const fd=openSync(out,'wx',0o600);
  const add=(record:object)=>{const s=JSON.stringify(record)+'\n';writeSync(fd,s);fsyncSync(fd)};
  const base=bedrock();
  let traced:string[][]=[];
  let events:{stage:string;detail?:Record<string,unknown>}[]=[];
  // Observe which candidate passages reach the writer, for retrieval recall.
  const provider:Provider=Object.assign(async(...args:Parameters<Provider>)=>{
    traced.push(supports(args[1]).map(s=>s.citation.lineId));
    return base(...args);
  },base,{trace:(e:{stage:string;candidates?:string[];ms?:number;detail?:Record<string,unknown>})=>{if(e.candidates)traced.push(e.candidates);events.push({stage:e.stage,detail:{...e.detail,...(e.ms?{ms:e.ms}:{})}})}});
  if(base.v3)base.v3.trace=(e)=>{if(e.candidates)traced.push(e.candidates);events.push({stage:e.stage,detail:{...e.detail,...(e.ms?{ms:e.ms}:{})}})};
  let spent=0,heldTotal=0;
  add({kind:'plan',label,suite:suiteName,model:CARD.model,price:CARD.version,at:new Date(),conversations:conversations.map(c=>c.id),
    suiteSha256:digest(readFileSync(new URL('./'+suiteName+'.json',import.meta.url),'utf8').replace(/\r\n/g,'\n'))});
  try{
    for(const conv of conversations){
      const invite=randomBytes(32).toString('base64url'),subject=randomUUID();
      await db.query(`INSERT INTO soul.members(subject,invite_hash,cloud,expires) VALUES ($1,$2,true,now()+interval '3 hours')`,[subject,digest(invite)]);
      const session=await signIn(db,{invite},'192.0.2.70',new Date());
      const user=await authenticate(db,'Bearer '+session.token,new Date());
      await consent(db,user,new Date(),{version:2,allow:true,parent:false});
      const threadId=randomUUID();
      const recent:{question:string;message:string}[]=[];
      let memberSpent=0,memberHeld=0,pendingQuestion:string|undefined;
      for(const turn of conv.turns){
        if(spent+heldTotal+reserve>ceiling)throw Error('Evaluation ceiling reached');
        traced=[];events=[];
        const body={requestId:randomUUID(),threadId,question:turn.question,locale:conv.locale,stage:conv.stage,
          scope:'sggs',remember:false,hideOriginal:false,recent:recent.slice(-3),
          ...(pendingQuestion&&pendingQuestion!==turn.question?{pendingQuestion}:{})};
        pendingQuestion=undefined;
        const begin=Date.now();
        const reply=await guide(db,user,body,provider,()=>new Date());
        const ms=Date.now()-begin;
        const charge=(reply.budget?.spentMicros??memberSpent)-memberSpent;
        memberSpent+=charge;spent+=charge;
        // A lost receipt keeps its conservative hold (never replayed). Record it.
        const held=reply.budget?.heldMicros??0;
        heldTotal+=Math.max(0,held-memberHeld);memberHeld=held;
        const citations=reply.citations.map(r=>{
          const row=rows.get(r.lineId);
          return {lineId:r.lineId,resolves:!!row&&row.original===r.quote,ang:row?.ang,author:row?.author,passage:row?.passage};
        });
        add({kind:'result',conversation:conv.id,turn:turn.id,locale:conv.locale,stage:conv.stage,question:turn.question,
          status:reply.status,message:reply.message,citations,candidates:traced,events,ms,chargeMicros:charge,heldMicros:reply.budget?.heldMicros??0});
        console.log(JSON.stringify({turn:turn.id,status:reply.status,cited:citations.map(c=>c.lineId),ms,charge}));
        if(reply.status==='ok'||reply.status==='uncertain')recent.push({question:turn.question,message:reply.message});
        else if(reply.status==='unavailable')pendingQuestion=turn.question;
        await delay(400);
      }
      await db.query('UPDATE soul.members SET active=false,cloud=false WHERE subject=$1',[subject]);
      await db.query('DELETE FROM soul.sessions WHERE subject=$1',[subject]);
      await db.query('DELETE FROM soul.threads WHERE subject=$1',[subject]);
    }
  }finally{
    add({kind:'summary',spentMicroAUD:spent,heldMicroAUD:heldTotal,cap:CAP,at:new Date()});
    closeSync(fd);
    appendFileSync(join(dir,'spend.jsonl'),JSON.stringify({label,suite:suiteName,spentMicroAUD:spent,heldMicroAUD:heldTotal,at:new Date()})+'\n');
    console.log('spent micro-AUD',spent,'held',heldTotal);
    await db.close();
    rmSync(work,{recursive:true,force:true});
  }
}
main().catch(e=>{console.error('Evaluation stopped:',e instanceof Error?e.message:'unknown');process.exitCode=1});
