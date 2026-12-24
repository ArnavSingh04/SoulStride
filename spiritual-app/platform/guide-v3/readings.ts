// Contextual readings for Guide index schema 3. Built offline from checked,
// rights-cleared project material only:
//   aid     SoulStride trilingual reading aids (sources/aids), chunked by stanza
//   course  checked course insights (curriculum/life units: movement, insight,
//           tension, change, caution, misconception)
//   focus   the 64 reviewed interpretation notes already in index schema 2
//   note    contextual notes for whole saloks and stanzas (sources/guide)
//   unit    Ang 100 decision-map insights (curriculum/ang100/units), when present
// Every reading is bound to an exact witness occurrence. Readings are
// interpretation, never quotation. `concerns` are search hints only.
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import type {Catalogue,Occurrence} from '../guide-v2/catalogue';
import {focusFor} from '../guide-v2/notes';
import {terms} from '../guide-v2/terms';
import {inputDigest} from '../guide-v2/titan';
import {published,type Source} from '../indexer';
import {NOTE_EDITION,validateNotes,type NoteFile} from './notes';

export type Lang='en'|'hi'|'pa';
export type Reading={
  id:string;lang:Lang;layer:'aid'|'course'|'focus'|'note'|'unit';source:string;passage:string;
  first_seq:number;last_seq:number;witness:string;witness_seq:number;author:string;ang:number;
  reading:string;concerns:string;cautions:string;tags:string[];terms:string[];input:string;input_hash:string;
};

// Automatic false-friend tags. Devotional imagery of the soul-bride and the
// Beloved must never be read as a statement about a human relationship.
const brideRoman=/\b(?:pir|pire|piru|piraa|kant|kanth|sohaag\w*|suhaag\w*|dohaag\w*|duhaag\w*|bhataar\w*|kaaman\w*|kaaman|sohaagan\w*|naaree|naar|sejai|sej)\b/u;
const separationRoman=/\b(?:vichhu\w*|vichhorr\w*|vechhorr\w*|vijog\w*|bijog\w*|birah\w*|biraho\w*|dohaag\w*|duhaag\w*|dohaagan\w*|paradesee|vichhurr\w*)\b/u;
const brideEnglish=/\b(?:bride|soul-bride|husband lord|husband|beloved|spouse|groom|bridal)\b/iu;
const separationEnglish=/\b(?:separat\w*|parted|parting|apart|longing|estranged|abroad|far away|forsaken|deserted)\b/iu;
const deathRoman=/\b(?:jam|jamakaal|jamdoot\w*|jamakankar|kaal)\b/u;
const deathEnglish=/\b(?:death|die|dies|dying|messenger of death|jam|grave|funeral|cremat\w*)\b/iu;
export function imageryTags(lines:Occurrence[],english:string){
  const roman=lines.map(l=>l.roman.toLowerCase()).join(' ');
  const tags=new Set<string>();
  const bride=brideRoman.test(roman)||brideEnglish.test(english);
  if(bride)tags.add('bride-imagery');
  if(separationRoman.test(roman)||bride&&separationEnglish.test(english))tags.add('devotional-separation');
  if(deathRoman.test(roman)||deathEnglish.test(english))tags.add('death-imagery');
  return [...tags];
}
const autoCaution=(tags:string[])=>[
  tags.includes('devotional-separation')||tags.includes('bride-imagery')?
    'Bride and Beloved imagery speaks of the soul and the Divine. Do not apply it to a human romance, breakup or marriage.':'',
  tags.includes('death-imagery')?'Death imagery here is spiritual reflection, never a threat, prediction or comment on someone who has died.':''
].filter(Boolean).join(' ');

type Meanings={meanings?:Partial<Record<Lang,{text:string}>>};
const verseEnd=/॥[੦-੯]+॥\s*$/u;
const maxChunk=12;

// Split a passage into stanza-sized chunks on numbered verse endings.
export function stanzas(rows:Occurrence[]):Occurrence[][]{
  const out:Occurrence[][]=[];
  let current:Occurrence[]=[];
  for(const row of rows){
    current.push(row);
    if(verseEnd.test(row.original)&&current.some(r=>!r.heading)||current.length>=maxChunk){out.push(current);current=[];}
  }
  if(current.length){
    if(out.length&&current.every(r=>r.heading||r.rahao))out[out.length-1].push(...current);
    else out.push(current);
  }
  return out.filter(chunk=>chunk.some(r=>!r.heading));
}

