import type {Locale} from '../shared/v1';
import {offsetMinutes} from './zone';

// On Android a running JS engine can keep showing the old wall clock after
// a zone change. Resolve the actual offset at the given instant. The copy
// represents civil fields for display, day keys and calendar arithmetic only.
// Keep the original instant for event timestamps, duration and sync.
export function wallClock(at=new Date(),east=offsetMinutes(at)){
  if(!Number.isFinite(east)||Math.abs(east)>14*60||east===-at.getTimezoneOffset())return new Date(at);
  const shifted=new Date(at.getTime()+east*60000);
  return new Date(shifted.getUTCFullYear(),shifted.getUTCMonth(),shifted.getUTCDate(),
    shifted.getUTCHours(),shifted.getUTCMinutes(),shifted.getUTCSeconds(),shifted.getUTCMilliseconds());
}

export const fullDays={
  en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  hi:['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],
  pa:['ਐਤਵਾਰ','ਸੋਮਵਾਰ','ਮੰਗਲਵਾਰ','ਬੁੱਧਵਾਰ','ਵੀਰਵਾਰ','ਸ਼ੁੱਕਰਵਾਰ','ਸ਼ਨੀਵਾਰ']
};
const paMonths=['ਜਨਵਰੀ','ਫ਼ਰਵਰੀ','ਮਾਰਚ','ਅਪ੍ਰੈਲ','ਮਈ','ਜੂਨ','ਜੁਲਾਈ','ਅਗਸਤ','ਸਤੰਬਰ','ਅਕਤੂਬਰ','ਨਵੰਬਰ','ਦਸੰਬਰ'];

// Some Android/ICU images silently fall back to an English date for pa-IN.
export function dayCaption(date:Date,locale:Locale){
  if(locale==='pa')return fullDays.pa[date.getDay()]+', '+date.getDate()+' '+paMonths[date.getMonth()];
  const noon=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate(),12));
  return noon.toLocaleDateString(locale==='hi'?'hi-IN':'en-AU',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'});
}
