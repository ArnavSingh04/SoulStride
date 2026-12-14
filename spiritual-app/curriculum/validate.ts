import type {Focus} from '../shared/teaching';
import { pilotLines } from '../shared/pilot';
import { eligible, locales, schema, stages } from '../shared/v1';
import type { Corpus, Exercise, Line, Objective, Pack, Passage, Variant } from '../shared/v1';

type Reference = Pick<Passage, 'id' | 'lineIds'>;
const references:Reference[] = [
  { id:'japji.opening', lineIds:['jp.001','jp.002','jp.003','jp.004'] },
  { id:'japji.28', lineIds:['jp.292'] }
];

const text = (s:unknown): s is string => typeof s === 'string' && s.trim().length > 0
  && !/[\u0000-\u0008\u000b-\u001f\u007f\u200b\u202a-\u202e\u2066-\u2069\ufffd\ud800-\udfff]/u.test(s);
const strings = (a:unknown): a is string[] => Array.isArray(a) && a.every(text);
const unique = (xs:unknown[]) => new Set(xs).size === xs.length;
const id = (s:unknown):s is string => text(s) && /^[a-zA-Z0-9][a-zA-Z0-9._:-]*$/.test(s);
const compare = (s:string) => s.trim().normalize('NFC').toLowerCase().replace(/\s+/g, ' ');
const language = { en:/[a-z]/i, hi:/[\u0904-\u0939]/, pa:/[\u0a05-\u0a39]/ };
const prose = ['title','scene','explanation','goal','misconception','reflection'] as const;

// Keep source display bytes intact. Normalisation is only for duplicate detection.
export function preservesAnswers(before:Exercise, after:Exercise):boolean {
  return before.id === after.id && before.correctId === after.correctId
    && before.options.length === after.options.length
    && unique(after.options.map(o=>o.id))
    && after.options.some(o=>o.id === before.correctId)
    && before.options.every(o=>after.options.some(t=>
      o.id === t.id && o.text === t.text && o.feedback === t.feedback));
}

function inspectExercise(q:Exercise, recall:boolean, v:Variant, quote:string, issue:(s:string)=>void){
  if (!q || !id(q.id) || !id(q.correctId) || !text(q.prompt)
    || !(recall ? q.kind === 'recall' : ['words','reading','application'].includes(q.kind))) {
    issue('invalid exercise or recall');
    return;
  }
  if (!language[v.locale].test(q.prompt)) issue(q.id+' prompt language');
  if (!Array.isArray(q.options) || q.options.length < 2 || q.options.some(o=>
    !o || !id(o.id) || !text(o.text) || !text(o.feedback))) {
    issue(q.id+' needs at least two complete options');
    return;
  }
  if (!unique(q.options.map(o=>o.id)) || !unique(q.options.map(o=>compare(o.text)))) issue(q.id+' duplicate option');
  if (!unique(q.options.map(o=>compare(o.feedback)))) issue(q.id+' repeated feedback');
  if (q.options.some(o=>!language[v.locale].test(o.feedback))) issue(q.id+' feedback language');
  if (q.kind==='words' && q.options.some(o=>!quote.includes(o.text))) issue('words outside quotation');
  if (!preservesAnswers(q,{...q,options:[...q.options].reverse()})) issue(q.id+' answer ID or shuffle');
  return q.options.findIndex(o=>o.id === q.correctId);
}

