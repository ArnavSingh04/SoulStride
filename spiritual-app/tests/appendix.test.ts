import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {pack} from '../mobile/content';
import {compile} from '../curriculum/life/compile';
import {compileNext,next,type NextBuild} from '../curriculum/life/next';
import {project,type Projection} from '../curriculum/life/project';
import {units} from '../curriculum/life/units';
import {courseCorpus} from '../curriculum/v2/extended';
import type {Teaching} from '../shared/teaching';
import type {Objective} from '../shared/v1';
import {fixtureDecisions,fixtureLessons} from './fixtures/ang100';

// The owner brief's appendix check, ported to scripts/appendix-check.cjs. The
// 2.9.0 baseline assertions stay exactly as written; the Ang 100 edition has
// its own expectations. Builds stay in memory with the dist/ file layout.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const check=require('../scripts/appendix-check.cjs') as {
  baseline:(d:unknown)=>{lessons:number;mapped:number;additional:number;groups:number};
  successor:(d:unknown,o?:{release?:boolean;maps?:Map<string,unknown>;distribution?:boolean})=>Record<string,unknown>;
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

test('successor, staged: the current lessons form a valid prefix and name what remains',()=>{
  const r=check.successor(successor(compileNext()),{maps:new Map()});
  a.equal(r.version,'2.10.0');
  a.equal(r.release,false);
  a.ok((r.mapped as number)>=2035);
  a.equal(r.next,r.mapped===4040?'sg.101.V15C':r.next);
});

test('successor, release: orders 1–4,040, no deferred lesson and a shippable decision everywhere',()=>{
  const lessons=[...units,...fixtureLessons()],maps=fixtureDecisions(lessons);
  const data=successor(compileNext({mode:'release',lessons,decisions:maps}));
  a.deepEqual(check.successor(data,{release:true,maps}),{version:'2.10.0',lessons:296,inventory:331,mapped:4040,
    last:'sg.101.HQW4',next:'sg.101.V15C',remainingGroups:0,deferred:0,decidedUnits:237,undecided:0,release:true});
  // A map that names a lesson which does not read those lines is not a decision.
  const foreign=new Map(maps),d=structuredClone(maps.get('group.8Q6')!);
  d.lines[0].lesson='maajh.W9Z';
  foreign.set('group.8Q6',d);
  a.throws(()=>check.successor(data,{release:true,maps:foreign,distribution:false}),/shippable decisions: group.8Q6/);
  const missing=new Map(maps);
  missing.delete('group.0T7');
  a.throws(()=>check.successor(data,{release:true,maps:missing,distribution:false}),/group.0T7 no map/);
  a.throws(()=>check.successor(successor(compileNext()),{release:true,maps,distribution:false}),/orders 1–4,040/);
});
