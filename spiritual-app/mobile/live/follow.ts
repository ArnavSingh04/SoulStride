import {corpus} from '../../sources';
import {lineById} from '../../sources/reader';
import {occurrence,type Target} from '../reading';
import {Alignment,type Match} from './alignment';
import type {AudioStatus,Engine,Pulse} from './native';

export const spoken=corpus.prayers.find(prayer=>prayer.id==='japji-sahib')!;
export const limitMs=60*60*1000;
export const freshMs=2000;
type Status=Exclude<AudioStatus,'cue'>|'idle'|'asking'|'denied'|'stopped';
type Mode='auto'|'pinned'|'browsing';
type Device=Pick<Engine,'listen'|'download'|'cancel'|'elapsed'>;

// A session owns no navigation or storage. It retains occurrence IDs and
// numeric timing only. Capture may stop without losing the place on screen.
export class FollowSession {
  private status:Status='idle';
  private mode:Mode='auto';
  private place?:Target;
  private lastMatched?:Target;
  private manual=false;
  private fresh?:{at:number;target:Target};
  private aligner?:Alignment;
  private session=-1;
  private generation=0;
  private enabled=false;
  private ownerVisible=false;
  private started=-1;
  private lastWindow=-1;
  private lastCapture=-1;
  private percent=0;

  constructor(private device?:Device|null){}
  private now(){return this.device?.elapsed()??0}
  private get supported(){return !this.place||this.place.seq===spoken.id}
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
  }
  stop(status:Status='stopped'){
    const running=this.session;
    this.session=-1;
    this.generation++;
    this.fresh=undefined;
    this.aligner=undefined;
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
  permit(ticket:number,granted:boolean,foreground:boolean){
    if(ticket!==this.generation||this.status!=='asking')return;
    if(!granted){this.stop('denied');return}
    if(!foreground||!this.ownerVisible||!this.enabled||!this.supported){
      this.stop('interrupted');return;
    }
    try{
      this.aligner=new Alignment(spoken.lineIds.map(id=>lineById(id)!.original));
      if(this.manual&&this.place)this.aligner.reset(this.place.index);
      this.status='preparing';
      this.started=this.now();
      this.session=this.device!.listen();
      return true;
    }catch{this.stop('interrupted')}
  }
  // No timer can move the text. Expiry softens the highlight independently
  // of decoder callbacks, including a stalled bridge or a very long pause.
  tick(){
    const now=this.now();
    if(this.status==='preparing'&&now-this.started>=60000)this.stop('interrupted');
    if(this.status!=='listening')return;
    if(now-this.started>=limitMs)this.stop('ended');
    else if(this.fresh&&now-this.fresh.at>=freshMs)this.fresh=undefined;
  }
  nextTick(){
    const now=this.now();
    if(this.status==='preparing')return Math.max(1,this.started+60000-now);
    if(this.status!=='listening')return;
    const nextSecond=1000-(now-this.started)%1000;
    return Math.max(1,Math.min(nextSecond,this.started+limitMs-now,this.fresh?this.fresh.at+freshMs-now:Infinity));
  }
  pulse(event:Pulse):Match|undefined{
    if(this.session<0||this.session!==event.session)return;
    const {status,value,capturedAt,cue}=event;
    if(status==='interrupted'||status==='unsupported'){
      this.stop(status);return;
    }
    if(this.status==='downloading'){
      if(status==='downloading')this.percent=Math.max(this.percent,value);
      if(status==='ready'||status==='downloadFailed')this.stop(status);
      return;
    }
    if(status==='ended'){this.stop('ended');return}
    if(status==='listening'&&this.status==='preparing'&&Number.isFinite(capturedAt)&&
       capturedAt>=this.started&&capturedAt<=this.now()){
      this.started=capturedAt;
      this.status='listening';
      this.tick();
      return;
    }
    if(status!=='cue'||this.status!=='listening'||!this.aligner)return;
    const now=this.now();
    if(now-this.started>=limitMs){this.stop('ended');return}
    if(!Number.isFinite(capturedAt)||!Number.isFinite(value)||capturedAt>now||capturedAt<this.started||
       value<=this.lastWindow||capturedAt<=this.lastCapture)return;
    this.lastWindow=value;
    this.lastCapture=capturedAt;
    // A late decode is an abstention, not a second vote for a new location.
    const match=this.aligner.match(now-capturedAt<freshMs?cue:'',value);
    const target=match.accepted===undefined?undefined:occurrence(spoken.id,match.accepted,true);
    this.fresh=target?{target,at:capturedAt}:undefined;
    if(target)this.lastMatched=target;
    if(target&&this.mode==='auto'){this.place=target;this.manual=false}
    return match;
  }
  browse(){
    if(this.status==='listening'&&this.place&&this.mode==='auto')this.mode='browsing';
  }
  pin(target:Target){
    // A global search may return an SGGS Ang rather than the prayer
    // sequence. Rejoin only when the exact Japji occurrence ID agrees.
    if(target.seq.startsWith('ang:')||target.seq.startsWith('source:')){
      const index=spoken.lineIds.indexOf(target.id);
      if(index>=0)target=occurrence(spoken.id,index,true)!;
    }
    if(target.seq!==spoken.id&&this.busy)this.stop();
    // A correction supplies a short-lived proximity hint. An ordinary pin
    // changes the display only, leaving the decoder free to follow speech.
    if(target.seq!==this.place?.seq||target.index!==this.place.index){
      this.manual=true;
      this.fresh=undefined;
      this.aligner?.reset(target.index,Math.max(0,this.lastWindow));
      this.lastCapture=this.now(); // Ignore an older decode still in flight.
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
  view(){
    const now=this.now();
    const on=this.status==='listening';
    const fresh=on&&!!this.fresh&&now-this.fresh.at<freshMs;
    const display=!this.place?'empty':this.mode!=='auto'?this.mode:fresh?'match':this.manual?'manual':'held';
    return {status:this.status,on,session:this.session,seconds:on?Math.floor((now-this.started)/1000):0,
      percent:this.percent,current:this.place,display,mode:this.mode,supported:this.supported} as const;
  }
}
export type LiveView=ReturnType<FollowSession['view']>;
