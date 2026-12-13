import {locales, stages, type Exercise, type Locale, type Objective, type Stage, type Variant} from '../../shared/v1';
import {courseCorpus} from './extended';

// Authoring only. The release projects this parallel text into one language and
// stage at a time. All prompts, responses and rationales are written here.
export type T = [en:string, hi:string, pa:string];
export type Entry = [key:string, label:T, meaning:T];
export type Answer = [id:string, text:T, feedback:T];
export type Activity = [prompt:T, answerId:string, first:Answer, second:Answer, ...others:Answer[]];
export interface Study {
  vocabulary:Entry[];
  notice:Activity;
  connect:Activity;
  transfer:Activity;
  recall?:Activity;
}
export interface Scene {
  title:T;
  scene:T;
  explanation:T;
  decision:Activity;
  reflection:T;
  recall?:Activity;
}
export interface Chapter extends Study {
  id:string;
  order:number;
  passage:string;
  first:string;
  last:string;
  after:string[];
  goal:T;
  misconception:T;
  stories:Record<Stage, Scene>;
}
export type ReadingNote = {conceptId:string; term:string; meaning:string};
export type LessonVariant = Variant & {glossary:ReadingNote[]};

export function task(objective:string, locale:Locale, id:string, kind:Exercise['kind'], activity:Activity):Exercise {
  const [prompt, correctId, ...options]=activity;
  const i=locales.indexOf(locale);
  return {id,kind,prompt:prompt[i],correctId,options:options.map(([key,text,feedback])=>({
    id:key,text:text[i],feedback:feedback[i],conceptId:objective+'.'+id+'.'+key
  }))};
}

export function vocabulary(id:string,locale:Locale,entries:Entry[]):ReadingNote[] {
  const i=locales.indexOf(locale);
  return entries.map(([key,label,meaning])=>({conceptId:id+'.'+key,term:label[i],meaning:meaning[i]}));
}

export function chapter(c:Chapter):Objective {
  const corpus=courseCorpus();
  const passage=corpus.passages.find(p=>p.id===c.passage);
  const start=passage?.lineIds.indexOf(c.first)??-1,end=passage?.lineIds.indexOf(c.last)??-1;
  if(!passage||start<0||end<start)throw Error('Unknown passage or reversed span '+c.id);
  const lineIds=passage.lineIds.slice(start,end+1);
  const lines=lineIds.map(id=>corpus.lines.find(l=>l.id===id)!);
  const variants=stages.flatMap(stage=>locales.map((locale,i):LessonVariant=>{
    const story=c.stories[stage];
    const later=story.recall??c.recall;
    if(!later)throw Error('Missing recall '+c.id+' '+stage);
    return {locale,stage,title:story.title[i],scene:story.scene[i],explanation:story.explanation[i],
      goal:c.goal[i],misconception:c.misconception[i],reflection:story.reflection[i],
      glossary:vocabulary(c.id,locale,c.vocabulary),
      exercises:[
        task(c.id,locale,'notice','reading',c.notice),
        task(c.id,locale,'decision','application',story.decision),
        task(c.id,locale,'connect','reading',c.connect),
        task(c.id,locale,'transfer','application',c.transfer)
      ],recall:task(c.id,locale,'recall','recall',later)};
  }));
  return {id:c.id,order:c.order,passageId:passage.id,lineIds,author:lines[0].author,ang:lines[0].ang!,
    quote:lines.map(l=>l.original).join('\n'),prerequisites:c.after,variants};
}
