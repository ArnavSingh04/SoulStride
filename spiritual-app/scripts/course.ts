import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {pack} from '../mobile/content';
import {chapterFor} from '../shared/chapters';
import {compile} from '../curriculum/life/compile';
import {editorial} from '../curriculum/life/editorial';
import {courseCorpus} from '../curriculum/v2/extended';
import {pageText} from '../sources/pages';
import {locales,stages,variantFor} from '../shared/v1';
import {type CourseManifest,type Entry,type Seed,groupSize,starter,angKey,lessonKey,viewKey,
  windowWidth,projection,validateManifest,validateBlock,validateAngs,maxManifestBytes} from '../shared/v2';

const hash=(s:string)=>createHash('sha256').update(s,'utf8').digest('hex');
export function buildCourse(version='2.9.0',previous:string|null='2.8.0',out='dist/v2'){
  const corpus=courseCorpus();
  const {objectives,teaching,topics,archive}=compile();
  const catalog:Entry[]=objectives.map(({quote,variants,...o},i)=>{
    const context=new Set(o.focus.context);
    const parts=[...new Set(teaching.inventory.filter(row=>context.has(row.lineIds[0])).map(r=>r.passageId))];
    const chapter=chapterFor(o.id,parts.map(id=>corpus.passages.find(p=>p.id===id)!.title));
    const titles=Object.fromEntries(variants.map(v=>[viewKey(v),v.title])) as Entry['titles'];
    return {...o,titles,topic:topics.get(o.id)!,chapter,strand:o.id.split('.')[0],batch:Math.floor(i/groupSize)};
  });
  const chunks:CourseManifest['chunks']={};
  const manifest:CourseManifest={schema:2,version,previous,sourceHash:projection,review:'verified',
    sourceIds:pack.sourceIds,rights:{bundle:'allowed',offline:'allowed'},catalog,teaching,chunks};
  mkdirSync(join(out,'objects'),{recursive:true});
  let wire=0,raw=0;
  const emit=(key:string,data:unknown)=>{
    const body=JSON.stringify(data),sha256=hash(body),bytes=Buffer.byteLength(body);
    chunks[key]={sha256,bytes};
    writeFileSync(join(out,'objects',sha256+'.json'),body,{encoding:'utf8'});
    raw+=bytes;wire+=gzipSync(body).length;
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
  const digest=hash(body);
  // The starter, opening through Pauri 3 and Angs 1–13 work offline. The rest
  // of the mobile app reaches only a single current profile's recent batches.
  const seed:Seed={manifest,digest,pages:{},first:{}};
  for(let i=1;i<=13;i++)seed.pages[i]=pageText(i);
  for(const o of objectives.filter(o=>o.id===starter||['japji.mool','japji.time','japji.1.walk','japji.2','japji.3.voices'].includes(o.id)))seed.first[o.id]=o.variants;
  writeFileSync(join(out,'manifest.json'),body);
  writeFileSync(join(out,'seed.json'),JSON.stringify(seed));
  const archived=JSON.stringify({...pack,schema:2,version:'2.7.0',previous:'2.6.0',objectives:archive});
  if(hash(archived)!=='fa13f7ef6281f8a565a0516c20ccebde75729d45234924a10396a769c397edd4')throw Error('2.7.0 drift');
  writeFileSync(join(out,'../archive-2.7.json'),archived);
  const review=JSON.stringify({...pack,schema:2,version,previous,objectives,teaching});
  writeFileSync(join(out,'../course-v2.json'),review);
  const notes={version,digest,...editorial(archive,objectives)};
  writeFileSync(join(out,'../editorial.json'),JSON.stringify(notes,null,2));
  console.log({version,digest,reviewDigest:hash(review),lessons:catalog.length,profiles:objectives.reduce((a,o)=>a+o.variants.length,0),
    segments:Object.keys(chunks).length,raw,wire,manifestBytes:Buffer.byteLength(body),seedBytes:Buffer.byteLength(JSON.stringify(seed))});
  return seed;
}
buildCourse();
