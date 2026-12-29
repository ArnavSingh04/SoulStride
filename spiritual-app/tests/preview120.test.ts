import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import * as v120 from './preview120/shared/v2';
import {acceptManifest as accept120} from './preview120/mobile/delivery';
import * as old120 from './preview120/mobile/learning';
import * as model120 from './preview120/mobile/model';
import * as merge120 from './preview120/mobile/merge';
import * as probe120 from './preview120/mobile/pathProbe';
import * as geometry120 from './preview120/mobile/pathGeometry';
import * as chapters120 from './preview120/shared/chapters';
import type {CourseManifest,Entry,Seed} from '../shared/v2';
import {compile} from '../curriculum/life/compile';
import {compileNext,next} from '../curriculum/life/next';
import {project,type Projection} from '../curriculum/life/project';
import {loadDecisions,loadLessons} from '../curriculum/life/registry';
import {courseCorpus} from '../curriculum/v2/extended';
import {fixtureCompletion} from './fixtures/ang100';

// Decision record for the Ang 100 edition's version labels (see
// curriculum/ang100/RELEASE.md). Preview 120 (build 120, source 9d955f1,
// identical files at 57bd63d) is the installed client. Its acceptance path and
// its own path, progress, chapter and player logic are vendored verbatim in
// tests/preview120 as `git show 57bd63d:spiritual-app/<path>` blobs. Never edit
// them. The Ang 100 course ships as a chain of 2.x interim editions on the
// existing teaching pointer: a phone may hold the 2.9.0 seed and any published
// interim edition (2.10.0, stored byte for byte in curriculum/editions), and
// must accept, render and continue the next one (next.version) over each.
const vendored:Record<string,string>={
  'shared/v2.ts':'9e57459f377f19889b8665f7b178384881864df1a4afeb7a5723661b9fe7d95d',
  'shared/teaching.ts':'880df29829fa443067c3aeb711d4ec3bf3a2b7253d5736bdf80ad679577ddae7',
  'shared/v1.ts':'1f2d43fddc72868424a680460bc8c849f5a025312a772931b898f7a2c766c9dd',
  'mobile/delivery.ts':'f0e05edb0a57687b16dd00927a789b82534c725caf3e3d17602887563a29073d',
  'mobile/endpoint.ts':'43fa48bd0bd5ef605672ebba2ce7ef3c97b6bed9e8a01bb2d63731518fddf3b0',
};
const lf=(p:string)=>readFileSync(p,'utf8').replace(/\r\n/g,'\n');
const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const corpus=courseCorpus();
const old=compile();
const released=project({version:'2.9.0',previous:'2.8.0',...old,measure:false,
  title:id=>corpus.passages.find(p=>p.id===id)!.title});
// Every published interim edition, oldest first. A phone holds the newest one
// it fetched, or only the 2.9.0 seed. `interim` is the one next.previous names.
const rank=(v:string)=>v.split('.').map(Number).reduce((n,x)=>n*100000+x,0);
const stored=readdirSync(join(__dirname,'../curriculum/editions')).filter(v=>/^2\.\d+\.\d+$/.test(v))
  .sort((x,y)=>rank(x)-rank(y)).map(version=>{
    const bytes=readFileSync(join(__dirname,'../curriculum/editions',version,'manifest.json'),'utf8');
    return {version,manifest:JSON.parse(bytes) as CourseManifest,digest:sha(bytes)};
  });
const interim=stored.at(-1)!;
const successor=(build:ReturnType<typeof compileNext>)=>project({version:next.version,previous:next.previous,
  objectives:build.objectives,teaching:build.teaching,topics:build.topics,title:build.title,measure:false});
const staged=successor(compileNext({floor:interim.manifest.teaching!.inventory.length}));
const completion=fixtureCompletion(loadLessons().lessons,loadDecisions());
const fullBuild=compileNext({mode:'release',lessons:completion.lessons,decisions:completion.decisions});
const full=successor(fullBuild);
const editions:[string,Projection][]=[['staged',staged],['release-shaped',full]];
const held:[string,CourseManifest][]=[['2.9.0 seed',released.manifest],...stored.map(e=>[e.version+' cache',e.manifest] as [string,CourseManifest])];
const relabel=(m:CourseManifest,version:string)=>({...structuredClone(m),version});
const seedOf=(p:Projection):Seed=>p.seed;
const empty120=model120.empty;
type State120=model120.State;