function make(base:Omit<Reading,'terms'|'input'|'input_hash'>):Reading{
  const input=[base.reading,base.concerns].filter(Boolean).join('\n');
  return {...base,terms:terms([base.reading,base.concerns].join(' ')),input,input_hash:inputDigest(input)};
}

function aids(c:Catalogue,s:Source):Reading[]{
  const out:Reading[]=[];
  for(const [passage,rows] of c.groups){
    const meaning=(r:Occurrence,lang:Lang)=>((s.lineById(r.id) as Meanings|undefined)?.meanings?.[lang]?.text??'').trim();
    if(!rows.some(r=>meaning(r,'en')))continue;
    const rahao=rows.filter(r=>r.rahao&&meaning(r,'en'));
    for(const [n,chunk] of stanzas(rows).entries()){
      const body=chunk.filter(r=>!r.heading&&meaning(r,'en'));
      if(!body.length)continue;
      const authors=new Set(body.map(r=>r.author));
      const author=authors.size===1?body[0].author:'';
      const witness=body.find(r=>r.rahao)??body.slice().sort((a,b)=>meaning(b,'en').length-meaning(a,'en').length)[0];
      const english=body.map(r=>meaning(r,'en')).join(' ');
      const tags=imageryTags(chunk,english);
      for(const lang of ['en','hi','pa'] as const){
        const text=body.map(r=>meaning(r,lang)).filter(Boolean).join(' ');
        if(!text)continue;
        const pause=rahao.filter(r=>!chunk.includes(r)).map(r=>meaning(r,lang)).filter(Boolean).join(' ');
        const label={en:'Refrain',hi:'रहाउ',pa:'ਰਹਾਉ'}[lang];
        out.push(make({id:'aid:'+passage+':'+n,lang,layer:'aid',source:'ss-reading-aids-1',passage,
          first_seq:chunk[0].seq,last_seq:chunk.at(-1)!.seq,witness:witness.id,witness_seq:witness.seq,author,ang:witness.ang,
          reading:(text+(pause?' '+label+': '+pause:'')).slice(0,1600),concerns:'',cautions:lang==='en'?autoCaution(tags):'',tags}));
      }
    }
  }
  return out;
}

type Unit={id:string;focus:string[][];movement:string;insight:string;tension:string;mistake:[string,string,string];
  change:string;later:string;caution:string};
async function course(c:Catalogue):Promise<Reading[]>{
  // Load by URL so the platform type check does not pull in the curriculum.
  const {units}=await import(new URL('../../curriculum/life/units.ts',import.meta.url).href) as {units:Unit[]};
  const byId=new Map(c.rows.map(r=>[r.id,r]));
  return units.map(u=>{
    const lines=u.focus.flat().map(id=>byId.get(id)).filter((r):r is Occurrence=>!!r);
    if(!lines.length)throw Error('Course unit without resolvable focus '+u.id);
    const witness=lines.find(r=>!r.heading)??lines[0];
    const first=Math.min(...lines.map(r=>r.seq)),last=Math.max(...lines.map(r=>r.seq));
    const span=c.rows.slice(first-1,last);
    const authors=new Set(span.filter(r=>!r.heading).map(r=>r.author));
    const tags=imageryTags(span,u.movement+' '+u.insight);
    return make({id:'course:'+u.id,lang:'en',layer:'course',source:'course-life:'+u.id,passage:witness.passage,
      first_seq:first,last_seq:last,witness:witness.id,witness_seq:witness.seq,author:authors.size===1?witness.author:'',ang:witness.ang,
      reading:u.movement+' '+u.insight,concerns:[u.tension,u.later,u.change].join(' '),
      cautions:[u.caution,'A common misreading: '+u.mistake[0],autoCaution(tags)].filter(Boolean).join(' '),tags:['course',...tags]});
  });
}

