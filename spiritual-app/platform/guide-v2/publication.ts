import {createHash} from 'node:crypto';
import {type DB,type Query,digest,lock} from '../db';
import {CARD} from '../pricing';
import {type Catalogue,type Occurrence,catalogue,PRIMARY,ORIGINAL_EDITION} from './catalogue';
import {focusFor} from './notes';
import {aliases} from './reader';
import {terms} from './terms';
import {type Embedding,dimensions,validEmbedding} from './titan';

type StoredLine=Occurrence&{searchable:string;initials:string};
type Span={kind:'text'|'focus';first_seq:number;last_seq:number;passage:string;terms:string[];
  note:string;input_hash:string;embedding:number[]|null};
type Batch={kind:'lines'|'text'|'focus';batch:number;records:number;digest:string};
type Payload={lines:StoredLine[];text:Span[];focus:Span[]};
const BATCH={lines:800,text:120,focus:120};
const join=(...parts:unknown[])=>parts.join('\x1f')+'\n';
const lineBytes=(r:StoredLine)=>join(r.seq,r.id,r.ang,r.author,r.edition,r.passage,r.group_id,r.section_id,
  r.original,r.roman,r.deva,r.heading,r.rahao,r.searchable,r.initials);
function vectorBytes(embedding:number[]|null){
  if(!embedding)return '';
  // pgvector's wire format stores the dimension and two reserved bytes,
  // followed by big-endian float32s. Match the actual PostgreSQL encoding.
  const bytes=Buffer.alloc(4+dimensions*4);
  bytes.writeInt16BE(dimensions);
  embedding.forEach((value,i)=>bytes.writeFloatBE(value||0,4+i*4));
  return bytes.toString('hex');
}
const spanBytes=(s:Span)=>join(s.kind,s.first_seq,s.last_seq,s.passage,s.terms.join(' '),
  s.note,s.input_hash,vectorBytes(s.embedding));
function batches(payload:Payload){
  const result:Batch[]=[];
  for(const kind of ['lines','text','focus'] as const){
    const items=payload[kind];
    for(let start=0;start<items.length;start+=BATCH[kind]){
      const chunk=items.slice(start,start+BATCH[kind]),hash=createHash('sha256');
      for(const row of chunk)hash.update('seq' in row?lineBytes(row):spanBytes(row));
      result.push({kind,batch:start/BATCH[kind],records:chunk.length,digest:hash.digest('hex')});
    }
  }
  return result;
}
function canonical(value:unknown):string {
  if(Array.isArray(value))return '['+value.map(canonical).join(',')+']';
  if(value&&typeof value==='object')return '{'+Object.keys(value).sort()
    .map(k=>JSON.stringify(k)+':'+canonical((value as Record<string,unknown>)[k])).join(',')+'}';
  return JSON.stringify(value);
}

export async function prepare(vectors:Map<string,Embedding>|null,c?:Catalogue){
  c??=await catalogue();
  const lines=c.rows.map(row=>({...row,...aliases(row)}));
  function vector(key:string){
    if(!vectors)return null;
    const item=vectors.get(key);
    if(!item||!validEmbedding(item))throw Error('Incomplete semantic cache');
    return item.vector.map(v=>Math.fround(v));
  }
  const text:Span[]=c.spans.map(s=>{
    const body=lines.slice(s.first_seq-1,s.last_seq).map(r=>[r.original,r.roman,r.deva].join(' ')).join('\n');
    return {kind:'text',first_seq:s.first_seq,last_seq:s.last_seq,passage:s.passage,terms:terms(body),
      note:'',input_hash:s.input_hash,embedding:vector(s.input_hash)};
  });
  const focus:Span[]=focusFor(c).map<Span>(f=>({
    kind:'focus',first_seq:f.first_seq,last_seq:f.last_seq,passage:f.passage,terms:terms(f.hints),
    note:f.note,input_hash:f.input_hash,embedding:vector(f.input_hash)
  })).sort((a,b)=>a.first_seq-b.first_seq);
  const payload:Payload={lines,text,focus};
  const manifest={
    schema:2,primary:PRIMARY,editionHash:ORIGINAL_EDITION,scripts:c.scripts,
    model:vectors?CARD.embeddingModel:null,dimensions:vectors?dimensions:0,
    lines:lines.length,passages:c.groups.size,spans:text.length,focus:focus.length,
    roman:lines.filter(l=>l.roman).length,deva:lines.filter(l=>l.deva).length,
    batches:batches(payload)
  };
  return {manifest,payload,revision:digest(canonical(manifest))};
}
type Publication=Awaited<ReturnType<typeof prepare>>;