test('the vendored Preview 120 acceptance path is byte-identical to 57bd63d and to this build',()=>{
  for(const [path,digest] of Object.entries(vendored)){
    const here=createHash('sha256').update(lf(join(__dirname,'preview120',path))).digest('hex');
    a.equal(here,digest,path);
  }
  // The client in this branch still validates with exactly the same code.
  for(const path of ['shared/v2.ts','shared/teaching.ts','mobile/delivery.ts'])
    a.equal(lf(join(__dirname,'..',path)),lf(join(__dirname,'preview120',path)),path);
  a.equal(released.digest,'5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a');
  a.equal(stored[0].digest,'813e8acb4ba04780064131dd538873ed71a4f90ea85899870d020cdbcf2729bf');
  a.equal(interim.version,next.previous);
  a.deepEqual([next.version,next.previous],['2.13.0','2.12.0']);
});

test('a 3.x label would be refused by Preview 120, so the course stays on the 2.x line',()=>{
  for(const [name,p] of editions){
    const major=relabel(p.manifest,'3.0.0');
    a.throws(()=>v120.validateManifest(major),/Incompatible content/,name);
    a.throws(()=>v120.validateManifest(major,interim.manifest),/Incompatible content/,name);
    a.throws(()=>accept120(major,p.digest,seedOf(released)),/Incompatible content/,name);
  }
});

test('Preview 120 accepts 2.11.0 over a 2.10.0 cache and over the 2.9.0 seed, and rolls back to 2.10.0',()=>{
  const seed=seedOf(released);
  // Each published edition, as phones received it over the one before and over the seed.
  for(const [i,e] of stored.entries()){
    const before=i?stored[i-1].manifest:released.manifest;
    a.equal(v120.validateManifest(e.manifest,before),e.manifest,e.version);
    a.equal(accept120(e.manifest,e.digest,seed,before),e.manifest,e.version);
    a.equal(v120.validateManifest(e.manifest,released.manifest),e.manifest,e.version+' over seed');
  }
  for(const [name,p] of editions){
    a.equal(p.manifest.version,next.version);
    for(const [from,m] of held){
      a.equal(v120.validateManifest(p.manifest,m),p.manifest,name+' over '+from);
      a.equal(accept120(p.manifest,p.digest,seed,m),p.manifest,name+' over '+from);
    }
    a.equal(accept120(p.manifest,p.digest,seed),p.manifest,name+' cold start');
    // Rollback goes to the edition 2.11.0 names as previous, never past it.
    a.equal(v120.validateManifest(interim.manifest,p.manifest),interim.manifest,name+' rollback');
    a.equal(accept120(interim.manifest,interim.digest,seed,p.manifest),interim.manifest,name+' rollback');
    a.throws(()=>v120.validateManifest(released.manifest,p.manifest),/Incompatible content/,name+' skips to 2.9.0');
    for(const e of stored.slice(0,-1))
      a.throws(()=>v120.validateManifest(e.manifest,p.manifest),/Incompatible content/,name+' skips to '+e.version);
    a.throws(()=>accept120(p.manifest,'f'.repeat(64),{...seed,manifest:p.manifest,digest:p.digest}),/Reused edition/);
    for(let at=1;at<=1430;at+=12)a.equal(p.manifest.chunks['ang.'+at].sha256,released.manifest.chunks['ang.'+at].sha256);
  }
});

test('a story published in 2.9.0 or 2.10.0 keeps its first excerpt in 2.11.0',()=>{
  for(const [from,m] of held){
    const authored=m.catalog.filter(e=>!e.focus!.archived&&e.focus!.spans[0].length>1);
    a.ok(authored.length,from);
    const pick=authored.find(e=>e.strand==='siree')??authored[0];
    const moved=structuredClone(full.manifest),e=moved.catalog.find(x=>x.id===pick.id)!;
    e.focus!.spans[0]=e.focus!.spans[0].slice(0,-1);
    e.lineIds=e.focus!.spans.flat();
    a.doesNotThrow(()=>v120.validateManifest(moved),pick.id);
    a.throws(()=>v120.validateManifest(moved,m),/Broken teaching map/,from+' '+pick.id);
  }
});

