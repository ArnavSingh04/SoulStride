import {z} from 'zod';
import {locales,stages,type GuideReply,type Locale} from '../shared/v1';
import {identifier,type Identity} from './auth';
import {Denied,limited,type DB} from './db';
import {Meter} from './meter';
import type {Provider} from './provider';
import {retrieve,searchText,type Evidence} from './retrieve';

const request=z.strictObject({
  requestId:identifier,threadId:identifier,question:z.string().trim().min(1).max(750),
  locale:z.enum(locales),stage:z.enum(stages),scope:identifier.optional(),remember:z.boolean().optional(),
  dailyMinutes:z.number().int().positive().optional()
});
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
export async function guide(db:DB,user:Identity,body:unknown,provider:Provider,clock:()=>Date):Promise<GuideReply>{
  const req=request.parse(body),{locale,threadId,requestId}=req;
  const {subject}=user;
  const meter=new Meter(db,clock);
  const fallback=async(status:keyof typeof messages):Promise<GuideReply>=>({
    status,message:messages[status][locale],citations:[],budget:await meter.budget(subject)
  });
  // The server's managed profile wins over a conflicting handset selection.
  if(!user.cloud||(!user.managed&&req.stage==='child'))return fallback('unavailable');
  if(user.managed){req.stage='child';req.remember=false}
  await limited(db,'guide',subject,8,clock());
  const source=await retrieve(db,subject,req,clock());
  if(!source)return fallback('uncertain');
  // Repeated/transliterated occurrence queries can retrieve an unannotated line.
  // Avoid paraphrasing any line without a reviewed editorial focus.
  if(!source.annotation)return {...await fallback('uncertain'),citations:[source.citation]};
  let result;
  try{
    const lease=await meter.reserve(subject,requestId,'guide');
    await meter.send(lease);
    const signal=AbortSignal.timeout(Math.max(1,Math.min(11000,lease.deadline-clock().valueOf())));
    result=await provider(req,source,signal);
    await meter.settle(lease,{input:result.input,output:result.output});
  }catch(error){
    if(error instanceof Denied&&error.code===409)throw error;
    if(error instanceof Denied&&error.code===402)return fallback('limit');
    // Do not log SDK errors: error strings can include input and credentials.
    const name=error instanceof Error?error.name:'Error';
    console.warn('guide', ['AccessDeniedException','ValidationException','ThrottlingException','TimeoutError','AbortError','CredentialsProviderError'].includes(name)?name:'unavailable');
    return fallback('unavailable');
  }
  if(!result.complete||!acceptable(result.text,locale,source,user.managed))return fallback('uncertain');
  const entry={question:req.question,message:result.text,lineId:source.citation.lineId};
  const history=req.remember?JSON.stringify([entry]):null;
  const now=clock(),expires=new Date(+now+(req.remember?30*86400:1200)*1000);
  await db.query(`INSERT INTO soul.threads VALUES ($1,$2,$3,$4,$5::jsonb)
    ON CONFLICT(subject,thread) DO UPDATE SET anchor=excluded.anchor,expires=excluded.expires,
    history=CASE WHEN excluded.history IS NULL THEN NULL
      WHEN soul.threads.expires<=$6 THEN excluded.history
      WHEN jsonb_array_length(soul.threads.history)>=40 THEN (soul.threads.history-0)||excluded.history
      ELSE (coalesce(soul.threads.history,'[]'::jsonb)||excluded.history) END`,
    [subject,threadId,source.citation.lineId,expires,history,now]);
  return {status:'ok',message:result.text,citations:[source.citation],budget:await meter.budget(subject)};
}
