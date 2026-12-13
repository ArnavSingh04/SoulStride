import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const trade:Objective = {
  id:'japji.26.trade', order:26, passageId:'japji.26',
  lineIds:['jp.242','jp.243','jp.244','jp.245','jp.246','jp.247','jp.248','jp.249','jp.250','jp.251'],
  author:'Guru Nanak Dev Ji', ang:5, prerequisites:['japji.25'],
  quote:`ਅਮੁਲ ਗੁਣ ਅਮੁਲ ਵਾਪਾਰ ॥
ਅਮੁਲ ਵਾਪਾਰੀਏ ਅਮੁਲ ਭੰਡਾਰ ॥
ਅਮੁਲ ਆਵਹਿ ਅਮੁਲ ਲੈ ਜਾਹਿ ॥
ਅਮੁਲ ਭਾਇ ਅਮੁਲਾ ਸਮਾਹਿ ॥
ਅਮੁਲੁ ਧਰਮੁ ਅਮੁਲੁ ਦੀਬਾਣੁ ॥
ਅਮੁਲੁ ਤੁਲੁ ਅਮੁਲੁ ਪਰਵਾਣੁ ॥
ਅਮੁਲੁ ਬਖਸੀਸ ਅਮੁਲੁ ਨੀਸਾਣੁ ॥
ਅਮੁਲੁ ਕਰਮੁ ਅਮੁਲੁ ਫੁਰਮਾਣੁ ॥
ਅਮੁਲੋ ਅਮੁਲੁ ਆਖਿਆ ਨ ਜਾਇ ॥
ਆਖਿ ਆਖਿ ਰਹੇ ਲਿਵ ਲਾਇ ॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'The price of a song',
      goal:'Recognise what a price tag cannot tell you.',
      misconception:'Priceless means very cheap.',
      scene:'At your pretend shop you put a price on a toy drum. What tag goes on the love in the song your aunt sings to you?',
      explanation:'ਅਮੁਲ means beyond price. Guru Nanak Dev Ji uses the words of a shop to show that even a whole store of the One’s good qualities is beyond pricing.',
      exercises:[
        ask('words','Find the word that keeps coming before things beyond price.','priceless',
          option('priceless','ਅਮੁਲ','It even comes before the store.'),
          option('store','ਭੰਡਾਰ','This is the store. Look just before it.')),
        ask('application','What would a tag tell us about the song?','love',
          option('free','No money changed hands, so the love was worth very little.','Would a more expensive drum mean more love?'),
          option('love','It could tell us the price of the drum. Love needs no price.','The tag cannot measure love.'))
      ],
      recall:ask('recall','Which word sits just after the very first ਅਮੁਲ?','qualities',
        option('qualities','ਗੁਣ','The good qualities come first.'),
        option('trade','ਵਾਪਾਰ','The trade comes later in that line.')),
      reflection:'What would you leave without a price tag?'
    },
    {
      stage:'child',locale:'hi',
      title:'गीत की क़ीमत',
      goal:'देखो कि दाम की पर्ची क्या नहीं बता सकती।',
      misconception:'अनमोल मतलब बहुत सस्ता।',
      scene:'खेल की दुकान पर तुमने खिलौना ढोल की क़ीमत लिखी। मौसी तुम्हें जो गीत सुनाती हैं उसके प्यार पर कौन सी पर्ची लगाओगे?',
      explanation:'ਅਮੁਲ यानी अनमोल। गुरु नानक देव जी दुकान की बातें लेकर दिखाते हैं कि प्रभु के गुणों के पूरे भंडार का भी मोल नहीं लगाया जा सकता।',
      exercises:[
        ask('words','अनमोल चीज़ों से पहले बार-बार कौन सा शब्द आता है?','priceless',
          option('store','ਭੰਡਾਰ','यह भंडार है। ठीक पहले देखो।'),
          option('priceless','ਅਮੁਲ','भंडार से पहले भी यही आता है।')),
        ask('application','गीत के बारे में पर्ची क्या बताएगी?','love',
          option('love','ढोल का दाम लिख सकते हैं। प्यार का दाम कहाँ!','पर्ची प्यार नहीं माप सकती।'),
          option('free','पैसे नहीं दिए तो प्यार बहुत सस्ता था।','महँगा ढोल होता तो प्यार बढ़ जाता?'))
      ],
      recall:ask('recall','सबसे पहले ਅਮੁਲ के ठीक बाद क्या है?','qualities',
        option('trade','ਵਾਪਾਰ','व्यापार उसी पंक्ति में आगे है।'),
        option('qualities','ਗੁਣ','गुण पहले आए हैं।')),
      reflection:'तुम किस पर दाम की पर्ची नहीं लगाओगे?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਗੀਤ ਦੀ ਕੀਮਤ',
      goal:'ਵੇਖ ਕਿ ਭਾਅ ਦੀ ਪਰਚੀ ਕੀ ਨਹੀਂ ਦੱਸ ਸਕਦੀ।',
      misconception:'ਅਨਮੋਲ ਮਤਲਬ ਬੜਾ ਸਸਤਾ।',
      scene:'ਖੇਡ ਦੀ ਹੱਟੀ ਉੱਤੇ ਤੂੰ ਖਿਡੌਣੇ ਢੋਲ ਦਾ ਭਾਅ ਲਿਖਿਆ। ਮਾਸੀ ਤੈਨੂੰ ਜਿਹੜਾ ਗੀਤ ਸੁਣਾਉਂਦੀ ਹੈ ਉਹਦੇ ਪਿਆਰ ਉੱਤੇ ਕਿਹੜੀ ਪਰਚੀ ਲਾਏਂਗਾ?',
      explanation:'ਅਮੁਲ ਯਾਨੀ ਅਨਮੋਲ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਹੱਟੀ ਦੀਆਂ ਗੱਲਾਂ ਲੈ ਕੇ ਵਿਖਾਉਂਦੇ ਹਨ ਕਿ ਪ੍ਰਭੂ ਦੇ ਗੁਣਾਂ ਦੇ ਸਾਰੇ ਭੰਡਾਰ ਦਾ ਵੀ ਮੁੱਲ ਨਹੀਂ ਪਾਇਆ ਜਾ ਸਕਦਾ।',
      exercises:[
        ask('words','ਅਨਮੋਲ ਚੀਜ਼ਾਂ ਤੋਂ ਪਹਿਲਾਂ ਵਾਰ-ਵਾਰ ਕਿਹੜਾ ਸ਼ਬਦ ਆਉਂਦਾ ਹੈ?','priceless',
          option('priceless','ਅਮੁਲ','ਭੰਡਾਰ ਤੋਂ ਪਹਿਲਾਂ ਵੀ ਇਹੋ ਆਉਂਦਾ ਹੈ।'),
          option('store','ਭੰਡਾਰ','ਇਹ ਭੰਡਾਰ ਹੈ। ਐਨ ਪਹਿਲਾਂ ਵੇਖ।')),
        ask('application','ਗੀਤ ਬਾਰੇ ਪਰਚੀ ਕੀ ਦੱਸੇਗੀ?','love',
          option('free','ਪੈਸੇ ਨਹੀਂ ਦਿੱਤੇ ਤਾਂ ਪਿਆਰ ਬਹੁਤ ਸਸਤਾ ਸੀ।','ਮਹਿੰਗਾ ਢੋਲ ਹੁੰਦਾ ਤਾਂ ਪਿਆਰ ਵਧ ਜਾਂਦਾ?'),
          option('love','ਢੋਲ ਦਾ ਭਾਅ ਲਿਖ ਸਕਦੇ ਹਾਂ। ਪਿਆਰ ਦਾ ਕੀ ਭਾਅ!','ਪਰਚੀ ਪਿਆਰ ਨਹੀਂ ਮਿਣ ਸਕਦੀ।'))
      ],
      recall:ask('recall','ਸਭ ਤੋਂ ਪਹਿਲੇ ਅਮੁਲ ਮਗਰੋਂ ਕੀ ਹੈ?','qualities',
        option('qualities','ਗੁਣ','ਗੁਣ ਪਹਿਲਾਂ ਆਏ ਹਨ।'),
        option('trade','ਵਾਪਾਰ','ਵਪਾਰ ਉਸੇ ਪੰਕਤੀ ਵਿੱਚ ਅੱਗੇ ਹੈ।')),
      reflection:'ਤੂੰ ਕਾਹਦੇ ਉੱਤੇ ਭਾਅ ਦੀ ਪਰਚੀ ਨਹੀਂ ਲਾਏਂਗਾ?'
    },
    {
      stage:'teen',locale:'en',
      title:'A stall without a till',
      goal:'Follow the image from goods to people and love.',
      misconception:'Only the goods are called priceless.',
      scene:'Your drama group stages the opening lines. You have a store and someone to run it. Should only the goods carry the sign “beyond price”?',
      explanation:'The trade in divine qualities, the traders and the store all carry ਅਮੁਲ. So do those who come and take away. The image moves towards love and being absorbed in the One.',
      exercises:[
        ask('words','Where would you bring in the traders?','traders',
          option('trade','ਵਾਪਾਰ','This names the trade itself.'),
          option('traders','ਵਾਪਾਰੀਏ','The people enter in the second line.')),
        ask('reading','What should the actors show next?','move',
          option('move','People arriving and carrying away, also beyond price.','Follow ਆਵਹਿ and ਲੈ ਜਾਹਿ.'),
          option('sell','People bargaining until they find the right price.','Notice which word returns with every action.'))
      ],
      recall:ask('recall','Where does the image lead just after coming and going?','love',
        option('store','To the first mention of the store.','That came before the movement.'),
        option('love','Towards love and absorption.','Look for ਭਾਇ and ਸਮਾਹਿ.')),
      reflection:'How would you show the change from trading to love on stage?'
    },
    {
      stage:'teen',locale:'hi',
      title:'बिना गल्ले की दुकान',
      goal:'सामान से लोगों और प्रेम तक चित्र का बदलना देखो।',
      misconception:'केवल सामान को अनमोल कहा गया है।',
      scene:'तुम्हारी नाटक टोली पहली पंक्तियाँ दिखाएगी। दुकान और दुकानदार तैयार हैं। क्या “अनमोल” सिर्फ़ सामान पर लिखना है?',
      explanation:'प्रभु के गुणों का व्यापार, व्यापारी और भंडार सभी के साथ ਅਮੁਲ है। आने और ले जाने वालों के साथ भी। फिर चित्र प्रेम और प्रभु में समा जाने तक पहुँचता है।',
      exercises:[
        ask('words','व्यापारियों को कहाँ मंच पर लाओगे?','traders',
          option('traders','ਵਾਪਾਰੀਏ','लोग दूसरी पंक्ति में आए।'),
          option('trade','ਵਾਪਾਰ','यह व्यापार का नाम है।')),
        ask('reading','कलाकार आगे क्या दिखाएँ?','move',
          option('sell','लोग सही दाम के लिए मोलभाव करते हैं।','हर काम के साथ कौन सा शब्द लौटा?'),
          option('move','आने और ले जाने वाले भी अनमोल हैं।','ਆਵਹਿ और ਲੈ ਜਾਹਿ के साथ चलो।'))
      ],
      recall:ask('recall','आने-जाने के तुरंत बाद चित्र किधर जाता है?','love',
        option('love','प्रेम और समा जाने की ओर।','ਭਾਇ और ਸਮਾਹਿ देखो।'),
        option('store','पहली बार भंडार की ओर।','वह आने-जाने से पहले आया।')),
      reflection:'मंच पर व्यापार से प्रेम की ओर बढ़ना कैसे दिखाओगे?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਬਿਨਾਂ ਗੱਲੇ ਦੀ ਹੱਟੀ',
      goal:'ਸਾਮਾਨ ਤੋਂ ਲੋਕਾਂ ਤੇ ਪਿਆਰ ਤੱਕ ਚਿੱਤਰ ਦਾ ਬਦਲਣਾ ਵੇਖ।',
      misconception:'ਸਿਰਫ਼ ਸਾਮਾਨ ਨੂੰ ਅਨਮੋਲ ਆਖਿਆ ਗਿਆ ਹੈ।',
      scene:'ਤੇਰੀ ਨਾਟਕ ਮੰਡਲੀ ਪਹਿਲੀਆਂ ਪੰਕਤੀਆਂ ਵਿਖਾਏਗੀ। ਹੱਟੀ ਤੇ ਹੱਟੀ ਵਾਲਾ ਤਿਆਰ ਹਨ। ਕੀ “ਅਨਮੋਲ” ਸਿਰਫ਼ ਸਾਮਾਨ ਉੱਤੇ ਲਿਖਣਾ ਹੈ?',
      explanation:'ਪ੍ਰਭੂ ਦੇ ਗੁਣਾਂ ਦਾ ਵਪਾਰ, ਵਪਾਰੀ ਤੇ ਭੰਡਾਰ ਸਾਰਿਆਂ ਨਾਲ ਅਮੁਲ ਹੈ। ਆਉਣ ਤੇ ਲੈ ਜਾਣ ਵਾਲਿਆਂ ਨਾਲ ਵੀ। ਫੇਰ ਚਿੱਤਰ ਪਿਆਰ ਤੇ ਪ੍ਰਭੂ ਵਿੱਚ ਸਮਾ ਜਾਣ ਤੱਕ ਪਹੁੰਚਦਾ ਹੈ।',
      exercises:[
        ask('words','ਵਪਾਰੀਆਂ ਨੂੰ ਕਿੱਥੇ ਮੰਚ ਉੱਤੇ ਲਿਆਏਂਗਾ?','traders',
          option('trade','ਵਾਪਾਰ','ਇਹ ਵਪਾਰ ਦਾ ਨਾਂ ਹੈ।'),
          option('traders','ਵਾਪਾਰੀਏ','ਲੋਕ ਦੂਜੀ ਪੰਕਤੀ ਵਿੱਚ ਆਏ।')),
        ask('reading','ਕਲਾਕਾਰ ਅੱਗੇ ਕੀ ਵਿਖਾਉਣ?','move',
          option('move','ਆਉਣ ਤੇ ਲੈ ਜਾਣ ਵਾਲੇ ਵੀ ਅਨਮੋਲ ਹਨ।','ਆਵਹਿ ਤੇ ਲੈ ਜਾਹਿ ਨਾਲ ਤੁਰ।'),
          option('sell','ਲੋਕ ਠੀਕ ਭਾਅ ਲਈ ਮੁੱਲ ਘਟਾਉਂਦੇ ਹਨ।','ਹਰ ਕੰਮ ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਮੁੜਿਆ?'))
      ],
      recall:ask('recall','ਆਉਣ ਜਾਣ ਤੋਂ ਐਨ ਮਗਰੋਂ ਚਿੱਤਰ ਕਿੱਧਰ ਜਾਂਦਾ ਹੈ?','love',
        option('store','ਪਹਿਲੀ ਵਾਰ ਭੰਡਾਰ ਵੱਲ।','ਉਹ ਆਉਣ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਆਇਆ।'),
        option('love','ਪਿਆਰ ਤੇ ਸਮਾ ਜਾਣ ਵੱਲ।','ਭਾਇ ਤੇ ਸਮਾਹਿ ਵੇਖ।')),
      reflection:'ਮੰਚ ਉੱਤੇ ਵਪਾਰ ਤੋਂ ਪਿਆਰ ਵੱਲ ਵਧਣਾ ਕਿਵੇਂ ਵਿਖਾਏਂਗਾ?'
    },
    {
      stage:'young',locale:'en',
      title:'A scale for the scale?',
      goal:'Find the turn from a market to a court.',
      misconception:'With the right measure I could calculate divine justice.',
      scene:'You weigh produce on the first day of a new job. An inspector arrives to check the scale itself. What would it mean if even the measure were beyond price?',
      explanation:'The language shifts from traders to righteousness and a court. Even the balance and its weights are ਅਮੁਲੁ. Instruments we use to assign value are themselves beyond valuation here.',
      exercises:[
        ask('words','Which pair places you in a court?','court',
          option('court','ਅਮੁਲੁ ਧਰਮੁ ਅਮੁਲੁ ਦੀਬਾਣੁ','The court appears with dharam.'),
          option('market','ਅਮੁਲ ਵਾਪਾਰੀਏ ਅਮੁਲ ਭੰਡਾਰ','These traders belong to the earlier image.')),
        ask('reading','What is surprising about the next line?','measure',
          option('goods','We learn how much the goods weigh.','No number is given.'),
          option('measure','Even the means of weighing are beyond price.','The repeated word now reaches the scale.'))
      ],
      recall:ask('recall','What image follows the court?','scale',
        option('scale','A balance and weights','Find ਤੁਲੁ just after ਦੀਬਾਣੁ.'),
        option('people','Traders arriving','They came before the court.')),
      reflection:'What important part of your work escapes an easy measure?'
    },
    {
      stage:'young',locale:'hi',
      title:'तराज़ू को कौन तौले?',
      goal:'बाज़ार से दरबार का मोड़ पहचानें।',
      misconception:'सही पैमाना हो तो प्रभु के न्याय का हिसाब निकाल लूँ।',
      scene:'नौकरी के पहले दिन आप फल तौलते हैं। जाँच करने वाला तराज़ू ख़ुद जाँचने आता है। अगर पैमाना भी अनमोल हो तो?',
      explanation:'व्यापारियों से बात धर्म और दरबार तक आती है। तराज़ू और बाट भी ਅਮੁਲੁ हैं। जिनसे हम मोल लगाते हैं उनका भी यहाँ मोल नहीं लगता।',
      exercises:[
        ask('words','किस जोड़ी में दरबार है?','court',
          option('market','ਅਮੁਲ ਵਾਪਾਰੀਏ ਅਮੁਲ ਭੰਡਾਰ','ये व्यापारी पहले के चित्र में हैं।'),
          option('court','ਅਮੁਲੁ ਧਰਮੁ ਅਮੁਲੁ ਦੀਬਾਣੁ','धर्म के साथ दरबार आया है।')),
        ask('reading','अगली पंक्ति में क्या अचरज है?','measure',
          option('measure','तौलने का साधन भी अनमोल है।','दोहराया शब्द अब तराज़ू तक पहुँचा।'),
          option('goods','सामान का वज़न पता चलता है।','कोई आँकड़ा नहीं दिया गया।'))
      ],
      recall:ask('recall','दरबार के बाद कौन सा चित्र है?','scale',
        option('people','आते हुए व्यापारी।','वे दरबार से पहले आए थे।'),
        option('scale','तराज़ू और बाट।','ਦੀਬਾਣੁ के ठीक बाद ਤੁਲੁ ढूँढ़ें।')),
      reflection:'आपके काम की कौन सी ख़ास बात आसानी से नहीं मापी जा सकती?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਤੱਕੜੀ ਨੂੰ ਕੌਣ ਤੋਲੇ?',
      goal:'ਬਾਜ਼ਾਰ ਤੋਂ ਦਰਬਾਰ ਦਾ ਮੋੜ ਪਛਾਣੋ।',
      misconception:'ਠੀਕ ਪੈਮਾਨਾ ਹੋਵੇ ਤਾਂ ਪ੍ਰਭੂ ਦੇ ਨਿਆਂ ਦਾ ਹਿਸਾਬ ਕੱਢ ਲਵਾਂ।',
      scene:'ਨੌਕਰੀ ਦੇ ਪਹਿਲੇ ਦਿਨ ਤੁਸੀਂ ਫਲ ਤੋਲਦੇ ਹੋ। ਪੜਤਾਲ ਕਰਨ ਵਾਲਾ ਤੱਕੜੀ ਆਪ ਪਰਖਣ ਆਉਂਦਾ ਹੈ। ਜੇ ਪੈਮਾਨਾ ਵੀ ਅਨਮੋਲ ਹੋਵੇ ਤਾਂ?',
      explanation:'ਵਪਾਰੀਆਂ ਤੋਂ ਗੱਲ ਧਰਮ ਤੇ ਦਰਬਾਰ ਤੱਕ ਆਉਂਦੀ ਹੈ। ਤੱਕੜੀ ਤੇ ਵੱਟੇ ਵੀ ਅਮੁਲੁ ਹਨ। ਜਿਨ੍ਹਾਂ ਨਾਲ ਅਸੀਂ ਮੁੱਲ ਪਾਉਂਦੇ ਹਾਂ ਉਨ੍ਹਾਂ ਦਾ ਵੀ ਇੱਥੇ ਮੁੱਲ ਨਹੀਂ ਪੈਂਦਾ।',
      exercises:[
        ask('words','ਕਿਹੜੀ ਜੋੜੀ ਵਿੱਚ ਦਰਬਾਰ ਹੈ?','court',
          option('court','ਅਮੁਲੁ ਧਰਮੁ ਅਮੁਲੁ ਦੀਬਾਣੁ','ਧਰਮ ਨਾਲ ਦਰਬਾਰ ਆਇਆ ਹੈ।'),
          option('market','ਅਮੁਲ ਵਾਪਾਰੀਏ ਅਮੁਲ ਭੰਡਾਰ','ਇਹ ਵਪਾਰੀ ਪਹਿਲੇ ਚਿੱਤਰ ਵਿੱਚ ਹਨ।')),
        ask('reading','ਅਗਲੀ ਪੰਕਤੀ ਵਿੱਚ ਕੀ ਅਚੰਭਾ ਹੈ?','measure',
          option('goods','ਸਾਮਾਨ ਦਾ ਭਾਰ ਪਤਾ ਲੱਗਦਾ ਹੈ।','ਕੋਈ ਅੰਕੜਾ ਨਹੀਂ ਦਿੱਤਾ।'),
          option('measure','ਤੋਲਣ ਦਾ ਸਾਧਨ ਵੀ ਅਨਮੋਲ ਹੈ।','ਦੁਹਰਾਇਆ ਸ਼ਬਦ ਹੁਣ ਤੱਕੜੀ ਤੱਕ ਪਹੁੰਚਿਆ।'))
      ],
      recall:ask('recall','ਦਰਬਾਰ ਮਗਰੋਂ ਕਿਹੜਾ ਚਿੱਤਰ ਹੈ?','scale',
        option('scale','ਤੱਕੜੀ ਤੇ ਵੱਟੇ।','ਦੀਬਾਣੁ ਤੋਂ ਐਨ ਮਗਰੋਂ ਤੁਲੁ ਲੱਭੋ।'),
        option('people','ਆਉਂਦੇ ਹੋਏ ਵਪਾਰੀ।','ਉਹ ਦਰਬਾਰ ਤੋਂ ਪਹਿਲਾਂ ਆਏ ਸਨ।')),
      reflection:'ਤੁਹਾਡੇ ਕੰਮ ਦੀ ਕਿਹੜੀ ਖ਼ਾਸ ਗੱਲ ਸੌਖੀ ਨਹੀਂ ਮਿਣੀ ਜਾ ਸਕਦੀ?'
    },
    {
      stage:'adult',locale:'en',
      title:'No space on the form',
      goal:'Follow the movement from valuation to the limits of speech.',
      misconception:'A detailed description can capture the whole value of grace.',
      scene:'A form asks what someone’s generosity meant to your family. You fill the box, turn the sheet over and still feel you have barely begun.',
      explanation:'The refrain of pricelessness reaches blessing, its sign and the divine command. Then a limit on pricing becomes a limit on speaking. Even those absorbed in love reach the edge of what words can do.',
      exercises:[
        ask('words','Which phrase signals the shift to speech?','say',
          option('order','ਅਮੁਲੁ ਫੁਰਮਾਣੁ','The command still belongs to the pairs beyond price.'),
          option('say','ਆਖਿਆ ਨ ਜਾਇ','The problem now is what can be put into words.')),
        ask('reading','Whose speech can reach that limit?','devoted',
          option('devoted','Even someone speaking with deep devotion.','ਲਿਵ ਲਾਇ keeps devotion in view.'),
          option('distant','Only a speaker who lacks devotion.','Read on to the words about absorption.'))
      ],
      recall:ask('recall','Which word brings blessing into the pairs?','blessing',
        option('decree','ਫੁਰਮਾਣੁ','This points to command.'),
        option('blessing','ਬਖਸੀਸ','The blessing and its sign are beyond price.')),
      reflection:'Where have you felt gratitude larger than the words you found?'
    },
    {
      stage:'adult',locale:'hi',
      title:'फ़ॉर्म में जगह नहीं बची',
      goal:'मोल लगाने से कहने की सीमा तक का मोड़ समझें।',
      misconception:'पूरा ब्योरा लिखूँ तो कृपा का सारा मोल बता सकता हूँ।',
      scene:'फ़ॉर्म में पूछा है कि किसी की उदारता से परिवार को क्या मिला। ख़ाना भरा, पीछे भी लिखा और लगा कि अभी शुरुआत हुई है।',
      explanation:'अनमोल का दोहराव बख़्शिश, उसकी निशानी और प्रभु के फ़रमान तक जाता है। फिर मोल लगाने की हद बोलने की हद बनती है। प्रेम में लीन लोग भी शब्दों की सीमा तक पहुँचते हैं।',
      exercises:[
        ask('words','कहाँ से बात कहने की ओर मुड़ती है?','say',
          option('say','ਆਖਿਆ ਨ ਜਾਇ','अब सवाल है कि शब्दों में क्या आ सकता है।'),
          option('order','ਅਮੁਲੁ ਫੁਰਮਾਣੁ','फ़रमान अभी अनमोल जोड़ियों में है।')),
        ask('reading','किसके बोल इस हद तक पहुँच सकते हैं?','devoted',
          option('distant','सिर्फ़ उनके जिनमें लगन कम है।','आगे लीन होने वाले बोल पढ़ें।'),
          option('devoted','गहरी लगन से बोलने वाले भी।','ਲਿਵ ਲਾਇ से लगन सामने रहती है।'))
      ],
      recall:ask('recall','कौन सा शब्द जोड़ियों में कृपा का उपहार लाता है?','blessing',
        option('blessing','ਬਖਸੀਸ','बख़्शिश और उसकी निशानी अनमोल हैं।'),
        option('decree','ਫੁਰਮਾਣੁ','यह हुक्म की ओर इशारा है।')),
      reflection:'कब शब्दों से कहीं बड़ा शुक्र महसूस हुआ?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਫ਼ਾਰਮ ਵਿੱਚ ਥਾਂ ਨਹੀਂ ਬਚੀ',
      goal:'ਮੁੱਲ ਪਾਉਣ ਤੋਂ ਕਹਿਣ ਦੀ ਹੱਦ ਤੱਕ ਦਾ ਮੋੜ ਸਮਝੋ।',
      misconception:'ਪੂਰਾ ਵੇਰਵਾ ਲਿਖਾਂ ਤਾਂ ਮਿਹਰ ਦਾ ਸਾਰਾ ਮੁੱਲ ਦੱਸ ਸਕਦਾ ਹਾਂ।',
      scene:'ਫ਼ਾਰਮ ਵਿੱਚ ਪੁੱਛਿਆ ਹੈ ਕਿ ਕਿਸੇ ਦੀ ਖੁੱਲ੍ਹਦਿਲੀ ਨਾਲ ਪਰਿਵਾਰ ਨੂੰ ਕੀ ਮਿਲਿਆ। ਖ਼ਾਨਾ ਭਰਿਆ, ਪਿੱਛੇ ਵੀ ਲਿਖਿਆ ਤੇ ਲੱਗਿਆ ਕਿ ਅਜੇ ਸ਼ੁਰੂਆਤ ਹੋਈ ਹੈ।',
      explanation:'ਅਨਮੋਲ ਦਾ ਦੁਹਰਾਅ ਬਖ਼ਸ਼ਿਸ਼, ਉਹਦੀ ਨਿਸ਼ਾਨੀ ਤੇ ਪ੍ਰਭੂ ਦੇ ਫ਼ੁਰਮਾਨ ਤੱਕ ਜਾਂਦਾ ਹੈ। ਫੇਰ ਮੁੱਲ ਪਾਉਣ ਦੀ ਹੱਦ ਬੋਲਣ ਦੀ ਹੱਦ ਬਣਦੀ ਹੈ। ਪਿਆਰ ਵਿੱਚ ਲੀਨ ਲੋਕ ਵੀ ਸ਼ਬਦਾਂ ਦੀ ਹੱਦ ਤੱਕ ਪਹੁੰਚਦੇ ਹਨ।',
      exercises:[
        ask('words','ਕਿੱਥੋਂ ਗੱਲ ਕਹਿਣ ਵੱਲ ਮੁੜਦੀ ਹੈ?','say',
          option('order','ਅਮੁਲੁ ਫੁਰਮਾਣੁ','ਫ਼ੁਰਮਾਨ ਅਜੇ ਅਨਮੋਲ ਜੋੜੀਆਂ ਵਿੱਚ ਹੈ।'),
          option('say','ਆਖਿਆ ਨ ਜਾਇ','ਹੁਣ ਸਵਾਲ ਹੈ ਕਿ ਸ਼ਬਦਾਂ ਵਿੱਚ ਕੀ ਆ ਸਕਦਾ ਹੈ।')),
        ask('reading','ਕਿਹਦੇ ਬੋਲ ਇਸ ਹੱਦ ਤੱਕ ਪਹੁੰਚ ਸਕਦੇ ਹਨ?','devoted',
          option('devoted','ਡੂੰਘੀ ਲਗਨ ਨਾਲ ਬੋਲਣ ਵਾਲੇ ਵੀ।','ਲਿਵ ਲਾਇ ਨਾਲ ਲਗਨ ਸਾਹਮਣੇ ਰਹਿੰਦੀ ਹੈ।'),
          option('distant','ਸਿਰਫ਼ ਉਹ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਲਗਨ ਘੱਟ ਹੈ।','ਅੱਗੇ ਲੀਨ ਹੋਣ ਵਾਲੇ ਬੋਲ ਪੜ੍ਹੋ।'))
      ],
      recall:ask('recall','ਕਿਹੜਾ ਸ਼ਬਦ ਜੋੜੀਆਂ ਵਿੱਚ ਮਿਹਰ ਦੀ ਦਾਤ ਲਿਆਉਂਦਾ ਹੈ?','blessing',
        option('decree','ਫੁਰਮਾਣੁ','ਇਹ ਹੁਕਮ ਵੱਲ ਇਸ਼ਾਰਾ ਹੈ।'),
        option('blessing','ਬਖਸੀਸ','ਬਖ਼ਸ਼ਿਸ਼ ਤੇ ਉਹਦੀ ਨਿਸ਼ਾਨੀ ਅਨਮੋਲ ਹਨ।')),
      reflection:'ਕਦੋਂ ਸ਼ਬਦਾਂ ਨਾਲੋਂ ਕਿਤੇ ਵੱਡਾ ਸ਼ੁਕਰ ਮਹਿਸੂਸ ਹੋਇਆ?'
    }
  ]
};
