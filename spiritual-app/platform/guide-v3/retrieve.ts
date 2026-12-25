// Guide v3 retrieval over contextual readings (index schema 3).
// Candidates come from semantic search on the user's words and on the
// underlying concern in ordinary language, lexical matches on readings and on
// the original/transliterated text, and the previous anchor for a follow-up.
// They are reranked for relevance and fidelity, false friends are demoted,
// one reading per passage is kept, and each is expanded with its exact lines,
// neighbouring lines and rahao. Hints never reach the writer.
import type {Query} from '../db';
import {boundedScope} from '../guide-v2/intent';

export type Relation='romantic'|'family'|'friend'|'work'|'community'|'self'|'devotional'|'none';
export type SearchPlan={
  build:number;scope:string;vectors:number[][];keys:string[];
  relation:Relation;task:string;locale:'en'|'hi'|'pa';anchor?:string;studyBias?:boolean;
};
export type Line={ref:string;id:string;seq:number;original:string;roman:string;rahao:boolean;heading:boolean;ang:number;author:string;inSpan:boolean};
export type Candidate={
  id:string;lang:string;layer:string;source:string;passage:string;first_seq:number;last_seq:number;
  witness:string;witness_seq:number;author:string;ang:number;reading:string;cautions:string;tags:string[];
  similarity:number;hits:number;text:boolean;anchor:boolean;score:number;flags:string[];
};
export type Evidence=Candidate & {ref:string;lines:Line[];heading:string[]};

const human=new Set<Relation>(['romantic','family','friend','work','community']);
const prior:Record<string,number>={course:.05,unit:.05,note:.04,focus:.035,aid:0};

export async function candidates(db:Query,p:SearchPlan):Promise<Candidate[]>{
  const vectors=p.vectors.map(v=>JSON.stringify(v));
  const {rows}=await db.query(`
    WITH v AS (SELECT q::vector(256) AS q FROM unnest($3::text[]) q),
    near AS (
      SELECT r.id,r.lang FROM soul.guide_readings r
      WHERE r.build=$1 AND ${boundedScope} AND r.embedding IS NOT NULL AND cardinality($3::text[])>0
      ORDER BY (SELECT max(1-(r.embedding <=> v.q)) FROM v) DESC LIMIT 80
    ), lex AS (
      SELECT id,lang FROM soul.guide_readings
      WHERE build=$1 AND ${boundedScope} AND terms && $4::text[]
      ORDER BY cardinality(ARRAY(SELECT unnest(terms) INTERSECT SELECT unnest($4::text[]))) DESC,first_seq LIMIT 40
    ), text AS (
      SELECT DISTINCT passage FROM soul.guide_spans
      WHERE build=$1 AND kind='text' AND ${boundedScope} AND terms && $5::text[]
        AND cardinality(ARRAY(SELECT unnest(terms) INTERSECT SELECT unnest($5::text[])))>=least(2,cardinality($5::text[]))
      LIMIT 30
    ), anchor AS (
      SELECT r.id,r.lang FROM soul.guide_readings r JOIN soul.guide_lines l ON l.build=r.build AND l.id=$6
      WHERE r.build=$1 AND r.passage=l.passage AND l.seq BETWEEN r.first_seq AND r.last_seq
    ), keep AS (
      SELECT id,lang FROM near UNION SELECT id,lang FROM lex UNION SELECT id,lang FROM anchor
      UNION SELECT r.id,r.lang FROM soul.guide_readings r JOIN text USING(passage) WHERE r.build=$1
    )
    SELECT r.id,r.lang,r.layer,r.source,r.passage,r.first_seq,r.last_seq,r.witness,r.witness_seq,r.author,r.ang,
      r.reading,r.cautions,r.tags,
      coalesce((SELECT max(1-(r.embedding <=> v.q)) FROM v),0)::float8 AS similarity,
      cardinality(ARRAY(SELECT unnest(r.terms) INTERSECT SELECT unnest($4::text[])))::int AS hits,
      r.passage IN (SELECT passage FROM text) AS text,
      (r.id,r.lang) IN (SELECT id,lang FROM anchor) AS anchor
    FROM keep JOIN soul.guide_readings r ON r.build=$1 AND r.id=keep.id AND r.lang=keep.lang`,
    [p.build,p.scope,vectors,p.keys,p.keys,p.anchor??null]);
  return rows as Candidate[];
}

