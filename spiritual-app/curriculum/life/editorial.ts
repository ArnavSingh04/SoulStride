import {variantFor,type Objective} from '../../shared/v1';
import type {InventoryRow} from '../../shared/teaching';
import type {Unit} from './author';
import type {Story} from './compile';
import {published29 as units} from './published';

// Build-only. A prior credit, a source excerpt and a teaching are three
// different things. Never infer how much has been taught from a count of IDs.
const title=(o:Objective)=>variantFor(o,{locale:'en',stage:'young'})!.title;
// A successor also passes its full lesson registry and the new inventory
// rows appended after the archive. Without them this is the 2.9.0 report.
export function editorial(archive:Objective[],objectives:Story[],manuscripts:Unit[]=units,added:InventoryRow[]=[]){
  const source=new Map(archive.map(o=>[o.id,o]));
  const fresh=new Map(added.map(r=>[r.id,r]));
  const target=new Map<string,Story>();
  const authors=new Map(manuscripts.map(u=>[u.id,u]));
  const inFocus=new Set<string>(),surrounding=new Set<string>();
  const stories=objectives.flatMap(o=>{
    for(const k of o.focus.origins){
      if(target.has(k)||!source.has(k)&&!fresh.has(k))throw Error('Invalid editorial claim '+k);
      target.set(k,o);
    }
    const manuscript=authors.get(o.id);
    if(o.focus.archived){
      if(manuscript||o.focus.origins.length!==1||o.focus.origins[0]!==o.id)throw Error('Archive attribution '+o.id);
      return [];
    }
    if(!manuscript)throw Error('Missing author notes '+o.id);
    const {movement,insight,tension,mistake,change,later,caution}=manuscript;
    o.focus.context.forEach(id=>surrounding.add(id));
    o.lineIds.forEach(id=>inFocus.add(id));
    return [{id:o.id,title:title(o),origins:o.focus.origins,anchor:o.lineIds[0],spans:o.focus.spans,
      context:o.focus.context,contextOnly:o.focus.context.filter(k=>!o.lineIds.includes(k)),movement,
      insight,tension,mistake,change,later,caution,terms:[...new Set(o.variants.flatMap(v=>
        (v.glossary??[]).map(g=>g.conceptId)))]}];
  });
  const decisions=archive.map(old=>{
    const unit=target.get(old.id);
    if(!unit||old.lineIds.some(k=>!unit.focus.context.includes(k)))throw Error('Missing source context '+old.id);
    const decision=unit.focus.archived?'pending':old.id===unit.id?'rewrite':'combine';
    const focus=unit.focus.archived?[]:old.lineIds.filter(k=>unit.lineIds.includes(k));
    return {id:old.id,oldTitle:title(old),passage:old.passageId,decision,into:unit.id,
      title:title(unit),anchor:unit.lineIds[0],focus,occurrences:old.lineIds.length};
  });
  const appended=added.map(row=>{
    const unit=target.get(row.id);
    if(!unit||row.lineIds.some(k=>!unit.focus.context.includes(k)))throw Error('Missing source context '+row.id);
    return {id:row.id,oldTitle:'',passage:row.passageId,decision:row.id===unit.id?'added' as const:'combine' as const,
      into:unit.id,title:title(unit),anchor:unit.lineIds[0],focus:row.lineIds.filter(k=>unit.lineIds.includes(k)),
      occurrences:row.lineIds.length};
  });
  const combined=decisions.filter(d=>d.decision==='combine').length;
  const pending=decisions.filter(d=>d.decision==='pending').length;
  const counts={prior:decisions.length,reviewed:decisions.length-pending,pending,combined,
    rewritten:decisions.length-pending-combined,stories:stories.length,
    combinedStories:stories.filter(s=>s.origins.length>1).length,
    variants:objectives.reduce((n,o)=>n+(o.focus.archived?0:o.variants.length),0),
    inventory:[...archive,...added].reduce((n,o)=>n+o.lineIds.length,0),focus:inFocus.size,
    contextOnly:[...surrounding].filter(k=>!inFocus.has(k)).length,
    ...(added.length?{added:added.length,addedMerged:appended.filter(d=>d.decision==='combine').length}:{})};
  return {counts,decisions:[...decisions,...appended],stories};
}
