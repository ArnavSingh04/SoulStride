import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {pack} from '../mobile/content';
import {compile} from '../curriculum/life/compile';
import {compileNext,next,type NextBuild} from '../curriculum/life/next';
import {project,type Projection} from '../curriculum/life/project';
import {loadDecisions,loadLessons} from '../curriculum/life/registry';
import {courseCorpus} from '../curriculum/v2/extended';
import type {Teaching} from '../shared/teaching';
import type {Objective} from '../shared/v1';
import {fixtureCompletion} from './fixtures/ang100';

// The owner brief's appendix check, ported to scripts/appendix-check.cjs. The
// 2.9.0 baseline assertions stay exactly as written; the Ang 100 edition has
// its own expectations. Builds stay in memory with the dist/ file layout.
type Stored={version:string;manifest:{catalog:{id:string;strand:string;focus:{archived?:true;spans:string[][]}}[]}};
// eslint-disable-next-line @typescript-eslint/no-require-imports
const check=require('../scripts/appendix-check.cjs') as {
  baseline:(d:unknown)=>{lessons:number;mapped:number;additional:number;groups:number};
  successor:(d:unknown,o?:{release?:boolean;maps?:Map<string,unknown>;distribution?:boolean;editions?:Stored[]})=>Record<string,unknown>;
  storedEditions:()=>Stored[];
  load:(root:string,read:(p:string)=>Buffer)=>unknown};
function files(p:Projection,version:string,previous:string,objectives:Objective[],teaching:Teaching,archive:Objective[]){
  const all=new Map<string,string>([['v2/manifest.json',p.body],['v2/seed.json',JSON.stringify(p.seed)],
    ['course-v2.json',JSON.stringify({...pack,schema:2,version,previous,objectives,teaching})],
    ['archive-2.7.json',JSON.stringify({...pack,schema:2,version:'2.7.0',previous:'2.6.0',objectives:archive})]]);
  for(const [sha,body] of p.objects)all.set('v2/objects/'+sha+'.json',body);
  return check.load('memory',path=>{
    const body=all.get(path);
    if(body===undefined)throw Error('Missing '+path);
    return Buffer.from(body,'utf8');
  });
}
const corpus=courseCorpus();
function successor(b:NextBuild){
  const p=project({version:next.version,previous:next.previous,objectives:b.objectives,teaching:b.teaching,
    topics:b.topics,title:b.title,measure:false});
  return files(p,next.version,next.previous,b.objectives,b.teaching,b.archive);
}

test('baseline: the published 2.9.0 edition passes the brief’s original assertions',()=>{
  const old=compile();
  const p=project({version:'2.9.0',previous:'2.8.0',...old,measure:false,title:id=>corpus.passages.find(x=>x.id===id)!.title});
  a.deepEqual(check.baseline(files(p,'2.9.0','2.8.0',old.objectives,old.teaching,old.archive)),
    {lessons:166,mapped:2035,additional:2005,groups:146});
});

const maps=loadDecisions();
test('successor, staged: the current lessons extend every published edition and name what remains',()=>{
  const r=check.successor(successor(compileNext()),{maps});
  a.deepEqual([r.version,r.previous,r.chain],['2.13.0','2.12.0',['2.10.0','2.11.0','2.12.0']]);
  a.equal(r.release,false);
  a.equal(r.undecided,0);
  a.ok((r.mapped as number)>=2737,'2.10.0 already reads through sg.68.PWTE');
});

test('successor, release: orders 1–4,040, no deferred lesson and a shippable decision everywhere',()=>{
  // The real lessons, completed with test-only placeholders for unauthored units.
  const c=fixtureCompletion(loadLessons().lessons,maps),build=compileNext({mode:'release',lessons:c.lessons,decisions:c.decisions});
  const data=successor(build);
  a.deepEqual(check.successor(data,{release:true,maps:c.decisions}),{version:'2.13.0',previous:'2.12.0',chain:['2.10.0','2.11.0','2.12.0'],
    lessons:build.objectives.length,inventory:331,mapped:4040,last:'sg.101.HQW4',next:'sg.101.V15C',remainingGroups:0,deferred:0,
    decidedUnits:237,undecided:0,release:true});
  // A map that names a lesson which does not read those lines is not a decision.
  const foreign=new Map(c.decisions),d=structuredClone(c.decisions.get('group.8Q6')!);
  d.lines[0].lesson=build.objectives.find(o=>o.passageId==='group.W9Z')!.id;
  foreign.set('group.8Q6',d);
  a.throws(()=>check.successor(data,{release:true,maps:foreign,distribution:false}),/shippable decisions: group.8Q6/);
  const missing=new Map(c.decisions);
  missing.delete('group.0T7');
  a.throws(()=>check.successor(data,{release:true,maps:missing,distribution:false}),/group.0T7 no map/);
  // An edition that stops short of order 4,040 (here, without the closing shabad) is not a release,
  // and once 2.12.0 has shipped that shabad, it also withdraws a published row.
  const short=successor(compileNext({lessons:loadLessons().lessons.filter(u=>!u.origins.includes('maajh.8Q6'))}));
  const before=check.storedEditions().filter(e=>e.version!=='2.12.0');
  a.throws(()=>check.successor(short,{release:true,maps,distribution:false,editions:before}),/orders 1–4,040/);
  a.throws(()=>check.successor(short,{release:true,maps,distribution:false}),/2\.12\.0 inventory kept/);
  // An edition that drops a 2.10.0 story's first excerpt breaks the chain.
  const stored=check.storedEditions(),story=stored[0].manifest.catalog.find(e=>!e.focus.archived&&e.strand==='siree')!;
  const moved=structuredClone(stored);
  moved[0].manifest.catalog.find(e=>e.id===story.id)!.focus.spans[0]=['sg.1.X'];
  a.throws(()=>check.successor(data,{release:true,maps:c.decisions,distribution:false,editions:moved}),/keeps its first excerpt/);
});
