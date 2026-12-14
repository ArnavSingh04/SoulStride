import { pilotLines } from '../shared/pilot';
import type { Corpus, Edition, Line, Passage, Prayer, Rights } from '../shared/v1';
import family from './data/family.json';
import restored from './data/restored.json';
import {prayerCatalog} from './prayers';
import { pageText } from './pages';
import { enrich } from './aids';
import { sectionTitle } from './titles';

// The application only consumes verified primary projections. No database,
// translation, narration, import utility or comparison files enter Metro.
const rights: Rights = { comparison:'allowed', editorial:'allowed', bundle:'allowed',
  offline:'allowed', publicRepo:'allowed', paid:'unknown' };
const sha256 = '517890c7e7c2f3dcef7f21b51d074a581b8eded4ebe14c504b84ea075ff16aeb';
const historical = {
  edition:'macauliffe-1909-1',
  attribution:'Max Arthur Macauliffe · The Sikh Religion (1909), I, p. 212',
  text:'Make association with men thine Ai Panth, and the conquest of thy heart the conquest of the world.'
};
const editions: Edition[] = [
  { id:'ss-japji-1', name:'Japji Sahib · SGGS 1–8',
    source:'Shabad OS 5.0.0-next.0 · SGPC Shabadaarth · JAPJ', sha256, rights, review:'verified' },
  { id:'ss-sggs-1', name:'Sri Guru Granth Sahib Ji',
    source:'Shabad OS 5.0.0-next.0 · SGPC Shabadaarth 2009–12 · SSA2', sha256, rights, review:'verified' },
  { id:'ss-dasam-1', name:'Sri Dasam Granth · Das Granthi',
    source:'Shabad OS 5.0.0-next.0 · SGPC Das Granthi 2014 · DGDG', sha256, rights, review:'verified' },
  { id:'ss-rhrs-1', name:'Shabad OS · Rehras Sahib (S.)',
    source:'Shabad OS 5.0.0-next.0 · RHRS · SGGS + Sri Dasam Granth', sha256, rights, review:'verified' },
  { id:'ss-nthb-1', name:'Panthic Ardas · Nitnem Te Hor Baniaa(n)',
    source:'Shabad OS 5.0.0-next.0 · SGPC, May 2017 · NTHB', sha256, rights, review:'verified' },
  { id:'ss-ards-1', name:'Shabad OS · Ardas',
    source:'Shabad OS 5.0.0-next.0 · ARDS · Sri Dasam Granth + Panthic Ardas', sha256, rights, review:'verified' },
  { id:historical.edition, name:historical.attribution,
    source:'https://en.wikisource.org/wiki/Page:The_Sikh_Religion,_its_gurus,_sacred_writings_and_authors_Vol_1.djvu/308',
    sha256:'18365e3baaae5b059a51ac1d9aa612df938e9fd9980d3d3fd45d4dbbaede465f', rights, review:'verified' },
];
export const sourceSections: Record<string, (string|number)[]> = family.sections;
const authors: Record<string, string> = {...family.authors,...restored.authors};
const pilot = new Map(pilotLines.map(l=>[l.id,l]));

export interface SourceLine extends Line {
  rawId:string;
  sectionId:string;
  groupId:string;
  /** Dasam rows have only a source page. Ardas NTHB supplies no page at all. */
  sourcePage?:number;
}

export function unpack(row:string):SourceLine {
  const [id, rawId, groupId, sectionId, writer, order, page, , original, roman, devanagari] = row.split('\t');
  const dasam = id.startsWith('dg.');
  const ardas = id.startsWith('ar.');
  const japji = id.startsWith('jp.');
  const cue = pilot.get(id);
  if (cue && original !== cue.original) throw new Error('Unverified reference '+id);
  return enrich<SourceLine>({
    id, rawId, groupId, sectionId, order:Number(order),
    edition:ardas?'ss-nthb-1':dasam?'ss-dasam-1':japji?'ss-japji-1':'ss-sggs-1',
    composition:ardas?'ardas':japji?'japji':sectionId==='3HWM'?'jaap':groupId,
    ...(ardas?{}:{sourcePage:Number(page)}),
    ...(dasam||ardas?{}:{ang:Number(page)}),
    author:ardas?authors[writer]:authors[writer]?authors[writer]+' Ji':'',
    // The converter emits a pipe for either danda. In the ARDS portion
    // these are all single dandas. Preserve that distinction for display.
    original, roman:ardas?roman.replace(/\|/g,'।'):cue?.roman ?? (roman || undefined), devanagari:devanagari || undefined,
    ...(id==='jp.292' ? {translations:{en:historical}} : {}),
    review:'verified'
  });
}

const lines = [...family.lines.split('\n'),...restored.lines.split('\n')].map(unpack);
export const prayerLines = new Map(lines.map(l=>[l.id,l]));
const sequences={...family.sequences,...restored.sequences};
const {JAPJ}=sequences;
const prayers:Prayer[]=prayerCatalog.map(({id,key,edition,title})=>({
  id,edition,complete:true,lineIds:sequences[key],title
}));

// The opening salok and final salok both end in ੧. Neither is pauri one.
const ends=JAPJ.map((id,i)=>/॥[੦-੯]+॥$/.test(prayerLines.get(id)!.original)?i+1:0).filter(Boolean);
const passages:Passage[]=ends.map((end,i)=>{
  const lineIds=JAPJ.slice(ends[i-1] ?? 0,end);
  if (i===0) return {id:'japji.opening',lineIds,title:{
    en:'Japji Sahib · Opening',hi:'जपुजी साहिब · आरंभ',pa:'ਜਪੁਜੀ ਸਾਹਿਬ · ਆਰੰਭ'}};
  if (i===39) return {id:'japji.salok',lineIds,title:{
    en:'Japji Sahib · Closing salok',hi:'जपुजी साहिब · अंतिम सलोक',pa:'ਜਪੁਜੀ ਸਾਹਿਬ · ਅੰਤਲਾ ਸਲੋਕ'}};
  return {id:'japji.'+i,lineIds,title:{
    en:'Japji Sahib · Pauri '+i,hi:'जपुजी साहिब · पौड़ी '+i,pa:'ਜਪੁਜੀ ਸਾਹਿਬ · ਪਉੜੀ '+i}};
});

// Reader order is authoritative. Reuse occurrences from the prayers without
// inferring scripture order or authorship from their position in a prayer.
export const courseSections=['C47D','3V9J','7DC2'] as const;
export const sectionByPassage=new Map<string,string>();
const courseLines=[...lines];
const numbers=new Map<string,number>();
for(let a=8;a<=13;a++){
  for(const row of pageText(a).split('\n')){
    const [id,,group,section]=row.split('\t',4);
    if(!courseSections.some(key=>key===section))continue;
    const passageId='group.'+group;
    if(passages[passages.length-1]?.id!==passageId){
      const n=(numbers.get(section)??0)+1;
      numbers.set(section,n);
      const label=sectionTitle(section,String(sourceSections[section][0]));
      sectionByPassage.set(passageId,section);
      passages.push({id:passageId,lineIds:[],title:{
        en:label.en+' · Shabad '+n,hi:label.hi+' · शबद '+n,pa:label.pa+' · ਸ਼ਬਦ '+n
      }});
    }
    passages[passages.length-1].lineIds.push(id);
    if(!prayerLines.has(id))courseLines.push(unpack(row));
  }
}
export const corpus: Corpus = { editions, lines:courseLines, passages, prayers };
