import {z} from 'zod';
import {locales,stages,type GuideReply,type Locale} from '../shared/v1';
import {identifier,type Identity} from './auth';
import {Denied,digest,limited,lock,type DB,type Query} from './db';
import {Meter} from './meter';
import type {Output,Provider} from './provider';
import {retrieve,supports,type Evidence} from './retrieve';
import {activeIndex,planTurn,sensitivity,type Incoming,type Plan,type Turn} from './guide-v2/intent';
import {pilot} from './guide-v2/legacy';
import {literalKey} from './guide-v2/terms';
import {validEmbedding} from './guide-v2/titan';

const request=z.strictObject({
  requestId:identifier,threadId:identifier,question:z.string().trim().min(1).max(750),
  locale:z.enum(locales),stage:z.enum(stages),scope:identifier.optional(),remember:z.boolean().optional(),
  dailyMinutes:z.number().int().positive().optional(),hideOriginal:z.boolean().optional(),
  recent:z.array(z.strictObject({question:z.string().trim().min(1).max(750),message:z.string().trim().min(1).max(750)})).max(3).optional()
});
// Only the fixed questions shown by mobile/guide are eligible for managed
// profiles. Check the full text, locale and scope before creating a thread.
const presets={
  en:['What helps when I feel jealous?','Tell me more','What can I do when I worry?','What does fearless mean in the opening?'],
  hi:['मुझे जलन हो तो क्या करूँ?','और समझाएँ','चिंता हो तो क्या करूँ?','शुरुआत में निर्भय का क्या अर्थ है?'],
  pa:['ਜਦੋਂ ਮੈਨੂੰ ਸਾੜਾ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?','ਹੋਰ ਸਮਝਾਓ','ਜਦੋਂ ਮੈਨੂੰ ਫ਼ਿਕਰ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?','ਸ਼ੁਰੂ ਵਿੱਚ ਨਿਰਭਉ ਦਾ ਕੀ ਅਰਥ ਹੈ?']
};
function approvedPreset({locale,scope,question}:z.infer<typeof request>){
  const [jealous,more,worry,fearless]=presets[locale];
  if(scope==='japji'||scope==='japji-sahib')return [jealous,more,fearless].includes(question);
  if(!scope||scope==='all'||scope==='sggs')return [jealous,more,worry].includes(question);
  return false;
}
const messages={
  uncertain:{
    en:'I can’t identify a single passage with confidence. Can you share a few exact words or the pauri number?',
    hi:'पंक्ति की पहचान पक्की नहीं है। क्या आप उसके कुछ शब्द या पौड़ी का नंबर बता सकते हैं?',
    pa:'ਪੰਕਤੀ ਦੀ ਪਛਾਣ ਪੱਕੀ ਨਹੀਂ ਹੋਈ। ਕੀ ਤੁਸੀਂ ਕੁਝ ਹੋਰ ਸ਼ਬਦ ਜਾਂ ਪਉੜੀ ਦਾ ਨੰਬਰ ਦੱਸ ਸਕਦੇ ਹੋ?'
  },
  unavailable:{
    en:'The Guide is unavailable. Try later or open the Reader.',
    hi:'अभी मार्गदर्शन उपलब्ध नहीं है। थोड़ी देर बाद कोशिश करें या पाठ खोलें।',
    pa:'ਹੁਣੇ ਮਾਰਗਦਰਸ਼ਨ ਉਪਲਬਧ ਨਹੀਂ। ਕੁਝ ਦੇਰ ਬਾਅਦ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਪਾਠ ਖੋਲ੍ਹੋ।'
  },
  limit:{
    en:'Your shared monthly limit is reached. Reading and lessons still work.',
    hi:'इस महीने की साझा सीमा पूरी हो गई। आप पाठ पढ़ सकते हैं और सीखना जारी रख सकते हैं।',
    pa:'ਇਸ ਮਹੀਨੇ ਦੀ ਸਾਂਝੀ ਹੱਦ ਪੂਰੀ ਹੋ ਗਈ। ਪਾਠ ਪੜ੍ਹ ਸਕਦੇ ਹੋ ਤੇ ਸਿੱਖਣਾ ਜਾਰੀ ਰੱਖ ਸਕਦੇ ਹੋ।'
  }
};
export function acceptable(text:string,lang:Locale,source:Evidence,child:boolean,hideOriginal=true){
  if(!text||text.length>(child?240:740)||/UNSURE|[<>॥]|https?:|\b(?:ang|pauri|sggs)\s*[.:#]?\s*\p{N}|(?:ਅੰਗ|अंग|ਪਉੜੀ|पौड़ी)\s*\p{N}|\b(?:sg|jp)\.\d|\[[ABC]\]/iu.test(text))return false;
  if(/[“”"«»]/u.test(text)||/\b(?:the guru|gurbani|scripture|sggs)\s+(?:says|said|states|reads|commands)\b/iu.test(text))return false;
  if(lang!=='pa'&&hideOriginal&&/[\u0a00-\u0a7f]/u.test(text))return false;
  const expected={en:/[a-z]/i,hi:/[\u0900-\u097f]/u,pa:/[\u0a00-\u0a7f]/u}[lang];
  const letters=Array.from(text).filter(l=>/\p{L}/u.test(l));
  if(letters.length<5||letters.filter(l=>expected.test(l)).length/letters.length<0.83)return false;
  const normalized=literalKey(text);
  return !supports(source).some(group=>group.context.some(c=>{
    const key=literalKey(c.quote);
    return key.length>8&&normalized.includes(key);
  }));
}

function validate(output:Output,source:Evidence,req:Incoming,child:boolean):GuideReply|undefined {
  if(!output.complete||!acceptable(output.text,req.locale,source,child,req.hideOriginal))return;
  const labels=output.support??(source.fromIndex?undefined:['A']);
  if(!labels||labels.length>2||labels.length!==new Set(labels).size)return;
  const candidates=supports(source),citations=[];
  for(const label of labels){
    if(!/^[ABC]$/.test(label))return;
    const hit=candidates[label.charCodeAt(0)-65];
    if(!hit||!hit.context.some(c=>c.lineId===hit.citation.lineId&&c.quote===hit.citation.quote))return;
    citations.push(hit.citation);
  }
  // NONE can never carry a doctrinal claim with an invented attribution.
  if(!citations.length&&/(?:guru|gurbani|scripture|shabad|sggs|ਗੁਰੂ|ਬਾਣੀ|ਸ਼ਬਦ|गुरु|गुरबाणी|ग्रंथ)/iu.test(output.text))return;
  return {status:citations.length?'ok':'uncertain',message:output.text,citations};
}

type Pending={threadId:string;requestId:string;generation?:string};
const cancellation=(subject:string,p:Pending)=>'guide-cancel:'+digest(JSON.stringify([subject,p.threadId,p.requestId]));

async function authorize(tx:Query,user:Identity,now:Date,pending?:Pending) {
  const {rows:[row]}=await tx.query(`SELECT m.cloud,m.managed,
    coalesce((SELECT approved AND version=2 AND (NOT m.managed OR visit_hash=$2)
        FROM soul.guide_consent WHERE subject=$1),NOT m.managed AND NOT $7::boolean) AS approved,
    ($5::uuid IS NULL OR EXISTS(SELECT 1 FROM soul.threads
      WHERE subject=$1 AND thread=$4 AND generation=$5 AND expires>$3)) AS valid,
    EXISTS(SELECT 1 FROM soul.limits WHERE bucket=$6 AND expires>$3) AS cancelled
    FROM soul.members m JOIN soul.sessions s USING(subject)
    WHERE m.subject=$1 AND s.token_hash=$2 AND m.active AND m.expires>$3 AND s.expires>$3`,
    [user.subject,user.tokenHash,now,pending?.threadId??null,pending?.generation??null,
      pending?cancellation(user.subject,pending):null,!!user.explicitConsent]);
  if(!row)throw new Denied(401);
  if(!row.cloud||row.managed!==user.managed||!row.valid||row.cancelled)throw new Denied(409);
  if(!row.approved)throw new Denied(403);
}

// A short-lived hashed tombstone also handles cancellation arriving before
// dispatch. It hides no prior messages and cannot cancel a different turn.
export async function cancelGuide(db:DB,user:Identity,threadId:string,requestId:string,clock=()=>new Date()){
  const target={threadId:identifier.parse(threadId),requestId:identifier.parse(requestId)};
  return db.transaction(async tx=>{
    await lock(tx,user.subject);
    const now=clock();
    await authorize(tx,user,now);
    await tx.query(`INSERT INTO soul.limits(bucket,count,expires) VALUES($1,1,$2)
      ON CONFLICT(bucket) DO UPDATE SET expires=excluded.expires`,
      [cancellation(user.subject,target),new Date(+now+180000)]);
    return {ok:true};
  });
}

const limitedEvidence={
  en:'I haven’t found a passage that clearly addresses that. I don’t want to turn a loose connection into a rule. If there’s a choice weighing on you, tell me which part is hardest.',
  hi:'मुझे ऐसा अंश नहीं मिला जो इस बात पर साफ़ रोशनी डाले। हल्के से मेल को नियम मानना ठीक नहीं होगा। फ़ैसले का कौन सा हिस्सा आपको सबसे कठिन लग रहा है?',
  pa:'ਮੈਨੂੰ ਅਜਿਹਾ ਅੰਸ਼ ਨਹੀਂ ਮਿਲਿਆ ਜੋ ਇਸ ਗੱਲ ਉੱਤੇ ਸਾਫ਼ ਚਾਨਣਾ ਪਾਵੇ। ਥੋੜ੍ਹੀ ਜਿਹੀ ਸਾਂਝ ਨੂੰ ਨਿਯਮ ਮੰਨਣਾ ਠੀਕ ਨਹੀਂ ਹੋਵੇਗਾ। ਫ਼ੈਸਲੇ ਦਾ ਕਿਹੜਾ ਹਿੱਸਾ ਸਭ ਤੋਂ ਔਖਾ ਲੱਗਦਾ ਹੈ?'
};

type Next={reply:GuideReply}|{source:Evidence}|{embed:Plan};
async function choose(tx:Query,subject:string,req:Incoming,thread:{anchor:string;history:Turn[]|null},now:Date,provider:Provider):Promise<Next>{
  const index=await activeIndex(tx);
  if(!index){
    const urgent=sensitivity(req);
    if(urgent&&'direct' in urgent)return {reply:urgent.direct};
    const backup=await pilot(tx,subject,req,now);
    if(backup?.annotation)return {source:backup};
    return {reply:{status:'uncertain',message:messages.uncertain[req.locale],citations:backup?[backup.citation]:[]}};
  }
  const decision=await planTurn(tx,index,req,thread);
  if('direct' in decision)return {reply:decision.direct};
  const {plan}=decision;
  if(index.semantic&&!plan.exact&&provider.embed)return {embed:plan};
  const source=await retrieve(tx,plan);
  return source?{source}:{reply:{status:'uncertain',message:limitedEvidence[req.locale],citations:[]}};
}

// Do not keep a database transaction open while a model request is running.
// Cancellation and consent changes abort lengthy calls. A lost billable
// acknowledgement remains reserved, even when the caller has disappeared.
async function monitored<T>(db:DB,user:Identity,pending:Pending,clock:()=>Date,ms:number,invoke:(signal:AbortSignal)=>Promise<T>){
  if(ms<250)throw new Denied(503);
  const controller=new AbortController();
  const deadline=setTimeout(()=>controller.abort(),ms);
  let finished=false;
  const watch=async()=>{
    try{
      await authorize(db,user,clock(),pending);
      if(!finished)timer=setTimeout(watch,1400);
    }catch{controller.abort()}
  };
  let timer=setTimeout(watch,1400);
  try{return await invoke(controller.signal)}
  finally{finished=true;clearTimeout(timer);clearTimeout(deadline)}
}

export async function guide(db:DB,user:Identity,body:unknown,provider:Provider,clock:()=>Date):Promise<GuideReply>{
  const begin=Date.now();
  const req=request.parse(body),{locale,threadId,requestId}=req;
  const {subject}=user;
  const meter=new Meter(db,clock);
  const fallback=async(status:keyof typeof messages):Promise<GuideReply>=>({
    status,message:messages[status][locale],citations:[],budget:await meter.budget(subject)
  });
  if(!user.cloud||(!user.managed&&req.stage==='child'))return fallback('unavailable');
  if(user.managed){
    if(!approvedPreset(req)||req.recent?.length)return fallback('unavailable');
    req.stage='child';req.remember=false;req.recent=undefined;
  }
  await limited(db,'guide',subject,8,clock());

  const finish=async(tx:Query,pending:Pending,reply:GuideReply):Promise<GuideReply>=>{
    const now=clock();
    await authorize(tx,user,now,pending);
    if(reply.status==='ok'&&reply.citations.length){
      const [primary]=reply.citations;
      const entry={question:req.question,message:reply.message,lineId:primary.lineId};
      const history=req.remember?JSON.stringify([entry]):null;
      const expires=new Date(+now+(req.remember?30*86400:1200)*1000);
      const {rows}=await tx.query(`UPDATE soul.threads SET anchor=$3,expires=$4,
        history=CASE WHEN $5::jsonb IS NULL THEN NULL
          WHEN jsonb_array_length(history)>=40 THEN (history-0)||$5::jsonb
          ELSE (coalesce(history,'[]'::jsonb)||$5::jsonb) END
        WHERE subject=$1 AND thread=$2 AND generation=$6 AND expires>$7 RETURNING generation`,
        [subject,threadId,primary.lineId,expires,history,pending.generation,now]);
      if(!rows.length)throw new Denied(409);
    }
    return {...reply,budget:await meter.budgetLocked(tx,subject)};
  };
  try{
    const turn=await db.transaction(async tx=>{
      await lock(tx,subject);
      const now=clock();
      await authorize(tx,user,now,{threadId,requestId});
      // A fresh generation per turn prevents an older overlapping reply
      // from appending after a new question, a deletion or a timeout.
      const {rows:[thread]}=await tx.query(`INSERT INTO soul.threads AS t(subject,thread,anchor,expires)
        VALUES ($1,$2,'',$3) ON CONFLICT(subject,thread) DO UPDATE SET
          generation=excluded.generation,
          history=CASE WHEN t.expires<=$4 OR NOT $5 THEN NULL ELSE t.history END,
          anchor=CASE WHEN t.expires<=$4 THEN '' ELSE t.anchor END,
          expires=CASE WHEN t.expires<=$4 THEN excluded.expires ELSE t.expires END
        RETURNING generation,anchor,(SELECT coalesce(jsonb_agg(item ORDER BY n),'[]') FROM
          (SELECT item,n FROM jsonb_array_elements(history) WITH ORDINALITY t(item,n) ORDER BY n DESC LIMIT 3) h) AS recent`,
        [subject,threadId,new Date(+now+120000),now,!!req.remember]);
      if(!thread)throw new Denied(409);
      const pending={threadId,requestId,generation:String(thread.generation)};
      const history=thread.recent as Turn[];
      const next=await choose(tx,subject,req,{anchor:String(thread.anchor),history:history.length?history:null},clock(),provider);
      if('reply' in next)return {reply:await finish(tx,pending,next.reply)};
      const lease=await meter.reserveLocked(tx,subject,requestId,'guide');
      return {next,lease,pending};
    });
    if(turn.reply)return turn.reply;
    const {next,lease,pending}=turn;
    const remaining=(maximum:number)=>Math.min(maximum,lease.deadline-clock().valueOf()-250,19000-(Date.now()-begin));
    await authorize(db,user,clock(),pending);
    await meter.send(lease);
    let source:Evidence,embedding=0;
    if('embed' in next){
      const sample=await monitored(db,user,pending,clock,remaining(3500),signal=>provider.embed!(next.embed.embeddingText,signal));
      if(!validEmbedding(sample))throw Error('Embedding acknowledgement invalid');
      embedding=sample.tokens;
      let hit;
      try{
        hit=await retrieve(db,next.embed,sample.vector);
        await authorize(db,user,clock(),pending);
      }catch(error){
        await meter.settle(lease,{input:0,output:0,embedding});throw error;
      }
      if(!hit){
        await meter.settle(lease,{input:0,output:0,embedding});
        return {status:'uncertain',message:limitedEvidence[locale],citations:[],budget:await meter.budget(subject)};
      }
      source=hit;
    }else source=next.source;
    const result=await monitored(db,user,pending,clock,remaining(13500),signal=>provider(req,source,signal));
    await meter.settle(lease,{input:result.input,output:result.output,...(embedding?{embedding}:{})});
    const reply=validate(result,source,req,user.managed);
    if(!reply){
      console.warn('guide',result.complete?'invalid_output':'incomplete');
      return fallback(source.fromIndex?'unavailable':'uncertain');
    }
    return await db.transaction(async tx=>{await lock(tx,subject);return finish(tx,pending,reply)});
  }catch(error){
    if(error instanceof Denied&&(error.code===409||error.code===401||error.code===403))throw error;
    if(error instanceof Denied&&error.code===402)return fallback('limit');
    // Never print provider messages, requests or personal text.
    const name=error instanceof Error?error.name:'Error';
    console.warn('guide',['AccessDeniedException','ValidationException','ThrottlingException','TimeoutError','AbortError','CredentialsProviderError'].includes(name)?name:'unavailable');
    return fallback('unavailable');
  }
}
