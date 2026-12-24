import type {CourseManifest,Entry} from './v2';

// The archive identifies occurrences independently of how many stories use
// them. An earlier objective can retire from the path without disappearing
// from a device's completion history or the source audit.
export type InventoryRow=Pick<Entry,'id'|'passageId'|'lineIds'|'author'|'ang'>;
export type Teaching={schema:1;inventory:InventoryRow[]};
export type Focus={
  // Distinct contiguous excerpts. The first one opens the reader.
  spans:string[][];
  // Whole surrounding passages, including context-only lines.
  context:string[];
  // Old progress IDs served by this story. A split's new branch has none.
  origins:string[];
  // Only for unaltered 2.7 stories during a staged editorial transition.
  // Their first new teaching excerpt can be smaller than their old range.
  archived?:true;
};
const id=/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,95}$/;
function ensure(ok:unknown):asserts ok{if(!ok)throw Error('Broken teaching map')}
const same=(a:string[],b:string[])=>a.length===b.length&&a.every((k,i)=>k===b[i]);
export function inventory(m:CourseManifest):InventoryRow[]{return m.teaching?.inventory??m.catalog}
export function checkTeaching(m:CourseManifest,sourceId:RegExp){
  if(!m.teaching)return;
  const {schema,inventory:rows}=m.teaching;
  ensure(schema===1&&Array.isArray(rows)&&rows.length>0&&rows.length<=6000);
  const prior=new Set<string>(),positions=new Map<string,number>();
  const source=new Map<string,InventoryRow>(),units=new Map<string,string[]>();
  for(const r of rows){
    ensure(r&&id.test(r.id)&&!prior.has(r.id)&&id.test(r.passageId)&&Number.isInteger(r.ang)&&
      r.ang>0&&r.ang<=1430&&typeof r.author==='string'&&r.author.trim()&&
      Array.isArray(r.lineIds)&&r.lineIds.length>0&&r.lineIds.length<=400);
    prior.add(r.id);
    const ids=units.get(r.passageId)??[];
    for(const k of r.lineIds){
      ensure(sourceId.test(k)&&!positions.has(k));
      positions.set(k,positions.size);source.set(k,r);ids.push(k);
    }
    units.set(r.passageId,ids);
  }
  for(const e of m.catalog){
    const f=e.focus;
    ensure(f&&Array.isArray(f.spans)&&f.spans.length&&f.spans.length<=16&&
      Array.isArray(f.context)&&Array.isArray(f.origins)&&new Set(e.lineIds).size===e.lineIds.length);
    for(const k of f.origins)ensure(prior.delete(k));
    const original=rows.find(r=>r.id===e.id);
    if(original)ensure(f.origins.includes(e.id));
    if(f.archived!==undefined)ensure(f.archived===true&&original&&same(f.origins,[e.id])&&
      f.spans.length===1&&same(e.lineIds,original.lineIds));
    const passages=new Set<string>();
    for(const span of f.spans){
      ensure(Array.isArray(span)&&span.length>0);
      for(const [i,k] of span.entries()){
        const r=source.get(k);
        ensure(r&&r.author===e.author&&(!i||positions.get(k)===positions.get(span[i-1])!+1));
        passages.add(r.passageId);
      }
    }
    const first=source.get(e.lineIds[0]);
    ensure(first?.passageId===e.passageId&&same(f.spans.flat(),e.lineIds));
    const context=Array.from(passages).sort((a,b)=>positions.get(units.get(a)![0])!-positions.get(units.get(b)![0])!)
      .flatMap(k=>units.get(k)!);
    ensure(same(context,f.context));
    for(const k of f.origins){
      const row=rows.find(r=>r.id===k);
      ensure(row&&passages.has(row.passageId));
    }
  }
  ensure(prior.size===0);
}
export function checkContinuity(m:CourseManifest,prior:CourseManifest,rollback:boolean){
  const old=inventory(prior),next=inventory(m);
  const shorter=rollback?next:old,longer=rollback?old:next;
  for(const [i,e] of shorter.entries()){
    const r=longer[i];
    ensure(r&&r.id===e.id&&r.author===e.author&&r.ang===e.ang&&r.passageId===e.passageId&&same(r.lineIds,e.lineIds));
  }
  if(prior.teaching&&!rollback)ensure(m.teaching);
  // Once a story is authored its primary excerpt cannot move. A later
  // edition may narrow an untouched archive entry, or merge it explicitly.
  // The older identity must always have a single destination.
  if(prior.teaching&&m.teaching){
    const before=rollback?m:prior,after=rollback?prior:m;
    for(const e of before.catalog){
      const peer=after.catalog.find(r=>r.id===e.id);
      if(!peer){ensure(after.catalog.some(r=>r.focus!.origins.includes(e.id)));continue}
      if(!e.focus!.archived)ensure(!peer.focus!.archived&&same(peer.focus!.spans[0],e.focus!.spans[0]));
    }
  }
}
