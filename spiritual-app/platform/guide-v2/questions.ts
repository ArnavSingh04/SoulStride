import type {Incoming} from './intent';

// Form only. A request about how to do something and a request to
// decide whether to do it can contain the same words about the subject.
const dialogue=/(?:\b(?:what (?:can|do|should|could) (?:i|we) (?:say|tell|text|write|reply)|how (?:can|do|should|could) (?:i|we) (?:tell|talk|ask|reply|respond|apologise|apologize|explain)|words to say|kya (?:kahu|bolu)|ki (?:kahan|akhan))\b|क्या (?:कहूँ|कहूं|बोलूँ|जवाब)|कैसे (?:बात|कहूँ|बताऊँ|समझाऊँ)|ਕੀ (?:ਕਹਾਂ|ਆਖਾਂ|ਜਵਾਬ)|ਕਿਵੇਂ (?:ਕਹਾਂ|ਜਵਾਬ|ਗੱਲ|ਸਮਝਾਵਾਂ))/iu;
// A request for religious permission or a verdict needs a textual limit.
// Keep this about the form of the question, independent of its subject.
const decision=/(?:\b(?:(?:is|am|are) (?:it|that|this|i|we) (?:okay|ok|right|wrong|bad|good|a sin|supposed|required)|allowed|forbidden|permitted|less (?:of a|faithful|devout)|supposed to|what about|how about|galat|theek|sahi|gunaah|jaayaz|jaiz|mana hai)\b|गलत|अनुमति|मनाही|इजाज़?त|पाप|ग़लत|ਗ਼ਲਤ|ਗਲਤ|ਪਾਪ|ਮਨਾਹੀ|ਠੀਕ|ਸ਼ਰਧਾ ਘੱਟ|ਸ਼ਰਧਾ ਘੱਟ)/iu;
const firstPerson=/^(?:(?:can|could|should|must|may) (?:i|we)\b|(?:kya|ki) (?:main|mai|hum|asi|assin)\b|क्या (?:मैं|हम) |ਕੀ (?:ਮੈਂ|ਅਸੀਂ) )/iu;
const modal=/(?:चाहिए|सकत[ाीे] (?:हूँ|हूं|हैं)|ਚਾਹੀਦ[ਾੇੀ]|ਸਕਦ[ਾੇੀ] ਹਾਂ)(?:\s|$)/u;
const howTo=/^(?:(?:can|could|may) (?:i|we) (?:understand|learn|explore|look at|find out|ask you|have an example)\b)|कैसे|क्यों|क्या करना|ਕਿਵੇਂ|ਕਿਉਂ|ਕੀ ਕਰਨਾ|ਕੀ ਕਰਾਂ/iu;
export const wantsWords=(req:Incoming)=>req.stage!=='child'&&dialogue.test(req.question);
export function asksForVerdict(req:Incoming){
  if(req.stage==='child'||wantsWords(req))return false;
  // A request can follow a sentence of personal context. Distinguish
  // asking permission from asking how something works or can be done.
  return clauses(req.question).some(sentence=>decision.test(sentence)||directChoice(sentence));
}

function clauses(question:string){
  return question.normalize('NFC').split(/[.!?？।\n:]+/u).map(part=>part.trim().replace(/\s+/gu,' '));
}
function directChoice(sentence:string){
  return !howTo.test(sentence)&&(firstPerson.test(sentence)||modal.test(sentence));
}

// For recovering a decision, prefer a first-person choice over a report,
// a bare variation or a request for words. This narrower test is never
// used for deciding what is safe or issuing a permission.
export function namesChoice(question:string){
  return !dialogue.test(question)&&clauses(question).some(directChoice);
}