const writeLines=`INSERT INTO soul.guide_lines
  (build,seq,id,ang,author,edition,passage,group_id,section_id,original,roman,deva,heading,rahao,searchable,initials)
  SELECT $1,seq,id,ang,author,edition,passage,group_id,section_id,original,roman,deva,heading,rahao,searchable,initials
  FROM jsonb_to_recordset($2::jsonb) t(seq int,id text,ang smallint,author text,edition text,passage text,
    group_id text,section_id text,original text,roman text,deva text,heading boolean,rahao boolean,searchable text,initials text)`;
const writeSpans=`INSERT INTO soul.guide_spans
  (build,kind,first_seq,last_seq,passage,terms,note,input_hash,embedding)
  SELECT $1,kind,first_seq,last_seq,passage,terms,note,input_hash,embedding::vector(256)
  FROM jsonb_to_recordset($2::jsonb) t(kind text,first_seq int,last_seq int,passage text,terms text[],note text,
    input_hash text,embedding text)`;
const batchKey=(b:Batch)=>b.kind+':'+b.batch;

// Each hash and its rows commit together. Interrupted uploads skip only
// complete, matching batches. No re-seeding or in-place corpus rewrites.
export async function stageIndex(db:DB,p:Publication,report?:(done:number,total:number)=>void){
  const {revision,manifest,payload}=p;
  if(digest(canonical(manifest))!==revision)throw Error('Manifest hash changed');
  await db.query('INSERT INTO soul.guide_builds(revision,manifest) VALUES ($1,$2::jsonb) ON CONFLICT DO NOTHING',
    [revision,JSON.stringify(manifest)]);
  const {rows:[item]}=await db.query('SELECT build,manifest FROM soul.guide_builds WHERE revision=$1',[revision]);
  if(!item||digest(canonical(item.manifest))!==revision)throw Error('Database manifest mismatch');
  const build=Number(item.build);
  const existing=(await db.query('SELECT kind,batch,digest,records FROM soul.guide_batches WHERE build=$1',[build])).rows as Batch[];
  const uploaded=new Map(existing.map(b=>[batchKey(b),b]));
  let count=0;
  for(const batch of manifest.batches){
    const prior=uploaded.get(batchKey(batch));
    if(prior){
      if(canonical(prior)!==canonical(batch))throw Error('Batch changed');
    }else{
      await db.transaction(async tx=>{
        const {kind,batch:n,digest,records}=batch;
        const claimed=await tx.query(`INSERT INTO soul.guide_batches(build,kind,batch,digest,records)
          VALUES ($1,$2,$3,$4,$5) ON CONFLICT DO NOTHING RETURNING batch`,[build,kind,n,digest,records]);
        if(!claimed.rows.length)return;
        const first=n*BATCH[kind];
        const json=JSON.stringify(payload[kind].slice(first,first+records));
        await tx.query(kind==='lines'?writeLines:writeSpans,[build,json]);
      });
    }
    report?.(++count,manifest.batches.length);
  }
  return build;
}

// Reconstruct both checksums from the stored fields. This checks the actual
// vectors and all script layers, not just row counts or uploaded metadata.
const lineDigest=`SELECT 'lines' AS kind,((seq-1)/$2::int)::int AS batch,count(*)::int AS records,
  encode(sha256(convert_to(string_agg(concat_ws(chr(31),seq,id,ang,author,edition,passage,group_id,
    section_id,original,roman,deva,heading::text,rahao::text,searchable,initials)||chr(10),
    '' ORDER BY seq),'UTF8')),'hex') AS digest
  FROM soul.guide_lines WHERE build=$1 GROUP BY 2`;
