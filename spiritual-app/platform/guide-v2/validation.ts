import type {GuideReply,Locale} from '../../shared/v1';
import {providerIssues,type Output,wantsWords} from '../provider';
import {supports,type Evidence} from '../retrieve';
import type {Incoming} from './intent';
import {literalKey} from './terms';

// All failure reasons are static labels, never model output or user input.
// An invalid or incomplete completion is a service failure, distinct from
// a successful, cautious answer for which the evidence did not suffice.
function textIssue(text:string,lang:Locale,source:Evidence,child:boolean,hideOriginal=true){
  if(!text.trim())return 'empty_answer';
  if(text.length>(child?240:740))return 'too_long';
  if(/UNSURE|[<>]|https?:|www\./iu.test(text))return 'invalid_format';
  if(/\b(?:ang|pauri|sggs|verse|page)\s*[.:#]?\s*\p{N}|(?:ਅੰਗ|अंग|ਪਉੜੀ|पौड़ी)\s*\p{N}|\b(?:sg|jp)\.\d|\[[ABC]\]/iu.test(text))return 'generated_reference';
  if(/[“”"«»॥]/u.test(text)||/(?:^|\s)[‘'][^‘’'\n]{5,}[’'](?:$|\s|[.,!?।])/u.test(text)||
     /\b(?:the guru|gurbani|scripture|sggs)\s+(?:says|said|states|reads|commands)\b/iu.test(text))return 'quotation';
  if(lang!=='pa'&&hideOriginal&&/[\u0a00-\u0a7f]/u.test(text))return 'hidden_script';
  const expected={en:/[a-z]/i,hi:/[\u0900-\u097f]/u,pa:/[\u0a00-\u0a7f]/u}[lang];
  const letters=Array.from(text).filter(l=>/\p{L}/u.test(l));
  if(letters.length<5)return 'short_answer';
  if(letters.filter(l=>expected.test(l)).length/letters.length<0.83)return 'wrong_script';
  const normalized=literalKey(text);
  if(supports(source).some(group=>group.context.some(c=>{
    const key=literalKey(c.quote);
    return key.length>8&&normalized.includes(key);
  })))return 'copied_line';
}

export function acceptable(text:string,lang:Locale,source:Evidence,child:boolean,hideOriginal=true){
  return !textIssue(text,lang,source,child,hideOriginal);
}

const preface={
  en:'You could try these words.',
  hi:'आप यूँ कह सकते हैं।',
  pa:'ਤੁਸੀਂ ਇੰਝ ਕਹਿ ਸਕਦੇ ਹੋ।'
};
const firstPerson={
  en:/\b(?:i|my|me|we|us|our)\b/iu,
  hi:/(?:मैं|मुझे|मेर[ाीे]|हम|अपन[ाीे])/u,
  pa:/(?:ਮੈਂ|ਮੈਨੂੰ|ਮੇਰ[ਾੀੇ]|ਅਸੀਂ|ਸਾ[ਨਡ]|ਆਪਣ[ਾੀੇ])/u
};

export function assess(output:Output,source:Evidence,req:Incoming,child:boolean):{reply:GuideReply}|{reason:string} {
  if(!output.complete)return {reason:output.issue&&providerIssues.includes(output.issue)?output.issue:'incomplete'};
  let message=output.text;
  const words=output.suggestedWords;
  if(words!==undefined){
    if(child||!wantsWords(req)||!firstPerson[req.locale].test(words))return {reason:'invalid_speech'};
    message+='\n\n'+preface[req.locale]+'\n'+words;
  }
  const invalid=textIssue(message,req.locale,source,child,req.hideOriginal);
  if(invalid)return {reason:invalid};
  const labels=output.support??(source.fromIndex?undefined:['A']);
  if(!labels||labels.length>2||labels.length!==new Set(labels).size)return {reason:'invalid_support'};
  const candidates=supports(source),citations=[];
  for(const label of labels){
    if(!/^[ABC]$/.test(label))return {reason:'invalid_support'};
    const hit=candidates[label.charCodeAt(0)-65];
    if(!hit)return {reason:'missing_support'};
    if(!hit.context.some(c=>c.lineId===hit.citation.lineId&&c.quote===hit.citation.quote))return {reason:'unresolved_support'};
    citations.push(hit.citation);
  }
  if(!citations.length&&/(?:guru|gurbani|scripture|shabad|sggs|ਗੁਰੂ|ਬਾਣੀ|ਸ਼ਬਦ|गुरु|गुरबाणी|ग्रंथ)/iu.test(message)){
    return {reason:'unsupported_claim'};
  }
  return {reply:{status:citations.length?'ok':'uncertain',message,citations}};
}
