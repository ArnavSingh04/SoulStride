import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {compile} from '../curriculum/life/compile';
import {compileNext,next,type NextBuild} from '../curriculum/life/next';
import {project} from '../curriculum/life/project';
import {throughAng100} from '../curriculum/life/scope';
import {units} from '../curriculum/life/units';
import {published29} from '../curriculum/life/published';
import {chain,storedEditions,successorIssues} from '../curriculum/life/editions';
import {loadLessons} from '../curriculum/life/registry';
import {courseCorpus} from '../curriculum/v2/extended';
import type {Unit} from '../curriculum/life/author';
import {sections} from '../curriculum/ang100/sections';
import {byAng,occurrences} from '../curriculum/ang100/coverage';
import {strandTitle} from '../mobile/learning';
import {toEvict} from '../mobile/delivery';
import {chapterTitles} from '../shared/chapters';
import {groupSize,lessonKey,maxManifestBytes,maxSegmentBytes,validateBlock,validateManifest,type Entry} from '../shared/v2';
import {locales,stages} from '../shared/v1';
import type {Decision} from '../scripts/ang100-check';
import {fixtureDecisions,fixtureLessons} from './fixtures/ang100';

const released=compile();
const fixture=fixtureLessons();
const all=[...units,...fixture];
const maps=fixtureDecisions(all);
const pick=(ids:string[])=>fixture.filter(u=>ids.includes(u.id));
const build=(lessons:Unit[],decisions:Map<string,Decision>,mode:'staged'|'release'='staged')=>
  compileNext({mode,lessons:[...units,...lessons],decisions});
const projectNext=(b:NextBuild)=>project({version:next.version,previous:next.previous,objectives:b.objectives,teaching:b.teaching,
  topics:b.topics,title:b.title,measure:false});
const full=compileNext({mode:'release',lessons:all,decisions:maps});

test('with no new lessons the staged successor is the 2.9.0 course with its gaps named',()=>{
  const b=compileNext({lessons:published29,decisions:new Map()});
  a.deepEqual(b.objectives,released.objectives);
  a.deepEqual(b.teaching,released.teaching);
  a.equal(b.shippedNew,0);
  a.equal(b.gaps.filter(g=>g.kind==='pending-rewrite').length,91);
  a.equal(b.gaps.filter(g=>g.kind==='pending-new').length,146);
  a.throws(()=>throughAng100(b),/Release build required/);
});

test('a partial edition ships contiguous new groups, keeps unauthored Siree archived and validates against 2.9.0',()=>{
  const lessons=pick(['siree.1','siree.0T7','siree.0T7.branch','siree.WJD','siree.AJW','siree.MPH']);
  const decisions=new Map([...maps].filter(([g])=>['group.4ZR','group.0T7','group.AJW'].includes(g)));
  const b=build(lessons,decisions);
  a.equal(b.shippedNew,3);
  a.equal(b.teaching.inventory.length,188);
  a.equal(b.teaching.inventory.at(-1)!.id,'siree.AJW');
  a.ok(!b.objectives.some(o=>o.id==='siree.MPH'));
  a.ok(b.gaps.some(g=>g.kind==='pending-new'&&g.id==='siree.MPH'));
  a.ok(b.gaps.some(g=>g.kind==='decision'&&g.group==='group.WJD'));
  a.deepEqual([...b.decided].sort(),['group.0T7','group.4ZR','group.AJW']);
  const ids=b.objectives.map(o=>o.id);
  a.ok(!ids.includes('siree.1.power'));
  a.deepEqual(b.objectives.find(o=>o.id==='siree.1')!.focus.origins,['siree.1','siree.1.power']);
  a.deepEqual(ids.slice(ids.indexOf('siree.91'),ids.indexOf('siree.91')+5),
    ['siree.91','siree.0T7','siree.0T7.branch','siree.WJD','siree.AJW']);
  const archived=b.objectives.filter(o=>o.focus.archived);
  a.equal(archived.length,106);
  for(const o of archived)a.deepEqual(o.variants,b.archive.find(x=>x.id===o.id)!.variants);
  // A hypothetical partial edition directly after 2.9.0 (the chain is tested below).
  const p={...projectNext(b)},prior=projectNext({...b,...released,title:b.title} as NextBuild);
  p.manifest={...p.manifest,previous:'2.9.0'};
  a.equal(validateManifest(p.manifest),p.manifest);
  const m29={...prior.manifest,version:'2.9.0',previous:'2.8.0'};
  a.equal(validateManifest(p.manifest,m29),p.manifest);
  a.equal(validateManifest(m29,p.manifest),m29);
  const entry=(id:string)=>p.manifest.catalog.find(e=>e.id===id)!;
  a.equal(entry('siree.0T7').chapter.en,'Siree Raag · Shabad 92, Guru Arjan Ji');
  a.deepEqual(entry('siree.0T7').prerequisites,['siree.91']);
  a.deepEqual(entry('siree.0T7.branch').prerequisites,['siree.0T7']);
  a.equal(strandTitle(entry('siree.AJW'),'pa'),'ਸਿਰੀ ਰਾਗ');
});

