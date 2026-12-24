import type {Objective} from '../../shared/v1';
import type {Focus,Teaching} from '../../shared/teaching';
import {starter} from '../../shared/v2';
import {pack} from '../../mobile/content';
import {topicFor} from '../topics';
import {revise} from '../revision';
import {validatePack} from '../validate';
import {courseCorpus} from '../v2/extended';
import {published29 as units} from './published';
import {variants} from './author';

export type Story=Objective&{focus:Focus};
export function compile(){
  const corpus=courseCorpus();
  const archive=revise(pack.objectives);
  const issues=validatePack({...pack,objectives:archive},corpus);
  if(issues.length)throw Error(issues.slice(0,8).join('\n'));
  const source=new Map(corpus.lines.map(l=>[l.id,l]));
  const byId=new Map(archive.map(o=>[o.id,o]));
  const inventory=archive.map(({id,passageId,author,ang,lineIds})=>({id,passageId,author,ang,lineIds}));
  const teaching:Teaching={schema:1,inventory};
  const occurrences=inventory.flatMap(r=>r.lineIds);
  if(!occurrences.every((id,i)=>source.get(id)?.order===i+1))throw Error('Non-contiguous inventory');
  const lookup=new Map(inventory.flatMap(r=>r.lineIds.map(k=>[k,r] as const)));
  const claimed=new Map<string,string>();
  const editors=new Map(units.map(u=>[u.id,u]));
  if(editors.size!==units.length)throw Error('Duplicate story');
  for(const u of units){
    if(!u.origins.includes(u.id)||!u.focus.length||![u.movement,u.insight,u.tension,...u.mistake,u.change,u.later,u.caution].every(s=>s.trim()))
      throw Error('Missing editorial decision '+u.id);
    for(const k of u.origins){
      if(claimed.has(k)||!byId.has(k))throw Error('Unknown or double claim '+k);
      claimed.set(k,u.id);
    }
  }
  const objectives:Story[]=[];
  const topics=new Map<string,ReturnType<typeof topicFor>>();
  const trail=new Map<string,string>();
  for(const old of archive){
    const id=claimed.get(old.id)??old.id;
    if(objectives.some(o=>o.id===id))continue;
    const original=byId.get(id)!;
    const unit=editors.get(id);
    const spans=unit?.focus??[original.lineIds];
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
      variants:unit?variants(unit,unit.origins.flatMap(k=>byId.get(k)!.variants)):original.variants});
    topics.set(id,unit?.topic??topicFor(id));
  }
  const checks=validatePack({...pack,objectives},corpus,new Map(objectives.map(o=>[o.id,o.focus])));
  if(checks.length)throw Error(checks.slice(0,12).join('\n'));
  return {objectives,teaching,topics,archive};
}
