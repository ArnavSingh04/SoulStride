import type {DB} from '../db';
import type {Occurrence} from './catalogue';
import {literalAlternatives,literalKey} from './terms';

// The three scripts use separate aliases and share one occurrence identity.
// Keep vowel signs in full-text keys. For initials only use the first letter
// of each token. Ignore counters and punctuation, including SGGS dandas.
const letter=/[a-z\u0904-\u0939\u0958-\u0961\u0a05-\u0a39\u0a59-\u0a5e\u0a72-\u0a74]/u;
export function initialsKey(raw:string,query=false){
  const value=raw.toLowerCase().normalize('NFC').replace(/w/g,'v');
  if(query)return [...value].filter(c=>letter.test(c)).join('');
  return value.split(/\s+/u).map(w=>w.match(letter)?.[0]??'').join('');
}
export function aliases(row:Pick<Occurrence,'original'|'roman'|'deva'>){
  const scripts=[row.original,row.roman,row.deva];
  return {searchable:scripts.map(literalKey).join('|'),initials:scripts.map(s=>initialsKey(s)).join('|')};
}

export async function searchReader(db:DB,raw:string,initials:boolean,limit:number):Promise<Occurrence[]> {
  if(!Number.isSafeInteger(limit)||limit<1||typeof raw!=='string'||raw.length>750)return [];
  const [key,alternate]=initials?[initialsKey(raw,true)]:literalAlternatives(raw);
  if(!key||!/[\p{L}ੴ]/u.test(key))return [];
  const column=initials?'initials':'searchable';
  const {rows}=await db.query(
    'SELECT seq,id,ang,author,edition,passage,group_id,section_id,original,roman,deva,heading,rahao '+
    'FROM soul.guide_lines WHERE build=(SELECT build FROM soul.guide_channel WHERE id=1) '+
    'AND (strpos('+column+',$1)>0 OR ($3::text IS NOT NULL AND strpos('+column+',$3)>0)) ORDER BY seq LIMIT $2',
    [key,Math.min(limit,40),alternate??null]);
  return rows as Occurrence[];
}
