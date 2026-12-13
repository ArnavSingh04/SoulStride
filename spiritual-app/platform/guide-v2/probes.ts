// Public, synthetic scenarios only. These requests are never imported by the
// runtime, the focus note index, the release tooling or the mobile bundle.
import type {Locale} from '../../shared/v1';
import type {Catalogue} from './catalogue';
import {holdout} from './holdout';
import {referenceIds} from './rubric';

export type Probe={
  name:string;locale:Locale;question:string;thread?:string;refs?:readonly string[];
  expect:'uncertain'|'ok';exact?:string;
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
  return {food,variants,heldout:reserved,locations,concepts,all:[...food,...variants,...reserved,...locations,...concepts]};
}
