import {angStart,windowWidth} from '../shared/v2';
import {angBlock,readerService,seed} from '../mobile/segments';
import type {SourceLine} from './index';
import {enrich} from './aids';

const windows=new Map<number,Record<string,string>>();
const waiting=new Map<number,Promise<void>>();
const results=new Map<string,SourceLine>();
export function pageText(ang:number):string{
  if(!Number.isInteger(ang)||ang<1||ang>1430)return '';
  return seed.pages[ang]??windows.get(angStart(ang))?.[ang]??'';
}
async function load(ang:number):Promise<void>{
  if(ang<1||ang>1430||seed.pages[ang])return;
  const n=angStart(ang);
  const found=windows.get(n);
  if(found){windows.delete(n);windows.set(n,found);return}
  if(!waiting.has(n)){
    waiting.set(n,angBlock(ang).then(({pages})=>{
      windows.set(n,pages);
      if(windows.size>6)windows.delete(windows.keys().next().value!);
    }).finally(()=>waiting.delete(n)));
  }
  return waiting.get(n)!;
}
export async function ensureAng(ang:number):Promise<void>{
  if(!Number.isInteger(ang)||ang<1||ang>1430)throw Error('Invalid Ang');
  await load(ang);
  // A full named prayer never needs the network. A Granth jump requests
  // the selected window first and warms only an adjoining boundary.
  if(ang-angStart(ang)<2)void load(ang-2).catch(()=>{});
  if(ang-angStart(ang)>=windowWidth-2||ang===13)void load(ang+2).catch(()=>{});
}
export function searchPreview(id:string){return results.get(id)}
export async function searchCorpus(raw:string,initials:boolean,limit:number):Promise<string[]>{
  const count=Math.max(1,Math.min(limit,40));
  const data=await readerService.search(raw.trim().slice(0,240),initials,count);
  if(!Array.isArray(data?.matches)||data.matches.length>count)throw Error('Search unavailable');
  const ids:string[]=[];
  for(const r of data.matches){
    if(!/^(?:jp\.\d{3}|sg\.\d{1,4}\.[A-Z0-9]+)$/.test(r?.id)||!Number.isInteger(r.ang)||r.ang<1||r.ang>1430||
      ![r.original,r.roman,r.deva,r.author,r.group_id,r.section_id].every(t=>typeof t==='string'&&t.length<2300)||
      !r.original||!['ss-japji-1','ss-sggs-1'].includes(r.edition))continue;
    const line:SourceLine={id:r.id,edition:r.edition,sourcePage:r.ang,order:r.seq,rawId:'',
      sectionId:r.section_id,groupId:r.group_id,composition:r.id.startsWith('jp.')?'japji':r.group_id,
      original:r.original,roman:r.roman,devanagari:r.deva,author:r.author,ang:r.ang,review:'verified'};
    results.set(r.id,enrich(line));
    if(results.size>120)results.delete(results.keys().next().value!);
    ids.push(r.id);
  }
  return ids;
}
