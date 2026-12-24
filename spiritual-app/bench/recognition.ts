// Score recognised-speech skeletons (private, outside Git) through the full
// SGGS matcher and tracker exactly as the phone uses them. Numbers only.
// Truth: provisional by-ear onsets for 0–180 s of the CC BY-SA Japji sample,
// composition-only truth after 180 s. See ANYWHERE.md for the frozen protocol.
import {readFileSync} from 'node:fs';
import {pageText} from '../sources/pages';
import {corpus as reader} from '../sources';
import {encodeCorpus,rowsFromPages,LiveCorpus} from '../shared/live/corpus';
import {Matcher} from '../shared/live/matcher';
import {Tracker,type TrackerOptions} from '../shared/live/tracker';

// jp.001… onsets in seconds (android_score.STARTS) and jp.037… after t=90 (challenge_score.LATER).
export const STARTS=[2.45,8.59,9.06,10.43,12.7,15.3,18.37,20.37,22.98,26.4,28.67,30.91,33.45,36.5,39.26,41.61,44.6,46.91,49.45,51.62,53.64,55.57,57.24,59.43,61.42,63.37,65.39,67.4,69.42,70.9,72.9,76.35,78.63,81.1,84.06,86.55,89.09];
export const LATER=[0,2.32,4.64,6.29,8.2,10.5,12.66,14.68,17.48,20.82,23.63,25.46,29.13,33.02,36.78,40.8,42.32,45.79,48.62,51.74,54.54,57.61,59.97,63.82,66.69,68.75,70.5,72.65,74.3,76.05,77.69,79.68,81.66,83.65,85.76,87.51];
const bisect=(a:number[],x:number)=>{let n=0;while(n<a.length&&a[n]<=x)n++;return n};
/** Japji index being recited at time t (s) in the original recording; -1 before speech, -2 = Japji, line unknown. */
export function truthAt(t:number){
  if(t<=90)return bisect(STARTS,t)-1;
  if(t<=180)return 36+bisect(LATER,t-90)-1;
  return -2;
}
export type Window={start:number;end:number;key:string;ms?:number;cpu?:number;error?:string};
export type Route={name:string;context:number;latency:(w:Window)=>number};
type Event={at:number;state:string;line:number;tentative:number;event?:string};

let shared:{live:LiveCorpus;matcher:Matcher}|undefined;
export function engine(){
  if(!shared){
    const live=new LiveCorpus(encodeCorpus(rowsFromPages(pageText)));
    shared={live,matcher:new Matcher(live)};
  }
  return shared;
}
const japjiPassage=new Map<number,number>();
reader.passages.filter(p=>p.id.startsWith('japji.')).forEach((p,n)=>p.lineIds.forEach(id=>japjiPassage.set(Number(id.slice(3))-1,n)));

/** Replay windows in arrival order through a fresh tracker. Times are seconds of the replayed stream. */
export function replay(windows:{at:number;key:string}[],options:Partial<TrackerOptions>={},context=1):Event[]{
  const {matcher}=engine();
  const tracker=new Tracker(matcher,options);
  const recent:string[]=[];
  const events:Event[]=[];
  for(const w of [...windows].sort((a,b)=>a.at-b.at)){
    recent.push(w.key);
    if(recent.length>context)recent.shift();
    // Silence breaks the heard phrase: do not glue speech across a gap.
    const key=w.key?recent.filter(Boolean).join(''):'';
    const s=tracker.observe(key);
    events.push({at:w.at,state:s.state,line:s.line,tentative:s.tentative?.places===1?s.tentative.line:-1,event:s.event});
  }
  return events;
}

