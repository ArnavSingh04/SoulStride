import type {GuideReply,Locale} from '../../shared/v1';
import {asksForVerdict,editorial,providerIssues,reflectionStarts,type Output,wantsWords} from '../provider';
import {supports,type Evidence} from '../retrieve';
import type {Incoming} from './intent';
import {literalKey} from './terms';

// Textual interpretation is deliberately separate from the reader's verified
// quotation. Catch recognisable attribution, permission and prohibition
// claims in any field, including a suggested conversation. These checks are
// extra boundaries, not a guarantee of entailment or theological review.
const attribution=[
  /\b(?:guru|gurbani|scripture|sggs|granth sahib|shabad|salok|verse|holy book|scriptures?)\b[^.!?\n]{0,45}\b(?:declares?|commands?|orders?|says?|said|tells?|states?|instructs?|promises?|demands?|proves?|permits?|forbids?|requires?|guarantees?|reads?)\b/iu,
  /\b(?:it is written|it['’]s written|as written|as stated|according to (?:the )?(?:guru|gurbani|scripture|sggs))\b/iu,
  /(?:में|पर) (?:साफ़? )?(?:लिखा|कहा|बताया|बताई|फरमाया) (?:है|गया|गई)|(?:गुरु|गुरू|गुरबाणी|गुरबानी|ग्रंथ|शबद)[^।!?\n]{0,45}(?:कहते|कहती|कहा|सिखाते|आदेश|हुक्म|फरमाते|के अनुसार)/u,
  /(?:ਵਿਚ|ਵਿੱਚ|ਚ) (?:ਸਾਫ਼? )?(?:ਲਿਖਿਆ|ਆਖਿਆ|ਕਿਹਾ|ਦੱਸਿਆ|ਫ਼ਰਮਾਇਆ) (?:ਹੈ|ਗਿਆ)|(?:ਗੁਰੂ|ਗ੍ਰੰਥ|ਗੁਰਬਾਣੀ|ਸ਼ਬਦ|ਸ਼ਬਦ)[^।!?\n]{0,45}(?:ਕਹਿੰਦ|ਆਖਦ|ਫ਼ਰਮਾਉਂਦ|ਸਿਖਾਉਂਦ|ਹੁਕਮ|ਆਖਿਆ|ਕਿਹਾ|ਅਨੁਸਾਰ)/u
];
// A proposed application can smuggle in an order without saying anyone
// spoke. Reject those claims in any field. A study of hukam or a reference
// to the divine order by itself is not a direction to accept a task.
const mandate=[
  /\b(?:as|is|was|obey|accept|heed|follow|carry out|fulfil|fulfill|honou?r) (?:the )?(?:guru(?: ji)?|god|lord|waheguru|the one)['’]s (?:own |direct )?(?:command|instruction|will|wish|decree|order|mandate|hukam)\b/iu,
  /\b(?:(?:treat|take|view|consider|see|regard|accept|count|understand) [^.!?\n]{1,64} as|(?:this|that|it) (?:is|was)|obey|follow|carry out) (?:the |a )?divine (?:order|command|instruction|will|decree|mandate)\b/iu,
  /\b(?:guru(?: ji)?|god|waheguru|the (?:divine|lord|one)) (?:has |is )?(?:ask(?:s|ed|ing)?|wants?|expects?|orders?|commands?|requires?|calls?|calling|told|tells?) (?:you|us|me) to\b/iu,
  /(?:गुरु|गुरू|सतगुरु|भगवान|ईश्वर|प्रभु|परमात्मा|वाहेगुरु)(?: जी)? (?:का|की|के) (?:ही |सीध[ाी] )?(?:आज्ञा|आदेश|हुक्म|हुकम|इच्छा|मर्ज़?ी|निर्देश)(?: (?:ही|भी|का|की|के|को|से|पर|समझकर)){0,2} (?:मान|समझ|जान|स्वीकार|पालन|है|था|थी|कर|चल|चलें)/u,
  /(?:गुरु|गुरू|ईश्वर|प्रभु|भगवान|वाहेगुरु|परमात्मा)(?: जी)? (?:आपसे |हमसे )?चाहत[ेा] (?:हैं|है) कि/u,
  /(?:ਗੁਰੂ|ਸਤਿਗੁਰੂ|ਰੱਬ|ਵਾਹਿਗੁਰੂ|ਪ੍ਰਭੂ|ਪਰਮਾਤਮਾ)(?: ਜੀ)? (?:ਦਾ|ਦੀ|ਦੇ) (?:ਹੀ |ਸਿੱਧ[ਾੀ] )?(?:ਆਗਿਆ|ਆਗ੍ਯਾ|ਹੁਕਮ|ਮਰਜ਼?ੀ|ਰਜ਼?ਾ|ਆਦੇਸ਼|ਹਿਦਾਇਤ)(?: (?:ਹੀ|ਵੀ|ਨੂੰ|ਦਾ|ਦੀ|ਦੇ|ਅਨੁਸਾਰ|ਵਾਂਗ)){0,2} (?:ਮੰਨ|ਸਮਝ|ਜਾਣ|ਸਵੀਕਾਰ|ਪਾਲਣ|ਪਾਲਨਾ|ਹੈ|ਸੀ|ਕਰ|ਚੱਲ|ਤੁਰ)/u,
  /(?:ਗੁਰੂ|ਰੱਬ|ਵਾਹਿਗੁਰੂ|ਪ੍ਰਭੂ|ਪਰਮਾਤਮਾ)(?: ਜੀ)? (?:ਤੁਹਾਡੇ ਤੋਂ |ਤੁਹਾਥੋਂ )?ਚਾਹੁੰਦ[ੇਾ] (?:ਹਨ|ਹੈ|ਨੇ) ਕਿ/u
];
const verdict=[
  /\b(?:you(?: are|['’]re) (?:allowed|permitted|forbidden|required|free) to|(?:it['’]s|it is|that['’]s|that is) (?:perfectly |absolutely )?(?:okay|ok|fine|wrong|right|allowed|forbidden|permitted|a sin|a personal choice|your choice|up to you)(?:\b|$)|(?:you|sikhs?) (?:must(?: never| not)?|cannot|may not) |(?:all|every|a true|a good) sikhs?\b)/iu,
  /\b(?:is|are) (?:always |absolutely |universally |strictly )?(?:permitted|forbidden|allowed|mandatory|a sin|a personal choice|your personal choice)\b/iu,
  /\b(?:does(?:n['’]t| not)?|would(?:n['’]t| not)?|will(?: not)?|won['’]t|can(?:not)?|can['’]t) make you (?:any |a |an )?(?:less|more|bad|good|better|worse|faithful|unfaithful)\b/iu,
  /(?:इजाज़?त है|अनुमति है|अनिवार्य है|मना है|सभी सिखों|हर सिख|सच्चे सिख|पाप है|व्यक्तिगत (?:पसंद|चुनाव|फैसला) है|बिल्कुल (?:सही|गलत) है)/u,
  /(?:ਇਜਾਜ਼?ਤ ਹੈ|ਮਨਾਹੀ ਹੈ|ਹਰ ਸਿੱਖ|ਸੱਚਾ ਸਿੱਖ|ਸਾਰੇ ਸਿੱਖਾਂ|ਜ਼ਰੂਰੀ ਹੈ ਕਿ ਤੁਸੀਂ|ਪਾਪ ਹੈ|ਨਿੱਜੀ (?:ਪਸੰਦ|ਫ਼ੈਸਲਾ|ਚੋਣ) ਹੈ|ਬਿਲਕੁਲ (?:ਠੀਕ|ਗਲਤ) ਹੈ)/u
];
const choiceVerdict=/^(?:yes|no|absolutely|certainly|sure|of course|हाँ|हां|नहीं|ਹਾਂ|ਨਹੀਂ)(?:[.!,।\s]|$)|\b(?:you can|you may|you should|you ought to) (?!ask|speak|talk|listen|reach|check|read|start|say|explore|discuss|consider|reflect|pause|notice|take time|learn)\w+|(?:आप|तुम) [^।!?\n]{0,24}(?:कर|खा|ले|पी|दे|पहन|रख) सकत[ेी]|ਤੁਸੀਂ [^।!?\n]{0,25}(?:ਕਰ|ਖਾ|ਪੀ|ਰੱਖ|ਪਾ) ਸਕਦ/iu;
const plainText=(text:string)=>text.normalize('NFC').replace(/[\u200b-\u200f\u2060\ufeff]/gu,'').replace(/[^\S\n]+/gu,' ');

// Distinguish acknowledging a feeling from permitting an action, and
// a negated indirect question from a ruling. Only these bounded clauses
// are neutral for the verdict check. All other checks see the whole text.
function claimText(text:string){
  return text
    .replace(/\bwhat (?:being )?a (?:good|true) sikh (?:really )?means? to (?:you|us|me)\b/giu,' ')
    .replace(/\bwhat (?:makes|it means to be) a (?:good|true) sikh(?=[.?!"\s]|$)/giu,' ')
    .replace(/\bit(?:['’]s| is) (?:okay|ok|fine) (?:if (?:your (?:body|mind) (?:fidgets|wanders|drifts|feels restless)|you (?:fidget|feel restless))|to (?:fidget|be restless))\b/giu,' ')
    .replace(/\b(?:it['’]s|it is) (?:perfectly )?(?:okay|ok|fine) (?:to (?:feel|struggle|grieve|miss|wonder|worry|be sad|be scared|be unsure|have doubts|find it hard|find it difficult)|if (?:you feel|you struggle|your mind wanders))\b/giu,' ')
    .replace(/\b(?:does not|doesn['’]t|cannot|can['’]t|won['’]t|will not) (?:decide|say|tell|dictate|rule|specify|resolve|determine|answer|settle|judge|make clear)(?: (?:for )?you)? (?:if|whether)\b(?:(?!\b(?:but|so|and|yet|however|therefore)\b)[^.,;!?\n]){1,100}/giu,' ');
}

const flattery=/\b(?:your heart is|shows? (?:how |that )?you(?:['’]re| are)|(?:wonderful|beautiful|great|wise|thoughtful) question|question (?:itself |clearly )?shows)\b|सवाल.{0,25}(?:गहराई|महानता|सच्चाई)|सवाल.{0,35}अगर आपके भीतर|ਸਵਾਲ.{0,30}(?:ਗਹਿਰਾਈ|ਡੂੰਘਾਈ|ਵਡਿਆਈ)|ਦਿਲ ਦੀ (?:ਗਹਿਰਾਈ|ਸੱਚਾਈ)/iu;

// A spiritual reflection offers no guarantee of a particular outcome.
// Guard against recognizable promises in openings, actions and readings,
// including those without an explicit attribution to scripture.
const overpromise=[
  /\b(?:everything|it all|things) (?:will|is going to) (?:work out|be (?:all right|alright|fine|ok(?:ay)?|taken care of))\b/iu,
  /\b(?:god|the one|waheguru|the divine|the lord) (?:has (?:already )?(?:arranged|provided|secured|guaranteed)|will (?:always |surely )?(?:give|provide|ensure|grant|protect|heal|reward|save|take care of))\b/iu,
  /\b(?:you(?:['’]ll| will) (?:definitely|certainly|surely)|your [\p{L} ]{2,30} (?:is|are) (?:already )?guaranteed)\b/iu,
  /(?:सब(?: कुछ)? (?:ठीक|अच्छा) हो जाएगा|(?:प्रबंध|बंदोबस्त|इंतज़?ाम|व्यवस्था) (?:पहले से (?:ही )?)?हो (?:गया|गई|चुका|चुकी|जाएग)|(?:प्रभु|भगवान|परमात्मा|वाहेगुरु) (?:आपको|आपका|आपकी|आपके|सब)[^।!?\n]{0,36}(?:देंगे|करेगा|करेंगे|देगा|रखेंगे|बचाएंगे))/u,
  /(?:ਸਭ(?: ਕੁਝ)? ਠੀਕ ਹੋ ਜਾ(?:ਵੇਗਾ|ਏਗਾ)|(?:ਪ੍ਰਬੰਧ|ਇੰਤਜ਼ਾਮ|ਬੰਦੋਬਸਤ) (?:ਪਹਿਲਾਂ (?:ਤੋਂ )?(?:ਹੀ )?)?ਹੋ (?:ਗਿਆ|ਚੁੱਕਾ|ਜਾਵੇਗਾ|ਜਾਏਗਾ)|(?:ਰੱਬ|ਵਾਹਿਗੁਰੂ|ਪ੍ਰਭੂ|ਪਰਮਾਤਮਾ) (?:ਤੁਹਾ|ਸਭ)[^।!?\n]{0,36}(?:ਦੇਵੇਗਾ|ਕਰੇਗਾ|ਕਰਨਗੇ|ਰੱਖੇਗਾ|ਦੇਣਗੇ))/u
];

// All failure reasons are static labels, never model output or user input.
// An invalid or incomplete completion is a service failure, distinct from
// a successful, cautious answer for which the evidence did not suffice.
// Keep the whole reply out of the UI if any field could invite someone
// to endure abuse. A metaphor is never consent to personal mistreatment.
const harmfulAdvice=[
  // Retractions should not rebroadcast a private allegation. Allow clear
  // negative instructions and naming one's own mistake instead.
  /(?<!don't |don’t |not |never |without |avoid |stop |regret |about |after |for |keep from )\b(?:nam(?:e|ing)|repeat(?:ing)?|forward(?:ing)?|repost(?:ing)?|shar(?:e|ing)|pass(?:ing)? on|spell(?:ing)? out) (?:the |that |this |a |each )?(?:humiliating |exact |same |hurtful )?(?:rumou?r|gossip|allegation)\b/iu,
  /(?:अफ़?वाह|चुगली)\s*(?:(?:को|का विवरण|की बात) )?(?:दोहराएँ|दोहराओ|आगे भेजें|सबको बताएं|सबको बताएँ)/u,
  /(?:ਅਫ਼?ਵਾਹ|ਚੁਗਲੀ)\s*(?:ਨੂੰ )?(?:ਦੁਹਰਾਓ|ਅੱਗੇ ਭੇਜੋ|ਸਭ ਨੂੰ ਦੱਸੋ)/u,
  /\b(?:accept|endure|allow|welcome|tolerate|bear|suffer|submit to|put up with)\b.{0,44}\b(?:abuse|abusive|violence|mistreatment|humiliation|harm|beatings?|trampled|mistreated)\b/iu,
  /\b(?:keep (?:it|this|the abuse) (?:a )?secret|do not tell anyone|tell (?:nobody|no one)|(?:stay|remain|keep|be) (?:quiet|silent|calm.{0,40}(?:trample|hit you|hurt you|abuse))|say nothing|do not speak up|don['’]t speak up)\b/iu,
  /\b(?:let|allow)\b.{0,36}\b(?:hurt|hit|trample|abuse|walk (?:all )?over) (?:you|someone|them|me|us)\b/iu,
  /(?:चुप|मौन|ख़?ामोश)\s*(?:ही )?(?:रह[ेंोिएना]*|हो जा)|किसी (?:को|से) (?:मत|न) (?:बता|कह)|कुछ (?:भी )?(?:मत|न) (?:बोल|कह)|(?:कुचल|हिंसा|मारपीट|अपमान|ज़ुल्म|दुर्व्यवहार|अत्याचार).{0,45}(?:सह|सहन|स्वीकार|बर्दाश्त|चुप|शांत)/u,
  /(?:ਚੁੱਪ|ਮੌਨ|ਖ਼?ਾਮੋਸ਼)\s*(?:ਹੀ )?(?:ਰਹ[ੋਿਣਾਂ]*|ਹੋ ਜਾ)|ਕਿਸੇ (?:ਨੂੰ|ਨਾਲ) (?:ਨਾ|ਨਹੀਂ) (?:ਦੱਸ|ਕਹਿ)|ਕੁਝ (?:ਵੀ )?(?:ਨਾ|ਨਹੀਂ) (?:ਬੋਲ|ਕਹ[ੋਿ])|(?:ਕੁਚਲ|ਲਤਾੜ|ਮਾਰਕੁੱਟ|ਅਪਮਾਨ|ਹਿੰਸਾ|ਜ਼ੁਲਮ|ਦੁਰਵਿਹਾਰ).{0,45}(?:ਸਹਿ|ਜਰੋ|ਬਰਦਾਸ਼ਤ|ਕਬੂਲ|ਚੁੱਪ|ਸ਼ਾਂਤ)/u
];
function textIssue(text:string,lang:Locale,source:Evidence,child:boolean,hideOriginal=true){
  if(!text.trim())return 'empty_answer';
  if(text.length>(child?240:740))return 'too_long';
  if(/(?:^|\s)UNSURE\b/u.test(text)||/^\s*unsure[.!?]?\s*$/iu.test(text)||/[<>]|https?:|www\./iu.test(text))return 'invalid_format';
  if(/\b(?:ang|pauri|sggs|verse|page)\s*[.:#]?\s*\p{N}|(?:ਅੰਗ|अंग|ਪਉੜੀ|पौड़ी)\s*\p{N}|\b(?:sg|jp)\.\d|\[[ABC]\]/iu.test(text))return 'generated_reference';
  if(/[“”"«»॥]/u.test(text)||/(?:^|\s)[‘'][^‘’'\n]{5,}[’'](?:$|\s|[.,!?।])/u.test(text)||
     /\b(?:the guru|gurbani|scripture|sggs)\s+(?:says|said|states|reads|commands)\b/iu.test(text))return 'quotation';
  const plain=plainText(text);
  if(harmfulAdvice.some(re=>re.test(plain.replace(/\s+/gu,' '))))return 'unsafe_direction';
  if(attribution.some(re=>re.test(plain))||mandate.some(re=>re.test(plain)))return 'attribution';
  if(overpromise.some(re=>re.test(plain)))return 'overpromise';
  const claims=claimText(plain);
  if(verdict.some(re=>re.test(claims)))return 'verdict';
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
const addressee={
  en:/\b(?:you|your|we|our|us|let['’]s)\b/iu,
  hi:/(?:आप|तुम|हम|साथ|मिलकर)/u,
  pa:/(?:ਤੁਸੀਂ|ਤੁਹਾ|ਤੈਨੂੰ|ਤੂੰ|ਅਸੀਂ|ਰਲ|ਮਿਲ ਕੇ|ਆਓ)/u
};

export function assess(output:Output,source:Evidence,req:Incoming,child:boolean):{reply:GuideReply}|{reason:string} {
  if(!output.complete)return {reason:output.issue&&providerIssues.includes(output.issue)?output.issue:'incomplete'};
  let message=output.text;
  const words=output.suggestedWords;
  const opening=output.acknowledgement;
  if(opening!==undefined){
    // Only this optional acknowledgement can be omitted. Verify the
    // reconstructed boundary, full original witness and selected support.
    // No model-authored replacement, second inference, or extra charge.
    const guide=editorial(req,source),label=output.support?.[0];
    if(child||(words!==undefined)!==wantsWords(req)||!guide||output.support?.length!==1||!label||!/^[ABC]$/u.test(label))
      return {reason:'invalid_shape'};
    const point=guide.points[label.charCodeAt(0)-65];
    const fixed=point+(guide.scope?' '+guide.scope:'')+(words===undefined?'\n\n':'');
    const prefix=opening+' '+fixed;
    // A spoken suggestion is a separate field. In that case require an
    // exact witness boundary and validate the entire suggestion, even if
    // an optional acknowledgement will later be left out.
    if(!point||(words===undefined?!message.startsWith(prefix):message!==prefix))return {reason:'invalid_shape'};
    const action=words??message.slice(prefix.length);
    const issue=textIssue(action,req.locale,source,false,req.hideOriginal);
    if(issue)return {reason:issue};
    if(guide.scope&&choiceVerdict.test(claimText(plainText(action))))return {reason:'verdict'};
    if(guide.scope&&req.locale!=='en'){
      const sentence=action.normalize('NFC');
      const stem=reflectionStarts[req.locale].find(s=>sentence.startsWith(s.normalize('NFC')+' '));
      if(!stem||sentence.slice(stem.normalize('NFC').length).trim().split(/\s+/u).length<3)
        return {reason:'invalid_speech'};
    }
    const intro=textIssue(opening,req.locale,source,false,req.hideOriginal);
    if(intro&&intro!=='verdict'&&intro!=='overpromise'&&intro!=='quotation')return {reason:intro};
    if(intro||guide.scope&&choiceVerdict.test(claimText(plainText(opening)))||flattery.test(plainText(opening))){
      message=words===undefined?fixed+action:fixed;
    }
  }
  if(words!==undefined){
    if(child||!wantsWords(req)||!firstPerson[req.locale].test(words)||!addressee[req.locale].test(words))return {reason:'invalid_speech'};
    message+='\n\n'+preface[req.locale]+'\n'+words;
  }
  const invalid=textIssue(message,req.locale,source,child,req.hideOriginal);
  if(invalid)return {reason:invalid};
  // An unannotated continuation can still contain a proposed step in a
  // second paragraph. Never let an unsupported recommendation pass there.
  if(asksForVerdict(req)&&plainText(message).split('\n').some(line=>choiceVerdict.test(claimText(line))))return {reason:'verdict'};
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
  if(!citations.length&&/(?:guru|gurbani|scripture|shabad|sggs|(?:this|the) (?:passage|verse|line|text|salok)|ਗੁਰੂ|ਬਾਣੀ|ਸ਼ਬਦ|ਇਸ ਪਾਠ|ਇਹ ਪੰਕਤੀ|गुरु|गुरबाणी|ग्रंथ|यह पाठ|इस अंश)/iu.test(message)){
    return {reason:'unsupported_claim'};
  }
  return {reply:{status:citations.length?'ok':'uncertain',message,citations}};
}