function focus(c:Catalogue):Reading[]{
  const byId=new Map(c.rows.map(r=>[r.id,r]));
  return focusFor(c).map(f=>{
    const w=c.rows[f.first_seq-1];
    const group=c.groups.get(w.passage)!;
    const tags=imageryTags(group,f.note);
    return make({id:'focus:'+w.id,lang:'en',layer:'focus',source:'ss-guide-focus-2',passage:w.passage,
      first_seq:w.seq,last_seq:w.seq,witness:w.id,witness_seq:w.seq,author:byId.get(w.id)!.author,ang:w.ang,
      reading:f.note,concerns:f.hints.replace(/[ऀ-ॿ਀-੿]+/gu,' ').replace(/\s+/g,' ').trim(),
      cautions:autoCaution(tags),tags});
  });
}

export function noteFiles(dir=new URL('../../sources/guide/',import.meta.url)){
  if(!existsSync(dir))return [];
  return readdirSync(dir).filter(n=>/^notes-[a-z0-9-]+\.json$/.test(n)).sort()
    .map(n=>({name:n,file:JSON.parse(readFileSync(new URL(n,dir),'utf8')) as NoteFile}));
}
function notes(c:Catalogue):Reading[]{
  const byId=new Map(c.rows.map(r=>[r.id,r]));
  const out:Reading[]=[];
  for(const {name,file} of noteFiles()){
    const check=validateNotes(file,c);
    if(check.problems.length)throw Error(name+': '+check.problems[0]);
    for(const n of file.entries){
      const w=byId.get(n.witness)!,a=byId.get(n.from)!,b=byId.get(n.to)!;
      // A lament or image that could be heard as a wish for death is kept
      // for study only and never offered in personal guidance.
      const sensitive=/self-harm|wish(?:ing)? for death|wish to die/iu.test(n.cautions)?['sensitive']:[];
      const tags=[...new Set([...n.tags,...sensitive,...imageryTags(c.rows.slice(a.seq-1,b.seq),n.reading)])];
      out.push(make({id:'note:'+n.witness,lang:'en',layer:'note',source:NOTE_EDITION+':'+name.replace(/\.json$/,''),passage:w.passage,
        first_seq:a.seq,last_seq:b.seq,witness:w.id,witness_seq:w.seq,author:w.author,ang:w.ang,
        reading:n.reading,concerns:n.concerns,cautions:[n.cautions,autoCaution(tags)].filter(Boolean).join(' '),tags}));
    }
  }
  return out;
}

// Ang 100 decision maps (curriculum/ang100/units/<CODE>.json) when authored.
type DecisionMap={group:string;insights?:{id:string;insight:string;evidence:string[];misunderstanding:string;change:string;lesson:string|null}[]};
function units(c:Catalogue):Reading[]{
  const dir=new URL('../../curriculum/ang100/units/',import.meta.url);
  if(!existsSync(dir))return [];
  const byId=new Map(c.rows.map(r=>[r.id,r]));
  const out:Reading[]=[];
  for(const name of readdirSync(dir).filter(n=>n.endsWith('.json')).sort()){
    const map:DecisionMap=JSON.parse(readFileSync(new URL(name,dir),'utf8'));
    for(const i of map.insights??[]){
      if(!i.lesson)continue; // only insights a reviewed lesson actually teaches
      const lines=i.evidence.map(id=>byId.get(id)).filter((r):r is Occurrence=>!!r);
      if(!lines.length||lines.length!==i.evidence.length||new Set(lines.map(l=>l.passage)).size!==1)continue;
      const w=lines.find(r=>!r.heading)??lines[0];
      const first=Math.min(...lines.map(r=>r.seq)),last=Math.max(...lines.map(r=>r.seq));
      const tags=imageryTags(c.rows.slice(first-1,last),i.insight);
      out.push(make({id:'unit:'+i.id,lang:'en',layer:'unit',source:'ang100-unit:'+map.group,passage:w.passage,
        first_seq:first,last_seq:last,witness:w.id,witness_seq:w.seq,author:w.author,ang:w.ang,
        reading:i.insight,concerns:i.change,cautions:['A common misreading: '+i.misunderstanding,autoCaution(tags)].join(' '),tags}));
    }
  }
  return out;
}

