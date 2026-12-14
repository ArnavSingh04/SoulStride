import type {Entry} from '../shared/v2';
import {empty,type State} from './model';

// Source for the explicitly marked emulator exercise only. There is no
// storage, network, course publication or progression into the real lessons.
export function pathProbe(catalog:Entry[],focus=347){
  const entries:Entry[]=Array.from({length:500},(_,i)=>{
    const e=catalog[i%catalog.length];
    return {...e,id:'test.'+i,order:i+1,strand:'test',batch:Math.floor(i/6),
      prerequisites:i?['test.'+(i-1)]:[],titles:Object.fromEntries(Object.entries(e.titles).map(
        ([k,v])=>[k,(i+1)+' · '+v])) as Entry['titles']};
  });
  const done:State['done']={};
  for(let i=0;i<focus;i++)done[entries[i].id]={at:'2026-01-01T00:00:00Z',score:100,due:'9999-01-02'};
  return {entries,s:{...empty,done,ready:true}};
}

export function linkEntry(query:unknown,entries:Entry[]){
  if(typeof query!=='string'||!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,95}$/.test(query))return;
  return entries.find(e=>e.id===query||e.focus?.origins.includes(query));
}
