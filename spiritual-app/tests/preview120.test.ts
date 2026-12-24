import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import * as v120 from './preview120/shared/v2';
import {acceptManifest as accept120} from './preview120/mobile/delivery';
import {acceptManifest,channel} from '../mobile/delivery';
import {linkEntry} from '../mobile/pathProbe';
import {matchesStory,recommend} from '../mobile/learning';
import {empty} from '../mobile/model';
import {validateManifest,teachingMajor,type CourseManifest,type Seed} from '../shared/v2';
import {compile} from '../curriculum/life/compile';
import {compileNext} from '../curriculum/life/next';
import {project,type Projection} from '../curriculum/life/project';
import {units} from '../curriculum/life/units';
import {courseCorpus} from '../curriculum/v2/extended';
import {fixtureDecisions,fixtureLessons} from './fixtures/ang100';

// Preview 120 (build 120, source 9d955f1, same files at 57bd63d) validates
// course manifests with the code vendored in tests/preview120. Those files
// are verbatim `git show 57bd63d:spiritual-app/<path>` blobs. Never edit them.
const vendored:Record<string,string>={
  'shared/v2.ts':'9e57459f377f19889b8665f7b178384881864df1a4afeb7a5723661b9fe7d95d',
  'shared/teaching.ts':'880df29829fa443067c3aeb711d4ec3bf3a2b7253d5736bdf80ad679577ddae7',
  'shared/v1.ts':'1f2d43fddc72868424a680460bc8c849f5a025312a772931b898f7a2c766c9dd',
  'mobile/delivery.ts':'f0e05edb0a57687b16dd00927a789b82534c725caf3e3d17602887563a29073d',
  'mobile/endpoint.ts':'43fa48bd0bd5ef605672ebba2ce7ef3c97b6bed9e8a01bb2d63731518fddf3b0',
};
const lf=(p:string)=>readFileSync(p,'utf8').replace(/\r\n/g,'\n');
const corpus=courseCorpus();
const old=compile();
const released=project({version:'2.9.0',previous:'2.8.0',...old,measure:false,
  title:id=>corpus.passages.find(p=>p.id===id)!.title});
const next=(build:ReturnType<typeof compileNext>)=>project({version:'3.0.0',previous:'2.9.0',objectives:build.objectives,
  teaching:build.teaching,topics:build.topics,title:build.title,measure:false});
const staged=next(compileNext());
const lessons=[...units,...fixtureLessons()];
const full=next(compileNext({mode:'release',lessons,decisions:fixtureDecisions(lessons)}));
const editions:[string,Projection][]=[['staged',staged],['synthetic release',full]];
const relabel=(m:CourseManifest,version:string)=>({...structuredClone(m),version});
const seedOf=(p:Projection):Seed=>p.seed;

test('the vendored Preview 120 acceptance path is byte-identical to 57bd63d',()=>{
  for(const [path,digest] of Object.entries(vendored)){
    const here=createHash('sha256').update(lf(join(__dirname,'preview120',path))).digest('hex');
    a.equal(here,digest,path);
  }
  // The rest of the app still ships the same validators for 2.x editions.
  a.equal(lf(join(__dirname,'preview120/shared/teaching.ts')),lf(join(__dirname,'../shared/teaching.ts')));
  a.equal(released.digest,'5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a');
});

test('Preview 120 rejects every 3.0.0 edition, only because of its major version',()=>{
  const seed=seedOf(released);
  for(const [name,p] of editions){
    a.throws(()=>v120.validateManifest(p.manifest),/Incompatible content/,name);
    a.throws(()=>v120.validateManifest(p.manifest,released.manifest),/Incompatible content/,name);
    a.throws(()=>accept120(p.manifest,p.digest,seed),/Incompatible content/,name);
    // The same bytes labelled 2.10.0 would pass: catalogue size, new strands,
    // chapters, inventory, merges and splits are within 120's limits. The
    // incompatibility is the label alone, so 3.0.0 needs its own channel.
    const same=relabel(p.manifest,'2.10.0');
    a.equal(v120.validateManifest(same,released.manifest),same,name);
    a.equal(v120.validateManifest(released.manifest,{...same,previous:'2.9.0'}),released.manifest,name+' rollback');
  }
});

