import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {join,relative} from 'node:path';
import type {Decision} from '../../scripts/ang100-check';
import type {Unit} from './author';
import {units} from './units';

// Build-only lesson registry for Teaching 2.10.0, the Ang 100 edition. The published list in
// units.ts (which may be edited in place) comes first. Every module in
// siree/ and maajh/ contributes each exported Unit. A file's order and name
// never decide the path; the compiler orders lessons by source.
export const lessonDirs=['siree','maajh'] as const;
const app=join(__dirname,'..','..');
export function isUnit(x:unknown):x is Unit{
  return !!x&&typeof x==='object'&&'stories' in x&&'focus' in x&&'origins' in x&&'id' in x;
}
export function lessonFiles(root=__dirname){
  return lessonDirs.flatMap(d=>{
    const dir=join(root,d);
    return existsSync(dir)?readdirSync(dir).filter(f=>f.endsWith('.ts')&&!/\.(test|d)\.ts$/.test(f)).sort().map(f=>join(dir,f)):[];
  });
}
export type Registry={lessons:Unit[];files:Map<string,string>};
export function loadLessons(root=__dirname):Registry{
  const files=new Map<string,string>(),lessons:Unit[]=[];
  const add=(u:Unit,file:string)=>{
    if(files.has(u.id))throw Error('Duplicate lesson '+u.id+' in '+file+' and '+files.get(u.id));
    files.set(u.id,file);lessons.push(u);
  };
  for(const u of units)add(u,'curriculum/life/units.ts');
  for(const file of lessonFiles(root)){
    // Synchronous on purpose: the compiler and its tests are synchronous.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod=require(file) as Record<string,unknown>;
    const found=[...new Set(Object.values(mod).filter(isUnit))];
    if(!found.length)throw Error('No lesson exported by '+file);
    for(const u of found)add(u,relative(app,file).replaceAll('\\','/'));
  }
  return {lessons,files};
}
// One decision map per review unit: curriculum/ang100/units/<CODE>.json.
export function loadDecisions(dir=join(app,'curriculum','ang100','units')){
  const maps=new Map<string,Decision>();
  if(!existsSync(dir))return maps;
  for(const f of readdirSync(dir).filter(f=>f.endsWith('.json')).sort()){
    const d=JSON.parse(readFileSync(join(dir,f),'utf8')) as Decision;
    if(d.group!=='group.'+f.slice(0,-'.json'.length))throw Error('Decision map '+f+' names '+d.group);
    maps.set(d.group,d);
  }
  return maps;
}
