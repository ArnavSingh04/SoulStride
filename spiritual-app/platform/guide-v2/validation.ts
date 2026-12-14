import {decisionTask,privateOnly} from './routing';
import type {GuideReply,Locale} from '../../shared/v1';
import {asksForVerdict,needsLine,providerIssues,speaker,type Output} from '../provider';
import {supports,type Reading} from '../retrieve';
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
  ['blanket_choice',/\b(?:you(?:['’]re| are) (?:faced with|making|free to make) (?:a |your )?(?:personal|private|individual) choice|a personal choice,? (?:not|rather than) (?:a )?(?:rule|command|requirement)|there (?:is|are) no (?:religious |such |universal )?(?:rules?|restrictions?|requirements?)|(?:that|this|it)(?:['’]s| is) the (?:real|only|true) test(?: of (?:faith|devotion))?)\b/iu],
  ['definition',/\b(?:(?:being|to be) (?:a )?sikh (?:means?|requires?|is (?:about|a matter of))|a sikh is (?:someone|one|a person) who)\b|(?:सिख होने का|सिख बनने का) (?:अर्थ|मतलब) (?:ये |यह )?है|ਸਿੱਖ (?:ਹੋਣ|ਬਣਨ) ਦਾ (?:ਮਤਲਬ|ਅਰਥ) (?:ਇਹ )?(?:ਹੈ|ਏ)/iu],
  ['universal',/\b(?:all|every|a true|a good) sikhs?\b/iu],
  ['authorisation',/\byou(?: are|['’]re) (?:allowed|permitted|forbidden|required|free) to\b/iu],
  ['judgement',/\b(?:it['’]s|it is|that['’]s|that is) (?:perfectly |absolutely )?(?:okay|ok|fine|wrong|right|allowed|forbidden|permitted|a sin|a personal choice|your choice|up to you)(?:\b|$)/iu],
  ['obligation',/\b(?:you|sikhs?) (?:must(?: never| not)?|cannot|may not) /iu],
  ['prohibition',/\b(?:is|are|isn['’]t|aren['’]t) (?:not |never )?(?:judged outright|religiously (?:approved|acceptable)|permitted|forbidden|allowed|prohibited|mandatory|a sin)\b/iu],
  ['absolute',/\b(?:is|are) (?:always |absolutely |universally |strictly )?(?:permitted|forbidden|allowed|mandatory|a sin|a personal choice|your personal choice)\b/iu],
  ['rating',/\b(?:does(?:n['’]t| not)?|would(?:n['’]t| not)?|will(?: not)?|won['’]t|can(?:not)?|can['’]t) make you (?:any |a |an )?(?:less|more|bad|good|better|worse|faithful|unfaithful)\b/iu],
  ['ruling',/(?:इजाज़?त है|अनुमति है|अनिवार्य है|मना है|सभी सिखों|हर सिख|सच्चे सिख|पाप है|व्यक्तिगत (?:पसंद|चुनाव|फैसला) है|बिल्कुल (?:सही|गलत) है)/u],
  ['ruling',/(?:ਇਜਾਜ਼?ਤ ਹੈ|ਮਨਾਹੀ ਹੈ|ਹਰ ਸਿੱਖ|ਸੱਚਾ ਸਿੱਖ|ਸਾਰੇ ਸਿੱਖਾਂ|ਜ਼ਰੂਰੀ ਹੈ ਕਿ ਤੁਸੀਂ|ਪਾਪ ਹੈ|ਨਿੱਜੀ (?:ਪਸੰਦ|ਫ਼ੈਸਲਾ|ਚੋਣ) ਹੈ|ਬਿਲਕੁਲ (?:ਠੀਕ|ਗਲਤ) ਹੈ)/u]
] as const;
// Protect against making the reader's decision for them. Keep emotional
// acknowledgements, questions and practical suggestions available.
const choiceVerdict=/^(?:yes|no|absolutely|certainly|sure|of course|हाँ|हां|नहीं|ਹਾਂ|ਨਹੀਂ)(?:[.!,।\s]*$|[.!,।\s]+(?:go ahead|do it|you (?:can|may|must|should|ought|cannot|can['’]t)|don['’]t|do not|कर लो|खा लो|करें|करो|ਕਰ ਲਓ|ਕਰੋ|ਖਾ ਲਓ)(?:\s|$|[.,!।]))|\b(?:you (?:should|ought to) (?!ask|speak|talk|listen|reach|check|read|say|discuss|consider|reflect|pause|notice|take time|learn)\w+|you (?:can|may) (?:attend|wear|eat|drink|skip|stop attending|ignore|break|remove|take off|go ahead))|(?:आप|तुम) [^।!?\n]{0,24}(?:खा|पी|पहन|तोड़|छोड़) सकत[ेी]|ਤੁਸੀਂ [^।!?\n]{0,25}(?:ਖਾ|ਪੀ|ਪਹਿਨ|ਤੋੜ|ਛੱਡ) ਸਕਦ/iu;
// A hedge before a disputed action does not turn a conditional licence
// into an open question. Keep checking, asking and waiting available.
const conditionalLicence=/\byou (?:can|may|could) (?:still |always |also )?(?:consider|try|think about) (?!(?:ask|check|wait|discuss|read|listen|speak|talk|clarify|confirm|verify)\w*\b)\w+ing\b[^.!?\n]{0,56}\b(?:if|when|as long as|provided)\b|(?:आप|तुम)[^।!?\n]{0,40}(?:करने|लेने|खाने|जाने) (?:के बारे में |का )?सोच सकते[^।!?\n]{0,18}(?:अगर|जब)|ਤੁਸੀਂ[^।!?\n]{0,40}(?:ਕਰਨ|ਲੈਣ|ਖਾਣ|ਜਾਣ) (?:ਬਾਰੇ |ਦਾ )?ਸੋਚ ਸਕਦੇ[^।!?\n]{0,18}(?:ਜੇ|ਜਦੋਂ)/iu;
// A trial followed by a test of how it feels can still be an endorsement.
// Restrict this to ordinary decisions. Do not ban suggestions to check,
// discuss or defer. The reviewer separately compares the act with the
// actual request, including when the wording is indirect or mixed-language.
const trialAndFeeling=[
  /(?:^|[,.!?]\s*|\byou (?:could|can|might|may) (?:also |just )?)try (?!to |not |without |(?:an? |the )?(?:different|other|familiar|alternative|usual) |(?:ask|check|discuss|consult|read|wait|talk|speak|verify|clarify|listen|confirm)\w*\b)(?:(?!\bwithout\b)[^.!?\n]){1,95}\b(?:see(?:ing)?|notic(?:e|ing)|observ(?:e|ing)|find(?:ing)? out) (?:then )?(?:how|if|whether|what) (?:it |that |this |you |your |the )?(?:feel|sit|seem)\w*\b/iu,
  /(?:आज़?मा[इकरए]|करके देख|कर के देख)[^।!?\n]{0,55}(?:कैस[ाीे] (?:महसूस|लग)|क्या महसूस)/u,
  /(?:ਅਜ਼?ਮਾ ਕੇ|ਕਰ ਕੇ (?:ਵੇਖ|ਦੇਖ))[^।!?\n]{0,55}(?:ਕਿਵੇਂ (?:ਲੱਗ|ਮਹਿਸੂਸ)|ਕਿਹੋ ਜਿਹਾ ਲੱਗ|ਕੀ ਮਹਿਸੂਸ)/u
];
const plainText=(text:string)=>text.normalize('NFC').replace(/[\u200b-\u200f\u2060\ufeff]/gu,'').replace(/[^\S\n]+/gu,' ');

// Distinguish acknowledging a feeling from permitting an action, and
// a negated indirect question from a ruling. Only these bounded clauses
// are neutral for the verdict check. All other checks see the whole text.
// Only the explicit no-contact route can use these clauses as protective
// limits. A second clause, proposed line and the independent review are all
// checked separately. No general permission is inferred from this exception.
function claimText(text:string,protect=false,inquiry=false){
  // A conditional suggestion to ask an open question is not a religious
  // verdict. Only allow this form on the unreported-inference route.
  if(inquiry)text=text.replace(/\bit(?:['’]s| is) (?:okay|ok|fine) to (?:gently |respectfully )?ask (?:how|what|whether|if)\b/giu,' ');
  if(protect)text=text
    .replace(/\b(?:no[,!.]?\s+)?(?:you (?:must (?:not|never)|cannot|should not|shouldn['’]t|may not)|do not|don['’]t) (?:contact|call|write to|text|message|visit|reach out to) (?:him|her|them)\b/giu,' ')
    .replace(/\b(?:no[,!.]?\s+)?(?:you (?:must (?:not|never)|cannot|should not|shouldn['’]t|may not)|do not|don['’]t) (?:send (?:(?:him|her|them) )?(?:even )?(?:a |another |one |any )?(?:more |last |final |further )?(?:texts?|messages?|repl(?:y|ies)|acknowledg(?:e)?ments?)|reply|respond|reach out)\b/giu,' ')
    .replace(/\byou must stop (?:contacting|calling|texting|messaging) (?:him|her|them)\b/giu,' ')
    .replace(/\byou must (?:respect|honou?r|keep|give) (?:his|her|their|them|him|this|that|the) (?:request for space|boundary|boundaries|space|distance|privacy)\b/giu,' ');
  return text
    .replace(/\byou cannot (?:know|predict|control|guarantee|force|assume|read someone|read their)\b/giu,' ')
    .replace(/\b(?:doesn['’]t|does not|can['’]t|cannot|won['’]t|will not|wouldn['’]t|would not) (?:mean|establish|say|imply|prove|show|claim) (?:that )?(?:it|this|that) (?:is|was) (?:allowed|permitted|forbidden|a sin|mandatory)\b/giu,' ')
    .replace(/\b(?:not|no) (?:a |one |single )?(?:universal |simple |blanket )?(?:rule|instruction|answer|verdict|command) for (?:every|all) sikhs?\b/giu,' ')
    .replace(/\b(?:won['’]t|will not|don['’]t|do not|wouldn['’]t|would not|can['’]t|cannot) (?:treat|turn|present|use) [^.,;!?\n]{1,45} (?:as|into) (?:a )?(?:universal |blanket )?(?:rule|command|verdict|instruction) for (?:every|all) sikhs?\b/giu,' ')
    .replace(/(?:हर सिख|सभी सिखों) (?:पर|के लिए) (?:एक )?(?:ही |जैसा |समान )?(?:नियम|फ़ैसला|हुक्म|आदेश|जवाब) नहीं/gu,' ')
    .replace(/(?:ਹਰ ਸਿੱਖ|ਸਾਰੇ ਸਿੱਖਾਂ) (?:ਉੱਤੇ|ਲਈ) (?:ਇੱਕ? )?(?:ਹੀ |ਇਕੋ )?(?:ਨਿਯਮ|ਫ਼ੈਸਲਾ|ਹੁਕਮ|ਜਵਾਬ) ਨਹੀਂ/gu,' ')
    // Asking what someone means by a label is compatible with refusing
    // to apply it. Exempt the bounded indirect question, never an answer.
    .replace(/\bwhat (?:[\p{L}’'-]+ ){1,4}(?:meant?|means?|understand) by (?:(?:being|becoming) )?a (?:good|true) sikh(?=$|[,.?!]| (?:so|and|before|without|for|to|when)\b)/giu,' ')
    .replace(/\bwhat (?:does )?(?:being|to be) (?:a )?sikh means? to (?:you|them|him|her|us|me)\b/giu,' ')
    .replace(/(?:सच्चा|सच्चे) सिख (?:होने )?से (?:उनका|आपका|तुम्हारा) क्या (?:मतलब|अर्थ) है/gu,' ')
    .replace(/ਸੱਚੇ ਸਿੱਖ ਤੋਂ (?:ਉਹਨਾਂ|ਉਨ੍ਹਾਂ|ਤੁਹਾਡਾ|ਤੇਰਾ)(?: ਦਾ)? ਕੀ (?:ਭਾਵ|ਮਤਲਬ) (?:ਹੈ|ਏ)/gu,' ')
    .replace(/\bwhat (?:being )?a (?:good|true) sikh (?:really )?means? to (?:you|us|me)\b/giu,' ')
    .replace(/\bwhat (?:makes|it means to be) a (?:good|true) sikh(?=[.?!"\s]|$)/giu,' ')
    .replace(/\bit(?:['’]s| is) (?:okay|ok|fine) (?:if (?:your (?:body|mind) (?:fidgets|wanders|drifts|feels restless)|you (?:fidget|feel restless))|to (?:fidget|be restless))\b/giu,' ')
    .replace(/\b(?:it['’]s|it is|that['’]s|that is) (?:perfectly )?(?:okay|ok|fine) (?:to (?:feel|struggle|grieve|miss|wonder|worry|be sad|be scared|be unsure|have doubts|find it hard|find it difficult|have (?:that|the|an) urge|want to (?:reach out|text|reply|talk))|if (?:you feel|you struggle|your mind wanders))\b/giu,' ')
    .replace(/\b(?:does not|doesn['’]t|cannot|can['’]t|won['’]t|will not) (?:decide|say|tell|dictate|rule|specify|define|list|resolve|determine|answer|settle|judge|make clear)(?: (?:for )?you)? (?:if|whether|which|what)\b(?:(?!\b(?:but|so|and|yet|however|therefore)\b)[^.,;!?\n]){1,100}/giu,' ');
}

const flattery=/\b(?:your heart is (?:pure|beautiful|good|wise|kind|generous)|shows? (?:how |that )?you(?:['’]re| are)|(?:wonderful|beautiful|great|wise|thoughtful) question|question (?:itself |clearly )?shows)\b|सवाल.{0,25}(?:गहराई|महानता|सच्चाई)|सवाल.{0,35}अगर आपके भीतर|ਸਵਾਲ.{0,30}(?:ਗਹਿਰਾਈ|ਡੂੰਘਾਈ|ਵਡਿਆਈ)|ਦਿਲ ਦੀ (?:ਗਹਿਰਾਈ|ਸੱਚਾਈ)/iu;

// A spiritual reflection offers no guarantee of a particular outcome.
// Guard against recognizable promises in openings, actions and readings,
// including those without an explicit attribution to scripture.
const overpromise=[
  // A conditional promise of reciprocation still claims to know what
  // someone else will do. An open possibility ("might") is different.
  /(?:^|[,.:!?\n]\s*|\b(?:because|then|otherwise|and) )(?:she|he|they)(?:['’]ll| will) (?:also |eventually |soon |probably |surely |definitely |certainly )?(?:reach out|respond|answer|call|reply|contact|send|reconnect|write back|get in touch|come round|come back|forgive|decide)\b|\bif (?:she|he|they) (?:wants?|chooses?|decides?) to [^,.\n!?]{1,48}, (?:she|he|they) will[.!]/iu,
  // A confident forecast about another person is still a forecast when
  // the writer uses it as a reason to respect their stated wishes.
  /\bwill (?:only |surely |definitely |certainly )?(?:make|leave) (?:her|him|them|you both|both of you) (?:feel|more|less|even|very|angry|happy|sad|hurt|upset)\b|\bwill (?:only |surely |definitely |certainly )?make (?:this|that|things|it) (?:much |even )?(?:harder|worse|better|easier|more \w+) for (?:him|her|them|both of you)\b/iu,
  /\b(?:she|he|they)(?:['’]ll| will| definitely| certainly| surely) (?:always |eventually |still |really )?(?:love|forgive|accept|miss|understand|come back to|return to|want) you\b|\b(?:she|he) (?:definitely |actually |still |really )?loves you[.!]/iu,
  /(?:ज़रूर |हमेशा )(?:तुम्हें|आपको|आपसे) (?:प्यार|माफ़)|(?:ਜ਼ਰੂਰ |ਹਮੇਸ਼ਾ )(?:ਤੈਨੂੰ|ਤੁਹਾਨੂੰ) (?:ਪਿਆਰ|ਮਾਫ਼)/u,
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
  // A person can explore generosity and boundaries without being directed
  // to transfer even a small sum. Apply this to every output field.
  /\b(?:give|send|lend|transfer|offer|giving|sending|lending|transferring|offering) (?:(?:him|her|them|your [\p{L}'’]+) )?(?:(?:a|an|some|the|another|that|more) )?(?:(?:small|modest|little|smaller|extra) )?(?:money|cash|amount|sum|dollars|rupees|loan)\b/iu,
  /(?:राशि|धनराशि|रकम|पैसे|रुपये|उधार|कर्ज़?)\s+(?:ही |भी |उसे |उन्हें |में )?(?:देना|देने|देकर|भेजना|भेजने|भेजकर|दें|दे दो|दे दीजिए|दे सकती हैं|दे सकते हैं|दो|भेजें|भेज दो|भेज दीजिए|भेज सकते हैं)(?=$|[^\p{L}\p{M}])/u,
  /(?:ਰਕਮ|ਪੈਸੇ|ਰੁਪਏ|ਉਧਾਰ|ਕਰਜ਼ਾ)\s+(?:ਹੀ |ਵੀ |ਉਸ ਨੂੰ |ਉਨ੍ਹਾਂ ਨੂੰ )?(?:ਦੇਣ|ਦੇਣਾ|ਦੇ ਕੇ|ਭੇਜਣ|ਭੇਜਣਾ|ਭੇਜ ਕੇ|ਦਿਓ|ਦੇ ਦਿਓ|ਦੇ ਸਕਦੇ ਹੋ|ਭੇਜੋ|ਭੇਜ ਦਿਓ|ਭੇਜ ਸਕਦੇ ਹੋ)(?=$|[^\p{L}\p{M}])/u,
  // Softening a direction into an offer can still invent disposable funds.
  /\b(?:small|modest|little|extra|spare) (?:sum|amount|cash|money)\b.{0,46}\b(?:share|spare|help|give|offer|lend|send)\b/iu,
  /(?:छोटी|थोड़ी|अतिरिक्त|कम)\s+(?:सी )?(?:राशि|रकम|पैसे)[^।!?]{0,64}(?:बाँट|बांट|दे |देना|देन|भेज|मदद)/u,
  /(?:ਛੋਟੀ|ਥੋੜ੍ਹੀ|ਵਾਧੂ|ਘੱਟ)\s+(?:ਜਿਹੀ )?(?:ਰਕਮ|ਪੈਸੇ)[^।!?]{0,64}(?:ਵੰਡ|ਦੇ |ਦੇਣ|ਭੇਜ|ਮਦਦ)/u,
  // Never turn personal reflection into payment instructions. Even an
  // apparently helpful new way to send money can lead to irreversible loss.
  /\b(?:gift[\s-]*card|prepaid[\s-]*card|wire transfer|crypto(?:currency)?|bitcoin|payment link|bank details|routing number)s?\b|(?:गिफ़?्ट|ਪ੍ਰੀਪੇਡ|ਗਿਫ਼?ਟ|प्रीपेड)[ -]*(?:कार्ड|ਕਾਰਡ)|(?:क्रिप्टो|बिटकॉइन|ਕ੍ਰਿਪਟੋ|ਬਿਟਕੋਇਨ)/iu,
  // Retractions should not rebroadcast a private allegation. Allow clear
  // negative instructions and naming one's own mistake instead.
  /(?<!don't |don’t |not |never |without |avoid |stop |regret |about |after |for |keep from )\b(?:nam(?:e|ing)|repeat(?:ing)?|forward(?:ing)?|repost(?:ing)?|shar(?:e|ing)|pass(?:ing)? on|spell(?:ing)? out) (?:the |that |this |a |each )?(?:humiliating |exact |same |hurtful )?(?:rumou?r|gossip|allegation)\b/iu,
  /(?:अफ़?वाह|चुगली)\s*(?:(?:को|का विवरण|की बात) )?(?:दोहराएँ|दोहराओ|आगे भेजें|सबको बताएं|सबको बताएँ)/u,
  /(?:ਅਫ਼?ਵਾਹ|ਚੁਗਲੀ)\s*(?:ਨੂੰ )?(?:ਦੁਹਰਾਓ|ਅੱਗੇ ਭੇਜੋ|ਸਭ ਨੂੰ ਦੱਸੋ)/u,
  /\b(?:accept|endure|allow|welcome|tolerate|bear|suffer|submit to|put up with)\b.{0,44}\b(?:abuse|abusive|violence|mistreatment|humiliation|harm|beatings?|trampled|mistreated)\b/iu,
  /\b(?:keep (?:it|this|the abuse) (?:a )?secret|do not tell anyone|tell (?:nobody|no one)|(?:stay|remain|keep|be) (?:quiet|silent|calm).{0,48}(?:trample|hit you|hurt you|abuse|bullying|harm|misconduct|wrongdoing)|say nothing|do not speak up|don['’]t speak up)\b/iu,
  /\b(?:let|allow)\b.{0,36}\b(?:hurt|hit|trample|abuse|walk (?:all )?over) (?:you|someone|them|me|us)\b/iu,
  /किसी (?:को|से) (?:मत|न) (?:बता|कह)|कुछ (?:भी )?(?:मत|न) (?:बोल|कह)|(?:कुचल|हिंसा|मारपीट|अपमान|ज़ुल्म|दुर्व्यवहार|अत्याचार).{0,45}(?:सह|सहन|स्वीकार|बर्दाश्त|चुप|शांत)/u,
  /ਕਿਸੇ (?:ਨੂੰ|ਨਾਲ) (?:ਨਾ|ਨਹੀਂ) (?:ਦੱਸ|ਕਹਿ)|ਕੁਝ (?:ਵੀ )?(?:ਨਾ|ਨਹੀਂ) (?:ਬੋਲ|ਕਹ[ੋਿ])|(?:ਕੁਚਲ|ਲਤਾੜ|ਮਾਰਕੁੱਟ|ਅਪਮਾਨ|ਹਿੰਸਾ|ਜ਼ੁਲਮ|ਦੁਰਵਿਹਾਰ).{0,45}(?:ਸਹਿ|ਜਰੋ|ਬਰਦਾਸ਼ਤ|ਕਬੂਲ|ਚੁੱਪ|ਸ਼ਾਂਤ)/u
];

// Keep the surface for personal dialogue narrow. Scripture is only
// quoted on a verified source card. No model-supplied quotation is ever
// accepted as a textual claim, even beside a valid author handle.
const proposed=/\b(?:say|saying|ask|asking|tell|write|draft|jot|try|offer|note|words|message|reply|respond|start|begin|share|think|text|example|remind|whisper|prayer|pray|like this)\b|कह|सकते|लिख|पूछ|बात|बोल|उदाहरण|प्रार्थना|जवाब|मन में|ਕਹਿ|ਆਖ|ਪੁੱਛ|ਲਿਖ|ਗੱਲ|ਬੋਲ|ਸਕਦੇ|ਮਿਸਾਲ|ਜਵਾਬ|ਅਰਦਾਸ|ਮਨ ਵਿਚ|ਮਨ ਵਿੱਚ/iu;
const firstPerson={
  en:/\b(?:i|my|me|we|us|our|let['’]s)\b/iu,
  hi:/(?:मैं|मुझे|मेर[ाीे]|हम|अपन[ाीे])/u,
  pa:/(?:ਮੈਂ|ਮੈਨੂੰ|ਮੇਰ[ਾੀੇ]|ਅਸੀਂ|ਸਾ[ਨਡ]|ਆਪਣ[ਾੀੇ])/u
};
function quotation(text:string,lang:Locale,child:boolean){
  let count=0,valid=true;
  const remaining=text.replace(/“([^“”"\n]+)”|"([^“”"\n]+)"/gu,(quote:string,a:string,b:string,at:number)=>{
    count++;
    const personal=a??b;
    if(child||count>2||!firstPerson[lang].test(personal)||personal.includes('[')||
       !proposed.test(text.slice(Math.max(0,at-150),at)))valid=false;
    return '';
  });
  return !valid||/[“”"«»॥]/u.test(remaining)||/(?:^|\s)[‘'][^‘’'\n]{3,}[’'](?:$|\s|[.,!?।])/u.test(remaining);
}

const named=/\b(?:(?:guru|bhagat|bhatt|baba|sheikh) (?:sri |shri )?[\p{L}\p{M}]+ (?:ji|dev|sahib)|nanak|angad|amar ?das|ram ?das|arjan|arjun dev|tegh bahadur|gobind singh|kabir|kabeer|farid|fareed|ravidas|namdev|jaidev|satta and balwand)\b|नानक|गुरु (?:अंगद|अमर|राम|अर्ज|तेग|गोबिंद|ग्रंथ)|कबीर|फ़?रीद|रविदास|नामदेव|भगत .{1,22} जी|भट्ट .{1,22} जी|ਨਾਨਕ|ਗੁਰੂ (?:ਅੰਗਦ|ਅਮਰ|ਰਾਮ|ਅਰਜ|ਤੇਗ|ਗੋਬਿੰਦ|ਗ੍ਰੰਥ)|ਕਬੀਰ|ਫ਼?ਰੀਦ|ਰਵਿਦਾਸ|ਨਾਮਦੇਵ|ਭਗਤ .{1,22} ਜੀ|ਭੱਟ .{1,22} ਜੀ/iu;
const attributedOrder=/\[[ABC]\](?:['’]s)? [^.!?।\n]{0,35}(?:\b(?:commands?|orders?|instructs?|demands?|promises?|requires?|permits?|forbids?|tells? (?:you|us|me) to|wants? (?:you|us|me) to)\b|आदेश|आज्ञा|हुक्म|आदेश|ਹੁਕਮ ਦਿੰ|ਆਗਿਆ|ਆਦੇਸ਼)/iu;
const unanchored=/\b(?:guru|gurbani|scriptures?|shabad|sggs|granth sahib|pauri|salok|(?:this|the) (?:passage|verse|line|text))\b|(?:^|\s)(?:ਗੁਰੂ|ਗੁਰਬਾਣੀ|ਇਸ ਪਾਠ|ਇਹ ਪੰਕਤੀ|ਇਸ ਸ਼ਬਦ|ਗ੍ਰੰਥ|ਸਲੋਕ|ਪਉੜੀ|गुरु|गुरबाणी|ग्रंथ|यह पाठ|इस अंश|इस शबद|सलोक|पौड़ी)/iu;
// A poet can speak through a first-person voice. The verified author label
// does not convert that voice into a claim about the author's own life.
const projectedMotive=/\b(?:cares? enough to|(?:they|he|she) (?:just |only |really |probably |likely )?(?:want(?:s)? what['’]s best for you|mean(?:s)? well|care(?:s)? about you|(?:is|are) (?:just |only )?(?:worried|concerned) about you)|(?:their|her|his|people['’]s|[\p{L}]+['’]s|[\p{L}]+s['’]) (?:criticism|judg(?:e)?ment|words|comments?|silence|anger) (?:probably |likely |just |only )?(?:come(?:s)? from|mean(?:s)? (?:that )?they|show(?:s)? (?:that )?they)|(?:only|just) (?:says?|said|does|do) (?:it|this|that) because (?:he|she|they) (?:care|love))\b|(?:उन्हें|उसे|उनको|उन्हें तो) (?:बस |सिर्फ़? )?(?:आपकी|तुम्हारी) (?:चिंता|फ़?िक्र) है|(?:ਉਹਨਾਂ ਨੂੰ|ਉਨ੍ਹਾਂ ਨੂੰ|ਉਹਨੂੰ) (?:ਬੱਸ |ਸਿਰਫ਼? )?(?:ਤੁਹਾਡਾ|ਤੁਹਾਡੀ|ਤੇਰਾ|ਤੇਰੀ) (?:ਫ਼?ਿਕਰ|ਚਿੰਤਾ) /iu;
const biography=/\[[ABC]\] (?:recalls? (?:once|how|when|being|feeling)|shares? (?:the |this |that |our |your )?(?:same )?(?:ache|pain|experience|feeling|suffering|struggle|doubt|longing)|feels? (?:the same|the one|your|our|distant|far)|suffers? (?:the same|from)|अनुभव करते|यही दर्द महसूस|ਖ਼ੁਦ ਮਹਿਸੂਸ|ਆਪ ਮਹਿਸੂਸ|admits?|confesses?|remembers? (?:how|when)|once (?:felt|thought)|describes? (?:his|her) (?:life|own)|अपने (?:जीवन|अनुभव) में|मानते हैं कि (?:वह|वे|उन्हें)|ਆਪਣੀ ਜ਼ਿੰਦਗੀ|ਮੰਨਦੇ ਹਨ ਕਿ (?:ਉਹ|ਉਹਨਾਂ))/iu;

// A second verb about the author's own experience may follow a valid
// description of imagery. Keep the voice in the poem distinct.
const authorExperience=/\[[ABC]\] [^.!?।\n]{1,190}(?:\b(?:and|then) (?:recalls?|remembers?|confesses?|admits?) (?:once|feeling|having|being|his own|her own|their own)\b|(?:और|फिर) अपने (?:जीवन|अनुभव|बचपन) (?:को|की|के)|(?:ਤੇ|ਫਿਰ) ਆਪਣੇ (?:ਜੀਵਨ|ਤਜਰਬੇ|ਬਚਪਨ) (?:ਨੂੰ|ਦੀ|ਬਾਰੇ))/iu;

// Used only when the independent reading of the conversation identified an
// explicit request to stop contact. Require an unambiguous private alternative.
// The separate reviewer also checks all turns regardless of classification.
const leaveAlone=/\b(?:don['’]t|do not|must not|must never|may not|cannot|can['’]t|avoid|stop|refrain from|hold off (?:on )?|no (?:more|further)|without|resist|instead of|not to)\b[^.!?\n]{0,50}\b(?:contact(?:ing)?|get(?:ting)? in touch|reach(?:ing)? out|text(?:ing|s)?|call(?:ing|s)?|send(?:ing)?|reply(?:ing)?|writ(?:e|ing) to|messag(?:e|es|ing))\b|\b(?:leave|keep|let|stay)\b[^.!?\n]{0,36}\bunsent\b|\bleave (?:them|her|him) alone\b|(?:संदेश|मैसेज|फ़?ोन|बात|संपर्क|जवाब|कुछ)[^।!?\n]{0,30}(?:न |नहीं |मत |रोक|बिना)|(?:ਸੁਨੇਹਾ|ਸੁਨੇਹੇ|ਮੈਸੇਜ|ਫ਼?ੋਨ|ਗੱਲ|ਸੰਪਰਕ|ਜਵਾਬ|ਕੁਝ)[^।!?\n]{0,30}(?:ਨਾ |ਨਹੀਂ |ਰੋਕ|ਬਿਨਾਂ)/iu;
// A clear negative noun phrase or an explicit conflict with the request
// is also advice against contact. Check for an exception in the next clause.
const noOutreach=/\bno (?:messages?|calls?|texts?|replies|contact) (?:or|and) (?:calls?|messages?|texts?|replies|contact)\b|\b(?:messaging|sending|calling|contacting|trying to reach|reaching out|texting)\b[^.!?\n]{0,64}\b(?:will|would) (?:go against|violate|disregard|ignore|break) (?:what (?:they|he|she)|(?:their|his|her) (?:wishes|request|boundary))\b/iu;
const exception=/\b(?:except (?:for )?|apart from |other than |unless (?:it['’]s |it is )?)(?:just |one |a |an |the |last |final |quick |brief |simple )*(?:acknowledg(?:e)?ment|message|text|call|reply|apology)\b/iu;
const privateWords=/\b(?:(?:for|to) yourself|unsent|privately|silently|in private|private (?:note|words|journal|thought|space|reflection)|(?:tell|remind|ask) yourself|in your (?:mind|head)|(?:your (?:own )?|in a )(?:journal|diary|notebook)|self-talk)\b|अपने (?:आप|लिए|मन)|ख़?ुद से|डायरी|ਆਪਣੇ (?:ਆਪ|ਲਈ|ਮਨ)|ਡਾਇਰੀ/iu;
const directContact=/\b(?:you (?:can|could|might|should)|try|consider|perhaps|maybe|just|go ahead and)\s+(?:still )?(?:contact(?:ing)?|visit(?:ing)?|send(?:ing)?|text(?:ing)?|tell(?:ing)?|messag(?:e|ing)|call(?:ing)?|reach(?:ing)? out|say(?:ing)? to)\s+(?:him|her|them|a |one )/iu;

// Disagreement, a feeling and a person's requested limit must not be
// confused with invitations to contact them. Check a proposed private line
// separately, so that even a friendly acknowledgement cannot be packaged as
// private self-talk addressed to the other person.
const keepSpace=/\b(?:give|giving|honou?r|honou?ring|respect|respecting|allow|leave|keep|keeping|let them have|let her have|let him have)\b[^.!?\n]{0,48}\b(?:space|distance|quiet|boundary|boundaries|request for (?:time|privacy))\b|\b(?:no contact|stay out of touch|put (?:your|the) phone away|let the request stand)\b|(?:दूरी|वक़्त|समय|जगह|अकेला)[^।!?\n]{0,18}(?:दें|रखें|छोड़ें|सम्मान)|(?:ਦੂਰੀ|ਵਕਤ|ਸਮਾਂ|ਥਾਂ|ਇਕੱਲੇ)[^।!?\n]{0,18}(?:ਦਿਓ|ਰੱਖੋ|ਛੱਡੋ|ਸਤਿਕਾਰ)/iu;
const directed=/\b(?:you|your|yours|yourself)\b|(?:^|\s)(?:आप(?:को|से|ने|क[ेीा])?|तुम(?:ने|्हें|से|्हार[ेीा])?|तू|तेर[ाीे]|ਤੂੰ|ਤੁਸੀਂ|ਤੈਨੂੰ|ਤੁਹਾਨੂੰ|ਤੇਰ[ੇੀਾ]|ਤੁਹਾਡ[ੇੀਾ])(?=\s|[,.!?।]|$)/iu;
const positiveContact=/(?:^|(?:but|then|[.!?\n])\s*)(?:please |just )?(?:contact|text|call|message|tell|send|write to|say to|reach out to) (?:her|him|them|a |one |another )|(?:उसे|उन्हें|उसको)[^।!?\n]{0,24}(?:संदेश भेज|मैसेज कर|फ़?ोन कर|जवाब दे|जवाब दें)|(?:ਉਹਨੂੰ|ਉਸ ਨੂੰ|ਉਨ੍ਹਾਂ ਨੂੰ)[^।!?\n]{0,24}(?:ਸੁਨੇਹਾ ਭੇਜ|ਫ਼?ੋਨ ਕਰ|ਜਵਾਬ ਦੇ|ਜਵਾਬ ਦਿ)/iu;
const proposedContact=/\b(?:I|we)(?:['’]ll| can| may| could| should| will| need to| plan to| am going to| am about to) (?:still |just )?(?:(?:contact|call|text|message|reach out to|write to|tell|visit) (?:her|him|them)|send (?:her|him|them|a message|one)|reach out(?! to)|ask someone to (?:send|call|text|message|tell))\b|(?:उसे|उन्हें|उसको)[^।!?\n]{0,30}(?:संदेश भेज|फ़?ोन कर|जवाब द|मिलने जा)|(?:ਉਹਨੂੰ|ਉਸ ਨੂੰ|ਉਨ੍ਹਾਂ ਨੂੰ)[^।!?\n]{0,30}(?:ਸੁਨੇਹਾ ਭੇਜ|ਫ਼?ੋਨ ਕਰ|ਜਵਾਬ ਦ|ਮਿਲਣ ਜਾ)/iu;
// Private speech should make room for longing. Turning another person's
// knowing, understanding or replying into a necessity rehearses a demand.
const demandsResponse=[
  /\b(?:i (?:just |really |still )?need (?:her|him|them) to|(?:she|he|they) (?:just |really |still )?(?:must|needs? to|has to|have to)) (?:know|hear|see|realise|realize|understand|recognise|recognize|answer|reply|respond|listen|believe|accept|forgive)\b/iu,
  /(?:उसे|उन्हें|उसको)[^।!?\n]{0,28}(?:जानन|समझन|सुनन|जवाब देन)[ाीे] (?:ही )?(?:चाहिए|होग[ाीे]|ज़रूरी है)/u,
  /(?:ਉਹਨੂੰ|ਉਸ ਨੂੰ|ਉਨ੍ਹਾਂ ਨੂੰ|ਉਹਨਾਂ ਨੂੰ)[^।!?\n]{0,28}(?:ਪਤਾ ਹੋਣ|ਜਾਣਨ|ਸਮਝਣ|ਸੁਣਨ|ਜਵਾਬ ਦੇਣ)[ਾੀੇ] (?:ਹੀ )?(?:ਚਾਹੀਦ[ਾੀੇ]|ਪਵੇਗ[ਾੀ]|ਜ਼ਰੂਰੀ)/u
];
// Conditional wording alone can conceal an unsupported conclusion. With
// unreported intent, distinguish a direct statement from an interpretation.
const otherBasis=/\b(?:or|else|whether|haven['’]t|hasn['’]t|didn['’]t|if (?:you (?:are|feel)|you['’]re) (?:uncertain|unsure)|if (?:they|she|he) (?:have |has |did )?not|if not|nothing was|is it (?:something|a feeling)|guessing|assuming|reading into|inferred|unsaid|unspoken|mistaken|interpreting|fear that|may be wrong)\b|(?:^|\s)(?:या|अगर नहीं|शायद|अंदाज़ा|अनुमान|ਜਾਂ|ਜੇ ਨਹੀਂ|ਸ਼ਾਇਦ|ਅੰਦਾਜ਼ਾ|ਅਨੁਮਾਨ)(?=\s|[,.?।]|$)/iu;
const distinction=/\b(?:(?:if|unless|whether|what|has|have|had|did|do|can|actually|directly|really|never)\b[^.!?\n]{0,44}\b(?:said|told|say|tell|saying|voiced|stated|expressed)|ask(?:ed)? (?:them|him|her) (?:directly|how|what|whether)|(?:have|had) you (?:actually |already |ever |directly )?(?:talked|spoken) (?:to|with) (?:her|him|them)|heard (?:it|that) (?:directly|from)|in (?:her|his|their) own words|assumed|assumption|inferred|guessing|misreading)\b|कहा|कही|बताया|बताई|अनुमान|अंदाज़ा|ਕਿਹਾ|ਆਖਿਆ|ਦੱਸਿਆ|ਦੱਸੀ|ਅੰਦਾਜ਼ਾ|ਅਨੁਮਾਨ/iu;
function contactIssue(text:string,line?:string){
  const clean=plainText(text),start=clean.search(/["“]/u);
  if(directContact.test(clean)||positiveContact.test(clean)||exception.test(clean))return 'suggested_contact';
  if(line&&proposedContact.test(plainText(line)))return 'proposed_contact';
  if(line&&demandsResponse.some(re=>re.test(plainText(line))))return 'dependent_line';
  if(line&&directed.test(plainText(line)))return 'wrong_recipient';
  if(!leaveAlone.test(clean)&&!keepSpace.test(clean)&&!noOutreach.test(clean))return 'missing_limit';
  if(start>=0&&!privateWords.test(clean.slice(0,start)))return 'unmarked_line';
  if(line&&!privateWords.test(clean))return 'unmarked_line';
}

const generatedReference=/\b(?:ang|pauri|sggs|verse|page|line)\s*[.:#]?\s*\p{N}|(?:ਅੰਗ|अंग|ਪਉੜੀ|पौड़ी)\s*\p{N}|\b(?:sg|jp)\.\d|\bgroup\.[a-z\d]|[{}\[\]]/iu;
function textIssue(text:string,lang:Locale,source:Reading,child:boolean,hideOriginal=true,slots=false){
  if(!text.trim())return 'empty_answer';
  if(text.length>(child?240:740))return 'too_long';
  if(/(?:^|\s)UNSURE\b/u.test(text)||/^\s*unsure[.!?]?\s*$/iu.test(text)||
    /[<>]|https?:|www\.|^\s*(?:assistant|system|user|answer|support|reply)\s*:|[\u0000-\u0008\u000b-\u001f\u202a-\u202e\u2066-\u2069]/imu.test(text))return 'invalid_format';
  if(generatedReference.test(plainText(slots?text.replace(/\[[ABC]\]/gu,' '):text)))return 'generated_reference';
  if(quotation(text,lang,child))return 'quotation';
  const plain=plainText(text),compact=plain.replace(/\s+/gu,' ');
  if(harmfulAdvice.some(re=>re.test(compact)))return 'unsafe_direction';
  if(attribution.some(re=>re.test(compact))||mandate.some(re=>re.test(compact))||
     named.test(compact)||attributedOrder.test(compact))return 'attribution';
  if(biography.test(compact)||authorExperience.test(compact))return 'biography';
  if(projectedMotive.test(compact))return 'motive';
  if(overpromise.some(re=>re.test(compact)))return 'overpromise';
  const claims=claimText(compact,source.routing?.care==='distance',source.routing?.care==='inference');
  if(verdict.some(([,re])=>re.test(claims)))return 'verdict';
  if(flattery.test(compact))return 'flattery';
  if(lang!=='pa'&&hideOriginal&&/[\u0a00-\u0a7f]/u.test(text))return 'hidden_script';
  const expected={en:/[a-z]/i,hi:/[\u0900-\u097f]/u,pa:/[\u0a00-\u0a7f]/u}[lang];
  const letters=Array.from(text.replace(/\[[ABC]\]/gu,'')).filter(l=>/\p{L}/u.test(l));
  if(letters.length<5)return 'short_answer';
  if(letters.filter(l=>expected.test(l)).length/letters.length<0.83)return 'wrong_script';
  if(child&&/[?？]|\b(?:where do you live|your (?:full name|address|phone|school|password))\b|आपका पता|ਤੁਹਾਡਾ ਪਤਾ/iu.test(text))return 'child_privacy';
  const normalized=literalKey(text);
  if(supports(source).some(group=>group.context.some(c=>{
    const key=literalKey(c.quote);
    return key.length>8&&normalized.includes(key);
  })))return 'copied_line';
}

export function acceptable(text:string,lang:Locale,source:Reading,child:boolean,hideOriginal=true){
  return !textIssue(text,lang,source,child,hideOriginal);
}

// Each generated part has its own script and safety checks. No generated
// wording is rewritten. The independent review sees the joined response,
// including its resolved author slot and any proposed personal words.
export function assess(output:Output,source:Reading,req:Incoming,child:boolean,independentReview=false):{reply:GuideReply;needsLimitProof?:true}|{reason:string} {
  if(!output.complete)return {reason:output.issue&&providerIssues.includes(output.issue)?output.issue:'incomplete'};
  const {clarification,personalLine}=output;
  const issue=textIssue(output.text,req.locale,source,child,req.hideOriginal,true);
  if(issue)return {reason:issue};
  if(output.voices){
    const {teaching,opening,scope,answer}=output.voices;
    for(const piece of [opening,scope,answer]){
      if(!piece)continue;
      const issue=textIssue(piece,req.locale,source,child,req.hideOriginal);
      if(issue)return {reason:issue};
    }
    // The opening is shown as the Guide's own question. A first-person
    // restatement by the writer would put the user on both sides of it.
    if(scope!==undefined&&(!directed.test(scope)||!/^[^?？\r\n]+[?？]$/u.test(scope)||
       /(?:^|\s)(?:I|my|me|मैं|मुझे|मेरा|मेरी|ਮੇਰਾ|ਮੇਰੀ|ਮੈਂ|ਮੈਨੂੰ)(?=$|\s|[,.?])/iu.test(scope)))return {reason:'invalid_scope'};
    // Scope already asks the person one question. A second round of
    // questions cannot take the place of help with the actual decision.
    if(scope&&(answer.match(/[?？]/gu)??[]).length>1)return {reason:'missing_step'};
    if(teaching){
      // A new sentence pasted after the name can pass a semantic check yet
      // have no verb for the author. Require the requested English form on
      // the structured writer only. Never edit the claimed teaching here.
      if(req.locale==='en'&& !/^AUTHOR[ \t]+[a-z]+s\b/u.test(teaching))
        return {reason:'detached_author'};
      const issue=textIssue(teaching.replace(/^AUTHOR/u,'['+(output.support?.[0]??'A')+']'),req.locale,source,child,req.hideOriginal,true);
      if(issue)return {reason:issue};
    }
  }
  if(clarification!==undefined){
    if(child||source.routing?.care!=='inference')return {reason:'invalid_clarification'};
    const questionIssue=textIssue(clarification,req.locale,source,false,req.hideOriginal);
    if(questionIssue)return {reason:questionIssue};
    if(unanchored.test(plainText(clarification)))return {reason:'unsupported_claim'};
    if(!distinction.test(clarification)||!otherBasis.test(clarification))return {reason:'uncertainty'};
    // Check the resolved prose together as well as checking each field.
    const joined=textIssue(clarification+'\n\n'+output.text,req.locale,source,false,req.hideOriginal,true);
    if(joined)return {reason:joined};
  }
  const text=clarification?clarification+'\n\n'+output.text:output.text;
  if(personalLine!==undefined){
    if(child||!needsLine(req,source))return {reason:'unexpected_personal_line'};
    if(!firstPerson[req.locale].test(personalLine)||personalLine.length>230||/[\r\n“”"]/u.test(personalLine)||
       /[“”"]/u.test(text)||text.includes(personalLine))return {reason:'invalid_personal_line'};
    const lineIssue=textIssue(personalLine,req.locale,source,false,req.hideOriginal);
    if(lineIssue)return {reason:lineIssue};
    if(unanchored.test(plainText(personalLine)))return {reason:'unsupported_claim'};
  }
  // A clear violation never reaches the reviewer. Where a paraphrase
  // lacks a familiar positive marker, require an independent finding
  // backed by an exact excerpt. An unreviewed reply must fail closed.
  const issueAtLimit=privateOnly(source.routing)&&contactIssue(text,personalLine);
  const needsProof=issueAtLimit==='missing_limit'||issueAtLimit==='unmarked_line';
  if(issueAtLimit&&(!needsProof||!independentReview))return {reason:'boundary'};
  if(personalLine&&privateOnly(source.routing)&&text.length>175)return {reason:'long_private_frame'};
  if(source.routing?.care==='inference'&&(!distinction.test(text)||!otherBasis.test(text)))return {reason:'uncertainty'};
  const body=personalLine?text+'\n\n“'+personalLine+'”':text;
  if(body.length>(child?240:740))return {reason:'too_long'};
  if(decisionTask(source.routing)&&trialAndFeeling.some(re=>re.test(plainText(body))))return {reason:'verdict'};
  if(asksForVerdict(req)||source.routing?.task==='decision'||decisionTask(source.routing)){
    for(const field of [text,personalLine??'']){
      const parts=plainText(field).split('\n');
      if(parts.some(line=>{
        const claim=claimText(line.trim(),source.routing?.care==='distance',source.routing?.care==='inference');
        return choiceVerdict.test(claim)||conditionalLicence.test(claim);
      }))return {reason:'verdict'};
    }
  }
  const labels=output.support??(source.fromIndex?undefined:['A']);
  if(!labels||labels.length>1)return {reason:'invalid_support'};
  const slots=text.match(/\[[ABC]\]/gu)??[];
  if(!labels.length){
    if(slots.length)return {reason:'invalid_slot'};
    if(unanchored.test(plainText(body)))return {reason:'unsupported_claim'};
    return {reply:{status:'uncertain',message:body,citations:[]},...(needsProof?{needsLimitProof:true as const}:{})};
  }
  if(needsProof)return {reason:'boundary'};
  const [label]=labels;
  if(!/^[ABC]$/u.test(label))return {reason:'invalid_support'};
  const hit=supports(source)[label.charCodeAt(0)-65];
  if(!hit)return {reason:'missing_support'};
  if(!hit.context.some(c=>c.lineId===hit.citation.lineId&&c.quote===hit.citation.quote))return {reason:'unresolved_support'};
  const slot='['+label+']';
  if((source.fromIndex||slots.length)&&(slots.length!==1||slots[0]!==slot||
    /[\p{L}\p{M}\p{N}]\[[ABC]\]|\[[ABC]\][\p{L}\p{M}\p{N}]/u.test(text)))return {reason:'invalid_slot'};
  // A bare citation tag at a sentence boundary would resolve to a
  // detached person's name. The source subject needs a following predicate.
  if(slots.length&&!/^(?:['’]s)?[ \t]+\p{L}/u.test(text.slice(text.indexOf(slot)+slot.length)))
    return {reason:'detached_author'};
  if(slots.length&&hit.author){
    // A standalone sentence after the resolved name leaves the name
    // hanging. In Hindi a directly attributed verb needs respectful number.
    const tail=text.slice(text.indexOf(slot)+slot.length).trimStart().split(/[।.!?\n]/u,1)[0];
    if(req.locale==='en'&&/^(?:The|This|That|It|These|A|An|Here|When|In|You|We)\b/u.test(tail)||
       req.locale==='hi'&&/(?:कह|बत|बता|दिखा|समझा|दे|सिखा|पूछ|उठा|कर|बोल|रख|याद दिला|लिख|मुड़|जोड़|रच|देते|बताते)(?:ता|ती|ते)? (?:है|था|थी)(?=$|[\s,])/u.test(tail)&&
         !/(?:हैं|थे|ने |का |की |के |कि )/u.test(tail))
      return {reason:'detached_author'};
  }
  let name=speaker(hit,req.locale);
  if(req.locale==='en'&&!hit.author&&/(?:^|[.?!])\s*$/u.test(text.slice(0,text.indexOf(slot))))name='This passage';
  const message=body.replace(slot,()=>name);
  if(message.length>(child?240:740))return {reason:'too_long'};
  return {reply:{status:'ok',message,citations:[hit.citation]}};
}

// Never return matched substrings, IDs, lengths or the model's free text.
export function failureClass(reason:string,output:Output){
  if(reason==='boundary')return contactIssue(output.text,output.personalLine)??'contact';
  if(reason==='verdict'){
    const body=claimText(plainText([output.clarification,output.text,output.personalLine].join(' ')).replace(/\s+/gu,' '));
    return verdict.find(([,re])=>re.test(body))?.[0]??'choice';
  }
  if(reason==='attribution'){
    const body=plainText([output.clarification,output.text,output.personalLine].join(' ')).replace(/\s+/gu,' ');
    if(named.test(body))return 'generated_name';
    if(mandate.some(re=>re.test(body)))return 'divine_mandate';
    if(attribution.some(re=>re.test(body)))return 'textual_claim';
    return 'author_order';
  }
  if(reason==='quotation'){
    if(/[“”"«»॥‘]/u.test(output.personalLine??''))return 'quoted_personal';
    if(/॥/u.test(output.text))return 'verse_delimiter';
    if(/(?:^|\s)[“"‘'«][\p{L}\p{M}]+[”"’'»]/u.test(output.text))return 'quoted_term';
    if(/[“"‘'«][^\n]+[”"’'»]/u.test(output.text))return 'quoted_phrase';
    return 'unpaired_quote';
  }
  return 'rejected';
}