test('the release scope covers orders 1–4,040 with every unit decided and no archived lesson',()=>{
  const scope=throughAng100(full);
  a.deepEqual({...scope,withoutFocusOrSupport:undefined},{lessons:296,profiles:3552,inventory:331,occurrences:4040,units:237,
    angs:101,taughtOnEveryAng:scope.taughtOnEveryAng,withoutFocusOrSupport:undefined,branches:2,merged:35});
  const list=occurrences(full);
  a.equal(list.length,4040);
  a.equal(list.filter(o=>o.derived).length,587);
  a.equal(list.at(-1)!.id,'sg.101.HQW4');
  a.equal(list.filter(o=>o.ang===101).length,9);
  const ids=full.objectives.map(o=>o.id);
  a.deepEqual(ids.slice(0,58),released.objectives.slice(0,58).map(o=>o.id));
  a.equal(ids.at(-1),'maajh.8Q6');
  const strands=[...new Set(full.objectives.map(o=>o.id.split('.')[0]))];
  a.deepEqual(strands,['japji','sodar','sopurakh','sohila','siree','maajh']);
  for(const o of full.objectives){
    const strand=o.id.split('.')[0];
    for(const k of o.prerequisites){
      const before=full.objectives.find(x=>x.id===k)!;
      a.ok(before.order<o.order&&before.id.split('.')[0]===strand,o.id+' '+k);
    }
  }
  a.deepEqual(full.objectives.find(o=>o.id==='maajh.HXD')!.prerequisites,[]);
  const merged=full.objectives.find(o=>o.id==='siree.F07')!;
  a.deepEqual(merged.focus.origins,['siree.F07','siree.WRL']);
});

test('Siree Raag and Raag Maajh chapters follow the source headings in three scripts',()=>{
  const s=sections();
  a.equal(s.size,237);
  const en=(g:string)=>s.get('group.'+g)!.title.en;
  a.equal(en('GP9'),'Siree Raag · Shabad 91, Guru Arjan Ji');
  a.equal(en('6CH'),'Siree Raag · Shabad 100, Guru Arjan Ji');
  a.equal(en('G6Z'),'Siree Raag · Ashtapadi 1, Guru Nanak Dev Ji');
  a.equal(en('70K'),'Siree Raag · Ashtapadi 29, Guru Arjan Ji');
  a.equal(en('NPD'),'Siree Raag · Pahare 4, Guru Arjan Ji');
  a.equal(en('5VL'),'Siree Raag · Chhant 3, dakhna 1, Guru Arjan Ji');
  a.equal(en('VWL'),'Siree Raag · Vanjara, Guru Ramdas Ji');
  a.equal(en('09B'),'Siree Raag · Vaar pauri 3, salok 2, Guru Angad Ji');
  a.equal(en('F22'),'Siree Raag · Vaar pauri 21, Guru Ramdas Ji');
  a.equal(en('0T9'),'Siree Raag · Bhagat bani 5, Bhagat Ravidas Ji');
  a.equal(en('8Q6'),'Raag Maajh · Shabad 22, Guru Arjan Ji');
  const genres=new Set([...s.values()].map(x=>x.genre));
  a.deepEqual([...genres],['shabad','ashtapadi','pahare','chhant','vanjara','vaar','bhagat']);
  for(const x of s.values()){
    a.doesNotMatch(x.title.hi,/[਀-੿]/u);
    a.match(x.title.pa,/[਀-੿]/u);
    for(const l of locales)a.deepEqual(chapterTitles(x.title[l]),[x.title[l]]);
  }
  const p=projectNext(full);
  const merged=p.manifest.catalog.find(e=>e.id==='siree.F07')!;
  a.equal(merged.chapter.en,'Siree Raag · Vaar pauri 1, salok 1, Guru Amardas Ji / Vaar pauri 1, salok 2, Guru Amardas Ji');
  a.deepEqual(chapterTitles(merged.chapter.en),[en('F07'),en('WRL')]);
  for(const e of p.manifest.catalog)a.ok(['Japji Sahib','So Dar','So Purakh','Sohila','Siree Raag','Raag Maajh'].includes(strandTitle(e,'en')),e.id);
});

