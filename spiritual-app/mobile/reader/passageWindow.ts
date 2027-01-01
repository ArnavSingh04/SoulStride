import {ensureAng} from '../../sources/pages';
import {getAng} from '../../sources/reader';
import type {ReadingUnit} from '../passages';
import {rowKey,type ReadRow} from './window';
import type {Cursor} from '../journeys';

// Resolve against the pinned Ang projection even for lines shared by prayers.
// Pin fetched rows for this reading only, so a temporary Reader excursion
// cannot invalidate them by evicting a page from the global cache.
export async function passageWindow(u:ReadingUnit,stale=()=>false){
  const rows:ReadRow[]=[];
  for(let a=u.ang;a<=u.endAng;a++){
    await ensureAng(a);
    if(stale())return [];
    const page=getAng(a);
    if(!page.length)throw Error('Unloaded Ang');
    page.forEach((line,index)=>{
      if(line.order<u.start||line.order>u.end)return;
      if(line.order!==u.start+rows.length||line.ang!==a)throw Error('Discontinuous passage');
      const at={seq:'ang:'+a,index,id:line.id};
      rows.push({at,line,key:rowKey(at)});
    });
  }
  if(rows.length!==u.end-u.start+1||rows[0]?.line.id!==u.first||rows.at(-1)?.line.id!==u.last)
    throw Error('Wrong passage window');
  return rows;
}
export function passageAnchor(rows:ReadRow[],cursor?:Cursor){
  const row=rows.find(r=>r.at.id===cursor?.line);
  return row?{...row.at,offset:cursor?.offset}:rows[0].at;
}
