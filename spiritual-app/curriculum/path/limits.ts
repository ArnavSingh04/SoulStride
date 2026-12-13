import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const limits:Objective = {
  id:'japji.1.limits', order:1, passageId:'japji.1', lineIds:['jp.005','jp.006','jp.007','jp.008'],
  author:'Guru Nanak Dev Ji', ang:1, prerequisites:['japji.time'],
  quote:`ਸੋਚੈ ਸੋਚਿ ਨ ਹੋਵਈ ਜੇ ਸੋਚੀ ਲਖ ਵਾਰ ॥
ਚੁਪੈ ਚੁਪ ਨ ਹੋਵਈ ਜੇ ਲਾਇ ਰਹਾ ਲਿਵ ਤਾਰ ॥
ਭੁਖਿਆ ਭੁਖ ਨ ਉਤਰੀ ਜੇ ਬੰਨਾ ਪੁਰੀਆ ਭਾਰ ॥
ਸਹਸ ਸਿਆਣਪਾ ਲਖ ਹੋਹਿ ਤ ਇਕ ਨ ਚਲੈ ਨਾਲਿ ॥`,
  variants:[
    {
      locale:'en', stage:'child',
      title:'A quiet mouth and a busy mind',
      goal:'Hear how quiet on the outside can feel different inside.',
      misconception:'Keeping my lips still always makes my mind still.',
      scene:'You and a friend play the quiet game. You win! Inside, you have been thinking, “Has she laughed yet? Am I winning?”',
      explanation:'In the first pauri, Guru Nanak Dev Ji asks us to look inside. We can do something many times, sit quietly, collect a lot or think of clever tricks. Our minds can still be busy. Listen for ਨ in each line.',
      exercises:[
        ask('words','Which words sound like the quiet game?','quiet',
          option('quiet','ਚੁਪੈ ਚੁਪ','You heard quiet twice. Read on to ਨ ਹੋਵਈ. Is it quiet inside too?'),
          option('hunger','ਭੁਖਿਆ ਭੁਖ','This pair is about hunger. Look for ਚੁਪ.')),
        ask('reading','What did winning the game show?','lips',
          option('both','My lips and my thoughts were both still.','Your friend heard no sound. What question kept running through your mind?'),
          option('lips','My lips were still. My thoughts kept racing.','You spotted the difference. A quiet moment can help even if thoughts keep coming.'))
      ],
      recall:ask('recall','You have a whole box of stickers and still want one more. Which line does that sound like?','hunger',
        option('hunger','ਭੁਖਿਆ ਭੁਖ ਨ ਉਤਰੀ','A full box can still leave you wanting more.'),
        option('quiet','ਚੁਪੈ ਚੁਪ ਨ ਹੋਵਈ','That was the quiet game. Look for the word about hunger.')),
      reflection:'Next time the room goes quiet, what do you notice inside?'
    },
    {
      locale:'hi', stage:'child',
      title:'मुँह चुप, मन में कितनी बातें',
      goal:'बाहर की चुप्पी और मन की शांति का फ़र्क़ सुनो।',
      misconception:'होंठ बंद किए तो मन भी चुप हो गया।',
      scene:'तुम और तुम्हारी सहेली चुप रहने का खेल खेलते हो। जीत तुम्हारी हुई! मन में बस यही चल रहा था, “उसे हँसी आई क्या? मैं जीत रहा हूँ क्या?”',
      explanation:'पहली पौड़ी में गुरु नानक देव जी हमें अपने भीतर झाँकना सिखाते हैं। कोई काम बार-बार करें, चुप बैठें, ढेर सारी चीज़ें जोड़ लें या खूब तरकीबें सोचें। फिर भी मन में हलचल रह सकती है। हर पंक्ति में ਨ सुनो।',
      exercises:[
        ask('words','किन शब्दों से चुप रहने का खेल याद आता है?','quiet',
          option('hunger','ਭੁਖਿਆ ਭੁਖ','यहाँ भूख की बात है। ਚੁਪ ढूँढ़ो।'),
          option('quiet','ਚੁਪੈ ਚੁਪ','चुप की आवाज़ दो बार आई। आगे ਨ ਹੋਵਈ पढ़ो। क्या मन भी चुप है?')),
        ask('reading','खेल जीतने से क्या पता चला?','lips',
          option('lips','होंठ बंद थे। मन में सवाल दौड़ रहे थे।','तुमने फ़र्क़ पकड़ लिया। मन में बातें चलें तब भी चुप बैठने से थोड़ी मदद मिल सकती है।'),
          option('both','होंठ भी चुप थे और मन भी।','सहेली को कुछ सुनाई नहीं दिया। पर तुम्हारे मन में कौन सा सवाल घूम रहा था?'))
      ],
      recall:ask('recall','डिब्बा स्टिकरों से भरा है, फिर भी एक और चाहिए। कौन सी पंक्ति याद आई?','hunger',
        option('quiet','ਚੁਪੈ ਚੁਪ ਨ ਹੋਵਈ','यह तो चुप रहने का खेल था। भूख वाला शब्द देखो।'),
        option('hunger','ਭੁਖਿਆ ਭੁਖ ਨ ਉਤਰੀ','डिब्बा भर गया। मन अब भी और माँग रहा है।')),
      reflection:'अगली बार कमरे में चुप्पी हो तो सुनना, मन में क्या चल रहा है?'
    },
    {
      locale:'pa', stage:'child',
      title:'ਮੂੰਹ ਚੁੱਪ, ਮਨ ਵਿੱਚ ਕਿੰਨੀਆਂ ਗੱਲਾਂ',
      goal:'ਬਾਹਰ ਦੀ ਚੁੱਪ ਤੇ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਦਾ ਫ਼ਰਕ ਸੁਣੋ।',
      misconception:'ਬੁੱਲ੍ਹ ਬੰਦ ਕੀਤੇ ਤਾਂ ਮਨ ਵੀ ਚੁੱਪ ਹੋ ਗਿਆ।',
      scene:'ਤੂੰ ਤੇ ਤੇਰਾ ਦੋਸਤ ਚੁੱਪ ਰਹਿਣ ਦੀ ਖੇਡ ਖੇਡਦੇ ਹੋ। ਤੂੰ ਜਿੱਤ ਗਿਆ! ਮਨ ਵਿੱਚ ਇਹੀ ਚੱਲ ਰਿਹਾ ਸੀ, “ਉਹਨੂੰ ਹਾਸਾ ਆਇਆ ਕਿ ਨਹੀਂ? ਮੈਂ ਜਿੱਤ ਰਿਹਾ ਹਾਂ?”',
      explanation:'ਪਹਿਲੀ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਾਨੂੰ ਆਪਣੇ ਅੰਦਰ ਝਾਤੀ ਮਾਰਨੀ ਸਿਖਾਉਂਦੇ ਹਨ। ਕੋਈ ਕੰਮ ਮੁੜ-ਮੁੜ ਕਰੀਏ, ਚੁੱਪ ਬੈਠੀਏ, ਢੇਰ ਚੀਜ਼ਾਂ ਜੋੜ ਲਈਏ ਜਾਂ ਬੜੀਆਂ ਜੁਗਤਾਂ ਸੋਚੀਏ। ਫੇਰ ਵੀ ਮਨ ਵਿੱਚ ਹਲਚਲ ਰਹਿ ਸਕਦੀ ਹੈ। ਹਰ ਪੰਕਤੀ ਵਿੱਚ ਨ ਸੁਣ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਸੁਣ ਕੇ ਖੇਡ ਚੇਤੇ ਆਉਂਦੀ ਹੈ?','quiet',
          option('quiet','ਚੁਪੈ ਚੁਪ','ਚੁੱਪ ਦੀ ਆਵਾਜ਼ ਦੋ ਵਾਰ ਆਈ। ਅੱਗੇ ਨ ਹੋਵਈ ਪੜ੍ਹ। ਕੀ ਮਨ ਵੀ ਚੁੱਪ ਹੈ?'),
          option('hunger','ਭੁਖਿਆ ਭੁਖ','ਇੱਥੇ ਭੁੱਖ ਦੀ ਗੱਲ ਹੈ। ਚੁਪ ਲੱਭ।')),
        ask('reading','ਖੇਡ ਜਿੱਤ ਕੇ ਕੀ ਪਤਾ ਲੱਗਾ?','lips',
          option('lips','ਬੁੱਲ੍ਹ ਬੰਦ ਸਨ। ਮਨ ਵਿੱਚ ਸਵਾਲ ਦੌੜ ਰਹੇ ਸਨ।','ਤੂੰ ਫ਼ਰਕ ਲੱਭ ਲਿਆ। ਮਨ ਵਿੱਚ ਗੱਲਾਂ ਚੱਲਣ ਤਾਂ ਵੀ ਚੁੱਪ ਬੈਠਣ ਨਾਲ ਕੁਝ ਮਦਦ ਮਿਲ ਸਕਦੀ ਹੈ।'),
          option('both','ਬੁੱਲ੍ਹ ਵੀ ਚੁੱਪ ਸਨ ਤੇ ਮਨ ਵੀ।','ਦੋਸਤ ਨੂੰ ਕੁਝ ਨਹੀਂ ਸੁਣਿਆ। ਪਰ ਤੇਰੇ ਮਨ ਵਿੱਚ ਕਿਹੜਾ ਸਵਾਲ ਘੁੰਮ ਰਿਹਾ ਸੀ?'))
      ],
      recall:ask('recall','ਡੱਬਾ ਸਟਿੱਕਰਾਂ ਨਾਲ ਭਰ ਗਿਆ। ਅਜੇ ਵੀ ਇੱਕ ਹੋਰ ਚਾਹੀਦਾ ਹੈ। ਕਿਹੜੀ ਪੰਕਤੀ ਚੇਤੇ ਆਈ?','hunger',
        option('quiet','ਚੁਪੈ ਚੁਪ ਨ ਹੋਵਈ','ਇਹ ਤਾਂ ਚੁੱਪ ਰਹਿਣ ਦੀ ਖੇਡ ਸੀ। ਭੁੱਖ ਵਾਲਾ ਸ਼ਬਦ ਲੱਭ।'),
        option('hunger','ਭੁਖਿਆ ਭੁਖ ਨ ਉਤਰੀ','ਡੱਬਾ ਭਰ ਗਿਆ। ਮਨ ਅਜੇ ਵੀ ਹੋਰ ਮੰਗਦਾ ਹੈ।')),
      reflection:'ਅਗਲੀ ਵਾਰ ਕਮਰੇ ਵਿੱਚ ਚੁੱਪ ਹੋਵੇ ਤਾਂ ਸੁਣੀਂ, ਮਨ ਵਿੱਚ ਕੀ ਚੱਲ ਰਿਹਾ ਹੈ?'
    },
    {
      locale:'en', stage:'teen',
      title:'One more badge',
      goal:'Connect the image of hunger with the repeated ਨ.',
      misconception:'If I collect enough rewards, wanting more will automatically stop.',
      scene:'You finally earn the last badge in a game. A new season starts at midnight. At breakfast you’re already checking what you need for the next badge.',
      explanation:'In Japji Sahib’s first pauri, each of these lines has a ਨ. Even vast repetition, silence, great stores and clever plans can fall short. Guru Nanak Dev Ji pictures a hunger that heaps of things cannot satisfy. What do you hear in that image?',
      exercises:[
        ask('words','Which phrase describes the wanting that survived the win?','hunger',
          option('many','ਲਖ ਵਾਰ','This shows how many times. Which words say a hunger still remains?'),
          option('hunger','ਭੁਖ ਨ ਉਤਰੀ','The hunger hasn’t gone away. The full collection helps you picture that feeling.')),
        ask('application','A teammate asks whether the badge was worth it. Which answer fits this reading?','enjoy',
          option('stop','“I still want another, so there was no point playing.”','You may have enjoyed plenty about playing. The question is what collecting could settle.'),
          option('more','“I’ll know once I finish a second season.”','Another season might be fun. What did finishing this one already show you?'),
          option('enjoy','“The win felt great. I expected it to end the chase too.”','You can value the win and question the promise you attached to it.'))
      ],
      recall:ask('recall','A classmate never speaks during study time but rehearses an argument inside. What pattern returns?','outside',
        option('outside','An outward achievement can leave the inner struggle untouched.','The quiet room echoes ਚੁਪੈ ਚੁਪ. The struggle can still be there.'),
        option('more','A longer study period always settles the argument.','Time can help. The repeated ਨ asks you to question a guarantee.')),
      reflection:'What do you enjoy about playing before the score appears?'
    },
    {
      locale:'hi', stage:'teen',
      title:'बस एक बैज और',
      goal:'भूख की तस्वीर को बार-बार आते ਨ से जोड़ो।',
      misconception:'काफ़ी इनाम जमा हो गए तो और पाने की चाह अपने आप चली जाएगी।',
      scene:'गेम में आख़िरी बैज मिल ही गया। आधी रात को नया सीज़न शुरू हुआ। नाश्ते पर ही तुम देखने लगे कि अगला बैज कैसे मिलेगा।',
      explanation:'जपुजी साहिब की पहली पौड़ी की इन चारों पंक्तियों में ਨ है। लाख बार कुछ करना, चुप रहना, ढेरों चीज़ें जोड़ना, बड़ी चतुराई दिखाना भी कम पड़ सकता है। गुरु नानक देव जी ऐसी भूख की बात करते हैं जो ढेर लग जाने पर भी नहीं मिटती।',
      exercises:[
        ask('words','जीतने के बाद भी चाह बाक़ी रही। किन शब्दों में यह बात सुनाई देती है?','hunger',
          option('hunger','ਭੁਖ ਨ ਉਤਰੀ','भूख अभी गई नहीं। सारे बैज मिल जाने पर भी ऐसी चाह रह सकती है।'),
          option('many','ਲਖ ਵਾਰ','इससे गिनती का पता चलता है। भूख बाक़ी रहने की बात कहाँ है?')),
        ask('application','साथी ने पूछा, “बैज पाकर क्या मिला?” कौन सा जवाब इस पढ़ाई से मेल खाता है?','enjoy',
          option('enjoy','“जीतकर मज़ा आया। लगा था कि अब और पाने की दौड़ भी थम जाएगी।”','जीत की ख़ुशी अपनी जगह है। तुमने पहचाना कि उससे एक और उम्मीद भी थी।'),
          option('stop','“अभी भी एक और चाहिए। फिर खेलने का क्या फ़ायदा हुआ?”','खेलने में बहुत कुछ अच्छा लगा होगा। सवाल यह है कि चीज़ें जोड़ने से कौन सी चाह मिटेगी।'),
          option('more','“दूसरा सीज़न पूरा करके पता चलेगा।”','अगला सीज़न भी मज़ेदार हो सकता है। पहले वाले से अभी क्या सीख मिली?'))
      ],
      recall:ask('recall','एक साथी पढ़ाई के वक़्त चुप है। मन में बहस चल रही है। कौन सी बात फिर दिखी?','outside',
        option('more','ज़्यादा देर पढ़ेगा तो बहस ज़रूर थम जाएगी।','वक़्त से मदद मिल सकती है। बार-बार आता ਨ इस पक्के दावे पर सवाल उठाता है।'),
        option('outside','बाहर से कुछ हासिल हो जाए तो भी मन की उलझन रह सकती है।','कमरे की चुप्पी से ਚੁਪੈ ਚੁਪ याद आता है। अंदर हलचल अभी हो सकती है।')),
      reflection:'स्कोर दिखने से पहले खेल में तुम्हें किस बात का मज़ा आता है?'
    },
    {
      locale:'pa', stage:'teen',
      title:'ਬਸ ਇੱਕ ਬੈਜ ਹੋਰ',
      goal:'ਭੁੱਖ ਦੀ ਤਸਵੀਰ ਨੂੰ ਮੁੜ-ਮੁੜ ਆਉਂਦੇ ਨ ਨਾਲ ਜੋੜੋ।',
      misconception:'ਬਥੇਰੇ ਇਨਾਮ ਜੁੜ ਗਏ ਤਾਂ ਹੋਰ ਲੈਣ ਦੀ ਚਾਹ ਆਪੇ ਮੁੱਕ ਜਾਵੇਗੀ।',
      scene:'ਗੇਮ ਵਿੱਚ ਅਖ਼ੀਰਲਾ ਬੈਜ ਮਿਲ ਹੀ ਗਿਆ। ਅੱਧੀ ਰਾਤ ਨੂੰ ਨਵਾਂ ਸੀਜ਼ਨ ਸ਼ੁਰੂ ਹੋਇਆ। ਸਵੇਰੇ ਨਾਸ਼ਤੇ ਵੇਲੇ ਹੀ ਤੂੰ ਵੇਖਣ ਲੱਗ ਪਿਆ ਕਿ ਅਗਲਾ ਬੈਜ ਕਿਵੇਂ ਮਿਲੇਗਾ।',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਪਹਿਲੀ ਪਉੜੀ ਦੀਆਂ ਇਨ੍ਹਾਂ ਚਾਰਾਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਨ ਹੈ। ਕੋਈ ਕੰਮ ਲੱਖ ਵਾਰ ਕਰਨਾ, ਚੁੱਪ ਰਹਿਣਾ, ਢੇਰਾਂ ਚੀਜ਼ਾਂ ਜੋੜਨੀਆਂ ਤੇ ਸਿਆਣਪਾਂ ਵਿਖਾਉਣੀਆਂ ਵੀ ਘੱਟ ਪੈ ਸਕਦੀਆਂ ਹਨ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਉਸ ਭੁੱਖ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਢੇਰ ਲੱਗਿਆਂ ਵੀ ਨਹੀਂ ਲਹਿੰਦੀ।',
      exercises:[
        ask('words','ਜਿੱਤ ਕੇ ਵੀ ਚਾਹ ਰਹਿ ਗਈ। ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਇਹ ਗੱਲ ਸੁਣਦੀ ਹੈ?','hunger',
          option('many','ਲਖ ਵਾਰ','ਇਸ ਤੋਂ ਗਿਣਤੀ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਭੁੱਖ ਰਹਿ ਜਾਣ ਦੀ ਗੱਲ ਕਿੱਥੇ ਹੈ?'),
          option('hunger','ਭੁਖ ਨ ਉਤਰੀ','ਭੁੱਖ ਅਜੇ ਲੱਥੀ ਨਹੀਂ। ਸਾਰੇ ਬੈਜ ਮਿਲ ਜਾਣ ’ਤੇ ਵੀ ਅਜਿਹੀ ਚਾਹ ਰਹਿ ਸਕਦੀ ਹੈ।')),
        ask('application','ਸਾਥੀ ਨੇ ਪੁੱਛਿਆ, “ਬੈਜ ਲੈ ਕੇ ਕੀ ਖੱਟਿਆ?” ਕਿਹੜਾ ਜਵਾਬ ਪੰਕਤੀ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ?','enjoy',
          option('more','“ਦੂਜਾ ਸੀਜ਼ਨ ਪੂਰਾ ਕਰ ਕੇ ਪਤਾ ਲੱਗੇਗਾ।”','ਅਗਲਾ ਸੀਜ਼ਨ ਵੀ ਮਜ਼ੇਦਾਰ ਹੋ ਸਕਦਾ ਹੈ। ਪਹਿਲੇ ਤੋਂ ਹੁਣੇ ਕੀ ਪਤਾ ਲੱਗਾ?'),
          option('enjoy','“ਜਿੱਤ ਕੇ ਸੁਆਦ ਆ ਗਿਆ। ਲੱਗਦਾ ਸੀ ਹੁਣ ਹੋਰ ਲੈਣ ਦੀ ਦੌੜ ਵੀ ਮੁੱਕ ਜਾਵੇਗੀ।”','ਜਿੱਤ ਦੀ ਖ਼ੁਸ਼ੀ ਆਪਣੀ ਥਾਂ ਹੈ। ਤੂੰ ਪਛਾਣਿਆ ਕਿ ਇਸ ਤੋਂ ਇੱਕ ਹੋਰ ਆਸ ਵੀ ਸੀ।'),
          option('stop','“ਅਜੇ ਵੀ ਇੱਕ ਹੋਰ ਚਾਹੀਦਾ ਹੈ। ਫੇਰ ਖੇਡਣ ਦਾ ਕੀ ਫ਼ਾਇਦਾ ਹੋਇਆ?”','ਖੇਡਣ ਵਿੱਚ ਬੜਾ ਕੁਝ ਚੰਗਾ ਲੱਗਿਆ ਹੋਵੇਗਾ। ਸਵਾਲ ਇਹ ਹੈ ਕਿ ਚੀਜ਼ਾਂ ਜੋੜਿਆਂ ਕਿਹੜੀ ਚਾਹ ਮੁੱਕੇਗੀ।'))
      ],
      recall:ask('recall','ਇੱਕ ਸਾਥੀ ਪੜ੍ਹਨ ਵੇਲੇ ਚੁੱਪ ਹੈ। ਮਨ ਵਿੱਚ ਬਹਿਸ ਚੱਲ ਰਹੀ ਹੈ। ਕਿਹੜੀ ਗੱਲ ਫੇਰ ਦਿਸੀ?','outside',
        option('outside','ਬਾਹਰੋਂ ਕੁਝ ਹਾਸਲ ਕਰ ਕੇ ਵੀ ਅੰਦਰ ਦੀ ਉਲਝਣ ਰਹਿ ਸਕਦੀ ਹੈ।','ਕਮਰੇ ਦੀ ਚੁੱਪ ਤੋਂ ਚੁਪੈ ਚੁਪ ਚੇਤੇ ਆਉਂਦਾ ਹੈ। ਅੰਦਰ ਅਜੇ ਹਲਚਲ ਹੋ ਸਕਦੀ ਹੈ।'),
        option('more','ਬਹੁਤੀ ਦੇਰ ਪੜ੍ਹੇਗਾ ਤਾਂ ਬਹਿਸ ਜ਼ਰੂਰ ਮੁੱਕ ਜਾਵੇਗੀ।','ਸਮੇਂ ਨਾਲ ਮਦਦ ਮਿਲ ਸਕਦੀ ਹੈ। ਮੁੜ-ਮੁੜ ਆਉਂਦਾ ਨ ਇਸ ਪੱਕੇ ਦਾਅਵੇ ’ਤੇ ਸਵਾਲ ਚੁੱਕਦਾ ਹੈ।')),
      reflection:'ਸਕੋਰ ਦਿਸਣ ਤੋਂ ਪਹਿਲਾਂ ਖੇਡ ਵਿੱਚ ਤੈਨੂੰ ਕਿਹੜੀ ਗੱਲ ਦਾ ਮਜ਼ਾ ਆਉਂਦਾ ਹੈ?'
    },
    {
      locale:'en', stage:'young',
      title:'Two margins, one question',
      goal:'Find the pattern that holds across different readings of ਸੋਚੈ.',
      misconception:'Disagreement about one word means there is nothing we can learn together.',
      scene:'At a reading circle one notebook says “washing” beside ਸੋਚੈ. Yours says “thinking”. The group has ten minutes left. What could you look for together?',
      explanation:'Readers differ on whether the opening image concerns outward cleansing or thought. Follow the recurring ਨ. Even immense repetition, silence, possessions and cleverness cannot by themselves make us truthful. Guru Nanak Dev Ji then asks how we can become truthful.',
      exercises:[
        ask('words','Which phrase marks the scale of repetition in either reading?','repeated',
          option('one','ਤ ਇਕ','Here the fourth line comes down to one. Find the count in the first.'),
          option('repeated','ਲਖ ਵਾਰ','A hundred thousand times. Both readers can hear the force of that number.')),
        ask('reading','Which note can both readers support from the four lines?','limits',
          option('limits','“Look at the ਨ in each line. Doing more of a thing has limits.”','You have identified a pattern in the wording while leaving room to investigate the first word.'),
          option('equate','“Both notes must mean exactly the same thing.”','Agreeing on a pattern still leaves two different readings of the image.'),
          option('dismiss','“There’s little point in any sort of study.”','The fourth line challenges reliance on cleverness. It leaves room for careful reading.'))
      ],
      recall:ask('recall','A housemate counts silent minutes as proof of inner calm. Which pair could reopen the question?','silence',
        option('hunger','ਭੁਖਿਆ ਭੁਖ','The hunger image helps with wanting more. Which pair speaks directly to silence?'),
        option('silence','ਚੁਪੈ ਚੁਪ','Reading on to ਨ ਹੋਵਈ invites a distinction between keeping silent and being still within.')),
      reflection:'Which word would you want to return to with another reader?'
    },
    {
      locale:'hi', stage:'young',
      title:'दो हाशिए, एक सवाल',
      goal:'ਸੋਚੈ के अलग अर्थ पढ़कर भी चारों पंक्तियों में एक सिलसिला पहचानें।',
      misconception:'एक शब्द पर राय अलग हो तो हम साथ कुछ नहीं सीख सकते।',
      scene:'पाठ की बैठक में किसी की कॉपी में ਸੋਚੈ के पास “स्नान” लिखा है। आपकी कॉपी में “सोचना” है। दस मिनट बचे हैं। साथ मिलकर क्या देख सकते हैं?',
      explanation:'पहली पंक्ति को कुछ पाठक शरीर की सफ़ाई से जोड़ते हैं, कुछ सोच-विचार से। बार-बार आते ਨ पर ध्यान दें। लाख बार दोहराना, चुप्पी, धन और चतुराई अपने आप हमें सच्चा नहीं बनाते। आगे गुरु नानक देव जी पूछते हैं कि सच्चा कैसे हुआ जाए।',
      exercises:[
        ask('words','दोनों अर्थों में दोहराने की गिनती किन शब्दों से पता चलती है?','repeated',
          option('repeated','ਲਖ ਵਾਰ','लाख बार। दोनों पाठक इस बड़ी गिनती का असर सुन सकते हैं।'),
          option('one','ਤ ਇਕ','चौथी पंक्ति में बात एक तक आती है। पहली में गिनती ढूँढ़ें।')),
        ask('reading','चारों पंक्तियों को देखकर कौन सी बात दोनों साथ लिख सकते हैं?','limits',
          option('equate','“दोनों हाशियों का मतलब बिल्कुल एक ही होगा।”','चारों पंक्तियों का मेल समझकर भी पहले शब्द के दो अर्थ सामने रहते हैं।'),
          option('limits','“हर पंक्ति का ਨ देखें। किसी काम की मात्रा बढ़ाने की भी एक सीमा है।”','आपने शब्दों का सिलसिला पहचाना और पहले शब्द की जाँच के लिए जगह भी छोड़ी।'),
          option('dismiss','“किसी तरह की पढ़ाई का ख़ास फ़ायदा नहीं।”','चौथी पंक्ति में अपनी चतुराई पर भरोसे का सवाल है। ध्यान से पढ़ने की जगह अब भी है।'))
      ],
      recall:ask('recall','साथी चुप बिताए मिनटों से मन की शांति मापता है। कौन से दो शब्द फिर से सवाल उठाएँगे?','silence',
        option('silence','ਚੁਪੈ ਚੁਪ','आगे ਨ ਹੋਵਈ पढ़ें। चुप रहने और मन शांत होने का फ़र्क़ दिखता है।'),
        option('hunger','ਭੁਖਿਆ ਭੁਖ','भूख से और पाने की चाह समझ आती है। चुप्पी की सीधी बात कहाँ है?')),
      reflection:'किस शब्द पर आप किसी दूसरे पाठक के साथ फिर लौटना चाहेंगे?'
    },
    {
      locale:'pa', stage:'young',
      title:'ਦੋ ਹਾਸ਼ੀਏ, ਇੱਕ ਸਵਾਲ',
      goal:'ਸੋਚੈ ਦੇ ਵੱਖਰੇ ਅਰਥ ਪੜ੍ਹ ਕੇ ਵੀ ਚਾਰਾਂ ਪੰਕਤੀਆਂ ਦੀ ਸਾਂਝ ਪਛਾਣੋ।',
      misconception:'ਇੱਕ ਸ਼ਬਦ ਬਾਰੇ ਰਾਇ ਵੱਖਰੀ ਹੋਵੇ ਤਾਂ ਅਸੀਂ ਰਲ ਕੇ ਕੁਝ ਨਹੀਂ ਸਿੱਖ ਸਕਦੇ।',
      scene:'ਰਲ ਕੇ ਪਾਠ ਪੜ੍ਹਦਿਆਂ ਤੁਸੀਂ ਵੇਖਿਆ ਕਿ ਇੱਕ ਕਾਪੀ ਵਿੱਚ ਸੋਚੈ ਕੋਲ “ਇਸ਼ਨਾਨ” ਲਿਖਿਆ ਹੈ। ਤੁਹਾਡੀ ਕਾਪੀ ਵਿੱਚ “ਸੋਚਣਾ” ਹੈ। ਦਸ ਮਿੰਟ ਰਹਿੰਦੇ ਹਨ। ਰਲ ਕੇ ਕੀ ਵੇਖ ਸਕਦੇ ਹੋ?',
      explanation:'ਪਹਿਲੀ ਪੰਕਤੀ ਨੂੰ ਕੁਝ ਪਾਠਕ ਸਰੀਰ ਦੀ ਸੁੱਚ ਨਾਲ ਜੋੜਦੇ ਹਨ ਤੇ ਕੁਝ ਸੋਚ-ਵਿਚਾਰ ਨਾਲ। ਮੁੜ-ਮੁੜ ਆਉਂਦੇ ਨ ਵੱਲ ਧਿਆਨ ਦਿਓ। ਲੱਖ ਵਾਰ ਦੁਹਰਾਉਣਾ, ਚੁੱਪ, ਧਨ ਤੇ ਸਿਆਣਪਾਂ ਆਪਣੇ ਆਪ ਸਾਨੂੰ ਸਚਿਆਰ ਨਹੀਂ ਬਣਾਉਂਦੀਆਂ। ਅੱਗੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪੁੱਛਦੇ ਹਨ ਕਿ ਸਚਿਆਰ ਕਿਵੇਂ ਬਣੀਏ।',
      exercises:[
        ask('words','ਦੋਹਾਂ ਅਰਥਾਂ ਵਿੱਚ ਦੁਹਰਾਉਣ ਦੀ ਗਿਣਤੀ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਤੋਂ ਪਤਾ ਲੱਗਦੀ ਹੈ?','repeated',
          option('repeated','ਲਖ ਵਾਰ','ਲੱਖ ਵਾਰ। ਦੋਵੇਂ ਪਾਠਕ ਏਡੀ ਵੱਡੀ ਗਿਣਤੀ ਦਾ ਅਸਰ ਸੁਣ ਸਕਦੇ ਹਨ।'),
          option('one','ਤ ਇਕ','ਚੌਥੀ ਪੰਕਤੀ ਵਿੱਚ ਗੱਲ ਇੱਕ ਤੱਕ ਆਉਂਦੀ ਹੈ। ਪਹਿਲੀ ਵਿੱਚ ਗਿਣਤੀ ਲੱਭੋ।')),
        ask('reading','ਚਾਰਾਂ ਪੰਕਤੀਆਂ ਨੂੰ ਵੇਖ ਕੇ ਕਿਹੜੀ ਗੱਲ ਦੋਵੇਂ ਰਲ ਕੇ ਲਿਖ ਸਕਦੇ ਹਨ?','limits',
          option('dismiss','“ਕਿਸੇ ਵੀ ਤਰ੍ਹਾਂ ਦੀ ਪੜ੍ਹਾਈ ਦਾ ਖ਼ਾਸ ਫ਼ਾਇਦਾ ਨਹੀਂ।”','ਚੌਥੀ ਪੰਕਤੀ ਆਪਣੀ ਚਤੁਰਾਈ ਉੱਤੇ ਭਰੋਸੇ ਦੀ ਗੱਲ ਛੇੜਦੀ ਹੈ। ਧਿਆਨ ਨਾਲ ਪੜ੍ਹਨ ਲਈ ਥਾਂ ਅਜੇ ਵੀ ਹੈ।'),
          option('equate','“ਦੋਹਾਂ ਹਾਸ਼ੀਆਂ ਦਾ ਮਤਲਬ ਹੂਬਹੂ ਇੱਕੋ ਹੋਵੇਗਾ।”','ਚਾਰਾਂ ਪੰਕਤੀਆਂ ਦੀ ਸਾਂਝ ਸਮਝ ਕੇ ਵੀ ਪਹਿਲੇ ਸ਼ਬਦ ਦੇ ਦੋ ਅਰਥ ਸਾਹਮਣੇ ਰਹਿੰਦੇ ਹਨ।'),
          option('limits','“ਹਰ ਪੰਕਤੀ ਦਾ ਨ ਵੇਖੋ। ਕਿਸੇ ਕੰਮ ਦੀ ਮਾਤਰਾ ਵਧਾਉਣ ਦੀ ਵੀ ਹੱਦ ਹੈ।”','ਤੁਸੀਂ ਸ਼ਬਦਾਂ ਦੀ ਸਾਂਝ ਪਛਾਣੀ ਤੇ ਪਹਿਲੇ ਸ਼ਬਦ ਦੀ ਪੜਤਾਲ ਲਈ ਥਾਂ ਵੀ ਛੱਡੀ।'))
      ],
      recall:ask('recall','ਸਾਥੀ ਚੁੱਪ ਬਿਤਾਏ ਮਿੰਟਾਂ ਨਾਲ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਮਾਪਦਾ ਹੈ। ਕਿਹੜੇ ਦੋ ਸ਼ਬਦ ਫੇਰ ਸਵਾਲ ਚੁੱਕਣਗੇ?','silence',
        option('hunger','ਭੁਖਿਆ ਭੁਖ','ਭੁੱਖ ਤੋਂ ਹੋਰ ਲੈਣ ਦੀ ਚਾਹ ਸਮਝ ਆਉਂਦੀ ਹੈ। ਚੁੱਪ ਦੀ ਸਿੱਧੀ ਗੱਲ ਕਿੱਥੇ ਹੈ?'),
        option('silence','ਚੁਪੈ ਚੁਪ','ਅੱਗੇ ਨ ਹੋਵਈ ਪੜ੍ਹੋ। ਚੁੱਪ ਰਹਿਣ ਤੇ ਮਨ ਸ਼ਾਂਤ ਹੋਣ ਦਾ ਫ਼ਰਕ ਦਿਸਦਾ ਹੈ।')),
      reflection:'ਕਿਹੜੇ ਸ਼ਬਦ ਵੱਲ ਤੁਸੀਂ ਕਿਸੇ ਹੋਰ ਪਾਠਕ ਨਾਲ ਮੁੜਨਾ ਚਾਹੋਗੇ?'
    },
    {
      locale:'en', stage:'adult',
      title:'A spreadsheet for every possibility',
      goal:'Notice the limits of clever arrangements without dismissing practical planning.',
      misconception:'If cleverness falls short, planning is a waste of time.',
      scene:'You’ve made three rosters for the community kitchen. Every slot is covered. You’re still hoping somebody will notice how indispensable you’ve become.',
      explanation:'In the first pauri, Guru Nanak Dev Ji tests our confidence in repetition, silence, abundance and cleverness. Listen to the move from thousands of clever devices to not even one going with us. The kitchen needs a roster. What can a roster do about a hunger for praise?',
      exercises:[
        ask('words','Which phrase brings that large count down to one?','one',
          option('one','ਤ ਇਕ ਨ ਚਲੈ ਨਾਲਿ','The count narrows sharply here. A store of clever ideas has a limit.'),
          option('many','ਸਹਸ ਸਿਆਣਪਾ','Here the number is still in the thousands. Read to the end.')),
        ask('application','Which question gets closest to the challenge of this pauri?','depend',
          option('delegate','Would a fourth roster make us more efficient?','Useful for the kitchen. It leaves your wish for recognition unexplored.'),
          option('depend','What am I expecting good planning to settle inside me?','You can keep a useful plan and examine the longing that survived its success.'))
      ],
      recall:ask('recall','A committee has built up a large reserve but still wants more. Which image would you revisit?','hunger',
        option('hunger','Hunger in the midst of abundance.','ਭੁਖ ਨ ਉਤਰੀ opens the question of what would ever feel like enough.'),
        option('quiet','Silence in a quiet room.','Silence is another image in the pauri. Here the growing store is the clue.')),
      reflection:'When has a job been finished while your need for recognition stayed with you?'
    },
    {
      locale:'hi', stage:'adult',
      title:'हर संभावना का हिसाब',
      goal:'योजना की ज़रूरत समझते हुए भी अपनी चतुराई की सीमा पहचानें।',
      misconception:'चतुराई कम पड़ती है तो योजना बनाना बेकार है।',
      scene:'लंगर की सेवा के लिए आपने तीन बार ड्यूटी की सूची बनाई। अब हर पाली में लोग हैं। मन में फिर भी आस है कि कोई तो कहे, “आपके बिना हमारा काम कैसे चलता!”',
      explanation:'पहली पौड़ी में गुरु नानक देव जी दोहराने, चुप्पी, बहुतायत और अपनी चतुराई पर हमारे भरोसे को परखते हैं। हज़ारों चतुराइयों से बात यहाँ तक पहुँचती है कि एक भी साथ नहीं चलती। सूची से काम बँट गया। तारीफ़ की भूख का क्या हुआ?',
      exercises:[
        ask('words','इतनी बड़ी गिनती किस जगह एक तक आती है?','one',
          option('many','ਸਹਸ ਸਿਆਣਪਾ','अभी तो गिनती हज़ारों में है। अंत तक पढ़ें।'),
          option('one','ਤ ਇਕ ਨ ਚਲੈ ਨਾਲਿ','यहाँ गिनती अचानक घटती है। चतुराइयों के भंडार की भी एक सीमा है।')),
        ask('application','कौन सा सवाल इस पौड़ी की चुनौती के क़रीब है?','depend',
          option('depend','मैं अच्छी योजना से अपने मन की कौन सी चाह मिटाना चाहता हूँ?','काम की योजना रखकर भी उस चाह को देख सकते हैं जो काम बन जाने पर भी बाक़ी है।'),
          option('delegate','चौथी सूची से काम और तेज़ हो सकता है क्या?','रसोई के लिए अच्छा सवाल है। तारीफ़ की चाह अभी अनदेखी रह गई।'))
      ],
      recall:ask('recall','समिति ने काफ़ी धन बचा लिया फिर भी और चाहिए। कौन सी तस्वीर याद आएगी?','hunger',
        option('quiet','शांत कमरे में चुप्पी।','पौड़ी में चुप्पी भी आती है। यहाँ बढ़ते भंडार पर ध्यान दें।'),
        option('hunger','बहुत कुछ होने पर भी बाक़ी भूख।','ਭੁਖ ਨ ਉਤਰੀ पूछने की जगह देता है कि कितना हो तो मन भरेगा।')),
      reflection:'कब काम तो पूरा हो गया पर मन में तारीफ़ की चाह रह गई?'
    },
    {
      locale:'pa', stage:'adult',
      title:'ਹਰ ਪਾਸੇ ਦਾ ਹਿਸਾਬ',
      goal:'ਵਿਉਂਤ ਦੀ ਲੋੜ ਸਮਝਦਿਆਂ ਆਪਣੀ ਸਿਆਣਪ ਦੀ ਹੱਦ ਪਛਾਣੋ।',
      misconception:'ਸਿਆਣਪ ਘੱਟ ਪੈਂਦੀ ਹੈ ਤਾਂ ਵਿਉਂਤ ਬਣਾਉਣ ਦਾ ਕੀ ਲਾਭ ਹੈ?',
      scene:'ਲੰਗਰ ਦੀ ਸੇਵਾ ਲਈ ਤੁਸੀਂ ਤਿੰਨ ਵਾਰ ਡਿਊਟੀਆਂ ਦੀ ਸੂਚੀ ਬਣਾਈ। ਹੁਣ ਹਰ ਵੇਲੇ ਲਈ ਸੇਵਾਦਾਰ ਹਨ। ਦਿਲ ਵਿੱਚ ਫੇਰ ਵੀ ਆਸ ਹੈ ਕਿ ਕੋਈ ਤਾਂ ਆਖੇ, “ਤੁਹਾਡੇ ਬਿਨਾਂ ਸਾਡਾ ਕੰਮ ਕਿਵੇਂ ਚੱਲਦਾ!”',
      explanation:'ਪਹਿਲੀ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੁਹਰਾਈ, ਚੁੱਪ, ਬਹੁਤਾਤ ਤੇ ਸਿਆਣਪਾਂ ਉੱਤੇ ਸਾਡੇ ਭਰੋਸੇ ਨੂੰ ਪਰਖਦੇ ਹਨ। ਹਜ਼ਾਰਾਂ ਸਿਆਣਪਾਂ ਤੋਂ ਗੱਲ ਇੱਥੇ ਆਉਂਦੀ ਹੈ ਕਿ ਇੱਕ ਵੀ ਨਾਲ ਨਹੀਂ ਤੁਰਦੀ। ਸੂਚੀ ਨਾਲ ਕੰਮ ਵੰਡਿਆ ਗਿਆ। ਵਡਿਆਈ ਦੀ ਭੁੱਖ ਦਾ ਕੀ ਬਣਿਆ?',
      exercises:[
        ask('words','ਏਡੀ ਵੱਡੀ ਗਿਣਤੀ ਕਿੱਥੇ ਇੱਕ ਤੱਕ ਆਉਂਦੀ ਹੈ?','one',
          option('one','ਤ ਇਕ ਨ ਚਲੈ ਨਾਲਿ','ਇੱਥੇ ਗਿਣਤੀ ਇੱਕਦਮ ਘਟਦੀ ਹੈ। ਸਿਆਣਪਾਂ ਦੇ ਭੰਡਾਰ ਦੀ ਵੀ ਹੱਦ ਹੈ।'),
          option('many','ਸਹਸ ਸਿਆਣਪਾ','ਅਜੇ ਤਾਂ ਗਿਣਤੀ ਹਜ਼ਾਰਾਂ ਵਿੱਚ ਹੈ। ਅਖ਼ੀਰ ਤੱਕ ਪੜ੍ਹੋ।')),
        ask('application','ਕਿਹੜਾ ਸਵਾਲ ਇਸ ਪਉੜੀ ਦੀ ਚੁਣੌਤੀ ਦੇ ਨੇੜੇ ਹੈ?','depend',
          option('delegate','ਕੀ ਚੌਥੀ ਸੂਚੀ ਬਣਾਉਣ ਨਾਲ ਕੰਮ ਛੇਤੀ ਹੋਵੇਗਾ?','ਰਸੋਈ ਲਈ ਚੰਗਾ ਸਵਾਲ ਹੈ। ਵਡਿਆਈ ਦੀ ਚਾਹ ਅਜੇ ਅਣਡਿੱਠੀ ਰਹਿ ਗਈ।'),
          option('depend','ਮੈਂ ਚੰਗੀ ਵਿਉਂਤ ਨਾਲ ਮਨ ਦੀ ਕਿਹੜੀ ਚਾਹ ਮਿਟਾਉਣੀ ਚਾਹੁੰਦਾ ਹਾਂ?','ਕੰਮ ਦੀ ਵਿਉਂਤ ਰੱਖ ਕੇ ਵੀ ਉਸ ਚਾਹ ਵੱਲ ਵੇਖ ਸਕਦੇ ਹੋ ਜੋ ਕੰਮ ਸਿਰੇ ਚੜ੍ਹਿਆਂ ਵੀ ਬਾਕੀ ਹੈ।'))
      ],
      recall:ask('recall','ਕਮੇਟੀ ਨੇ ਬਥੇਰਾ ਧਨ ਜੋੜ ਲਿਆ ਪਰ ਅਜੇ ਹੋਰ ਚਾਹੀਦਾ ਹੈ। ਕਿਹੜੀ ਤਸਵੀਰ ਚੇਤੇ ਆਵੇਗੀ?','hunger',
        option('hunger','ਬੜਾ ਕੁਝ ਹੁੰਦਿਆਂ ਵੀ ਰਹਿ ਗਈ ਭੁੱਖ।','ਭੁਖ ਨ ਉਤਰੀ ਤੋਂ ਸਵਾਲ ਉੱਠਦਾ ਹੈ ਕਿ ਕਿੰਨਾ ਕੁ ਹੋਵੇ ਤਾਂ ਮਨ ਭਰੇਗਾ।'),
        option('quiet','ਸ਼ਾਂਤ ਕਮਰੇ ਵਿੱਚ ਚੁੱਪ।','ਪਉੜੀ ਵਿੱਚ ਚੁੱਪ ਵੀ ਆਉਂਦੀ ਹੈ। ਇੱਥੇ ਵਧਦੇ ਭੰਡਾਰ ਵੱਲ ਧਿਆਨ ਦਿਓ।')),
      reflection:'ਕਦੋਂ ਕੰਮ ਤਾਂ ਸਿਰੇ ਚੜ੍ਹ ਗਿਆ ਪਰ ਮਨ ਵਿੱਚ ਵਡਿਆਈ ਦੀ ਚਾਹ ਰਹਿ ਗਈ?'
    }
  ]
};
