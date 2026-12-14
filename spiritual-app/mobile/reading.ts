import {corpus,sourceSections} from '../sources';
import {compositions,getAng,getPassage,lineById,searchKey} from '../sources/reader';
import {eligible,type Line,type Locale,type Passage} from '../shared/v1';
import type {State} from './model';

// A Target is an occurrence, never a page number or a verse's text. Offset is a
// measured fraction of the item, so a reflow can keep a point in a long line.
export type Target={seq:string;index:number;id:string;occurrence?:string;live?:boolean;offset?:number};
const text=(l:Locale,en:string,hi:string,pa:string)=>({en,hi,pa})[l];
export const angLabel=(a:number,l:Locale)=>text(l,'Ang','अंग','ਅੰਗ')+' '+a;
export const granthLabel=(l:Locale)=>text(l,'Sri Guru Granth Sahib Ji','श्री गुरु ग्रंथ साहिब जी','ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ');
export const lineLabel=(i:number,l:Locale)=>text(l,'Line','पंक्ति','ਪੰਕਤੀ')+' '+(i+1);
export const pauriLabel=(n:number,l:Locale)=>text(l,'Pauri','पौड़ी','ਪਉੜੀ')+' '+n;
export function angOf(id:string){
  const parsed=/^sg\.(\d{1,4})\.[A-Z0-9]+$/.exec(id);
  const n=parsed?Number(parsed[1]):0;
  return n>0&&n<=1430?n:undefined;
}
export function pageOf(seq:string){
  const n=/^ang:\d+$/.test(seq)?Number(seq.slice(4)):0;
  return Number.isInteger(n)&&n>=1&&n<=1430?n:undefined;
}
export function sequence(key:string):Passage|undefined{
  const a=pageOf(key);
  if(a){
    const lines=getAng(a);
    if(!lines.length)return;
    return {id:key,title:{en:angLabel(a,'en'),hi:angLabel(a,'hi'),pa:angLabel(a,'pa')},lineIds:lines.map(l=>l.id)};
  }
  if(key.startsWith('source:')){
    const source=key.slice(7),ang=angOf(source);
    if(ang&&!getAng(ang).length)return;
    return getPassage(source);
  }
  return corpus.passages.find(p=>p.id===key)??compositions.find(p=>p.id===key);
}
export function occurrence(seq:string,index:number,live=false,scheduled?:string):Target|undefined{
  const id=sequence(seq)?.lineIds[index],line=id&&lineById(id);
  if(!id||!line||!eligible(line,corpus.editions))return;
  return {seq,index,id,live,occurrence:scheduled};
}
export function adjacent(at:Target,direction:-1|1){
  const ids=sequence(at.seq)?.lineIds;
  if(!ids)return;
  const start=at.index+direction;
  if(start>=0&&start<ids.length)return occurrence(at.seq,start,!!at.live,at.occurrence);
  const a=pageOf(at.seq);
  if(!a)return;
  const seq='ang:'+(a+direction);
  const length=sequence(seq)?.lineIds.length;
  if(!length)return;
  return occurrence(seq,direction===1?0:length-1,!!at.live);
}
function deferred(id:string,live=false):Target|undefined{
  // Resolved against the downloaded page before showing any text.
  if(angOf(id))return {seq:'source:'+id,index:0,id,live};
}
export function locate(id:string,live=false):Target|undefined{
  const ang=angOf(id);
  if(ang&&!getAng(ang).length)return deferred(id,live);
  const line=lineById(id);
  if(!line)return;
  if(!eligible(line,corpus.editions))return;
  const key='source:'+id;
  const index=sequence(key)?.lineIds.indexOf(id)??-1;
  return index>=0?occurrence(key,index,live):undefined;
}
// Keep old source IDs in saved state. Opening an old short selection now leads
// to the full prayer or to continuous SGGS, at that exact cited occurrence.
export function fullTarget(at:Target):Target|undefined{
  if(corpus.prayers.some(p=>p.id===at.seq)){
    const ids=sequence(at.seq)!.lineIds;
    const index=ids[at.index]===at.id?at.index:ids.indexOf(at.id);
    return index>=0?{...at,index}:undefined;
  }
  const line=lineById(at.id);
  if(!line||!eligible(line,corpus.editions))return;
  if(line.ang && (pageOf(at.seq)||!at.id.startsWith('jp.'))){
    const index=getAng(line.ang).findIndex(l=>l.id===at.id);
    return index<0?undefined:{...at,seq:'ang:'+line.ang,index};
  }
  const prayer=corpus.prayers.find(p=>p.lineIds.includes(at.id));
  if(prayer)return {...at,seq:prayer.id,index:prayer.lineIds.indexOf(at.id)};
}
function offsetOf(raw?:string){
  const n=Number(raw);
  return Number.isFinite(n)&&n>0&&n<1?{offset:n}:{};
}
function encode(target:Target){
  return target.id+'|'+target.index+(target.offset?'|'+target.offset:'');
}
export function remember(s:State,target:Target):State{
  const {seq,id}=target;
  const k=target.occurrence?'slot:'+target.occurrence:seq;
  const positions={...s.positions,[k]:encode(target)};
  if(pageOf(seq))positions.sggs=encode(target)+'|'+seq;
  return {...s,lastSequence:seq,lastOccurrence:target.occurrence,lastLine:id,positions};
}
export function resume(s:State,key:string,live=false,scheduled?:string):Target|undefined{
  const [id,raw,offset]=(s.positions[scheduled?'slot:'+scheduled:key]??'').split('|');
  const ids=sequence(key)?.lineIds;
  if(!ids?.length){
    if(!angOf(id))return;
    return {seq:key,id,index:Math.max(0,Number(raw)||0),live,occurrence:scheduled,...offsetOf(offset)};
  }
  const i=raw&&ids[Number(raw)]===id?Number(raw):Math.max(ids.indexOf(id),0);
  const item=occurrence(key,i,live,scheduled);
  return item&&id===item.id?{...item,...offsetOf(offset)}:item;
}
export function lastTarget(s:State):Target|undefined{
  const slot=s.lastOccurrence;
  if(slot&&(!s.positions['slot:'+slot]||!s.routine.some(x=>x.id===slot&&x.prayer===s.lastSequence)))return;
  if(s.lastSequence){
    if(s.lastSequence.startsWith('section.')&&s.lastLine)return locate(s.lastLine);
    const found=resume(s,s.lastSequence,false,slot);
    if(found&&(!s.lastLine||found.id===s.lastLine))return found;
  }
  if(s.lastLine)return locate(s.lastLine);
}
export function lastAng(s:State):Target|undefined{
  const key=s.positions.sggs?.split('|').at(-1);
  if(key&&pageOf(key))return resume(s,key);
  if(s.lastSequence&&pageOf(s.lastSequence))return lastTarget(s);
}
const bookmarkKey=(id:string)=>'bookmark:'+id;
export function bookmark(s:State,target:Target):State{
  const key=bookmarkKey(target.id);
  const positions={...s.positions};
  if(s.bookmarks.includes(target.id)){
    delete positions[key];
    return {...s,bookmarks:s.bookmarks.filter(b=>b!==target.id),positions};
  }
  positions[key]=[target.seq,target.index,...(target.offset?[target.offset]:[])].join('|');
  return {...s,bookmarks:[target.id,...s.bookmarks],positions};
}
export function markedTarget(s:State,id:string):Target|undefined{
  const [seq,index,offset]=(s.positions[bookmarkKey(id)]??'').split('|');
  if(seq&&/^\d+$/.test(index)){
    const saved=occurrence(seq,Number(index));
    if(saved?.id===id)return {...saved,...offsetOf(offset)};
    if(pageOf(seq)===angOf(id)&&angOf(id))return {seq,index:Number(index),id,...offsetOf(offset)};
  }
  return locate(id);
}
export function ref(line:Line,l:Locale){
  if(line.ang)return angLabel(line.ang,l);
  if(line.edition==='ss-nthb-1')return text(l,'Panthic Ardas','पंथक अरदास','ਪੰਥਕ ਅਰਦਾਸ');
  const page=lineById(line.id)?.sourcePage;
  return text(l,'Dasam Granth','दसम ग्रंथ','ਦਸਮ ਗ੍ਰੰਥ')+(page?' · '+page:'');
}
// The prayer row uses the familiar name. The exact Shabad OS edition and
// warning about differences in family practice stay in the source sheet.
export function prayerTitle(item:Pick<Passage,'id'|'title'>,l:Locale){
  return item.id==='rehraas-sahib'?text(l,'Rehras Sahib','रहरास साहिब','ਰਹਰਾਸਿ ਸਾਹਿਬ'):item.title[l];
}
export function titleFor(at:Target,l:Locale){
  const prayer=corpus.prayers.find(p=>p.id===at.seq);
  if(prayer)return prayerTitle(prayer,l);
  if(pageOf(at.seq))return granthLabel(l);
  if(at.id.startsWith('jp.'))return corpus.prayers[0].title[l];
  if(at.id.startsWith('dg.')||at.id.startsWith('ar.')){
    const owner=corpus.prayers.find(p=>p.lineIds.includes(at.id));
    return owner?prayerTitle(owner,l):text(l,'Dasam Granth','दसम ग्रंथ','ਦਸਮ ਗ੍ਰੰਥ');
  }
  return granthLabel(l);
}
const japji=corpus.passages.filter(p=>p.id.startsWith('japji.'));
export function japjiStart(n:number){
  if(!Number.isInteger(n)||n<0||n>=japji.length)return;
  return corpus.prayers[0].lineIds.indexOf(japji[n].lineIds[0]);
}
export function japjiPart(id:string,l:Locale){
  const i=japji.findIndex(p=>p.lineIds.includes(id));
  return i===0?text(l,'Opening','आरंभ','ਆਰੰਭ'):i===39?text(l,'Closing salok','अंतिम सलोक','ਅੰਤਲਾ ਸਲੋਕ'):i>0?pauriLabel(i,l):undefined;
}
const sections=new Map<string,number[]>();
export function divisionStarts(seq:string){
  const found=sections.get(seq);
  if(found)return found;
  const prayer=corpus.prayers.find(p=>p.id===seq);
  const indexes=[0];
  if(prayer)prayer.lineIds.forEach((id,i)=>{
    const line=lineById(id);
    if(!line||!i)return;
    if(['jaap-sahib','anand-sahib','chaupai-sahib','tav-prasad-savaiye'].includes(seq)&&
       /॥[੦-੯]+॥$/.test(line.original)&&i+1<prayer.lineIds.length)indexes.push(i+1);
    if(seq==='sukhmani-sahib'&&i>1&&line.original==='ਸਲੋਕੁ ॥')indexes.push(i);
    if(['rehraas-sahib','kirtan-sohila','shabad-hazare'].includes(seq)&&
       line.groupId!==lineById(prayer.lineIds[i-1])?.groupId)indexes.push(i);
    if(seq==='ardas'&&line.edition!==lineById(prayer.lineIds[i-1])?.edition)indexes.push(i);
  });
  sections.set(seq,indexes);
  return indexes;
}
export function sectionName(seq:string,l:Locale){
  return seq==='sukhmani-sahib'?text(l,'Ashtpadi','अष्टपदी','ਅਸਟਪਦੀ'):
    seq==='anand-sahib'?text(l,'Pauri','पौड़ी','ਪਉੜੀ'):
    seq==='kirtan-sohila'||seq==='shabad-hazare'?text(l,'Shabad','शबद','ਸ਼ਬਦ'):
    seq==='jaap-sahib'||seq==='tav-prasad-savaiye'?text(l,'Stanza','छंद','ਛੰਦ'):text(l,'Part','भाग','ਭਾਗ');
}
export function positionLabel(at:Target,l:Locale){
  if(pageOf(at.seq))return angLabel(pageOf(at.seq)!,l);
  if(at.id.startsWith('jp.'))return japjiPart(at.id,l)??lineLabel(at.index,l);
  if(corpus.prayers.some(p=>p.id===at.seq)){
    const n=divisionStarts(at.seq).filter(j=>j<=at.index).length;
    return sectionName(at.seq,l)+' '+n;
  }
  const a=angOf(at.id);
  return a?angLabel(a,l):lineLabel(at.index,l);
}
export function marker(at:Target,l:Locale){
  if(pageOf(at.seq))return !at.index?positionLabel(at,l):undefined;
  if(at.seq==='japji-sahib')return japji.some(p=>p.lineIds[0]===at.id)?positionLabel(at,l):undefined;
  if(at.seq==='jaap-sahib'&&at.index!==0)return;
  if(divisionStarts(at.seq).includes(at.index))return positionLabel(at,l);
}
export function firstAng(section:string){
  const name=section.startsWith('section.')?section.slice(8):section;
  return Number(sourceSections[name]?.[1])||undefined;
}
export function initialKey(original:string){
  return original.toLowerCase().split(/\s+/).map(w=>w.match(/[a-z\u0904-\u0939\u0a05-\u0a39\u0a59-\u0a5e\u0a72-\u0a74]/)?.[0]??'').join('').replace(/w/g,'v');
}
export function matches(line:Line,raw:string,initials:boolean){
  const q=searchKey(raw);
  if(!q)return false;
  const script=/[\u0900-\u0963\u0966-\u097F]/.test(q)?'devanagari':/[a-z]/.test(q)?'roman':'original';
  const value=line[script];
  if(!value)return false;
  const target=initials?raw.toLowerCase().replace(/\s/g,'').replace(/w/g,'v'):q;
  return !!target&&(initials?initialKey(value):searchKey(value)).includes(target);
}
// Bounded local search in a named prayer, also used by manual following.
export async function lookup(raw:string,initials:boolean,stopped:()=>boolean,limit=40,prayer?:string){
  const items:Line[]=[];
  if(!searchKey(raw)||!Number.isInteger(limit)||limit<1||stopped())return items;
  function consider(l?:Line){
    if(l&&matches(l,raw,initials)&&eligible(l,corpus.editions))items.push(l);
  }
  const ids=prayer?corpus.prayers.find(p=>p.id===prayer)?.lineIds:undefined;
  if(prayer&&!ids)return items;
  if(ids){
    for(let i=0;i<ids.length&&!stopped()&&items.length<limit;i++){
      consider(lineById(ids[i]));
      if(i%128===127)await new Promise(resolve=>setTimeout(resolve,0));
    }
  }else{
    for(let a=1;a<=1430&&!stopped()&&items.length<limit;a++){
      for(const line of getAng(a)){
        consider(line);
        if(items.length>=limit)break;
      }
      if(a%12===0)await new Promise(resolve=>setTimeout(resolve,0));
    }
    if(!stopped()&&items.length<limit)for(const line of corpus.lines)if(!line.ang)consider(line);
  }
  return stopped()?[]:items.slice(0,limit);
}

// One source occurrence can belong to two named prayers. Offer both contexts
// explicitly instead of jumping to whichever prayer appears first in the list.
export async function prayerHits(raw:string,initials:boolean,stopped:()=>boolean,limit=24){
  if(!searchKey(raw)||!Number.isInteger(limit)||limit<1||stopped())return [];
  const perPrayer:Target[][]=[];
  for(const prayer of corpus.prayers){
    const lines=await lookup(raw,initials,stopped,limit,prayer.id);
    if(stopped())return [];
    perPrayer.push(lines.map(line=>occurrence(prayer.id,prayer.lineIds.indexOf(line.id))!));
  }
  // A frequent phrase in a long prayer should not hide the shorter ones.
  const result:Target[]=[];
  for(let i=0;i<limit;i++){
    let found=false;
    for(const list of perPrayer){
      if(!list[i])continue;
      result.push(list[i]);
      if(result.length===limit)return result;
      found=true;
    }
    if(!found)break;
  }
  return result;
}
