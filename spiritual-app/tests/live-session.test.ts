import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {corpus} from '../sources';
import {lineById} from '../sources/reader';
import {occurrence} from '../mobile/reading';
import {FollowSession,spoken,freshMs,limitMs} from '../mobile/live/follow';
import type {Pulse} from '../mobile/live/native';

const line=(n:number)=>lineById(spoken.lineIds[n])!.original;
const at=(n:number)=>occurrence(spoken.id,n,true)!;
const origin=1111000;
function phone(){
  let now=origin,session=10;
  const cancelled:number[]=[];
  const controller=new FollowSession({
    elapsed:()=>now,listen:()=>++session,download:()=>++session,cancel:id=>cancelled.push(id)
  });
  controller.access(true,true);
  const view=()=>controller.view();
  const pulse=(status:Pulse['status'],extra:Partial<Pulse>={})=>controller.pulse(
    {session,status,value:0,millis:0,capturedAt:now,cue:'',...extra});
  const start=()=>{
    const ticket=controller.ask();
    assert.ok(ticket!==undefined);
    assert.equal(controller.permit(ticket,true,true),true);
    assert.equal(view().status,'preparing');
    pulse('listening');
    assert.equal(view().on,true);
    return session;
  };
  const time=(ms:number)=>{now=origin+ms;controller.tick()};
  const cue=(ms:number,words:string,extra:Partial<Pulse>={})=>{
    time(ms);
    return pulse('cue',{value:ms,cue:words,...extra});
  };
  const find=(index=4)=>{
    assert.equal(cue(4000,line(index))?.accepted,undefined);
    assert.equal(cue(5000,line(index))?.accepted,index);
    assert.deepEqual(view().current,at(index));
    assert.equal(view().display,'match');
  };
  return {controller,view,pulse,start,time,cue,find,cancelled};
}

test('115 reproduction • a third abstention discarded the displayed line while the mic kept listening',()=>{
  const {start,cue,view}=phone();
  const session=start();
  let last:number|undefined;
  const previous:boolean[]=[],retained:boolean[]=[];
  for(let t=4;t<=9;t++){
    const value=t*1000;
    const accepted=cue(value,t<=5?line(4):'')?.accepted;
    // Archived Live.tsx at 83e4533, no pin. Its only on-screen target came
    // from this suggestion, which was discarded after 2,000 ms.
    last=accepted!==undefined?value:last!==undefined&&value-last<=2000?last:undefined;
    previous.push(last!==undefined);
    retained.push(!!view().current);
    assert.equal(view().session,session);
  }
  assert.deepEqual(previous,[false,true,true,true,false,false]);
  assert.deepEqual(retained,[false,true,true,true,true,true]);
  assert.equal(view().display,'held');
});

for(const seconds of [3,5,10,30,300])for(const silent of [false,true]){
  test('retain the source and rejoin after '+seconds+'s '+(silent?'without callbacks':'of weak windows'),()=>{
    const {controller,view,start,time,cue,find,cancelled}=phone();
    const session=start();
    find();
    const first=view().current;
    for(let n=1;n<=seconds;n++){
      const ms=5000+n*1000;
      if(silent)time(ms);
      else assert.equal(cue(ms,['','cough','ਵਾਹਿਗੁਰੂ','ਸਤਿ'][n%4])?.accepted,undefined);
      assert.equal(view().current,first);
      assert.equal(view().mode,'auto');
      if(!silent||n>=2)assert.equal(view().display,'held');
      assert.equal(view().session,session);
      assert.equal(view().seconds,5+n);
      assert.deepEqual(cancelled,[]);
    }
    const t=5000+seconds*1000;
    assert.equal(cue(t+1000,line(5))?.accepted,undefined);
    assert.equal(view().current,first);
    assert.equal(cue(t+2000,line(5))?.accepted,5);
    assert.equal(cue(t+3000,line(5))?.accepted,5);
    assert.deepEqual(view().current,at(5));
    controller.pin(view().current!);
    assert.equal(view().display,'pinned');
    cue(t+4000,line(6));
    assert.equal(cue(t+5000,line(6))?.accepted,6);
    assert.deepEqual(view().current,at(5));
    controller.release();
    assert.deepEqual(view().current,at(6));
    assert.equal(view().display,'match');
    controller.stop();
    assert.equal(view().display,'held');
    assert.deepEqual(view().current,at(6));
    assert.equal(view().session,-1);
    assert.deepEqual(cancelled,[session]);
    assert.equal(controller.nextTick(),undefined);
  });
}

