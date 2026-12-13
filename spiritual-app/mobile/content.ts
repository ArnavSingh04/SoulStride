import {win} from '../curriculum/win';
import {opening} from '../curriculum/opening';
import {path} from '../curriculum/path';
import {assent} from '../curriculum/assent';
import {creation} from '../curriculum/creation';
import {corpus} from '../sources';
import {eligible,type Pack} from '../shared/v1';
export const pack:Pack={schema:1,version:'1.4.0',previous:'1.3.0',review:'verified',
  sourceIds:['ss-japji-1'],rights:corpus.editions.find(e=>e.id==='ss-japji-1')!.rights,objectives:[...opening,...path,...assent,...creation,win]};
export const lines=corpus.lines.filter(line=>eligible(line,corpus.editions));
export const byId=new Map(lines.map(l=>[l.id,l]));
export const passage=(id:string)=>corpus.passages.find(a=>a.id===id);
export const sample=win.id;
