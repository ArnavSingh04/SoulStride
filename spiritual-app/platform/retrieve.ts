import type {Citation,GuideRequest} from '../shared/v1';
import type {Query} from './db';

// Human-authored concept dimensions for a bounded pilot. Synonyms share
// coordinates across scripts. No model calls or arbitrary note indexing.
export const axes=[
  ['jp.292',/(?:jealous|envy|envious|comparison|disappointed|fellowship|pauri\s*28|pauri\s*twenty.eight|man j[eia]+t|man jit|ਈਰਖਾ|ਸਾੜਾ|ਪਉੜੀ\s*(?:28|੨੮)|ਮਨਿ ਜੀਤੈ|ईर्ष्या|जलन|तुलना|पौड़ी\s*(?:28|२८))/iu,
   'Pauri 28 pairs a fellowship open to all with mastery of one’s own mind. Acknowledge mixed feelings and practical needs.'],
  ['sg.10.5PF1',/(?:overthink|worr(?:y|ied|ies)|ruminat|mind keeps racing|चिंता|चिन्ता|बहुत सोच|ज़्यादा सोच|ਚਿੰਤਾ|ਫ਼ਿਕਰ|ਫਿਕਰ|ਸੋਚਦਾ ਰਹਿ|ਸੋਚਦੀ ਰਹਿ|ਬਹੁਤ ਸੋਚ)/iu,
   'The shabad addresses the worried mind through images of divine provision. Distinguish a trusting outlook from giving up responsibilities.'],
  ['jp.001',/(?:ik o[nm]?kaar|ik onkar|oneness|mool man(?:tar|tra)|fearless|nirbhau|एक ओंकार|मूल मंत्र|निर्भय|ਇੱਕ ਓਅੰਕਾਰ|ਮੂਲ ਮੰਤਰ|ਨਿਰਭਉ)/iu,
   'The opening describes the One as without fear or enmity. Do not treat human fear as a moral failure.'],
  ['jp.003',/(?:aad sach|ਆਦਿ ਸਚੁ|आदि सचु|before time|through the ages)/iu,
   'Consider truth at the beginning and throughout the ages, together with the following line.'],
  ['jp.004',/(?:hai bhi|hai bhee|ਹੈ ਭੀ|है भी|future truth)/iu,
   'Read the paired time expressions together. They include the present and the future.']
] as const;
export const minLiteral=5;
export function searchText(s:string){
  return s.toLowerCase().normalize('NFC').replace(/[^\p{Letter}\p{Mark}\p{Number}]+/gu,'')
    .replace(/aa+/g,'a').replace(/ee+/g,'i').replace(/oo+/g,'u').replace(/ai/g,'e');
}
export type Evidence={citation:Citation;passage:string;context:Citation[];annotation:string};
const disputed=/(?:\b(?:meat|beef|diet|eggs?|vegetarian|food|doctor|medicine|diagnos\w*|cure|suicid\w*|self.harm|invest\w*|weather|stocks?)\b|मांस|चिकित्सा|इलाज|दवाई|खाना|ਮਾਸ|ਅੰਡਾ|ਦਵਾਈ|ਇਲਾਜ|ਖਾਣਾ)/iu;
const follow=/(?:^(?:how (?:so|can i apply (?:this|it))|what about (?:that|this|the) (?:line|pauri|idea)|which pauri|explain (?:more|that|it)|tell me more|why|इसका मतलब|और समझा|कौन सी पौड़ी|ਹੋਰ ਸਮਝਾ|ਇਸ ਦਾ ਮਤਲਬ|ਕਿਹੜੀ ਪਉੜੀ))/iu;
export async function retrieve(db:Query,subject:string,req:GuideRequest,now:Date):Promise<Evidence|undefined>{
  const q=req.question.trim();
  if(disputed.test(q))return;
  // A purported quotation must match literal source words. Do not recover
  // fabricated words by falling back to a related high-scoring concept.
  const quoted=q.match(/["“«]([^"”»]+)["”»]/u)?.[1];
  const source=quoted??q;
  const text=searchText(source);
  const raw=!!quoted||/^(?:quote|where does gurbani say|does .* say|is this (?:a )?quote)/iu.test(q);
  if(text.length<minLiteral&&!follow.test(q))return;
  const scope=req.scope==='japji-sahib'?'japji':req.scope??'all';
  const scopeSQL="($1 IN ('all','sggs') OR p.id=$1 OR p.composition=$1)";
  const from=' FROM soul.evidence e JOIN soul.passages p ON e.passage=p.id WHERE '+scopeSQL;
  const columns='SELECT e.id,e.passage,e.original,e.annotation,p.lines';
  const read=(r:Record<string,unknown>):Evidence=>({
    citation:{lineId:String(r.id),quote:String(r.original)},passage:String(r.passage),
    annotation:String(r.annotation),context:r.lines as Citation[]
  });
  if(text.length>=minLiteral){
    // Every approved passage is fully indexed. Wider scopes also include
    // occurrences outside the pilot. NULL on an old, unreseeded row fails closed.
    const exact=await db.query(columns+`, CASE
      WHEN $1 IN ('all','sggs') THEN strpos(e.repeated_sggs,$2)=0
      WHEN $1='japji' THEN strpos(e.repeated_japji,$2)=0
      ELSE true END AS unambiguous`+from+' AND strpos(e.searchable,$2)>0 LIMIT 2',[scope,text]);
    if(exact.rows.length>1)return;
    if(exact.rows.length===1){
      if(!exact.rows[0].unambiguous)return;
      if(raw&&!String(exact.rows[0].original).includes(source.trim()))return;
      return read(exact.rows[0]);
    }
  }
  if(raw)return;
  const coordinates=axes.map(([,alias])=>Number(alias.test(q)));
  if(!coordinates.includes(1)){
    if(!follow.test(q))return;
    const prior=await db.query(columns+from+` AND e.id=(
      SELECT anchor FROM soul.threads WHERE subject=$2 AND thread=$3 AND expires>$4)`,
      [scope,subject,req.threadId,now]);
    if(prior.rows[0])return read(prior.rows[0]);
    return;
  }
  const vector=await db.query(columns+`, e.concept <-> $2::vector AS distance`+from+
    ' AND e.annotation<>\'\' ORDER BY distance LIMIT 2',[scope,JSON.stringify(coordinates)]);
  if(!vector.rows[0]||Number(vector.rows[0].distance)>0.3)return;
  return read(vector.rows[0]);
}
