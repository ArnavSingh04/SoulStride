import type {Locale,Variant} from '../shared/v1';
import {starter,viewKey,type Entry,type Topic} from '../shared/v2';
import {wallClock} from './calendar';
import {localDay,profile,reviewQueue,start,type State,type Step} from './model';

export const titleForLesson=(entry:Entry,s:State)=>entry.titles[viewKey(profile(s))];
export const strandTitle=(entry:Entry,lang:Locale)=>entry.chapter[lang].split(' · ')[0];
export function pathway(entries:Entry[],strand?:string) {
  // Pauri 28 is a single familiar doorway, with the very same completion
  // used when we reach its place in the source order.
  const short=entries.filter(e=>!strand||e.strand===strand);
  const first=short.find(e=>e.id===starter);
  return first?[first,...short.filter(e=>e!==first)]:short;
}
export function unmet(s:State,entries:Entry[],e:Entry){
  return entries.filter(x=>x.strand===e.strand&&e.prerequisites.includes(x.id)&&!s.done[x.id]);
}
export function available(s:State,entries:Entry[],e:Entry){
  return !!s.done[e.id]||!unmet(s,entries,e).length;
}
export type Plan={entry:Entry;review:boolean;again:boolean;resume:boolean;reviewId?:string;reviewTurn?:number};
export const matchesStory=(e:Entry,id:string)=>e.id===id||!!e.focus?.origins.includes(id);
const waiting=(s:State,e:Entry)=>[e.id,...(e.focus?.origins??[]).filter(k=>k!==e.id)]
  .map(k=>s.parked?.[k+'/study']).find(Boolean);

// Keep real completions and all old review clocks under their original IDs.
// A partial predecessor can open the combined story. It never confers
// automatic mastery of that story. Never emit a synthetic completion.
export function startStory(s:State,{entry,review,reviewId,again,reviewTurn}:Plan):State{
  if(review){
    const id=reviewId&&matchesStory(entry,reviewId)?reviewId:entry.id;
    const state=start(s,{id},true,again);
    if(reviewTurn===undefined||state===s||s.parked?.[id+'/review']||!state.step)return state;
    return {...state,step:{...state.step,reviewTurn}};
  }
  const old=s.step&&!s.step.review&&!s.step.practice&&matchesStory(entry,s.step.id)?s.step:waiting(s,entry);
  if(again&&!old)return start(s,entry,false,true);
  const state=start(s,entry);
  if(!old||old.id===entry.id)return state;
  const parked={...state.parked};
  delete parked[old.id+'/study'];
  return {...state,parked,step:{...old,id:entry.id,choice:undefined,checked:false,revision:undefined}};
}

