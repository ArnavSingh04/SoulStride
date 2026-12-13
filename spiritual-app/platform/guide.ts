import {z} from 'zod';
import {locales,stages,type GuideReply,type Locale} from '../shared/v1';
import {identifier,type Identity} from './auth';
import {Denied,limited,lock,type DB,type Query} from './db';
import {Meter} from './meter';
import type {Provider} from './provider';
import {retrieve,searchText,type Evidence} from './retrieve';

const request=z.strictObject({
  requestId:identifier,threadId:identifier,question:z.string().trim().min(1).max(750),
  locale:z.enum(locales),stage:z.enum(stages),scope:identifier.optional(),remember:z.boolean().optional(),
  dailyMinutes:z.number().int().positive().optional()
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
export function acceptable(text:string,lang:Locale,source:Evidence,child:boolean){
  if(!text||text.length>(child?190:520)||/UNSURE|["“”<>॥\p{Number}]|https?:|(?:guru|gurbani|sggs|ang|pauri)\b|ਗੁਰੂ|ਗੁਰਬਾਣੀ|ਗ੍ਰੰਥ|अंग |गुरु|गुरबाणी/iu.test(text))return false;
  const expected={en:/[a-z]/i,hi:/[\u0900-\u097f]/u,pa:/[\u0a00-\u0a7f]/u}[lang];
  const letters=Array.from(text).filter(l=>/\p{L}/u.test(l));
  if(letters.length<5||letters.filter(l=>expected.test(l)).length/letters.length<0.85)return false;
  return !source.context.some(c=>searchText(c.quote).length>4&&searchText(text).includes(searchText(c.quote)));
}
async function authorize(tx:Query,user:Identity,now:Date,pending?:{threadId:string;generation:string}) {
  const {rows:[row]}=await tx.query(`SELECT m.cloud,m.managed,
    ($4::text IS NULL OR EXISTS(SELECT 1 FROM soul.threads
      WHERE subject=$1 AND thread=$4 AND generation=$5 AND expires>$3)) AS valid
    FROM soul.members m
    JOIN soul.sessions s USING(subject)
    WHERE m.subject=$1 AND s.token_hash=$2 AND m.active AND m.expires>$3 AND s.expires>$3`,
    [user.subject,user.tokenHash,now,pending?.threadId??null,pending?.generation??null]);
  if(!row)throw new Denied(401);
  if(!row.cloud||row.managed!==user.managed||!row.valid)throw new Denied(409);
}

export async function guide(db:DB,user:Identity,body:unknown,provider:Provider,clock:()=>Date):Promise<GuideReply>{
  const req=request.parse(body),{locale,threadId,requestId}=req;
  const {subject}=user;
  const meter=new Meter(db,clock);
  const fallback=async(status:keyof typeof messages):Promise<GuideReply>=>({
    status,message:messages[status][locale],citations:[],budget:await meter.budget(subject)
  });
  // The server's managed profile wins over a conflicting handset selection.
  if(!user.cloud||(!user.managed&&req.stage==='child'))return fallback('unavailable');
  if(user.managed){
    if(!approvedPreset(req))return fallback('unavailable');
    req.stage='child';req.remember=false;
  }
  await limited(db,'guide',subject,8,clock());
  // Establish the generation before retrieval, including on the very first turn.
  // Keep no question or answer in this short-lived placeholder. Never hold a
  // transaction open across a provider request.
  const prepare=()=>db.transaction(async tx=>{
    await lock(tx,subject);
    const now=clock();
    await authorize(tx,user,now);
    // A new or expired thread gets a fresh generation and empty history.
    // Existing live threads keep their original expiry until a valid reply.
    const {rows:[thread]}=await tx.query(`INSERT INTO soul.threads AS t(subject,thread,anchor,expires)
      VALUES ($1,$2,'',$3) ON CONFLICT(subject,thread) DO UPDATE SET
        generation=CASE WHEN t.expires<=$4 THEN excluded.generation ELSE t.generation END,
        history=CASE WHEN t.expires<=$4 THEN NULL ELSE t.history END,
        anchor=CASE WHEN t.expires<=$4 THEN '' ELSE t.anchor END,
        expires=CASE WHEN t.expires<=$4 THEN excluded.expires ELSE t.expires END
      RETURNING generation`,[subject,threadId,new Date(+now+120000),now]);
    if(!thread)throw new Denied(409);
    const source=await retrieve(tx,subject,req,clock());
    // An exact occurrence without a reviewed annotation can only be cited.
    if(!source?.annotation)return {source,budget:await meter.budgetLocked(tx,subject)};
    const lease=await meter.reserveLocked(tx,subject,requestId,'guide');
    return {source,generation:String(thread.generation),lease};
  });
  let result,source:Evidence,generation:string;
  try{
    const turn=await prepare();
    if(!turn.lease)return {status:'uncertain',message:messages.uncertain[locale],
      citations:turn.source?[turn.source.citation]:[],budget:turn.budget};
    ({source,generation}=turn);
    const {lease}=turn;
    await authorize(db,user,clock(),{threadId,generation});
    await meter.send(lease);
    const signal=AbortSignal.timeout(Math.max(1,Math.min(11000,lease.deadline-clock().valueOf())));
    result=await provider(req,source,signal);
    await meter.settle(lease,{input:result.input,output:result.output});
  }catch(error){
    if(error instanceof Denied&&(error.code===409||error.code===401))throw error;
    if(error instanceof Denied&&error.code===402)return fallback('limit');
    // Do not log SDK errors: error strings can include input and credentials.
    const name=error instanceof Error?error.name:'Error';
    console.warn('guide', ['AccessDeniedException','ValidationException','ThrottlingException','TimeoutError','AbortError','CredentialsProviderError'].includes(name)?name:'unavailable');
    return fallback('unavailable');
  }
  if(!result.complete||!acceptable(result.text,locale,source,user.managed))return fallback('uncertain');
  const entry={question:req.question,message:result.text,lineId:source.citation.lineId};
  const history=req.remember?JSON.stringify([entry]):null;
  // Settle actual usage even when the result must be discarded. The final read
  // and conditional write are serialized with deletion, logout and consent changes.
  const budget=await db.transaction(async tx=>{
    await lock(tx,subject);
    const now=clock(),expires=new Date(+now+(req.remember?30*86400:1200)*1000);
    await authorize(tx,user,now);
    const {rows}=await tx.query(`UPDATE soul.threads SET anchor=$3,expires=$4,
      history=CASE WHEN $5::jsonb IS NULL THEN NULL
        WHEN jsonb_array_length(history)>=40 THEN (history-0)||$5::jsonb
        ELSE (coalesce(history,'[]'::jsonb)||$5::jsonb) END
      WHERE subject=$1 AND thread=$2 AND generation=$6 AND expires>$7 RETURNING generation`,
      [subject,threadId,source.citation.lineId,expires,history,generation,now]);
    if(!rows.length)throw new Denied(409);
    return meter.budgetLocked(tx,subject);
  });
  return {status:'ok',message:result.text,citations:[source.citation],budget};
}
