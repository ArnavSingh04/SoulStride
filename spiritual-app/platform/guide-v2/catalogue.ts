import {createHash} from 'node:crypto';
import {eligible,type Line} from '../../shared/v1';
import {published,type Source} from '../indexer';
import {digest} from '../db';
import {inputDigest} from './titan';

// SHA-256 of the ordered JSON tuples below, one LF per occurrence. Do not
// silently replace an edition or inherit a translation from an older export.
export const PRIMARY='1d4fe9fed14d9a75c3eddd3c44267b2a00976ef08020632f7c6e58e9f58e9b65';
export const ORIGINAL_EDITION='517890c7e7c2f3dcef7f21b51d074a581b8eded4ebe14c504b84ea075ff16aeb';
export type Occurrence={
  id:string;seq:number;ang:number;author:string;edition:string;passage:string;group_id:string;section_id:string;
  original:string;roman:string;deva:string;heading:boolean;rahao:boolean;
};
export type PassageSpan={
  first_seq:number;last_seq:number;passage:string;input_hash:string;input:string;
};
type Row=Line & {groupId?:string;sectionId?:string};

// Context hints are derived labels. They never change the edition or exclude
// a row from exact lookup. Primary short headings, invocations and counters
// stay addressable even when a span is not suitable for a life application.
function occurrence(line:Row,passage:string):Occurrence {
  if(!line.ang||!line.sectionId||!line.groupId||!line.original)throw Error('Missing source metadata');
  const heading=/^((?:॥ )?(?:ਜਪੁ|ਸਲੋਕੁ?|ਪਉੜੀ|ਮਃ |ਛੰਤ |ਰਡ |ਅਸਟਪਦੀ|ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ)|.{0,40}ਮਹਲਾ [੦-੯])/u.test(line.original);
  return {seq:line.order,id:line.id,passage,ang:line.ang,author:line.author,edition:line.edition,
    section_id:line.sectionId,group_id:line.groupId,original:line.original,roman:line.roman??'',deva:line.devanagari??'',
    heading,rahao:/ਰਹਾਉ/u.test(line.original)};
}

// Whole shabads by default. For extended compositions (up to 399 rows)
// split after a complete numbered stanza where possible. Carry the opening
// and rahao into later spans. The passage key still resolves the entire work.
export function spansFor(rows:Occurrence[]):PassageSpan[] {
  const result:PassageSpan[]=[];
  const context=[...new Set([rows[0],...rows.filter(row=>row.rahao).slice(0,2)])];
  for(let i=0;i<rows.length;){
    let j=i,bytes=0,cut=-1;
    while(j<rows.length){
      const text=rows[j].original;
      const size=Buffer.byteLength(text)+1;
      if(j>i&&bytes+size>3950)break;
      bytes+=size;
      if(/॥[੦-੯]+॥$/u.test(text))cut=j+1;
      j++;
    }
    if(j<rows.length&&cut>i+1)j=cut;
    const here=rows.slice(i,j);
    const input=[...context.filter(r=>r.seq<rows[i].seq),...here].map(r=>r.original).join('\n');
    if(Buffer.byteLength(input)>6000)throw Error('Review unusually long source line');
    result.push({first_seq:rows[i].seq,last_seq:rows[j-1].seq,passage:rows[i].passage,
      input_hash:inputDigest(input),input});
    i=j;
  }
  return result;
}

export async function catalogue(source?:Source) {
  source??=await published();
  const {corpus,getAng}=source;
  const ids=new Set<string>(),verses=new Map<string,string>();
  for(const passage of corpus.passages.filter(p=>p.id.startsWith('japji.'))){
    for(const id of passage.lineIds)verses.set(id,passage.id);
  }
  if(verses.size!==385)throw Error('Incomplete Japji');
  const rows:Occurrence[]=[],groups=new Map<string,Occurrence[]>(),hash=createHash('sha256');
  const editions=corpus.editions.filter(e=>e.sha256===ORIGINAL_EDITION&&e.rights.editorial==='allowed');
  for(let a=1;a<=1430;a++){
    const page:Row[]=getAng(a);
    if(!page.length)throw Error('Empty Ang '+a);
    for(const line of page){
      if(line.ang!==a||line.order!==rows.length+1||ids.has(line.id)||!eligible(line,editions)||
         !['ss-japji-1','ss-sggs-1'].includes(line.edition))throw Error('Source integrity failure at Ang '+a);
      hash.update(JSON.stringify([line.id,line.order,line.ang,line.edition,line.groupId,line.sectionId,line.author,line.original])+'\n');
      const passage=verses.get(line.id)??'group.'+line.groupId;
      const row=occurrence(line,passage);
      let group=groups.get(passage);
      if(!group){group=[];groups.set(passage,group)}
      if(group.length&&group.at(-1)!.seq+1!==row.seq)throw Error('Noncontiguous passage');
      group.push(row);rows.push(row);ids.add(row.id);
    }
  }
  if(hash.digest('hex')!==PRIMARY||rows.length!==60555||groups.size!==5550)throw Error('Wrong canonical revision');
  const spans=[...groups.values()].flatMap(spansFor);
  let cursor=1;
  for(const s of spans){
    if(s.first_seq!==cursor||s.last_seq<cursor)throw Error('Gap in semantic index');
    cursor=s.last_seq+1;
  }
  if(cursor!==60556)throw Error('Incomplete semantic index');
  const scripts=digest(JSON.stringify(rows.map(row=>[row.roman,row.deva])));
  return {rows,groups,spans,scripts};
}
export type Catalogue=Awaited<ReturnType<typeof catalogue>>;
