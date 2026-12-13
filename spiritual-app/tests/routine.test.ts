import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {empty,localDay} from '../mobile/model';
import {active,diffReminders,newSitting,suggestTime,clock,groupOf,ordered,record,reminderRouter,requests,nextSlot,updateSlot,undo} from '../mobile/routine';
const x={id:'a',prayer:'japji-sahib',weekdays:[1,2,3,4,5,6,7],hour:6,minute:45,remind:true};
const y={...x,id:'b',hour:9};
test('editing one instance keeps repeated paath, reminders and daily checks separate',()=>{
  let s={...empty,routine:[x,y]};
  const today=new Date(2026,9,4,7);
  const first=diffReminders(s.routine,'guest',[],'Sydney +10');
  a.equal(first.schedule.length,14);
  s=record(s,x.id,today);
  a.equal(record(s,x.id,today),s);
  a.equal(nextSlot(s,today)?.slot.id,y.id);
  a.equal(Object.keys(record(s,y.id,today).log).length,2);
  const next=updateSlot(s.routine,{...y,hour:10,weekdays:[1]});
  const changes=diffReminders(next,'guest',first.schedule,'Sydney +10');
  a.equal(changes.cancel.length,6);
  a.equal(changes.schedule.length,1);
  a.equal(changes.schedule[0].hour,10);
  a.ok(changes.cancel.every(k=>k.includes('.b.')));
  a.equal(diffReminders(s.routine,'guest',first.schedule,'Sydney +10').schedule.length,0);
  a.equal(diffReminders([], 'guest',first.schedule,'Sydney +10').cancel.length,14);
  a.equal(diffReminders(s.routine,'guest',first.schedule,'Sydney +11').schedule.length,14);
  const nextDay=nextSlot(record(s,y.id,today),today)!;
  a.equal(localDay(nextDay.date),'2026-10-05');
  a.equal(nextDay.slot.id,'a');
});

test('early reminders cross midnight but retain the weekday and occurrence of the paath',()=>{
  const early={...x,weekdays:[1,2,2],hour:0,minute:10,offset:15};
  const [sat,sun]=requests([early],'guest');
  a.deepEqual([sat.weekday,sat.hour,sat.minute,sat.time],[7,23,55,'00:10']);
  a.deepEqual([sun.weekday,sun.hour,sun.minute,sun.time],[1,23,55,'00:10']);
  a.equal(sat.identifier,'ss.guest.a.1');
  const first=diffReminders([early],'guest',[],'Sydney');
  a.equal(first.schedule.length,2);
  const after=diffReminders([{...early,offset:5} as typeof early],'guest',first.schedule,'Sydney');
  a.equal(after.schedule.length,2);
  a.equal(after.schedule[0].weekday,1);
  a.equal(after.schedule[0].minute,5);
  const swap=diffReminders([early],'other',first.schedule,'Sydney');
  a.equal(swap.cancel.length,2);
  a.ok(swap.schedule.every(r=>r.identifier.startsWith('ss.other.')));
});
test('undo restores only that occurrence and never overwrites a newer reading anchor',()=>{
  const now=new Date(2026,9,4,7);
  const original={...empty,routine:[x,y],positions:{'slot:a':'jp.292|291|0.73','slot:b':'jp.003|2'}};
  const first=record(original,'a',now);
  a.equal(first.positions['slot:a'],undefined);
  a.equal(first.positions['slot:b'],'jp.003|2');
  a.deepEqual(undo(first,'a',now),original);
  const again={...first,positions:{...first.positions,'slot:a':'jp.107|106'}};
  a.equal(undo(again,'a',now).positions['slot:a'],'jp.107|106');
  a.equal(undo(first,'a',new Date(2026,9,5)),first);
});
test('local weekday, ordered groups, missed times, midnight and DST respect local calendar boundaries',()=>{
  const sunday={...x,weekdays:[1]};
  const monday={...y,weekdays:[2]};
  const now=new Date(2026,9,4,23,59);
  a.ok(active(sunday,now));
  a.ok(!active(monday,now));
  a.equal(nextSlot({...empty,routine:[monday,sunday]},now)?.slot.id,sunday.id);
  const next=nextSlot(record({...empty,routine:[sunday,monday]},'a',now),now)!;
  a.equal(localDay(next.date),'2026-10-05');
  a.equal(next.slot.id,'b');
  a.deepEqual([11,12,16,17,23,0].map(groupOf),['morning','afternoon','afternoon','evening','evening','morning']);
  a.deepEqual(ordered([y,x]).map(slot=>slot.id),['a','b']);
  const fall=new Date(2026,3,5);
  a.equal(localDay(nextSlot({...empty,routine:[monday]},fall)!.date),'2026-04-06');
});

test('cold and live responses route only once and never clear a newer tap',()=>{
  const tap=(id:string,date=1,scope='guest')=>({notification:{date,request:{
    identifier:['ss',scope,id,'2'].join('.'),content:{data:{scope,occurrence:id}}
  }}});
  const first=tap('a'),next=tap('b');
  let latest:typeof first|null=first;
  const seen=new Set<string>(),opened:string[]=[];
  const receive=()=>reminderRouter(()=>latest,()=>{latest=null},(owner,id)=>opened.push(owner+'.'+id),seen);
  const cold=receive();
  cold(latest);
  a.equal(latest,null);
  cold(first);
  a.deepEqual(opened,['guest.a']);
  latest=next;
  cold(first);
  a.equal(latest,next);
  receive()(next);
  a.equal(latest,null);
  receive()({notification:{date:1,request:{identifier:'other',content:{data:null}}}});
  receive()(tap('a',2));
  receive()(tap('b',1,'another'));
  a.deepEqual(opened,['guest.a','guest.b','guest.a','another.b']);
  for(let i=3;i<50;i++)receive()(tap('a',i));
  a.equal(seen.size,12);
});
test('a failed notification clear can retry without navigating a second time',()=>{
  const latest={notification:{date:1,request:{identifier:'ss.guest.a.2',content:{data:{scope:'guest',occurrence:'a'}}}}};
  const seen=new Set<string>();
  let opened=0,cleared=0;
  reminderRouter(()=>latest,()=>{throw Error('unavailable')},()=>opened++,seen)(latest);
  reminderRouter(()=>latest,()=>cleared++,()=>opened++,seen)(latest);
  a.deepEqual([opened,cleared],[1,1]);
});

test('Add suggests a missing prayer with a free time, and keeps reminders opt-in',()=>{
  const prayers=['japji-sahib','jaap-sahib','sukhmani-sahib','rehraas-sahib'].map(id=>({id}));
  const list:ReturnType<typeof newSitting>[]=[];
  for(const entry of prayers){
    const slot=newSitting(String(list.length),prayers,list);
    a.equal(slot.prayer,entry.id);
    a.equal(slot.remind,false);
    list.push(slot);
  }
  a.deepEqual(list.map(clock),['06:30','07:00','08:00','18:30']);
  const another=newSitting('another',prayers,list);
  a.equal(another.prayer,x.prayer);
  a.equal(clock(another),'07:30');
  a.deepEqual(suggestTime('rehraas-sahib',list),{hour:19,minute:0});
  a.equal(list.length,4);
  a.deepEqual(requests([...list,another],'guest'),[]);
});
