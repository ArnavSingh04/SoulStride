// Contextual notes for the Guide index (sources/guide/notes-*.json).
// A note is an interpretation of a whole stanza or salok bound to one exact
// witness occurrence. It is never a quotation or a translation. `concerns`
// are search hints only and never reach the writer as evidence.
import type {Catalogue,Occurrence} from '../guide-v2/catalogue';

export type Note={
  witness:string;from:string;to:string;original:string;
  reading:string;concerns:string;cautions:string;tags:string[];
};
export type NoteFile={edition:string;composition:string;credit:string;entries:Note[]};

export const NOTE_EDITION='ss-guide-notes-1';
const gurmukhi=/[਀-੿]/u;
const devanagari=/[ऀ-ॿ]/u;
const tag=/^[a-z][a-z0-9-]{1,31}$/u;

export function validateNotes(file:NoteFile,c:Catalogue){
  const problems:string[]=[];
  const byId=new Map(c.rows.map(r=>[r.id,r]));
  if(file.edition!==NOTE_EDITION)problems.push('edition must be '+NOTE_EDITION);
  if(!file.composition?.trim()||!file.credit?.trim())problems.push('composition and credit required');
  const witnesses=new Set<string>();
  for(const [i,n] of (file.entries??[]).entries()){
    const at='#'+i+' '+n.witness;
    const w=byId.get(n.witness),a=byId.get(n.from),b=byId.get(n.to);
    if(!w||!a||!b){problems.push(at+' unknown occurrence');continue;}
    if(witnesses.has(n.witness))problems.push(at+' duplicate witness');
    witnesses.add(n.witness);
    if(!(a.seq<=w.seq&&w.seq<=b.seq))problems.push(at+' witness outside span');
    if(a.passage!==b.passage||a.passage!==w.passage)problems.push(at+' span crosses passages');
    if(b.seq-a.seq+1>40)problems.push(at+' span longer than 40 occurrences');
    if(w.original.normalize('NFC')!==String(n.original).normalize('NFC'))problems.push(at+' original does not match the witness');
    if(w.heading)problems.push(at+' witness is a heading');
    const span=c.rows.slice(a.seq-1,b.seq).filter(r=>!r.heading);
    if(new Set(span.map(r=>r.author)).size>1)problems.push(at+' span has several authors');
    for(const [field,min,max] of [['reading',60,700],['concerns',10,420],['cautions',20,420]] as const){
      const v=n[field];
      if(typeof v!=='string'||v.trim().length<min||v.length>max)problems.push(at+' '+field+' length');
      else if(gurmukhi.test(v)||devanagari.test(v))problems.push(at+' '+field+' must not contain Gurmukhi or Devanagari');
      else if(/["“”]/u.test(v))problems.push(at+' '+field+' must not contain quotation marks');
    }
    if(!Array.isArray(n.tags)||!n.tags.length||n.tags.some(t=>!tag.test(t)))problems.push(at+' tags');
  }
  return {entries:file.entries?.length??0,problems};
}

export function noteAuthor(n:Note,c:Catalogue):Occurrence['author']{
  const w=c.rows.find(r=>r.id===n.witness);
  return w?.author??'';
}
