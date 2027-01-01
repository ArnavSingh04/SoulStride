import {decodeReadings, type PassageIndex, type ReadingUnit} from '../shared/passage-index';
import {projection} from '../shared/v2';

export type {ReadingUnit} from '../shared/passage-index';

let catalogue:ReadingUnit[]|undefined;
let byId:Map<string,ReadingUnit>|undefined;

// The catalogue is a signed app asset. Defer decoding until Passages is used.
// The edition's text stays in the Reader's verified, bounded Ang windows.
export function readings():readonly ReadingUnit[]{
  if(!catalogue){
    const index:PassageIndex=require('../sources/passages/catalogue.json');
    if(index.schema!==1||index.sourceHash!==projection||index.revision!==1)throw Error('Incompatible passage index');
    catalogue=decodeReadings(index);
  }
  return catalogue;
}

export function readingById(id:string):ReadingUnit|undefined{
  byId??=new Map(readings().map(unit=>[unit.id,unit]));
  return byId.get(id);
}

export function readingAtOrder(order:number):ReadingUnit|undefined{
  if(!Number.isInteger(order)||order<1)return;
  const list=readings();
  let lo=0,hi=list.length-1;
  while(lo<=hi){
    const mid=(lo+hi)>>>1,unit=list[mid];
    if(order<unit.start)hi=mid-1;
    else if(order>unit.end)lo=mid+1;
    else return unit;
  }
}
