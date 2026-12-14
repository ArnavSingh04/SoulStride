import type {Citation} from '../shared/v1';
import type {Query} from './db';
import {boundedScope,type Plan,type Turn} from './guide-v2/intent';
import {broadTerm,concept,terms,overlap,personalLoss,keywords} from './guide-v2/terms';
import type {Routing} from './guide-v2/routing';
import {imageMatches,imageScore,imagery} from './guide-v2/vocabulary';
import {principles} from './guide-v2/principles';
import {observation} from './guide-v2/observations';

export type Context={
  citation:Citation;passage:string;context:Citation[];annotation:string;
  author?:string;ang?:number;rahao?:string[];heading?:string[];
};
export type Evidence=Context & {also?:Context[];recent?:Turn[];fromIndex?:boolean;routing?:Routing};
// An empty shortlist is a real state. Never invent a citation to get
// the question into the conversation model.
export type Reading=Evidence|{none:true;fromIndex:true;recent:Turn[];context:[];routing?:Routing};
export const supports=(source:Reading):Context[]=>'none' in source?[]:[source,...source.also??[]];

// Preserve the complete reranked shortlist on the server. In a personal
// conversation the writer works through one verified observation at a time,
// with the option to decline it. A rejected attribution cannot be selected
// again through a neighbouring line of the same passage. Study, exact text,
// named-author requests and managed accounts keep their original shortlist.
export function personalFocus(source:Reading,rejectedPassage?:string):Reading{
  const {routing,recent}=source;
  if('none' in source||!routing||!['guidance','decision','apply','wording'].includes(routing.task))return source;
  const hit=supports(source).find(s=>s.passage!==rejectedPassage&&!!observation(s,'en'));
  if(!hit)return {none:true,context:[],recent:recent??[],fromIndex:true,routing};
  // Reconstruct explicitly. The first element is also the original Evidence
  // object, so spreading it without dropping also would expose all choices.
  const {citation,context,annotation,author,passage,ang,rahao,heading}=hit;
  return {citation,context,annotation,author,passage,ang,rahao,heading,recent,fromIndex:true,routing};
}

type Candidate={
  kind:'text'|'focus'|'prior'|'principle';first_seq:number;last_seq:number;
  passage:string;note:string;matches:string[];similarity:number|null;
  cues?:string[];rarest?:number;author?:string;witness?:string;
};
export type Ranked=Candidate & {score:number};
type Located={
  seq:number;id:string;passage:string;original:string;roman:string;deva:string;
  author:string;ang:number;heading:boolean;rahao:boolean;
};

