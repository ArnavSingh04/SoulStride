import type {Citation} from '../shared/v1';
import type {Query} from './db';
import {boundedScope,type Plan,type Turn} from './guide-v2/intent';
import {terms,overlap} from './guide-v2/terms';

export type Context={
  citation:Citation;passage:string;context:Citation[];annotation:string;
  author?:string;ang?:number;rahao?:string[];heading?:string[];
};
export type Evidence=Context & {also?:Context[];recent?:Turn[];fromIndex?:boolean};
export const supports=(source:Evidence):Context[]=>[source,...source.also??[]];

type Candidate={
  kind:'text'|'focus'|'prior';first_seq:number;last_seq:number;
  passage:string;note:string;matches:string[];similarity:number|null;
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
  const {rows}=await db.query(`
    WITH lexical AS (
      SELECT kind,first_seq,ARRAY(
        SELECT token FROM unnest($3::text[]) AS token WHERE token=ANY(terms)
      ) AS matches FROM soul.guide_spans WHERE build=$1 AND ${boundedScope} AND terms && $3::text[]
    ), nearest AS (
      SELECT kind,first_seq,1-(embedding <=> $4::vector) AS similarity
      FROM soul.guide_spans WHERE build=$1 AND ${boundedScope} AND embedding IS NOT NULL AND $4::vector IS NOT NULL
    ), keep AS (
      (SELECT kind,first_seq FROM lexical ORDER BY cardinality(matches) DESC,kind,first_seq LIMIT 40)
      UNION (SELECT kind,first_seq FROM nearest WHERE kind='focus' ORDER BY similarity DESC LIMIT 12)
      UNION (SELECT kind,first_seq FROM nearest WHERE kind='text' ORDER BY similarity DESC LIMIT 16)
    )
    SELECT s.kind,s.first_seq,s.last_seq,s.passage,s.note,coalesce(l.matches,'{}') AS matches,n.similarity
    FROM keep JOIN soul.guide_spans s USING(kind,first_seq) LEFT JOIN lexical l USING(kind,first_seq)
    LEFT JOIN nearest n USING(kind,first_seq) WHERE s.build=$1 AND NOT $6::boolean
    UNION ALL
    SELECT 'prior',seq,seq,o.passage,
      coalesce((SELECT note FROM soul.guide_spans WHERE build=$1 AND kind='focus' AND first_seq=o.seq),''),
      '{}'::text[],NULL::float8 FROM soul.guide_lines o
      WHERE o.build=$1 AND o.id=$5 AND ${boundedScope}`,
    [index.build,scope,keys,vector?JSON.stringify(vector):null,exact??previous??null,!!exact]);
  return rows as Candidate[];
}

export function ranked(candidates:Candidate[],plan:Plan):Ranked[]{
  const result:Ranked[]=[];
  for(const hit of candidates){
    const similarity=Math.max(0,hit.similarity??0);
    if(hit.kind==='prior'){
      result.push({...hit,score:plan.exact?2:1.32});continue;
    }
    const focus=hit.kind==='focus';
    const matches=hit.matches.length;
    const coverage=matches/Math.max(1,plan.keys.length);
    // A keyword in the primary text alone is weak evidence for a modern
    // question. A matching editorial concept has additional context. Require
    // stronger evidence to carry a cross-language semantic hit alone.
    if(!matches&&similarity<(focus?0.28:0.42))continue;
    if(!focus&&matches===1&&coverage<0.5&&similarity<0.27)continue;
    const lexical=matches?(focus?0.56:0.24)+Math.min(matches,4)*0.135+coverage*0.2:0;
    const semantic=similarity*(matches?0.58:1.15);
    result.push({...hit,score:lexical+semantic});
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
    overlap(terms([r.original,r.roman,r.deva].join(' ')),keys)*4;
  const row=span.map(r=>({r,score:score(r)})).sort((a,b)=>b.score-a.score)[0]?.r;
  if(!row)throw Error('Broken occurrence span');
  return {citation:quote(row),passage:hit.passage,context:lines.map(quote),annotation:hit.note,
    author:row.author,ang:row.ang,rahao:lines.filter(r=>r.rahao).map(r=>r.id),heading:lines.filter(r=>r.heading).map(r=>r.id)};
}

// All rows in a passage are kept together, including shabads crossing Angs.
// Return at most three distinct contexts for response-time evidence selection.
export async function retrieve(db:Query,plan:Plan,vector?:number[]):Promise<Evidence|undefined>{
  const hits=ranked(await candidates(db,plan,vector),plan);
  if(!hits.length)return;
  const strongest=hits[0].score;
  const keep=hits.filter(h=>h.score>=strongest*0.60).slice(0,3);
  const {rows}=await db.query(`SELECT seq,id,passage,original,roman,deva,author,ang,heading,rahao
    FROM soul.guide_lines WHERE build=$1 AND passage=ANY($2::text[]) ORDER BY seq`,
    [plan.index.build,keep.map(h=>h.passage)]);
  const groups=keep.map(hit=>context(hit,(rows as Located[]).filter(r=>r.passage===hit.passage),plan.keys));
  const [first,...rest]=groups;
  return {...first,also:rest,recent:plan.recent,fromIndex:true};
}
