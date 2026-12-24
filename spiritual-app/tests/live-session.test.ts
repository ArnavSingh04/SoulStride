import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {corpus} from '../sources';
import {pageText} from '../sources/pages';
import {getAng,lineById} from '../sources/reader';
import {occurrence} from '../mobile/reading';
import {FollowSession,freshMs,limitMs,type Cloud} from '../mobile/live/follow';
import {targetFor} from '../mobile/live/sggs';
import type {Pulse} from '../mobile/live/native';
import {encodeCorpus,rowsFromPages,LiveCorpus} from '../shared/live/corpus';
import {Matcher} from '../shared/live/matcher';

// One full-edition index shared by every simulated phone in this file.
const matcher=new Matcher(new LiveCorpus(encodeCorpus(rowsFromPages(pageText))));
const live=matcher.corpus;
const japji=corpus.prayers.find(p=>p.id==='japji-sahib')!;
const line=(n:number)=>lineById(japji.lineIds[n])!.original;
const at=(n:number)=>targetFor(live,n)!;
const angLine=(ang:number,i:number)=>getAng(ang)[i];
const atAng=(ang:number,i:number)=>targetFor(live,live.indexOf(angLine(ang,i).id))!;
const origin=1111000;
function phone(options:{cloud?:boolean}={}){
  let now=origin,session=10;
  const cancelled:number[]=[],uploads:Cloud[]=[];
  const controller=new FollowSession({
    elapsed:()=>now,listen:()=>++session,download:()=>++session,cancel:id=>cancelled.push(id),
    ...(options.cloud?{listenCloud:(endpoint:string,grant:string,id:string)=>{uploads.push({endpoint,grant,session:id});return ++session}}:{})
  },()=>matcher);
  controller.access(true,true);
  const view=()=>controller.view();
  const pulse=(status:Pulse['status'],extra:Partial<Pulse>={})=>controller.pulse(
    {session,status,value:0,millis:0,capturedAt:now,cue:'',...extra});
  const start=(cloud?:Cloud)=>{
    const ticket=controller.ask();
    assert.ok(ticket!==undefined);
    assert.equal(controller.permit(ticket,true,true,cloud),true);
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
  // Start without a selected text: the first window only spawns hypotheses,
  // the second consistent window locks the place anywhere in the edition.
  const find=(index=4)=>{
    assert.equal(cue(4000,line(index))?.accepted,undefined);
    assert.equal(cue(5000,line(index))?.accepted,index);
    assert.deepEqual(view().current,at(index));
    assert.equal(view().display,'match');
  };
  return {controller,view,pulse,start,time,cue,find,cancelled,uploads};
}

test('baseline: Preview 115 discarded the displayed line on the third abstention while the mic kept listening',()=>{
  const {start,cue,view}=phone();
  const session=start();
  let last:number|undefined;
  const previous:boolean[]=[],retained:boolean[]=[];
  for(let t=4;t<=9;t++){
    const value=t*1000;
    const accepted=cue(value,t<=5?line(4):'')?.accepted;
    // Archived Live.tsx at 83e4533, no pin: its only target came from this
    // suggestion and was discarded 2,000 ms later.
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
  test('keep the passage through '+seconds+'s '+(silent?'without callbacks':'of weak windows')+' and advance only on evidence',()=>{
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
    // The established place continues with the next line in one window.
    assert.equal(cue(t+1000,line(5))?.accepted,5);
    assert.deepEqual(view().current,at(5));
    controller.pin(view().current!);
    assert.equal(view().display,'pinned');
    assert.equal(cue(t+2000,line(6))?.accepted,6);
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
  time(5000+freshMs.device-1);
  assert.equal(view().display,'match');
  assert.equal(controller.nextTick(),1);
  time(5000+freshMs.device);
  assert.equal(view().display,'held');
  controller.browse();
  assert.equal(view().display,'browsing');
  cue(8000,line(5));
  assert.deepEqual(view().current,at(4));
  time(12000);
  controller.release();
  assert.deepEqual(view().current,at(4));
  assert.equal(view().display,'held');
  assert.equal(cue(13000,line(6))?.accepted,6);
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
  ])assert.equal(pulse('cue',{value:6000,cue:line(5),...event}),undefined);
  pulse('listening',{capturedAt:origin+1000});
  pulse('downloading');
  assert.deepEqual(view(),before);
  // A decode older than two seconds is an abstention, not a vote.
  assert.equal(cue(9000,line(5),{value:6000,capturedAt:origin+6000})?.accepted,undefined);
  assert.deepEqual(view().current,at(4));
  assert.equal(cue(10000,line(5))?.accepted,5);
});

test('a refrain shared by four places never chooses a distant copy; continuity resolves the copy',()=>{
  const {controller,start,cue,find,view}=phone();
  start();find();
  assert.equal(new Set([292,297,303,309].map(n=>live.keys[n])).size,1);
  for(const t of [14000,15000,16000,17000])assert.equal(cue(t,line(292))?.accepted,undefined);
  assert.deepEqual(view().current,at(4));
  controller.pin(at(297));
  controller.release();
  assert.equal(view().display,'manual');
  // From the corrected copy the refrain itself and its continuation stay put.
  cue(26000,line(297));
  assert.deepEqual(view().current,at(297));
  assert.equal(cue(27000,line(298))?.accepted,298);
  assert.equal(cue(28000,line(299))?.accepted,299);
  assert.deepEqual(view().current,at(299));
});

test('slow input keeps the last readable line and never follows a timer',()=>{
  const {start,cue,view,find}=phone();
  start();find();
  for(let t=8000;t<=360000;t+=3000){
    cue(t,'');
    assert.deepEqual(view().current,at(4));
    assert.equal(view().display,'held');
  }
  assert.equal(view().on,true);
});

test('a correction ignores in-flight results and becomes the place new evidence continues from',()=>{
  const {controller,start,pulse,view,find,cue,time}=phone();
  start();find();
  time(7000);controller.pin(at(35));
  assert.equal(pulse('cue',{value:6000,cue:line(5),capturedAt:origin+6000}),undefined);
  assert.equal(view().display,'pinned');
  controller.release();
  assert.deepEqual(view().current,at(35));
  assert.equal(view().display,'manual');
  assert.equal(cue(9000,line(36))?.accepted,36);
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
  controller.permit(controller.ask()!,true,true);
  const second=view().session;
  assert.notEqual(second,first);
  pulse('downloadFailed',{session:first});
  assert.equal(view().status,'preparing');
  time(60000);
  assert.equal(view().status,'interrupted');
  assert.deepEqual(cancelled,[first,second]);
});

test('every SGGS line can be followed; Sri Dasam Granth and Ardas lines are read by hand',()=>{
  const {controller,view,cancelled}=phone();
  for(const p of corpus.prayers){
    const target=occurrence(p.id,0,true)!;
    controller.pin(target);
    const inSggs=/^(jp|sg)\./.test(target.id);
    assert.equal(view().supported,inSggs,p.id);
    if(!inSggs)assert.equal(controller.ask(),undefined);
    controller.release();
  }
  controller.pin(atAng(1000,3));
  assert.equal(view().supported,true);
  assert.deepEqual(cancelled,[]);
});

test('start anywhere: two windows open a non-Japji shabad on its Ang, follow it across an Ang boundary and reach rahao',()=>{
  const {start,cue,view}=phone();
  start();
  assert.equal(view().current,undefined);
  const a=getAng(1000);
  assert.equal(cue(4000,a[1].original)?.accepted,undefined);
  assert.equal(view().current,undefined);
  assert.equal(cue(5000,a[1].original)?.accepted,live.indexOf(a[1].id));
  assert.deepEqual(view().current,atAng(1000,1));
  assert.equal(view().current!.seq,'ang:1000');
  assert.equal(occurrence(view().current!.seq,view().current!.index)!.id,a[1].id);
  cue(6000,a[2].original);cue(7000,a[3].original);cue(8000,a[4].original);
  assert.deepEqual(view().current,atAng(1000,4));
  assert.match(lineById(view().current!.id)!.original,/ਰਹਾਉ/);
  // Across the Ang boundary inside one pauri.
  const b=getAng(523),c=getAng(524);
  const {start:start2,cue:cue2,view:view2}=phone();
  start2();
  cue2(4000,b[b.length-2].original);cue2(5000,b[b.length-2].original);
  assert.deepEqual(view2().current,atAng(523,b.length-2));
  cue2(6000,b[b.length-1].original);
  cue2(7000,c[0].original);
  assert.deepEqual(view2().current,atAng(524,0));
  assert.equal(c[0].groupId,b[b.length-1].groupId);
});

test('a completely different shabad takes over only after repeated unambiguous evidence; simran and talk never lock',()=>{
  const {start,cue,view}=phone();
  start();
  let t=4000;
  for(const words of ['ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ','ਸਤਿਨਾਮ ਸ੍ਰੀ ਵਾਹਿਗੁਰੂ','ਸਤਿਨਾਮ ਸ੍ਰੀ ਵਾਹਿਗੁਰੂ','ਸੰਗਤ ਜੀ ਹੁਣ ਅਗਲਾ ਸ਼ਬਦ ਸਰਵਣ ਕਰੋ','','ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ','ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ']){
    cue(t+=1000,words);
    assert.equal(view().current,undefined,words);
    assert.equal(view().tentative,undefined,words);
  }
  const a=getAng(1000);
  cue(t+=1000,a[1].original);cue(t+=1000,a[1].original);cue(t+=1000,a[2].original);
  assert.deepEqual(view().current,atAng(1000,2));
  // One stray window from elsewhere does not move the place.
  const other=getAng(523);
  cue(t+=1000,other[2].original);
  assert.deepEqual(view().current,atAng(1000,2));
  // Sustained recitation of another shabad does.
  for(const i of [2,3,5,6])cue(t+=1000,other[i].original);
  assert.equal(view().current!.seq,'ang:523');
});

test('cloud route: grant passed once, reconnecting softens only the highlight, refusals and limits are terminal',()=>{
  const grant={endpoint:'https://api.example/v2/live/window',grant:'g',session:'abcdefghijklmnop'};
  // A build without the uploader never starts a cloud session.
  const plain=phone();
  plain.controller.permit(plain.controller.ask()!,true,true,grant);
  assert.equal(plain.view().status,'interrupted');
  const {start,cue,pulse,view,uploads,time,cancelled}=phone({cloud:true});
  const session=start(grant);
  assert.deepEqual(uploads,[grant]);
  assert.equal(view().route,'cloud');
  cue(9000,line(4),{capturedAt:origin+5000});
  cue(14000,line(4),{capturedAt:origin+10000});
  assert.deepEqual(view().current,at(4));
  assert.equal(view().display,'match');
  pulse('reconnecting');
  assert.equal(view().reconnecting,true);
  assert.equal(view().display,'held');
  assert.deepEqual(view().current,at(4));
  // A cloud answer arrives seconds after its window; within 12 s it still counts.
  assert.equal(cue(19000,line(5),{capturedAt:origin+15000})?.accepted,5);
  assert.equal(view().reconnecting,false);
  time(15000+freshMs.cloud-1);
  assert.equal(view().display,'match');
  time(15000+freshMs.cloud);
  assert.equal(view().display,'held');
  pulse('limit');
  assert.equal(view().status,'limit');
  assert.deepEqual(view().current,at(5));
  assert.deepEqual(cancelled,[session]);
  const second=start(grant);
  pulse('refused');
  assert.equal(view().status,'refused');
  assert.deepEqual(cancelled,[session,second]);
});

test('tester review keeps only occurrence IDs and seconds for the last session',()=>{
  const {controller,start,cue,find,time}=phone();
  start();find();
  time(7000);controller.pin(at(35));
  controller.stop();
  const r=controller.report();
  assert.deepEqual(r,{schema:1,route:'device',seconds:7,moments:[{at:5,id:'jp.005',kind:'lock'},{at:7,id:'jp.036',kind:'pin'}]});
  assert.ok(!JSON.stringify(r).match(/[\u0a00-\u0a7f]/));
  void cue;
  controller.clear();
  assert.deepEqual(controller.report().moments,[]);
});