// Select competitive neighbours from both the original language and the
// multilingual editorial notes. The same session's prior anchor is only
// considered for a continuation and is subject to the new scope too.
export async function candidates(db:Query,plan:Plan,vector?:number[]):Promise<Candidate[]>{
  const {index,scope,keys,previous,exact}=plan;
  const images=imagery(keys.length&&!exact?plan.question:'');
  const wider=images.names.length||images.aliases.length?[]:[...principles(plan).keys()];
  const {rows}=await db.query(`
    WITH lexical AS (
      SELECT kind,first_seq,ARRAY(
        SELECT token FROM unnest($3::text[]) AS token WHERE token=ANY(terms)
      ) AS matches FROM soul.guide_spans WHERE build=$1 AND ${boundedScope} AND terms && $3::text[]
    ), objects AS (
      SELECT kind,first_seq,array_agg(word) AS cues,min(frequency) AS rarest FROM (
        SELECT kind,first_seq,word,(count(*) OVER (PARTITION BY word))::int AS frequency
        FROM unnest($7::text[]) aliases(word) JOIN soul.guide_spans s ON s.terms @> ARRAY[word]
        WHERE s.build=$1 AND s.kind='text' AND ${boundedScope}
      ) matches GROUP BY kind,first_seq
    ), nearest AS (
      SELECT kind,first_seq,1-(embedding <=> $4::vector) AS similarity
      FROM soul.guide_spans WHERE build=$1 AND ${boundedScope} AND embedding IS NOT NULL AND $4::vector IS NOT NULL
    ), keep AS (
      (SELECT kind,first_seq FROM lexical WHERE kind='focus')
      UNION (SELECT kind,first_seq FROM lexical WHERE kind='text' ORDER BY cardinality(matches) DESC,first_seq LIMIT 40)
      UNION (SELECT kind,first_seq FROM objects ORDER BY cardinality(cues) DESC,rarest,first_seq LIMIT 30)
      UNION (SELECT kind,first_seq FROM nearest WHERE kind='focus' ORDER BY similarity DESC LIMIT 12)
      UNION (SELECT kind,first_seq FROM nearest WHERE kind='text' ORDER BY similarity DESC LIMIT 16)
    )
    SELECT s.kind,s.first_seq,s.last_seq,s.passage,s.note,coalesce(l.matches,'{}') AS matches,n.similarity,
      coalesce(i.cues,'{}') AS cues,i.rarest,CASE WHEN cardinality($8::text[])>0 THEN
        (SELECT author FROM soul.guide_lines WHERE build=$1 AND seq=s.first_seq) END AS author,NULL::text AS witness
    FROM keep JOIN soul.guide_spans s USING(kind,first_seq) LEFT JOIN lexical l USING(kind,first_seq)
    LEFT JOIN nearest n USING(kind,first_seq) LEFT JOIN objects i USING(kind,first_seq)
    WHERE s.build=$1 AND NOT $6::boolean
    UNION ALL
    SELECT CASE WHEN o.id=$5 THEN 'prior' ELSE 'principle' END,seq,seq,o.passage,
      coalesce((SELECT note FROM soul.guide_spans WHERE build=$1 AND kind='focus' AND first_seq=o.seq),''),
      '{}'::text[],NULL::float8,'{}'::text[],NULL::int,o.author,o.id FROM soul.guide_lines o
      WHERE o.build=$1 AND (o.id=$5 OR o.id=ANY($9::text[])) AND ${boundedScope}`,
    [index.build,scope,keys,vector?JSON.stringify(vector):null,exact??previous??null,!!exact,images.aliases,images.names,wider]);
  return rows as Candidate[];
}

export function ranked(candidates:Candidate[],plan:Plan):Ranked[]{
  const result:Ranked[]=[];
  const pa=/[\u0a00-\u0a7f]/u.test(plan.question);
  const images=imagery(plan.keys.length&&!plan.exact?plan.question:'');
  const length=Math.max(new Set(plan.keys.map(concept)).size,1);
  const direct=plan.related?new Set(keywords(plan.question).map(concept)):undefined;
  const need=personalLoss(plan.question)?new Set(terms('grief sorrow')):undefined;
  const wider=principles(plan);
  const focusHits=candidates.filter(h=>h.kind==='focus'&&h.similarity!==null);
  const top=Math.max(0,...focusHits.map(h=>h.similarity!));
  const aligned=Math.max(0,...focusHits.filter(h=>h.matches.length).map(h=>h.similarity!));
  for(const hit of candidates){
    const similarity=Math.max(0,hit.similarity??0);
    if(images.names.length){
      if(!images.names.includes(hit.author??''))continue;
      const {count,required}=imageMatches(hit.cues??[],images);
      if(count<required)continue;
    }
    if(hit.kind==='prior'){
      result.push({...hit,score:plan.exact?2:1.19});continue;
    }
    if(hit.kind==='principle'){
      const score=wider.get(hit.witness??'');
      if(score)result.push({...hit,score});
      continue;
    }
    const image=imageScore(hit,images);
    if(image){
      result.push({...hit,score:image+similarity*.48});continue;
    }
    if(!hit.matches.length&&hit.cues?.length&&images.names.length)continue;
    const focus=hit.kind==='focus';
    // Count shared ideas once even when two spellings or languages match.
    const matched=[...new Set(hit.matches.map(concept))];
    const specific=matched.filter(key=>!broadTerm(key)).length;
    const matches=matched.length,coverage=matches/length;
    // Isolated same-script neighbours can be close without addressing the
    // question. Give the leading semantic concept room when it disagrees
    // with a weaker keyword match. The focus notes never replace the text.
    if(!matches){
      const standout=focus&&aligned>0&&similarity===top&&top-aligned>0.025&&top>=(pa?0.36:0.255);
      if(!standout&&similarity<(focus?(pa?0.365:0.33):(pa?0.54:0.46)))continue;
    }
    if(!specific&&matches&&length>2&&(!focus||similarity<0.2&&hit.similarity!==null))continue;
    if(!focus&&matches===1&&coverage<0.5&&similarity<(pa?0.39:0.33))continue;
    const lexical=matches?(focus?0.39:0.12)+Math.min(specific,4)*0.18+
      Math.min(matches-specific,3)*0.055+coverage*0.12:0;
    const semantic=matches?similarity*(focus?0.92:0.54):focus?similarity*1.38+0.18:similarity*1.08;
    // Personal requests need evidence about the experience. A match
    // solely on a family relationship is weaker than the sorrow itself.
    const support=need&&focus&&matched.some(k=>need.has(k)) ? 0.55 : 0;
    // A broad moral concept should not crowd out a directly relevant salok.
    // Prefer an interpretive focus matching both the person's actual subject
    // and the short semantic search over a hit on the generated terms alone.
    const target=direct&&focus?Math.min(2,matched.filter(k=>direct.has(k)&&!broadTerm(k)).length)*.17:0;
    result.push({...hit,score:lexical+semantic+support+target});
  }
  result.sort((a,b)=>b.score-a.score||a.first_seq-b.first_seq);
  const groups=new Set<string>();
  return result.filter(hit=>{
    if(groups.has(hit.passage))return false;
    groups.add(hit.passage);return true;
  });
}

