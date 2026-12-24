import {LiveCorpus,type LiveAsset} from '../../shared/live/corpus';
import {Matcher} from '../../shared/live/matcher';
import type {Target} from '../reading';
import {sourceSections} from '../../sources';
import {authorName,sectionTitle} from '../../sources/titles';

// The compact corpus is generated at build time (scripts/live-index.ts) and
// parsed only when someone taps Listen. It carries IDs and matching keys,
// never display text. About 1.7 MB of JSON (0.8 MB compressed in the APK)
// and about 1.7 MB of typed arrays once indexed.
let cached:Matcher|undefined;
export function sggsMatcher(load:()=>LiveAsset=()=>require('../../dist/live/sggs.json')):Matcher{
  if(!cached)cached=new Matcher(new LiveCorpus(load()));
  return cached;
}
// Free the index when Live closes. A later Listen rebuilds it in about a second.
export function releaseMatcher(){cached=undefined}

// A matched occurrence becomes a Reader target by ID. Japji opens in its own
// prayer sequence, which is always on the phone; every other line opens on
// its Ang, whose verified text the Reader fetches and caches.
export function targetFor(corpus:LiveCorpus,index:number,live=true):Target|undefined{
  const id=corpus.id(index);
  if(!id)return;
  if(id.startsWith('jp.'))return {seq:'japji-sahib',index,id,live};
  const ang=corpus.ang(index);
  return {seq:'ang:'+ang,index:index-corpus.asset.angStart[ang-1],id,live};
}
export function indexFor(corpus:LiveCorpus,target:Target){
  return corpus.indexOf(target.id);
}

// Raag, author and Ang from the Reader's verified line, never from the index.
export function sourceOf(line:{sectionId?:string;author?:string;ang?:number}|undefined,lang:'en'|'hi'|'pa'){
  if(!line)return;
  const section=line.sectionId&&sourceSections[line.sectionId];
  let raag:string|undefined;
  try{raag=section?sectionTitle(line.sectionId!,String(section[0]))[lang]:undefined}catch{raag=section?String(section[0]):undefined}
  return {raag,author:line.author?authorName(line.author,lang):undefined,ang:line.ang};
}
