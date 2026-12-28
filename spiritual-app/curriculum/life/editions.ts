import {createHash} from 'node:crypto';
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {validateManifest,type CourseManifest} from '../../shared/v2';

// Build-only. Every published teaching edition a phone can hold: the 2.9.0
// seed bundled in Preview 120 (rebuilt byte for byte from this repo) and each
// published interim edition after it, stored as its exact manifest bytes in
// curriculum/editions/<version>/manifest.json and pinned by the ledger.
export type Published={version:string;sha256:string;manifest:CourseManifest;source:string};
const app=join(__dirname,'..','..');
const sha=(s:string)=>createHash('sha256').update(s,'utf8').digest('hex');
export const rank=(v:string)=>v.split('.').reduce((n,p)=>n*100000+Number(p),0);
export const seedEdition='2.9.0';
type Entry={version:string;sha256:string;reviewDigest?:string;commit?:string;build?:number;objectives?:number};
export function ledgerEditions(root=app):Entry[]{
  return JSON.parse(readFileSync(join(root,'curriculum/ledger.json'),'utf8')).courseTeaching.published;
}
// The stored manifests, each checked against the ledger. Every published
// edition after the seed must be stored, since installed phones may hold it.
export function storedEditions(root=app):Published[]{
  const published=ledgerEditions(root),dir=join(root,'curriculum/editions');
  const found=existsSync(dir)?readdirSync(dir).filter(v=>/^\d+\.\d+\.\d+$/.test(v)):[];
  const out=found.map(version=>{
    const bytes=readFileSync(join(dir,version,'manifest.json'),'utf8');
    const entry=published.find(p=>p.version===version);
    if(!entry||sha(bytes)!==entry.sha256)throw Error('Stored manifest '+version+' is not the published edition');
    const manifest=JSON.parse(bytes) as CourseManifest;
    if(manifest.version!==version||!manifest.teaching)throw Error('Stored manifest '+version+' is mislabelled');
    return {version,sha256:entry.sha256,manifest,source:'curriculum/editions/'+version+'/manifest.json'};
  });
  for(const p of published)if(rank(p.version)>rank(seedEdition)&&!found.includes(p.version))
    throw Error('Store the published '+p.version+' manifest in curriculum/editions/'+p.version+'/manifest.json');
  return out.sort((a,b)=>rank(a.version)-rank(b.version));
}
// The chain a successor must accept: the seed edition, then every stored one.
export function chain(seed:{manifest:CourseManifest;digest:string},root=app):Published[]{
  const entry=ledgerEditions(root).find(p=>p.version===seedEdition);
  if(seed.manifest.version!==seedEdition||seed.digest!==entry?.sha256)throw Error('The '+seedEdition+' seed is not the published edition');
  return [{version:seedEdition,sha256:seed.digest,manifest:seed.manifest,source:'dist/v2/manifest.json'},...storedEditions(root)];
}
// A successor must name the newest published edition as previous, accept
// every edition a phone can hold, roll back to its previous, keep every
// identity and keep the first excerpt of every story authored in any of them.
export function successorIssues(m:CourseManifest,editions:Published[]){
  const issues:string[]=[];
  const newest=editions.at(-1)!;
  if(m.previous!==newest.version||rank(m.version)<=rank(newest.version))
    issues.push(m.version+' must follow '+newest.version+' (previous '+m.previous+')');
  for(const p of editions){
    const rows=p.manifest.teaching?.inventory??[],next=m.teaching?.inventory??[];
    const lost=rows.filter((r,i)=>JSON.stringify(next[i])!==JSON.stringify(r)).map(r=>r.id);
    if(lost.length)issues.push(p.version+' inventory rows withdrawn or changed: '+lost.slice(0,8).join(', '));
    for(const e of p.manifest.catalog){
      const peer=m.catalog.find(r=>r.id===e.id)??m.catalog.find(r=>r.focus?.origins.includes(e.id));
      if(!peer){issues.push(p.version+' '+e.id+' has no destination');continue}
      if(e.focus&&!e.focus.archived&&(peer.focus?.archived||JSON.stringify(peer.focus?.spans[0])!==JSON.stringify(e.focus.spans[0])))
        issues.push(p.version+' '+e.id+' changed its first excerpt (now '+peer.id+')');
    }
    try{validateManifest(m,p.manifest)}catch{issues.push(m.version+' is not accepted over '+p.version)}
  }
  try{validateManifest(newest.manifest,m)}catch{issues.push(m.version+' cannot roll back to '+newest.version)}
  return issues;
}
