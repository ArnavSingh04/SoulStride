import {existsSync,mkdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pack} from '../mobile/content';
import {compileNext,next,type Mode} from '../curriculum/life/next';
import {editorial} from '../curriculum/life/editorial';
import {throughAng100} from '../curriculum/life/scope';
import {project,sha,writeProjection} from '../curriculum/life/project';
import {chain,successorIssues} from '../curriculum/life/editions';
import type {CourseManifest} from '../shared/v2';

// The next interim edition of the Ang 100 course (next.version, e.g. 2.11.0).
// Never writes dist/v2.
//   npm run pack:build:next       staged: whatever lessons exist today
//   npm run pack:build:release    release: requires the whole Ang 100 scope
// Output: dist/next/{v2/manifest.json, v2/objects, v2/seed.json, course-v2.json,
// archive-2.7.json, editorial.json, build.json}. It is validated against every
// published edition a phone can hold: the 2.9.0 seed rebuilt in dist/v2 (must
// match the ledger) and each stored manifest in curriculum/editions.
const args=process.argv.slice(2);
const mode:Mode=args.includes('--release')?'release':'staged';
const out=args.includes('--out')?args[args.indexOf('--out')+1]:'dist/next';
if(!out||/^dist[\\/]?v2$|^dist[\\/]?$/.test(out))throw Error('Choose a separate output directory');
const seedPath='dist/v2/manifest.json';
if(!existsSync(seedPath))throw Error('Build 2.9.0 first: npm run pack:build');
const seedBytes29=readFileSync(seedPath,'utf8');
const editions=chain({manifest:JSON.parse(seedBytes29) as CourseManifest,digest:sha(seedBytes29)});
if(editions.at(-1)!.version!==next.previous)throw Error('next.previous must be the newest published edition, '+editions.at(-1)!.version);
const floor=Math.max(...editions.map(e=>e.manifest.teaching?.inventory.length??0));

const build=compileNext({mode,floor});
const scope=mode==='release'?throughAng100(build):undefined;
const {objectives,teaching,topics,archive,fresh}=build;
const p=project({version:next.version,previous:next.previous,objectives,teaching,topics,title:build.title});
// Accept over every edition a phone can hold, roll back to the previous one,
// keep every identity and every published story's first excerpt.
const issues=successorIssues(p.manifest,editions);
if(issues.length)throw Error('Not a valid successor of the published editions\n'+issues.slice(0,30).join('\n'));
rmSync(join(out,'v2'),{recursive:true,force:true});
mkdirSync(out,{recursive:true});
writeProjection(join(out,'v2'),p);
const archived=JSON.stringify({...pack,schema:2,version:'2.7.0',previous:'2.6.0',objectives:archive});
if(sha(archived)!=='fa13f7ef6281f8a565a0516c20ccebde75729d45234924a10396a769c397edd4')throw Error('2.7.0 drift');
writeFileSync(join(out,'archive-2.7.json'),archived);
const review=JSON.stringify({...pack,schema:2,version:next.version,previous:next.previous,objectives,teaching});
writeFileSync(join(out,'course-v2.json'),review);
const shipped=fresh.slice(0,build.shippedNew);
const notes={version:next.version,digest:p.digest,...editorial(archive,objectives,[...build.lessons.values()],shipped)};
writeFileSync(join(out,'editorial.json'),JSON.stringify(notes,null,2));
const seedBytes=Buffer.byteLength(JSON.stringify(p.seed));
const summary={version:next.version,previous:next.previous,mode,digest:p.digest,reviewDigest:sha(review),
  lessons:objectives.length,profiles:objectives.reduce((n,o)=>n+o.variants.length,0),
  archived:objectives.filter(o=>o.focus.archived).length,inventory:teaching.inventory.length,
  occurrences:teaching.inventory.reduce((n,r)=>n+r.lineIds.length,0),newGroups:build.shippedNew,
  lastOccurrence:teaching.inventory.at(-1)!.lineIds.at(-1),decidedUnits:build.decided.size,
  segments:Object.keys(p.manifest.chunks).length,raw:p.raw,wire:p.wire,manifestBytes:Buffer.byteLength(p.body),seedBytes,
  largestSegment:Math.max(...Object.values(p.manifest.chunks).map(d=>d.bytes)),gaps:build.gaps.length,
  acceptedOver:editions.map(e=>e.version+' '+e.sha256.slice(0,12)),rollbackTo:next.previous};
writeFileSync(join(out,'build.json'),JSON.stringify({...summary,scope,gaps:build.gaps,notes:build.notes},null,2)+'\n');
console.log(summary);
const kinds=new Map<string,number>();
for(const g of build.gaps)kinds.set(g.kind,(kinds.get(g.kind)??0)+1);
for(const [kind,n] of kinds)console.log('  gap',kind,'×',n);
for(const g of build.gaps.filter(g=>g.kind==='excluded'||g.kind==='decision').slice(0,20))console.log('  ',g.kind,g.id,g.why);