// The player always resolves the saved question before reading a selection.
// When a task has gone away, restart at the source or the opening moment.
// Never apply the old index, option or end screen to a replacement question.
export function alignStep(v:Variant,step:Step,revision:string):Step{
  const active=step.review||step.revisit?practiceTask(v,step):v.exercises[step.index-1];
  if(step.revision===revision&&(!step.questionId||step.questionId===active?.id)&&
    (!step.choice||step.questionId===active?.id&&active?.options.some(o=>o.id===step.choice)))return step;
  const stable=v.exercises.findIndex(q=>q.id===step.questionId);
  const safe={...step,choice:undefined,checked:false,revision,missed:step.missed.filter(id=>v.exercises.some(q=>q.id===id))};
  if(step.review)return {...safe,screen:1,questionId:practiceTask(v,step).id};
  if(stable>=0){
    const moved={...safe,index:stable+1,insight:false,revisit:false,recap:false};
    return {...moved,screen:sceneNumber(v,moved).current};
  }
  // With no matching task we cannot assume they know the new situation.
  // This covers old recaps as well as an edition or stage switch.
  return {...safe,index:0,screen:1,questionId:undefined,recap:false,revisit:false,insight:false};
}
// A story and the reading precede question one. A missed question prompts a
// repeat just before the last screen. A scheduled review has a single prompt.
export function resumeNumber(s:State,plan:Plan,revision?:string){
  if(!plan.resume||plan.review)return;
  const id=plan.entry.id;
  const step=s.step&&matchesStory(plan.entry,s.step.id)&&!s.step.review&&!s.step.practice?s.step:waiting(s,plan.entry);
  if(revision&&step?.revision!==revision)return;
  if(step?.id!==id)return 1;
  if(step.screen)return step.screen;
  if(!step.index)return step.insight?2:1;
  return step.index+(step.revisit?1:2);
}
export function recommend(s:State,entries:Entry[],strand=s.strand,today=localDay(wallClock())):Plan{
  const ordered=pathway(entries,strand);
  const choices=ordered.length?ordered:pathway(entries);
  const step=s.step;
  const open=step&&!step.practice&&choices.find(e=>matchesStory(e,step.id));
  if(open)return {entry:open,review:step.review,again:false,resume:true,
    ...(step.review&&step.id!==open.id?{reviewId:step.id}:{})};
  // Two older clocks can now point to one story. Offer other due
  // stories in between, then rotate its prompts starting from today's
  // first round. This changes the question only, never the saved clock.
  let other:Plan|undefined;
  for(const id of reviewQueue(s,today)){
    const due=choices.find(e=>matchesStory(e,id));
    if(!due)continue;
    const plan={entry:due,review:true,again:false,resume:!!s.parked?.[id+'/review'],
      ...(id!==due.id?{reviewId:id}:{})};
    const recent=(due.focus?.origins??[]).filter(k=>k!==id).map(k=>s.done[k])
      .filter(x=>x?.reviewed&&localDay(wallClock(new Date(x.reviewed)))===today)
      .sort((a,b)=>a.reviewed!.localeCompare(b.reviewed!));
    if(!recent.length||plan.resume)return plan;
    other??={...plan,reviewTurn:(recent[0].round??1)-1+recent.length};
  }
  if(other)return other;
  const next=choices.find(e=>waiting(s,e)||!s.done[e.id]&&available(s,entries,e));
  if(next)return {entry:next,review:false,again:false,resume:!!waiting(s,next)};
  return {entry:choices.at(-1)!,review:false,again:true,resume:false};
}
// Keep old editions usable after an explicit channel rollback. Later lessons
// carry an editor's classification and don't rely on their numeric prefix.
export function theme(entry:Entry):Topic{
  if(entry.topic)return entry.topic;
  if(/^japji\.(8|9|10|11)$/.test(entry.id))return 'listen';
  if(/^japji\.(12|13|14|15)$/.test(entry.id)||entry.id.includes('fear'))return 'trust';
  if(/^(japji\.(28|29|salok)|sopurakh\.1)$/.test(entry.id))return 'belong';
  if(/^(sodar\.|japji\.(3\.|27|32)|sopurakh\.1\.praise)/.test(entry.id))return 'praise';
  if(/^japji\.(16|17|18|19|2[1-6]|3[0145678])/.test(entry.id))return 'wonder';
  return 'practice';
}
// Search across a chapter's punctuation and accept the number keys on
// Hindi and Punjabi keyboards. Preserve vowel signs in both scripts.
export function studyKey(text:string){
  return text.normalize('NFC').toLowerCase()
    .replace(/[०-९੦-੯]/g,d=>String(d.charCodeAt(0)-(d<'੦'?0x966:0xa66)))
    .replace(/[\s·'’.,:–—-]+/gu,'');
}
export function nextStep(v:Variant,step:Step){
  if(step.review||step.revisit)return 0;
  if(step.recap)return v.exercises.length+1;
  const stable=step.questionId?v.exercises.findIndex(q=>q.id===step.questionId):-1;
  return stable>=0?stable+1:Math.max(0,Math.min(v.exercises.length+1,step.index));
}
export function practiceTask(v:Variant,step:Step){
  if(step.revisit)return v.exercises.find(q=>step.missed.includes(q.id))??v.recall;
  const round=step.reviewTurn??step.repeat??0;
  return round%2===0?v.recall:v.exercises[Math.floor(round/2)%v.exercises.length];
}

// Derive the progress label and the next persisted position from the same
// state machine. In particular, reading can follow the first decision.
export function sceneNumber(v:Variant,step:Step){
  if(step.review)return {current:1,total:1};
  const count=v.exercises.length;
  const index=nextStep(v,step);
  const total=count+3+(step.missed.length?1:0);
  const current=step.revisit?total-1:index===count+1?total:
    !index?(step.insight?(v.beforeReading?3:2):1):v.beforeReading&&index===1?2:index+2;
  return {total,current};
}
export function advanceStory(v:Variant,step:Step):Step{
  const index=nextStep(v,step),count=v.exercises.length;
  const next={...step,choice:undefined,checked:false,questionId:undefined,insight:false,recap:false,revisit:false};
  let dest:Step;
  if(!step.revisit&&((!index&&!step.insight&&!v.beforeReading)||(index===1&&v.beforeReading))){
    dest={...next,index:0,insight:true};
  }else if(!step.revisit&&index===count&&step.missed.length){
    dest={...next,index:count+1,revisit:true,questionId:practiceTask(v,{...step,revisit:true}).id};
  }else{
    const i=step.revisit?count+1:!index&&step.insight&&v.beforeReading?2:index+1;
    dest={...next,index:i,questionId:v.exercises[i-1]?.id,recap:i===count+1};
  }
  return {...dest,screen:sceneNumber(v,dest).current};
}
