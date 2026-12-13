import type { Exercise, Locale, Stage, Variant } from '../../shared/v1';
import { ask, option } from '../choices';

// The three texts share an answer key. A single string is a Gurmukhi excerpt.
type Text = [en:string, hi:string, pa:string];
type Choice = [id:string, text:Text|string, feedback:Text];
type Question = [prompt:Text, correctId:string, first:Choice, second:Choice, ...more:Choice[]];

interface Study {
  stage:Stage;
  title:Text;
  goal:Text;
  misconception:Text;
  scene:Text;
  explanation:Text;
  words:Question;
  reading?:Question;
  application?:Question;
  recall:Question;
  reflection:Text;
}

const languages:Locale[] = ['en','hi','pa'];
export function study(s:Study):Variant[] {
  return languages.map((locale,i)=>{
    const exercise = (kind:Exercise['kind'], [prompt,key,...choices]:Question) =>
      ask(kind,prompt[i],key,...choices.map(([id,value,feedback])=>
        option(id,typeof value==='string'?value:value[i],feedback[i])));
    const exercises = [exercise('words',s.words)];
    if (s.reading) exercises.push(exercise('reading',s.reading));
    if (s.application) exercises.push(exercise('application',s.application));
    return {
      stage:s.stage, locale, title:s.title[i], goal:s.goal[i], misconception:s.misconception[i],
      scene:s.scene[i], explanation:s.explanation[i], exercises,
      recall:exercise('recall',s.recall), reflection:s.reflection[i]
    };
  });
}