function context(hit:Ranked,lines:Located[],keys:string[]):Context {
  const span=lines.filter(l=>l.seq>=hit.first_seq&&l.seq<=hit.last_seq);
  const quote=(r:Located)=>({lineId:r.id,quote:r.original});
  // A lexical match or rahao gives the most useful place to land. The
  // retrieval context still includes every heading and the full passage.
  const score=(r:Located)=>Number(r.rahao)*2-Number(r.heading)*5+
    overlap(terms(r.original),hit.cues??[])*6+
    overlap(terms([r.original,r.roman,r.deva].join(' ')),keys)*4;
  const row=span.map(r=>({r,score:score(r)})).sort((a,b)=>b.score-a.score)[0]?.r;
  if(!row)throw Error('Broken occurrence span');
  // A group containing several attributions cannot acquire the name of
  // whichever row happened to win a keyword tie.
  const author=row.author&&lines.every(r=>r.author===row.author)?row.author:undefined;
  return {citation:quote(row),passage:hit.passage,context:lines.map(quote),annotation:hit.note,
    author,ang:row.ang,rahao:lines.filter(r=>r.rahao).map(r=>r.id),heading:lines.filter(r=>r.heading).map(r=>r.id)};
}

// All rows in a passage are kept together, including shabads crossing Angs.
// Return at most three distinct contexts for response-time evidence selection.
export async function retrieve(db:Query,plan:Plan,vector?:number[]):Promise<Evidence|undefined>{
  const hits=ranked(await candidates(db,plan,vector),plan);
  if(!hits.length)return;
  const strongest=hits[0].score;
  const keep=hits.filter(h=>h.score>=strongest*0.60||h.kind==='principle'&&strongest<.95).slice(0,3);
  const {rows}=await db.query(`SELECT seq,id,passage,original,roman,deva,author,ang,heading,rahao
    FROM soul.guide_lines WHERE build=$1 AND passage=ANY($2::text[]) ORDER BY seq`,
    [plan.index.build,keep.map(h=>h.passage)]);
  // For a personal application, verify each proposed reading against
  // its primary witness before allowing it to frame advice. An uncurated
  // match remains available to study and explicit text queries.
  const personal=!!plan.routing&&['guidance','decision','wording','apply'].includes(plan.routing.task);
  const groups=keep.map(hit=>context(hit,(rows as Located[]).filter(r=>r.passage===hit.passage),plan.keys))
    .filter((group,i)=>!personal&&keep[i].kind!=='principle'||!!observation(group,'en'));
  const images=imagery(plan.keys.length&&!plan.exact?plan.question:'');
  const [first,...rest]=groups.filter(group=>{
    if(!images.names.length)return true;
    if(!images.names.includes(group.author??''))return false;
    const {count,required}=imageMatches(terms(group.context.map(q=>q.quote).join(' ')),images);
    return count>=required;
  });
  if(!first)return;
  return {...first,also:rest,recent:plan.recent,fromIndex:true,...(plan.routing?{routing:plan.routing}:{})};
}