test('the current client accepts 3.0.0 after 2.9.0 and rolls back to 2.9.0 with either seed',()=>{
  for(const [name,p] of editions){
    a.equal(validateManifest(p.manifest,released.manifest),p.manifest,name);
    a.equal(validateManifest(released.manifest,p.manifest),released.manifest,name+' rollback');
    for(const seed of [seedOf(released),seedOf(p)]){
      a.equal(acceptManifest(p.manifest,p.digest,seed,released.manifest),p.manifest,name);
      a.equal(acceptManifest(released.manifest,released.digest,seed,p.manifest),released.manifest,name+' rollback');
    }
    a.throws(()=>validateManifest(relabel(p.manifest,'4.0.0'),released.manifest),/Incompatible/);
    // A published story's first excerpt is where a learner's reading resumes.
    const moved=structuredClone(p.manifest),e=moved.catalog.find(x=>x.id==='japji.33')!;
    e.focus!.spans.reverse();
    e.lineIds=e.focus!.spans.flat();
    a.doesNotThrow(()=>validateManifest(moved));
    a.throws(()=>validateManifest(moved,released.manifest),/Broken teaching map/);
    for(let a1=1;a1<=1430;a1+=12)a.equal(p.manifest.chunks['ang.'+a1].sha256,released.manifest.chunks['ang.'+a1].sha256);
  }
});

test('only a client that asks for the 3.x channel sends the capability, and only for the descriptor',async()=>{
  const base='https://example.org',seen:[string,string|null][]=[];
  const api=channel(base,async(url,init)=>{
    seen.push([String(url),new Headers(init?.headers).get('X-Teaching-Major')]);
    if(url===base+'/v2/access')return Response.json({ttl:120,token:'t'.repeat(43)});
    if(url===base+'/v2/teaching')return Response.json({sha256:'e'.repeat(64),bytes:20});
    return new Response('{"x":1}',{headers:{'content-type':'application/json'}});
  });
  await api.current();
  await api.object({sha256:'e'.repeat(64),bytes:20});
  a.equal(teachingMajor,3);
  a.deepEqual(seen.map(([u,h])=>[u.slice(base.length),h]),[['/v2/access',null],['/v2/teaching','3'],['/v2/objects/'+'e'.repeat(64),null]]);
});

test('every 2.9.0 identity, destination, excerpt and completion survives in 3.0.0',()=>{
  for(const [name,p] of editions){
    const after=p.manifest.catalog,before=released.manifest.catalog;
    const inventory=released.manifest.teaching!.inventory;
    a.deepEqual(p.manifest.teaching!.inventory.slice(0,185),inventory,name);
    for(const id of [...inventory.map(r=>r.id),...before.map(e=>e.id)]){
      const e=linkEntry(id,after);
      a.ok(e&&matchesStory(e,id),name+' '+id);
    }
    for(const e of before.filter(e=>!e.focus!.archived))
      a.deepEqual(after.find(x=>x.id===e.id)!.focus!.spans[0],e.focus!.spans[0],e.id);
    const kept=after.map(e=>e.id).filter(id=>before.some(e=>e.id===id));
    a.deepEqual(kept,before.map(e=>e.id).filter(id=>kept.includes(id)),name+' keeps relative order');
    // Progress is keyed by lesson and occurrence IDs, never by order or batch.
    const done=Object.fromEntries(before.map(e=>[e.id,{at:'2026-12-01T00:00:00Z',score:100,due:'2026-12-03'}]));
    const s={...empty,ready:true,locale:'en' as const,stage:'young' as const,done,bookmarks:['sg.50.TTRY'],
      positions:{'japji-sahib':'jp.292'}};
    const plan=recommend(s,after,undefined,'2026-12-02');
    a.ok(plan.entry,name);
    a.equal(Object.keys(s.done).length*25,before.length*25);
  }
});
