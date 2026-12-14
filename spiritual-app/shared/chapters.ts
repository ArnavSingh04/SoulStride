import type {Locale,Localized} from './v1';
import type {Teaching} from './teaching';
import type {Entry} from './v2';

const divider=' · ',join=' / ';
// Keep the chapter field usable by earlier readers. Every named part has
// a complete searchable title. Only the shared strand is abbreviated.
export function chapterFor(id:string,parts:Localized[]):Localized{
  if(!parts.length)throw Error('No source for '+id);
  if(id==='japji.mool')return {en:'Japji Sahib · Mool Mantar',hi:'जपुजी साहिब · मूल मंतर',pa:'ਜਪੁਜੀ ਸਾਹਿਬ · ਮੂਲ ਮੰਤਰ'};
  if(id==='japji.time')return {en:'Japji Sahib · Opening salok',hi:'जपुजी साहिब · आरंभ का सलोक',pa:'ਜਪੁਜੀ ਸਾਹਿਬ · ਆਰੰਭ ਦਾ ਸਲੋਕ'};
  if(parts.length===1)return parts[0];
  const label=(lang:Locale)=>{
    const first=parts[0][lang].split(divider)[0]+divider;
    if(parts.some(p=>!p[lang].startsWith(first)||p[lang].includes(join)))throw Error('Unrelated passages in '+id);
    return first+parts.map(p=>p[lang].slice(first.length)).join(join);
  };
  return {en:label('en'),hi:label('hi'),pa:label('pa')};
}
export function chapterTitles(title:string){
  if(!title.includes(divider)||!title.includes(join))return [title];
  const [strand,body]=title.split(divider);
  return body.split(join).map(p=>strand+divider+p);
}
// The order of whole passages comes from the authenticated inventory,
// even when the lesson starts with a later excerpt.
export function partLabels(teaching:Teaching|undefined,e:Entry,lang:Locale,lines:string[]){
  const names=chapterTitles(e.chapter[lang]),labels=new Map<string,string>();
  if(!e.focus||!teaching||names.length<2)return labels;
  const all=new Set(e.focus.context),group=new Map<string,string>(),parts=new Set<string>();
  for(const row of teaching.inventory)if(all.has(row.lineIds[0])){
    parts.add(row.passageId);
    for(const id of row.lineIds)group.set(id,row.passageId);
  }
  if(names.length!==parts.size)return labels;
  const titles=new Map([...parts].map((part,i)=>[part,names[i]]));
  let last:string|undefined;
  for(const line of lines){
    const next=group.get(line);
    if(next&&last!==next)labels.set(line,titles.get(next)!);
    last=next;
  }
  return labels;
}
