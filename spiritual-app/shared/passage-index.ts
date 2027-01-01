import type {Localized} from './v1';

// The mobile catalogue contains metadata only. Orders and Angs are inclusive.
// # is a display counter or source number, never a persistent identifier.
export type AnchorRow = [occurrence:string, label:string, number:string];
export type ReadingRow = [
  first:string, last:string, end:number, ang:number, endAng:number,
  composition:string, writer:number, parents:string, label:string, number:string,
  newSection:0|1, extra?:{a?:AnchorRow[]; r?:string[]; h?:string}
];
export type PassageIndex = {
  schema:1; revision:number; sourceHash:string; primary:string;
  labels:Record<string,Localized>; chapters:Record<string,Localized>; writers:string[]; rows:ReadingRow[];
};
export type ReadingUnit = {
  id:string; start:number; end:number; first:string; last:string; ang:number; endAng:number;
  edition:'ss-japji-1'|'ss-sggs-1'; author:string; composition:string; section:string;
  title:Localized; chapter:Localized; anchors:{id:string;title:Localized}[];
  // Source groups can be joined or subdivided. These references provide
  // context only. Neither the parent opening nor the rahao adds membership.
  parents:string[]; opening:string; rahao:string[];
};

export function decodeReadings(index:PassageIndex):ReadingUnit[] {
  const title=(key:string,n:string):Localized=>{
    const t=index.labels[key];
    return n?{en:t.en.replace('#',n),hi:t.hi.replace('#',n),pa:t.pa.replace('#',n)}:t;
  };
  let start=1,section='';
  return index.rows.map(([first,last,end,ang,endAng,composition,writer,parents,key,n,change,extra])=>{
    if(change)section='s.'+first;
    const unit:ReadingUnit={
      id:'p.'+first,first,last,start,end,ang,endAng,composition,section,
      edition:first.startsWith('jp.')?'ss-japji-1':'ss-sggs-1',
      author:index.writers[writer],chapter:index.chapters[composition],title:title(key,n),
      parents:parents.split(',').map(id=>id.startsWith('japji.')?id:'group.'+id),
      opening:extra?.h??first,rahao:extra?.r??[],
      anchors:extra?.a?.map(([id,kind,num])=>({id,title:title(kind,num)}))??[]
    };
    start=end+1;
    return unit;
  });
}
