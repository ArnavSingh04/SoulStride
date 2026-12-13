import type {Locale} from '../shared/v1';

export const fullDays={
  en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  hi:['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],
  pa:['ਐਤਵਾਰ','ਸੋਮਵਾਰ','ਮੰਗਲਵਾਰ','ਬੁੱਧਵਾਰ','ਵੀਰਵਾਰ','ਸ਼ੁੱਕਰਵਾਰ','ਸ਼ਨੀਵਾਰ']
};
const paMonths=['ਜਨਵਰੀ','ਫ਼ਰਵਰੀ','ਮਾਰਚ','ਅਪ੍ਰੈਲ','ਮਈ','ਜੂਨ','ਜੁਲਾਈ','ਅਗਸਤ','ਸਤੰਬਰ','ਅਕਤੂਬਰ','ਨਵੰਬਰ','ਦਸੰਬਰ'];

// Some Android/ICU images silently fall back to an English date for pa-IN.
export function dayCaption(date:Date,locale:Locale){
  if(locale==='pa')return fullDays.pa[date.getDay()]+', '+date.getDate()+' '+paMonths[date.getMonth()];
  return date.toLocaleDateString(locale==='hi'?'hi-IN':'en-AU',{weekday:'long',day:'numeric',month:'long'});
}
