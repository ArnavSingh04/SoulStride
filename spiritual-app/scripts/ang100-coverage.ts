import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pack} from '../mobile/content';
import {compileNext,next,type Mode} from '../curriculum/life/next';
import {sha} from '../curriculum/life/project';
import {byAng,byUnit,occurrences,roles,type Role} from '../curriculum/ang100/coverage';

// Coverage of the Ang 100 edition by the canonical source, per Ang 1–101 and
// per review unit. Ties itself to the built projection: the in-process
// compile must reproduce dist/next/course-v2.json byte for byte.
//   npm run pack:build:next && npm run course:coverage [-- --dist dist/next --out dist/ang100]
// Japji Sahib to Sohila have no decision maps; their roles are derived from
// authored excerpts (focus) and surrounding passages (context) and labelled so.
const args=process.argv.slice(2);
const opt=(name:string,fallback:string)=>args.includes(name)?args[args.indexOf(name)+1]:fallback;
const root=opt('--dist','dist/next'),out=opt('--out','dist/ang100');
if(!existsSync(join(root,'build.json')))throw Error('Build first: npm run pack:build:next');
const built=JSON.parse(readFileSync(join(root,'build.json'),'utf8')) as {mode:Mode;digest:string;reviewDigest:string};
const build=compileNext({mode:built.mode});
const review=JSON.stringify({...pack,schema:2,version:next.version,previous:next.previous,
  objectives:build.objectives,teaching:build.teaching});
if(sha(review)!==built.reviewDigest||sha(readFileSync(join(root,'course-v2.json'),'utf8'))!==built.reviewDigest)
  throw Error('Lessons changed since '+root+' was built. Run npm run pack:build:next again.');
const list=occurrences(build,next.last),angs=byAng(list,build),units=byUnit(list,build);
const authored=build.objectives.filter(o=>!o.focus.archived),archived=build.objectives.filter(o=>o.focus.archived);
const count=(role:Role)=>list.filter(o=>o.role===role).length;
const totals={version:next.version,mode:built.mode,digest:built.digest,occurrences:list.length,
  last:list.at(-1)!.id,inventory:build.teaching.inventory.reduce((n,r)=>n+r.lineIds.length,0),
  roles:Object.fromEntries(roles.map(r=>[r,count(r)])),derived:list.filter(o=>o.derived).length,
  covered:list.filter(o=>o.role!=='gap').length,readInAuthoredLesson:list.filter(o=>o.lessons.length).length,
  contextOnly:count('context'),gaps:count('gap'),
  insights:{decided:units.filter(u=>!u.derived).reduce((n,u)=>n+u.insights,0),
    derived:units.filter(u=>u.derived).reduce((n,u)=>n+u.insights,0),untaught:units.reduce((n,u)=>n+u.untaught,0)},
  lessons:{playable:build.objectives.length,authored:authored.length,archived:archived.length,
    profiles:build.objectives.reduce((n,o)=>n+o.variants.length,0)},
  units:{total:units.length,derived:units.filter(u=>u.derived).length,decided:units.filter(u=>u.status==='decided').length,
    pendingRewrite:units.filter(u=>u.status==='pending-rewrite').length,pendingNew:units.filter(u=>u.status==='pending-new').length,
    undecided:units.filter(u=>u.status==='undecided').length},
  angs:{total:angs.length,fullyDecided:angs.filter(a=>!a.roles.gap).length,withGap:angs.filter(a=>a.roles.gap).map(a=>a.ang),
    withoutAuthoredLesson:angs.filter(a=>!a.lessons.length).map(a=>a.ang),
    withoutFocusOrSupport:angs.filter(a=>a.roles.focus+a.roles.support===0).map(a=>a.ang)},
  lastCompleteAng:Math.max(0,...angs.filter((a,i)=>angs.slice(0,i+1).every(x=>!x.roles.gap)).map(a=>a.ang)),
  firstUnresolved:list.find(o=>o.role==='gap')?.id??null};
mkdirSync(out,{recursive:true});
writeFileSync(join(out,'coverage.json'),JSON.stringify({totals,angs,units,gaps:build.gaps,
  occurrences:list.map(({id,order,ang,unit,role,derived,lesson})=>({id,order,ang,unit,role,derived,lesson}))},null,1)+'\n');
