import type {Locale} from '../../shared/v1';
import {corpus} from '../../sources';
import {angLabel,divisionStarts,japjiStart,lineLabel,occurrence,pageOf,pauriLabel,sectionName,type Target} from '../reading';

export type JumpMode='ang'|'line'|'division';
export function inputNumber(raw:string){
  // Support the digits people get from Hindi and Punjabi keyboards.
  return raw.trim().replace(/[०-९੦-੯]/g,d=>String(d.charCodeAt(0)-(d>='੦'?0x0a66:0x0966)));
}
export function numericQuery(raw:string,mode:JumpMode){
  const q=inputNumber(raw).toLowerCase();
  if(/^\d+$/.test(q))return {mode,n:Number(q)};
  const found=/^(ang|अंग|ਅੰਗ|line|पंक्ति|ਪੰਕਤੀ|pauri|पौड़ी|ਪਉੜੀ|shabad|शबद|ਸ਼ਬਦ|ਸ਼ਬਦ|part|भाग|ਭਾਗ|ashtpadi|ਅਸਟਪਦੀ|अष्टपदी|stanza|छंद|ਛੰਦ)\s*(\d+)$/u.exec(q);
  if(!found)return;
  const kind:JumpMode=['ang','अंग','ਅੰਗ'].includes(found[1])?'ang':
    ['line','पंक्ति','ਪੰਕਤੀ'].includes(found[1])?'line':'division';
  return {mode:kind,n:Number(found[2])};
}
export function range(at:Target|undefined,mode:JumpMode,l:Locale){
  const prayer=at&&corpus.prayers.find(p=>p.id===at.seq);
  if(!prayer)return angLabel(1,l)+'–1430';
  if(mode==='line')return lineLabel(0,l)+'–'+prayer.lineIds.length;
  if(prayer.id==='japji-sahib')return pauriLabel(1,l)+'–38';
  return sectionName(prayer.id,l)+' 1–'+divisionStarts(prayer.id).length;
}
export function jumpTo(at:Target|undefined,mode:JumpMode,n:number){
  if(!Number.isInteger(n)||n<1)return;
  if(!at||pageOf(at.seq))return mode==='ang'&&n<=1430?{ang:n}:undefined;
  const prayer=corpus.prayers.find(p=>p.id===at.seq);
  if(!prayer||mode==='ang')return;
  const index=mode==='line'?n-1:prayer.id==='japji-sahib'?(n<=38?japjiStart(n):undefined):divisionStarts(prayer.id)[n-1];
  if(index===undefined||index<0||index>=prayer.lineIds.length)return;
  const target=occurrence(at.seq,index,!!at.live,at.occurrence);
  return target?{target}:undefined;
}