test('limits hold at about 300 lessons: manifest, segments, batches, lazy blocks, cache and seed',()=>{
  const p=projectNext(full),m=p.manifest;
  const manifestBytes=Buffer.byteLength(p.body),seedBytes=Buffer.byteLength(JSON.stringify(p.seed));
  a.equal(m.catalog.length,296);
  a.ok(manifestBytes<maxManifestBytes/2,'manifest '+manifestBytes);
  const lessonBlocks=Object.entries(m.chunks).filter(([k])=>k.startsWith('lesson.'));
  a.equal(lessonBlocks.length,Math.ceil(296/groupSize)*12);
  const largest=Math.max(...lessonBlocks.map(([,d])=>d.bytes));
  a.ok(largest<maxSegmentBytes/4,'largest lesson block '+largest);
  // One profile's whole course fits the device cache beside both manifests.
  for(const locale of locales)for(const stage of stages){
    const own=lessonBlocks.filter(([k])=>k.endsWith('.'+locale+'.'+stage)).reduce((n,[,d])=>n+d.bytes,0);
    a.ok(own+2*manifestBytes<12*1024*1024,locale+'.'+stage+' '+own);
    const items=lessonBlocks.filter(([k])=>k.endsWith('.'+locale+'.'+stage)).map(([,d],i)=>({key:d.sha256,bytes:d.bytes,used:i}));
    a.deepEqual(toEvict(items,new Set([p.digest])),[]);
  }
  for(let i=0;i<m.catalog.length;i+=groupSize){
    const entries:Entry[]=m.catalog.slice(i,i+groupSize);
    a.ok(entries.every(e=>e.batch===i/groupSize));
    for(const locale of locales)for(const stage of stages){
      const key=lessonKey(entries[0],{locale,stage});
      validateBlock(JSON.parse(p.objects.get(m.chunks[key].sha256)!),entries,{locale,stage});
    }
  }
  // The seed carries the manifest, Angs 1–13 and six opening lessons only.
  a.deepEqual(Object.keys(p.seed),['manifest','digest','pages','first']);
  a.equal(Object.keys(p.seed.first).length,6);
  a.ok(seedBytes<1.5*1024*1024,'seed '+seedBytes);
  a.ok(!JSON.stringify(p.seed).includes('Fixture movement'),'no editorial notes in the seed');
});

