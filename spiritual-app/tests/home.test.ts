import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {dayCaption} from '../mobile/calendar';
import {empty,type Step} from '../mobile/model';
import {recommend,resumeNumber} from '../mobile/learning';
import {starter,type Entry} from '../shared/v2';

test('Home uses the local Punjabi day even on Android with no pa-IN date data',()=>{
  a.equal(dayCaption(new Date(2026,11,14,0,1),'pa'),'ਸੋਮਵਾਰ, 14 ਦਸੰਬਰ');
  a.equal(dayCaption(new Date(2027,0,3,23,59),'pa'),'ਐਤਵਾਰ, 3 ਜਨਵਰੀ');
});
test('Home counts the story, reading, repeat and summary for the selected unfinished lesson',()=>{
  const entry={id:starter,prerequisites:[]} as unknown as Entry;
  const start:Step={id:starter,index:0,review:false,missed:[],seed:1};
  const rows:[Partial<Step>,number][]=[
    [{},1],[{insight:true},2],[{index:1},3],[{index:5},7],
    [{index:6,revisit:true},7],[{index:6,recap:true},8]
  ];
  for(const [changes,n] of rows){
    const step={...start,...changes};
    const s={...empty,step};
    const plan=recommend(s,[entry]);
    a.equal(resumeNumber(s,plan),n);
    const parked={...empty,step:{...start,id:'other',index:11},parked:{[starter+'/study']:step}};
    a.equal(resumeNumber(parked,recommend(parked,[entry])),n);
    a.equal(resumeNumber(s,{...plan,resume:false}),undefined);
    a.equal(resumeNumber(s,{...plan,review:true}),undefined);
  }
});
