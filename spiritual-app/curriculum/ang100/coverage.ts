import {getAng} from '../../sources/reader';
import type {NextBuild} from '../life/next';
import {groupLines} from '../../scripts/ang100-check';

// Build-only. One row per canonical occurrence through the closing unit:
// what the edition does with it, which lessons open it and on what evidence.
// Japji Sahib to Sohila have no decision maps; their roles are derived from
// the authored excerpts (focus) and surrounding passages (context) and are
// labelled as derived. A Siree or Maajh occurrence without a valid decision
// for a shipped lesson is a gap, whatever its archive status.
export type Role='focus'|'support'|'repeat'|'heading'|'context'|'gap';
export const roles:Role[]=['focus','support','repeat','heading','context','gap'];
export type Occurrence={id:string;order:number;ang:number;unit:string;role:Role;derived:boolean;
  lesson?:string;lessons:string[];archived:string[];why?:string};
export function sourceOrder(last=4040){
  const out:{id:string;order:number;ang:number}[]=[];
  for(let a=1;out.length<last||(out.at(-1)?.order??0)<last;a++){
    const page=getAng(a);
    if(!page.length)break;
    for(const l of page)if(l.order<=last)out.push({id:l.id,order:l.order,ang:a});
    if(page.at(-1)!.order>=last)break;
  }
  out.sort((x,y)=>x.order-y.order);
  return out;
}
export function occurrences(build:NextBuild,last=4040):Occurrence[]{
  const units=new Map(build.plan.units.flatMap(u=>groupLines(u.group).map(k=>[k,u] as const)));
  const rows=new Map([...build.archive.map(o=>({id:o.id,passageId:o.passageId,lineIds:o.lineIds})),...build.fresh]
    .flatMap(r=>r.lineIds.map(k=>[k,r.passageId] as const)));
  const open=new Map<string,string[]>(),held=new Map<string,string[]>(),excerpt=new Map<string,string[]>();
  for(const o of build.objectives){
    const into=o.focus.archived?held:open;
    for(const k of o.focus.context)into.set(k,[...into.get(k)??[],o.id]);
    if(!o.focus.archived)for(const k of o.lineIds)excerpt.set(k,[...excerpt.get(k)??[],o.id]);
  }
  const decided=new Map<string,{role:Role;lesson:string;why:string}>();
  for(const g of build.decided){
    const d=build.decisions.get(g)!,ids=groupLines(g);
    let i=0;
    for(const r of d.lines){
      const end=ids.indexOf(r.to,i);
      for(const k of ids.slice(i,end+1))decided.set(k,{role:r.role,lesson:r.lesson,why:r.why});
      i=end+1;
    }
  }
  return sourceOrder(last).map(({id,order,ang})=>{
    const plan=units.get(id),lessons=open.get(id)??[],archived=held.get(id)??[];
    const base={id,order,ang,unit:plan?.group??rows.get(id)??'?',lessons,archived};
    if(!plan){
      const focus=excerpt.get(id);
      return {...base,role:focus?'focus':lessons.length?'context':'gap',derived:true,lesson:focus?.[0]??lessons[0]};
    }
    const d=decided.get(id);
    return d?{...base,role:d.role,derived:false,lesson:d.lesson,why:d.why}:{...base,role:'gap' as const,derived:false};
  });
}
export type AngRow={ang:number;occurrences:number;roles:Record<Role,number>;derived:number;lessons:string[];
  archived:string[];units:string[];insights:number};
export function byAng(list:Occurrence[],build:NextBuild){
  const out=new Map<number,AngRow>();
  const insights=new Map<number,Set<string>>(),at=new Map(list.map(o=>[o.id,o]));
  for(const g of build.decided)for(const s of build.decisions.get(g)!.insights){
    if(!s.lesson)continue;
    for(const k of s.evidence){
      const o=at.get(k);
      if(o){const set=insights.get(o.ang)??new Set();set.add(g+'#'+s.id);insights.set(o.ang,set)}
    }
  }
  for(const o of list){
    const row=out.get(o.ang)??{ang:o.ang,occurrences:0,roles:Object.fromEntries(roles.map(r=>[r,0])) as Record<Role,number>,
      derived:0,lessons:[],archived:[],units:[],insights:0};
    row.occurrences++;row.roles[o.role]++;
    if(o.derived)row.derived++;
    for(const l of o.lessons)if(!row.lessons.includes(l))row.lessons.push(l);
    for(const l of o.archived)if(!row.archived.includes(l))row.archived.push(l);
    if(!row.units.includes(o.unit))row.units.push(o.unit);
    row.insights=insights.get(o.ang)?.size??0;
    out.set(o.ang,row);
  }
  return [...out.values()].sort((a,b)=>a.ang-b.ang);
}
