import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {pack} from '../mobile/content';
import {topicFor} from '../curriculum/topics';
import {revise} from '../curriculum/revision';
import {validatePack} from '../curriculum/validate';
import {courseCorpus} from '../curriculum/v2/extended';
import {pageText} from '../sources/pages';
import {locales,stages,variantFor} from '../shared/v1';
import {type CourseManifest,type Entry,type Seed,groupSize,starter,angKey,lessonKey,viewKey,
  windowWidth,projection,validateManifest,validateBlock,validateAngs,maxManifestBytes} from '../shared/v2';

const hash=(s:string)=>createHash('sha256').update(s,'utf8').digest('hex');
export function buildCourse(version='2.7.0',previous:string|null='2.6.0',out='dist/v2'){
  const corpus=courseCorpus();
  const objectives=revise(pack.objectives);
  const issues=validatePack({...pack,objectives},corpus);
  if(issues.length)throw Error(issues.slice(0,8).join('\n'));
  const ordinals=new Map(corpus.lines.map(l=>[l.id,l.order]));
  if(!objectives.flatMap(o=>o.lineIds).every((id,i)=>ordinals.get(id)===i+1))throw Error('Non-contiguous coverage');
  const catalog:Entry[]=objectives.map(({quote,variants,...o},i)=>{
    const passage=corpus.passages.find(p=>p.id===o.passageId)!;
    const titles=Object.fromEntries(variants.map(v=>[viewKey(v),v.title])) as Entry['titles'];
    return {...o,titles,topic:topicFor(o.id),chapter:passage.title,strand:o.id.split('.')[0],batch:Math.floor(i/groupSize)};
  });
  const chunks:CourseManifest['chunks']={};
  const manifest:CourseManifest={schema:2,version,previous,sourceHash:projection,review:'verified',
    sourceIds:pack.sourceIds,rights:{bundle:'allowed',offline:'allowed'},catalog,chunks};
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
  // The first two stories and Angs 1–13 are small and always usable. The rest
  // of the mobile app reaches only a single current profile's recent batches.
  const seed:Seed={manifest,digest,pages:{},first:{}};
  for(let i=1;i<=13;i++)seed.pages[i]=pageText(i);
  for(const o of objectives.filter(o=>o.id===starter||o.id===catalog[0].id))seed.first[o.id]=o.variants;
  writeFileSync(join(out,'manifest.json'),body);
  writeFileSync(join(out,'seed.json'),JSON.stringify(seed));
  const review=JSON.stringify({...pack,schema:2,version,previous,objectives});
  writeFileSync(join(out,'../course-v2.json'),review);
  console.log({version,digest,reviewDigest:hash(review),lessons:catalog.length,profiles:objectives.reduce((a,o)=>a+o.variants.length,0),
    segments:Object.keys(chunks).length,raw,wire,manifestBytes:Buffer.byteLength(body),seedBytes:Buffer.byteLength(JSON.stringify(seed))});
  return seed;
}
buildCourse();
