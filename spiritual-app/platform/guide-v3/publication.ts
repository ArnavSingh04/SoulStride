// Guide index schema 3: the complete schema 2 corpus (lines, text spans and
// focus notes, byte-identical rows) plus the contextual reading layer.
// Builds are content addressed and append-only. Activation moves only the
// single pointer and verifies the target first. Schema 2 builds and the
// pilot remain valid rollback targets.
import {createHash} from 'node:crypto';
import {type DB,type Query,digest,lock} from '../db';
import {CARD} from '../pricing';
import {type Catalogue,catalogue,PRIMARY,ORIGINAL_EDITION} from '../guide-v2/catalogue';
import {prepare as prepare2,verifyIndex as verify2,activeRevision} from '../guide-v2/publication';
import {type Embedding,dimensions,validEmbedding} from '../guide-v2/titan';
import {readingsFor,type Reading} from './readings';

export {activeRevision};
const BATCH={lines:800,text:120,focus:120,readings:200} as const;
type Kind=keyof typeof BATCH;
type Batch={kind:Kind;batch:number;records:number;digest:string};
type Prepared2=Awaited<ReturnType<typeof prepare2>>;
type StoredReading=Omit<Reading,'input'>&{embedding:number[]|null};
const join=(...parts:unknown[])=>parts.join('\x1f')+'\n';
function vectorHex(embedding:number[]|null){
  if(!embedding)return '';
  const bytes=Buffer.alloc(4+dimensions*4);
  bytes.writeInt16BE(dimensions);
  embedding.forEach((value,i)=>bytes.writeFloatBE(value||0,4+i*4));
  return bytes.toString('hex');
}
const readingBytes=(r:StoredReading)=>join(r.id,r.lang,r.layer,r.source,r.passage,r.first_seq,r.last_seq,r.witness,r.witness_seq,
  r.author,r.ang,r.reading,r.concerns,r.cautions,r.tags.join(' '),r.terms.join(' '),r.input_hash,vectorHex(r.embedding));
function canonical(value:unknown):string {
  if(Array.isArray(value))return '['+value.map(canonical).join(',')+']';
  if(value&&typeof value==='object')return '{'+Object.keys(value).sort()
    .map(k=>JSON.stringify(k)+':'+canonical((value as Record<string,unknown>)[k])).join(',')+'}';
  return JSON.stringify(value);
}
const count=(items:StoredReading[],key:(r:StoredReading)=>string[])=>{
  const out:Record<string,number>={};
  for(const r of items)for(const k of key(r))out[k]=(out[k]??0)+1;
  return Object.fromEntries(Object.entries(out).sort());
};

export async function readingJobs(c?:Catalogue){
  c??=await catalogue();
  return (await readingsFor(c)).map(r=>({input:r.input,input_hash:r.input_hash}));
}

// The whole build in memory: schema 2 rows reproduced exactly, plus readings.
export async function prepare(vectors:Map<string,Embedding>|null,c?:Catalogue){
  c??=await catalogue();
  const base:Prepared2=await prepare2(vectors,c);
  const vector=(key:string)=>{
    if(!vectors)return null;
    const item=vectors.get(key);
    if(!item||!validEmbedding(item))throw Error('Incomplete semantic cache for readings');
    return item.vector.map(v=>Math.fround(v));
  };
  const readings:StoredReading[]=(await readingsFor(c)).map(({input,...r})=>({...r,embedding:vector(r.input_hash)}));
  const batches:Batch[]=[];
  for(let start=0;start<readings.length;start+=BATCH.readings){
    const chunk=readings.slice(start,start+BATCH.readings),hash=createHash('sha256');
    for(const r of chunk)hash.update(readingBytes(r));
    batches.push({kind:'readings',batch:start/BATCH.readings,records:chunk.length,digest:hash.digest('hex')});
  }
  const {batches:baseBatches,...rest}=base.manifest;
  const en=readings.filter(r=>r.lang==='en');
  const manifest={...rest,schema:3,readings:readings.length,
    readingLayers:count(readings,r=>[r.layer+':'+r.lang]),readingTags:count(en,r=>r.tags),
    readingPassages:new Set(readings.map(r=>r.passage)).size,
    batches:[...baseBatches as Batch[],...batches]};
  return {manifest,payload:{...base.payload,readings},revision:digest(canonical(manifest))};
}
export type Publication=Awaited<ReturnType<typeof prepare>>;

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
const writeReadings=`INSERT INTO soul.guide_readings
  (build,id,lang,layer,source,passage,first_seq,last_seq,witness,witness_seq,author,ang,reading,concerns,cautions,tags,terms,input_hash,embedding)
  SELECT $1,id,lang,layer,source,passage,first_seq,last_seq,witness,witness_seq,author,ang,reading,concerns,cautions,tags,terms,input_hash,
    embedding::vector(256)
  FROM jsonb_to_recordset($2::jsonb) t(id text,lang text,layer text,source text,passage text,first_seq int,last_seq int,
    witness text,witness_seq int,author text,ang smallint,reading text,concerns text,cautions text,tags text[],terms text[],
    input_hash text,embedding text)`;
