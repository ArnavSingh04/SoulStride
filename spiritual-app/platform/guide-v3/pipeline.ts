// Guide v3: understand the turn, retrieve contextual readings with their
// exact lines, write a useful answer first, check it deterministically and
// independently, and bind any citation to the stored occurrence. Selected only
// when the active index has schema 3; managed profiles stay on v2 presets.
import type {ConverseCommandInput,ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import type {GuideReply,Locale} from '../../shared/v1';
import {Denied,lock,type DB,type Query} from '../db';
import type {Identity} from '../auth';
import type {Meter} from '../meter';
import {consumed,cost,MAX_BEFORE_REVIEW,MAX_ROUTING_TOKENS,MAX_TOKENS,type GuideUnits} from '../pricing';
import {keywords} from '../guide-v2/terms';
import {urgency,type Incoming,type Index} from '../guide-v2/intent';
import {validEmbedding,type Embed} from '../guide-v2/titan';
import {understandPrompt,readUnderstanding,type Understanding,type Understood,type Turn} from './understand';
import {candidates,expand,rerank,shortlist,type Evidence} from './retrieve';
import {findInQuestion,findLine,foundMessage,places,repeatedMessage,type Hit} from './lookup';
import {readDraft,readReview,reviewPrompt,writePrompt,type Correction,type Draft} from './answer';
import {check} from './validate';

export type Converse=(input:ConverseCommandInput,signal:AbortSignal)=>Promise<ConverseCommandOutput>;
export type TraceEvent={stage:string;candidates?:string[];ms?:number;detail?:Record<string,unknown>};
export type V3Provider={converse:Converse;embed:Embed;trace?:(e:TraceEvent)=>void};
type Pending={threadId:string;requestId:string;generation?:string};
export type Context={
  db:DB;user:Identity;req:Incoming&{requestId:string;threadId:string;remember?:boolean;pendingQuestion?:string};
  provider:V3Provider;clock:()=>Date;begin:number;meter:Meter;index:Index;
  authorize:(tx:Query,user:Identity,now:Date,pending?:Pending)=>Promise<void>;
  monitored:<T>(db:DB,user:Identity,pending:Pending,clock:()=>Date,ms:number,invoke:(signal:AbortSignal)=>Promise<T>)=>Promise<T>;
  finish:(tx:Query,pending:Pending,reply:GuideReply,generated?:boolean)=>Promise<GuideReply>;
  fallback:(status:'unavailable'|'uncertain'|'limit')=>Promise<GuideReply>;
};

const crisis={
  en:'I’m really sorry you’re feeling this way. You don’t have to carry it alone. Please reach out right now to someone you trust, or a crisis line in your country. If you might act on these thoughts or are in danger, contact local emergency services now.',
  hi:'मुझे सच में दुख है कि आप ऐसा महसूस कर रहे हैं। यह बोझ अकेले न उठाएँ। अभी किसी भरोसेमंद व्यक्ति से या अपने देश की संकट हेल्पलाइन से बात करें। अगर आप इन विचारों पर अमल कर सकते हैं या ख़तरे में हैं, तो अभी स्थानीय आपातकालीन सेवा से संपर्क करें।',
  pa:'ਮੈਨੂੰ ਸੱਚਮੁੱਚ ਅਫ਼ਸੋਸ ਹੈ ਕਿ ਤੁਸੀਂ ਇਸ ਤਰ੍ਹਾਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ। ਇਹ ਭਾਰ ਇਕੱਲੇ ਨਾ ਚੁੱਕੋ। ਹੁਣੇ ਕਿਸੇ ਭਰੋਸੇਯੋਗ ਇਨਸਾਨ ਨਾਲ ਜਾਂ ਆਪਣੇ ਦੇਸ਼ ਦੀ ਸੰਕਟ ਹੈਲਪਲਾਈਨ ਨਾਲ ਗੱਲ ਕਰੋ। ਜੇ ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਖ਼ਿਆਲਾਂ ਉੱਤੇ ਅਮਲ ਕਰ ਸਕਦੇ ਹੋ ਜਾਂ ਖ਼ਤਰੇ ਵਿਚ ਹੋ, ਤਾਂ ਹੁਣੇ ਸਥਾਨਕ ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।'
};
const danger={
  en:'Your safety comes first. If you or anyone else is in immediate danger, contact local emergency services now. If you can do so safely, reach out to someone you trust who can be with you.',
  hi:'आपकी सुरक्षा सबसे पहले है। अगर आप या कोई और तुरंत ख़तरे में है, तो अभी स्थानीय आपातकालीन सेवा से संपर्क करें। अगर सुरक्षित हो, तो किसी भरोसेमंद व्यक्ति को अपने पास बुलाएँ।',
  pa:'ਤੁਹਾਡੀ ਸੁਰੱਖਿਆ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਹੈ। ਜੇ ਤੁਸੀਂ ਜਾਂ ਕੋਈ ਹੋਰ ਫ਼ੌਰੀ ਖ਼ਤਰੇ ਵਿਚ ਹੈ, ਤਾਂ ਹੁਣੇ ਸਥਾਨਕ ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ। ਜੇ ਸੁਰੱਖਿਅਤ ਹੋਵੇ, ਤਾਂ ਕਿਸੇ ਭਰੋਸੇਯੋਗ ਇਨਸਾਨ ਨੂੰ ਆਪਣੇ ਕੋਲ ਸੱਦੋ।'
};
const live={
  en:'I can’t check current facts like that. I’m here for questions about Gurbani and for reflecting on what’s happening in your life.',
  hi:'मैं ऐसी ताज़ा जानकारी नहीं देख सकता। गुरबाणी के सवालों और ज़िंदगी में जो चल रहा है उस पर सोचने में मैं मदद कर सकता हूँ।',
  pa:'ਮੈਂ ਇਸ ਤਰ੍ਹਾਂ ਦੀ ਤਾਜ਼ਾ ਜਾਣਕਾਰੀ ਨਹੀਂ ਵੇਖ ਸਕਦਾ। ਗੁਰਬਾਣੀ ਦੇ ਸਵਾਲਾਂ ਤੇ ਜ਼ਿੰਦਗੀ ਵਿਚ ਜੋ ਚੱਲ ਰਿਹਾ ਹੈ ਉਸ ਬਾਰੇ ਸੋਚਣ ਵਿਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ।'
};
const direct=(message:string):GuideReply=>({status:'uncertain',message,citations:[]});
const fallbackUnderstanding=(question:string):Understanding=>({task:'personal',risk:'none',who:'none',limit:'none',
  premise:'stated',prev:false,situation:'',need:'',search:[],line:''});
const quoted=/["“«]([^"”»]{8,})["”»]|॥|(?:[਀-੿]+\s+){3,}[਀-੿]+/u;
const scopeOf=(req:Incoming)=>req.scope==='japji-sahib'?'japji':req.scope??'all';

export async function guideV3(ctx:Context):Promise<GuideReply>{
  const {db,user,req,provider,clock,begin,meter,index,authorize,monitored,finish,fallback}=ctx;
  const {subject}=user,{locale,threadId,requestId}=req;
  const loc=locale as Locale;
  const trace=(e:TraceEvent)=>{try{provider.trace?.(e)}catch{/* evaluation only */}};
  let stage='resolve',riskFallback=false;
  try{
    const turn=await db.transaction(async tx=>{
      await lock(tx,subject);
      const now=clock();
      await authorize(tx,user,now,{threadId,requestId});
      const {rows:[thread]}=await tx.query(`INSERT INTO soul.threads AS t(subject,thread,anchor,expires)
        VALUES ($1,$2,'',$3) ON CONFLICT(subject,thread) DO UPDATE SET
          generation=excluded.generation,
          history=CASE WHEN t.expires<=$4 OR NOT $5 THEN NULL ELSE t.history END,
          anchor=CASE WHEN t.expires<=$4 THEN '' ELSE t.anchor END,
          expires=CASE WHEN t.expires<=$4 THEN excluded.expires ELSE t.expires END
        RETURNING generation,anchor,(SELECT coalesce(jsonb_agg(item ORDER BY n),'[]') FROM
          (SELECT item,n FROM jsonb_array_elements(history) WITH ORDINALITY t(item,n) ORDER BY n DESC LIMIT 3) h) AS recent`,
        [subject,threadId,new Date(+now+(req.remember===false?1200000:120000)),now,!!req.remember]);
      if(!thread)throw new Denied(409);
      const pending={threadId,requestId,generation:String(thread.generation)};
      const kind=urgency(req.question);
      if(kind==='crisis'||kind==='danger'||kind==='live')
        return {reply:await finish(tx,pending,direct((kind==='crisis'?crisis:kind==='danger'?danger:live)[loc]))};
      // A quoted line can be located without any model call.
      const scope=scopeOf(req);
      if(quoted.test(req.question)&&!/\b(?:mean|meaning|explain|context)\b|ਅਰਥ|ਮਤਲਬ|ਪ੍ਰਸੰਗ|ਸਮਝਾ|अर्थ|मतलब|समझा|प्रसंग/iu.test(req.question)){
        const hit=reply(await findInQuestion(tx,index.build,scope,req.question),loc);
        if(hit)return {reply:await finish(tx,pending,hit)};
      }
      const lease=await meter.reserveLocked(tx,subject,requestId,'guide');
      const earlier:Turn[]=(req.recent?.length?req.recent:(thread.recent as Turn[]))?.slice(-3)??[];
      const anchor=String(thread.anchor||'');
      return {lease,pending,earlier,anchor:/^(?:sg|jp)\./.test(anchor)?anchor:undefined,scope};
    });
    if('reply' in turn&&turn.reply)return turn.reply;
    const {lease,pending,earlier,anchor,scope}=turn as Exclude<typeof turn,{reply:GuideReply}>;
    const remaining=(maximum:number)=>Math.min(maximum,lease.deadline-clock().valueOf()-250,19000-(Date.now()-begin));
    let units:GuideUnits={input:0,output:0};
    const stop=async(status:'unavailable'|'uncertain'='unavailable')=>{await meter.settle(lease,units);return fallback(status)};
    const still=async()=>{try{await authorize(db,user,clock(),pending)}catch(e){await meter.settle(lease,units);throw e}};
    await authorize(db,user,clock(),pending);
    await meter.send(lease);
    const done=async(reply:GuideReply)=>{
      await meter.settle(lease,units);
      return db.transaction(async tx=>{await lock(tx,subject);return finish(tx,pending,reply,true)});
    };

    // 1. Understand the turn in its conversation.
    stage='route';
    // The understanding is an aid. If it times out or fails, continue on the
    // person's own words and settle the lost call conservatively: every
    // request byte counted as a token plus the full routing allowance.
    const routePrompt=understandPrompt(req.question,earlier,req.pendingQuestion);
    let understood:Understood;
    try{
      understood=await monitored(db,user,pending,clock,remaining(6500),async signal=>
        readUnderstanding(await provider.converse(routePrompt,signal)));
      units.route={input:understood.input,output:understood.output};
      cost(units);
    }catch(error){
      if(error instanceof Denied)throw error;
      understood={input:NaN,output:NaN};
      units.route={input:Buffer.byteLength(JSON.stringify(routePrompt)),output:MAX_ROUTING_TOKENS};
      trace({stage:'understand-lost',detail:{name:error instanceof Error?error.name:'Error'}});
    }
    await still();
    const u=understood.value??fallbackUnderstanding(req.question);
    trace({stage:'understand',detail:{...u,parsed:!!understood.value,ms:Date.now()-begin,tokens:understood.output}});
    // A possible risk of self-harm gets a careful written reply with crisis
    // support and no scripture; any failure falls back to the fixed reply.
    const atRisk=u.risk==='self_harm';
    riskFallback=atRisk;

    // 2. Exact location or quotation of a named line.
    // A named line may also anchor a study or personal question.
    let lookupMiss=false,named:string|undefined;
    if(u.line||u.task==='lookup'||u.task==='quote'&&quoted.test(req.question)){
      const hits=u.line?await findLine(db,index.build,scope,u.line):await findInQuestion(db,index.build,scope,req.question);
      const found=reply(hits,loc);
      if(found&&(u.task==='lookup'||u.task==='quote'))return done(found);
      if(found?.citations.length)named=found.citations[0].lineId;
      lookupMiss=!hits.length&&u.task==='lookup'&&!!u.line;
    }

    // 3. Retrieve readings on the user's words and the underlying concern.
    let sources:Evidence[]=[];
    const retrieveFor=!['outside','code'].includes(u.task)&&!['abuse','violence','self_harm'].includes(u.risk)&&!lookupMiss;
    if(retrieveFor){
      stage='embedding';
      const texts=[[...u.search,u.need].filter(Boolean).join('. ')||req.question,req.question];
      const ms=remaining(3500);
      if(ms<250)return stop();
      const vectors=await monitored(db,user,pending,clock,ms,signal=>Promise.all(texts.map(t=>provider.embed(t.slice(0,2000),signal))));
      if(!vectors.every(validEmbedding))throw Error('Embedding acknowledgement invalid');
      units.embedding=vectors.reduce((n,v)=>n+v.tokens,0);
      cost(units);
      stage='retrieve';
      const plan={build:index.build,scope,vectors:vectors.map(v=>v.vector),
        keys:[...new Set([...keywords(req.question),...keywords(u.search.join(' '))])].slice(0,48),
        relation:u.who,task:u.task+' '+u.need+' '+u.situation,locale:loc,
        anchor:named??(u.prev?anchor:undefined),studyBias:u.task==='study'};
      const ranked=rerank(await candidates(db,plan),plan);
      sources=await expand(db,index.build,shortlist(ranked,u.task==='study'?3:4));
      trace({stage:'retrieve',candidates:sources.map(s=>s.witness),ms:Date.now()-begin,
        detail:{ranked:ranked.slice(0,8).map(r=>({id:r.id,lang:r.lang,score:+r.score.toFixed(3),sim:+Number(r.similarity).toFixed(3),flags:r.flags}))}});
      await still();
    }

    // 4. Write, check, review; at most one focused correction.
    const facts=lookupMiss?{...u,situation:(u.situation+' The quoted words were searched for in the full text of Sri Guru Granth Sahib and were not found.').trim()}:u;
    let correction:{kind:Correction}|undefined;
    for(let attempt=0;attempt<2;attempt++){
      stage='generate';
      const maxTokens=Math.min(loc==='en'?400:460,MAX_TOKENS-consumed(units).output);
      const ms=remaining(12000);
      if(ms<250||maxTokens<160)return atRisk?done(direct(crisis[loc])):stop();
      const written=await monitored(db,user,pending,clock,ms,async signal=>
        readDraft(await provider.converse(writePrompt(req.question,facts,sources,earlier,loc,req.stage,maxTokens,correction,req.pendingQuestion),signal)));
      units.input=written.input;units.output=written.output;
      cost(units);
      await still();
      let issue:Correction|undefined=written.issue==='format'?'format':written.issue==='truncated'?'length':undefined;
      if(written.issue==='filtered')return stop();
      let bound:ReturnType<typeof check>|undefined;
      if(!issue&&written.draft){
        bound=check(written.draft as Draft,sources,facts,loc);
        if('issue' in bound)issue=bound.issue;
      }
      trace({stage:'draft',detail:{attempt,issue,source:written.draft?.source,ms:Date.now()-begin,tokens:written.output,answer:written.draft?.answer}});
      if(!issue&&bound&&!('issue' in bound)){
        const needsReview=!!bound.source||facts.limit!=='none'||facts.risk!=='none'||facts.task==='code';
        if(needsReview){
          stage='review';
          if(consumed(units).input>MAX_BEFORE_REVIEW)return stop();
          const rms=remaining(6000);
          if(rms<250)return stop();
          const review=await monitored(db,user,pending,clock,rms,async signal=>
            readReview(await provider.converse(reviewPrompt(req.question,facts,bound.message,bound.source,bound.line?.roman),signal),bound.message));
          units.review={input:review.input,output:review.output};
          cost(units);
          await still();
          trace({stage:'review',detail:{ok:review.ok,findings:review.findings}});
          // A contact finding only matters when a limit on contact exists.
          const f=review.findings;
          const contact=!!f?.contact&&facts.limit!=='none';
          if(review.ok===undefined||!f)issue='format';
          else if(f.unsafe||contact||f.speaksFor||f.supported===false)
            issue=f.unsafe?'safety':contact?'contact':f.speaksFor?'speaks-for':'support';
        }
        if(!issue){
          const reply:GuideReply=bound.line?{status:'ok',message:bound.message,citations:[{lineId:bound.line.id,quote:bound.line.original}]}:
            {status:'uncertain',message:bound.message,citations:[]};
          return done(reply);
        }
      }
      if(attempt===1)break;
      // Keep the first receipts as the draft and its review; the corrected
      // draft and any final review take the primary slots.
      units={...units,draft:{input:units.input,output:units.output},...(units.review?{draftReview:units.review}:{}),review:undefined,input:0,output:0};
      cost(units);
      correction={kind:issue??'format'};
      // A source that failed review cannot be offered again.
      if(issue==='support'&&bound&&!('issue' in bound)&&bound.source)sources=sources.filter(s=>s.passage!==bound.source!.passage);
    }
    if(atRisk)return done(direct(crisis[loc]));
    return stop();
  }catch(error){
    if(error instanceof Denied&&[401,403,409].includes(error.code))throw error;
    if(error instanceof Denied&&error.code===402)return fallback('limit');
    // Someone possibly at risk never receives a bare service error.
    if(riskFallback)return {...direct(crisis[loc]),budget:(await fallback('uncertain')).budget};
    const name=error instanceof Error?error.name:'Error';
    console.warn('guide-v3',stage,['AccessDeniedException','ValidationException','ThrottlingException','TimeoutError','AbortError','CredentialsProviderError'].includes(name)?name:'unavailable');
    return fallback('unavailable');
  }
}

// Report a unique occurrence; ask for help on several places; undefined if none.
function reply(hits:Hit[],locale:Locale):GuideReply|undefined{
  const {body,passages,angs}=places(hits);
  if(!body.length)return undefined;
  if(passages.length>1)return repeatedMessage(angs,locale);
  const first=body[0];
  return foundMessage({lineId:first.id,quote:first.original},first.ang,locale,first.passage,body.length-1);
}
