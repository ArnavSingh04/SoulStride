import {corpus} from '../sources';
import {compositions,getAng,getPassage,lineById,searchKey} from '../sources/reader';
import type {Line,Locale,Passage} from '../shared/v1';
import {eligible} from '../shared/v1';
import type {State} from './model';
export type Target={seq:string;index:number;id:string;occurrence?:string;live?:boolean};
export const pageSize=6;
export function sequence(key:string):Passage|undefined{
  if(key.startsWith('ang:')){
    const a=Number(key.slice(4)),lines=getAng(a);
    if(!lines.length)return;
    return {id:key,title:{en:'Ang '+a,hi:'अंग '+a,pa:'ਅੰਗ '+a},lineIds:lines.map(l=>l.id)};
  }
  if(key.startsWith('source:'))return getPassage(key.slice(7));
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
  const count=at.live?1:pageSize;
  const start=at.index+direction*count;
  if(direction>0?start<ids.length:at.index>0)
    return occurrence(at.seq,Math.max(0,start),!!at.live,at.occurrence);
  if(!at.seq.startsWith('ang:'))return;
  const seq='ang:'+(Number(at.seq.slice(4))+direction);
  const length=sequence(seq)?.lineIds.length;
  if(!length)return;
  return occurrence(seq,direction===1?0:Math.floor((length-1)/count)*count,!!at.live);
}
export function locate(id:string,live=false):Target|undefined{
  const line=lineById(id);
  if(!line||!eligible(line,corpus.editions))return;
  const key='source:'+id;
  const index=sequence(key)?.lineIds.indexOf(id)??-1;
  return index>=0?occurrence(key,index,live):undefined;
}
export function remember(s:State,target:Target):State{
  const {seq,index,id}=target;
  const k=target.occurrence?'slot:'+target.occurrence:seq;
  return {...s,lastSequence:seq,lastOccurrence:target.occurrence,lastLine:id,positions:{...s.positions,[k]:id+'|'+index}};
}
export function resume(s:State,key:string,live=false,scheduled?:string){
  const [id,raw]=(s.positions[scheduled?'slot:'+scheduled:key]??'').split('|');
  const ids=sequence(key)?.lineIds;
  if(!ids?.length)return;
  const i=raw&&ids[Number(raw)]===id?Number(raw):Math.max(ids.indexOf(id),0);
  return occurrence(key,i,live,scheduled);
}
export function ref(line:Line,l:Locale){
  const ang=({en:'Ang',hi:'अंग',pa:'ਅੰਗ'})[l];
  return [line.ang?ang+' '+line.ang:'Dasam · '+lineById(line.id)?.sourcePage,line.id].join(' · ');
}
export function initialKey(original:string){
  return original.toLowerCase().split(/\s+/).map(w=>w.match(/[a-z\u0904-\u0939\u0a05-\u0a39\u0a59-\u0a5e\u0a72-\u0a74]/)?.[0]??'').join('').replace(/w/g,'v');
}
// Let the JS thread yield between Angs during an offline phrase/initials scan.
export async function lookup(raw:string,initials:boolean,stopped:()=>boolean,limit=40){
  const q=searchKey(raw);
  const items:Line[]=[];
  if(!q)return items;
  const script=/[\u0900-\u097F]/.test(q)?'devanagari':/[a-z]/.test(q)?'roman':'original';
  const target=initials?raw.toLowerCase().replace(/\s/g,'').replace(/w/g,'v'):q;
  function consider(l:Line){
    const value=l[script];
    if(!value)return;
    const key=initials?initialKey(value):searchKey(value);
    if(key.includes(target)&&eligible(l,corpus.editions))items.push(l);
  }
  for(let a=1;a<=1430&&!stopped()&&items.length<limit;a++){
    for(const line of getAng(a))consider(line);
    if(a%12===0)await new Promise(resolve=>setTimeout(resolve,0));
  }
  if(!stopped()&&items.length<limit)for(const line of corpus.lines)if(!line.ang)consider(line);
  return items.slice(0,limit);
}
