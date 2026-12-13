import type {Corpus,Passage,Line} from '../shared/v1';
import {eligible} from '../shared/v1';
import {lock,type DB} from './db';
import {legacyAxes,searchText,minLiteral} from './guide-v2/legacy';

export interface Source {
  corpus:Corpus;
  getAng:(ang:number)=>Line[];
  lineById:(id:string)=>Line|undefined;
  getPassage:(id:string)=>Passage|undefined;
}
export async function published(root=new URL('../sources/',import.meta.url)):Promise<Source>{
  // Keep source assets in the operator tooling. They never enter the Lambda bundle.
  const {corpus}=await import(new URL('index.ts',root).href);
  const {lineById,getPassage,getAng}=await import(new URL('reader.ts',root).href);
  return {corpus,lineById,getPassage,getAng};
}

const aliases=(line:Line)=>[line.original,line.roman,line.devanagari].filter(Boolean).map(s=>searchText(s!));

// Each literal starts at some offset in a reviewed alias. Find the longest
// prefix at each offset that also appears at a different occurrence ID. Any
// shorter matching fragment is ambiguous too. Keep only this small summary.
function repetitions(source:Source,lines:Line[]){
  type Prefix={id:string;tail:string;sggs:number;japji:number};
  const starts=new Map<string,Prefix[]>();
  const summary=new Map<string,Prefix[]>();
  for(const line of lines){
    const entries:Prefix[]=[];
    for(const text of aliases(line)){
      for(let i=0;i<=text.length-minLiteral;i++){
        const key=text.slice(i,i+minLiteral);
        const prefix={id:line.id,tail:text.slice(i),sggs:0,japji:0};
        entries.push(prefix);
        if(!starts.has(key))starts.set(key,[]);
        starts.get(key)!.push(prefix);
      }
    }
    summary.set(line.id,entries);
  }
  for(let ang=1;ang<=1430;ang++){
    const page=source.getAng(ang);
    if(!page.length)throw Error('Missing source Ang '+ang);
    for(const line of page){
      for(const text of aliases(line)){
        for(let i=0;i<=text.length-minLiteral;i++){
          const matches=starts.get(text.slice(i,i+minLiteral));
          if(!matches)continue;
          for(const hit of matches){
            if(line.id===hit.id)continue;
            let n=minLiteral;
            while(n<hit.tail.length&&hit.tail[n]===text[i+n])n++;
            hit.sggs=Math.max(hit.sggs,n);
            if(line.composition==='japji')hit.japji=Math.max(hit.japji,n);
          }
        }
      }
    }
  }
  return (id:string,scope:'japji'|'sggs')=>summary.get(id)!.filter(p=>p[scope])
    .map(p=>p.tail.slice(0,p[scope])).join('|');
}
// Only bootstrap the immutable 001 rollback fixture. New releases use the
// append-only operator workflow in guide-v2/release.ts.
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
  const repeated=repetitions(source,[...groups.values()].flat());
  return db.transaction(async tx=>{
    await lock(tx,'guide-index');
    const existing=(await tx.query('SELECT id,original FROM soul.evidence')).rows;
    if(existing.length){
      const expected=new Map([...groups.values()].flat().map(l=>[l.id,l.original]));
      if(existing.length!==expected.size||existing.some(r=>expected.get(String(r.id))!==r.original)){
        throw Error('Existing pilot differs. Use a new revision instead.');
      }
      return {passages:groups.size,lines:existing.length};
    }
    let count=0;
    for (const [id,lines] of groups){
      await tx.query('INSERT INTO soul.passages VALUES($1,$2,$3::jsonb)',[id,lines[0].composition,
        JSON.stringify(lines.map(l=>({lineId:l.id,quote:l.original})))]);
      for(const line of lines) {
        const axis=legacyAxes.findIndex(x=>x[0]===line.id);
        const vector=legacyAxes.map((_,i)=>Number(i===axis));
        await tx.query('INSERT INTO soul.evidence VALUES($1,$2,$3,$4,$5::vector,$6,$7,$8,$9)',
          [line.id,id,line.original,aliases(line).join('|'),JSON.stringify(vector),line.ang,legacyAxes[axis]?.[2]??'',
            repeated(line.id,'sggs'),repeated(line.id,'japji')]);
        count++;
      }
    }
    return {passages:groups.size,lines:count};
  });
}
