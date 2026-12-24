import {createHash} from 'node:crypto';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import {pack} from '../../mobile/content';
import {chapterFor} from '../../shared/chapters';
import {pageText} from '../../sources/pages';
import {locales,stages,variantFor,type Localized} from '../../shared/v1';
import type {Teaching} from '../../shared/teaching';
import {type CourseManifest,type Entry,type Seed,type Topic,groupSize,starter,angKey,lessonKey,viewKey,
  windowWidth,projection,validateManifest,validateBlock,validateAngs,maxManifestBytes} from '../../shared/v2';
import type {Story} from './compile';

// Build-only. The device projection of an edition: a manifest, content
// addressed objects and the bundled seed. Nothing here writes until asked,
// so tests can inspect exactly the bytes a release would publish.
export const sha=(s:string)=>createHash('sha256').update(s,'utf8').digest('hex');
// The starter, opening through Pauri 3 and Angs 1–13 work offline. The rest
// of the mobile app reaches only a single current profile's recent batches.
export const offline=['japji.mool','japji.time','japji.1.walk','japji.2','japji.3.voices'];
export type Projection={manifest:CourseManifest;body:string;digest:string;objects:Map<string,string>;
  seed:Seed;raw:number;wire:number};
export function project({version,previous,objectives,teaching,topics,title,measure=true}:{version:string;previous:string|null;
  objectives:Story[];teaching:Teaching;topics:ReadonlyMap<string,Topic>;title:(passageId:string)=>Localized;
  measure?:boolean}):Projection{
  const catalog:Entry[]=objectives.map(({quote,variants,...o},i)=>{
    const context=new Set(o.focus.context);
    const parts=[...new Set(teaching.inventory.filter(row=>context.has(row.lineIds[0])).map(r=>r.passageId))];
    const chapter=chapterFor(o.id,parts.map(title));
    const titles=Object.fromEntries(variants.map(v=>[viewKey(v),v.title])) as Entry['titles'];
    return {...o,titles,topic:topics.get(o.id)!,chapter,strand:o.id.split('.')[0],batch:Math.floor(i/groupSize)};
  });
  const chunks:CourseManifest['chunks']={};
  const manifest:CourseManifest={schema:2,version,previous,sourceHash:projection,review:'verified',
    sourceIds:pack.sourceIds,rights:{bundle:'allowed',offline:'allowed'},catalog,teaching,chunks};
  const objects=new Map<string,string>();
  let wire=0,raw=0;
  const emit=(key:string,data:unknown)=>{
    const body=JSON.stringify(data),sha256=sha(body),bytes=Buffer.byteLength(body);
    chunks[key]={sha256,bytes};
    objects.set(sha256,body);
    raw+=bytes;if(measure)wire+=gzipSync(body).length;
  };
  for(let a=1;a<=1430;a+=windowWidth){
    const pages:Record<string,string>={};
    for(let j=a;j<Math.min(1431,a+windowWidth);j++)pages[j]=pageText(j);
    const key=angKey(a);
    emit(key,validateAngs({schema:2,key,pages},a));
  }
  for(let i=0;i<catalog.length;i+=groupSize){
    const entries=catalog.slice(i,i+groupSize);
    for(const locale of locales)for(const stage of stages){
      const p={locale,stage};
      const key=lessonKey(entries[0],p);
      const lessons=objectives.slice(i,i+groupSize).map(o=>({id:o.id,variant:variantFor(o,p)!}));
      emit(key,validateBlock({schema:2,key,lessons},entries,p));
    }
  }
  const body=JSON.stringify(validateManifest(manifest));
  if(Buffer.byteLength(body)>maxManifestBytes)throw Error('Oversize manifest');
  const digest=sha(body);
  const seed:Seed={manifest,digest,pages:{},first:{}};
  for(let i=1;i<=13;i++)seed.pages[i]=pageText(i);
  for(const o of objectives.filter(o=>o.id===starter||offline.includes(o.id)))seed.first[o.id]=o.variants;
  return {manifest,body,digest,objects,seed,raw,wire};
}
// Objects first, then the manifest and seed, so a reader never sees a
// manifest whose objects are missing.
export function writeProjection(out:string,p:Projection){
  mkdirSync(join(out,'objects'),{recursive:true});
  for(const [sha256,body] of p.objects)writeFileSync(join(out,'objects',sha256+'.json'),body,{encoding:'utf8'});
  writeFileSync(join(out,'manifest.json'),p.body);
  writeFileSync(join(out,'seed.json'),JSON.stringify(p.seed));
}
