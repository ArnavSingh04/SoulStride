import {isDeepStrictEqual as same} from 'node:util';
import type {Objective} from '../../shared/v1';
import type {Story} from './compile';
import {next,type NextBuild} from './next';
import {byAng,occurrences,sourceOrder} from '../ang100/coverage';

// Scope for the first complete teaching edition through Sohila. A change
// in absolute position or chunk does not change any Siree learning content.
export function throughSohila(archive:Objective[],stories:Story[]){
  const preserved=archive.filter(o=>o.id.startsWith('siree.'));
  const rewritten=archive.filter(o=>!o.id.startsWith('siree.'));
  if(preserved.length!==108||rewritten.length!==77||
     !rewritten.every(o=>/^(japji|sodar|sopurakh|sohila)\./u.test(o.id)))
    throw Error('Unexpected 2.7.0 inventory');
  const pending=stories.filter(o=>o.focus.archived);
  if(!same(pending.map(o=>o.id),preserved.map(o=>o.id)))throw Error('Expected exactly the original Siree Raag sequence');
  for(const [i,{focus,...o}] of pending.entries()){
    const old=preserved[i];
    if(!same({...o,order:old.order},old)||!same(focus.origins,[old.id])||!same(focus.spans,[old.lineIds]))
      throw Error('Changed deferred story '+o.id);
  }
  const covered=stories.filter(o=>!o.focus.archived);
  const ids=covered.flatMap(o=>o.focus.origins).sort();
  if(!same(ids,rewritten.map(o=>o.id).sort())||covered.some(o=>!o.focus.origins.includes(o.id)))
    throw Error('Incomplete rewrite through Sohila or unapproved expansion');
  return {rewritten:ids.length,deferred:pending.length,
    deferredVariants:pending.reduce((n,o)=>n+o.variants.length,0),
    deferredOccurrences:pending.reduce((n,o)=>n+o.lineIds.length,0)};
}

// Scope for Teaching 2.10.0, the Ang 100 edition: every occurrence from Japji Sahib through the
// shabad that crosses Ang 100 (orders 1–4,040, ending sg.101.HQW4). Applies
// only to a release build of the successor; throughSohila stays the scope
// of 2.9.0.
export function throughAng100(build:NextBuild){
  const issues:string[]=[];
  const check=(ok:unknown,why:string)=>{if(!ok)issues.push(why)};
  const {objectives,teaching:{inventory},archive,fresh,plan}=build;
  check(build.mode==='release','Release build required');
  const archived=objectives.filter(o=>o.focus.archived).map(o=>o.id);
  check(!archived.length,'Archived lessons remain: '+archived.slice(0,8).join(', '));
  const canonical=sourceOrder(next.last);
  const ids=inventory.flatMap(r=>r.lineIds);
  check(ids.length===next.last&&canonical.length===next.last&&ids.every((k,i)=>canonical[i].id===k),
    'Inventory is not the first '+next.last+' occurrences in order');
  check(new Set(ids).size===ids.length,'An occurrence is owned twice');
  check(ids.at(-1)==='sg.101.HQW4'&&plan.through.next==='sg.101.V15C','Unexpected closing occurrence '+ids.at(-1));
  const rows=[...archive.map(({id,passageId,author,ang,lineIds})=>({id,passageId,author,ang,lineIds})),...fresh];
  check(same(inventory,rows),'Inventory must be the 2.7.0 archive followed by every new group in source order');
  const owners=objectives.flatMap(o=>o.focus.origins);
  check(same([...owners].sort(),inventory.map(r=>r.id).sort()),'Each inventory row needs exactly one lesson');
  for(const o of objectives){
    const views=new Set(o.variants.map(v=>v.locale+'.'+v.stage));
    check(o.variants.length===12&&views.size===12,'Incomplete profiles '+o.id);
  }
  const units=plan.units.map(u=>u.group);
  check(units.length===237&&units.every(g=>build.decided.has(g)),
    'Undecided review units: '+units.filter(g=>!build.decided.has(g)).slice(0,8).join(', '));
  const list=occurrences(build,next.last),angs=byAng(list,build);
  const gaps=list.filter(o=>o.role==='gap');
  check(!gaps.length,'Occurrences without a decision: '+gaps.slice(0,8).map(o=>o.id).join(', '));
  // No page may vanish between two decided ones, and each page must open in
  // at least one playable lesson.
  const pages=angs.map(a=>a.ang);
  check(pages.length===next.through&&pages.every((a,i)=>a===i+1),'Skipped Ang between '+pages[0]+' and '+pages.at(-1));
  for(const a of angs){
    const total=canonical.filter(o=>o.ang===a.ang).length;
    check(a.occurrences===total&&a.roles.gap===0,'Ang '+a.ang+' has undecided occurrences');
    check(a.lessons.length>0,'Ang '+a.ang+' opens in no lesson');
  }
  if(issues.length)throw Error('Teaching '+next.version+' scope\n'+issues.slice(0,24).join('\n'));
  return {lessons:objectives.length,profiles:objectives.reduce((n,o)=>n+o.variants.length,0),
    inventory:inventory.length,occurrences:ids.length,units:build.decided.size,angs:angs.length,
    taughtOnEveryAng:angs.every(a=>a.roles.focus+a.roles.support>0),
    withoutFocusOrSupport:angs.filter(a=>a.roles.focus+a.roles.support===0).map(a=>a.ang),
    branches:objectives.filter(o=>!o.focus.origins.length).length,
    merged:objectives.filter(o=>o.focus.origins.length>1).length};
}
