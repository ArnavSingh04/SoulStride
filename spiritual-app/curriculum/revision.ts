import {locales,type Objective, type Variant} from '../shared/v1';
import {task, vocabulary, type LessonVariant, type Study} from './v2/author';
import {editWording} from './v2/wording';
import {readable} from './v2/cues';
import {panch,panchScene,refrains} from './v2/refrains';
import {fellowship} from './v2/fellowship';
import {opening} from './v2/opening';
import {walk} from './v2/walk';
import {singing} from './v2/singing';
import {listening} from './v2/listening';
import {trust} from './v2/trust';
import {widening} from './v2/widening';
import {countless} from './v2/countless';
import {measure} from './v2/measure';
import {limits} from './v2/limits';
import {symbols} from './v2/symbols';
import {scales} from './v2/scales';
import {craft} from './v2/craft';
import {doorways} from './v2/doorways';
import {paper} from './v2/paper';
import {turning} from './v2/turning';
import {sopurakh} from './sopurakh';
import {sohila} from './sohila';
import {siree} from './siree';

// Authoring boundary. Build the new course from immutable 1.8.0 learning
// identities. Neither archived pack bytes nor downloaded lessons are mutated.
const studies:Record<string,Study>={...opening,...walk,...turning,...singing,...listening,...trust,...widening,...countless,...measure,...limits,...symbols,...scales,...craft,...doorways,'japji.12':paper};

function edition(o:Objective,old:Variant):LessonVariant {
  if(o.id==='japji.28')return fellowship(o,old);
  const v=editWording(o.id,readable(o.id,old));
  const resource=studies[o.id];
  if(!resource)throw Error('Missing revised study '+o.id);
  const {locale}=v;
  if(o.id==='japji.34'&&v.stage==='adult'){
    v.scene=panchScene[locales.indexOf(locale)];
    v.exercises=v.exercises.map(q=>q.id==='application'?task(o.id,locale,q.id,'application',panch):q);
  }
  const replacement=refrains[o.id+'.'+v.stage];
  const remaining=v.exercises.filter(q=>q.id!=='words').map(q=>
    replacement&&q.id==='reading'?task(o.id,locale,q.id,'reading',replacement):q);
  const focus=task(o.id,locale,'words','reading',resource.notice);
  const connect=task(o.id,locale,'connect','reading',resource.connect);
  const transfer=task(o.id,locale,'transfer','application',resource.transfer);
  const archived=o.variants.find(x=>x.stage===v.stage&&x.locale==='en')!.recall;
  const needsContext=archived.options.some(x=>/^[\u0a00-\u0a7f ।॥]+$/u.test(x.text));
  const recall=resource.recall&&needsContext?task(o.id,locale,'recall','recall',resource.recall):v.recall;
  return {...v,glossary:vocabulary(o.id,locale,resource.vocabulary),
    exercises:[focus,...remaining,connect,transfer],recall};
}

export function revise(objectives:Objective[]):Objective[]{
  return [...objectives.map(o=>({...o,variants:o.variants.map(v=>edition(o,v))})),...sopurakh,...sohila,...siree];
}