export function score(events:Event[],truth:(t:number)=>number,from:number,to:number){
  const {live}=engine();
  let voiced=0,passage=0,exact=0,within=0,wrong=0,abstain=0,shown=-1,jumps=0,lastShown=-1;
  let locks=0,correctLocks=0,outside=0,firstLock:number|undefined,tentativeWrong=0,tentativeRight=0;
  let e=0;
  for(let t=Math.ceil(from);t<=to;t++){
    while(e<events.length&&events[e].at<=t){
      const ev=events[e++];
      if(ev.event==='lock'||ev.event==='switch'){
        locks++;
        const truthLine=truth(ev.at);
        const ok=ev.line<385&&(truthLine===-2||truthLine>=0&&japjiPassage.get(ev.line)===japjiPassage.get(truthLine));
        if(ok)correctLocks++;
        if(ev.line>=385)outside++;
        if(ok&&firstLock===undefined)firstLock=ev.at-from;
      }
      if(ev.line!==shown){
        if(shown>=0&&ev.line>=0&&!(ev.line-shown>=0&&ev.line-shown<=3))jumps++;
        shown=ev.line;
      }
      if(ev.state==='tentative'&&ev.tentative>=0){
        const tl=truth(ev.at);
        if(tl>=0&&japjiPassage.get(ev.tentative)===japjiPassage.get(tl)||tl===-2&&ev.tentative<385)tentativeRight++;else if(tl!==-1)tentativeWrong++;
      }
    }
    const tl=truth(t);
    if(tl===-1)continue;
    voiced++;
    if(shown<0){abstain++;continue}
    if(tl===-2){if(shown<385)passage++;else wrong++;continue}
    if(shown<385&&japjiPassage.get(shown)===japjiPassage.get(tl))passage++;else wrong++;
    if(shown===tl)exact++;
    if(Math.abs(shown-tl)<=1)within++;
    lastShown=shown;
  }
  void lastShown;
  const minutes=(to-from)/60;
  return {seconds:Math.round(to-from),voiced,correctPassage:passage,exactLine:exact,withinOneLine:within,wrong,abstain,
    passageRate:voiced?Math.round(1000*passage/voiced)/10:null,locks,correctLocks,
    lockPrecision:locks?Math.round(1000*correctLocks/locks)/10:null,locksOutsideJapji:outside,
    firstCorrectLockSec:firstLock===undefined?null:Math.round(firstLock*10)/10,
    jumpsPerMinute:Math.round(100*jumps/minutes)/100,tentativeRight,tentativeWrong,corpus:live.count};
}

export function load(file:string):Window[]{return JSON.parse(readFileSync(file,'utf8')).windows}

if(process.argv[1]?.endsWith('recognition.ts')){
  const [file,kind]=process.argv.slice(2);
  const windows=load(file).filter(w=>!w.error);
  const context=kind==='cloud'?2:1;
  const arrive=(w:Window)=>w.end/1000+((w.ms??w.cpu??0)/1000);
  // Each split starts a fresh tracker in the middle of the recitation, with no hints.
  const split=(from:number,to:number)=>{
    const part=windows.filter(w=>w.start/1000>=from-1e-9&&w.end/1000<=to+1e-9);
    const events=replay(part.map(w=>({at:arrive(w),key:w.key})),{},context);
    return score(events,truthAt,from,to);
  };
  const out:Record<string,unknown>={file:file.split(/[\/]/).slice(-2).join('/'),kind,context,windows:windows.length};
  out.dev=split(0,90);
  out.heldOutA=split(90,180);
  const last=Math.max(...windows.map(w=>w.end))/1000;
  if(last>200)out.heldOutB=split(180,last);
  console.log(JSON.stringify(out,null,1));
}

// The frozen challenge: held-out A, 8 s silence, the opening twice, a skip,
// 8 s silence. Windows are re-sequenced from the continuous recording; a
// window never straddles a cut, which is slightly optimistic at each cut.
export function challenge(windows:Window[],hop:number){
  const segments:([number,number]|'silence')[]=[[90,180],'silence',[0,36],[0,18],[58,88],'silence'];
  const stream:{at:number;key:string}[]=[];
  const map:{from:number;to:number;origin:number|null}[]=[];
  let clock=0;
  for(const seg of segments){
    if(seg==='silence'){
      for(let t=hop;t<=8;t+=hop)stream.push({at:clock+t,key:''});
      map.push({from:clock,to:clock+8,origin:null});clock+=8;continue;
    }
    const [from,to]=seg;
    for(const w of windows)if(w.start/1000>=from-1e-9&&w.end/1000<=to+1e-9)
      stream.push({at:clock+w.end/1000-from+((w.ms??w.cpu??0)/1000),key:w.key});
    map.push({from:clock,to:clock+to-from,origin:from});clock+=to-from;
  }
  const truth=(t:number)=>{
    const m=map.find(x=>t>x.from&&t<=x.to)??map[map.length-1];
    return m.origin===null?-1:truthAt(m.origin+t-m.from);
  };
  const events=replay(stream,{},1);
  const cuts=[98,134,152];
  const recovery=cuts.map(cut=>{
    let shown=-1,e=0;
    for(let t=0;t<=clock;t+=0.5){
      while(e<events.length&&events[e].at<=t)shown=events[e++].line;
      if(t>cut&&t<=cut+40){const tl=truth(t);if(tl>=0&&shown===tl||tl>=0&&Math.abs(shown-tl)<=1)return Math.round((t-cut)*10)/10}
    }
    return null;
  });
  return {...score(events,truth,0,clock),recoveryWithinOneLineSec:recovery,
    note:'cuts at 98 s (return to opening), 134 s (opening again), 152 s (skip to jp.~026)'};
}
