import {win} from '../curriculum/win';
import {opening} from '../curriculum/opening';
import {path} from '../curriculum/path';
import {assent} from '../curriculum/assent';
import {creation} from '../curriculum/creation';
import {bathing} from '../curriculum/bathing';
import {wonder} from '../curriculum/wonder';
import {yogis} from '../curriculum/yogis';
import {realms} from '../curriculum/realms';
import {closing} from '../curriculum/closing';
import {door} from '../curriculum/door';
import {measure} from '../curriculum/measure';
import {hunger} from '../curriculum/hunger';
import {companion} from '../curriculum/companion';
import {care} from '../curriculum/care';
import {corpus} from '../sources';
import {eligible,type Pack} from '../shared/v1';
export const pack:Pack={schema:1,version:'1.8.0',previous:'1.7.0',review:'verified',
  sourceIds:['ss-japji-1','ss-sggs-1'],rights:corpus.editions.find(e=>e.id==='ss-japji-1')!.rights,
  objectives:[...opening,...path,...assent,...creation,...bathing,...wonder,...yogis,...realms,...closing,
    ...door,...measure,...hunger,...companion,...care]};
export const lines=corpus.lines.filter(line=>eligible(line,corpus.editions));
export const byId=new Map(lines.map(l=>[l.id,l]));
export const passage=(id:string)=>corpus.passages.find(a=>a.id===id);
export const sample=win.id;
