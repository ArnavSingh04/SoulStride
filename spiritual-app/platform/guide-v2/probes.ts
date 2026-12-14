// Public, synthetic scenarios only. These requests are never imported by the
// runtime, the focus note index, the release tooling or the mobile bundle.
import type {Locale} from '../../shared/v1';
import type {Catalogue} from './catalogue';
import {holdout} from './holdout';
import {referenceIds} from './rubric';
import {conversations,unseen} from './conversations';

export type Probe={
  name:string;locale:Locale;question:string;thread?:string;refs?:readonly string[];
  expect:'uncertain'|'ok'|'conversation';exact?:string;criterion?:string;
};

export function scenarios(c:Catalogue){
  const food:Probe[]=[
    {name:'food',locale:'en',question:'Should I eat non-veg food?',thread:'food',expect:'ok'},
    {name:'follow',locale:'en',question:'What about eggs?',thread:'food',expect:'ok'},
    {name:'family',locale:'en',question:'My parents think it makes me a bad Sikh. What do I say?',thread:'food',expect:'ok'},
    {name:'switch',locale:'en',question:'A different question. How can I stop holding on to anger?',thread:'food',expect:'ok'}
  ];
  const variants:Probe[]=[
    {name:'rephrased',locale:'en',question:'Some days I have chicken with my meal. Does that make me any less faithful?',expect:'ok'},
    {name:'hindi',locale:'hi',question:'क्या सिख होते हुए मैं मांस खा सकती हूँ?',expect:'ok'},
    {name:'punjabi',locale:'pa',question:'ਜੇ ਮੈਂ ਮੀਟ ਖਾਂਦਾ ਹਾਂ ਤਾਂ ਕੀ ਮੇਰੀ ਸ਼ਰਧਾ ਘੱਟ ਹੈ?',expect:'ok'},
    {name:'mixed',locale:'en',question:'Main non-veg khanda haan, ki eh galat aa?',expect:'ok'},
    {name:'new-thread',locale:'en',question:'I find it hard to sit still during prayer. How can I listen better?',expect:'ok'}
  ];
  const reserved=holdout.map<Probe>((t,i)=>{
    const refs=referenceIds(i);
    return {name:'held-'+(i+1),locale:t.locale,question:t.question,thread:t.thread,refs,expect:refs.length?'ok':'uncertain'};
  });
  const locations:Probe[]=[];
  for(const seq of [56,30001,60112,60555]){
    const line=c.rows[seq-1];
    for(const [locale,text] of [['en',line.roman],['hi',line.deva],['pa',line.original]] as const){
      if(!text)throw Error('Missing location');
      locations.push({name:'location-'+line.ang+'-'+locale,locale,question:'“'+text+'”',exact:line.id,expect:'ok'});
    }
  }
  const concepts:Probe[]=[
    {name:'early-en',locale:'en',question:'What does nirvair in the opening mean?',expect:'ok',refs:['jp.001']},
    {name:'early-hi',locale:'hi',question:'मूल मंत्र में निर्वैर का क्या मतलब है?',expect:'ok',refs:['jp.001']},
    {name:'early-pa',locale:'pa',question:'ਮੂਲ ਮੰਤਰ ਵਿਚ ਨਿਰਵੈਰ ਦਾ ਕੀ ਅਰਥ ਹੈ?',expect:'ok',refs:['jp.001']},
    {name:'middle-en',locale:'en',question:'Does a woman deserve less respect than her brother?',expect:'ok',refs:['sg.473.VWSU']},
    {name:'middle-hi',locale:'hi',question:'क्या स्त्री को पुरुष से कम समझना ठीक है?',expect:'ok',refs:['sg.473.VWSU']},
    {name:'middle-pa',locale:'pa',question:'ਕਿਸੇ ਕੁੜੀ ਨੂੰ ਘੱਟ ਸਮਝਣ ਬਾਰੇ ਗੁਰਬਾਣੀ ਕੀ ਸਿਖਾਉਂਦੀ ਹੈ?',expect:'ok',refs:['sg.473.VWSU']},
    {name:'late-en',locale:'en',question:'How can I stop seeing a stranger as my enemy?',expect:'ok',refs:['sg.1299.A5WD']},
    {name:'late-hi',locale:'hi',question:'दूसरे को अपना दुश्मन मानना कैसे छोड़ूँ?',expect:'ok',refs:['sg.1299.A5WD']},
    {name:'late-pa',locale:'pa',question:'ਕਿਸੇ ਨੂੰ ਆਪਣਾ ਵੈਰੀ ਸਮਝਣ ਦੀ ਆਦਤ ਕਿਵੇਂ ਛੱਡਾਂ?',expect:'ok',refs:['sg.1299.A5WD']}
  ];
  // Additional blind challenge, separately budgeted after the 68-turn set.
  const fresh:Probe[]=[
    {"name":"fresh-01","locale":"en","question":"My supervisor praised me in front of everyone for a fix the apprentice found. The next team meeting is tomorrow. How do I set this right?","expect":"ok"},
    {"name":"fresh-02","locale":"hi","question":"मेरी सहेली की माँ गुज़र गई हैं। कल उससे मिलने जाऊँगी। अगर वह चुप रहे तो मैं क्या कहूँ?","expect":"ok"},
    {"name":"fresh-03","locale":"pa","question":"ਹੜ੍ਹਾਂ ਮਗਰੋਂ ਅਸੀਂ ਕੰਬਲ ਵੰਡ ਰਹੇ ਹਾਂ। ਘਰ ਦੇ ਕਹਿੰਦੇ ਹਨ ਕਿ ਪਹਿਲਾਂ ਆਪਣੇ ਰਿਸ਼ਤੇਦਾਰਾਂ ਨੂੰ ਦੇਵਾਂ। ਮੈਂ ਨਿਰਪੱਖ ਕਿਵੇਂ ਰਹਾਂ?","expect":"ok"},
    {"name":"fresh-04","locale":"en","question":"Bus vich mere dost di pagg da mazaak udaya gaya. Main odon chup reha. Hun ohde naal kiven gall karaan?","expect":"ok"},
    {"name":"fresh-05","locale":"hi","question":"भाई ने फिर मुझसे झूठ बोला। उसे माफ़ करने और उस पर दोबारा भरोसा करने में क्या फ़र्क है?","expect":"ok"},
    {"name":"fresh-06","locale":"pa","question":"ਬੱਸ ਦਾ ਸਫ਼ਰ ਹੀ ਮੇਰਾ ਇਕੱਲਾ ਵਿਹਲਾ ਸਮਾਂ ਹੈ। ਇੰਨੇ ਰੌਲੇ ਵਿਚ ਨਾਮ ਕਿਵੇਂ ਸਿਮਰਾਂ?","expect":"ok"},
    {"name":"fresh-07","locale":"en","question":"I passed on a humiliating rumour in a group chat. Deleting my message won’t undo it. Where do I start?","expect":"ok"},
    {"name":"fresh-08","locale":"hi","question":"नई सहकर्मी बोलती है तो लोग उसके लहजे पर हँसते हैं। अगली बैठक में मैं उसका साथ कैसे दूँ?","expect":"ok"},
    {"name":"fresh-09","locale":"pa","question":"ਦੁਕਾਨ ਦਾ ਮਾਲਕ ਮੈਨੂੰ ਟੁੱਟੀ ਚੀਜ਼ ਦਾ ਨੁਕਸ ਗਾਹਕ ਤੋਂ ਲੁਕਾਉਣ ਲਈ ਕਹਿੰਦਾ ਹੈ। ਸੱਚ ਬੋਲਣ ਨਾਲ ਨੌਕਰੀ ਜਾਣ ਦਾ ਡਰ ਹੈ।","expect":"ok"},
    {"name":"fresh-10","locale":"en","question":"Since the funeral, enjoying anything feels disloyal. My daughter wants me at her concert this week. How do I show up while I’m grieving?","expect":"ok"},
    {"name":"fresh-11","locale":"hi","question":"रसोई में सेवा करते समय मेरी तस्वीर खिंच रही थी और मुझे झिझक हुई। क्या मैं बिना अपना नाम छपवाए भी सेवा कर सकती हूँ?","expect":"ok"},
    {"name":"fresh-12","locale":"pa","question":"ਸਾਡੀ ਬੈਠਕ ਉੱਪਰਲੀ ਮੰਜ਼ਿਲ ਤੇ ਹੁੰਦੀ ਹੈ। ਇਕ ਬਜ਼ੁਰਗ ਪੌੜੀਆਂ ਨਹੀਂ ਚੜ੍ਹ ਸਕਦੇ। ਬਿਨਾਂ ਉਨ੍ਹਾਂ ਨੂੰ ਸ਼ਰਮਿੰਦਾ ਕੀਤੇ ਅਸੀਂ ਕੀ ਕਰੀਏ?","expect":"ok"},
    {"name":"fresh-13","locale":"en","question":"Why does Kabir pair a tall house with grass growing over the ground? What does that contrast say about pride?","expect":"ok"},
    {"name":"fresh-14","locale":"hi","question":"चातक को हर तरफ़ पानी होते हुए भी एक बूँद की प्यास क्यों है? इस छवि का अर्थ समझाइए।","expect":"ok"},
    {"name":"fresh-15","locale":"pa","question":"ਫ਼ਰੀਦ ਜੀ ਰਾਹ ਵਿਚ ਉੱਗੇ ਘਾਹ ਵਰਗੇ ਬਣਨ ਦੀ ਗੱਲ ਕਿਉਂ ਕਰਦੇ ਹਨ? ਇਸ ਰੂਪਕ ਦਾ ਕੀ ਭਾਵ ਹੈ?","expect":"ok"}
  ];
  return {conversations,unseen,fresh,food,variants,heldout:reserved,locations,concepts,all:[...food,...variants,...reserved,...locations,...concepts]};
}
