import {locales,stages,type Locale,type Objective,type Profile,type ProgressEvent,type Stage} from '../shared/v1';

export type Step={id:string; index:number; review:boolean; missed:string[]; seed:number};
export type Completion={at:string; score:number; due:string; reviewed?:string};
export type Occurrence={id:string; prayer:string; hour:number; minute:number; weekdays:number[]; remind:boolean};
export type State={
  schema:1; locale?:Locale; stage?:Stage; ready:boolean; dailyMinutes?:number;
  theme:'system'|'light'|'dark'; size:number; gap:number; roman:boolean; script:boolean; language:Locale;
  step?:Step; done:Record<string,Completion>; pending:ProgressEvent[];
  bookmarks:string[]; positions:Record<string,string>; lastLine?:string; lastSequence?:string;lastOccurrence?:string;
  routine:Occurrence[]; log:Record<string,string>; legacyXp?:number;
};
export const empty:State={
  schema:1,ready:false,theme:'system',size:23,gap:1.7,roman:true,script:false,language:'en',
  done:{},pending:[],bookmarks:[],positions:{},routine:[],log:{}
};
export function parseState(raw:string):State{
  const x:State=JSON.parse(raw);
  if(x.schema!==1 || (x.ready&&(!locales.includes(x.locale!)||!stages.includes(x.stage!))) ||
    !Array.isArray(x.pending)||!Array.isArray(x.routine)||!Array.isArray(x.bookmarks)||!x.done||!x.positions||!x.log)throw Error('Invalid device state');
  return {...empty,...x};
}
export function profile(s:State):Profile{return {locale:s.locale??'en',stage:s.stage??'young',dailyMinutes:s.dailyMinutes}}
export function localDay(d:Date){
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
export function reviewQueue(s:State,today=localDay(new Date())){
  return Object.keys(s.done).filter(id=>!s.done[id].reviewed&&s.done[id].due<=today).sort((a,b)=>s.done[a].due.localeCompare(s.done[b].due));
}
export function shuffled<T>(list:T[],seed:number){
  const out=list.slice();
  let n=seed|0;
  for(let i=out.length-1;i>0;i--){
    n=(Math.imul(n,1664525)+1013904223)>>>0;
    const j=Math.floor((n/4294967296)*(i+1));
    [out[i],out[j]]=[out[j],out[i]];
  }
  return out;
}
export function start(s:State,lesson:Objective,review=false):State{
  if(s.step?.id===lesson.id && s.step.review===review)return s;
  return {...s,step:{id:lesson.id,index:0,review,missed:[],seed:Math.floor(Math.random()*2147483647)}};
}
export function miss(s:State,exerciseId:string):State{
  const step=s.step;
  if(!step||step.missed.includes(exerciseId))return s;
  return {...s,step:{...step,missed:[...step.missed,exerciseId]}};
}
export function finish(s:State,count:number,now=new Date()):State{
  const step=s.step;
  if(!step||count<1||step.index<(step.review?1:count+1))return s;
  const {id,review,missed}=step;
  const old=s.done[id];
  const next={...s,step:undefined};
  if(review?(!old||old.reviewed||old.due>localDay(now)):!!old)return next;
  const score=Math.max(0,Math.round((1-missed.length/count)*100));
  const at=now.toISOString(), due=new Date(now);
  due.setDate(due.getDate()+2);
  const completion=review?{...old,reviewed:at}:{at,score,due:localDay(due)};
  const kind=review?'review':'complete';
  return {...next,done:{...s.done,[id]:completion},
    pending:[...s.pending,{eventId:id+'.'+kind,objectiveId:id,at,kind,score}]};
}
export function changeProfile(s:State,changes:Partial<Profile>):State{
  const changed=(changes.locale&&changes.locale!==s.locale)||(changes.stage&&changes.stage!==s.stage);
  return {...s,...changes,step:s.step&&changed?{...s.step,index:0,missed:[]}:s.step};
}
export interface KV {getItem:(key:string)=>Promise<string|null>;setItem:(key:string,value:string)=>Promise<void>}
export const prefix='@soulstride:preview:v1:';
export async function readLocal(kv:KV,scope='guest'){
  const raw=await kv.getItem(prefix+scope);
  if(raw)return parseState(raw);
  if(scope!=='guest')return empty;
  const id=await kv.getItem('@soulstride:guest-device-id')||await kv.getItem('@soulstride:lesson-progress-user-id');
  const stored=await kv.getItem('@soulstride:theme-mode');
  const theme:State['theme']=stored==='dark'||stored==='light'?stored:'system';
  if(!id)return {...empty,theme};
  const legacy=async(key:string)=>{
    const value=await kv.getItem('@soulstride:'+key+':'+id);
    return value?JSON.parse(value):{};
  };
  const [prefs,old,account,progress,history]=await Promise.all(['prayer-preferences','routine','user-profile','progress','completions'].map(legacy));
  const available=new Set(['japji-sahib','jaap-sahib','sukhmani-sahib','rehraas-sahib']);
  // Legacy completion was per prayer. Preserve one entry, never credit every repeat slot.
  const log:State['log']={};
  if(Array.isArray(history))for(const item of history){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(item?.date))continue;
    for(const [prayer,done] of Object.entries(item.completedPrayers??{})){
      if(done===true&&available.has(prayer))log[item.date+'|prior-'+prayer]=prayer;
    }
  }
  const routine:Occurrence[]=[];
  for(const [i,slot] of (old.slots??[]).entries()){
    for(const [j,prayer] of (slot.prayerIds??[]).entries()){
      if(!available.has(prayer))continue;
      routine.push({id:'legacy-'+i+'-'+j,prayer,hour:slot.reminder?.hour??7,minute:slot.reminder?.minute??0,
        weekdays:[1,2,3,4,5,6,7],remind:!!slot.reminder?.enabled});
    }
  }
  return {...empty,theme,log,routine,legacyXp:Number(progress.xp)||0,roman:prefs.showTransliteration??true,
    size:prefs.contentFontSize==='large'?29:prefs.contentFontSize==='small'?20:23,
    language:prefs.translationLanguage==='hindi'?'hi' as const:'en' as const,dailyMinutes:Number(account.dailyMinutes)||undefined};
}