test('the monotonic timer softens a missing callback and cannot invent evidence at rejoin',()=>{
  const {controller,view,start,time,cue,find}=phone();
  start();find();
  time(5000+freshMs-1);
  assert.equal(view().display,'match');
  assert.equal(controller.nextTick(),1);
  time(5000+freshMs);
  assert.equal(view().display,'held');
  controller.browse();
  assert.equal(view().display,'browsing');
  cue(8000,line(35));cue(9000,line(35));
  assert.deepEqual(view().current,at(4));
  time(12000);
  controller.release();
  assert.deepEqual(view().current,at(4));
  assert.equal(view().display,'held');
  assert.equal(cue(13000,line(6))?.accepted,undefined);
  assert.equal(cue(14000,line(6))?.accepted,6);
  assert.deepEqual(view().current,at(6));
});

test('reject duplicate, reversed, future, stale and wrong-session pulses without moving a line',()=>{
  const {start,pulse,view,find,cue}=phone();
  const session=start();
  find();
  const before=view();
  for(const event of [
    {session:session-1},{value:4000},{value:5000},{capturedAt:origin+4999},{capturedAt:origin+5001},
    {capturedAt:Infinity},{value:NaN}
  ])assert.equal(pulse('cue',{value:6000,cue:line(35),...event}),undefined);
  pulse('listening',{capturedAt:origin+1000});
  pulse('downloading');
  assert.deepEqual(view(),before);
  assert.equal(cue(9000,line(35),{value:6000,capturedAt:origin+6000})?.accepted,undefined);
  assert.equal(cue(10000,line(35),{value:7000,capturedAt:origin+7000})?.accepted,undefined);
  assert.equal(view().display,'held');
  assert.deepEqual(view().current,at(4));
  assert.equal(cue(11000,line(35))?.accepted,undefined);
  assert.equal(cue(12000,line(35))?.accepted,35);
});

test('a repeated refrain cannot jump to a distant copy after a pause or a long-expired correction',()=>{
  const {controller,start,cue,find,view}=phone();
  start();find();
  for(const t of [14000,15000,16000])assert.equal(cue(t,line(292))?.accepted,undefined);
  assert.deepEqual(view().current,at(4));
  controller.pin(at(297));
  assert.equal(view().display,'pinned');
  controller.release();
  assert.equal(view().display,'manual');
  for(const t of [26000,27000,28000])assert.equal(cue(t,line(292))?.accepted,undefined);
  assert.deepEqual(view().current,at(297));
  // The next half of the refrain is repeated as well (only the Pauri
  // number changes). Neither repeated cue may decide which copy we heard.
  for(const t of [29000,30000])assert.equal(cue(t,line(298))?.accepted,undefined);
  assert.deepEqual(view().current,at(297));
  cue(31000,line(299));cue(32000,line(299));
  assert.deepEqual(view().current,at(299));
});

test('slow input keeps the last readable line, never promotes isolated windows and never follows a timer',()=>{
  const {start,cue,view,find}=phone();
  start();find();
  for(let t=8000;t<=360000;t+=3000){
    assert.equal(cue(t,line(5))?.accepted,undefined);
    assert.deepEqual(view().current,at(4));
    assert.equal(view().display,'held');
  }
  assert.equal(view().on,true);
});

test('a corrected pin ignores in-flight results and cannot be silently replaced by older speech',()=>{
  const {controller,start,pulse,view,find,cue,time}=phone();
  start();find();
  time(7000);controller.pin(at(35));
  assert.equal(pulse('cue',{value:6000,cue:line(5),capturedAt:origin+6000}),undefined);
  assert.equal(view().display,'pinned');
  cue(8000,line(5));
  controller.release();
  assert.deepEqual(view().current,at(35));
  assert.equal(view().display,'manual');
  cue(9000,line(35));cue(10000,line(35));
  assert.equal(view().display,'match');
});

