import type {Candidate,Matcher} from './matcher';
import {consonantKey} from './phonetic';

// Multi-hypothesis following over the whole edition. Every place that fits
// what was heard stays a hypothesis with its own continuity. A place locks
// only after successive informative evidence separates it from every other
// place, so a refrain shared by several shabads stays ambiguous until the
// next distinct line. A lock moves only with evidence, never with time, and a
// different place must out-score it repeatedly before the lock moves there.
export type TrackerOptions={
  minScore:number;        // candidate alignment score over the whole query
  minLocal:number;        // alignment score over the aligned part
  minConsonants:number;   // queries shorter than this carry no evidence
  infoFull:number;        // information (sum of IDF) treated as fully informative
  keep:number;            // evidence carried from the previous update
  lockEvidence:number;
  lockMargin:number;
  lockInfo:number;
  lockHits:number;
  tentativeEvidence:number;
  switchMargin:number;
  switchRounds:number;
  lostAfter:number;       // informative misses before global search reopens
};
export const defaults:TrackerOptions={
  minScore:0.6,minLocal:0.62,minConsonants:6,infoFull:20,keep:0.6,
  lockEvidence:1.0,lockMargin:0.5,lockInfo:15,lockHits:2,tentativeEvidence:0.8,
  switchMargin:0.6,switchRounds:2,lostAfter:8
};
type Hypothesis={id:number;line:number;evidence:number;hits:number;misses:number;info:number;lastScore:number};
export type FollowState={
  state:'searching'|'tentative'|'locked';
  /** Locked or last locked occurrence index, or -1. Held through silence. */
  line:number;
  /** The lock was confirmed or advanced by this update. */
  fresh:boolean;
  /** Best unlocked place and how many distinct places fit about as well. */
  tentative?:{line:number;places:number};
  evidence:number;
  margin:number;
  event?:'lock'|'advance'|'switch'|'reopen';
};

export class Tracker{
  private hypotheses:Hypothesis[]=[];
  private next=1;
  private locked?:Hypothesis;
  private display=-1;
  private challenger=0;
  private challengerId=-1;
  private searching=true;
  readonly options:TrackerOptions;
  constructor(readonly matcher:Matcher,options:Partial<TrackerOptions>={}){
    this.options={...defaults,...options};
  }
  reset(){
    this.hypotheses=[];this.locked=undefined;this.display=-1;this.challenger=0;this.searching=true;
  }
  /** A manual pin or correction: a strong prior that new evidence can still overturn. */
  hint(line:number){
    const h:Hypothesis={id:this.next++,line,evidence:this.options.lockEvidence,hits:this.options.lockHits,
      misses:0,info:this.options.lockInfo,lastScore:1};
    this.hypotheses=[h,...this.hypotheses.filter(x=>x.line!==line)];
    this.locked=h;this.display=line;this.searching=false;this.challenger=0;
  }
  private transition(from:number,to:number){
    const c=this.matcher.corpus;
    const d=to-from;
    const same=c.group[from]===c.group[to];
    if(d>=1&&d<=3)return same?1:0.7;
    if(d===0)return 0.9;
    if(same&&d>3&&d<=12)return 0.6;
    if(same&&d<0&&d>=-40)return this.isRahao(to)?0.8:0.6;
    // Continuing into the following shabad, possibly across an Ang.
    if(c.group[to]===c.group[from]+1&&to-c.groupStart[c.group[to]]<6&&c.groupStart[c.group[to]]-from<=8)return 0.7;
    return 0;
  }
  private isRahao(line:number){
    // The pause line ends with ਰਹਾਉ in the source; its key ends with "rhau".
    const key=this.matcher.corpus.keys[line];
    return key.endsWith('rhau')||key.endsWith('rhaun');
  }
  private informative(c:Candidate){return Math.min(1,c.info/this.options.infoFull)}

