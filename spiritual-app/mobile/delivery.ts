import {digestPattern,maxManifestBytes,maxSegmentBytes,teachingMajor,validateManifest,type CourseManifest,type Descriptor,type Seed} from '../shared/v2';
import {baseAddress} from './endpoint';

type Digest=(s:string)=>Promise<string>;
type Cache={read:(key:string)=>Promise<string|null>;store:(key:string,body:string)=>Promise<void>;forget:(key:string)=>Promise<void>};
export function utf8Length(s:string){
  let bytes=0;
  for(const v of s){
    const n=v.codePointAt(0)!;
    bytes+=n<128?1:n<2048?2:n<65536?3:4;
  }
  return bytes;
}
function valid(d:Descriptor,max:number){
  if(!d||!digestPattern.test(d.sha256)||!Number.isSafeInteger(d.bytes)||d.bytes<1||d.bytes>max)
    throw Error('Unsupported segment');
}
export function channel(base:string,transport:typeof fetch) {
  const origin=baseAddress(base);
  let access:{token:string;until:number}|undefined;
  let refreshing:Promise<void>|undefined;
  async function fetchJSON(path:string,limit:number,body?:object,token?:string,extra?:Record<string,string>){
    if(!origin)throw Error('No server');
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),13000);
    try{
      const url=origin+'/v2/'+path;
      // The React Native fetch polyfill rewrites the GET URL when the
      // cache option is set. Send the HTTP directive without weakening the
      // exact endpoint and redirect checks.
      const result=await transport(url,{method:body?'POST':'GET',credentials:'omit',
        headers:{Accept:'application/json','Cache-Control':'no-store',...(body?{'Content-Type':'application/json'}:{}),
          ...(token?{Authorization:'Bearer '+token}:{}),...extra},
        redirect:'error',signal:controller.signal,body:body?JSON.stringify(body):undefined});
      if(result.redirected||result.url&&result.url!==url)throw Error('Unexpected content host');
      if(token&&result.status===401)return null;
      if(!result.ok||!result.headers.get('content-type')?.toLowerCase().includes('application/json')||
        Number(result.headers.get('content-length'))>limit)throw Error('Content unavailable');
      const raw=await result.text();
      if(raw.length>limit||utf8Length(raw)>limit)throw Error('Unexpected response');
      return raw;
    }finally{clearTimeout(timer)}
  }
  async function renew(){
    const grant=JSON.parse((await fetchJSON('access',512,{}))!);
    if(!/^[A-Za-z0-9_-]{43}$/.test(grant?.token)||!Number.isInteger(grant.ttl)||grant.ttl<20||grant.ttl>3600)
      throw Error('Reader access unavailable');
    access={token:grant.token,until:Date.now()+1000*(grant.ttl-15)};
  }
  async function request(path:string,limit:number,body?:object,extra?:Record<string,string>){
    for(let retry=0;retry<2;retry++){
      if(!access||access.until<Date.now())await (refreshing??=renew().finally(()=>{refreshing=undefined}));
      const token=access!.token;
      const raw=await fetchJSON(path,limit,body,token,extra);
      if(raw!==null)return raw;
      if(access?.token===token)access=undefined;
    }
    throw Error('Expired reader access');
  }
  return {
    async current():Promise<Descriptor>{
      // Ask for the newest teaching major this build validates. A server
      // without that channel answers with the 2.x edition, as for Preview 120.
      const d=JSON.parse(await request('teaching',500,undefined,{'X-Teaching-Major':String(teachingMajor)}));
      valid(d,maxManifestBytes);
      return d;
    },
    async object(d:Descriptor){
      valid(d,maxManifestBytes);
      return request('objects/'+d.sha256,d.bytes);
    },
    async search(raw:string,initials:boolean,limit:number){
      return JSON.parse(await request('search',192*1024,{raw,initials,limit}));
    }
  };
}

// Shared requests are keyed by content digest. Only verified UTF-8 bytes enter
// the cache. Partial files are discarded, and a missing cache never loses work.
export function delivery(cache:Cache,hash:Digest,download:(d:Descriptor)=>Promise<string>){
  const active=new Map<string,Promise<string>>();
  const checked=async(raw:string,d:Descriptor)=>raw.length<=d.bytes&&utf8Length(raw)===d.bytes&&await hash(raw)===d.sha256;
  async function read(d:Descriptor){
    const raw=await cache.read(d.sha256).catch(()=>null);
    if(raw!==null){
      if(await checked(raw,d))return raw;
      await cache.forget(d.sha256).catch(()=>undefined);
    }
    const fresh=await download(d);
    if(!await checked(fresh,d))throw Error('Damaged segment');
    await cache.store(d.sha256,fresh).catch(()=>undefined);
    return fresh;
  }
  return async(d:Descriptor,manifest=false)=>{
    valid(d,manifest?maxManifestBytes:maxSegmentBytes);
    const key=d.sha256+'.'+d.bytes;
    if(!active.has(key))active.set(key,read(d).finally(()=>active.delete(key)));
    return JSON.parse(await active.get(key)!);
  };
}
export function acceptManifest(incoming:CourseManifest,digest:string,seed:Seed,active=seed.manifest){
  const m=validateManifest(incoming,active);
  if(m.version===seed.manifest.version&&digest!==seed.digest)throw Error('Reused edition');
  // The APK pins the hashes of every primary page, even on a rollback.
  if(m!==active)validateManifest(m,seed.manifest);
  return m;
}
export type CacheItem={key:string;bytes:number;used:number};
export function toEvict(items:CacheItem[],protectedKeys:Set<string>,budget=12*1024*1024){
  const recent=[...items].sort((a,b)=>b.used-a.used);
  const drop:string[]=[];
  for(const item of recent)if(protectedKeys.has(item.key))budget-=item.bytes;
  for(const item of recent)if(!protectedKeys.has(item.key)){
    if(item.bytes>budget)drop.push(item.key);
    else budget-=item.bytes;
  }
  return drop;
}
