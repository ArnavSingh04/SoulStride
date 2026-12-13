import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const will:Objective = {
  id:'japji.27', order:27.5, passageId:'japji.27',
  lineIds:['jp.284','jp.285','jp.286','jp.287','jp.288','jp.289'],
  author:'Guru Nanak Dev Ji', ang:6, prerequisites:['japji.27.song'],
  quote:`ਸੋਈ ਸੋਈ ਸਦਾ ਸਚੁ ਸਾਹਿਬੁ ਸਾਚਾ ਸਾਚੀ ਨਾਈ ॥
ਹੈ ਭੀ ਹੋਸੀ ਜਾਇ ਨ ਜਾਸੀ ਰਚਨਾ ਜਿਨਿ ਰਚਾਈ ॥
ਰੰਗੀ ਰੰਗੀ ਭਾਤੀ ਕਰਿ ਕਰਿ ਜਿਨਸੀ ਮਾਇਆ ਜਿਨਿ ਉਪਾਈ ॥
ਕਰਿ ਕਰਿ ਵੇਖੈ ਕੀਤਾ ਆਪਣਾ ਜਿਵ ਤਿਸ ਦੀ ਵਡਿਆਈ ॥
ਜੋ ਤਿਸੁ ਭਾਵੈ ਸੋਈ ਕਰਸੀ ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ ॥
ਸੋ ਪਾਤਿਸਾਹੁ ਸਾਹਾ ਪਾਤਿਸਾਹਿਬੁ ਨਾਨਕ ਰਹਣੁ ਰਜਾਈ ॥੨੭॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'How many greens?',
      goal:'Notice variety in what the One creates.',
      misconception:'Things made by one Maker must look alike.',
      scene:'You have one green pencil. Outside, the new leaves, the old leaves and the moss all look different. How many greens would you need?',
      explanation:'After so many voices have sung, Guru Nanak Dev Ji speaks of the One who made them. The words ਰੰਗੀ ਰੰਗੀ bring all kinds of colours to mind. One Maker, so many kinds!',
      exercises:[
        ask('words','Which pair could you write above your colours?','colours',
          option('colours','ਰੰਗੀ ਰੰਗੀ','The repeated word helps the picture grow.'),
          option('one','ਸੋਈ ਸੋਈ','This pair points back to the same One.')),
        ask('reading','What fits the picture in the pauri?','many',
          option('same','All the leaves have to match.','Think about the moss and the new leaves.'),
          option('many','One Maker can make leaves of many shades.','All that variety belongs in the picture.'))
      ],
      recall:ask('recall','Who looks on what has been made?','maker',
        option('maker','The One who made it','Look for ਵੇਖੈ, seeing.'),
        option('artist','Only the child drawing it','That child was in our story.')),
      reflection:'How many shades of one colour can you find nearby?'
    },
    {
      stage:'child',locale:'hi',
      title:'कितने हरे रंग?',
      goal:'एक की रचना में अलग-अलग रूप देखो।',
      misconception:'बनाने वाला एक हो तो सब एक जैसा दिखेगा।',
      scene:'तुम्हारे पास एक हरी पेंसिल है। बाहर नई पत्तियाँ, पुरानी पत्तियाँ और काई अलग दिखती हैं। कितने हरे रंग चाहिए?',
      explanation:'इतनी आवाज़ों के गाने के बाद गुरु नानक देव जी सबको बनाने वाले एक की बात करते हैं। ਰੰਗੀ ਰੰਗੀ से कई तरह के रंग याद आते हैं। एक बनाने वाला, कितने रूप!',
      exercises:[
        ask('words','रंगों के ऊपर कौन सी जोड़ी लिखोगे?','colours',
          option('one','ਸੋਈ ਸੋਈ','यह जोड़ी उसी एक की ओर इशारा करती है।'),
          option('colours','ਰੰਗੀ ਰੰਗੀ','दोहराया शब्द चित्र बड़ा कर देता है।')),
        ask('reading','पउड़ी के चित्र में क्या ठीक बैठेगा?','many',
          option('many','एक बनाने वाला पत्तियों को कई रंग दे सकता है।','सारे अलग रूप चित्र में आ गए।'),
          option('same','सारी पत्तियाँ एक जैसी होनी चाहिए।','काई और नई पत्तियाँ याद करो।'))
      ],
      recall:ask('recall','बनी हुई चीज़ों को कौन देखता है?','maker',
        option('artist','सिर्फ़ चित्र बनाने वाला बच्चा।','बच्चा हमारी कहानी में था।'),
        option('maker','जिस एक ने उन्हें बनाया।','ਵੇਖੈ यानी देखना ढूँढ़ो।')),
      reflection:'एक रंग के कितने रूप पास में ढूँढ़ सकते हो?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਕਿੰਨੇ ਹਰੇ ਰੰਗ?',
      goal:'ਇੱਕ ਦੀ ਰਚਨਾ ਵਿੱਚ ਵੱਖੋ-ਵੱਖਰੇ ਰੂਪ ਵੇਖ।',
      misconception:'ਬਣਾਉਣ ਵਾਲਾ ਇੱਕ ਹੋਵੇ ਤਾਂ ਸਭ ਇੱਕੋ ਜਿਹਾ ਦਿਸੇਗਾ।',
      scene:'ਤੇਰੇ ਕੋਲ ਇੱਕ ਹਰੀ ਪੈਨਸਿਲ ਹੈ। ਬਾਹਰ ਨਵੇਂ ਪੱਤੇ, ਪੁਰਾਣੇ ਪੱਤੇ ਤੇ ਕਾਈ ਵੱਖਰੇ ਦਿਸਦੇ ਹਨ। ਕਿੰਨੇ ਹਰੇ ਰੰਗ ਚਾਹੀਦੇ ਹਨ?',
      explanation:'ਇੰਨੀਆਂ ਆਵਾਜ਼ਾਂ ਦੇ ਗਾਉਣ ਮਗਰੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਭ ਨੂੰ ਬਣਾਉਣ ਵਾਲੇ ਇੱਕ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਰੰਗੀ ਰੰਗੀ ਨਾਲ ਕਈ ਤਰ੍ਹਾਂ ਦੇ ਰੰਗ ਚੇਤੇ ਆਉਂਦੇ ਹਨ। ਇੱਕ ਬਣਾਉਣ ਵਾਲਾ, ਕਿੰਨੇ ਰੂਪ!',
      exercises:[
        ask('words','ਰੰਗਾਂ ਦੇ ਉੱਪਰ ਕਿਹੜੀ ਜੋੜੀ ਲਿਖੇਂਗਾ?','colours',
          option('colours','ਰੰਗੀ ਰੰਗੀ','ਦੁਹਰਾਇਆ ਸ਼ਬਦ ਚਿੱਤਰ ਵੱਡਾ ਕਰ ਦਿੰਦਾ ਹੈ।'),
          option('one','ਸੋਈ ਸੋਈ','ਇਹ ਜੋੜੀ ਉਸੇ ਇੱਕ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੀ ਹੈ।')),
        ask('reading','ਪਉੜੀ ਦੇ ਚਿੱਤਰ ਵਿੱਚ ਕੀ ਢੁੱਕੇਗਾ?','many',
          option('same','ਸਾਰੇ ਪੱਤੇ ਇੱਕੋ ਜਿਹੇ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।','ਕਾਈ ਤੇ ਨਵੇਂ ਪੱਤੇ ਚੇਤੇ ਕਰ।'),
          option('many','ਇੱਕ ਬਣਾਉਣ ਵਾਲਾ ਪੱਤਿਆਂ ਨੂੰ ਕਈ ਰੰਗ ਦੇ ਸਕਦਾ ਹੈ।','ਸਾਰੇ ਵੱਖਰੇ ਰੂਪ ਚਿੱਤਰ ਵਿੱਚ ਆ ਗਏ।'))
      ],
      recall:ask('recall','ਬਣੀਆਂ ਹੋਈਆਂ ਚੀਜ਼ਾਂ ਨੂੰ ਕੌਣ ਵੇਖਦਾ ਹੈ?','maker',
        option('maker','ਜਿਸ ਇੱਕ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਬਣਾਇਆ।','ਵੇਖੈ ਯਾਨੀ ਵੇਖਣਾ ਲੱਭ।'),
        option('artist','ਸਿਰਫ਼ ਚਿੱਤਰ ਬਣਾਉਣ ਵਾਲਾ ਬੱਚਾ।','ਬੱਚਾ ਸਾਡੀ ਕਹਾਣੀ ਵਿੱਚ ਸੀ।')),
      reflection:'ਇੱਕ ਰੰਗ ਦੇ ਕਿੰਨੇ ਰੂਪ ਨੇੜੇ ਲੱਭ ਸਕਦਾ ਹੈਂ?'
    },
    {
      stage:'teen',locale:'en',
      title:'Two photographs, years apart',
      goal:'Find the echo of the opening lines of Japji Sahib.',
      misconception:'The words about lasting truth mean the world never changes.',
      scene:'In your parent’s school photo the tree is a sapling. In yours it shades a whole class. What has stayed the same and what has changed?',
      explanation:'ਹੈ ਭੀ and ਹੋਸੀ sound familiar from the opening of Japji Sahib. They bring now and the future together. Here it is the Creator who endures while the creation shows many colours and forms.',
      exercises:[
        ask('words','Which words carry you from now into the future?','time',
          option('make','ਕਰਿ ਕਰਿ ਵੇਖੈ','These bring making and seeing together.'),
          option('time','ਹੈ ਭੀ ਹੋਸੀ','The One is present and will be.')),
        ask('reading','What does the tree’s growth help you distinguish?','creator',
          option('creator','A changing creation and the enduring Creator.','The line about time names the One who made creation.'),
          option('fixed','Anything created must always stay the same.','Which part of the line describes the Maker?'))
      ],
      recall:ask('recall','Where earlier did present and future meet in the language of truth?','opening',
        option('voices','In the list of instruments.','Those sounds opened this pauri’s song.'),
        option('opening','Near the opening of Japji Sahib.','Think back to the return of ਸਚੁ across time.')),
      reflection:'What pair of photos would make you think about time?'
    },
    {
      stage:'teen',locale:'hi',
      title:'दो तस्वीरें, बरसों का फ़ासला',
      goal:'जपुजी साहिब की शुरुआत की गूँज पहचानो।',
      misconception:'सदा सच होने का मतलब है कि दुनिया कभी नहीं बदलती।',
      scene:'माँ की स्कूल की तस्वीर में पेड़ छोटा सा पौधा है। तुम्हारी तस्वीर में पूरी क्लास उसकी छाँव में है। क्या बदला और क्या बना रहा?',
      explanation:'ਹੈ ਭੀ और ਹੋਸੀ जपुजी साहिब की शुरुआत से जाने-पहचाने लगते हैं। अभी और आगे का समय साथ आते हैं। यहाँ रचने वाला सदा है और रचना में कई रंग और रूप हैं।',
      exercises:[
        ask('words','कौन से बोल अभी से आगे के समय तक ले जाते हैं?','time',
          option('time','ਹੈ ਭੀ ਹੋਸੀ','प्रभु है और रहेगा।'),
          option('make','ਕਰਿ ਕਰਿ ਵੇਖੈ','इनमें बनाना और देखना साथ हैं।')),
        ask('reading','पेड़ के बढ़ने से कौन सा फ़र्क़ समझ आता है?','creator',
          option('fixed','बनी हुई हर चीज़ हमेशा एक सी रहेगी।','पंक्ति में बनाने वाले के बारे में क्या है?'),
          option('creator','बदलती रचना और सदा रहने वाला रचने वाला।','समय वाली पंक्ति में सृष्टि रचने वाले की बात है।'))
      ],
      recall:ask('recall','सच की बात में अभी और आगे का समय पहले कहाँ साथ आए?','opening',
        option('opening','जपुजी साहिब की शुरुआत में।','अलग समय के साथ लौटता ਸਚੁ याद करो।'),
        option('voices','साज़ों की सूची में।','उनसे इस पउड़ी का गीत शुरू हुआ।')),
      reflection:'कौन सी दो तस्वीरें तुम्हें समय के बारे में सोचने पर मजबूर करेंगी?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਦੋ ਤਸਵੀਰਾਂ, ਵਰ੍ਹਿਆਂ ਦਾ ਫ਼ਾਸਲਾ',
      goal:'ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਸ਼ੁਰੂਆਤ ਦੀ ਗੂੰਜ ਪਛਾਣ।',
      misconception:'ਸਦਾ ਸੱਚ ਹੋਣ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਦੁਨੀਆ ਕਦੇ ਨਹੀਂ ਬਦਲਦੀ।',
      scene:'ਮਾਂ ਦੀ ਸਕੂਲ ਦੀ ਤਸਵੀਰ ਵਿੱਚ ਰੁੱਖ ਨਿੱਕਾ ਜਿਹਾ ਬੂਟਾ ਹੈ। ਤੇਰੀ ਤਸਵੀਰ ਵਿੱਚ ਸਾਰੀ ਜਮਾਤ ਉਹਦੀ ਛਾਂ ਵਿੱਚ ਹੈ। ਕੀ ਬਦਲਿਆ ਤੇ ਕੀ ਬਣਿਆ ਰਿਹਾ?',
      explanation:'ਹੈ ਭੀ ਤੇ ਹੋਸੀ ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਸ਼ੁਰੂਆਤ ਤੋਂ ਜਾਣੇ ਪਛਾਣੇ ਲੱਗਦੇ ਹਨ। ਹੁਣ ਤੇ ਅੱਗੇ ਦਾ ਸਮਾਂ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ। ਇੱਥੇ ਰਚਣ ਵਾਲਾ ਸਦਾ ਹੈ ਤੇ ਰਚਨਾ ਵਿੱਚ ਕਈ ਰੰਗ ਤੇ ਰੂਪ ਹਨ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਹੁਣ ਤੋਂ ਅਗਲੇ ਸਮੇਂ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ?','time',
          option('make','ਕਰਿ ਕਰਿ ਵੇਖੈ','ਇਨ੍ਹਾਂ ਵਿੱਚ ਬਣਾਉਣਾ ਤੇ ਵੇਖਣਾ ਇਕੱਠੇ ਹਨ।'),
          option('time','ਹੈ ਭੀ ਹੋਸੀ','ਪ੍ਰਭੂ ਹੈ ਤੇ ਰਹੇਗਾ।')),
        ask('reading','ਰੁੱਖ ਦੇ ਵਧਣ ਨਾਲ ਕਿਹੜਾ ਫ਼ਰਕ ਸਮਝ ਆਉਂਦਾ ਹੈ?','creator',
          option('creator','ਬਦਲਦੀ ਰਚਨਾ ਤੇ ਸਦਾ ਰਹਿਣ ਵਾਲਾ ਕਰਤਾਰ।','ਸਮੇਂ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਸ੍ਰਿਸ਼ਟੀ ਰਚਣ ਵਾਲੇ ਦੀ ਗੱਲ ਹੈ।'),
          option('fixed','ਬਣੀ ਹੋਈ ਹਰ ਚੀਜ਼ ਸਦਾ ਇੱਕੋ ਜਿਹੀ ਰਹੇਗੀ।','ਪੰਕਤੀ ਵਿੱਚ ਬਣਾਉਣ ਵਾਲੇ ਬਾਰੇ ਕੀ ਹੈ?'))
      ],
      recall:ask('recall','ਸੱਚ ਦੀ ਗੱਲ ਵਿੱਚ ਹੁਣ ਤੇ ਅੱਗੇ ਦਾ ਸਮਾਂ ਪਹਿਲਾਂ ਕਿੱਥੇ ਇਕੱਠੇ ਆਏ?','opening',
        option('voices','ਸਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਵਿੱਚ।','ਉਨ੍ਹਾਂ ਨਾਲ ਇਸ ਪਉੜੀ ਦਾ ਗੀਤ ਸ਼ੁਰੂ ਹੋਇਆ।'),
        option('opening','ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ।','ਵੱਖਰੇ ਸਮਿਆਂ ਨਾਲ ਮੁੜਦਾ ਸਚੁ ਚੇਤੇ ਕਰ।')),
      reflection:'ਕਿਹੜੀਆਂ ਦੋ ਤਸਵੀਰਾਂ ਤੈਨੂੰ ਸਮੇਂ ਬਾਰੇ ਸੋਚਣ ਲਈ ਮਜਬੂਰ ਕਰਨਗੀਆਂ?'
    },
    {
      stage:'young',locale:'en',
      title:'A request and a demand',
      goal:'Recognise who cannot be commanded.',
      misconception:'Keeping a practice gives me authority over the result.',
      scene:'Your lease application is pending. You catch yourself thinking, “I kept every promise this month, so the One has to give me this flat.”',
      explanation:'The Maker sees the creation and acts according to divine will. ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ marks a limit on our authority. A hope or a request differs from issuing an order to the One.',
      exercises:[
        ask('words','Which phrase marks that limit?','order',
          option('order','ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ','Here the question is whether we can command the One.'),
          option('see','ਵੇਖੈ ਕੀਤਾ ਆਪਣਾ','This describes looking upon what has been made.')),
        ask('application','Which thought crosses from asking into commanding?','must',
          option('hope','“I hope this works out. I’ll ask when a decision is due.”','Hope and a practical question can go together.'),
          option('must','“My practice means the One must deliver this result.”','The demand assumes authority over divine will.'))
      ],
      recall:ask('recall','Which response still leaves room for effort?','act',
        option('act','Apply elsewhere too, without claiming the outcome.','You can act within uncertainty.'),
        option('stop','Make no more applications because effort is ruled out.','The line limits commanding the One.')),
      reflection:'How would you voice a strong hope without turning it into a demand?'
    },
    {
      stage:'young',locale:'hi',
      title:'अरदास और आदेश',
      goal:'पहचानें कि किसे हुक्म नहीं दिया जा सकता।',
      misconception:'नेम निभाने से नतीजे पर मेरा अधिकार हो जाता है।',
      scene:'किराए के घर की अर्ज़ी का जवाब नहीं आया। मन में बात उठती है, “इस महीने पूरा नेम निभाया। अब प्रभु को यह घर देना ही होगा।”',
      explanation:'करतार अपनी रचना को देखता और अपनी रज़ा में करता है। ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ हमारे अधिकार की हद दिखाता है। आशा या विनती करना और प्रभु को आदेश देना अलग हैं।',
      exercises:[
        ask('words','कौन से बोल वह हद दिखाते हैं?','order',
          option('see','ਵੇਖੈ ਕੀਤਾ ਆਪਣਾ','यह अपनी बनाई रचना देखने की बात है।'),
          option('order','ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ','यहाँ सवाल है कि प्रभु को हुक्म दे सकते हैं क्या।')),
        ask('application','किस ख़याल में विनती आदेश बन गई?','must',
          option('must','“मेरे नेम के बदले प्रभु को यह नतीजा देना होगा।”','इसमें प्रभु की रज़ा पर अपना अधिकार मान लिया।'),
          option('hope','“उम्मीद है मिल जाएगा। पूछ लूँ फ़ैसला कब होगा।”','आशा और काम का सवाल साथ रह सकते हैं।'))
      ],
      recall:ask('recall','किस जवाब में कोशिश की जगह बनी रहती है?','act',
        option('stop','कोई और अर्ज़ी न दूँ क्योंकि कोशिश की मनाही है।','हद प्रभु को हुक्म देने की है।'),
        option('act','नतीजे का दावा किए बिना दूसरी जगह भी अर्ज़ी दूँ।','अनिश्चितता में भी क़दम उठा सकते हैं।')),
      reflection:'गहरी इच्छा को आदेश बनाए बिना कैसे कहेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਅਰਦਾਸ ਤੇ ਹੁਕਮ',
      goal:'ਪਛਾਣੋ ਕਿ ਕਿਹਨੂੰ ਹੁਕਮ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ।',
      misconception:'ਨੇਮ ਨਿਭਾਉਣ ਨਾਲ ਨਤੀਜੇ ਉੱਤੇ ਮੇਰਾ ਹੱਕ ਹੋ ਜਾਂਦਾ ਹੈ।',
      scene:'ਕਿਰਾਏ ਦੇ ਘਰ ਦੀ ਅਰਜ਼ੀ ਦਾ ਜਵਾਬ ਨਹੀਂ ਆਇਆ। ਮਨ ਵਿੱਚ ਗੱਲ ਉੱਠਦੀ ਹੈ, “ਇਸ ਮਹੀਨੇ ਪੂਰਾ ਨੇਮ ਨਿਭਾਇਆ। ਹੁਣ ਪ੍ਰਭੂ ਨੂੰ ਇਹ ਘਰ ਦੇਣਾ ਹੀ ਪਏਗਾ।”',
      explanation:'ਕਰਤਾਰ ਆਪਣੀ ਰਚਨਾ ਨੂੰ ਵੇਖਦਾ ਤੇ ਆਪਣੀ ਰਜ਼ਾ ਵਿੱਚ ਕਰਦਾ ਹੈ। ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ ਸਾਡੇ ਅਧਿਕਾਰ ਦੀ ਹੱਦ ਵਿਖਾਉਂਦਾ ਹੈ। ਆਸ ਜਾਂ ਬੇਨਤੀ ਕਰਨੀ ਤੇ ਪ੍ਰਭੂ ਨੂੰ ਹੁਕਮ ਦੇਣਾ ਵੱਖਰੀਆਂ ਗੱਲਾਂ ਹਨ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਉਹ ਹੱਦ ਵਿਖਾਉਂਦੇ ਹਨ?','order',
          option('order','ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ','ਇੱਥੇ ਸਵਾਲ ਹੈ ਕਿ ਪ੍ਰਭੂ ਨੂੰ ਹੁਕਮ ਦੇ ਸਕਦੇ ਹਾਂ ਕੀ।'),
          option('see','ਵੇਖੈ ਕੀਤਾ ਆਪਣਾ','ਇਹ ਆਪਣੀ ਬਣਾਈ ਰਚਨਾ ਵੇਖਣ ਦੀ ਗੱਲ ਹੈ।')),
        ask('application','ਕਿਹੜੇ ਖ਼ਿਆਲ ਵਿੱਚ ਬੇਨਤੀ ਹੁਕਮ ਬਣ ਗਈ?','must',
          option('hope','“ਆਸ ਹੈ ਮਿਲ ਜਾਏਗਾ। ਪੁੱਛ ਲਵਾਂ ਫ਼ੈਸਲਾ ਕਦੋਂ ਹੋਵੇਗਾ।”','ਆਸ ਤੇ ਕੰਮ ਦਾ ਸਵਾਲ ਇਕੱਠੇ ਰਹਿ ਸਕਦੇ ਹਨ।'),
          option('must','“ਮੇਰੇ ਨੇਮ ਬਦਲੇ ਪ੍ਰਭੂ ਨੂੰ ਇਹ ਨਤੀਜਾ ਦੇਣਾ ਪਏਗਾ।”','ਇਹਦੇ ਵਿੱਚ ਪ੍ਰਭੂ ਦੀ ਰਜ਼ਾ ਉੱਤੇ ਆਪਣਾ ਹੱਕ ਮੰਨ ਲਿਆ।'))
      ],
      recall:ask('recall','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਜਤਨ ਦੀ ਥਾਂ ਬਣੀ ਰਹਿੰਦੀ ਹੈ?','act',
        option('act','ਨਤੀਜੇ ਦਾ ਦਾਅਵਾ ਕੀਤੇ ਬਿਨਾਂ ਹੋਰ ਥਾਂ ਵੀ ਅਰਜ਼ੀ ਦਿਆਂ।','ਅਨਿਸ਼ਚਿਤਤਾ ਵਿੱਚ ਵੀ ਕਦਮ ਚੁੱਕ ਸਕਦੇ ਹਾਂ।'),
        option('stop','ਹੋਰ ਅਰਜ਼ੀ ਨਾ ਦਿਆਂ ਕਿਉਂਕਿ ਜਤਨ ਦੀ ਮਨਾਹੀ ਹੈ।','ਹੱਦ ਪ੍ਰਭੂ ਨੂੰ ਹੁਕਮ ਦੇਣ ਦੀ ਹੈ।')),
      reflection:'ਡੂੰਘੀ ਇੱਛਾ ਨੂੰ ਹੁਕਮ ਬਣਾਏ ਬਿਨਾਂ ਕਿਵੇਂ ਆਖੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'Whose will?',
      goal:'Connect the close of this pauri to the answer in pauri one.',
      misconception:'A person in charge can equate their wishes with divine will.',
      scene:'At a family meeting someone says, “As the eldest I’ve decided. Accepting my choice means accepting divine will.” You need to respond without closing the conversation.',
      explanation:'The pauri names the One as sovereign above sovereigns. Its last words, ਰਹਣੁ ਰਜਾਈ, recall walking in Hukam in pauri one. This orientation towards the One gives no relative the right to claim divine authority.',
      exercises:[
        ask('words','What response follows the image of sovereignty?','live',
          option('make','ਕਰਿ ਕਰਿ ਵੇਖੈ','This describes the Maker earlier.'),
          option('live','ਰਹਣੁ ਰਜਾਈ','Living in accord with the divine will closes the pauri.')),
        ask('application','Which reply distinguishes the two kinds of authority?','voice',
          option('voice','“Your experience matters. Can we hear everyone before deciding?”','Respect for experience can coexist with questioning the claim.'),
          option('eldest','“Being eldest makes your decision identical to divine will.”','Who is called sovereign above sovereigns here?'))
      ],
      recall:ask('recall','What from pauri one echoes here?','walk',
        option('silence','Remaining outwardly silent','Silence was one of the limits explored there.'),
        option('walk','Walking in accord with Hukam','The answer about walking returns here as a way of living.')),
      reflection:'When has respectful disagreement helped you listen more carefully?'
    },
    {
      stage:'adult',locale:'hi',
      title:'किसकी रज़ा?',
      goal:'इस पउड़ी के अंत को पहली के उत्तर से जोड़ें।',
      misconception:'जिसके हाथ में फ़ैसला है उसकी इच्छा ही प्रभु की रज़ा है।',
      scene:'परिवार की बैठक में कोई कहता है, “सबसे बड़ा हूँ। मैंने तय कर दिया। मेरी बात मानना प्रभु की रज़ा मानना है।” बातचीत जारी रखते हुए जवाब देना है।',
      explanation:'पउड़ी प्रभु को बादशाहों का बादशाह कहती है। अंत के ਰਹਣੁ ਰਜਾਈ से पहली पउड़ी में हुक्म में चलना याद आता है। प्रभु की ओर इस रुख़ से किसी रिश्तेदार को ईश्वरीय अधिकार नहीं मिलता।',
      exercises:[
        ask('words','बादशाही के चित्र के बाद कैसे रहने की बात है?','live',
          option('live','ਰਹਣੁ ਰਜਾਈ','प्रभु की रज़ा में रहने से पउड़ी पूरी होती है।'),
          option('make','ਕਰਿ ਕਰਿ ਵੇਖੈ','यह पहले रचने वाले का वर्णन है।')),
        ask('application','किस जवाब में दोनों अधिकारों का फ़र्क़ बना रहता है?','voice',
          option('eldest','“आप बड़े हैं तो आपका फ़ैसला ही प्रभु की रज़ा है।”','बादशाहों का बादशाह किसे कहा है?'),
          option('voice','“आपका अनुभव अहम है। फ़ैसले से पहले सबकी सुन लें?”','अनुभव का आदर और दावे पर सवाल साथ हो सकते हैं।'))
      ],
      recall:ask('recall','पहली पउड़ी की कौन सी बात यहाँ गूँजती है?','walk',
        option('walk','हुक्म में चलना।','चलने का उत्तर यहाँ जीने के ढंग में लौटता है।'),
        option('silence','बाहर से चुप रहना।','वहाँ चुप्पी की हद देखी थी।')),
      reflection:'आदर से असहमति जताने पर कब ज़्यादा ध्यान से सुन पाए?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਕਿਹਦੀ ਰਜ਼ਾ?',
      goal:'ਇਸ ਪਉੜੀ ਦੇ ਅੰਤ ਨੂੰ ਪਹਿਲੀ ਦੇ ਜਵਾਬ ਨਾਲ ਜੋੜੋ।',
      misconception:'ਜਿਹਦੇ ਹੱਥ ਫ਼ੈਸਲਾ ਹੈ ਉਹਦੀ ਇੱਛਾ ਹੀ ਪ੍ਰਭੂ ਦੀ ਰਜ਼ਾ ਹੈ।',
      scene:'ਪਰਿਵਾਰ ਦੀ ਬੈਠਕ ਵਿੱਚ ਕੋਈ ਆਖਦਾ ਹੈ, “ਸਭ ਤੋਂ ਵੱਡਾ ਹਾਂ। ਮੈਂ ਫ਼ੈਸਲਾ ਕਰ ਦਿੱਤਾ। ਮੇਰੀ ਗੱਲ ਮੰਨਣੀ ਪ੍ਰਭੂ ਦੀ ਰਜ਼ਾ ਮੰਨਣੀ ਹੈ।” ਗੱਲਬਾਤ ਜਾਰੀ ਰੱਖਦਿਆਂ ਜਵਾਬ ਦੇਣਾ ਹੈ।',
      explanation:'ਪਉੜੀ ਪ੍ਰਭੂ ਨੂੰ ਪਾਤਸ਼ਾਹਾਂ ਦਾ ਪਾਤਸ਼ਾਹ ਆਖਦੀ ਹੈ। ਅੰਤ ਦੇ ਰਹਣੁ ਰਜਾਈ ਤੋਂ ਪਹਿਲੀ ਪਉੜੀ ਵਿੱਚ ਹੁਕਮ ਵਿੱਚ ਤੁਰਨਾ ਚੇਤੇ ਆਉਂਦਾ ਹੈ। ਪ੍ਰਭੂ ਵੱਲ ਇਸ ਰੁਖ਼ ਨਾਲ ਕਿਸੇ ਰਿਸ਼ਤੇਦਾਰ ਨੂੰ ਰੱਬੀ ਅਧਿਕਾਰ ਨਹੀਂ ਮਿਲਦਾ।',
      exercises:[
        ask('words','ਪਾਤਸ਼ਾਹੀ ਦੇ ਚਿੱਤਰ ਮਗਰੋਂ ਕਿਵੇਂ ਰਹਿਣ ਦੀ ਗੱਲ ਹੈ?','live',
          option('make','ਕਰਿ ਕਰਿ ਵੇਖੈ','ਇਹ ਪਹਿਲਾਂ ਰਚਣ ਵਾਲੇ ਦਾ ਵਰਣਨ ਹੈ।'),
          option('live','ਰਹਣੁ ਰਜਾਈ','ਪ੍ਰਭੂ ਦੀ ਰਜ਼ਾ ਵਿੱਚ ਰਹਿਣ ਨਾਲ ਪਉੜੀ ਮੁੱਕਦੀ ਹੈ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਦੋਵੇਂ ਅਧਿਕਾਰਾਂ ਦਾ ਫ਼ਰਕ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ?','voice',
          option('voice','“ਤੁਹਾਡਾ ਤਜਰਬਾ ਅਹਿਮ ਹੈ। ਫ਼ੈਸਲੇ ਤੋਂ ਪਹਿਲਾਂ ਸਾਰਿਆਂ ਦੀ ਸੁਣ ਲਈਏ?”','ਤਜਰਬੇ ਦਾ ਆਦਰ ਤੇ ਦਾਅਵੇ ਉੱਤੇ ਸਵਾਲ ਇਕੱਠੇ ਹੋ ਸਕਦੇ ਹਨ।'),
          option('eldest','“ਤੁਸੀਂ ਵੱਡੇ ਹੋ ਤਾਂ ਤੁਹਾਡਾ ਫ਼ੈਸਲਾ ਹੀ ਪ੍ਰਭੂ ਦੀ ਰਜ਼ਾ ਹੈ।”','ਪਾਤਸ਼ਾਹਾਂ ਦਾ ਪਾਤਸ਼ਾਹ ਕਿਹਨੂੰ ਆਖਿਆ ਹੈ?'))
      ],
      recall:ask('recall','ਪਹਿਲੀ ਪਉੜੀ ਦੀ ਕਿਹੜੀ ਗੱਲ ਇੱਥੇ ਗੂੰਜਦੀ ਹੈ?','walk',
        option('silence','ਬਾਹਰੋਂ ਚੁੱਪ ਰਹਿਣਾ।','ਉੱਥੇ ਚੁੱਪ ਦੀ ਹੱਦ ਵੇਖੀ ਸੀ।'),
        option('walk','ਹੁਕਮ ਵਿੱਚ ਤੁਰਨਾ।','ਤੁਰਨ ਦਾ ਜਵਾਬ ਇੱਥੇ ਜਿਊਣ ਦੇ ਢੰਗ ਵਿੱਚ ਮੁੜਦਾ ਹੈ।')),
      reflection:'ਆਦਰ ਨਾਲ ਅਸਹਿਮਤੀ ਜਤਾਉਣ ਉੱਤੇ ਕਦੋਂ ਵੱਧ ਧਿਆਨ ਨਾਲ ਸੁਣ ਸਕੇ?'
    }
  ]
};
