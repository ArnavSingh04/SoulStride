import {corpus,type SourceLine} from '../../sources';
import {lineById} from '../../sources/reader';
import {eligible} from '../../shared/v1';
import {pageOf,sequence,type Target} from '../reading';

export type ReadRow={key:string;at:Target;line:SourceLine};
export const rowKey=(t:Target)=>[t.seq,t.index,t.id].join('/');
export type ItemBounds={y:number;height:number};
export const maxRows=180;
// Keep inserts within the first mounted render batch so that Android can
// retain the original visible cell while the preceding rows are measured.
export const contextRows=12;
export const eagerRows=contextRows+6;

// Only pages already verified by the loader are visible. Stop at the first
// missing page even when the next page is cached. Never hop across a hole.
export function collect(at:Target,dir:-1|1,count:number,include=false):ReadRow[]{
  let seq=at.seq,index=at.index+(include?0:dir);
  let ids=sequence(seq)?.lineIds;
  const rows:ReadRow[]=[];
  while(ids?.length&&rows.length<count){
    if(index<0||index>=ids.length){
      const a=pageOf(seq);
      if(!a)break;
      seq='ang:'+(a+dir);
      ids=sequence(seq)?.lineIds;
      if(!ids?.length)break;
      index=dir===1?0:ids.length-1;
    }
    const id=ids[index],line=lineById(id);
    if(!line||!eligible(line,corpus.editions))break;
    const target={...at,seq,id,index,offset:undefined};
    rows.push({key:rowKey(target),at:target,line});
    index+=dir;
  }
  return dir===1?rows:rows.reverse();
}
export function initialRows(at:Target){
  // Include a little preceding context in the initial measurement. A citation
  // late in a paath never has to measure hundreds of preceding lines.
  const start=collect(at,1,48,true);
  if(start[0]?.key!==rowKey(at))return [];
  return [...collect(at,-1,contextRows),...start];
}
export function boundary(row:ReadRow,dir:-1|1){
  const a=pageOf(row.at.seq);
  if(dir===-1)return row.at.index===0&&(!a||a===1);
  if(a&&a!==1430)return false;
  return row.at.index===(sequence(row.at.seq)?.lineIds.length??0)-1;
}
export function extend(rows:ReadRow[],dir:-1|1):ReadRow[]{
  const edge=dir<0?rows[0]:rows[rows.length-1];
  if(!edge||boundary(edge,dir))return rows;
  const addition=collect(edge.at,dir,dir===1?36:contextRows);
  if(!addition.length)return rows;
  return dir<0?[...addition,...rows].slice(0,maxRows):[...rows,...addition].slice(-maxRows);
}
export function offsetWithin(frame:ItemBounds,y:number){
  return Math.max(0,Math.min(0.9999,Math.round((y-frame.y)/Math.max(frame.height,1)*10000)/10000));
}
export function measuredY(frame:ItemBounds,offset=0){
  return frame.y+Math.max(0,Math.min(frame.height-1,frame.height*offset));
}
export function atScroll(rows:ReadRow[],bounds:Map<string,ItemBounds>,y:number){
  for(const row of rows){
    const frame=bounds.get(row.key);
    if(frame&&y>=frame.y-0.5&&y<frame.y+frame.height-0.5)return {...row.at,offset:offsetWithin(frame,y)};
  }
}


/** Respond only to travel towards an edge. A non-animated seek can sit within
 * either threshold. Native edge callbacks also fire on initial layout and
 * changing the font, before a user has scrolled at all. */
export function growTowards(previous:number,y:number,height:number,content:number,userScrolled:boolean){
  if(!userScrolled||!height||!content)return;
  const delta=y-previous;
  const threshold=height*1.5;
  if(delta< -0.5&&y<threshold)return -1;
  if(delta>0.5&&content-y-height<threshold)return 1;
}
