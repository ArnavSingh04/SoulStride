import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {locales,stages} from '../shared/v1';
import {angKey,lessonKey,maxManifestBytes,groupSize,windowWidth,validateManifest,validateAngs,validateBlock,
  type CourseManifest} from '../shared/v2';
import {type DB,digest,lock,type Query} from './db';
import {pathFor} from './content';
import type {Store} from './packs';

export type Candidate={catalog:CourseManifest,sha:string,data:Map<string,Buffer>};
export function files(dir:string):Candidate{
  const manifest=readFileSync(join(dir,'manifest.json'));
  if(!manifest.length||manifest.length>maxManifestBytes)throw Error('Invalid manifest size');
  const catalog=validateManifest(JSON.parse(manifest.toString('utf8')));
  const sha=digest(manifest),data=new Map([[sha,manifest]]);
  const load=(key:string)=>{
    const {sha256,bytes}=catalog.chunks[key];
    const raw=readFileSync(join(dir,'objects',sha256+'.json'));
    if(raw.length!==bytes||digest(raw)!==sha256)throw Error('Damaged segment '+key);
    data.set(sha256,raw);
    return JSON.parse(raw.toString('utf8'));
  };
  for(let a=1;a<=1430;a+=windowWidth)validateAngs(load(angKey(a)),a);
  for(let n=0;n<catalog.catalog.length;n+=groupSize){
    const batch=catalog.catalog.slice(n,n+groupSize);
    for(const locale of locales)for(const stage of stages){
      const p={locale,stage};
      validateBlock(load(lessonKey(batch[0],p)),batch,p);
    }
  }
  return {catalog,sha,data};
}
export async function status(q:Query){
  const {rows:[r]}=await q.query(`SELECT version,digest,bytes,fallback,previous,
    (SELECT count(*)::integer FROM soul.course_objects o WHERE o.version=c.version) AS objects
    FROM soul.course_channel c JOIN soul.course_versions USING(version) WHERE id=1`);
  return r??{version:'none'};
}
export async function stageCourse(db:DB,store:Store,c:Candidate,progress?:(n:number,total:number)=>void){
  const {catalog:{version,previous},sha,data}=c;
  const {rows:[prior]}=await db.query('SELECT digest FROM soul.course_versions WHERE version=$1',[version]);
  if(prior&&prior.digest!==sha)throw Error('Immutable version');
  if(previous){
    const {rows:[ref]}=await db.query('SELECT digest FROM soul.course_versions WHERE version=$1',[previous]);
    if(!ref)throw Error('Previous version not available');
    const bytes=await store.get(pathFor(String(ref.digest)));
    if(digest(bytes)!==ref.digest)throw Error('Damaged previous manifest');
    validateManifest(c.catalog,validateManifest(JSON.parse(bytes.toString('utf8'))));
  }
  // Never overwrite: contentStore.create is conditional and always followed
  // by a full read. A partial stage cannot enter the channel.
  const {rows}=await db.query('SELECT DISTINCT digest FROM soul.course_objects');
  const priorObjects=new Set(rows.map(r=>r.digest));
  const jobs=[...data];
  let done=0;
  await Promise.all(Array.from({length:6},async()=>{
    for(let item=jobs.pop();item;item=jobs.pop()){
      const [hash,bytes]=item,key=pathFor(hash);
      if(!priorObjects.has(hash))await store.create(key,bytes);
      const seen=await store.get(key);
      if(!bytes.equals(seen)||digest(seen)!==hash)throw Error('Invalid stored data');
      progress?.(++done,data.size);
    }
  }));
  await db.transaction(async tx=>{
    await lock(tx,'course-v2');
    await tx.query(`INSERT INTO soul.course_versions(version,digest,bytes,previous) VALUES($1,$2,$3,$4)
      ON CONFLICT (version) DO NOTHING`,[version,sha,data.get(sha)!.length,previous]);
    const {rows:[staged]}=await tx.query('SELECT * FROM soul.course_versions WHERE version=$1',[version]);
    if(staged?.digest!==sha||staged.previous!==previous)throw Error('Immutable version');
    const descriptors=[...data].map(([digest,body])=>({digest,bytes:body.length}));
    await tx.query(`INSERT INTO soul.course_objects(version,digest,bytes)
      SELECT $1,digest,bytes FROM jsonb_to_recordset($2::jsonb) AS x(digest text,bytes integer)
      ON CONFLICT DO NOTHING`,[version,JSON.stringify(descriptors)]);
    const {rows}=await tx.query('SELECT digest,bytes FROM soul.course_objects WHERE version=$1',[version]);
    if(rows.length!==data.size||rows.some(r=>data.get(String(r.digest))?.length!==r.bytes))throw Error('Registration mismatch');
  });
}
export async function activateCourse(db:DB,version:string,expected:string,sha:string){
  return db.transaction(async tx=>{
    await lock(tx,'course-v2');
    const before=await status(tx);
    if(expected!==before.version||version===expected)throw Error('Stale channel');
    const {rows:[candidate]}=await tx.query('SELECT * FROM soul.course_versions WHERE version=$1',[version]);
    if(!candidate||candidate.digest!==sha)throw Error('Unknown edition');
    if((candidate.previous??'none')!==expected&&before.previous!==version)throw Error('Unsupported channel transition');
    await tx.query(`INSERT INTO soul.course_channel(id,version,fallback) VALUES (1,$1,$2)
      ON CONFLICT(id) DO UPDATE SET version=excluded.version,fallback=excluded.fallback`,
      [version,expected==='none'?null:expected]);
    const active=await status(tx);
    if(active.version!==version||active.digest!==sha)throw Error('Activation failed');
    return active;
  });
}
