import {validatePack} from '../curriculum/validate';
import type {Corpus,Manifest,Pack} from '../shared/v1';
import type {KV} from './model';
import {active} from './packStorage';
type Digest=(body:string)=>Promise<string>;
export const packLimit=4*1024*1024;
const previousHashes=new Map([
  ['1.0.0','15484a61764ae47d6b4c95f6a08cd9d9db8f895f23a693b58a5ddebd8c24832d'],
  ['1.1.0','daa2b89861c212e8644b4dd7ad2e7438a392eb72f95e6c4eb7626ded9e83792a'],
  ['1.2.0','384045add588686a8e5de9822c05add79b29bad7ca2ae5243f2c34ed693275bf'],
  ['1.3.0','f57dfdacd2bdbd6dad96fe11d21bf953f90e9171506fa2835baf54a5dc58a86e'],
  ['1.4.0','df0b518c5b9e0ccabf2fb7dc659e426208847e64754fccba112f2c7a4bd3fa69'],
  ['1.5.0','1308dec14387f7af1f3c08e2883ee5e68c01dface263cae379e638f0b17f8bbe'],
  ['1.6.0','f2411088afdfb4b9edc8b0c56b8cea1d50f7def56ff4f730a7ca83c67d3c8c81'],
  ['1.7.0','8528a0dea88d733993a380c14bf236ba0cbe2b77e7bc4fec001c832c2e6082e8'],
]);
type Pointer={current:string;previous?:string;installedOn?:string};
async function pointer(store:KV):Promise<Pointer|undefined>{
  const raw=await store.getItem(active);
  if(!raw)return;
  try{return JSON.parse(raw)}catch{return}
}
// Never take a price, rights decision, source text or executable code from a manifest.
export function compatible(candidate:Pack,builtIn:Pack,corpus:Corpus){
  if(validatePack(candidate,corpus).length)return false;
  const rollingBack=previousHashes.has(candidate.version)&&builtIn.previous===candidate.version;
  const required=rollingBack?builtIn.objectives.filter(o=>candidate.objectives.some(x=>x.id===o.id)):builtIn.objectives;
  return required.every(o=>candidate.objectives.some(next=>
    next.id===o.id&&next.passageId===o.passageId&&next.lineIds.join('|')===o.lineIds.join('|')));
}
export async function readPack(store:KV,hash:Digest,builtIn:Pack,corpus:Corpus):Promise<Pack>{
  const ptr=await pointer(store);
  for(const digest of [ptr?.current,ptr?.previous]){
    if(!digest||!/^[a-f0-9]{64}$/.test(digest))continue;
    try{
      const raw=await store.getItem(active+':'+digest);
      if(!raw||await hash(raw)!==digest)continue;
      const pack=JSON.parse(raw);
      // A new binary supersedes an older downloaded cache. Only an explicit
      // rollback made on this binary should select its predecessor.
      if(pack.version===builtIn.previous&&ptr?.installedOn!==builtIn.version)continue;
      if(previousHashes.has(pack.version)&&digest!==previousHashes.get(pack.version))continue;
      if(compatible(pack,builtIn,corpus))return pack;
    }catch{continue}
  }
  return builtIn;
}
export async function installPack(store:KV&{forget?:(key:string)=>Promise<void>},hash:Digest,builtIn:Pack,corpus:Corpus,manifest:Manifest,raw:string){
  if(raw.length>packLimit)throw Error('oversize');
  if(manifest.schema!==1 || !/^[a-f0-9]{64}$/.test(manifest.sha256)||await hash(raw)!==manifest.sha256)throw Error('integrity');
  const pack:Pack=JSON.parse(raw);
  const current=await readPack(store,hash,builtIn,corpus);
  const manifestKey=active+':version:'+manifest.version;
  const bound=await store.getItem(manifestKey);
  if(previousHashes.has(manifest.version)&&manifest.sha256!==previousHashes.get(manifest.version))throw Error('unknown rollback');
  if((bound&&bound!==manifest.sha256) || (manifest.version===builtIn.version&&
      await hash(JSON.stringify(builtIn))!==manifest.sha256))throw Error('immutable version');
  if(pack.version!==manifest.version||manifest.previous!==pack.previous||!compatible(pack,builtIn,corpus))throw Error('compatibility');
  if(pack.version===current.version){
    if(await hash(JSON.stringify(current))!==await hash(JSON.stringify(pack)))throw Error('immutable version');
    return current;
  }
  // Every release is a full snapshot. A returning phone may miss several releases.
  const tuple=(v:string)=>/^\d{1,6}\.\d{1,6}\.\d{1,6}$/.test(v)?v.split('.').map(Number):undefined;
  const a=tuple(current.version),b=tuple(pack.version),p=pack.previous&&tuple(pack.previous);
  const number=(v:number[])=>v[1]*1000000+v[2];
  const forward=a&&b&&p&&a[0]===b[0]&&p[0]===a[0]&&number(b)>number(p)&&number(p)>number(a)&&compatible(pack,current,corpus);
  if(pack.previous!==current.version&&current.previous!==pack.version&&!forward)throw Error('lineage');
  const old=await pointer(store);
  // If opening the current file already fell back to its predecessor, keep
  // that known-good body. A repair must never point both slots at one digest.
  const lastGood=await store.getItem(active+':version:'+current.version);
  const prior=lastGood&&(lastGood===old?.current||lastGood===old?.previous)?lastGood:
    old?.current===manifest.sha256?old?.previous:old?.current;
  const previous=prior===manifest.sha256?undefined:prior;
  const key=active+':'+manifest.sha256;
  await store.setItem(manifestKey,manifest.sha256);
  await store.setItem(key,raw);
  if(await store.getItem(key)!==raw)throw Error('write');
  await store.setItem(active,JSON.stringify({current:manifest.sha256,previous,installedOn:builtIn.version}));
  for(const id of new Set([old?.current,old?.previous])){
    if(id&&id!==manifest.sha256&&id!==previous)await store.forget?.(active+':'+id).catch(()=>{});
  }
  return pack;
}
