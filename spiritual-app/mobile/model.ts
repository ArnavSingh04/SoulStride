import {initialJourney,restoreJourney,type JourneyState} from './journeys';
import {locales,stages,type Locale,type Objective,type Profile,type ProgressEvent,type Stage} from '../shared/v1';
import {wallClock} from './calendar';
import {prayerIds} from '../sources/prayers';

import {migrateReading} from './layers';
import {isAppearance,isPalette,type PaletteName} from './theme';
export type Step={id:string; index:number; review:boolean; missed:string[]; seed:number; shuffle?:2;
  questionId?:string; choice?:string; checked?:boolean; recap?:boolean; practice?:boolean;
  screen?:number; repeat?:number; reviewTurn?:number; revisit?:boolean; revision?:string; insight?:boolean};
export type Repeat={objectiveId:string; round:number; at:string; score:number};
export type Completion={at:string; score:number; due:string; reviewed?:string; round?:number; level?:number};
export type Occurrence={id:string; prayer:string; hour:number; minute:number; weekdays:number[]; remind:boolean; offset?:number};
export type State={
  schema:1; locale?:Locale; stage?:Stage; ready:boolean; dailyMinutes?:number;
  theme:'system'|'light'|'dark'; size:number; gap:number; roman:boolean; script:boolean; language:Locale;
  preferencesVersion?:2; original:boolean; meaning:boolean; translation:boolean; companion:number;
  consent?:number; revocationPending?:boolean; privateAudio?:boolean; cloudAudio?:boolean; managed?:boolean; contrast?:boolean; reduceMotion?:boolean;
  palette?:PaletteName;
  journey?:JourneyState;
  linear?:boolean; strand?:string; pendingReviews?:Repeat[]; parked?:Record<string,Step>;
  step?:Step; done:Record<string,Completion>; pending:ProgressEvent[];
  bookmarks:string[]; positions:Record<string,string>; lastLine?:string; lastSequence?:string;lastOccurrence?:string;
  routine:Occurrence[]; log:Record<string,string>; legacyXp?:number;
};
export const empty:State={
  journey:initialJourney(),schema:1,ready:false,theme:'system',size:19,gap:1.56,roman:true,script:false,language:'en',
  preferencesVersion:2,original:false,meaning:true,translation:false,companion:16,
  done:{},pending:[],bookmarks:[],positions:{},routine:[],log:{}
};
export function parseState(raw:string):State{
  const x:State=JSON.parse(raw);
  if(x.schema!==1 || (x.ready&&(!locales.includes(x.locale!)||!stages.includes(x.stage!))) ||
    !Array.isArray(x.pending)||!Array.isArray(x.routine)||!Array.isArray(x.bookmarks)||!x.done||!x.positions||!x.log)throw Error('Invalid device state');
  const restored=migrateReading({...empty,...x,preferencesVersion:x.preferencesVersion,...appearance(x)});
  let done=restored.done;
  for(const [id,item] of Object.entries(done)){
    if(item.reviewed&&!item.round&&Number.isFinite(Date.parse(item.reviewed))){
      if(done===restored.done)done={...done};
      done[id]=schedule(item,{objectiveId:id,round:1,at:item.reviewed,score:100});
    }
  }
  return {...restored,done,journey:restoreJourney(x.journey)};
}
// Appearance and palette are independent. Earlier builds stored only the
// appearance, sometimes with older spellings. Unknown values fall back to
// the device setting and the original teal palette without failing the load.
export function appearance(x:{theme?:unknown;palette?:unknown}):Pick<State,'theme'|'palette'>{
  const raw=typeof x.theme==='string'?x.theme.toLowerCase():x.theme;
  const theme=isAppearance(raw)?raw:raw==='night'?'dark':raw==='day'?'light':'system';
  // An absent palette stays absent (teal), so a stored state round-trips.
  return x.palette===undefined?{theme}:{theme,palette:isPalette(x.palette)?x.palette:'teal'};
}
export function profile(s:State):Profile{return {locale:s.locale??'en',stage:s.stage??'young',dailyMinutes:s.dailyMinutes}}
export function localDay(d:Date){
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
export function reviewQueue(s:State,today=localDay(wallClock())){
  return Object.keys(s.done).filter(id=>s.done[id].due<=today).sort((a,b)=>s.done[a].due.localeCompare(s.done[b].due));
}
export function shuffled<T>(list:T[],seed:number,version:1|2=2){
  const out=list.slice();
  let n=seed|0;
  if(version===2){
    // Scramble nearby question and review seeds before the first draw.
    // A linear generator alone repeats a two-option order on 86% of
    // neighbouring questions. MurmurHash3's 32-bit finalizer mixes all bits.
    n=Math.imul(n^(n>>>16),0x85ebca6b);
    n=Math.imul(n^(n>>>13),0xc2b2ae35);
    n^=n>>>16;
  }
  for(let i=out.length-1;i>0;i--){
    n=(Math.imul(n,1664525)+1013904223)>>>0;
    const j=Math.floor((n/4294967296)*(i+1));
    [out[i],out[j]]=[out[j],out[i]];
  }
  return out;
}
export function start(s:State,lesson:Pick<Objective,'id'>,review=false,practice=false):State{
  if(s.step?.id===lesson.id&&s.step.review===review&&!!s.step.practice===practice)return s;
  const parked={...s.parked};
  const key=(id:string,recall:boolean)=>id+(recall?'/review':'/study');
  if(s.step&&!s.step.practice)parked[key(s.step.id,s.step.review)]=s.step;
  const prior=parked[key(lesson.id,review)];
  if(!practice)delete parked[key(lesson.id,review)];
  return {...s,parked,step:prior&&!practice?prior:{id:lesson.id,index:0,review,missed:[],practice,
    repeat:s.done[lesson.id]?.round??0,shuffle:2,seed:Math.floor(Math.random()*2147483647)}};
}
export function miss(s:State,exerciseId:string):State{
  const step=s.step;
  if(!step||step.missed.includes(exerciseId))return s;
  return {...s,step:{...step,missed:[...step.missed,exerciseId]}};
}
export function schedule(old:Completion,e:Repeat):Completion{
  if((old.round??0)>=e.round)return old;
  const level=e.score<100?0:Math.min(6,(old.level??0)+1);
  const date=wallClock(new Date(e.at));
  date.setDate(date.getDate()+[1,4,9,18,35,70,120][level]);
  return {...old,due:localDay(date),reviewed:e.at,level,round:e.round};
}
export function finish(s:State,count:number,now=new Date()):State{
  const step=s.step;
  if(!step||count<1||step.index<(step.review?1:count+1))return s;
  const {id,review,missed}=step;
  const old=s.done[id];
  const next={...s,step:undefined};
  if(step.practice||(review?(!old||old.due>localDay(wallClock(now))||(step.repeat??0)!==(old.round??0)):!!old))return next;
  const score=Math.max(0,Math.round((1-missed.length/count)*100));
  const at=now.toISOString(), due=wallClock(now);
  due.setDate(due.getDate()+(score<50?1:2));
  const event={objectiveId:id,round:(old?.round??0)+1,score,at};
  const completion=review?schedule(old,event):{at,score,due:localDay(due)};
  const done={...s.done,[id]:completion};
  if(review&&event.round>1)return {...next,done,pendingReviews:[...s.pendingReviews??[],event]};
  const kind=review?'review':'complete';
  return {...next,done,pending:[...s.pending,{eventId:id+'.'+kind,objectiveId:id,at,kind,score}]};
}
export function changeProfile(s:State,changes:Partial<Profile>):State{
  const changed=(changes.locale&&changes.locale!==s.locale)||(changes.stage&&changes.stage!==s.stage);
  const stageChanged=!!changes.stage&&changes.stage!==s.stage;
  const resume=(step:Step)=>({...step,choice:undefined,checked:false,...(stageChanged?{missed:[],revision:undefined,screen:undefined}:{} )});
  const parked=s.parked&&changed?Object.fromEntries(Object.entries(s.parked).map(([id,step])=>[id,resume(step)])):s.parked;
  return {...s,...changes,parked,step:s.step&&changed?resume(s.step):s.step};
}
export interface KV {getItem:(key:string)=>Promise<string|null>;setItem:(key:string,value:string)=>Promise<void>}
export const prefix='@soulstride:preview:v1:';
export async function readLocal(kv:KV,scope='guest'){
  const raw=await kv.getItem(prefix+scope);
  if(raw)return parseState(raw);
  if(scope!=='guest')return empty;
  const id=await kv.getItem('@soulstride:guest-device-id')||await kv.getItem('@soulstride:lesson-progress-user-id');
  const stored=await kv.getItem('@soulstride:theme-mode');
  const theme=appearance({theme:stored}).theme;
  if(!id)return {...empty,theme};
  const legacy=async(key:string)=>{
    const value=await kv.getItem('@soulstride:'+key+':'+id);
    return value?JSON.parse(value):{};
  };
  const [prefs,old,account,progress,history]=await Promise.all(['prayer-preferences','routine','user-profile','progress','completions'].map(legacy));
  // Legacy completion was per prayer. Preserve one entry, never credit every repeat slot.
  const log:State['log']={};
  if(Array.isArray(history))for(const item of history){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(item?.date))continue;
    for(const [prayer,done] of Object.entries(item.completedPrayers??{})){
      if(done===true&&prayerIds.has(prayer))log[item.date+'|prior-'+prayer]=prayer;
    }
  }
  const routine:Occurrence[]=[];
  for(const [i,slot] of (old.slots??[]).entries()){
    for(const [j,prayer] of (slot.prayerIds??[]).entries()){
      if(!prayerIds.has(prayer))continue;
      routine.push({id:'legacy-'+i+'-'+j,prayer,hour:slot.reminder?.hour??7,minute:slot.reminder?.minute??0,
        weekdays:[1,2,3,4,5,6,7],remind:!!slot.reminder?.enabled});
    }
  }
  return {...empty,journey:initialJourney('list'),theme,log,routine,legacyXp:Number(progress.xp)||0,roman:prefs.showTransliteration??true,
    size:prefs.contentFontSize==='large'?29:prefs.contentFontSize==='small'?20:23,
    language:prefs.translationLanguage==='hindi'?'hi' as const:'en' as const,dailyMinutes:Number(account.dailyMinutes)||undefined};
}
