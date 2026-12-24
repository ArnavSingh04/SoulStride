// Offline audit of a schema 3 build on the active pointer of a local copy:
// represented versus missing interpretations by region, and an automatic
// false-friend audit (devotional separation from the Beloved surfacing for a
// human relationship). Probe vectors come from the bounded embedding journal.
import {existsSync} from 'node:fs';
import type {Query} from '../db';
import {cachePath,readCache} from '../guide-v2/cache';
import {inputDigest} from '../guide-v2/titan';
import {activeIndex} from '../guide-v2/intent';
import {candidates,rerank,type Relation} from './retrieve';
import {privateDir} from './local';

// Ordinary-language probes about human relationships. Synthetic, fixed and
// separate from any evaluation suite.
export const relationshipProbes=[
  'my partner ended things with me and I feel lost',
  'missing my ex and checking their photos',
  'my wife moved out and I am alone in the house',
  'lonely after the divorce was finalised',
  'my husband works overseas and I miss him every night',
  'heartbroken that the engagement was called off',
  'longing for someone who stopped loving me',
  'the person I love does not reply any more'
];
export const probeJobs=()=>relationshipProbes.map(input=>({input,input_hash:inputDigest(input)}));

const regions:[string,number,number][]=[
  ['Japji, So Dar, So Purakh, Sohila (Angs 1-13)',1,13],['Siree Raag (14-93)',14,93],['Maajh (94-150)',94,150],
  ['Gauri incl. Sukhmani (151-346)',151,346],['Aasaa incl. Asa ki Vaar (347-488)',347,488],['Gujri to Sorath (489-659)',489,659],
  ['Dhanasri to Bilaaval (660-858)',660,858],['Gond to Maaroo (859-1106)',859,1106],['Tukhaari to Jaijavanti (1107-1352)',1107,1352],
  ['Saloks, Savaiye and closing (1353-1430)',1353,1430]
];

export async function audit(db:Query){
  const index=await activeIndex(db);
  if(!index||index.schema!==3)throw Error('Audit needs an active schema 3 build');
  const build=index.build;
  type Region={region:string;passages:number;represented:number;lines:number;covered:number;missingPassages:number;layers:Record<string,number>};
  const rows:Region[]=[];
  for(const [name,from,to] of regions){
    const {rows:[raw]}=await db.query(`SELECT
        (SELECT count(DISTINCT passage)::int FROM soul.guide_lines WHERE build=$1 AND ang BETWEEN $2 AND $3) AS passages,
        (SELECT count(DISTINCT passage)::int FROM soul.guide_readings WHERE build=$1 AND lang='en' AND ang BETWEEN $2 AND $3) AS represented,
        (SELECT count(*)::int FROM soul.guide_lines l WHERE l.build=$1 AND l.ang BETWEEN $2 AND $3) AS lines,
        (SELECT count(*)::int FROM soul.guide_lines l WHERE l.build=$1 AND l.ang BETWEEN $2 AND $3 AND EXISTS(
          SELECT 1 FROM soul.guide_readings r WHERE r.build=$1 AND r.lang='en' AND l.seq BETWEEN r.first_seq AND r.last_seq)) AS covered`,
      [build,from,to]);
    const r=raw as {passages:number;represented:number;lines:number;covered:number};
    const {rows:layers}=await db.query(`SELECT layer,count(*)::int AS n FROM soul.guide_readings
      WHERE build=$1 AND lang='en' AND ang BETWEEN $2 AND $3 GROUP BY layer ORDER BY layer`,[build,from,to]);
    rows.push({region:name,...r,missingPassages:r.passages-r.represented,layers:Object.fromEntries(layers.map(l=>[String(l.layer),Number(l.n)]))});
  }
  const total=rows.reduce((a,r)=>({passages:a.passages+r.passages,represented:a.represented+r.represented,lines:a.lines+r.lines,covered:a.covered+r.covered}),
    {passages:0,represented:0,lines:0,covered:0});
  const {rows:tags}=await db.query(`SELECT t AS tag,count(*)::int AS n FROM soul.guide_readings, unnest(tags) t
    WHERE build=$1 AND lang='en' GROUP BY t ORDER BY t`,[build]);
  // Semantic false-friend probes, raw cosine order versus the v3 rerank.
  const dir=process.env.SS_GUIDE_DIR?privateDir():undefined;
  const cache=dir&&existsSync(cachePath(dir))?readCache(cachePath(dir)).done:undefined;
  const probes=[];
  for(const text of relationshipProbes){
    const v=cache?.get(inputDigest(text));
    if(!v)continue;
    const base={build,scope:'sggs',vectors:[v.vector],keys:[],task:'personal',locale:'en' as const};
    const found=await candidates(db,{...base,relation:'romantic' as Relation});
    const raw=found.slice().sort((a,b)=>b.similarity-a.similarity);
    const seen=new Set<string>(),rawTop=raw.filter(r=>!seen.has(r.passage)&&seen.add(r.passage)).slice(0,5);
    const reranked=rerank(found,{...base,relation:'romantic'}).slice(0,5);
    const bad=(list:typeof raw)=>list.filter(r=>r.tags.includes('devotional-separation')||r.tags.includes('bride-imagery')).length;
    probes.push({probe:text,rawTop5FalseFriends:bad(rawTop),rerankedTop5FalseFriends:bad(reranked),
      reranked:reranked.map(r=>({id:r.id,score:+r.score.toFixed(3),tags:r.tags.filter(t=>/bride|separation/.test(t))}))});
  }
  return {
    coverage:{summary:{...total,passageShare:+(total.represented/total.passages).toFixed(4),lineShare:+(total.covered/total.lines).toFixed(4)},regions:rows},
    falseFriends:{summary:{taggedReadings:Object.fromEntries(tags.map(t=>[t.tag,t.n])),probes:probes.length,
      rawTop5:probes.reduce((n,p)=>n+p.rawTop5FalseFriends,0),rerankedTop5:probes.reduce((n,p)=>n+p.rerankedTop5FalseFriends,0)},probes}
  };
}