const spanDigest=`WITH ranked AS (SELECT *,
  row_number() OVER (PARTITION BY kind ORDER BY first_seq)-1 AS i FROM soul.guide_spans WHERE build=$1)
  SELECT kind,(i/CASE WHEN kind='text' THEN $2::int ELSE $3::int END)::int AS batch,count(*)::int AS records,
    encode(sha256(convert_to(string_agg(concat_ws(chr(31),kind,first_seq,last_seq,passage,array_to_string(terms,' '),
      note,input_hash,coalesce(encode(vector_send(embedding),'hex'),''))||chr(10),
      '' ORDER BY first_seq),'UTF8')),'hex') AS digest FROM ranked GROUP BY 1,2`;

export async function verifyIndex(db:Query,revision:string) {
  const {rows:[item]}=await db.query('SELECT build,manifest FROM soul.guide_builds WHERE revision=$1',[revision]);
  if(!item||digest(canonical(item.manifest))!==revision)throw Error('Unknown or changed manifest');
  const build=Number(item.build),m=item.manifest as Publication['manifest'];
  if(m.primary!==PRIMARY||m.editionHash!==ORIGINAL_EDITION||m.schema!==2||
    m.model!==null&&(m.model!==CARD.embeddingModel||m.dimensions!==dimensions))throw Error('Incompatible revision');
  const expected=new Map(m.batches.map(b=>[batchKey(b),b]));
  const verify=(rows:Batch[])=>{
    if(rows.length!==expected.size||new Set(rows.map(batchKey)).size!==expected.size||
      rows.some(r=>canonical(expected.get(batchKey(r)))!==canonical(r)))throw Error('Stored record hash mismatch');
  };
  verify((await db.query('SELECT kind,batch,digest,records FROM soul.guide_batches WHERE build=$1',[build])).rows as Batch[]);
  verify([...(await db.query(lineDigest,[build,BATCH.lines])).rows,...(await db.query(spanDigest,[build,BATCH.text,BATCH.focus])).rows] as Batch[]);
  const {rows:[coverage]}=await db.query(`SELECT count(*)::int AS rows,
    count(DISTINCT ang)::int AS angs,count(DISTINCT group_id)::int AS groups,count(DISTINCT passage)::int AS passages,
    count(*) FILTER(WHERE roman<>'')::int AS roman,count(*) FILTER(WHERE deva<>'')::int AS devanagari,
    count(*) FILTER(WHERE searchable<>'')::int AS lexical,
    (SELECT count(*)::int FROM soul.guide_spans WHERE build=$1 AND kind='focus') AS notes,
    (SELECT count(*)::int FROM soul.guide_spans WHERE build=$1 AND embedding IS NOT NULL) AS vectors,
    (SELECT coalesce(sum(last_seq-first_seq+1),0)::int FROM soul.guide_spans WHERE build=$1 AND kind='text'
       AND embedding IS NOT NULL) AS semantic_occurrences
    FROM soul.guide_lines WHERE build=$1`,[build]);
  if(coverage.rows!==60555||coverage.angs!==1430||coverage.groups!==5549||coverage.passages!==5550||
    coverage.roman!==m.roman||coverage.devanagari!==m.deva||coverage.notes!==m.focus||
    coverage.lexical!==coverage.rows||coverage.semantic_occurrences!==(m.model?coverage.rows:0)||
    coverage.vectors!==(m.model?m.spans+m.focus:0))throw Error('Coverage mismatch');
  return {revision,build,model:m.model,...coverage};
}

export async function activeRevision(tx:Query){
  const {rows:[row]}=await tx.query(`SELECT revision FROM soul.guide_channel c
    JOIN soul.guide_builds b USING(build) WHERE c.id=1`);
  return row?String(row.revision):'pilot';
}

export async function activate(db:DB,revision:string,expected:string){
  return db.transaction(async tx=>{
    await lock(tx,'guide-index-v2');
    const before=await activeRevision(tx);
    if(expected!==before)throw Error('The active index moved');
    const next=revision==='pilot'?null:(await verifyIndex(tx,revision)).build;
    await tx.query(`INSERT INTO soul.guide_channel(id,build) VALUES (1,$1)
      ON CONFLICT(id) DO UPDATE SET build=excluded.build,changed=now()`,[next]);
    const after=await activeRevision(tx);
    if(after!==revision)throw Error('Pointer verification failed');
    return {before,after};
  });
}
