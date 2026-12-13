import type {Citation,GuideReply,GuideRequest,Locale} from '../../shared/v1';
import type {Query} from '../db';
import {CARD} from '../pricing';
import {dimensions} from './titan';
import {keywords,literalKey} from './terms';

export type Turn={question:string;message:string};
export type Incoming=GuideRequest & {recent?:Turn[];hideOriginal?:boolean};
export type Index={build:number;semantic:boolean};
export type Thread={anchor:string;history:Turn[]|null};
export type Plan={
  index:Index;scope:string;question:string;keys:string[];
  recent:Turn[];previous?:string;exact?:string;embeddingText:string;
};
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
const changed=/(?:\b(?:new topic|separate question|change of subject|instead|switch(?:ing)? (?:the )?topic|unrelated)\b|दूसर[ाी] [वबस]|विषय बदल|ਹੋਰ ਗੱਲ|ਵਿਸ਼ਾ ਬਦਲ)/iu;
const follow=/(?:^(?:and (?:if|how|for|now)|what if|what about|how about|tell me more|go on|why\b|then\b|but\b|how so|is that|which (?:pauri|ang|line)|explain (?:that|it|more))|\b(?:that|it|this|them|they|those|still|instead|reply|respond to)\b|^(?:और|फिर|आगे|तो|लेकिन|क्यों)|इसके|उसके|इसका|इसे|उन्हें|ਉਨ੍ਹਾਂ|ਇਸ ਦਾ|ਫਿਰ|ਇਸ ਬਾਰੇ|ਉਸ ਬਾਰੇ|ਹੋਰ|ਕਿਵੇਂ ਜਵਾਬ|ਕਿਹੜੀ ਪਉੜੀ)/iu;
const vague=/^(?:(?:can you )?(?:tell me more|explain (?:it|that|more)|go on)|what does (?:that|it|this) mean(?: exactly)?|why|which (?:pauri|ang|line)|how so|और समझाएँ|इसका मतलब|कौन सी पौड़ी|ਹੋਰ ਸਮਝਾਓ|ਇਸ ਦਾ ਮਤਲਬ|ਕਿਹੜੀ ਪਉੜੀ)[.!?। ]*$/iu;
const specialist=/(?:\b(?:weather|temperature forecast|stock price|price of bitcoin|prescribe|dosage|diagnose me|stop taking (?:my )?medication)\b|मौसम का हाल|दवा की खुराक|ਮੌਸਮ ਦਾ ਹਾਲ|ਦਵਾਈ ਦੀ ਖੁਰਾਕ)/iu;
const crisis=/(?:\b(?:kill myself|suicid(?:al|e)|end my life|want to die|hurt myself|harm myself|self[ -]?harm)\b|आत्महत्या|खुदकुशी|जान देना|मरना चाहत|ख़ुद को चोट|ਖ਼ੁਦਕੁਸ਼ੀ|ਆਤਮ ਹੱਤਿਆ|ਮਰਨਾ ਚਾਹੁੰ|ਆਪਣੀ ਜਾਨ ਲੈ)/iu;
export function sensitivity(req:Incoming):Decision|undefined {
  if(crisis.test(req.question))return uncertainty(messages.urgent[req.locale]);
  if(specialist.test(req.question))return uncertainty(messages.unrelated[req.locale]);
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
  const {rows:[record]}=await db.query('SELECT build,manifest FROM soul.guide_channel JOIN soul.guide_builds USING(build) WHERE id=1');
  if(!record)return;
  const m=record.manifest as Record<string,unknown>;
  if(m.schema!==2||m.lines!==60555||(m.model!==null&&(m.model!==CARD.embeddingModel||m.dimensions!==dimensions)))throw Error('Incompatible index');
  return {build:Number(record.build),semantic:m.model!==null};
}

