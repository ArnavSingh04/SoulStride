import type {Corpus,Passage,Line} from '../shared/v1';
import {eligible} from '../shared/v1';
import {lock,type DB} from './db';
import {axes,searchText} from './retrieve';

export interface Source {
  corpus:Corpus;
  lineById:(id:string)=>Line|undefined;
  getPassage:(id:string)=>Passage|undefined;
}
export async function published(root=new URL('../sources/',import.meta.url)):Promise<Source>{
  // Keep source assets in the operator tooling. They never enter the Lambda bundle.
  const {corpus}=await import(new URL('index.ts',root).href);
  const {lineById,getPassage}=await import(new URL('reader.ts',root).href);
  return {corpus,lineById,getPassage};
}
// Read the full context of each reviewed passage. Explicitly remove prior
// evidence on republish so quarantined occurrences cannot survive a revision.
export async function seed(db:DB,source:Source){
  const anchors=['jp.001','jp.292','jp.298','sg.10.5PF1'];
  const groups=new Map<string,Line[]>();
  for(const id of anchors){
    const part=source.getPassage(id);
    if(!part||!part.lineIds.includes(id))throw Error('Missing source passage '+id);
    const lines=part.lineIds.map(key=>source.lineById(key));
    if(lines.every((l):l is Line=>!!l&&!!l.original&&eligible(l,source.corpus.editions)&&
      source.corpus.editions.some(e=>e.id===l.edition&&e.rights.editorial==='allowed'))){
      groups.set(part.id,lines);
    }
  }
  if(groups.size===0)throw Error('No eligible material');
  return db.transaction(async tx=>{
    await lock(tx,'guide-index');
    await tx.query('DELETE FROM soul.evidence');await tx.query('DELETE FROM soul.passages');
    let count=0;
    for (const [id,lines] of groups){
      await tx.query('INSERT INTO soul.passages VALUES($1,$2,$3::jsonb)',[id,lines[0].composition,
        JSON.stringify(lines.map(l=>({lineId:l.id,quote:l.original})))]);
      for(const line of lines) {
        const axis=axes.findIndex(x=>x[0]===line.id);
        const vector=axes.map((_,i)=>Number(i===axis));
        const aliases=[line.original,line.roman,line.devanagari].filter(Boolean).map(s=>searchText(s!)).join('|');
        await tx.query('INSERT INTO soul.evidence VALUES($1,$2,$3,$4,$5::vector,$6,$7)',
          [line.id,id,line.original,aliases,JSON.stringify(vector),line.ang,axes[axis]?.[2]??'']);
        count++;
      }
    }
    return {passages:groups.size,lines:count};
  });
}
