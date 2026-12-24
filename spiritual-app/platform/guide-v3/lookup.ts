// Exact line location for "where is this line?" and genuine quotation
// requests. The stored original is the only thing ever cited. A spelling
// variant may match through a consonant skeleton of the same column, but
// only a unique match is reported as found.
import type {Citation,Locale} from '../../shared/v1';
import type {Query} from '../db';
import {boundedScope} from '../guide-v2/intent';
import {literalAlternatives,literalKey} from '../guide-v2/terms';

export type Hit={id:string;original:string;passage:string;ang:number;heading:boolean};
const latin=/[a-z]/u;
const gurmukhi=/[਀-੿]/u;
export const skeleton=(key:string)=>latin.test(key)?key.replace(/[aeiouyhn]/gu,''):
  key.replace(/[ਁ-ਃ਼-੍ੰੱੵ]/gu,'');

export async function findLine(db:Query,build:number,scope:string,raw:string,tolerant=true):Promise<Hit[]>{
  const [key,alternate]=literalAlternatives(raw);
  if(!key||key.length<6)return [];
  const {rows}=await db.query(`SELECT id,original,passage,ang,heading FROM soul.guide_lines
    WHERE build=$1 AND ${boundedScope} AND (strpos(searchable,$3)>0 OR ($4::text IS NOT NULL AND strpos(searchable,$4)>0))
    ORDER BY seq LIMIT 12`,[build,scope,key,alternate??null]);
  if(rows.length||!tolerant)return rows as Hit[];
  // Spelling variants: compare consonant skeletons in the same script.
  const skel=skeleton(literalKey(raw));
  if(skel.length<6||!(latin.test(skel)||gurmukhi.test(skel)))return [];
  const part=latin.test(skel)?2:1;
  const pattern=latin.test(skel)?'[aeiouyhn]':'[ਁ-ਃ਼-੍ੰੱੵ]';
  const fuzzy=await db.query(`SELECT id,original,passage,ang,heading FROM soul.guide_lines
    WHERE build=$1 AND ${boundedScope} AND strpos(regexp_replace(split_part(searchable,'|',$4::int),$5,'','g'),$3)>0
    ORDER BY seq LIMIT 12`,[build,scope,skel,part,pattern]);
  return fuzzy.rows as Hit[];
}

// Distinct places, ignoring headings. The same words repeated within one
// shabad count as one place, but the reply still says so.
export function places(hits:Hit[]){
  const body=hits.filter(h=>!h.heading);
  return {body,passages:[...new Set(body.map(h=>h.passage))],angs:[...new Set(body.map(h=>h.ang))]};
}

export function foundMessage(c:Citation,ang:number,locale:Locale,passage:string,also=0){
  const pauri=/^japji\.(\d+)$/u.exec(passage)?.[1];
  const more=also?{en:' The same words occur once more in this shabad.',hi:' यही शब्द इस शबद में एक बार और आते हैं।',pa:' ਇਹੀ ਸ਼ਬਦ ਇਸ ਸ਼ਬਦ ਵਿਚ ਇਕ ਵਾਰ ਹੋਰ ਆਉਂਦੇ ਹਨ।'}[locale]:'';
  return {status:'ok' as const,citations:[c],message:{
    en:'This is on Ang '+ang+(pauri?', in Japji Sahib, pauri '+pauri:'')+'. Open the reference to read it in its setting.'+more,
    hi:'यह अंग '+ang+(pauri?', जपुजी साहिब की पौड़ी '+pauri:'')+' में है। पूरा प्रसंग पढ़ने के लिए संदर्भ खोलें।'+more,
    pa:'ਇਹ ਅੰਗ '+ang+(pauri?', ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਪਉੜੀ '+pauri:'')+' ਉੱਤੇ ਹੈ। ਪੂਰਾ ਪ੍ਰਸੰਗ ਪੜ੍ਹਨ ਲਈ ਹਵਾਲਾ ਖੋਲ੍ਹੋ।'+more
  }[locale]};
}
export function repeatedMessage(angs:number[],locale:Locale){
  const list=angs.slice(0,4).join(', ');
  return {status:'uncertain' as const,citations:[],message:{
    en:'These words occur in more than one place, including Ang '+list+'. Which Ang, or which neighbouring words, do you remember?',
    hi:'ये शब्द एक से ज़्यादा जगह आते हैं, जैसे अंग '+list+'। आपको कौन सा अंग या आसपास के शब्द याद हैं?',
    pa:'ਇਹ ਸ਼ਬਦ ਇਕ ਤੋਂ ਵੱਧ ਥਾਂ ਆਉਂਦੇ ਹਨ, ਜਿਵੇਂ ਅੰਗ '+list+'। ਤੁਹਾਨੂੰ ਕਿਹੜਾ ਅੰਗ ਜਾਂ ਨੇੜਲੇ ਸ਼ਬਦ ਯਾਦ ਹਨ?'
  }[locale]};
}

// Candidate spans of a question that may be the line itself: quoted text,
// text after a colon, and runs of Gurmukhi or Latin words with leading and
// trailing cue words trimmed. Only a unique stored match is ever reported.
export function lineCandidates(question:string){
  const out=new Set<string>();
  const quote=question.match(/["“«‘']([^"”»’']{6,})["”»’']/u)?.[1];
  if(quote)out.add(quote);
  const after=question.split(/[:：]/u).at(-1)?.trim();
  if(after&&after!==question.trim())out.add(after);
  for(const run of question.match(/(?:[਀-੿]+[\s।॥]*){4,}/gu)??[]){
    const w=run.trim().split(/\s+/u);
    for(let i=0;i<=Math.min(4,w.length-4);i++)for(let j=w.length;j>=Math.max(i+4,w.length-3);j--)out.add(w.slice(i,j).join(' '));
  }
  return [...out].slice(0,24);
}
// Exact matches only and at most six spans: this runs before any model call
// on every question containing a Gurmukhi run, so it must stay cheap.
export async function findInQuestion(db:Query,build:number,scope:string,question:string){
  for(const text of lineCandidates(question).slice(0,6)){
    const hits=await findLine(db,build,scope,text,false);
    if(hits.length)return hits;
  }
  return [];
}
