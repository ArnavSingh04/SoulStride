import type {Locale,Variant} from '../shared/v1';
import {starter,viewKey,type Entry,type Topic} from '../shared/v2';
import {profile,reviewQueue,type State,type Step} from './model';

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
export type Plan={entry:Entry;review:boolean;again:boolean;resume:boolean};
// A story and the reading precede question one. A missed question prompts a
// repeat just before the last screen. A scheduled review has a single prompt.
export function resumeNumber(s:State,plan:Plan){
  if(!plan.resume||plan.review)return;
  const id=plan.entry.id;
  const step=s.step?.id===id&&!s.step.review&&!s.step.practice?s.step:s.parked?.[id+'/study'];
  if(!step)return;
  if(!step.index)return step.insight?2:1;
  return step.index+(step.revisit?1:2);
}
export function recommend(s:State,entries:Entry[],strand=s.strand,today?:string):Plan{
  const ordered=pathway(entries,strand);
  const choices=ordered.length?ordered:pathway(entries);
  const step=s.step;
  const open=step&&!step.practice&&choices.find(e=>e.id===step.id);
  if(open)return {entry:open,review:step.review,again:false,resume:true};
  const due=reviewQueue(s,today).map(id=>choices.find(e=>e.id===id)).find(Boolean);
  if(due)return {entry:due,review:true,again:false,resume:!!s.parked?.[due.id+'/review']};
  const next=choices.find(e=>!s.done[e.id]&&available(s,entries,e));
  if(next)return {entry:next,review:false,again:false,resume:!!s.parked?.[next.id+'/study']};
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
  if(step.revisit)return v.recall;
  const round=step.repeat??0;
  return round%2===0?v.recall:v.exercises[Math.floor(round/2)%v.exercises.length];
}