const batchKey=(b:{kind:string;batch:number})=>b.kind+':'+b.batch;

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
  let done=0;
  for(const batch of manifest.batches){
    const prior=uploaded.get(batchKey(batch));
    if(prior){if(canonical(prior)!==canonical(batch))throw Error('Batch changed')}
    else await db.transaction(async tx=>{
      const {kind,batch:n,digest:hash,records}=batch;
      const claimed=await tx.query(`INSERT INTO soul.guide_batches(build,kind,batch,digest,records)
        VALUES ($1,$2,$3,$4,$5) ON CONFLICT DO NOTHING RETURNING batch`,[build,kind,n,hash,records]);
      if(!claimed.rows.length)return;
      const first=n*BATCH[kind];
      const rows=(payload[kind] as unknown[]).slice(first,first+records);
      const json=JSON.stringify(rows);
      await tx.query(kind==='lines'?writeLines:kind==='readings'?writeReadings:writeSpans,[build,json]);
    });
    report?.(++done,manifest.batches.length);
  }
  return build;
}

const readingDigest=`WITH ranked AS (SELECT *,row_number() OVER (ORDER BY first_seq,id COLLATE "C",lang COLLATE "C")-1 AS i
    FROM soul.guide_readings WHERE build=$1)
  SELECT 'readings' AS kind,(i/$2::int)::int AS batch,count(*)::int AS records,
    encode(sha256(convert_to(string_agg(concat_ws(chr(31),id,lang,layer,source,passage,first_seq,last_seq,witness,witness_seq,
      author,ang,reading,concerns,cautions,array_to_string(tags,' '),array_to_string(terms,' '),input_hash,
      coalesce(encode(vector_send(embedding),'hex'),''))||chr(10),'' ORDER BY first_seq,id COLLATE "C",lang COLLATE "C"),'UTF8')),'hex') AS digest
  FROM ranked GROUP BY 2`;

// Verify a schema 3 build from stored fields: the schema 2 rows through the
// same checks as before, then every reading batch, its witness binding and
// its vector, recomputed in the database.
export async function verifyIndex(db:Query,revision:string){
  const {rows:[item]}=await db.query('SELECT build,manifest FROM soul.guide_builds WHERE revision=$1',[revision]);
  if(!item||digest(canonical(item.manifest))!==revision)throw Error('Unknown or changed manifest');
  const m=item.manifest as Publication['manifest'];
  if(m.schema===2)return verify2(db,revision);
  if(m.schema!==3||m.primary!==PRIMARY||m.editionHash!==ORIGINAL_EDITION||
     m.model!==null&&(m.model!==CARD.embeddingModel||m.dimensions!==dimensions))throw Error('Incompatible revision');
  const build=Number(item.build);
  // Recheck the schema 2 rows with the v2 verifier on a manifest view that
  // excludes reading batches; it recomputes lines, spans and vectors.
  const base=m.batches.filter(b=>b.kind!=='readings');
  const expected=new Map(m.batches.map(b=>[batchKey(b),b]));
  const ledger=(await db.query('SELECT kind,batch,digest,records FROM soul.guide_batches WHERE build=$1',[build])).rows as Batch[];
  if(ledger.length!==expected.size||ledger.some(r=>canonical(expected.get(batchKey(r)))!==canonical(r)))throw Error('Stored batch ledger mismatch');
  const stored=(await db.query(readingDigest,[build,BATCH.readings])).rows as Batch[];
  const readingBatches=m.batches.filter(b=>b.kind==='readings');
  if(stored.length!==readingBatches.length||stored.some(r=>canonical(expected.get(batchKey(r)))!==canonical(r)))
    throw Error('Stored reading hash mismatch');
  const {rows:[binding]}=await db.query(`SELECT count(*)::int AS readings,
      count(*) FILTER (WHERE l.id IS DISTINCT FROM r.witness)::int AS unbound,
      count(*) FILTER (WHERE r.embedding IS NULL)::int AS missing,
      count(DISTINCT r.passage)::int AS passages
    FROM soul.guide_readings r LEFT JOIN soul.guide_lines l ON l.build=r.build AND l.seq=r.witness_seq WHERE r.build=$1`,[build]);
  if(binding.readings!==m.readings||binding.unbound||m.model&&binding.missing||binding.passages!==m.readingPassages)
    throw Error('Reading coverage or witness mismatch');
  const core=await verifyCore(db,build,{...m,batches:base});
  return {revision,...core,schema:3,readings:binding.readings,readingPassages:binding.passages};
}

// The schema 2 verifier reads its manifest from the database, so replicate
// its row checks for the schema 3 build here using the same SQL.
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
async function verifyCore(db:Query,build:number,m:Publication['manifest']){
  const expected=new Map(m.batches.map(b=>[batchKey(b),b]));
  const rows=[...(await db.query(lineDigest,[build,BATCH.lines])).rows,...(await db.query(spanDigest,[build,BATCH.text,BATCH.focus])).rows] as Batch[];
  if(rows.length!==expected.size||rows.some(r=>canonical(expected.get(batchKey(r)))!==canonical(r)))throw Error('Stored record hash mismatch');
  const {rows:[coverage]}=await db.query(`SELECT count(*)::int AS rows,count(DISTINCT ang)::int AS angs,
    count(DISTINCT group_id)::int AS groups,count(DISTINCT passage)::int AS passages,
    (SELECT count(*)::int FROM soul.guide_spans WHERE build=$1 AND embedding IS NOT NULL) AS vectors
    FROM soul.guide_lines WHERE build=$1`,[build]);
  if(coverage.rows!==60555||coverage.angs!==1430||coverage.groups!==5549||coverage.passages!==5550||
     coverage.vectors!==(m.model?m.spans+m.focus:0))throw Error('Coverage mismatch');
  return {build,model:m.model,...coverage};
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