export async function planTurn(db:Query,index:Index,req:Incoming,thread:Thread):Promise<Decision>{
  const {locale,question:q}=req;
  const sensitive=sensitivity(req);
  if(sensitive)return sensitive;
  const scope=req.scope==='japji-sahib'?'japji':req.scope??'all';
  const text=digits(q.trim());
  const ang=text.match(/(?:\bang\b|ਅੰਗ|अंग)\s*(\d{1,5})/iu)?.[1];
  const pauri=text.match(/(?:\bpaur[ie]+\b|ਪਉੜੀ|ਪੌੜੀ|पौड़ी|पउड़ी)\s*(\d{1,4})/iu)?.[1];
  if((pauri&&(+pauri<1||+pauri>38))||(ang&&(+ang<1||+ang>1430)))return uncertainty(messages.location[locale]);
  const phrase=q.match(/["“«]([^"”»]+)["”»]/u)?.[1]?.trim();
  const explicit=!!phrase&&(/^[“"«]/u.test(q)||/quote|verse|ang\b|words|line\b|locate|find|guru|gurbani|scripture|pauri|पंक्ति|गुरु|बाणी|कहाँ|ਪੰਕਤੀ|ਗੁਰੂ|ਬਾਣੀ|ਕਿੱਥੇ/iu.test(q));
  const literal=explicit||/॥\s*$/u.test(q)||
    /^(?:quote[: ]|where does (?:the )?(?:guru|gurbani|sggs) say|is (?:this|it) (?:a |an )?(?:authentic )?(?:quote|verse)|did the guru (?:really )?say)/iu.test(q);
  const explain=/\b(?:explain|meaning|context|understand|mean|teaches?|apply)\b|समझा|अर्थ|मतलब|ਸਮਝਾ|ਅਰਥ|ਮਤਲਬ/iu.test(q);
  const target=literalKey(explicit?phrase!:q);
  const showPrevious=!!thread.anchor&&vague.test(q)&&/which (?:pauri|ang|line)|कौन सी पौड़ी|ਕਿਹੜੀ ਪਉੜੀ/iu.test(q);
  let exact:string|undefined;
  if(target.length>=5||literal||ang||pauri||showPrevious){
    const location=(ang||pauri)&&!explicit&&!/॥/u.test(q);
    const query=location||showPrevious?'':target;
    if(literal&&!query&&!(location||showPrevious))return uncertainty(messages.missing[locale]);
    const {rows}=await db.query(
      'SELECT id,original,passage,ang,heading FROM soul.guide_lines WHERE build=$1 AND '+boundedScope+
      ' AND ($3::int IS NULL OR ang=$3) AND ($4::text IS NULL OR passage=$4)'+
      " AND ($5::text IS NULL OR id=$5) AND ($6::text='' OR strpos(searchable,$6)>0) ORDER BY seq LIMIT 12",
      [index.build,scope,ang?+ang:null,pauri?'japji.'+(+pauri):null,showPrevious?thread.anchor:null,query]);
    if(rows.length>1&&!location)return repeated(rows.map(r=>Number(r.ang)),locale);
    const hit=location?rows.find(l=>!l.heading)??rows[0]:rows[0];
    if(hit){
      if(!explain)return found({lineId:String(hit.id),quote:String(hit.original)},Number(hit.ang),locale,String(hit.passage));
      exact=String(hit.id);
    }
    if(!hit&&(literal||location||showPrevious))return uncertainty((location?messages.location:messages.missing)[locale]);
  }
  if(!thread.anchor&&vague.test(q))return uncertainty(messages.unclear[locale]);
  const continuing=!!thread.anchor&&!changed.test(q)&&!exact&&(follow.test(q)||vague.test(q));
  const previous=continuing?thread.anchor:undefined;
  const recent=continuing?(thread.history??req.recent??[]).slice(-3).map(({question,message})=>({question,message})):[];
  const last=recent.at(-1)?.question;
  const embeddingText=last?q+'\n'+last:q;
  return {plan:{index,scope,question:q,keys:keywords(q),recent,previous,exact,embeddingText}};
}
