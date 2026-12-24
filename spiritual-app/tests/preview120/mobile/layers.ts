import type {Line,Locale} from '../shared/v1';
import type {State} from './model';

export type Mode='original'|'roman'|'devanagari';
export type ReadingLayer={kind:Mode|'meaning'|'translation'|'fallback';text:string;size:number;attribution?:string};
export type ReadingPrefs=Pick<State,'size'|'gap'|'language'|'original'|'roman'|'script'|'translation'|'meaning'|'companion'>;
export const defaultMode=(locale:Locale):Mode=>locale==='en'?'roman':locale==='hi'?'devanagari':'original';
export function preset(locale:Locale,mode=defaultMode(locale)):ReadingPrefs{
  return {language:locale,original:mode==='original',roman:mode==='roman',script:mode==='devanagari',
    translation:false,meaning:true,size:mode==='roman'?19:21,companion:16,gap:1.56};
}
export function prefs(s:State):ReadingPrefs {
  const {size,gap,language,original,roman,script,translation,meaning,companion}=s;
  return {size,gap,language,original,roman,script,translation,meaning,companion};
}
export function readable(s:ReadingPrefs){
  return s.original||s.roman||s.script||s.translation||s.meaning;
}
export function migrateReading(old:State):State{
  if(old.preferencesVersion===2)return old;
  // 108 "script" meant a SECOND Devanagari aid. The original was forced on.
  // Preserve both aids if both were selected, the chosen language and sizing.
  const original=old.locale==='pa'||!old.roman&&!old.script;
  return {...old,original,translation:true,meaning:true,companion:Math.max(16,Math.round(old.size-5)),preferencesVersion:2};
}
const gum=/[\u0a00-\u0a7f]/u;
export function resolveLayers(line:Line,s:State):ReadingLayer[]{
  const out:ReadingLayer[]=[];
  const locale=s.locale??'en';
  const size=s.size,companion=s.companion??16;
  const speak=(en:string,hi:string,pa:string)=>({en,hi,pa})[locale];
  if(s.original)out.push({kind:'original',text:line.original,size});
  const aid=(kind:'roman'|'devanagari')=>{
    const v=line[kind];
    // In the Roman projection a pipe represents the canonical double danda.
    if(v&&!gum.test(v))out.push({kind,text:kind==='roman'?v.replace(/\|/g,'॥'):v,size:out.length?companion:size});
  };
  if(s.roman)aid('roman');
  if(s.script)aid('devanagari');
  const translation=s.translation?line.translations?.[s.language]:undefined;
  const meaning=s.meaning?line.meanings?.[s.language]:undefined;
  const visible=(v:string)=>s.language==='pa'||!gum.test(v);
  if(translation&&visible(translation.text))out.push({kind:'translation',text:translation.text,size:out.length?companion:size,attribution:translation.attribution});
  if(meaning&&visible(meaning.text))out.push({kind:'meaning',text:meaning.text,size:out.length?companion:size,attribution:meaning.attribution});
  if(!out.length){
    out.push({kind:'fallback',size:14,text:speak('No selected text here. Showing pronunciation.','यहाँ चुना पाठ उपलब्ध नहीं है। उच्चारण दिखाया गया है।','ਚੁਣਿਆ ਪਾਠ ਇੱਥੇ ਨਹੀਂ ਮਿਲਿਆ। ਉਚਾਰਨ ਦਿੱਤਾ ਹੈ।')});
    const preferred=locale==='hi'||s.language==='hi'?'devanagari':'roman';
    aid(preferred);
    if(out.length===1)aid(preferred==='roman'?'devanagari':'roman');
    if(out.length===1)out[0].text=speak('This line needs another reading option.','इस पंक्ति के लिए दूसरा विकल्प चुनें।','ਇਸ ਪੰਕਤੀ ਲਈ ਹੋਰ ਚੋਣ ਕਰੋ।');
  }
  return out;
}
// Keep per-line controls and accessibility in sync with the resolved text.
// A pronunciation substituted for missing reading notes needs an explicit
// explanation, even if the visible section has no translation at all.
export function availability(line:Line,s:State){
  const layers=resolveLayers(line,s);
  const has=(kind:ReadingLayer['kind'])=>layers.some(l=>l.kind===kind);
  return {
    fallback:has('fallback')&&layers.length>1,
    noNote:s.meaning&&!has('meaning'),
    noTranslation:s.translation&&!has('translation')
  };
}
export const hideOriginal=(s:State)=>!s.original&&s.locale!=='pa';
export const allowedProse=(v:string,s:State)=>!hideOriginal(s)||!gum.test(v);