test('every 2.9.0 and 2.10.0 identity, destination, excerpt and completion survives in 2.11.0',()=>{
  for(const [name,p] of editions)for(const [from,before] of held){
    const after=p.manifest.catalog,inventory=before.teaching!.inventory;
    a.deepEqual(p.manifest.teaching!.inventory.slice(0,inventory.length),inventory,name+' '+from);
    for(const id of [...inventory.map(r=>r.id),...before.catalog.map(e=>e.id)]){
      const e=probe120.linkEntry(id,after);
      a.ok(e&&old120.matchesStory(e,id),name+' '+from+' '+id);
    }
    for(const e of before.catalog.filter(e=>!e.focus!.archived))
      a.deepEqual(after.find(x=>x.id===e.id)!.focus!.spans[0],e.focus!.spans[0],from+' '+e.id);
    const kept=after.map(e=>e.id).filter(id=>before.catalog.some(e=>e.id===id));
    a.deepEqual(kept,before.catalog.map(e=>e.id).filter(id=>kept.includes(id)),name+' keeps the '+from+' order');
    // Progress is keyed by lesson and occurrence IDs, never by order or batch.
    const done=Object.fromEntries(before.catalog.map(e=>[e.id,{at:'2026-12-01T00:00:00Z',score:100,due:'2026-12-03'}]));
    const s={...empty120,ready:true,locale:'en' as const,stage:'young' as const,done,bookmarks:['sg.50.TTRY'],
      positions:{'japji-sahib':'jp.292'}};
    const plan=old120.recommend(s,after,undefined,'2026-12-03');
    a.ok(plan.review&&after.includes(plan.entry),name+' '+from);
    a.equal(Object.keys(model120.parseState(JSON.stringify(s)).done).length*25,before.catalog.length*25);
  }
});

