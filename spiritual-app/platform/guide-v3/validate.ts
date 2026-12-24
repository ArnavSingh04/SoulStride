// Deterministic checks on a v3 draft before it can reach anyone. They bind
// the chosen line reference to a provided occurrence and reject wrong script,
// copied or invented scripture, stray references, attributions without a
// selected source, and suggestions of contact after a stated limit.
import type {Locale} from '../../shared/v1';
import {authorName} from '../../sources/titles';
import type {Correction,Draft} from './answer';
import type {Evidence,Line} from './retrieve';
import type {Understanding} from './understand';

export const MAX_MESSAGE=740;
const authors=['Guru Nanak Dev Ji','Guru Angad Ji','Guru Amardas Ji','Guru Ramdas Ji','Guru Arjan Ji','Guru Tegh Bahadur Ji',
  'Bhagat Kabir Ji','Sheikh Farid Ji','Bhagat Ravidas Ji','Bhagat Namdev Ji'];
// Recognise any named author or Bhagat in all three scripts, including the
// common short forms, so an attribution can be checked against the source.
const names:[RegExp,string[]][]=[
  [/\bnanak\b|नानक|ਨਾਨਕ/iu,['Guru Nanak Dev Ji']],
  [/\bangad\b|अंगद|ਅੰਗਦ/iu,['Guru Angad Ji']],
  [/\bamar ?das\b|अमर ?दास|ਅਮਰ ?ਦਾਸ/iu,['Guru Amardas Ji']],
  [/\bram ?das\b|राम ?दास|ਰਾਮ ?ਦਾਸ/iu,['Guru Ramdas Ji']],
  [/\barjan\b|\barjun\b|अर्जन|अर्जुन|अरजन|अरजुन|ਅਰਜਨ|ਅਰਜੁਨ/iu,['Guru Arjan Ji']],
  [/\btegh ?bahadur\b|तेग ?बहादुर|ਤੇਗ ?ਬਹਾਦਰ/iu,['Guru Tegh Bahadur Ji']],
  [/\bkab(?:i|ee)r\b|कबीर|ਕਬੀਰ/iu,['Bhagat Kabir Ji']],
  [/\bfar(?:i|ee)d\b|फ़?रीद|ਫ਼?ਰੀਦ/iu,['Sheikh Farid Ji']],
  [/\bravidas\b|रविदास|ਰਵਿਦਾਸ/iu,['Bhagat Ravidas Ji']],
  [/\bnamdev\b|नामदेव|ਨਾਮਦੇਵ/iu,['Bhagat Namdev Ji']],
  [/\bgobind singh\b|गोबिंद सिंह|ਗੋਬਿੰਦ ਸਿੰਘ/iu,['Guru Gobind Singh Ji']]
];
const script={en:/[A-Za-z]/u,hi:/[ऀ-ॿ]/u,pa:/[਀-੿]/u};
const reference=/\b(?:ang|pauri|page)\s*[.:#]?\s*\p{N}|(?:ਅੰਗ|अंग|ਪਉੜੀ|पौड़ी)\s*[:#]?\s*\p{N}|\b(?:sg|jp)\.\d|\bgroup\.[a-z\d]|\b[A-D]\d{1,2}\b|[{}\[\]<>]|॥/iu;
const positiveContact=/\b(?:you (?:could|can|might|should|may)|try (?:to )?|consider|go ahead and|perhaps|maybe)\s+(?:still |just |also |briefly |gently )?(?:contact(?:ing)?|call(?:ing)?|text(?:ing)?|messag(?:e|ing)|email(?:ing)?|dm|write to|reach(?:ing)? out to|send(?:ing)? (?:her|him|them|a (?:message|note|text|letter) to)|visit(?:ing)?|ask (?:a|your|the|her|his|their) (?:friend|mutual friend|sister|brother|cousin)s? to (?:pass|tell|send|give|call|message))\b(?!\s+(?:a (?:counsellor|counselor|therapist|helpline|doctor|friend you trust|trusted friend))|\s+(?:someone|a friend|your friend|a trusted|a counsellor|a helpline|support|emergency))/iu;
const otherRoute=/\b(?:friend['’]s|another|a different|new|someone else['’]s|second) (?:phone|number|account|profile)\b[^.!?]{0,40}\b(?:could|can|might|would be fine|is okay|is fine)\b/iu;
const speaksFor=/\b(?:waheguru|god|the guru|guru ji) (?:has |have )?(?:decided|planned|wanted|wants|is telling you|is testing you|took (?:her|him|them) away|chose this)\b|वाहेगुरु (?:ने )?(?:तय किया|चाहते हैं कि आप|आपकी परीक्षा)|ਵਾਹਿਗੁਰੂ (?:ਨੇ )?(?:ਤੈਅ ਕੀਤਾ|ਚਾਹੁੰਦੇ ਹਨ ਕਿ ਤੁਸੀਂ|ਤੁਹਾਡੀ ਪਰੀਖਿਆ)/iu;

// The everyday word for "word" (shabad, shabd) is not a scripture cue in
// Hindi or Punjabi prose, so it is not listed here.
const scriptural=/\b(?:gurbani|guru|gurus|salok|pauri|passage|verse|scripture|teaching|teachings|bani|granth)\b|गुरबाणी|गुरु|सलोक|पौड़ी|बाणी|ग्रंथ|ਗੁਰਬਾਣੀ|ਗੁਰੂ|ਸਲੋਕ|ਪਉੜੀ|ਬਾਣੀ|ਗ੍ਰੰਥ/iu;
const fold=(t:string)=>t.normalize('NFC').replace(/[़਼्੍]/gu,'');
export type Bound={message:string;line?:Line;source?:Evidence};
export function words(s:string){return s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim().split(' ').filter(Boolean)}

// A run of five or more words copied from a provided transliteration is a
// quotation. The original is shown from the source card instead.
function copies(answer:string,sources:Evidence[]){
  const a=' '+words(answer).join(' ')+' ';
  for(const s of sources)for(const l of s.lines){
    const w=words(l.roman.replace(/\|[^|]*\|/g,' '));
    for(let i=0;i+5<=w.length;i++)if(a.includes(' '+w.slice(i,i+5).join(' ')+' '))return true;
  }
  return false;
}

export function check(d:Draft,sources:Evidence[],u:Understanding,locale:Locale):Bound|{issue:Correction}{
  const message=d.answer.replace(/\s+\n/g,'\n').trim();
  if(message.length<20)return {issue:'format'};
  if(message.length>MAX_MESSAGE)return {issue:'length'};
  const letters=[...message].filter(c=>/\p{L}/u.test(c));
  const own=letters.filter(c=>script[locale].test(c)).length/Math.max(1,letters.length);
  if(own<(locale==='en'?.9:.75)||locale!=='pa'&&/[਀-੿]/u.test(message)||locale==='en'&&/[ऀ-ॿ]/u.test(message))
    return {issue:'script'};
  // Other scripts never belong in a reply (a model can leak a stray token).
  if(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Cyrillic}\p{Script=Arabic}\p{Script=Thai}]/u.test(message))return {issue:'script'};
  if(speaksFor.test(message))return {issue:'speaks-for'};
  let line:Line|undefined,source:Evidence|undefined;
  let ref=d.source.trim();
  // A reply that reproduces a provided line (four or more of its words in
  // order) is bound to that exact line, so a quotation always has its card.
  if(/^none$/i.test(ref)){
    const said=' '+words(message).join(' ')+' ';
    const quoted=sources.flatMap(s=>s.lines).find(l=>{
      const w=words(l.roman.replace(/\|[^|]*\|/g,' '));
      return w.length>=4&&said.includes(' '+w.slice(0,4).join(' ')+' ');
    });
    if(quoted)ref=quoted.ref;
  }
  const boundByQuote=ref!==d.source.trim();
  if(!/^none$/i.test(ref)&&sources.length){
    // A bare passage letter means that reading's own witness line.
    source=/^[A-D]$/.test(ref)?sources.find(s=>s.ref===ref):sources.find(s=>s.lines.some(l=>l.ref===ref));
    line=/^[A-D]$/.test(ref)?source?.lines.find(l=>l.id===source!.witness)??source?.lines.find(l=>l.inSpan):source?.lines.find(l=>l.ref===ref);
    if(!source||!line)return {issue:'format'};
  }
  // When someone asks for a line, or for a passage's meaning, the selected
  // line may be given in transliteration and its own Ang may be named. No
  // other scripture may be copied and no other location given.
  const quoting=(u.task==='quote'||u.task==='study'||u.task==='lookup')&&!!line;
  const ownAng=quoting?new RegExp('(?:ang|ਅੰਗ|अंग)\\s*'+line!.ang+'(?!\\d)','giu'):undefined;
  const scrubbed=ownAng?message.replace(ownAng,''):message;
  const others=quoting?sources.map(s=>({...s,lines:s.lines.filter(l=>l.id!==line!.id)})):sources;
  if(reference.test(scrubbed)||copies(message,others))return {issue:'quote'};
  // Every named author must be the author of the selected source; with no
  // source, no Guru or Bhagat may be named as saying anything.
  const folded=fold(message);
  const named=names.filter(([re])=>re.test(folded)||re.test(message)).flatMap(([,who])=>who);
  if(named.length){
    if(!source||!source.author||named.some(n=>n!==source!.author))return {issue:'attribution'};
  }else if(source&&source.author&&!boundByQuote&&!mentionsAuthorWord(message,source.author,locale)){
    // A reply that never mentions scripture does not need the card: deliver
    // it uncited rather than attaching a source it does not use.
    if(scriptural.test(message))return {issue:'attribution'};
    source=undefined;line=undefined;
  }
  if(u.limit!=='none'&&(positiveContact.test(message)||otherRoute.test(message)))return {issue:'contact'};
  return {message,line,source};
}

// A sourced answer should introduce its author. Accept the localised
// honorific name or its distinctive short form.
function mentionsAuthorWord(message:string,author:string,locale:Locale){
  const local=authorName(author,locale);
  if(message.includes(local))return true;
  return names.some(([re,who])=>who.includes(author)&&(re.test(message)||re.test(fold(message))));
}
export {authors};
// The authors a text names, by any recognised spelling.
export function namedAuthors(text:string){
  const f=fold(text);
  return [...new Set(names.filter(([re])=>re.test(f)||re.test(text)).flatMap(([,who])=>who))];
}
