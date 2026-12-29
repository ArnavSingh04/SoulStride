import type {Localized,Objective} from '../../shared/v1';
import type {Focus,InventoryRow,Teaching} from '../../shared/teaching';
import {starter,type Topic} from '../../shared/v2';
import {pack} from '../../mobile/content';
import {checkDecision,checkUnit,groupLines,type Decision} from '../../scripts/ang100-check';
import {topicFor} from '../topics';
import {revise} from '../revision';
import {validatePack} from '../validate';
import {courseCorpus} from '../v2/extended';
import {loadPlan,sections,type Plan,type PlanUnit} from '../ang100/sections';
import {variants,type Unit} from './author';
import type {Story} from './compile';
import {loadDecisions,loadLessons} from './registry';

// The Ang 100 edition (working label 3.0.0), built as a chain of interim 2.x
// editions on the existing teaching pointer: 2.10.0, 2.11.0 and 2.12.0 (published;
// 2.12.0 is the complete Ang 100 edition), then 2.13.0 … Preview 120 accepts, renders and continues each one over its 2.9.0
// seed and over any earlier interim edition it cached (tests/preview120.test.ts).
// Cutting the next edition: curriculum/ang100/RELEASE.md. Build-only.
//
// The inventory is append-only: the 185 rows of the 2.7.0 archive, then one
// row per new source group from the Ang 100 plan, in source order. Rows
// identify progress. Lessons claim rows through `origins`, are ordered by
// source and may split (a branch claims nothing) or merge (claims several).
//
// staged:  any number of lessons. A rewrite group without its lesson keeps
//          its archived 2.7 entry. New groups are shipped up to the last
//          contiguous authored one, so every shipped row has a lesson.
// release: through the closing shabad (order 4,040), nothing archived, every
//          review unit decided. See throughAng100 in scope.ts.
export type Mode='staged'|'release';
export const next={version:'2.13.0',previous:'2.12.0',through:101,last:4040} as const;
export type Gap={kind:'pending-rewrite'|'partial-rewrite'|'pending-new'|'excluded'|'decision'|'map-without-lesson'|
  'untaught-insight';id:string;group?:string;why:string};
export type NextBuild={mode:Mode;objectives:Story[];teaching:Teaching;topics:Map<string,Topic>;archive:Objective[];
  title:(passageId:string)=>Localized;plan:Plan;lessons:Map<string,Unit>;files:Map<string,string>;
  decisions:Map<string,Decision>;fresh:InventoryRow[];shippedNew:number;gaps:Gap[];notes:string[];
  decided:Set<string>};