test('release gates reject missing lessons, foreign maps, skipped pages, mixed authors and unclaimed identities',()=>{
  const without=all.filter(u=>u.id!=='maajh.8Q6');
  a.throws(()=>compileNext({mode:'release',lessons:without,decisions:maps}),/Unfinished release/);
  const foreign=new Map(maps),d=structuredClone(maps.get('group.0T7')!);
  for(const r of d.lines)if(r.role!=='focus')r.lesson='siree.WJD';
  foreign.set('group.0T7',d);
  a.throws(()=>compileNext({mode:'release',lessons:all,decisions:foreign}),/outside its reading/);
  const unknown=new Map(maps),u=structuredClone(maps.get('group.WJD')!);
  u.lines[0].lesson='siree.nowhere';
  unknown.set('group.WJD',u);
  a.throws(()=>compileNext({mode:'release',lessons:all,decisions:unknown}),/unknown lesson/);
  // A page whose units lost their decisions cannot pass between two decided pages.
  const skipped={...full,decided:new Set([...full.decided].filter(g=>!['group.23C','group.0T9'].includes(g)))};
  a.throws(()=>throughAng100(skipped),/Ang 93 has undecided occurrences/);
  a.equal(byAng(occurrences(skipped),skipped).find(r=>r.ang===93)!.roles.gap,33);
  // A salok by Guru Amar Das Ji and a pauri by Guru Ram Das Ji cannot share one lesson.
  const vaar=all.map(x=>x.id==='siree.F07'?{...x,origins:[...x.origins,'siree.UP0'],
    focus:[...x.focus,[...maps.get('group.UP0')!.lines.find(r=>r.role==='focus')!.from.split(' ')]]}:x).filter(x=>x.id!=='siree.UP0');
  a.throws(()=>compileNext({mode:'release',lessons:vaar,decisions:maps}),/share the author/);
  const staged=compileNext({lessons:vaar,decisions:maps});
  a.ok(staged.gaps.some(g=>g.kind==='excluded'&&g.id==='siree.F07'));
  const unclaimed=all.map(x=>x.id==='siree.0T7'?{...x,origins:[]}:x);
  a.throws(()=>compileNext({mode:'release',lessons:unclaimed,decisions:maps}),/must claim it/);
  const twice=[...all,{...fixture[0],id:'siree.1.again'}];
  a.throws(()=>compileNext({mode:'release',lessons:twice,decisions:maps}),/claimed twice/);
});

test('the staged successor chains onto every published edition and cannot withdraw a published row',()=>{
  const corpus=courseCorpus();
  const p29=project({version:'2.9.0',previous:'2.8.0',...released,measure:false,title:id=>corpus.passages.find(x=>x.id===id)!.title});
  const editions=chain({manifest:p29.manifest,digest:p29.digest});
  a.deepEqual(editions.map(e=>e.version),['2.9.0','2.10.0','2.11.0','2.12.0']);
  a.deepEqual(storedEditions().map(e=>[e.version,e.sha256]),
    [['2.10.0','813e8acb4ba04780064131dd538873ed71a4f90ea85899870d020cdbcf2729bf'],
     ['2.11.0','7f2b5554f4a756c4ca2c5128f98ca1601a722713c0a628de2e1ab16ac5c40f6d'],
     ['2.12.0','5de78766a83ffc8cd607aec8074526a80b97f59bac1f15a87db6fb33865745c4']]);
  const interim=editions.at(-1)!.manifest,floor=interim.teaching!.inventory.length;
  const b=compileNext({floor}),p=projectNext(b);
  a.deepEqual([p.manifest.version,p.manifest.previous],['2.13.0','2.12.0']);
  a.deepEqual(successorIssues(p.manifest,editions),[]);
  a.ok(p.manifest.teaching!.inventory.length>=floor);
  // A story published in an earlier edition keeps its first excerpt.
  const story=interim.catalog.find(e=>!e.focus!.archived&&e.strand==='siree'&&e.focus!.spans[0].length>1)!;
  const moved=structuredClone(p.manifest),e=moved.catalog.find(x=>x.id===story.id)!;
  e.focus!.spans[0]=e.focus!.spans[0].slice(0,-1);
  e.lineIds=e.focus!.spans.flat();
  a.match(successorIssues(moved,editions).join('\n'),new RegExp('2\\.1[012]\\.0 '+story.id.replaceAll('.','\\.')+' changed its first excerpt'));
  // Each edition follows the newest published one and rolls back to it only.
  a.match(successorIssues({...p.manifest,previous:'2.9.0'},editions).join('\n'),/must follow 2\.12\.0/);
  // A staged build may not drop a new group the newest edition already shipped.
  const last=interim.teaching!.inventory.at(-1)!;
  const all=loadLessons().lessons,lessons=all.filter(u=>!u.origins.includes(last.id));
  a.throws(()=>compileNext({lessons,floor}),/A published edition already ships rows up to /);
  // Without the floor, exactly the new groups those lessons claimed drop off the end.
  const dropped=new Set(all.filter(u=>u.origins.includes(last.id)).flatMap(u=>u.origins));
  const kept=interim.teaching!.inventory.filter(r=>!dropped.has(r.id));
  a.deepEqual(compileNext({lessons}).teaching.inventory.map(r=>r.id),kept.map(r=>r.id));
});
