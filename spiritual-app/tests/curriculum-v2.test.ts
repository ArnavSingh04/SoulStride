import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {createHash} from 'node:crypto';
import {pack} from '../mobile/content';
import {shuffled} from '../mobile/model';
import {corpus} from '../sources';
import {getAng} from '../sources/reader';
import {locales,stages} from '../shared/v1';
import {validatePack} from '../curriculum/validate';
import {revise} from '../curriculum/revision';
import {courseCorpus} from '../curriculum/v2/extended';
import {wording} from '../curriculum/v2/wording';
import type {LessonVariant} from '../curriculum/v2/author';

const before=JSON.stringify(pack);
const edition=revise(pack.objectives);
const source=courseCorpus();
const profiles=locales.length*stages.length;
const comparable=(s:string)=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\p{Z}\p{Cf}\s]+/gu,' ').trim();

test('v2 leaves the archived bytes and all 62 learning identities unchanged',()=>{
  a.equal(JSON.stringify(pack),before);
  a.equal(createHash('sha256').update(before).digest('hex'),'e3531a13019a168d2208d0c214a6c89f207be8a68f75a9a71da46c22cc27cf40');
  a.deepEqual(validatePack({...pack,objectives:edition},source),[]);
  for(const [i,o] of pack.objectives.entries()){
    a.equal(edition[i].id,o.id);
    a.equal(edition[i].passageId,o.passageId);
    a.equal(edition[i].quote,o.quote);
    a.deepEqual(edition[i].lineIds,o.lineIds);
  }
});

test('the course covers an unbroken prefix of reader occurrences in prerequisite order',()=>{
  const index=new Map(source.lines.map(line=>[line.id,line]));
  const reached=new Set<string>();
  let previous=-Infinity,ordinal=1;
  for(const o of edition){
    a.ok(o.order>previous&&o.prerequisites.every(id=>reached.has(id)),o.id);
    a.ok(!reached.has(o.id));
    previous=o.order;
    reached.add(o.id);
    for(const id of o.lineIds){
      const line=index.get(id)!;
      a.equal(line.order,ordinal++,id);
      a.equal(getAng(line.ang!).find(l=>l.id===id)?.original,line.original,id);
    }
  }
  a.ok(ordinal>=1087);
  const groups=new Set(edition.map(o=>o.passageId));
  for(const p of source.passages.filter(p=>groups.has(p.id))){
    a.deepEqual(edition.filter(o=>o.passageId===p.id).flatMap(o=>o.lineIds),p.lineIds,p.id);
  }
});

test('authoring extensions respect repeated prayer occurrences and never mutate the reader',()=>{
  const count=corpus.lines.length;
  const extended=courseCorpus(22);
  a.equal(corpus.lines.length,count);
  a.equal(corpus.passages.at(-1)?.id,'group.J0L');
  a.equal(extended.passages.find(p=>p.id==='group.4ZR')?.lineIds[0],'sg.14.6QG7');
  a.equal(new Set(extended.lines.map(l=>l.id)).size,extended.lines.length);
});

test('each learner sees unique readable alternatives aligned to the same concepts across languages',()=>{
  let redesigned=0;
  for(const o of edition){
    a.equal(o.variants.length,profiles);
    const deep=o.variants.every(v=>v.exercises.length>=4);
    if(deep)redesigned++;
    a.ok(deep,o.id);
    for(const stage of stages){
      const variants=o.variants.filter(v=>v.stage===stage) as LessonVariant[];
      const signatures=variants.map(v=>{
        const name=o.id+' '+v.locale+' '+v.stage;
        if(v.locale!=='pa')a.doesNotMatch(JSON.stringify(v),/[\u0a00-\u0a7f]/u,name);
        a.ok(v.glossary.length>=2&&v.exercises.length<=7,name);
        for(const note of v.glossary){
          a.ok(note.meaning.trim()&&note.term.trim(),name);
          if(v.locale==='pa')a.ok(o.quote.includes(note.term),name+' '+note.term);
        }
        const questions=[...v.exercises,v.recall].map(q=>{
          a.notEqual(q.kind,'words',name);
          const ids=q.options.map(option=>(option as {conceptId?:string}).conceptId);
          a.ok(ids.every(id=>id?.startsWith(o.id+'.')),name);
          a.equal(new Set(ids).size,ids.length,name);
          a.equal(new Set(q.options.map(x=>comparable(x.text))).size,ids.length,name);
          return [q.id,q.correctId,...ids.sort()];
        });
        return [v.glossary.map(x=>x.conceptId),questions];
      });
      for(const signature of signatures)a.deepEqual(signature,signatures[0],o.id+' '+stage);
    }
  }
  a.equal(redesigned,edition.length);
});
test('each targeted alternative reaches the right learner and concept in all three languages',()=>{
  const checks=new Set<string>();
  for(const o of edition)for(const v of o.variants)for(const q of [...v.exercises,v.recall]){
    for(const option of q.options){
      const key=[o.id,v.stage,q.id,option.id].join('.');
      const revised=wording[key];
      if(!revised)continue;
      a.equal(option.text,revised[locales.indexOf(v.locale)],key);
      checks.add(key+'.'+v.locale);
    }
  }
  a.equal(checks.size,Object.keys(wording).length*locales.length);
});
test('the player shuffle distributes correct positions across the real profiles and review seeds',t=>{
  // Each seed starts one study. All its tasks share that seed, exactly as
  // they do on resume. Sample repeat rounds separately with the player offset.
  const groups=new Map<string,number[]>();
  for(let seed=0;seed<128;seed++)for(const o of edition)for(const v of o.variants){
    const base=Math.floor(2147483647*createHash('sha256').update([seed,o.id,v.stage,v.locale].join('/')).digest().readUInt32BE(0)/4294967296);
    for(const [j,q] of [...v.exercises,v.recall].entries()){
      const recall=q===v.recall;
      const key=(recall?'later':'study')+'/'+q.options.length;
      const bins=groups.get(key)??q.options.map(()=>0);
      const result=shuffled(q.options,base+(recall?seed%6*139:(j+1)*7919));
      const chosen=result.findIndex(a=>a.id===q.correctId);
      a.ok(chosen>=0,q.id);
      bins[chosen]++;
      groups.set(key,bins);
    }
  }
  for(const [key,counts] of groups){
    const total=counts.reduce((n,x)=>n+x,0);
    const percentages=counts.map(n=>Math.round(10000*n/total)/100);
    t.diagnostic(key+' shuffled positions % '+percentages.join(', '));
    a.ok(percentages.every(p=>Math.abs(p-100/counts.length)<2),key);
  }
});