function fail(list:string[],why:string):never{
  throw Error(why+'\n'+list.slice(0,24).join('\n')+(list.length>24?'\n… '+(list.length-24)+' more':''));
}
// floor: inventory rows already shipped by a published edition. A staged build
// that would withdraw any of them fails instead of shrinking the course.
export function compileNext(options:{mode?:Mode;lessons?:Unit[];files?:Map<string,string>;
  decisions?:Map<string,Decision>;plan?:Plan;floor?:number}={}):NextBuild{
  const mode=options.mode??'staged',release=mode==='release';
  const plan=options.plan??loadPlan();
  const corpus=courseCorpus(next.through);
  const archive=revise(pack.objectives);
  const issues=validatePack({...pack,objectives:archive},corpus);
  if(issues.length)fail(issues,'Invalid 2.7.0 archive');
  const source=new Map(corpus.lines.map(l=>[l.id,l]));
  const byId=new Map(archive.map(o=>[o.id,o]));
  const archived:InventoryRow[]=archive.map(({id,passageId,author,ang,lineIds})=>({id,passageId,author,ang,lineIds}));
  const fresh:InventoryRow[]=plan.units.filter(u=>u.kind==='new').map(u=>{
    const lineIds=groupLines(u.group),first=source.get(lineIds[0]);
    if(!first?.ang||lineIds.length!==u.count||lineIds[0]!==u.first||lineIds.at(-1)!==u.last||
      lineIds.some(k=>source.get(k)?.author!==first.author))throw Error('Plan and reader disagree at '+u.group);
    return {id:u.primary,passageId:u.group,author:first.author,ang:first.ang,lineIds};
  });
  const rows=[...archived,...fresh];
  const ordered=rows.flatMap(r=>r.lineIds);
  if(ordered.length!==next.last||ordered.some((k,i)=>source.get(k)?.order!==i+1))throw Error('Non-contiguous source inventory');
  const rowIndex=new Map(rows.map((r,i)=>[r.id,i]));
  const lineRow=new Map(rows.flatMap((r,i)=>r.lineIds.map(k=>[k,i] as const)));
  const position=new Map(ordered.map((k,i)=>[k,i]));
  const registry=options.lessons?{lessons:options.lessons,files:options.files??new Map<string,string>()}:loadLessons();
  const decisions=options.decisions??loadDecisions();
  const gaps:Gap[]=[],notes:string[]=[];

  // 1. Each lesson on its own: manuscript, profiles, excerpt, author, claims.
  const problems=new Map<string,string[]>();
  const seen=new Set<string>();
  for(const u of registry.lessons){
    const list:string[]=[];
    if(seen.has(u.id))fail([u.id],'Duplicate lesson');
    seen.add(u.id);
    const r=checkUnit(u,registry.files.get(u.id));
    list.push(...r.issues);notes.push(...r.notes);
    if(!u.focus.length||![u.movement,u.insight,u.tension,...u.mistake,u.change,u.later,u.caution].every(s=>s?.trim()))
      list.push(u.id+': missing editorial decision');
    const lines=u.focus.flat();
    const author=source.get(lines[0])?.author;
    if(lines.some(k=>source.get(k)?.author!==author))list.push(u.id+': excerpts must share the author of '+lines[0]);
    for(const span of u.focus)for(const [i,k] of span.entries()){
      if(!source.has(k)||!position.has(k))list.push(u.id+': '+k+' is outside orders 1–'+next.last);
      else if(i&&position.get(k)!==position.get(span[i-1])!+1)list.push(u.id+': excerpt breaks at '+k);
    }
    if(new Set(lines).size!==lines.length)list.push(u.id+': repeated excerpt line');
    const touched=new Set(lines.map(k=>rows[lineRow.get(k)??-1]?.passageId));
    for(const k of u.origins){
      const row=rows[rowIndex.get(k)??-1];
      if(!row)list.push(u.id+': unknown origin '+k);
      else if(!touched.has(row.passageId))list.push(u.id+': origin '+k+' needs an excerpt in '+row.passageId);
    }
    if(new Set(u.origins).size!==u.origins.length)list.push(u.id+': repeated origin');
    if(rowIndex.has(u.id)&&!u.origins.includes(u.id))list.push(u.id+': a lesson with a source identity must claim it');
    if(!u.topic){
      try{topicFor(u.id)}catch{list.push(u.id+': choose a topic')}
    }
    if(list.length)problems.set(u.id,list);
  }
  if(problems.size){
    const all=[...problems.values()].flat();
    if(release)fail(all,'Lessons fail the release checks');
    for(const [id,list] of problems)gaps.push({kind:'excluded',id,why:list.join('; ')});
  }
  let active=registry.lessons.filter(u=>!problems.has(u.id));
  const claimers=(list:Unit[])=>{
    const owner=new Map<string,string>();
    for(const u of list)for(const k of u.origins){
      if(owner.has(k))fail([k+' claimed by '+owner.get(k)+' and '+u.id],'Progress identity claimed twice');
      owner.set(k,u.id);
    }
    return owner;
  };

  // 2. Ship new groups up to the last contiguous authored one.
  let owner=claimers(active),shipped=0;
  for(;;){
    shipped=0;
    while(shipped<fresh.length&&owner.has(fresh[shipped].id))shipped++;
    const limit=archived.length+shipped;
    const keep=active.filter(u=>u.origins.every(k=>rowIndex.get(k)!<limit)&&u.focus.flat().every(k=>lineRow.get(k)!<limit));
    if(keep.length===active.length)break;
    for(const u of active.filter(u=>!keep.includes(u)))
      gaps.push({kind:'pending-new',id:u.id,why:'waits for an earlier new group ('+(fresh[shipped]?.passageId??'none')+')'});
    active=keep;owner=claimers(active);
  }
  const floor=options.floor;
  if(floor!==undefined&&archived.length+shipped<floor)
    fail([...gaps.filter(g=>g.kind!=='pending-new'||rowIndex.get(g.id)!<floor).map(g=>g.id+' '+g.why),
      ...fresh.slice(shipped,floor-archived.length).map(r=>r.passageId+' ('+r.id+') was published and has no valid lesson')],
      'A published edition already ships rows up to '+rows[floor-1].id);
  if(release&&(shipped!==fresh.length||gaps.length))
    fail([...gaps.map(g=>g.id+' '+g.why),...fresh.slice(shipped).map(r=>r.passageId+' has no lesson')],'Unfinished release');
  for(const r of fresh.slice(shipped))
    gaps.push({kind:'pending-new',id:r.id,group:r.passageId,why:owner.has(r.id)?'authored after a gap':'no lesson'});
  const inventory=rows.slice(0,archived.length+shipped);
  const teaching:Teaching={schema:1,inventory};
  for(const u of plan.units.filter(u=>u.kind==='rewrite')){
    const done=u.prior.filter(k=>owner.has(k));
    if(done.length===u.prior.length)continue;
    if(release)fail([u.group+' keeps '+u.prior.filter(k=>!owner.has(k)).join(', ')],'Archived lesson in release');
    gaps.push({kind:done.length?'partial-rewrite':'pending-rewrite',id:u.prior.filter(k=>!owner.has(k)).join(' '),
      group:u.group,why:done.length?'only '+done.join(', ')+' rewritten':'archived 2.7 lesson kept'});
  }

  // 3. Source order. A lesson sits at its earliest claimed row, a branch at
  // the row of its opening line, after the row's own lesson; ties follow the
  // opening line, then the ID. The 2.9.0 order is the special case without
  // branches or new rows.
  type Item={id:string;unit?:Unit;row?:InventoryRow;at:number;branch:number;open:number};
  const items:Item[]=active.map(u=>({id:u.id,unit:u,branch:u.origins.length?0:1,open:position.get(u.focus[0][0])!,
    at:u.origins.length?Math.min(...u.origins.map(k=>rowIndex.get(k)!)):lineRow.get(u.focus[0][0])!}));
  for(const r of archived)if(!owner.has(r.id))items.push({id:r.id,row:r,at:rowIndex.get(r.id)!,branch:0,open:position.get(r.lineIds[0])!});
  items.sort((a,b)=>a.at-b.at||a.branch-b.branch||a.open-b.open||(a.id<b.id?-1:a.id>b.id?1:0));
  const lookup=new Map(inventory.flatMap(r=>r.lineIds.map(k=>[k,r] as const)));
  const objectives:Story[]=[];
  const topics=new Map<string,Topic>();
  const trail=new Map<string,string>();
  for(const {id,unit} of items){
    const original=byId.get(id);
    const spans=unit?.focus??[original!.lineIds];
    const lineIds=spans.flat(),anchor=source.get(lineIds[0]);
    const groups=new Set(lineIds.map(k=>lookup.get(k)?.passageId));
    const context=inventory.filter(r=>groups.has(r.passageId)).flatMap(r=>r.lineIds);
    const passageId=lookup.get(lineIds[0])?.passageId;
    if(!anchor?.ang||!passageId||groups.has(undefined))throw Error('Unresolved '+id);
    const strand=id.split('.')[0],prior=trail.get(strand);
    const prerequisites=id===starter||!prior?[]:[prior];
    if(id==='japji.28.salute')prerequisites.push(starter);
    if(id!==starter)trail.set(strand,id);
    const focus:Focus={spans,context,origins:unit?.origins??[id],...(!unit?{archived:true}:{})};
    objectives.push({id,order:objectives.length,prerequisites,author:anchor.author,ang:anchor.ang,
      passageId,lineIds,quote:lineIds.map(k=>source.get(k)!.original).join('\n'),focus,
      variants:unit?variants(unit,unit.origins.flatMap(k=>byId.get(k)?.variants??[])):original!.variants});
    topics.set(id,unit?.topic??topicFor(id));
  }
  const checks=validatePack({...pack,objectives},corpus,new Map(objectives.map(o=>[o.id,o.focus])));
  if(checks.length)fail(checks,'Invalid successor edition');

  // 4. Decision maps for every shipped Siree and Maajh review unit.
  const lessons=new Map(active.map(u=>[u.id,u]));
  const story=new Map(objectives.map(o=>[o.id,o]));
  const inScope=(u:PlanUnit)=>u.kind==='rewrite'?u.prior.every(k=>owner.has(k)):fresh.indexOf(fresh.find(r=>r.passageId===u.group)!)<shipped;
  const decided=new Set<string>();
  const problemsBy:string[]=[];
  for(const u of plan.units){
    const d=decisions.get(u.group);
    if(!inScope(u)){
      if(d)gaps.push({kind:'map-without-lesson',id:u.group,group:u.group,why:'decision map for a group that is not shipped'});
      continue;
    }
    if(!d){problemsBy.push(u.group+': missing decision map');continue}
    const list=checkDecision(d,lessons);
    const ids=groupLines(u.group);
    let i=0;
    for(const run of d.lines??[]){
      const end=ids.indexOf(run.to,i);
      if(ids[i]!==run.from||end<0)break;
      const o=story.get(run.lesson);
      if(o&&ids.slice(i,end+1).some(k=>!o.focus.context.includes(k)))
        list.push(u.group+': '+run.from+'–'+run.to+' assigned to '+run.lesson+' outside its reading');
      i=end+1;
    }
    for(const s of d.insights??[])if(s.lesson&&!story.has(s.lesson))list.push(u.group+': insight '+s.id+' names an unshipped lesson');
    if(!(d.insights??[]).some(s=>s.lesson&&story.has(s.lesson)))list.push(u.group+': no insight is taught by a shipped lesson');
    if(!(d.lines??[]).some(r=>r.role==='focus'))list.push(u.group+': no focus occurrence');
    for(const s of d.insights??[])if(s.lesson===null)
      gaps.push({kind:'untaught-insight',id:s.id,group:u.group,why:(d.gaps??[]).map(g=>g.why).join('; ')||'untaught'});
    if(list.length)problemsBy.push(...list);
    else decided.add(u.group);
  }
  if(problemsBy.length){
    if(release)fail(problemsBy,'Incomplete decision maps');
    for(const p of problemsBy)gaps.push({kind:'decision',id:p.split(':')[0],group:p.split(':')[0],why:p});
  }
  const titles=sections(plan);
  const passages=new Map(corpus.passages.map(p=>[p.id,p.title]));
  const title=(id:string)=>titles.get(id)?.title??passages.get(id)!;
  return {mode,objectives,teaching,topics,archive,title,plan,lessons,files:registry.files,decisions,fresh,
    shippedNew:shipped,gaps,notes,decided};
}
