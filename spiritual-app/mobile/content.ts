import {win} from '../curriculum/win';
import {opening} from '../curriculum/opening';
import {corpus} from '../sources';
import {eligible,type Pack} from '../shared/v1';
export const pack:Pack={schema:1,version:'1.0.0',previous:null,review:'verified',
  sourceIds:['ss-japji-1'],rights:corpus.editions.find(e=>e.id==='ss-japji-1')!.rights,objectives:[...opening,win]};
export const lines=corpus.lines.filter(line=>eligible(line,corpus.editions));
export const byId=new Map(lines.map(l=>[l.id,l]));
export const passage=(id:string)=>corpus.passages.find(a=>a.id===id);
export const sample=win.id;