// Deterministic rerank. A devotional image of separation from the Beloved
// is a false friend for a human relationship and is strongly demoted; the
// language of the reading matters less than its meaning, so one reading per
// passage and language-agnostic scoring are used.
export function rerank(rows:Candidate[],p:SearchPlan):Candidate[]{
  const scored=rows.filter(r=>p.studyBias||!r.tags.includes('sensitive')).map(r=>{
    const flags:string[]=[];
    // A question that names the composition (Anand Sahib, Asa ki Vaar...)
    // strongly prefers readings from it.
    const named=r.tags.some(t=>t.startsWith('title:')&&p.keys.includes(t.slice(6)));
    if(named)flags.push('composition');
    let score=Number(r.similarity)+Math.min(r.hits,4)*.025+(r.text?.1:0)+(prior[r.layer]??0)+(r.anchor?.25:0)+(named?.15:0);
    if(r.lang===p.locale)score+=.01;
    const personal=!p.studyBias&&human.has(p.relation);
    if(personal&&r.tags.includes('devotional-separation')){score-=.3;flags.push('false-friend:devotional-separation')}
    else if(personal&&r.tags.includes('bride-imagery')){score-=.12;flags.push('false-friend:bride-imagery')}
    if(!p.studyBias&&r.tags.includes('death-imagery')&&!/death|grief|fear/.test(p.task))score-=.04;
    return {...r,score,flags};
  });
  scored.sort((a,b)=>b.score-a.score||a.first_seq-b.first_seq);
  const seen=new Set<string>(),out:Candidate[]=[];
  for(const r of scored){
    if(seen.has(r.passage))continue;
    seen.add(r.passage);out.push(r);
  }
  return out;
}

export function shortlist(ranked:Candidate[],max=4){
  if(!ranked.length)return [];
  const top=ranked[0].score;
  return ranked.filter((r,i)=>i<max&&(r.anchor||r.text||r.score>=top-.09&&r.similarity>=.25&&r.score>=.33));
}

// Expand each reading with its exact lines (bounded around the witness), the
// two neighbouring lines either side, every rahao line and the headings.
export async function expand(db:Query,build:number,picked:Candidate[]):Promise<Evidence[]>{
  if(!picked.length)return [];
  const {rows}=await db.query(`SELECT l.seq,l.id,l.original,l.roman,l.rahao,l.heading,l.ang,l.author,l.passage
    FROM soul.guide_lines l WHERE l.build=$1 AND l.passage=ANY($2::text[]) ORDER BY l.seq`,[build,picked.map(p=>p.passage)]);
  type Row={seq:number;id:string;original:string;roman:string;rahao:boolean;heading:boolean;ang:number;author:string;passage:string};
  const all=rows as Row[];
  return picked.map((c,i)=>{
    const ref=String.fromCharCode(65+i);
    const passage=all.filter(r=>r.passage===c.passage);
    const lo=Math.max(c.first_seq,c.witness_seq-7),hi=Math.min(c.last_seq,c.witness_seq+7);
    const chosen=passage.filter(r=>r.seq>=lo-2&&r.seq<=hi+2||r.rahao);
    let n=0;
    const lines:Line[]=chosen.filter(r=>!r.heading).map(r=>({ref:ref+(++n),id:r.id,seq:r.seq,original:r.original,roman:r.roman,
      rahao:r.rahao,heading:false,ang:r.ang,author:r.author,inSpan:r.seq>=c.first_seq&&r.seq<=c.last_seq}));
    const heading=passage.filter(r=>r.heading&&r.seq<=hi).slice(-2).map(r=>r.roman);
    return {...c,ref,lines,heading};
  });
}
