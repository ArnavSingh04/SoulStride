import type {Matcher} from '../../shared/live/matcher';
import {queryKey} from '../../shared/live/phonetic';
import {Tracker,type FollowState} from '../../shared/live/tracker';
import type {Target} from '../reading';
import type {AudioStatus,Engine,Pulse} from './native';
import {sggsMatcher,targetFor} from './sggs';

export const limitMs=60*60*1000;
export type Route='device'|'cloud';
// How long a confirmed line counts as fresh, and how old a recognised window may
// be before it is ignored. The phone decodes a 4 s window every second; the
// cloud route answers a 5 s window a few seconds after it ends.
export const freshMs:Record<Route,number>={device:2000,cloud:8000};
const staleMs:Record<Route,number>={device:2000,cloud:12000};
type Status=Exclude<AudioStatus,'cue'|'reconnecting'>|'idle'|'asking'|'denied'|'stopped';
type Mode='auto'|'pinned'|'browsing';
type Device=Pick<Engine,'listen'|'download'|'cancel'|'elapsed'|'listenCloud'>;
export type Cloud={endpoint:string;grant:string;session:string};
export type Heard={index:number;accepted?:number;state:FollowState['state'];event?:FollowState['event']};
// Private tester review: occurrence IDs and seconds only, kept in memory for
// the last session and shared only if the tester chooses to.
export type Moment={at:number;id:string;kind:'lock'|'switch'|'pin'};
const sggs=(id:string)=>/^(jp\.\d{3}|sg\.\d{1,4}\.[A-Z0-9]{4})$/.test(id);

// A session owns no navigation or storage. It retains occurrence IDs and
// numeric timing only. Capture may stop without losing the place on screen:
// the last readable location is separate from fresh evidence.
export class FollowSession {
  private status:Status='idle';
  private mode:Mode='auto';
  private place?:Target;
  private lastMatched?:Target;
  private manual=false;
  private fresh?:{at:number;target:Target};
  private tentative?:{target:Target;places:number};
  private tracker?:Tracker;
  private route:Route='device';
  private reconnecting=false;
  private searching=false;
  private session=-1;
  private generation=0;
  private enabled=false;
  private ownerVisible=false;
  private started=-1;
  private lastWindow=-1;
  private lastCapture=-1;
  private percent=0;
  private moments:Moment[]=[];
  private lastSeconds=0;

  constructor(private device?:Device|null,private engine:()=>Matcher=()=>sggsMatcher()){}
  private now(){return this.device?.elapsed()??0}
  // Any SGGS occurrence can be followed. Sri Dasam Granth and Ardas lines are read by hand.
  private get supported(){return !this.place||sggs(this.place.id)}
  private get busy(){return this.session>=0||this.status==='asking'}

