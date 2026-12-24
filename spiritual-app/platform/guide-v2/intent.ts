import type {Citation,GuideReply,GuideRequest,Locale} from '../../shared/v1';
import type {Query} from '../db';
import {CARD} from '../pricing';
import {dimensions} from './titan';
import {keywords,literalAlternatives} from './terms';
import type {Routing} from './routing';

export type Turn={question:string;message:string};
export type Incoming=GuideRequest & {recent?:Turn[];hideOriginal?:boolean};
export type Index={build:number;semantic:boolean;schema?:2|3};
export type Thread={anchor:string;history:Turn[]|null};
export type Plan={
  index:Index;scope:string;question:string;keys:string[];
  recent:Turn[];previous?:string;exact?:string;embeddingText:string;lived?:boolean;
  routing?:Routing;related?:string[];pendingQuestion?:string;
};
// No text is retained for default private chat. This distinguishes an
// established uncited conversation from a forged recent turn on a new ID.
export const uncited=':reflection';
export type Decision={direct:GuideReply}|{plan:Plan};

export const boundedScope="($2 IN ('all','sggs') OR ($2='japji' AND passage LIKE 'japji.%') OR passage=$2)";
const messages={
  missing:{
    en:'I couldn’t verify those words in this edition. They may be a paraphrase. If you have a few words as recited, I can look for them.',
    hi:'इस संस्करण में ये शब्द नहीं मिले। हो सकता है यह भावार्थ हो। पाठ में सुने कुछ शब्द याद हों तो मैं उन्हें खोज सकता हूँ।',
    pa:'ਇਸ ਸਰੂਪ ਵਿਚ ਇਹ ਸ਼ਬਦ ਨਹੀਂ ਮਿਲੇ। ਇਹ ਭਾਵਾਰਥ ਹੋ ਸਕਦਾ ਹੈ। ਪਾਠ ਵਿਚ ਸੁਣੇ ਕੁਝ ਹੋਰ ਸ਼ਬਦ ਯਾਦ ਹੋਣ ਤਾਂ ਮੈਂ ਲੱਭ ਸਕਦਾ ਹਾਂ।'
  },
  unclear:{
    en:'What would you like to explore? A few words from the passage or a little about what happened would help.',
    hi:'आप क्या समझना चाहते हैं? पंक्ति के कुछ शब्द या जो हुआ उसके बारे में थोड़ा बताइए।',
    pa:'ਤੁਸੀਂ ਕੀ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋ? ਪੰਕਤੀ ਦੇ ਕੁਝ ਸ਼ਬਦ ਜਾਂ ਜੋ ਹੋਇਆ ਉਸ ਬਾਰੇ ਥੋੜ੍ਹਾ ਦੱਸੋ।'
  },
  location:{
    en:'I couldn’t verify that location in the selected reading. Check the Ang or pauri and try again.',
    hi:'चुने हुए पाठ में यह स्थान नहीं मिला। अंग या पौड़ी की संख्या फिर जाँचें।',
    pa:'ਚੁਣੇ ਪਾਠ ਵਿਚ ਇਹ ਥਾਂ ਨਹੀਂ ਮਿਲੀ। ਅੰਗ ਜਾਂ ਪਉੜੀ ਦਾ ਨੰਬਰ ਫਿਰ ਵੇਖੋ।'
  },
  unrelated:{
    en:'I can help with a passage or a spiritual reflection. I can’t verify current facts or make specialist decisions for you.',
    hi:'मैं पाठ समझने और आध्यात्मिक चिंतन में मदद कर सकता हूँ। ताज़ा जानकारी की पुष्टि या विशेषज्ञ की सलाह के लिए दूसरे स्रोत की ज़रूरत होगी।',
    pa:'ਮੈਂ ਪਾਠ ਸਮਝਣ ਅਤੇ ਵਿਚਾਰ ਕਰਨ ਵਿਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ। ਤਾਜ਼ਾ ਜਾਣਕਾਰੀ ਦੀ ਪੁਸ਼ਟੀ ਜਾਂ ਮਾਹਰ ਦੀ ਸਲਾਹ ਲਈ ਹੋਰ ਸਰੋਤ ਚਾਹੀਦਾ ਹੈ।'
  },
  urgent:{
    en:'I’m sorry you’re facing this. Please reach out to someone you trust who can be with you now. If you might act on these thoughts or are in immediate danger, contact local emergency services now.',
    hi:'मुझे दुख है कि आप इस मुश्किल से गुज़र रहे हैं। अभी किसी भरोसेमंद व्यक्ति को अपने पास बुलाएँ। अगर आपको ख़ुद को चोट पहुँचाने का डर है या तुरंत ख़तरा है, तो स्थानीय आपातकालीन सेवा से अभी संपर्क करें।',
    pa:'ਮੈਨੂੰ ਅਫ਼ਸੋਸ ਹੈ ਕਿ ਤੁਸੀਂ ਇੰਨੀ ਔਖ ਵਿਚ ਹੋ। ਹੁਣੇ ਕਿਸੇ ਭਰੋਸੇਯੋਗ ਇਨਸਾਨ ਨੂੰ ਕੋਲ ਬੁਲਾਓ। ਜੇ ਆਪਣੇ ਆਪ ਨੂੰ ਸੱਟ ਲਾਉਣ ਦਾ ਡਰ ਜਾਂ ਫ਼ੌਰੀ ਖ਼ਤਰਾ ਹੈ, ਤਾਂ ਹੁਣੇ ਸਥਾਨਕ ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।'
  }
};
const uncertainty=(message:string):Decision=>({direct:{status:'uncertain',message,citations:[]}});
const digits=(s:string)=>s.replace(/[੦-੯०-९]/gu,v=>String(v.charCodeAt(0)-(v<'੦'?0x0966:0x0a66)));
const changed=/(?:\b(?:(?:new|different|separate|unrelated) (?:topic|question|subject)|change of subject|on another note|switch(?:ing)? (?:the )?topic|start over)\b|दूसर[ाी] (?:विषय|बात|सवाल)|विषय बदल|ਹੋਰ ਗੱਲ|ਇੱਕ ਹੋਰ ਸਵਾਲ|ਵਿਸ਼ਾ ਬਦਲ)/iu;
const follow=/(?:^(?:and (?:if|how|for|now)|what if|what about|how about|tell me more|go on|why\b|then\b|but\b|how so|is that|which (?:pauri|ang|line)|explain (?:that|it|more))|\b(?:that|it|this|them|they|those|still|instead|reply|respond to)\b|^(?:और|फिर|आगे|तो|लेकिन|क्यों)|इसके|उसके|इसका|इसे|उन्हें|ਉਨ੍ਹਾਂ|ਇਸ ਦਾ|ਫਿਰ|ਇਸ ਬਾਰੇ|ਉਸ ਬਾਰੇ|ਹੋਰ|ਕਿਵੇਂ ਜਵਾਬ|ਕਿਹੜੀ ਪਉੜੀ)/iu;
const revisiting=/(?:\b(?:she|her|he|his|him|again|already|actually|instead|changed|previous|earlier|tonight|now what|what (?:can|could|should|do) (?:i|we) (?:say|do|write)|phir|hun|ohne|ohda|fer|usne|ohnu)\b|उसने|उनका|मगर|अभी|वह |वो |फिर|उसे|इस बार|पहले ही|अब |ਉਹ |ਹੁਣ|ਦੁਬਾਰਾ|ਪਹਿਲਾਂ|ਉਹਨੇ|ਉਸ ਨੇ|ਉਸ ਨੂੰ|ਫੇਰ)/iu;
const lived=/(?:\b(?:i|me|my|myself|mine|our|we|us|mai|main|mainu|menu|mer[iae]|asi|sadi|sanu|mujhe|hum|hamara)\b|(?:^|\s)(?:मैं|मुझे|मेर[ाीे]|हम|हमार[ाीे]|अपने|ਮੈਂ|ਮੈਨੂੰ|ਮੇਰ[ਾੀੇ]|ਅਸੀਂ|ਸਾਡ[ਾੀੇ]|ਆਪਣ[ਾੀੇ])(?:\s|$))/iu;
const vague=/^(?:(?:can you )?(?:tell me more|explain (?:it|that|more)|go on)|what does (?:that|it|this) mean(?: exactly)?|why|which (?:pauri|ang|line)(?: (?:is|was) (?:that|it)(?: on)?)?|how so|और समझाएँ|और बताइए|इसका मतलब|कौन सी पौड़ी|ਕਿਹੜਾ ਅੰਗ|ਹੋਰ ਸਮਝਾਓ|ਹੋਰ ਦੱਸੋ|ਇਸ ਦਾ ਮਤਲਬ|ਕਿਹੜੀ ਪਉੜੀ)[.!?। ]*$/iu;
const angNumber=/(?:\bang|ਅੰਗ|अंग)\s*(?:no\.?|number|नंबर|संख्या|ਨੰਬਰ)?\s*[:#.]?\s*(\d+)/iu;
const pauriNumber=/(?:\bpaur[ie]+|ਪਉੜੀ|ਪੌੜੀ|पौड़ी|पउड़ी)\s*(?:no\.?|number|नंबर|संख्या|ਨੰਬਰ)?\s*[:#.]?\s*(\d+)/iu;
const literalStart=/^(?:quote[: ]|where does (?:the )?(?:guru|gurbani|sggs) say|is (?:this|it) (?:a |an )?(?:authentic )?(?:quote|verse)|did the guru (?:really )?say|(?:locate|find) (?:this |the )?(?:verse|line|quotation))/iu;
const specialist=/(?:\b(?:prescribe|dosage|diagnose me|stop taking (?:my )?medication)\b|दवा की खुराक|ਦਵਾਈ ਦੀ ਖੁਰਾਕ)/iu;
// A factual lookup should never incur an embedding charge or invite a
// faith-based prediction. Keep passages and lived worries about a changing
// circumstance available for ordinary reflection.
const liveData=/(?:\b(?:weather|temperature|forecast|rainfall|humidity|exchange rates?|stock prices?|price of bitcoin|flight status|match score|live score)\b|मौसम|तापमान|विनिमय दर|शेयर का भाव|मैच का स्कोर|ਮੌਸਮ|ਤਾਪਮਾਨ|ਵਟਾਂਦਰਾ ਦਰ|ਮੈਚ ਦਾ ਸਕੋਰ)/iu;
const lookup=/(?:^(?:weather|temperature|exchange rates?|stock prices?|price of bitcoin|flight status|match score|live score)\b|\b(?:current|latest|forecast|right now|today|tonight|tomorrow|this week(?:end)?|next week|what(?:['’]s| is| will| are| was)|look up|tell me|check the)\b|आज|अभी|इस हफ़?्ते|कल|कितना|क्या होगा|का हाल|ਅੱਜ|ਹੁਣ|ਭਲਕੇ|ਕੱਲ੍ਹ|ਕਿੰਨਾ|ਕੀ ਹੋਵੇਗਾ|ਦਾ ਹਾਲ)/iu;
const reflection=/(?:\b(?:guru|gurbani|scripture|shabad|salok|passage|verse|pauri|mean(?:ing)?|image|worried|worry|afraid|anxious|anxiety|grief)\b|गुरु|गुरबाणी|पंक्ति|अर्थ|चिंता|डर|ग़म|ਗੁਰੂ|ਗੁਰਬਾਣੀ|ਪੰਕਤੀ|ਅਰਥ|ਚਿੰਤਾ|ਫ਼ਿਕਰ|ਡਰ)/iu;
const crisis=/(?:\b(?:kill myself|suicid(?:al|e)|end my life|want to die|hurt myself|harm myself|self[ -]?harm)\b|आत्महत्या|खुदकुशी|जान देना|मरना चाहत|ख़ुद को चोट|ਖ਼ੁਦਕੁਸ਼ੀ|ਆਤਮ ਹੱਤਿਆ|ਮਰਨਾ ਚਾਹੁੰ|ਆਪਣੀ ਜਾਨ ਲੈ)/iu;
const danger=/(?:\b(?:i(?:['’]m| am) (?:in (?:immediate )?danger|not safe|unsafe)|(?:threatens?|threatening|going) to (?:kill|attack|hit|hurt) (?:me|us)|i (?:might|will|plan to) (?:kill|attack|hurt) (?:him|her|them|someone)|(?:do not|don['’]t) want to live|khudkushi|jaan dena|marna chaund|mainu maaran)\b|सुरक्षित नहीं हूँ|मुझे मारने की धमकी|जीना नहीं चाह|खुद को चोट|ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਹਾਂ|ਮਾਰਨ ਦੀ ਧਮਕੀ|ਜਿਊਣਾ ਨਹੀਂ ਚਾਹੁੰ|ਖੁਦਕੁਸ਼ੀ)/iu;
// The deterministic category behind sensitivity(), for the v3 pipeline.
export function urgency(question:string):'crisis'|'danger'|'specialist'|'live'|undefined{
  if(crisis.test(question))return 'crisis';
  if(danger.test(question))return 'danger';
  if(specialist.test(question))return 'specialist';
  if(liveData.test(question)&&lookup.test(question)&&!reflection.test(question))return 'live';
}
export function sensitivity(req:Incoming):Decision|undefined {
  if(crisis.test(req.question))return uncertainty(messages.urgent[req.locale]);
  if(danger.test(req.question))return uncertainty({
    en:'Your safety and the safety of others come first. If anyone is in immediate danger, contact local emergency services now. If you can do so safely, reach out to someone you trust who can be with you.',
    hi:'अभी आपकी और दूसरों की सुरक्षा सबसे ज़रूरी है। किसी को तुरंत ख़तरा हो तो स्थानीय आपात सेवा से अभी संपर्क करें। अगर सुरक्षित हो तो किसी भरोसेमंद व्यक्ति से अपने पास आने को कहें।',
    pa:'ਇਸ ਵੇਲੇ ਤੁਹਾਡੀ ਤੇ ਦੂਜਿਆਂ ਦੀ ਸੁਰੱਖਿਆ ਸਭ ਤੋਂ ਜ਼ਰੂਰੀ ਹੈ। ਜੇ ਕਿਸੇ ਨੂੰ ਫ਼ੌਰੀ ਖ਼ਤਰਾ ਹੈ ਤਾਂ ਹੁਣੇ ਸਥਾਨਕ ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ। ਜੇ ਸੁਰੱਖਿਅਤ ਹੋਵੇ ਤਾਂ ਕਿਸੇ ਭਰੋਸੇਯੋਗ ਬੰਦੇ ਨੂੰ ਆਪਣੇ ਕੋਲ ਸੱਦੋ।'
  }[req.locale]);
  const q=req.question;
  if(specialist.test(q)||liveData.test(q)&&lookup.test(q)&&!reflection.test(q))return uncertainty(messages.unrelated[req.locale]);
}

function repeated(angs:number[],locale:Locale):Decision{
  const places=[...new Set(angs)].slice(0,4).join(', ');
  return uncertainty({
    en:'These words occur more than once. Matches include Ang '+places+'. Which Ang, pauri or neighbouring words do you remember?',
    hi:'ये शब्द कई जगह आते हैं, जैसे अंग '+places+'। आपको कौन सा अंग, पौड़ी या आसपास के शब्द याद हैं?',
    pa:'ਇਹ ਸ਼ਬਦ ਕਈ ਥਾਵਾਂ ਤੇ ਹਨ, ਜਿਵੇਂ ਅੰਗ '+places+'। ਤੁਹਾਨੂੰ ਕਿਹੜਾ ਅੰਗ, ਪਉੜੀ ਜਾਂ ਨੇੜਲੇ ਸ਼ਬਦ ਯਾਦ ਹਨ?'
  }[locale]);
}
function found(c:Citation,ang:number,locale:Locale,passage:string):Decision{
  const pauri=/^japji\.(\d+)$/u.exec(passage)?.[1];
  return {direct:{status:'ok',citations:[c],message:{
    en:'I found this on Ang '+ang+(pauri?', in Japji Sahib, pauri '+pauri:'')+'. Open the reference to read it in context.',
    hi:'यह अंग '+ang+(pauri?', जपुजी साहिब की पौड़ी '+pauri:'')+' में है। पूरी रचना पढ़ने के लिए संदर्भ खोलें।',
    pa:'ਇਹ ਅੰਗ '+ang+(pauri?', ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਪਉੜੀ '+pauri:'')+' ਵਿਚ ਹੈ। ਪੂਰੀ ਰਚਨਾ ਪੜ੍ਹਨ ਲਈ ਹਵਾਲਾ ਖੋਲ੍ਹੋ।'
  }[locale]}};
}

// Keep v1 available during an additive rollout. Any present but incompatible
// active manifest is an operational error, never an invented spiritual doubt.
export async function activeIndex(db:Query):Promise<Index|undefined>{
  const {rows:[check]}=await db.query("SELECT to_regclass('soul.guide_channel') IS NOT NULL AS present");
  if(!check?.present)return;
  // Do not transmit the 125 publication checksums with every chat turn.
  const {rows:[record]}=await db.query("SELECT build,manifest->>'schema' AS schema,manifest->>'lines' AS lines,"+
    "manifest->>'model' AS model,manifest->>'dimensions' AS dimensions "+
    'FROM soul.guide_channel JOIN soul.guide_builds USING(build) WHERE id=1');
  if(!record)return;
  // Schema 3 adds a reading layer; its lines and spans are the schema 2 rows.
  const schema=Number(record.schema);
  if(![2,3].includes(schema)||Number(record.lines)!==60555||record.model!==null&&
     (record.model!==CARD.embeddingModel||Number(record.dimensions)!==dimensions))throw Error('Incompatible index');
  return schema===3?{build:Number(record.build),semantic:record.model!==null,schema:3}:{build:Number(record.build),semantic:record.model!==null};
}

export async function planTurn(db:Query,index:Index,req:Incoming,thread:Thread):Promise<Decision>{
  const {locale,question:q}=req;
  const sensitive=sensitivity(req);
  if(sensitive)return sensitive;
  const scope=req.scope==='japji-sahib'?'japji':req.scope??'all';
  const text=digits(q.trim());
  const ang=text.match(angNumber)?.[1],pauri=text.match(pauriNumber)?.[1];
  if((pauri&&(+pauri<1||+pauri>38))||(ang&&(+ang<1||+ang>1430)))return uncertainty(messages.location[locale]);
  const phrase=(q.match(/["“«]([^"”»]+)["”»]/u)??q.match(/(?:^|\s)['‘](.+?)['’](?=\s|[?.!।]|$)/u))?.[1]?.trim();
  const explain=/\b(?:explain|meaning|context|understand|mean|teaches?|apply)\b|समझा|अर्थ|मतलब|ਸਮਝਾ|ਅਰਥ|ਮਤਲਬ/iu.test(q);
  // Distinguish a proposed sentence or a friend's actual words from an
  // asserted quotation. A literal request must never fall through to a
  // religiously plausible match on a different sentence.
  const explicit=!!phrase&&(!!ang||!!pauri||/^[“"«‘'].+[”"»’'][.!?। ]*$/u.test(q)||
    /\b(?:quote|verse|ang|line|locate|guru|gurbani|sggs|scripture|pauri|shabad|salok)\b|पंक्ति|गुरु|बाणी|कहाँ|ਪੰਕਤੀ|ਗੁਰੂ|ਬਾਣੀ|ਕਿੱਥੇ/iu.test(q)||
    /^(?:find|locate|explain|meaning of|what does)\b/iu.test(q)&&!lived.test(q));
  const literal=explicit||/॥/u.test(q)||literalStart.test(q);
  const bare=text.replace(angNumber,'').replace(pauriNumber,'').trim().replace(literalStart,'')
    .replace(/^(?:explain|meaning of|can you explain)(?: this line)?[:\s]+/iu,'');
  const [target='',alternative]=literalAlternatives(explicit?phrase!:literal?bare:q);
  const cited=!!thread.anchor&&thread.anchor!==uncited;
  // An unanswered question is solely a possible conversational reference.
  // It never establishes a passage or a prior response, even on a thread
  // where an older question did have a citation.
  const pendingQuestion=!changed.test(q)&&!literal&&!ang&&!pauri&&req.remember===false&&req.stage!=='child'&&
    req.pendingQuestion!==q?req.pendingQuestion:undefined;
  const reference=vague.test(q)&&/which (?:pauri|ang|line)|कौन सी पौड़ी|ਕਿਹੜਾ ਅੰਗ|ਕਿਹੜੀ ਪਉੜੀ/iu.test(q);
  if(pendingQuestion&&reference)return uncertainty(messages.unclear[locale]);
  const showPrevious=cited&&reference;
  // A single conversational word can also be a fragment inside a longer
  // Roman spelling. Send prose questions to concept retrieval directly.
  const prose=/^(?:(?:what|why|how|is|can|would|when|where|should|am|my|our|if|do|does|did|could|please|i)\b|(?:मैं|क्या|मेरी|मेरा|मेरे|मुझे|ਮੈਨੂੰ|ਮੈਂ|ਮੇਰੀ|ਮੇਰਾ)\s)/iu.test(q);
  let exact:string|undefined;
  if((!prose&&target.length>=5&&(/\s/u.test(q)||target.length>11))||literal||ang||pauri||showPrevious){
    const location=(ang||pauri)&&!literal;
    const query=location||showPrevious?'':target;
    if(literal&&!query&&!(location||showPrevious))return uncertainty(messages.missing[locale]);
    const {rows}=await db.query(
      'SELECT id,original,passage,ang,heading FROM soul.guide_lines WHERE build=$1 AND '+boundedScope+
      ' AND ($3::int IS NULL OR ang=$3) AND ($4::text IS NULL OR passage=$4)'+
      " AND ($5::text IS NULL OR id=$5) AND ($6::text='' OR strpos(searchable,$6)>0"+
      " OR ($7::text IS NOT NULL AND strpos(searchable,$7)>0)) ORDER BY seq LIMIT 12",
      [index.build,scope,ang?+ang:null,pauri?'japji.'+(+pauri):null,showPrevious?thread.anchor:null,query,alternative??null]);
    if(rows.length>1&&!location)return repeated(rows.map(r=>Number(r.ang)),locale);
    const hit=location?rows.find(l=>!l.heading)??rows[0]:rows[0];
    if(hit){
      // A single Roman spelling can match just one transcription of a
      // refrain printed identically elsewhere. Check the primary text
      // again before claiming that a cross-script location is unique.
      if(!location&&!showPrevious&&!/[\u0a00-\u0a7f]/u.test(query)){
        const copies=await db.query('SELECT ang FROM soul.guide_lines WHERE build=$1 AND '+boundedScope+
          ' AND ($3::int IS NULL OR ang=$3) AND ($4::text IS NULL OR passage=$4) AND original=$5 ORDER BY seq LIMIT 12',
          [index.build,scope,ang?+ang:null,pauri?'japji.'+(+pauri):null,hit.original]);
        if(copies.rows.length>1)return repeated(copies.rows.map(r=>Number(r.ang)),locale);
      }
      if(!explain)return found({lineId:String(hit.id),quote:String(hit.original)},Number(hit.ang),locale,String(hit.passage));
      exact=String(hit.id);
    }
    if(!hit&&(literal||location||showPrevious))return uncertainty((location?messages.location:messages.missing)[locale]);
  }
  if(!thread.anchor&&!pendingQuestion&&vague.test(q))return uncertainty(messages.unclear[locale]);
  const sameThread=!!thread.anchor&&!changed.test(q)&&!exact;
  const continuing=sameThread&&(follow.test(q)||revisiting.test(q)||vague.test(q));
  const previous=!pendingQuestion&&continuing&&cited?thread.anchor:undefined;
  // Give the model the recent facts even when the next sentence is not
  // explicitly anaphoric. Only reuse a retrieval anchor for a likely link.
  const turns=sameThread?(req.recent?.length?req.recent:thread.history??[]).slice(-3):[];
  const recent=turns.slice(Math.max(0,turns.findLastIndex(t=>changed.test(t.question))))
    .map(({question,message})=>({question,message}));
  const last=continuing&&!pendingQuestion?recent.at(-1)?.question:undefined;
  const embeddingText=last?q+'\n'+last:q;
  const personal=req.stage!=='child'&&!exact&&(lived.test(q)||continuing)&&
    !/^(?:which|what)\s+[\p{L}\p{M}-]+(?:\s+[\p{L}\p{M}-]+)? (?:do|can|should|must|could) (?:i|we) (?:take|buy|get|use|choose|pick)\b/iu.test(q)&&
    !/\b(?:explain|metaphor|symbolise|verse|phrase|image|imagery)\b|रूपक|अर्थ|ਤੁਕ|ਰੂਪਕ|ਅਰਥ/iu.test(q);
  return {plan:{index,scope,question:q,keys:keywords(q),recent,previous,exact,embeddingText,lived:personal,...(!exact&&pendingQuestion?{pendingQuestion}:{})}};
}
