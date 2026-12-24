import {locales, stages, type Locale, type Localized, type Objective, type Profile, type Stage, type Variant} from './v1';

import {checkTeaching,checkContinuity,type Focus,type Teaching} from './teaching';

// Distribution uses a new channel. The v1 pack and schema remain immutable.
export const projection = '5d53634c2fb4e2d0b7785088c841217158e3d17520ce8262958f6cef4756f55f';
export const maxSegmentBytes = 768 * 1024;
export const maxManifestBytes = 2 * 1024 * 1024;
export const windowWidth = 12;
export const groupSize = 6;
export const starter = 'japji.28';
export type ViewKey = `${Locale}.${Stage}`;
export const topics=['listen','trust','belong','praise','wonder','practice','courage','humble','giving','time','truth'] as const;
export type Topic=typeof topics[number];
export type Entry = Omit<Objective,'variants'|'quote'> & {
  titles: Record<ViewKey,string>;
  chapter: Localized;
  topic?: Topic; // Optional on editions published before 2.5.
  strand: string;
  batch: number;
  focus?:Focus;
};
export type Descriptor = {sha256:string; bytes:number};
export type CourseManifest = {
  schema:2; version:string; previous:string|null; sourceHash:string;
  review:'verified'; sourceIds:string[]; rights:{bundle:'allowed';offline:'allowed'};
  teaching?:Teaching;
  catalog:Entry[]; chunks:Record<string,Descriptor>;
};
export type Seed = {
  manifest:CourseManifest;
  digest:string;
  pages:Record<string,string>;
  first:Record<string,Variant[]>;
};
export type LessonBlock={schema:2; key:string; lessons:{id:string; variant:Variant}[]};
export type AngBlock={schema:2; key:string; pages:Record<string,string>};
export function viewKey(p:Profile):ViewKey { return `${p.locale}.${p.stage}`; }
export const lessonKey = (entry:Entry,p:Profile)=>'lesson.'+entry.batch+'.'+viewKey(p);
export const angStart = (a:number)=>1+Math.floor((a-1)/windowWidth)*windowWidth;
export const angKey = (a:number)=>'ang.'+angStart(a);
export const digestPattern=/^[0-9a-f]{64}$/;
// The major version names the channel a client asked for. Preview 120 and
// earlier accept only 2.x and never request a 3.x edition (see teachingMajor).
export const teachingMajor=3;
const edition=/^[23]\.\d{1,5}\.\d{1,5}$/;
export const editionRank=(s:string)=>s.split('.').reduce((n,part)=>n*100000+Number(part),0);
const id=/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,95}$/;
const sourceId=/^(?:jp\.\d{3}|sg\.\d{1,4}\.[A-Z0-9]+)$/;
const validText=(x:unknown):x is string=>typeof x==='string'&&!!x.trim()&&x.length<=4800&&!/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\ufffd]/.test(x);
const hidden=/[\u0a00-\u0a7f]/u;
function insist(value: unknown): asserts value { if(!value) throw Error('Incompatible content'); }
export function validateManifest(m:CourseManifest,prior?:CourseManifest) {
  insist(m?.schema===2 && m.sourceHash===projection && edition.test(m.version) &&
    (m.previous===null||edition.test(m.previous)&&m.previous!==m.version) &&
    m.review==='verified' && m.rights?.bundle==='allowed' && m.rights.offline==='allowed' &&
    m.sourceIds?.join(',')==='ss-japji-1,ss-sggs-1');
  insist(Array.isArray(m.catalog)&&m.catalog.length>=1&&m.catalog.length<=3000&&m.chunks);
  const needed=new Set<string>();
  for(let a=1;a<=1430;a+=windowWidth)needed.add(angKey(a));
  const seen=new Set<string>();
  const used=new Set<string>();
  for (const [i,e] of m.catalog.entries()){
    insist(e && id.test(e.id) && !seen.has(e.id) && id.test(e.strand) && id.test(e.passageId) &&
      Number.isInteger(e.ang)&&e.ang>=1&&e.ang<=1430&&validText(e.author)&&
      Number.isFinite(e.order)&&(!i||e.order>m.catalog[i-1].order)&&
      Array.isArray(e.prerequisites)&&e.prerequisites.every(k=>seen.has(k))&&
      Array.isArray(e.lineIds)&&e.lineIds.length>0&&e.lineIds.length<=400&&e.batch===Math.floor(i/groupSize));
    insist(e.topic===undefined||topics.includes(e.topic));
    insist(Boolean(m.teaching)===Boolean(e.focus));
    for(const key of e.lineIds){insist(sourceId.test(key)&&(m.teaching||!used.has(key)));used.add(key);}
    for(const locale of locales){
      insist(validText(e.chapter?.[locale])&&(locale==='pa'||!hidden.test(e.chapter[locale])));
      for(const stage of stages){
        const p={locale,stage};
        const title=e.titles?.[viewKey(p)];
        insist(validText(title)&&(locale==='pa'||!hidden.test(title)));
        needed.add(lessonKey(e,p));
      }
    }
    seen.add(e.id);
  }
  insist(seen.has(starter)&&Object.keys(m.chunks).length===needed.size);
  for (const key of needed) {
    const d=m.chunks[key];
    insist(d && digestPattern.test(d.sha256)&&Number.isSafeInteger(d.bytes)&&d.bytes>0&&d.bytes<=maxSegmentBytes);
  }
  checkTeaching(m,sourceId);
  if(prior){
    const rollback=prior.previous===m.version;
    insist(rollback||editionRank(m.version)>=editionRank(prior.version));
    if(prior.teaching||m.teaching)checkContinuity(m,prior,rollback);
    else{
      const old=new Map(prior.catalog.map(e=>[e.id,e]));
      if(!rollback)insist(prior.catalog.every(e=>seen.has(e.id)));
      for(const entry of m.catalog){
        const ref=old.get(entry.id);
        if(ref)insist(ref.passageId===entry.passageId&&ref.lineIds.join('|')===entry.lineIds.join('|'));
      }
    }
    for(let a=1;a<=1430;a+=windowWidth)insist(m.chunks[angKey(a)].sha256===prior.chunks[angKey(a)].sha256);
  }
  return m;
}
export function validateBlock(b:LessonBlock,entries:Entry[],p:Profile) {
  insist(b?.schema===2&&entries.length&&b.key===lessonKey(entries[0],p)&&b.lessons?.length===entries.length);
  for(const [i,item] of b.lessons.entries()){
    const v=item.variant;
    insist(item.id===entries[i].id&&v?.locale===p.locale&&v.stage===p.stage&&v.title===entries[i].titles[viewKey(p)]);
    insist([v.title,v.scene,v.explanation,v.goal,v.misconception,v.reflection].every(validText));
    insist(p.locale==='pa'||!hidden.test(JSON.stringify(v)));
    insist(Array.isArray(v.exercises)&&v.exercises.length>=(entries[i].focus?1:2)&&v.exercises.length<=12);
    insist(v.beforeReading===undefined||entries[i].focus&&v.beforeReading===true&&v.exercises.length>1);
    insist(v.pause===undefined||entries[i].focus&&!v.beforeReading&&validText(v.pause.prompt)&&
      Array.isArray(v.pause.choices)&&v.pause.choices.length>=2&&v.pause.choices.length<=4&&
      v.pause.choices.every(o=>validText(o.text)&&validText(o.response))&&
      new Set(v.pause.choices.map(o=>o.text)).size===v.pause.choices.length);
    const ids=new Set<string>();
    for(const q of [...v.exercises,v.recall]){
      insist(q&&id.test(q.id)&&!ids.has(q.id)&&validText(q.prompt)&&Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=8);
      insist(q.situation===undefined||entries[i].focus&&validText(q.situation));
      insist(q===v.recall?q.kind==='recall':['reading','application','words'].includes(q.kind));
      ids.add(q.id);
      insist(q.options.every(o=>id.test(o.id)&&validText(o.text)&&validText(o.feedback)));
      insist(new Set(q.options.map(o=>o.id)).size===q.options.length&&q.options.some(o=>o.id===q.correctId));
      insist(new Set(q.options.map(o=>o.text.toLowerCase().normalize('NFC').trim().replace(/\s+/g,' '))).size===q.options.length);
    }
    insist(!v.glossary||Array.isArray(v.glossary)&&v.glossary.every(g=>id.test(g.conceptId)&&validText(g.term)&&validText(g.meaning)));
  }
  return b;
}
export function validateAngs(block:AngBlock,start:number){
  insist(block?.schema===2&&block.key===angKey(start)&&block.pages&&
    Object.keys(block.pages).length===Math.min(windowWidth,1431-start));
  let prior=0;
  for(let a=start;a<Math.min(start+windowWidth,1431);a++){
    const page=block.pages[a];
    insist(typeof page==='string'&&page.length>0);
    for(const row of page.split('\n')){
      const [line,,,,,seq,number,,original]=row.split('\t');
      insist(sourceId.test(line)&&Number(number)===a&&Number.isInteger(Number(seq))&&(!prior||Number(seq)===prior+1)&&validText(original));
      prior=Number(seq);
    }
  }
  return block;
}