test('native read failure, background, restart and the independent one-hour limit are terminal',()=>{
  const {controller,start,pulse,view,find,time,cancelled}=phone();
  const first=start();find();
  pulse('interrupted');
  assert.equal(view().status,'interrupted');
  assert.equal(view().display,'held');
  const second=start();
  assert.notEqual(second,first);
  pulse('interrupted',{session:first});
  pulse('cue',{session:first,value:10000,cue:line(35)});
  assert.equal(view().session,second);
  assert.equal(view().display,'held');
  controller.background();
  assert.equal(view().status,'interrupted');
  assert.deepEqual(view().current,at(4));
  const third=start();
  time(5000+limitMs-1);
  assert.equal(view().on,true);
  assert.equal(controller.nextTick(),1);
  time(5000+limitMs);
  assert.equal(view().status,'ended');
  assert.equal(view().on,false);
  assert.equal(view().display,'held');
  assert.deepEqual(cancelled,[first,second,third]);
  const fourth=start();
  pulse('ended');
  assert.deepEqual(cancelled,[first,second,third,fourth]);
  assert.equal(view().status,'ended');
  controller.clear();
  assert.equal(view().display,'empty');
  assert.equal(view().current,undefined);
  controller.access(true,true);
  assert.equal(view().status,'idle');
  assert.equal(view().session,-1);
});

test('denied, late, inactive and revoked requests never capture; profile changes drop position and audio',()=>{
  const {controller,start,view,find,cancelled,pulse}=phone();
  controller.permit(controller.ask()!,false,true);
  assert.equal(view().status,'denied');
  const old=controller.ask()!;
  controller.access(false,true);
  controller.access(true,true);
  controller.permit(old,true,true);
  assert.equal(view().session,-1);
  controller.permit(controller.ask()!,true,false);
  assert.equal(view().session,-1);
  assert.deepEqual(cancelled,[]);
  const session=start();find();
  controller.access(true,false);
  assert.deepEqual(cancelled,[session]);
  assert.equal(view().display,'empty');
  assert.equal(controller.ask(),undefined);
  controller.download();
  assert.equal(view().session,-1);
  assert.equal(pulse('cue',{session,value:11000,cue:line(5)}),undefined);
  controller.pin(at(12));
  assert.equal(view().display,'pinned');
  controller.clear();
  assert.equal(view().current,undefined);
});

test('queued download and cold preparation have distinct sessions and cannot trigger a microphone start',()=>{
  const {controller,view,pulse,cancelled,time}=phone();
  controller.download();
  const first=view().session;
  pulse('downloading',{value:50});
  pulse('downloading',{value:12});
  assert.equal(view().percent,50);
  assert.equal(controller.ask(),undefined);
  pulse('listening');
  assert.equal(view().status,'downloading');
  pulse('ready');
  assert.equal(view().status,'ready');
  assert.equal(view().session,-1);
  controller.permit(controller.ask()!,true,true);
  const second=view().session;
  assert.notEqual(second,first);
  pulse('downloadFailed',{session:first});
  assert.equal(view().status,'preparing');
  time(60000);
  assert.equal(view().status,'interrupted');
  assert.deepEqual(cancelled,[first,second]);
});

test('every prayer outside spoken Japji remains a manual reader target only',()=>{
  const {controller,view,cancelled}=phone();
  assert.equal(spoken.id,'japji-sahib');
  for(const p of corpus.prayers.filter(x=>x.id!==spoken.id)){
    controller.pin(occurrence(p.id,0,true)!);
    assert.equal(view().supported,false);
    assert.equal(view().display,'pinned');
    assert.equal(controller.ask(),undefined);
    controller.download();
    assert.equal(view().session,-1);
    controller.release();
    assert.equal(view().supported,true);
  }
  assert.deepEqual(cancelled,[]);
});

test('a manual SGGS search can return to Japji only by occurrence, preserving a prior confirmed place',()=>{
  const {controller,start,find,view,cancelled}=phone();
  const id=start();find();
  controller.pin(occurrence('jaap-sahib',4,true)!);
  assert.deepEqual(cancelled,[id]);
  assert.equal(view().supported,false);
  controller.release();
  assert.equal(view().display,'held');
  assert.deepEqual(view().current,at(4));
  controller.pin({...at(5),seq:'ang:1',index:0});
  assert.deepEqual(view().current,at(5));
  assert.equal(view().supported,true);
  assert.equal(view().on,false);
});
