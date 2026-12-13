import type {Corpus,Pack} from '../shared/v1';
import type {KV} from './model';
import {installPack,packLimit} from './packs';

// Only the staging release bucket can supply a pack. No client auth or user data is sent.
const release=/^https:\/\/d6w0lpuwq0qbh\.cloudfront\.net\/preview\/v1\/([0-9a-f]{64})\.json\?Expires=\d{10}&Signature=[A-Za-z0-9~_-]{300,384}&Key-Pair-Id=[A-Z0-9]{8,32}$/;
export function releaseHash(link:string){
  const hash=release.exec(link)?.[1];
  if(!hash)throw Error('Invalid family URL');
  return hash;
}
export async function downloadEdition(link:string,store:KV,hash:(v:string)=>Promise<string>,builtIn:Pack,corpus:Corpus,request=fetch){
  const url=link.trim();
  const sha256=releaseHash(url);
  const abort=new AbortController();
  const timeout=setTimeout(()=>abort.abort(),20000);
  try{
    const res=await request(url,{credentials:'omit',redirect:'error',signal:abort.signal});
    if(!res.ok||(res.url&&res.url!==url)||Number(res.headers.get('content-length'))>packLimit)throw Error('Unavailable');
    const raw=await res.text();
    if(raw.length>packLimit||await hash(raw)!==sha256)throw Error('Unexpected body');
    const {version,previous}=JSON.parse(raw);
    if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Unknown edition');
    return installPack(store,hash,builtIn,corpus,{version,previous,sha256,schema:1,url},raw);
  }finally{clearTimeout(timeout)}
}
