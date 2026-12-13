import {localDay,type Occurrence,type State} from './model';
export const clock=(x:Occurrence)=>String(x.hour).padStart(2,'0')+':'+String(x.minute).padStart(2,'0');
export function key(id:string,date:Date){return localDay(date)+'|'+id}
export function record(s:State,id:string,date:Date){
  const k=key(id,date);
  if(s.log[k])return s;
  const slot=s.routine.find(x=>x.id===id);
  if(!slot||!slot.weekdays.includes(date.getDay()+1))return s;
  const positions={...s.positions};
  delete positions['slot:'+id];
  return {...s,positions,log:{...s.log,[k]:slot.prayer}};
}
export function updateSlot(list:Occurrence[],slot:Occurrence){
  return list.some(x=>x.id===slot.id)?list.map(x=>x.id===slot.id?slot:x):[...list,slot];
}
export function nextSlot(s:State,now:Date){
  for(let day=0;day<=7;day++){
    const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()+day,12);
    const slot=s.routine.filter(x=>x.weekdays.includes(date.getDay()+1)&&!s.log[key(x.id,date)]).sort((a,b)=>clock(a).localeCompare(clock(b)))[0];
    if(slot)return {date,slot,day};
  }
}
export function requests(list:Occurrence[],scope:string){
  return list.filter(x=>x.remind).flatMap(x=>x.weekdays.map(weekday=>({
    identifier:['ss',scope,x.id,weekday].join('.'),occurrence:x.id,prayer:x.prayer,weekday,hour:x.hour,minute:x.minute
  })));
}
export function diffReminders(list:Occurrence[],scope:string,previous:{identifier:string; stamp?:unknown}[],zone:string){
  const wanted=requests(list,scope).map(r=>({...r,stamp:JSON.stringify([r,zone])}));
  return {
    cancel:previous.filter(p=>p.identifier.startsWith('ss.')&&!wanted.some(w=>w.identifier===p.identifier)).map(p=>p.identifier),
    schedule:wanted.filter(w=>!previous.some(p=>p.identifier===w.identifier&&p.stamp===w.stamp))
  };
}
