import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pack} from '../mobile/content';
import {compile} from '../curriculum/life/compile';
import {editorial} from '../curriculum/life/editorial';
import {courseCorpus} from '../curriculum/v2/extended';
import {project,sha as hash,writeProjection} from '../curriculum/life/project';

// Teaching 2.9.0, the published edition. Its bytes are pinned in the ledger.
// The successor builds separately with scripts/course-next.ts.
export function buildCourse(version='2.9.0',previous:string|null='2.8.0',out='dist/v2'){
  const corpus=courseCorpus();
  const {objectives,teaching,topics,archive}=compile();
  const p=project({version,previous,objectives,teaching,topics,title:id=>corpus.passages.find(p=>p.id===id)!.title});
  writeProjection(out,p);
  const archived=JSON.stringify({...pack,schema:2,version:'2.7.0',previous:'2.6.0',objectives:archive});
  if(hash(archived)!=='fa13f7ef6281f8a565a0516c20ccebde75729d45234924a10396a769c397edd4')throw Error('2.7.0 drift');
  writeFileSync(join(out,'../archive-2.7.json'),archived);
  const review=JSON.stringify({...pack,schema:2,version,previous,objectives,teaching});
  writeFileSync(join(out,'../course-v2.json'),review);
  const notes={version,digest:p.digest,...editorial(archive,objectives)};
  writeFileSync(join(out,'../editorial.json'),JSON.stringify(notes,null,2));
  console.log({version,digest:p.digest,reviewDigest:hash(review),lessons:objectives.length,
    profiles:objectives.reduce((a,o)=>a+o.variants.length,0),segments:Object.keys(p.manifest.chunks).length,
    raw:p.raw,wire:p.wire,manifestBytes:Buffer.byteLength(p.body),seedBytes:Buffer.byteLength(JSON.stringify(p.seed))});
  return p.seed;
}
buildCourse();
