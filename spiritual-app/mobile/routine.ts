import {localDay,type Occurrence,type State} from './model';

export const clock=(x:Occurrence)=>String(x.hour).padStart(2,'0')+':'+String(x.minute).padStart(2,'0');
export function key(id:string,date:Date){return localDay(date)+'|'+id}
export function active(x:Occurrence,date:Date){return x.weekdays.includes(date.getDay()+1)}
export function ordered(list:Occurrence[]){
  return list.slice().sort((a,b)=>a.hour-b.hour||a.minute-b.minute);
}
// Suggestions apply only while creating a new sitting. A time chosen by the
// reader belongs to that sitting, even if they then choose a different prayer.
export function suggestTime(prayer:string, list:Occurrence[]){
  const preferred=prayer==='kirtan-sohila'?21*60:prayer==='rehraas-sahib'?18*60+30:
    prayer==='sukhmani-sahib'?8*60:prayer==='jaap-sahib'?7*60:6*60+30;
  const occupied=new Set(list.map(x=>x.hour*60+x.minute));
  for(let delta=0;delta<1440;delta+=30){
    const at=(preferred+delta)%1440;
    if(!occupied.has(at))return {hour:Math.floor(at/60),minute:at%60};
  }
  return {hour:Math.floor(preferred/60),minute:preferred%60};
}
export function newSitting(id:string,prayers:{id:string}[],list:Occurrence[]):Occurrence{
  const prayer=(prayers.find(p=>!list.some(slot=>slot.prayer===p.id))??prayers[0]).id;
  return {id,prayer,...suggestTime(prayer,list),weekdays:[1,2,3,4,5,6,7],remind:false};
}
export function groupOf(hour:number){
  return hour<12?'morning':hour<17?'afternoon':'evening';
}
export function record(s:State,id:string,date:Date):State{
  const k=key(id,date);
  if(s.log[k])return s;
  const slot=s.routine.find(x=>x.id===id);
  if(!slot||!active(slot,date))return s;
  const positions={...s.positions};
  const reading='slot:'+id;
  const backup='undo:'+id;
  if(positions[reading])positions[backup]=localDay(date)+'|'+positions[reading];
  else delete positions[backup];
  delete positions[reading];
  return {...s,positions,log:{...s.log,[k]:slot.prayer}};
}
export function undo(s:State,id:string,date:Date):State{
  const k=key(id,date);
  if(!s.log[k]||!s.routine.some(x=>x.id===id&&x.prayer===s.log[k]))return s;
  const log={...s.log},positions={...s.positions};
  delete log[k];
  const backup='undo:'+id;
  const [day,...old]=(positions[backup]??'').split('|');
  if(day===localDay(date)&&old.length&&!positions['slot:'+id])positions['slot:'+id]=old.join('|');
  delete positions[backup];
  return {...s,positions,log};
}
export function updateSlot(list:Occurrence[],slot:Occurrence){
  return list.some(x=>x.id===slot.id)?list.map(x=>x.id===slot.id?slot:x):[...list,slot];
}
export function nextSlot(s:State,now:Date){
  // Local calendar days, not 24-hour jumps. The first uncompleted paath can
  // already be due. Noon avoids the clock transition at either end of a day.
  const list=ordered(s.routine);
  for(let day=0;day<=7;day++){
    const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()+day,12);
    const slot=list.find(x=>active(x,date)&&!s.log[key(x.id,date)]);
    if(slot)return {date,slot,day};
  }
}
export const reminderOffsets=[0,5,10,15,30];
export function minutesBefore(x:Occurrence&{offset?:number}){
  return x.offset&&reminderOffsets.includes(x.offset)?x.offset:0;
}
export function requests(list:Occurrence[],scope:string){
  return list.filter(x=>x.remind).flatMap(x=>[...new Set(x.weekdays)].map(day=>{
    const local=x.hour*60+x.minute-minutesBefore(x);
    const when=(local+1440)%1440;
    // Expo weekdays use Sunday=1. Keep the identifier tied to the actual
    // sitting, even when its advance reminder falls the night before.
    return {
      identifier:['ss',scope,x.id,day].join('.'),occurrence:x.id,prayer:x.prayer,
      weekday:local<0?(day===1?7:day-1):day,hour:Math.floor(when/60),minute:when%60,
      time:clock(x)
    };
  }));
}
export function diffReminders(list:Occurrence[],scope:string,previous:{identifier:string; stamp?:unknown}[],zone:string){
  const wanted=requests(list,scope).map(r=>({...r,stamp:JSON.stringify([r,zone])}));
  return {
    cancel:previous.filter(p=>p.identifier.startsWith('ss.')&&!wanted.some(w=>w.identifier===p.identifier)).map(p=>p.identifier),
    schedule:wanted.filter(w=>!previous.some(p=>p.identifier===w.identifier&&p.stamp===w.stamp))
  };
}

// Android can expose the same tap both through the startup response and the
// active listener. Remember only a bounded set of opaque delivery identifiers
// for this process, and never clear a newer tap or another notification type.
type Tap={
  notification:{
    date:number;
    request:{identifier:string;content:{data?:{[key:string]:unknown}|null}}
  };
};
export function reminderRouter(
  read:()=>Tap|null,clear:()=>void,onOpen:(scope:string,id:string)=>void,seen=new Set<string>()
){
  const parse=(r:Tap|null)=>{
    const request=r?.notification?.request,data=request?.content?.data;
    if(!r||!request||typeof data?.scope!=='string'||typeof data?.occurrence!=='string')return;
    const {scope,occurrence}=data;
    if(!scope||!occurrence||typeof request.identifier!=='string')return;
    const tag=JSON.stringify([request.identifier,r.notification.date,scope,occurrence]);
    return {tag,scope,occurrence};
  };
  return (r:Tap|null)=>{
    const tap=parse(r);
    if(!tap)return;
    const {tag,scope,occurrence}=tap;
    if(!seen.has(tag)){
      seen.add(tag);
      if(seen.size>12)seen.delete(seen.values().next().value!);
      onOpen(scope,occurrence);
    }
    try{if(parse(read())?.tag===tag)clear()}catch{
      // A remount can retry a failed native clear without opening twice.
    }
  };
}