  access(visible:boolean,allowed:boolean){
    if(!visible||!allowed){
      if(this.busy)this.stop('interrupted');
      if(!allowed&&this.enabled)this.clear();
    }
    this.ownerVisible=visible;
    this.enabled=allowed;
  }
  // Owner change or unmount. Stale permission results and native updates
  // must not start a new session or re-populate a later profile.
  clear(){
    this.stop('idle');
    this.enabled=false;
    this.ownerVisible=false;
    this.place=undefined;
    this.lastMatched=undefined;
    this.manual=false;
    this.mode='auto';
    this.moments=[];
  }
  stop(status:Status='stopped'){
    const running=this.session;
    if(this.status==='listening')this.lastSeconds=Math.floor((this.now()-this.started)/1000);
    this.session=-1;
    this.generation++;
    this.fresh=undefined;
    this.tentative=undefined;
    this.tracker=undefined;
    this.reconnecting=false;
    this.searching=false;
    this.started=this.lastWindow=this.lastCapture=-1;
    this.percent=0;
    this.status=status;
    if(this.mode==='browsing')this.mode='auto';
    if(running>=0)this.device?.cancel(running);
  }
  background(){
    // An Android permission dialog can temporarily obscure the activity.
    // No microphone or model work starts before a foreground grant.
    if(this.session>=0)this.stop('interrupted');
  }
  private get canStart(){
    return this.device&&this.ownerVisible&&this.enabled&&this.supported&&!this.busy;
  }
  download(){
    if(!this.canStart)return;
    try{
      this.status='downloading';
      this.percent=0;
      this.session=this.device!.download();
    }catch{this.stop('downloadFailed')}
  }
  ask(){
    if(!this.canStart)return;
    this.status='asking';
    return ++this.generation;
  }
  // Start capture after a foreground grant. Cloud capture needs its own
  // consent and a short-lived grant; there is never a silent switch between routes.
  permit(ticket:number,granted:boolean,foreground:boolean,cloud?:Cloud){
    if(ticket!==this.generation||this.status!=='asking')return;
    if(!granted){this.stop('denied');return}
    if(!foreground||!this.ownerVisible||!this.enabled||!this.supported||cloud&&!this.device?.listenCloud){
      this.stop('interrupted');return;
    }
    try{
      const matcher=this.engine();
      this.tracker=new Tracker(matcher);
      const at=this.place&&matcher.corpus.indexOf(this.place.id);
      if(this.manual&&at!==undefined&&at>=0)this.tracker.hint(at);
      this.route=cloud?'cloud':'device';
      this.moments=[];this.lastSeconds=0;
      this.status='preparing';
      this.started=this.now();
      this.session=cloud?this.device!.listenCloud!(cloud.endpoint,cloud.grant,cloud.session):this.device!.listen();
      return true;
    }catch{this.stop('interrupted')}
  }
  // No timer can move the text. Expiry softens the highlight independently
  // of recognition callbacks, including a stalled bridge, a lost connection
  // or a very long pause.
  tick(){
    const now=this.now();
    if(this.status==='preparing'&&now-this.started>=60000)this.stop('interrupted');
    if(this.status!=='listening')return;
    if(now-this.started>=limitMs)this.stop('ended');
    else if(this.fresh&&now-this.fresh.at>=freshMs[this.route])this.fresh=undefined;
  }
  nextTick(){
    const now=this.now();
    if(this.status==='preparing')return Math.max(1,this.started+60000-now);
    if(this.status!=='listening')return;
    const nextSecond=1000-(now-this.started)%1000;
    return Math.max(1,Math.min(nextSecond,this.started+limitMs-now,this.fresh?this.fresh.at+freshMs[this.route]-now:Infinity));
  }
  pulse(event:Pulse):Heard|undefined{
    if(this.session<0||this.session!==event.session)return;
    const {status,value,capturedAt,cue}=event;
    if(status==='interrupted'||status==='unsupported'||status==='limit'||status==='refused'){
      this.stop(status);return;
    }
    if(this.status==='downloading'){
      if(status==='downloading')this.percent=Math.max(this.percent,value);
      if(status==='ready'||status==='downloadFailed')this.stop(status);
      return;
    }
    if(status==='ended'){this.stop('ended');return}
    if(status==='reconnecting'&&this.status==='listening'){
      // Keep listening and keep the passage readable. Only the highlight softens.
      this.reconnecting=true;this.fresh=undefined;return;
    }
    if(status==='listening'&&this.status==='preparing'&&Number.isFinite(capturedAt)&&
       capturedAt>=this.started&&capturedAt<=this.now()){
      this.started=capturedAt;
      this.status='listening';
      this.tick();
      return;
    }
    if(status!=='cue'||this.status!=='listening'||!this.tracker)return;
    const now=this.now();
    if(now-this.started>=limitMs){this.stop('ended');return}
    if(!Number.isFinite(capturedAt)||!Number.isFinite(value)||capturedAt>now||capturedAt<this.started||
       value<=this.lastWindow||capturedAt<=this.lastCapture)return;
    this.lastWindow=value;
    this.lastCapture=capturedAt;
    this.reconnecting=false;
    // A late answer is an abstention, not a second vote for a new location.
    const state=this.tracker.observe(now-capturedAt<staleMs[this.route]?queryKey(cue):'');
    const corpus=this.tracker.matcher.corpus;
    const target=state.state==='locked'&&state.fresh?targetFor(corpus,state.line):undefined;
    this.fresh=target?{target,at:capturedAt}:undefined;
    this.searching=state.state!=='locked';
    const maybe=state.state==='tentative'&&state.tentative?.places===1?targetFor(corpus,state.tentative.line):undefined;
    this.tentative=maybe?{target:maybe,places:1}:undefined;
    if(target)this.lastMatched=target;
    if(target&&(state.event==='lock'||state.event==='switch')&&this.moments.length<200)
      this.moments.push({at:Math.round((capturedAt-this.started)/100)/10,id:target.id,kind:state.event});
    if(target&&this.mode==='auto'){this.place=target;this.manual=false}
    return {index:state.tentative?.line??state.line,accepted:target?state.line:undefined,state:state.state,event:state.event};
  }
  browse(){
    if(this.status==='listening'&&this.place&&this.mode==='auto')this.mode='browsing';
  }
  pin(target:Target){
    // A Reader search may return a shabad or Ang sequence. Follow the exact
    // occurrence ID; Japji lines rejoin their prayer sequence.
    if(target.id.startsWith('jp.')&&target.seq!=='japji-sahib'){
      target={seq:'japji-sahib',index:Number(target.id.slice(3))-1,id:target.id,live:true};
    }
    if(!sggs(target.id)&&this.busy)this.stop();
    // A correction is a strong prior for the tracker, which new evidence can
    // still overturn. An in-flight answer from before the pin is ignored.
    if(target.seq!==this.place?.seq||target.index!==this.place.index){
      if(this.status==='listening'&&this.moments.length<200)
        this.moments.push({at:Math.round((this.now()-this.started)/100)/10,id:target.id,kind:'pin'});
      this.manual=true;
      this.fresh=undefined;
      const at=this.tracker?.matcher.corpus.indexOf(target.id)??-1;
      if(at>=0)this.tracker!.hint(at);
      this.lastCapture=this.now();
    }
    this.place={...target,live:true};
    this.mode='pinned';
  }
  release(){
    this.tick();
    this.mode='auto';
    if(this.fresh){this.place=this.fresh.target;this.manual=false}
    else if(!this.supported){this.place=this.lastMatched;this.manual=false}
    // Otherwise continue reading the same line until new evidence arrives.
  }
  report(){
    return {schema:1 as const,route:this.route,seconds:this.lastSeconds,moments:[...this.moments]};
  }
  view(){
    const now=this.now();
    const on=this.status==='listening';
    const fresh=on&&!!this.fresh&&now-this.fresh.at<freshMs[this.route];
    const display=!this.place?'empty':this.mode!=='auto'?this.mode:fresh?'match':this.manual?'manual':'held';
    return {status:this.status,on,session:this.session,seconds:on?Math.floor((now-this.started)/1000):0,
      percent:this.percent,current:this.place,display,mode:this.mode,supported:this.supported,route:this.route,
      reconnecting:on&&this.reconnecting,searching:on&&this.searching,
      tentative:on&&!this.place?this.tentative?.target:undefined} as const;
  }
}
export type LiveView=ReturnType<FollowSession['view']>;
