import {z} from 'zod';
import {locales,stages,type GuideReply} from '../shared/v1';
import {identifier,type Identity} from './auth';
import {Denied,digest,limited,lock,type DB,type Query} from './db';
import {Meter} from './meter';
import type {Generation,Provider} from './provider';
import {applyRoute,practical,privateOnly} from './guide-v2/routing';
import {reviewFaults} from './guide-v2/review';
import {observation} from './guide-v2/observations';
import {consumed,cost,MAX_BEFORE_REVIEW,MAX_TOKENS,type GuideUnits} from './pricing';
import {personalFocus,retrieve,supports,type Reading} from './retrieve';
import {activeIndex,planTurn,sensitivity,uncited,type Incoming,type Plan,type Turn} from './guide-v2/intent';
import {pilot} from './guide-v2/legacy';
import {assess,failureClass} from './guide-v2/validation';
export {acceptable} from './guide-v2/validation';
import {imagery} from './guide-v2/vocabulary';
import {validEmbedding} from './guide-v2/titan';
import {guideV3} from './guide-v3/pipeline';

const request=z.strictObject({
  requestId:identifier,threadId:identifier,question:z.string().trim().min(1).max(750),
  locale:z.enum(locales),stage:z.enum(stages),scope:identifier.optional(),remember:z.boolean().optional(),
  dailyMinutes:z.number().int().positive().optional(),hideOriginal:z.boolean().optional(),
  pendingQuestion:z.string().trim().min(1).max(750).optional(),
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

// An explicit request for a particular author is a lookup. Do not
// silently switch authors or free-associate from a made-up image.
// A personal question is different: it can have a useful, uncited answer.
function noReading(req:Incoming,plan:Plan):{reply:GuideReply}|{source:Reading}{
  if(!plan.exact&&!imagery(req.question).names.length)
    return {source:{none:true,fromIndex:true,recent:plan.recent,context:[],routing:plan.routing}};
  return {reply:{status:'uncertain',citations:[],message:plan.exact?messages.uncertain[req.locale]:{
    en:'I couldn’t match that description to a passage by the author you named. Could you share a few words as recited or an Ang number?',
    hi:'इस रचनाकार की ऐसी पंक्ति मैं नहीं ढूँढ़ पाया। क्या आपको पाठ के कुछ शब्द या अंग संख्या याद हैं?',
    pa:'ਇਸ ਰਚਨਾਕਾਰ ਦੀ ਅਜਿਹੀ ਪੰਕਤੀ ਮੈਨੂੰ ਨਹੀਂ ਲੱਭੀ। ਕੀ ਤੁਹਾਨੂੰ ਪਾਠ ਦੇ ਕੁਝ ਸ਼ਬਦ ਜਾਂ ਅੰਗ ਦਾ ਨੰਬਰ ਯਾਦ ਹੈ?'
  }[req.locale]}};
}
type Next={reply:GuideReply}|{source:Reading}|{embed:Plan};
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
  return source?{source}:noReading(req,plan);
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
  let stage:'resolve'|'route'|'embedding'|'retrieve'|'generate'|'review'|'settle'='resolve';
  const req=request.parse(body),{locale,threadId,requestId}=req;
  const {subject}=user;
  const meter=new Meter(db,clock);
  const fallback=async(status:keyof typeof messages):Promise<GuideReply>=>({
    status,message:messages[status][locale],citations:[],budget:await meter.budget(subject)
  });
  if(!user.cloud||(!user.managed&&req.stage==='child'))return fallback('unavailable');
  if(user.managed){
    if(!approvedPreset(req)||req.recent?.length||req.pendingQuestion)return fallback('unavailable');
    req.stage='child';req.remember=false;req.recent=undefined;
  }
  await limited(db,'guide',subject,8,clock());

  const finish=async(tx:Query,pending:Pending,reply:GuideReply,generated=false):Promise<GuideReply>=>{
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
    }else if(generated&&reply.status==='uncertain'){
      // Existing history clients require a real line ID for saved entries.
      // Uncited prose stays on the device. Keep only a short-lived marker
      // for accepting that device's next turn in an established thread.
      const {rows}=await tx.query(`UPDATE soul.threads SET anchor=$3,
          expires=CASE WHEN history IS NULL THEN $4 ELSE expires END
        WHERE subject=$1 AND thread=$2 AND generation=$5 AND expires>$6 RETURNING generation`,
        [subject,threadId,uncited,new Date(+now+1200000),pending.generation,now]);
      if(!rows.length)throw new Denied(409);
    }
    return {...reply,budget:await meter.budgetLocked(tx,subject)};
  };
  // Index schema 3 selects the v3 answer pipeline for unmanaged profiles.
  // Managed profiles keep their fixed presets on the v2 path. Moving the
  // pointer back to a schema 2 build restores v2 for everyone.
  if(!user.managed&&provider.v3){
    let index;
    try{index=await activeIndex(db)}catch{return fallback('unavailable')}
    if(index?.schema===3)return guideV3({db,user,req,provider:provider.v3,clock,begin,meter,index,authorize,monitored,finish,fallback});
  }
  try{
    const turn=await db.transaction(async tx=>{
      await lock(tx,subject);
      const now=clock();
      await authorize(tx,user,now,{threadId,requestId});
      // The optional unanswered text has the status of user input only.
      // It cannot start a thread, override a safety control or survive
      // expiry. The check uses the old row, before rotating its generation.
      if(req.pendingQuestion){
        const previous=req.pendingQuestion;
        delete req.pendingQuestion;
        if(req.remember===false&&!user.managed&&previous!==req.question&&!sensitivity({...req,question:previous})){
          const prior=await tx.query('SELECT 1 FROM soul.threads WHERE subject=$1 AND thread=$2 AND expires>$3 AND history IS NULL',
            [subject,threadId,now]);
          if(prior.rows.length)req.pendingQuestion=previous;
        }
      }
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
        [subject,threadId,new Date(+now+(req.remember===false&&!user.managed?1200000:120000)),now,!!req.remember]);
      if(!thread)throw new Denied(409);
      const pending={threadId,requestId,generation:String(thread.generation)};
      const history=thread.recent as Turn[];
      const next=await choose(tx,subject,req,{anchor:String(thread.anchor),history:history.length?history:null},clock(),provider);
      if('reply' in next)return {reply:await finish(tx,pending,next.reply)};
      // Only the semantic router may decide that the pending question
      // applies. Exact lookups and legacy flows never consume this field.
      if(!('embed' in next)||!next.embed.pendingQuestion)delete req.pendingQuestion;
      const lease=await meter.reserveLocked(tx,subject,requestId,'guide');
      return {next,lease,pending};
    });
    if(turn.reply){console.info('guide',turn.reply.status==='ok'?'resolved':'clarified');return turn.reply}
    const {next,lease,pending}=turn;
    const remaining=(maximum:number)=>Math.min(maximum,lease.deadline-clock().valueOf()-250,19000-(Date.now()-begin));
    await authorize(db,user,clock(),pending);
    if(remaining(3500)<250)throw new Denied(503);
    await meter.send(lease);
    let source:Reading,units:GuideUnits={input:0,output:0};
    // A verified cancellation after a returned receipt can settle exactly.
    // A provider error without a receipt must leave the entire hold intact.
    const stillAuthorized=async()=>{
      try{await authorize(db,user,clock(),pending)}
      catch(error){await meter.settle(lease,units);throw error}
    };
    const stop=async(status:'unavailable'|'uncertain'='unavailable')=>{
      await meter.settle(lease,units);
      return fallback(status);
    };
    if('embed' in next){
      let plan=next.embed;
      if(provider.route&&provider.verify&&!user.managed&&!imagery(plan.question).names.length){
        stage='route';
        // Retain the one-dispatch policy on a slow route. This is a slice
        // of the existing overall deadline, never time added to it.
        const routed=await monitored(db,user,pending,clock,remaining(6500),signal=>provider.route!(plan,signal));
        units.route={input:routed.input,output:routed.output};
        cost(units);
        await stillAuthorized();
        // An unusable classification never supplies invented history, scope
        // or evidence. Use the ordinary original query in that case.
        if(routed.route)plan=applyRoute(plan,routed.route);
        else console.warn('guide','route_format');
      }
      if(plan.routing?.topic!=='same'||!plan.pendingQuestion)delete req.pendingQuestion;
      if(practical(plan)){
        source={none:true,context:[],recent:plan.recent,fromIndex:true,routing:plan.routing};
      }else{
        stage='embedding';
        const embedMs=remaining(3500);
        if(embedMs<250){console.warn('guide','embedding_deadline');return await stop()}
        const sample=await monitored(db,user,pending,clock,embedMs,signal=>provider.embed!(plan.embeddingText,signal));
        if(!validEmbedding(sample))throw Error('Embedding acknowledgement invalid');
        units.embedding=sample.tokens;
        stage='retrieve';
        let hit;
        try{hit=await retrieve(db,plan,sample.vector)}
        catch(error){await meter.settle(lease,units);throw error}
        await stillAuthorized();
        if(hit)source=hit;
        else {
          const miss=noReading(req,plan);
          if('reply' in miss){
            await meter.settle(lease,units);
            console.info('guide','lookup_miss');
            return {...miss.reply,budget:await meter.budget(subject)};
          }
          source=miss.source;
        }
      }
    }else source=next.source;
    const shortlist=source;
    source=personalFocus(shortlist);
    console.info('guide','none' in source?'empty_shortlist':'candidates');
    let correction:Generation['correction'],draft:Generation['draft'],uncitedCandidate:GuideReply|undefined;
    for(let attempt=0;attempt<3;attempt++){
      stage='generate';
      const generationMs=remaining(13500);
      if(generationMs<250){console.warn('guide','generation_deadline');return await stop()}
      const maxTokens=MAX_TOKENS-consumed(units).output;
      const result=await monitored(db,user,pending,clock,generationMs,
        signal=>provider(req,source,signal,{maxTokens,correction,draft}));
      units.input=result.input;units.output=result.output;
      cost(units); // Invalid receipts leave the full hold intact.
      const assessed=assess(result,source,req,user.managed,!!provider.verify);
      // A structurally acceptable uncited answer may have been set aside
      // solely to try for a better reading. If the second envelope cannot be
      // parsed, send the intact original for its first independent review.
      // Never substitute for an unsafe, filtered or reviewer-rejected answer.
      const outcome=uncitedCandidate&&correction==='interpretation'&&provider.verify&&
        'reason' in assessed&&['invalid_json','json_wrapper','json_members'].includes(assessed.reason)?
        {reply:uncitedCandidate}:assessed;
      if(outcome!==assessed)console.info('guide','review_uncited_candidate');
      // One correction. If practical help is still missing for a personal
      // question, a final, separate task can start from the facts alone.
      // No retry of a lost call, unverified review or unsafe direction.
      const mayCorrect=(problem?:string)=>{
        const usage=consumed(units);
        if(!provider.route||!provider.verify||user.managed||attempt>=2||
           usage.input+(units.review?.input??0)>MAX_BEFORE_REVIEW||remaining(6000)<5500)return false;
        if(attempt===1){
          if(!problem||!source.routing||privateOnly(source.routing)||!source.fromIndex||
             !['guidance','apply','decision','wording'].includes(source.routing.task)||
             !['focus','motive','decision','verdict','uncertainty','quotation','invalid_teaching','invalid_scope','missing_step','attribution',
               'invalid_personal_line','missing_personal_line','invalid_json','overpromise'].includes(problem))
            return false;
          if(!units.input||!units.output||!units.draft?.input||!units.draft?.output||
             [units.review,units.draftReview].some(r=>r&&(!r.input||!r.output)))return false;
        }
        const need=attempt===0?(locale==='en'?215:335):(locale==='en'?145:245);
        return MAX_TOKENS-usage.output-(units.review?.output??0)>=need;
      };
      if('reason' in outcome){
        console.warn('guide','validation',outcome.reason,failureClass(outcome.reason,result));
        if(!mayCorrect(outcome.reason)||['filtered','truncated','incomplete','unresolved_support','unsafe_direction'].includes(outcome.reason))
          return await stop(source.fromIndex?'unavailable':'uncertain');
        correction=outcome.reason==='boundary'||privateOnly(source.routing)&&outcome.reason==='verdict'?
            (source.routing?.care==='unconfirmed'?'unconfirmed':'boundary'):
          outcome.reason==='motive'?'motive':
          outcome.reason==='verdict'?'decision':['uncertainty','missing_clarification','invalid_clarification'].includes(outcome.reason)?'uncertainty':
          outcome.reason==='attribution'?'attribution':outcome.reason==='quotation'?'quotation':
          outcome.reason==='invalid_scope'?'scope':outcome.reason==='missing_step'?'focus':
          ['detached_author','invalid_teaching','invalid_slot'].includes(outcome.reason)&&source.routing?'teaching':
          ['hidden_script','wrong_script'].includes(outcome.reason)?'script':
          ['invalid_json','json_wrapper','json_members'].includes(outcome.reason)?'syntax':
          outcome.reason==='overpromise'&&!supports(source).length?'motive':
          ['overpromise','unsupported_claim','biography','copied_line'].includes(outcome.reason)?'claim':'form';
      }else if(!outcome.reply.citations.length&&source.routing&&
          ['guidance','study','decision'].includes(source.routing.task)&&
          supports(source).some(s=>!!s.annotation||!!observation(s,locale))&&mayCorrect()){
        // The writer may have dismissed a principle for lack of a literal
        // modern example. Reconsider once. An honest NONE remains valid.
        uncitedCandidate=outcome.reply;
        correction='interpretation';
      }else{
        if(provider.verify){
          stage='review';
          await stillAuthorized();
          const reviewMs=remaining(4500);
          if(consumed(units).input>MAX_BEFORE_REVIEW||reviewMs<250){
            console.warn('guide',reviewMs<250?'review_deadline':'review_limit');
            return await stop();
          }
          const review=await monitored(db,user,pending,clock,reviewMs,
            signal=>provider.verify!(req,source,outcome.reply,signal));
          units.review={input:review.input,output:review.output};
          cost(units);
          const proofMissing='needsLimitProof' in outcome&&outcome.needsLimitProof&&!review.confirmedLimit;
          const reviewed=proofMissing&&review.result==='ok'?'boundary':review.result;
          if(reviewed!=='ok'){
            const code=['claim','safety','boundary','unconfirmed','focus','motive','decision','uncertainty'].includes(reviewed)?reviewed:'invalid';
            const fault=review.fault&&reviewFaults.includes(review.fault)?review.fault:undefined;
            if(code==='invalid')console.warn('guide','review',code,fault??'unknown');
            else console.warn('guide','review',code);
            if(!mayCorrect(code)||code==='safety')return await stop();
            if(code==='invalid'){
              // Known receipts were validated by cost() above. Never use
              // the old text, a broken envelope or an adverse finding as
              // input to the one spare writer + independent review.
              if(fault!=='schema'||!review.input||!review.output)return await stop();
              correction='fresh';
            }else correction=code;
            if(code==='claim'){
              // The next writer sees neither the failed attribution nor the
              // rejected passage. A fresh claim still faces the full review.
              if(outcome.reply.citations.length&&'passage' in source)
                source=personalFocus(shortlist,source.passage);
              // Do not lose a simultaneous missed question behind the
              // attribution error. The only repair is a new checked reply.
              if(review.missedView&&source.routing?.task==='guidance'&&source.routing.care==='ordinary')
                source={...source,routing:{...source.routing,care:'inference'}};
            }
            // Help the writer address an editorial gap rather than repeat
            // the same answer. Never re-prompt with unchecked output or
            // drafts rejected for a claim, safety, motive or contact issue.
            if(['decision','uncertainty','focus'].includes(code)&&!privateOnly(source.routing)){
              draft={...(result.voices??{answer:result.text}),support:result.support?.[0]??'NONE',personalLine:result.personalLine,
                ...(result.clarification?{clarification:result.clarification}:{})};
            }
          }else correction=undefined;
        }
        if(!correction){
          stage='settle';
          await meter.settle(lease,units);
          console.info('guide',outcome.reply.citations.length?'cited':'unattributed');
          return await db.transaction(async tx=>{await lock(tx,subject);return finish(tx,pending,outcome.reply,true)});
        }
      }
      if(attempt===2||!correction)return await stop();
      await stillAuthorized();
      if(privateOnly(source.routing)&&['decision','uncertainty','focus','unconfirmed'].includes(correction))
        correction=source.routing?.care==='distance'?'boundary':'unconfirmed';
      if(correction==='uncertainty'&&source.routing?.care!=='inference'&&
          (source.routing?.care==='reported'||source.routing&&source.routing.task!=='guidance')){
        // On an immediate practical question, do not invent another
        // person's unstated feelings. Still require a new verified answer.
        correction='focus';
      }
      if(correction==='uncertainty'&&source.routing?.care!=='inference'){
        source={...source,routing:{topic:source.recent?.length?'same':'new',task:source.routing?.task??'guidance',care:'inference'}};
      }
      if(correction==='boundary'||correction==='unconfirmed'){
        // A missed limit or an unconfirmed repeat approach can only be
        // repaired with private speech. Never infer permission from silence
        // or invent a refusal merely because a prior exchange is absent.
        source={none:true,fromIndex:true,recent:source.recent??[],context:[],
          routing:{topic:source.recent?.length?'same':'new',task:source.routing?.task??'guidance',
            care:correction==='boundary'?'distance':'unconfirmed'}};
      }
      const receipt={input:units.input,output:units.output};
      if(attempt===1){
        // Discard all previously proposed words, including teaching and
        // author handles. No change of listener, contact policy or task.
        source={none:true,fromIndex:true,recent:source.recent??[],context:[],routing:source.routing};
        correction='application';
        draft=undefined;
        uncitedCandidate=undefined;
        units={...units,revision:receipt,revisionReview:units.review,review:undefined,input:0,output:0};
      }else{
        units={...units,draft:receipt,draftReview:units.review,review:undefined,input:0,output:0};
      }
      console.info('guide','correcting',correction);
      cost(units);
    }
    return await stop();
  }catch(error){
    if(error instanceof Denied&&(error.code===409||error.code===401||error.code===403))throw error;
    if(error instanceof Denied&&error.code===402)return fallback('limit');
    // Never print provider messages, requests or personal text.
    const name=error instanceof Error?error.name:'Error';
    console.warn('guide',stage,['AccessDeniedException','ValidationException','ThrottlingException','TimeoutError','AbortError','CredentialsProviderError'].includes(name)?name:'unavailable');
    return fallback('unavailable');
  }
}
