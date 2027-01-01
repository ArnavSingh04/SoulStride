import type {State} from './model';
import {readingAtOrder,readings,type ReadingUnit} from './passages';

export type Mode='stories'|'passages';
export type Layout='list'|'path'|'tree';
export type Cursor={id:string;line:string;offset:number;order:number};
type Anchor={selected?:string;expanded?:string[];anchor?:string;offset?:number;composition?:string;section?:string};
type Range=[number,number];
export type JourneyState={
  show:Mode|'both';active:Mode;stories:Layout;passages:Layout;
  cursor?:Cursor;random?:Cursor;scope?:string;covered:Range[];recent:string[];
  views:Partial<Record<Mode,Anchor>>;
};
const modes:Mode[]=['stories','passages'];
const validId=(v:unknown):v is string=>typeof v==='string'&&v.length>0&&v.length<=160;
const layout=(v:Layout)=>['list','path','tree'].includes(v)?v:'list';
const ids=(v:string[])=>Array.isArray(v)?v.filter(validId):[];
export function initialJourney(stories:Layout='path'):JourneyState{
  return {active:'stories',show:'both',stories,passages:'list',covered:[],recent:[],views:{}};
}
// Ranges are inclusive orders in the immutable SGGS projection. A regrouped
// reading is complete only if every occurrence belongs to the union.
function union(ranges:Range[]){
  const merged:Range[]=[];
  for(const r of ranges.filter(r=>Array.isArray(r)&&r.length===2&&r.every(Number.isInteger)
    &&r[0]>0&&r[1]<=60555&&r[1]>=r[0]).sort((a,b)=>a[0]-b[0])){
    const last=merged.at(-1);
    if(last&&r[0]<=last[1]+1)last[1]=Math.max(last[1],r[1]);
    else merged.push([r[0],r[1]]);
  }
  return merged;
}
function restoreCursor(c?:Cursor):Cursor|undefined{
  if(!c||!validId(c.line)||!validId(c.id))return;
  const unit=readingAtOrder(c.order);
  if(!unit)return;
  return {id:unit.id,line:c.line,order:c.order,offset:c.offset>=0&&c.offset<1&&Number.isFinite(c.offset)?c.offset:0};
}
export function restoreJourney(x?:JourneyState):JourneyState{
  if(!x)return initialJourney('list');
  const views:JourneyState['views']={};
  for(const mode of modes){
    const v=x.views?.[mode];
    if(!v||typeof v!=='object')continue;
    const view:Anchor={};
    for(const k of ['selected','anchor','composition','section'] as const)if(validId(v[k]))view[k]=v[k];
    if(Array.isArray(v.expanded))view.expanded=ids(v.expanded);
    if(Number.isFinite(v.offset))view.offset=v.offset;
    views[mode]=view;
  }
  const value:JourneyState={views,active:modes.includes(x.active)?x.active:'stories',
    show:modes.includes(x.show as Mode)?x.show:'both',stories:layout(x.stories),passages:layout(x.passages),
    covered:Array.isArray(x.covered)?union(x.covered):[],recent:ids(x.recent).slice(0,12)};
  if(validId(x.scope))value.scope=x.scope;
  for(const k of ['cursor','random'] as const){
    const c=restoreCursor(x[k]);
    if(c)value[k]=c;
  }
  return value;
}
export function journeys(s:State):JourneyState{
  const j=s.journey??initialJourney('list');
  return j.show==='both'||j.show===j.active?j:{...j,active:j.show};
}
export function changeJourney(s:State,patch:Partial<JourneyState>):State{
  return {...s,journey:{...s.journey??initialJourney('list'),...patch}};
}
// Rebase only fields changed by this particular action. A scroll event can
// be queued beside a layout, bookmark, mode or completion write.
export function rebaseJourney(base:JourneyState,current:JourneyState,next:JourneyState):JourneyState{
  const patch=Object.fromEntries(Object.keys({...base,...next}).filter(k=>base[k as keyof JourneyState]!==next[k as keyof JourneyState])
    .map(k=>[k,next[k as keyof JourneyState]]));
  if(patch.views){
    patch.views={...current.views};
    for(const m of modes)if(base.views[m]!==next.views[m]){
      const old=base.views[m],edited=next.views[m];
      patch.views[m]={...current.views[m],...Object.fromEntries(Object.keys({...old,...edited})
        .filter(k=>old?.[k as keyof Anchor]!==edited?.[k as keyof Anchor]).map(k=>[k,edited?.[k as keyof Anchor]]))};
    }
  }
  if(patch.covered)patch.covered=union([...current.covered,...next.covered]);
  for(const k of ['cursor','random'] as const){
    if(k in patch&&base[k]?.id!==current[k]?.id&&next[k]?.id===base[k]?.id)delete patch[k];
  }
  return {...current,...patch};
}
export function isRead(j:Pick<JourneyState,'covered'>,u:Pick<ReadingUnit,'start'|'end'>){
  let l=0,r=j.covered.length-1;
  while(l<=r){
    const m=(l+r)>>>1,[a,b]=j.covered[m];
    if(a>u.start)r=m-1;
    else if(b<u.start)l=m+1;
    else return b>=u.end;
  }
  return false;
}
export function resumeUnit(j:Pick<JourneyState,'cursor'|'covered'>):ReadingUnit{
  return (j.cursor&&readingAtOrder(j.cursor.order))??readings().find(u=>!isRead(j,u))??readings()[0];
}
export const cursorFor=(u:ReadingUnit):Cursor=>({id:u.id,line:u.first,order:u.start,offset:0});
export function openUnit(s:State,u:ReadingUnit,random:boolean,anchor?:Cursor){
  const j=journeys(s),key=random?'random':'cursor';
  const old=j[key],point=anchor??(old?.id===u.id?old:cursorFor(u));
  return changeJourney(s,{[key]:point,...(random?{}:{views:{...j.views,passages:{...j.views.passages,selected:u.id,anchor:u.id,composition:u.composition,section:u.section,offset:0}}})});
}
export function recordPick(s:State,id:string){
  return changeJourney(s,{recent:[id,...journeys(s).recent.filter(k=>k!==id)].slice(0,12)});
}
export function completeUnit(s:State,u:ReadingUnit,random:boolean){
  const j=journeys(s);
  if(j[random?'random':'cursor']?.id!==u.id)return {state:s};
  const covered=union([...j.covered,[u.start,u.end]]);
  const next=random?undefined:readings().find(x=>x.start>u.end&&!isRead(j,x));
  let state=changeJourney(s,{covered,...(random?{random:undefined}:{})});
  if(next)state=openUnit(state,next,false,cursorFor(next));
  return {state,next};
}
export function draw(j:JourneyState,scope?:string,reread=false,rng=Math.random,all=readings()){
  const pool=scope?all.filter(u=>u.composition===scope||u.section===scope):all;
  if(!pool.length)return {reason:'empty' as const};
  const eligible=reread?pool:pool.filter(u=>!isRead(j,u));
  if(!eligible.length)return {reason:'exhausted' as const};
  const fresh=eligible.filter(u=>!j.recent.includes(u.id));
  const picks=fresh.length?fresh:eligible.length>1?eligible.filter(u=>u.id!==j.recent[0]):eligible;
  return {unit:picks[Math.floor(rng()*picks.length)]};
}