  /** Feed the matching skeleton of what was heard most recently. Empty means silence, noise or nothing decoded. */
  observe(key:string):FollowState{
    const o=this.options;
    const usable=consonantKey(key).length>=o.minConsonants;
    const found=usable?this.matcher.searchKey(key,12).filter(c=>c.score>=o.minScore&&c.local>=o.minLocal):[];
    if(!found.length){
      // Silence, noise, simran or speech that fits nowhere: no place moves.
      for(const h of this.hypotheses){h.evidence*=usable?o.keep:1;if(usable)h.misses++}
      if(usable)this.prune();
      return this.decide(false,usable);
    }
    const extended=new Set<number>();
    for(const h of this.hypotheses){
      let best:Candidate|undefined,weight=0;
      for(const c of found){
        const w=this.transition(h.line,c.line);
        if(w*c.score>weight*(best?.score??0)){best=c;weight=w}
      }
      // Hearing the same words again is a repetition, not a move to a nearby
      // identical copy: stay when the current line fits about as well.
      const here=found.find(c=>c.line===h.line);
      if(here&&best&&best!==here&&here.score>=best.score-0.02){best=here;weight=0.9}
      if(best&&weight>0){
        h.evidence=h.evidence*o.keep+weight*best.score*this.informative(best);
        h.line=best.line;h.hits++;h.misses=0;h.info+=best.info;h.lastScore=best.score;
        extended.add(best.line);
      }else{
        h.evidence*=o.keep;h.misses++;
      }
    }
    for(const c of found){
      if(extended.has(c.line)||this.hypotheses.some(h=>h.line===c.line))continue;
      this.hypotheses.push({id:this.next++,line:c.line,evidence:0.5*c.score*this.informative(c),hits:1,misses:0,
        info:c.info,lastScore:c.score});
    }
    this.prune();
    return this.decide(true,true);
  }
  private prune(){
    const byLine=new Map<number,Hypothesis>();
    for(const h of this.hypotheses){
      const prior=byLine.get(h.line);
      // Keep the locked lineage when two hypotheses converge on one line.
      if(!prior||h===this.locked||(prior!==this.locked&&h.evidence>prior.evidence))byLine.set(h.line,h);
    }
    this.hypotheses=[...byLine.values()].filter(h=>h===this.locked||h.evidence>=0.02)
      .sort((a,b)=>b.evidence-a.evidence).slice(0,16);
    if(this.locked&&!this.hypotheses.includes(this.locked))this.hypotheses.push(this.locked);
  }
  private distinct(a:number,b:number){
    const c=this.matcher.corpus;
    return c.group[a]!==c.group[b]||Math.abs(a-b)>3;
  }
  private decide(evidence:boolean,informative:boolean):FollowState{
    const o=this.options;
    const ranked=[...this.hypotheses].sort((a,b)=>b.evidence-a.evidence);
    const best=ranked[0];
    const rivalOf=(h:Hypothesis)=>ranked.find(x=>x!==h&&this.distinct(x.line,h.line));
    if(this.locked){
      const L=this.locked;
      let event:FollowState['event'];
      let fresh=false;
      if(evidence&&L.misses===0){
        fresh=true;
        if(L.line!==this.display){event='advance';this.display=L.line}
      }
      // A different place must lead clearly, repeatedly, while the lock is
      // missing, and must itself be unambiguous: a refrain heard after a jump
      // fits every copy equally and cannot choose one of them.
      const rival=best&&rivalOf(best);
      if(best&&best!==L&&this.distinct(best.line,L.line)&&best.misses===0&&L.misses>0&&
         best.hits>=o.lockHits&&best.evidence>=o.lockEvidence&&best.evidence-L.evidence>=o.switchMargin&&
         best.info>=o.lockInfo&&(!rival||rival===L||best.evidence-rival.evidence>=o.lockMargin)){
        this.challenger=this.challengerId===best.id?this.challenger+1:1;
        this.challengerId=best.id;
        if(this.challenger>=o.switchRounds){
          this.locked=best;this.display=best.line;this.challenger=0;this.searching=false;
          return {state:'locked',line:best.line,fresh:true,evidence:best.evidence,
            margin:best.evidence-(rivalOf(best)?.evidence??0),event:'switch'};
        }
      }else if(evidence)this.challenger=0;
      if(informative&&L.misses>=o.lostAfter&&!this.searching){
        // Keep the passage readable, but let any place lock afresh.
        this.searching=true;event='reopen';
      }
      if(this.searching){
        const lock=this.tryLock(best,rivalOf(best));
        if(lock)return lock;
        const view=this.unlocked(best,rivalOf(best));
        return {...view,line:this.display,fresh:false,event};
      }
      return {state:'locked',line:this.display,fresh,evidence:L.evidence,
        margin:L.evidence-(rivalOf(L)?.evidence??0),event};
    }
    const lock=this.tryLock(best,best&&rivalOf(best));
    if(lock)return lock;
    return {...this.unlocked(best,best&&rivalOf(best)),line:this.display,fresh:false};
  }
  private tryLock(best?:Hypothesis,rival?:Hypothesis):FollowState|undefined{
    const o=this.options;
    if(!best||best.misses>0)return;
    const margin=best.evidence-(rival?.evidence??0);
    if(best.hits>=o.lockHits&&best.evidence>=o.lockEvidence&&margin>=o.lockMargin&&best.info>=o.lockInfo){
      const switched=this.locked&&this.distinct(this.locked.line,best.line);
      this.locked=best;this.display=best.line;this.searching=false;this.challenger=0;
      return {state:'locked',line:best.line,fresh:true,evidence:best.evidence,margin,event:switched?'switch':'lock'};
    }
  }
  private unlocked(best?:Hypothesis,rival?:Hypothesis):Omit<FollowState,'line'|'fresh'>{
    const o=this.options;
    // A single window, simran or a common phrase is never offered as a place.
    if(!best||best.evidence<o.tentativeEvidence||best.hits<2||best.misses>0||best.info<o.lockInfo)
      return {state:'searching',evidence:best?.evidence??0,margin:0};
    const places=1+this.hypotheses.filter(h=>h!==best&&this.distinct(h.line,best.line)&&h.evidence>=best.evidence*0.9).length;
    return {state:'tentative',tentative:{line:best.line,places},evidence:best.evidence,
      margin:best.evidence-(rival?.evidence??0)};
  }
}
