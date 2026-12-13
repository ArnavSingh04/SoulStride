import AsyncStorage from '@react-native-async-storage/async-storage';
import * as fs from 'expo-file-system/legacy';
import {digestStringAsync,CryptoDigestAlgorithm,randomUUID} from 'expo-crypto';
import {angKey,lessonKey,validateBlock,validateAngs,angStart,maxManifestBytes,digestPattern,
  type Entry,type Descriptor,type Seed,type CourseManifest} from '../shared/v2';
import type {Profile} from '../shared/v1';
import {apiBase} from './endpoint';
import {acceptManifest,channel,delivery,toEvict,type CacheItem} from './delivery';

export const seed:Seed=require('../dist/v2/seed.json');
export const readerService=channel(apiBase,(...args)=>fetch(...args));
const directory=fs.cacheDirectory+'v2/';
const pointer='@soulstride:preview:v2:current';
const lastUse=new Map<string,number>();
const protectedKeys=new Set<string>();
const file=(key:string)=>directory+key+'.json';
const hash=(s:string)=>digestStringAsync(CryptoDigestAlgorithm.SHA256,s);
const forget=(key:string)=>fs.deleteAsync(file(key),{idempotent:true});
let pending:ReturnType<typeof setTimeout>|undefined;
async function trim(){
  const files=(await fs.readDirectoryAsync(directory)).filter(name=>/^[\da-f]{64}\.json$/.test(name));
  const rows:CacheItem[]=[];
  for(const name of files){
    const key=name.slice(0,64),meta=await fs.getInfoAsync(directory+name);
    if(meta.exists)rows.push({key,bytes:meta.size,used:lastUse.get(key)??meta.modificationTime*1000});
  }
  for(const key of toEvict(rows,protectedKeys)){
    if(!protectedKeys.has(key)){await forget(key);lastUse.delete(key)}
  }
}
async function read(key:string){
  const path=file(key),meta=await fs.getInfoAsync(path);
  if(!meta.exists||meta.size>maxManifestBytes)return null;
  lastUse.set(key,Date.now());
  return fs.readAsStringAsync(path);
}
const segment=delivery({read,forget,async store(key,body){
  if(!fs.cacheDirectory)return;
  await fs.makeDirectoryAsync(directory,{intermediates:true});
  const temp=directory+randomUUID()+'.part';
  try{
    await fs.writeAsStringAsync(temp,body);
    await fs.moveAsync({from:temp,to:file(key)});
    lastUse.set(key,Date.now());
    if(pending)clearTimeout(pending);
    pending=setTimeout(()=>trim().catch(()=>{}),1800);
  }finally{await fs.deleteAsync(temp,{idempotent:true}).catch(()=>{})}
}},hash,readerService.object);

type Saved={current:Descriptor;previous?:Descriptor;seed:string};
async function saved():Promise<Saved|undefined>{
  try{
    const raw=await AsyncStorage.getItem(pointer);
    const row=raw?JSON.parse(raw):undefined;
    if(row?.seed===seed.digest)return row;
  }catch{}
}
export async function cachedCourse():Promise<CourseManifest>{
  if(!fs.cacheDirectory)return seed.manifest;
  const state=await saved();
  for(const d of [state?.current,state?.previous]){
    if(!d||!digestPattern.test(d.sha256))continue;
    if(d.sha256===seed.digest)return seed.manifest;
    try{
      const body=await read(d.sha256);
      if(body&&await hash(body)===d.sha256){
        const m=acceptManifest(JSON.parse(body),d.sha256,seed);
        protectedKeys.add(d.sha256);
        return m;
      }
    }catch{}
  }
  return seed.manifest;
}
export async function refreshCourse(active:CourseManifest,p:Profile){
  const d=await readerService.current();
  const prior=await saved();
  if(d.sha256===seed.digest&&active.version===seed.manifest.version&&!prior)return active;
  if(prior?.current?.sha256===d.sha256&&active.version!==seed.manifest.version){
    // A stale or damaged current pointer may have fallen back to its predecessor.
    if((await cachedCourse()).version===active.version&&prior.current.sha256===await hash(JSON.stringify(active)))return active;
  }
  const next=d.sha256===seed.digest?seed.manifest:acceptManifest(await segment(d,true),d.sha256,seed,active);
  if(next.version===active.version&&await hash(JSON.stringify(active))!==d.sha256)throw Error('Reused edition');
  if(next!==seed.manifest)await loadVariant(next,next.catalog[0],p);
  if(d.sha256===seed.digest&&active!==seed.manifest)acceptManifest(next,d.sha256,seed,active);
  const previous=prior?.current;
  protectedKeys.clear();
  protectedKeys.add(d.sha256);
  if(previous)protectedKeys.add(previous.sha256);
  await AsyncStorage.setItem(pointer,JSON.stringify({current:d,previous,seed:seed.digest}));
  return next;
}
export async function loadVariant(m:CourseManifest,entry:Entry,p:Profile){
  const key=lessonKey(entry,p);
  if(seed.manifest.chunks[key]?.sha256===m.chunks[key]?.sha256){
    const bundled=seed.first[entry.id]?.find(v=>v.locale===p.locale&&v.stage===p.stage);
    if(bundled)return bundled;
  }
  const entries=m.catalog.filter(e=>e.batch===entry.batch);
  const block=validateBlock(await segment(m.chunks[key]),entries,p);
  return block.lessons.find(l=>l.id===entry.id)!.variant;
}
export async function angBlock(ang:number){
  return validateAngs(await segment(seed.manifest.chunks[angKey(ang)]),angStart(ang));
}