// Preview 120's own path, progress, chapter and player logic, vendored
// verbatim (tests/preview120/{mobile,shared,sources}) with the validators.
const logic:Record<string,string>={
  'mobile/learning.ts':'658d67a478860f8f9e9f9dbc7aed9d22d79bc78f9bd1f59e337af78bb2142130',
  'mobile/model.ts':'4c36c91e5a9ba00cae3e5c64b6767de5542fd9e9854e3103712edbf5d9e0c2b7',
  'mobile/calendar.ts':'abfe9c1045d206001eb2c541f20a3702f1adecc9fdca5682afe6e727ca860828',
  'mobile/zone.ts':'a39188ba92193c49a2d63f2e2d75c79325a13d67768c5a8aa93cf8477a07d724',
  'mobile/layers.ts':'479494dac252ce2aa9a028e199877112cd04f3bb87406b755578fff3da38b82f',
  'mobile/merge.ts':'d5d9f580016c6280ca7175515797fc3924f4e34b19c98a3c670317852f75e183',
  'mobile/pathProbe.ts':'3d2ffb1e45bebd13543099b3c5a90fd990c7dcf8184f334c83402b0d4d90b5b0',
  'mobile/pathGeometry.ts':'ae780755d010ca48f072e74caa7d852298afb25c5a3a73cbdecec19dd59a4714',
  'shared/chapters.ts':'ddb1d59aac1b157cb0f07c7223f80c8c81938e93b57100f7da232fff3c2d32a7',
  'sources/prayers.ts':'e63546c0b84318de0cfade09fbdfe051ecb4f9ee174b4c03aee57b2c63955565',
};
test('Preview 120 renders, plays and continues the whole release-shaped 2.11.0',()=>{
  for(const [path,digest] of Object.entries(logic))
    a.equal(createHash('sha256').update(lf(join(__dirname,'preview120',path))).digest('hex'),digest,path);
  const revision=next.version,p=full,m=p.manifest,seed=seedOf(released),body=p.body,digest=p.digest;
  // Download over the 2.10.0 cache, a cold start from the cached manifest, then rollback.
  a.equal(accept120(m,digest,seed,interim.manifest),m);
  a.deepEqual(accept120(JSON.parse(body),digest,seed),m);
  a.equal(accept120(interim.manifest,interim.digest,seed,m),interim.manifest);
  const catalog=m.catalog,objectives=new Map(fullBuild.objectives.map(o=>[o.id,o]));
  // Every block a profile can lazily fetch passes 120's block validation.
  for(let i=0;i<catalog.length;i+=6)for(const locale of ['en','hi','pa'] as const)
    for(const stage of ['child','teen','young','adult'] as const){
      const entries=catalog.slice(i,i+6),key=v120.lessonKey(entries[0],{locale,stage});
      v120.validateBlock(JSON.parse(p.objects.get(m.chunks[key].sha256)!),entries,{locale,stage});
    }
  // Learn: main journey, every composition, theme, search, deep links and the long path.
  const path=old120.pathway(catalog);
  a.equal(path[0].id,'japji.28');
  let s:State120={...empty120,ready:true,locale:'en',stage:'young'};
  for(const e of path){
    const plan=old120.recommend(s,catalog,undefined,'2026-12-24');
    a.equal(plan.entry.id,e.id);
    a.ok(old120.available(s,catalog,e)&&!old120.unmet(s,catalog,e).length,e.id);
    s={...s,done:{...s.done,[e.id]:{at:'2026-12-24T00:00:00Z',score:100,due:'2027-01-24'}}};
  }
  a.ok(old120.recommend(s,catalog,undefined,'2026-12-24').again);
  const strands=[...new Map(catalog.map(e=>[e.strand,old120.strandTitle(e,'en')]))];
  a.deepEqual(strands,[['japji','Japji Sahib'],['sodar','So Dar'],['sopurakh','So Purakh'],['sohila','Sohila'],
    ['siree','Siree Raag'],['maajh','Raag Maajh']]);
  for(const [strand] of strands)a.equal(old120.recommend({...empty120,ready:true},catalog,strand).entry.strand,strand);
  const topicNames=['listen','trust','belong','praise','wonder','practice','courage','humble','giving','time','truth'];
  for(const e of catalog){
    a.ok(topicNames.includes(old120.theme(e)));
    for(const lang of ['en','hi','pa'] as const){
      const names=chapters120.chapterTitles(e.chapter[lang]);
      a.ok(names.every(n=>old120.studyKey(n).length>0));
      if(names.length>1)a.equal(new Set(chapters120.partLabels(m.teaching,e,lang,e.focus!.context).values()).size,names.length,e.id+' '+lang);
    }
    a.equal(probe120.linkEntry(e.id,catalog),e);
  }
  for(const r of m.teaching!.inventory)a.ok(probe120.linkEntry(r.id,catalog)?.focus!.origins.includes(r.id),r.id);
  for(const e of released.manifest.catalog)a.ok(old120.matchesStory(probe120.linkEntry(e.id,catalog)!,e.id),e.id);
  const boxes=geometry120.geometry(path.map(e=>e.titles['en.young']),360,1.3,false,path.length-1);
  a.equal(boxes.length,catalog.length);
  a.ok(boxes.every((b,i)=>!i||b.offset>boxes[i-1].offset));
  // Play every profile of every new lesson, with one wrong answer, to completion and review.
  let played=0;
  const fresh=catalog.filter(e=>!released.manifest.catalog.some(x=>x.id===e.id&&!x.focus!.archived));
  for(const e of fresh)for(const v of objectives.get(e.id)!.variants){
    let t=old120.startStory({...empty120,ready:true,locale:v.locale,stage:v.stage},{entry:e,review:false,again:false,resume:false});
    for(let n=0;n<24&&!t.step!.recap;n++){
      const step=old120.alignStep(v,t.step!,revision);
      const index=old120.nextStep(v,step);
      const q=step.revisit?old120.practiceTask(v,step):index>0&&index<=v.exercises.length?v.exercises[index-1]:undefined;
      const wrong=n===2&&!!q;
      const choice=q?(wrong?q.options.find(o=>o.id!==q.correctId)!.id:q.correctId):undefined;
      const base=wrong?model120.miss({...t,step},q!.id):{...t,step};
      t={...base,step:{...base.step!,...(q?{questionId:q.id,choice,checked:true}:{})}};
      t={...t,step:old120.advanceStory(v,t.step!)};
    }
    a.ok(t.step!.recap,e.id+' '+v.locale+' '+v.stage);
    const done=model120.finish(t,v.exercises.length,new Date(2026,11,24,12));
    a.ok(done.done[e.id]&&done.pending.length===1,e.id+' '+v.locale+' '+v.stage);
    const review=old120.recommend(done,catalog,undefined,'2027-01-31');
    a.equal(review.entry.id,e.id);
    a.equal(old120.practiceTask(v,old120.startStory(done,review).step!).id,v.recall.id);
    played++;
  }
  a.equal(played,fresh.length*12);
  a.ok(fresh.length>=230,String(fresh.length));
  // A study parked mid-question in 2.9.0 or 2.10.0 resumes in its destination without credit.
  for(const [from,prior] of [['2.9.0',released.manifest],...stored.map(e=>[e.version,e.manifest])] as [string,CourseManifest][])
  for(const id of [...prior.teaching!.inventory.map(r=>r.id),...prior.catalog.map((e:Entry)=>e.id)]){
    const entry=probe120.linkEntry(id,catalog)!;
    const step={id,index:1,review:false,missed:[],seed:7,revision:from};
    const state={...empty120,ready:true,locale:'en' as const,stage:'young' as const,step};
    const t=old120.startStory(state,old120.recommend(state,catalog));
    a.equal(t.step!.id,entry.id,id);
    const v=objectives.get(entry.id)!.variants.find(x=>x.locale==='en'&&x.stage==='young')!;
    a.equal(old120.alignStep(v,t.step!,revision).revision,revision);
    a.equal(Object.keys(t.done).length,0);
  }
  const events=[{eventId:'e1',objectiveId:'siree.44',kind:'complete' as const,at:'2026-12-01T00:00:00Z',score:100}];
  const once=merge120.mergeProgress(merge120.mergeProgress({...empty120},events),events);
  a.equal(Object.keys(once.done).length,1);
});