const cells=(r:Record<Role,number>)=>roles.map(k=>r[k]||'').join(' | ');
const md=[
  '# Ang 100 coverage · '+next.version+' ('+built.mode+')','',
  'Built from `'+root+'` (manifest `'+built.digest+'`). Counts follow the canonical source order. Roles from Japji Sahib to Sohila are **derived** from authored excerpts (focus) and surrounding passages (context); Siree Raag and Raag Maajh roles come from the decision maps in `curriculum/ang100/units`. An occurrence without a valid decision for a shipped lesson is a **gap**.','',
  '| Measure | Count |','|---|---:|',
  '| Occurrences, orders 1–'+list.length+' (last `'+totals.last+'`) | '+list.length+' |',
  '| In the shipped inventory | '+totals.inventory+' |',
  '| With a decision or derived role | '+totals.covered+' |',
  '| Read in at least one authored lesson | '+totals.readInAuthoredLesson+' |',
  ...roles.map(r=>'| Role: '+r+' | '+totals.roles[r]+' |'),
  '| Derived roles (Japji Sahib to Sohila) | '+totals.derived+' |',
  '| Distinct insights taught (decision maps) | '+totals.insights.decided+' |',
  '| Authored lessons opening in a derived unit | '+totals.insights.derived+' |',
  '| Insights recorded as untaught | '+totals.insights.untaught+' |',
  '| Playable lessons (authored + archived) | '+totals.lessons.playable+' ('+totals.lessons.authored+' + '+totals.lessons.archived+') |',
  '| Profiles | '+totals.lessons.profiles+' |',
  '| Units decided / derived / pending rewrite / pending new / undecided | '+[totals.units.decided,totals.units.derived,
    totals.units.pendingRewrite,totals.units.pendingNew,totals.units.undecided].join(' / ')+' |',
  '| Last complete Ang | '+totals.lastCompleteAng+' |',
  '| First unresolved occurrence | '+(totals.firstUnresolved?'`'+totals.firstUnresolved+'`':'none')+' |','',
  '## Per Ang','',
  '| Ang | Occ. | '+roles.join(' | ')+' | Derived | Insights | Authored lessons | Archived |',
  '|---:|---:|'+roles.map(()=>'---:').join('|')+'|---:|---:|---|---:|',
  ...angs.map(a=>'| '+a.ang+' | '+a.occurrences+' | '+cells(a.roles)+' | '+(a.derived||'')+' | '+(a.insights||'')+' | '+
    (a.lessons.length?a.lessons.length+': '+a.lessons.slice(0,4).join(', ')+(a.lessons.length>4?' …':''):'—')+' | '+(a.archived.length||'')+' |'),
  '','## Per unit','',
  '| Unit | Title | Angs | Status | Occ. | '+roles.join(' | ')+' | Insights | Untaught | Lessons |',
  '|---|---|---|---|---:|'+roles.map(()=>'---:').join('|')+'|---:|---:|---|',
  ...units.map(u=>'| `'+u.unit+'` | '+u.title.replaceAll('|','/')+' | '+u.angs[0]+(u.angs[1]!==u.angs[0]?'–'+u.angs[1]:'')+' | '+u.status+
    ' | '+u.occurrences+' | '+cells(u.roles)+' | '+(u.insights||'')+' | '+(u.untaught||'')+' | '+
    (u.lessons.join(', ')||u.archived.map(x=>x+' (archived)').join(', ')||'—')+' |'),
  '','## Gaps','',
  ...(build.gaps.length?build.gaps.map(g=>'- '+g.kind+' · `'+g.id+'`'+(g.group?' · '+g.group:'')+' · '+g.why):['None.']),''].join('\n');
writeFileSync(join(out,'coverage.md'),md);
console.log({...totals,angs:{...totals.angs,withGap:totals.angs.withGap.length,withoutAuthoredLesson:totals.angs.withoutAuthoredLesson.length,
  withoutFocusOrSupport:totals.angs.withoutFocusOrSupport.length}});