export function validateObjectives(
  objectives:Objective[], lines:Line[]=pilotLines, passages:Reference[]=references,
  teaching?:ReadonlyMap<string,Focus>
):string[] {
  if (!Array.isArray(objectives) || !objectives.length) return ['empty objectives'];
  const errors:string[]=[];
  const lookup = new Map(lines.map(l=>[l.id,l]));
  const lookupPassage = new Map(passages.map(p=>[p.id,p]));
  if (lines.length !== lookup.size || passages.length !== lookupPassage.size) errors.push('duplicate source ID');
  const seen = new Set<string>();
  const seenText = new Map<string,string>();
  const orders = new Set<number>();
  for (const objective of objectives) {
    if (!objective || !id(objective.id) || !id(objective.passageId)
      || !Number.isFinite(objective.order) || !Number.isInteger(objective.ang)
      || objective.ang<1 || objective.ang>1430 || !text(objective.author) || !text(objective.quote)
      || !strings(objective.lineIds) || !objective.lineIds.length || !unique(objective.lineIds)
      || !strings(objective.prerequisites) || !unique(objective.prerequisites)
      || !Array.isArray(objective.variants)) {
      errors.push('invalid objective schema');
      continue;
    }
    const report=(msg:string)=>errors.push(objective.id+' '+msg);
    if (seen.has(objective.id) || orders.has(objective.order)) report('duplicate objective or order');
    if (objective.prerequisites.some(key=>!seen.has(key))) report('unmet prerequisite');
    seen.add(objective.id);
    orders.add(objective.order);
    const passage=lookupPassage.get(objective.passageId);
    const cited=objective.lineIds.map(key=>lookup.get(key));
    const focus=teaching?.get(objective.id);
    if(teaching){
      if(!focus||!passage?.lineIds.includes(objective.lineIds[0])||
        focus.spans.flat().join('|')!==objective.lineIds.join('|')||
        focus.spans.some(span=>!span.length||span.some((key,i)=>!focus.context.includes(key)||
          (i>0&&lookup.get(key)?.order!==(lookup.get(span[i-1])?.order??0)+1))))report('passage or line order');
    }else if (!passage || !strings(passage.lineIds) || !unique(passage.lineIds)
      || objective.lineIds.some((key,i,all)=> !passage.lineIds.includes(key)
        || (i>0 && passage.lineIds.indexOf(key) !== passage.lineIds.indexOf(all[i-1])+1))) {
      report('passage or line order');
    }
    if (cited.some(l=>!l || l.review!=='verified' || !text(l.original))) report('missing or unverified line');
    if (cited.map(l=>l?.original).join('\n')!==objective.quote) report('quotation mismatch');
    if (cited.some(l=>l?.author!==objective.author) || cited[0]?.ang!==objective.ang) report('author or Ang mismatch');
    const profiles = new Set<string>();
    const positions:number[]=[];
    for (const v of objective.variants) {
      if (!v || !locales.includes(v.locale) || !stages.includes(v.stage)) { report('unknown profile'); continue; }
      const profile=v.locale+'.'+v.stage;
      const issue=(msg:string)=>report(profile+' '+msg);
      if (profiles.has(profile)) issue('duplicate profile');
      profiles.add(profile);
      for (const key of prose) {
        if (!text(v[key]) || !language[v.locale].test(v[key])) { issue('invalid '+key); continue; }
        if (key==='title' || key==='goal' || key==='misconception') continue;
        const str=compare(v[key]);
        if (seenText.has(str)) issue('repeated '+key+' from '+seenText.get(str));
        else seenText.set(str,objective.id+' '+profile);
      }
      if (!Array.isArray(v.exercises) || !v.exercises.length) { issue('missing exercises'); continue; }
      if (!unique([...v.exercises,v.recall].map(q=>q?.id))) issue('duplicate exercise ID');
      for (const q of v.exercises) {
        const position=inspectExercise(q,false,v,objective.quote,issue);
        if (position!==undefined) positions.push(position);
      }
      const recall=inspectExercise(v.recall,true,v,objective.quote,issue);
      if (recall!==undefined) positions.push(recall);
    }
    if (profiles.size!==locales.length*stages.length) report('missing variants');
    if (positions.length>=12 && [...new Set(positions)].some(n=>
      positions.filter(i=>n===i).length/positions.length>0.85)) report('extreme answer-position bias');
  }
  return errors;
}

// Trusted corpus is supplied by the host, never by a downloaded lesson pack.
export function validatePack(pack:Pack, corpus:Corpus, teaching?:ReadonlyMap<string,Focus>):string[] {
  if (!pack || pack.schema!==schema || !text(pack.version) || pack.review!=='verified'
      || !(pack.previous===null || (text(pack.previous) && pack.previous!==pack.version))
      || !strings(pack.sourceIds) || !pack.sourceIds.length || !unique(pack.sourceIds)
      || pack.rights?.bundle!=='allowed' || pack.rights.offline!=='allowed') return ['pack schema, review or rights'];
  const errors=validateObjectives(pack.objectives,corpus.lines,corpus.passages,teaching);
  if (errors.length) return errors;
  const lines=new Map(corpus.lines.map(l=>[l.id,l]));
  for (const obj of pack.objectives) {
    for (const ref of obj.lineIds) {
      const line=lines.get(ref);
      if (!line || !pack.sourceIds.includes(line.edition) || !eligible(line,corpus.editions))
        errors.push(ref+' not cleared for this pack');
    }
  }
  return errors;
}