// The composition a reading belongs to (a named bani, a salok collection or
// a Vaar, else its raag), in three languages. It is added to the reading's
// tags and lexical terms so a question naming the composition can find it;
// the embedded interpretation is unchanged.
type Title={en:string;hi:string;pa:string};
const noteTitles:Record<string,Title>={
  'Salok Mahalla 9':{en:'Salok Mahalla 9',hi:'सलोक महला ९',pa:'ਸਲੋਕ ਮਹਲਾ ੯'},
  'Saloks of Sheikh Farid Ji':{en:'Saloks of Sheikh Farid Ji',hi:'शेख फ़रीद जी के सलोक',pa:'ਸ਼ੇਖ਼ ਫ਼ਰੀਦ ਜੀ ਦੇ ਸਲੋਕ'},
  'Asa ki Vaar':{en:'Asa ki Vaar',hi:'आसा की वार',pa:'ਆਸਾ ਦੀ ਵਾਰ'},
  'Saloks of Bhagat Kabir Ji':{en:'Saloks of Bhagat Kabir Ji',hi:'भगत कबीर जी के सलोक',pa:'ਭਗਤ ਕਬੀਰ ਜੀ ਦੇ ਸਲੋਕ'}
};
const generic=new Set(terms('sahib raag rag ji of ki da de di saloks salok mahalla bhagat guru sheikh sri the and shabad kirtan सलोक साहिब राग जी की के महला शबद कीर्तन ਸਾਹਿਬ ਰਾਗ ਜੀ ਦੀ ਦੇ ਸਲੋਕ ਮਹਲਾ ਸ਼ਬਦ ਕੀਰਤਨ'));
async function compositions(c:Catalogue,s:Source){
  const {sourceSections}=await import(new URL('../../sources/index.ts',import.meta.url).href) as {sourceSections:Record<string,[string,...unknown[]]>};
  const {sectionTitle}=await import(new URL('../../sources/titles.ts',import.meta.url).href) as {sectionTitle:(id:string,en:string)=>Title};
  const byLine=new Map<string,Title>();
  // Specific banis win over Rehras, which reuses their occurrences.
  const order=['rehraas-sahib','shabad-hazare','kirtan-sohila','anand-sahib','sukhmani-sahib','japji-sahib'];
  for(const id of order){
    const p=(s.corpus.prayers as {id:string;lineIds:string[];title:Title}[]).find(x=>x.id===id);
    for(const l of p?.lineIds??[])byLine.set(l,p!.title);
  }
  const notesTitle=new Map(noteFiles().map(({name,file})=>[NOTE_EDITION+':'+name.replace(/\.json$/,''),noteTitles[file.composition]]));
  return (r:Reading):Title|undefined=>{
    if(notesTitle.get(r.source))return notesTitle.get(r.source);
    if(byLine.has(r.witness))return byLine.get(r.witness);
    const section=c.rows[r.witness_seq-1].section_id;
    return sourceSections[section]?sectionTitle(section,String(sourceSections[section][0])):undefined;
  };
}

export async function readingsFor(c:Catalogue,s?:Source){
  s??=await published();
  const titled=await compositions(c,s);
  const all=[...aids(c,s),...await course(c),...focus(c),...notes(c),...units(c)].map(r=>{
    const title=titled(r);
    if(!title)return r;
    const words=terms([title.en,title.hi,title.pa].join(' ')).filter(w=>!generic.has(w));
    return {...r,tags:[...r.tags,'composition:'+title.en,...words.map(w=>'title:'+w)],terms:[...new Set([...r.terms,...words])]};
  });
  const seen=new Set<string>();
  for(const r of all){
    const key=r.id+'|'+r.lang;
    if(seen.has(key))throw Error('Duplicate reading '+key);
    seen.add(key);
    const w=c.rows[r.witness_seq-1];
    if(w.id!==r.witness||r.witness_seq<r.first_seq||r.witness_seq>r.last_seq||Buffer.byteLength(r.input)>6000)
      throw Error('Unbound reading '+key);
  }
  const order=(x:string,y:string)=>x<y?-1:x>y?1:0;
  return all.sort((a,b)=>a.first_seq-b.first_seq||order(a.id,b.id)||order(a.lang,b.lang));
}
