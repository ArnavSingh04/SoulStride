import {validatePack} from '../curriculum/validate';
import type {Corpus,Manifest,Pack} from '../shared/v1';
import type {KV} from './model';
type Digest=(body:string)=>Promise<string>;
const active='@soulstride:lessons:v1';
const pilotSHA='15484a61764ae47d6b4c95f6a08cd9d9db8f895f23a693b58a5ddebd8c24832d';
type Pointer={current:string;previous?:string};
async function pointer(store:KV):Promise<Pointer|undefined>{
  const raw=await store.getItem(active);
  if(!raw)return;
  try{return JSON.parse(raw)}catch{return}
}
// Never take a price, rights decision, source text or executable code from a manifest.
export function compatible(candidate:Pack,builtIn:Pack,corpus:Corpus){
  if(validatePack(candidate,corpus).length)return false;
  const rollingBack=candidate.version==='1.0.0'&&builtIn.previous===candidate.version;
  const required=rollingBack?builtIn.objectives.filter(o=>['japji.mool','japji.time','japji.28'].includes(o.id)):builtIn.objectives;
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
      if(pack.version==='1.0.0'&&digest!==pilotSHA)continue;
      if(compatible(pack,builtIn,corpus))return pack;
    }catch{continue}
  }
  return builtIn;
}
export async function installPack(store:KV,hash:Digest,builtIn:Pack,corpus:Corpus,manifest:Manifest,raw:string){
  if(manifest.schema!==1 || !/^[a-f0-9]{64}$/.test(manifest.sha256)||await hash(raw)!==manifest.sha256)throw Error('integrity');
  const pack:Pack=JSON.parse(raw);
  const current=await readPack(store,hash,builtIn,corpus);
  const manifestKey=active+':version:'+manifest.version;
  const bound=await store.getItem(manifestKey);
  if(manifest.version==='1.0.0'&&manifest.sha256!==pilotSHA)throw Error('unknown pilot');
  if((bound&&bound!==manifest.sha256) || (manifest.version===builtIn.version&&
      await hash(JSON.stringify(builtIn))!==manifest.sha256))throw Error('immutable version');
  if(pack.version!==manifest.version||manifest.previous!==pack.previous||!compatible(pack,builtIn,corpus))throw Error('compatibility');
  if(pack.version===current.version){
    if(await hash(JSON.stringify(current))!==await hash(JSON.stringify(pack)))throw Error('immutable version');
    return current;
  }
  if(pack.previous!==current.version&&current.previous!==pack.version)throw Error('lineage');
  const old=await pointer(store);
  const key=active+':'+manifest.sha256;
  await store.setItem(manifestKey,manifest.sha256);
  await store.setItem(key,raw);
  if(await store.getItem(key)!==raw)throw Error('write');
  await store.setItem(active,JSON.stringify({current:manifest.sha256,previous:old?.current}));
  return pack;
}
