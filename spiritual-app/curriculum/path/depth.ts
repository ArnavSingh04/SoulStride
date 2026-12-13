import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const depth:Objective = {
  id:'japji.11', order:11, passageId:'japji.11',
  lineIds:['jp.079','jp.080','jp.081','jp.082','jp.083','jp.084'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.10'],
  quote:`ਸੁਣਿਐ ਸਰਾ ਗੁਣਾ ਕੇ ਗਾਹ ॥
ਸੁਣਿਐ ਸੇਖ ਪੀਰ ਪਾਤਿਸਾਹ ॥
ਸੁਣਿਐ ਅੰਧੇ ਪਾਵਹਿ ਰਾਹੁ ॥
ਸੁਣਿਐ ਹਾਥ ਹੋਵੈ ਅਸਗਾਹੁ ॥
ਨਾਨਕ ਭਗਤਾ ਸਦਾ ਵਿਗਾਸੁ ॥
ਸੁਣਿਐ ਦੂਖ ਪਾਪ ਕਾ ਨਾਸੁ ॥੧੧॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'Which way now?',
      goal:'Find the picture of a path.',
      misconception:'I must know the way before I can listen.',
      scene:'Your pencil stops at a fork in a maze. Your cousin says, “Try tracing back from the star.” Suddenly you see a way through.',
      explanation:'Guru Nanak Dev Ji gives us a picture of finding a path when we cannot see the way. Listening to the Name can help us find direction inside.',
      exercises:[
        ask('words','Which word means a path?','path',
          option('path','ਰਾਹੁ','It is at the end of the third line.'),
          option('joy','ਵਿਗਾਸੁ','This is the joy we met before.')),
        ask('reading','Who finds a way in the picture?','lost',
          option('know','Only someone who knows the way already.','Look at what changes.'),
          option('lost','Someone who could not see the way.','A path becomes clear.'))
      ],
      recall:ask('recall','What comes at the start of the line about the path?','listen',
        option('listen','Listening','Look for ਸੁਣਿਐ.'),
        option('star','A star','That was in our maze.')),
      reflection:'Who helped you find a way when you were stuck?'
    },
    {
      stage:'child',locale:'hi',
      title:'अब किधर जाएँ?',
      goal:'रास्ते का चित्र पहचानो।',
      misconception:'सुनने से पहले मुझे रास्ता पता होना चाहिए।',
      scene:'भूलभुलैया में दो रास्ते आए। पेंसिल रुक गई। दीदी बोलीं, “तारे से उल्टा चलकर देखो।” अचानक रास्ता दिखा।',
      explanation:'गुरु नानक देव जी रास्ता मिल जाने का चित्र देते हैं जब राह दिखाई नहीं देती। नाम सुनने से मन को दिशा मिल सकती है।',
      exercises:[
        ask('words','किस शब्द का मतलब रास्ता है?','path',
          option('joy','ਵਿਗਾਸੁ','यह वही आनंद है जिसे पहले देखा था।'),
          option('path','ਰਾਹੁ','तीसरी पंक्ति के अंत में है।')),
        ask('reading','चित्र में रास्ता किसे मिला?','lost',
          option('lost','जिसे राह दिख नहीं रही थी।','रास्ता साफ़ हो गया।'),
          option('know','बस जिसे पहले से पता था।','देखो क्या बदला।'))
      ],
      recall:ask('recall','रास्ते वाली पंक्ति की शुरुआत में क्या है?','listen',
        option('star','एक तारा','वह हमारी भूलभुलैया में था।'),
        option('listen','सुनना','ਸੁਣਿਐ ढूँढ़ो।')),
      reflection:'जब तुम अटके थे तब किसने राह ढूँढ़ने में मदद की?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਹੁਣ ਕਿੱਧਰ ਜਾਈਏ?',
      goal:'ਰਸਤੇ ਦਾ ਚਿੱਤਰ ਪਛਾਣ।',
      misconception:'ਸੁਣਨ ਤੋਂ ਪਹਿਲਾਂ ਮੈਨੂੰ ਰਾਹ ਪਤਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
      scene:'ਭੁੱਲਭੁਲਈਏ ਵਿੱਚ ਦੋ ਰਾਹ ਆਏ। ਪੈਨਸਿਲ ਰੁਕ ਗਈ। ਦੀਦੀ ਆਖਦੀ, “ਤਾਰੇ ਤੋਂ ਪੁੱਠਾ ਤੁਰ ਕੇ ਵੇਖ।” ਅਚਾਨਕ ਰਾਹ ਦਿਸਿਆ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਰਸਤਾ ਮਿਲ ਜਾਣ ਦਾ ਚਿੱਤਰ ਦਿੰਦੇ ਹਨ ਜਦੋਂ ਰਾਹ ਦਿਸਦਾ ਨਹੀਂ। ਨਾਮ ਸੁਣਨ ਨਾਲ ਮਨ ਨੂੰ ਸੇਧ ਮਿਲ ਸਕਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਦਾ ਮਤਲਬ ਰਸਤਾ ਹੈ?','path',
          option('path','ਰਾਹੁ','ਤੀਜੀ ਪੰਕਤੀ ਦੇ ਅਖ਼ੀਰ ਉੱਤੇ ਹੈ।'),
          option('joy','ਵਿਗਾਸੁ','ਇਹ ਉਹੀ ਅਨੰਦ ਹੈ ਜੋ ਪਹਿਲਾਂ ਵੇਖਿਆ ਸੀ।')),
        ask('reading','ਚਿੱਤਰ ਵਿੱਚ ਰਾਹ ਕਿਹਨੂੰ ਮਿਲਿਆ?','lost',
          option('know','ਬਸ ਜਿਹਨੂੰ ਪਹਿਲਾਂ ਹੀ ਪਤਾ ਸੀ।','ਵੇਖ ਕੀ ਬਦਲਿਆ।'),
          option('lost','ਜਿਹਨੂੰ ਰਾਹ ਦਿਸਦਾ ਨਹੀਂ ਸੀ।','ਰਸਤਾ ਸਾਫ਼ ਹੋ ਗਿਆ।'))
      ],
      recall:ask('recall','ਰਾਹ ਵਾਲੀ ਪੰਕਤੀ ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਕੀ ਹੈ?','listen',
        option('listen','ਸੁਣਨਾ','ਸੁਣਿਐ ਲੱਭ।'),
        option('star','ਇੱਕ ਤਾਰਾ','ਉਹ ਸਾਡੇ ਭੁੱਲਭੁਲਈਏ ਵਿੱਚ ਸੀ।')),
      reflection:'ਜਦੋਂ ਤੂੰ ਅਟਕਿਆ ਸੀ ਤਾਂ ਕਿਹਨੇ ਰਾਹ ਲੱਭਣ ਵਿੱਚ ਮਦਦ ਕੀਤੀ?'
    },
    {
      stage:'teen',locale:'en',
      title:'A lake on the poster',
      goal:'Connect the image of deep water with virtues.',
      misconception:'Naming a virtue means I understand its depth.',
      scene:'Your group writes “patience” on a poster. Then a new student needs the same dance step explained for the fifth time.',
      explanation:'The first line pictures pools of good qualities. Through listening to Naam we can explore their depths. A word on the surface can take a lifetime to know.',
      exercises:[
        ask('words','Which word tells you what fills the pools?','qualities',
          option('pool','ਸਰਾ','This gives us the pools themselves.'),
          option('qualities','ਗੁਣਾ','These are the good qualities.')),
        ask('application','What might show you another side of patience?','try',
          option('try','Ask where the step gets tricky and try it slowly together.','You might discover a different way to teach.'),
          option('define','Find a longer definition for the poster.','That helps with words. What can the dance teach you?'))
      ],
      recall:ask('recall','Which image echoes the pools later in the pauri?','deep',
        option('path','A path','That image is about direction.'),
        option('deep','An immeasurable depth','ਅਸਗਾਹੁ brings depth back into view.')),
      reflection:'Which quality sounds simple until you try it?'
    },
    {
      stage:'teen',locale:'hi',
      title:'पोस्टर पर एक झील',
      goal:'गहरे पानी के चित्र को गुणों से जोड़ो।',
      misconception:'गुण का नाम जान लिया तो उसकी गहराई समझ ली।',
      scene:'तुम्हारी टोली पोस्टर पर “धीरज” लिखती है। तभी नए साथी को पाँचवीं बार नाच का वही क़दम समझाना है।',
      explanation:'पहली पंक्ति में गुणों के सरोवरों का चित्र है। नाम सुनने से उनकी गहराई जान सकते हैं। ऊपर से आसान दिखने वाला शब्द समझने में उम्र लग सकती है।',
      exercises:[
        ask('words','किस शब्द से पता चलता है कि सरोवर किससे भरे हैं?','qualities',
          option('qualities','ਗੁਣਾ','ये अच्छे गुण हैं।'),
          option('pool','ਸਰਾ','इससे सरोवरों का पता चलता है।')),
        ask('application','धीरज का नया पहलू कैसे समझ सकते हो?','try',
          option('define','पोस्टर के लिए लंबी परिभाषा ढूँढ़ूँ।','इससे शब्द समझेंगे। नाच से क्या सीख सकते हो?'),
          option('try','पूछूँ कि मुश्किल कहाँ है, फिर साथ मिलकर वह क़दम धीरे-धीरे दोहराएँ।','शायद सिखाने का नया तरीक़ा मिले।'))
      ],
      recall:ask('recall','आगे कौन सा चित्र सरोवरों की याद दिलाता है?','deep',
        option('deep','जिसकी गहराई न माप सकें।','ਅਸਗਾਹੁ से गहराई फिर सामने आती है।'),
        option('path','एक राह।','यह चित्र दिशा का है।')),
      reflection:'कौन सा गुण अपनाने से पहले आसान लगता है?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਪੋਸਟਰ ਉੱਤੇ ਇੱਕ ਝੀਲ',
      goal:'ਡੂੰਘੇ ਪਾਣੀ ਦੇ ਚਿੱਤਰ ਨੂੰ ਗੁਣਾਂ ਨਾਲ ਜੋੜ।',
      misconception:'ਗੁਣ ਦਾ ਨਾਂ ਜਾਣ ਲਿਆ ਤਾਂ ਉਹਦੀ ਡੂੰਘਾਈ ਸਮਝ ਲਈ।',
      scene:'ਤੇਰੀ ਟੋਲੀ ਪੋਸਟਰ ਉੱਤੇ “ਧੀਰਜ” ਲਿਖਦੀ ਹੈ। ਉਦੋਂ ਹੀ ਨਵੇਂ ਸਾਥੀ ਨੂੰ ਪੰਜਵੀਂ ਵਾਰ ਨਾਚ ਦਾ ਉਹੀ ਕਦਮ ਸਮਝਾਉਣਾ ਹੈ।',
      explanation:'ਪਹਿਲੀ ਪੰਕਤੀ ਵਿੱਚ ਗੁਣਾਂ ਦੇ ਸਰੋਵਰਾਂ ਦਾ ਚਿੱਤਰ ਹੈ। ਨਾਮ ਸੁਣਨ ਨਾਲ ਉਨ੍ਹਾਂ ਦੀ ਡੂੰਘਾਈ ਜਾਣ ਸਕਦੇ ਹਾਂ। ਉੱਤੋਂ ਸੌਖਾ ਲੱਗਦਾ ਸ਼ਬਦ ਸਮਝਣ ਵਿੱਚ ਉਮਰ ਲੱਗ ਸਕਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਸਰੋਵਰ ਕਾਹਦੇ ਨਾਲ ਭਰੇ ਹਨ?','qualities',
          option('pool','ਸਰਾ','ਇਸ ਤੋਂ ਸਰੋਵਰਾਂ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।'),
          option('qualities','ਗੁਣਾ','ਇਹ ਚੰਗੇ ਗੁਣ ਹਨ।')),
        ask('application','ਧੀਰਜ ਦਾ ਨਵਾਂ ਪੱਖ ਕਿਵੇਂ ਸਮਝ ਸਕਦਾ ਹੈਂ?','try',
          option('try','ਪੁੱਛਾਂ ਕਿ ਔਖ ਕਿੱਥੇ ਆਉਂਦੀ ਹੈ, ਫਿਰ ਰਲ ਕੇ ਉਹੀ ਕਦਮ ਹੌਲੀ-ਹੌਲੀ ਦੁਹਰਾਈਏ।','ਸ਼ਾਇਦ ਸਿਖਾਉਣ ਦਾ ਨਵਾਂ ਢੰਗ ਲੱਭੇ।'),
          option('define','ਪੋਸਟਰ ਲਈ ਲੰਮੀ ਪਰਿਭਾਸ਼ਾ ਲੱਭਾਂ।','ਇਸ ਨਾਲ ਸ਼ਬਦ ਸਮਝਾਂਗੇ। ਨਾਚ ਤੋਂ ਕੀ ਸਿੱਖ ਸਕਦਾ ਹੈਂ?'))
      ],
      recall:ask('recall','ਅੱਗੇ ਕਿਹੜਾ ਚਿੱਤਰ ਸਰੋਵਰ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹੈ?','deep',
        option('path','ਇੱਕ ਰਾਹ।','ਇਹ ਚਿੱਤਰ ਸੇਧ ਦਾ ਹੈ।'),
        option('deep','ਜਿਹਦੀ ਡੂੰਘਾਈ ਨਾ ਮਿਣ ਸਕੀਏ।','ਅਸਗਾਹੁ ਨਾਲ ਡੂੰਘਾਈ ਫੇਰ ਸਾਹਮਣੇ ਆਉਂਦੀ ਹੈ।')),
      reflection:'ਕਿਹੜਾ ਗੁਣ ਅਪਣਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸੌਖਾ ਲੱਗਦਾ ਹੈ?'
    },
    {
      stage:'young',locale:'en',
      title:'No title on the badge',
      goal:'Notice who appears on either side of a single line.',
      misconception:'The list of titles tells me who qualifies to listen.',
      scene:'Everyone on the panel has a title under their name. Your badge just says “volunteer”. You wonder whose questions belong here.',
      explanation:'Sheikhs, pirs and sovereigns share a line. The next holds someone finding a way they could not see. Listening to Naam opens both lines. Think back to the spiritual figures of pauri eight.',
      exercises:[
        ask('words','Which word brings a sovereign into the list?','king',
          option('king','ਪਾਤਿਸਾਹ','It comes after sheikhs and pirs.'),
          option('guide','ਪੀਰ','This names a spiritual guide.')),
        ask('reading','What changes as the next line begins?','who',
          option('door','The titles become entry requirements.','Does the next line ask for a title?'),
          option('who','The focus moves from recognised figures to finding a way.','The opening word stays the same.'))
      ],
      recall:ask('recall','Which name for a spiritual figure occurs in both eight and eleven?','pir',
        option('pir','ਪੀਰ','Find it after ਸਿਧ in eight and ਸੇਖ in eleven.'),
        option('shah','ਪਾਤਿਸਾਹ','This belongs to eleven alone in that pair.')),
      reflection:'When has a title affected how closely you listened?'
    },
    {
      stage:'young',locale:'hi',
      title:'बैज पर “सेवादार”',
      goal:'एक पंक्ति से अगली में आते चेहरों पर ग़ौर करें।',
      misconception:'उपाधियों की सूची बताती है कि सुनने के योग्य कौन है।',
      scene:'मंच पर हर नाम के नीचे एक पद है। आपके बैज पर सिर्फ़ “सेवादार” है। सोचते हैं कि यहाँ किसके सवाल की जगह होगी।',
      explanation:'शेख़, पीर और बादशाह एक पंक्ति में हैं। अगली में उसे राह मिलती है जिसे राह दिखती नहीं थी। दोनों की शुरुआत नाम सुनने से है। आठवीं पौड़ी के सिद्ध और पीर याद करें।',
      exercises:[
        ask('words','कौन सा शब्द सूची में बादशाह को लाता है?','king',
          option('guide','ਪੀਰ','यह आध्यात्मिक मार्गदर्शक है।'),
          option('king','ਪਾਤਿਸਾਹ','यह शेख़ और पीर के बाद आता है।')),
        ask('reading','अगली पंक्ति में क्या बदला?','who',
          option('who','जानी-मानी हस्तियों से ध्यान राह मिलने पर जाता है।','शुरुआती शब्द वही है।'),
          option('door','ये उपाधियाँ ज़रूरी शर्त बन गईं।','क्या अगली पंक्ति कोई उपाधि माँगती है?'))
      ],
      recall:ask('recall','आठवीं और ग्यारहवीं में कौन सा नाम दोनों जगह आता है?','pir',
        option('shah','ਪਾਤਿਸਾਹ','इन दोनों में यह सिर्फ़ ग्यारहवीं में है।'),
        option('pir','ਪੀਰ','आठवीं में ਸਿਧ और ग्यारहवीं में ਸੇਖ के बाद देखें।')),
      reflection:'किसी का पद देखकर आपके सुनने के ढंग पर कब असर पड़ा?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਬੈਜ ਉੱਤੇ “ਸੇਵਾਦਾਰ”',
      goal:'ਇੱਕ ਪੰਕਤੀ ਤੋਂ ਅਗਲੀ ਵਿੱਚ ਆਉਂਦੇ ਚਿਹਰਿਆਂ ਵੱਲ ਗੌਰ ਕਰੋ।',
      misconception:'ਖ਼ਿਤਾਬਾਂ ਦੀ ਸੂਚੀ ਦੱਸਦੀ ਹੈ ਕਿ ਕੌਣ ਸੁਣਨ ਦੇ ਯੋਗ ਹੈ।',
      scene:'ਮੰਚ ਉੱਤੇ ਹਰ ਨਾਂ ਹੇਠ ਇੱਕ ਅਹੁਦਾ ਹੈ। ਤੁਹਾਡੇ ਬੈਜ ਉੱਤੇ ਸਿਰਫ਼ “ਸੇਵਾਦਾਰ” ਹੈ। ਸੋਚਦੇ ਹੋ ਇੱਥੇ ਕਿਹਦੇ ਸਵਾਲ ਲਈ ਥਾਂ ਹੋਵੇਗੀ।',
      explanation:'ਸ਼ੇਖ਼, ਪੀਰ ਤੇ ਪਾਤਸ਼ਾਹ ਇੱਕ ਪੰਕਤੀ ਵਿੱਚ ਹਨ। ਅਗਲੀ ਵਿੱਚ ਉਸ ਨੂੰ ਰਾਹ ਮਿਲਦਾ ਹੈ ਜਿਹਨੂੰ ਰਾਹ ਦਿਸਦਾ ਨਹੀਂ ਸੀ। ਦੋਹਾਂ ਦੀ ਸ਼ੁਰੂਆਤ ਨਾਮ ਸੁਣਨ ਤੋਂ ਹੈ। ਅੱਠਵੀਂ ਪਉੜੀ ਦੇ ਸਿੱਧ ਤੇ ਪੀਰ ਚੇਤੇ ਕਰੋ।',
      exercises:[
        ask('words','ਕਿਹੜਾ ਸ਼ਬਦ ਸੂਚੀ ਵਿੱਚ ਪਾਤਸ਼ਾਹ ਨੂੰ ਲਿਆਉਂਦਾ ਹੈ?','king',
          option('king','ਪਾਤਿਸਾਹ','ਇਹ ਸ਼ੇਖ਼ ਤੇ ਪੀਰ ਮਗਰੋਂ ਆਉਂਦਾ ਹੈ।'),
          option('guide','ਪੀਰ','ਇਹ ਆਤਮਕ ਰਾਹ ਦੱਸਣ ਵਾਲਾ ਹੈ।')),
        ask('reading','ਅਗਲੀ ਪੰਕਤੀ ਵਿੱਚ ਕੀ ਬਦਲਿਆ?','who',
          option('door','ਇਹ ਖ਼ਿਤਾਬ ਜ਼ਰੂਰੀ ਸ਼ਰਤ ਬਣ ਗਏ।','ਕੀ ਅਗਲੀ ਪੰਕਤੀ ਕੋਈ ਖ਼ਿਤਾਬ ਮੰਗਦੀ ਹੈ?'),
          option('who','ਜਾਣੀਆਂ ਪਛਾਣੀਆਂ ਹਸਤੀਆਂ ਤੋਂ ਧਿਆਨ ਰਾਹ ਮਿਲਣ ਵੱਲ ਜਾਂਦਾ ਹੈ।','ਸ਼ੁਰੂ ਦਾ ਸ਼ਬਦ ਉਹੀ ਹੈ।'))
      ],
      recall:ask('recall','ਅੱਠਵੀਂ ਤੇ ਗਿਆਰ੍ਹਵੀਂ ਵਿੱਚ ਕਿਹੜਾ ਨਾਂ ਦੋਵੇਂ ਥਾਂ ਆਉਂਦਾ ਹੈ?','pir',
        option('pir','ਪੀਰ','ਅੱਠਵੀਂ ਵਿੱਚ ਸਿਧ ਤੇ ਗਿਆਰ੍ਹਵੀਂ ਵਿੱਚ ਸੇਖ ਮਗਰੋਂ ਵੇਖੋ।'),
        option('shah','ਪਾਤਿਸਾਹ','ਇਨ੍ਹਾਂ ਦੋਹਾਂ ਵਿੱਚ ਇਹ ਸਿਰਫ਼ ਗਿਆਰ੍ਹਵੀਂ ਵਿੱਚ ਹੈ।')),
      reflection:'ਕਿਸੇ ਦਾ ਅਹੁਦਾ ਵੇਖ ਕੇ ਤੁਹਾਡੇ ਸੁਣਨ ਦੇ ਢੰਗ ਉੱਤੇ ਕਦੋਂ ਅਸਰ ਪਿਆ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The familiar ending',
      goal:'Hear the shared refrain in light of four different openings.',
      misconception:'By the fourth time the ending has nothing new to say.',
      scene:'You know the last two lines so well that you finish them in your head. Someone asks which image came just before. You hesitate.',
      explanation:'Listening has brought us from earth and sky through changed speech and steady attention to depths beyond measure. Here the unfathomable becomes imaginable. Then the familiar joy of devotees returns, with release from suffering and wrongdoing.',
      exercises:[
        ask('words','What comes just before the refrain this time?','deep',
          option('joy','ਸਦਾ ਵਿਗਾਸੁ','That is in the refrain itself.'),
          option('deep','ਹਾਥ ਹੋਵੈ ਅਸਗਾਹੁ','The paradox of fathoming the unfathomable leads into it.')),
        ask('reading','What holds the four pauris together?','return',
          option('return','New images keep returning to listening and the same closing pair.','Each return follows a different journey.'),
          option('one','Each opens with the same group of spiritual figures.','Compare the start of ten, with contentment and knowledge.'))
      ],
      recall:ask('recall','Which image helps you recognise pauri eleven?','pools',
        option('sky','Earth and sky','That is the opening stretch of eight.'),
        option('pools','Pools of virtues','They anticipate the depth just before the refrain.')),
      reflection:'Which of the four lead-ins changed how you heard the ending?'
    },
    {
      stage:'adult',locale:'hi',
      title:'जानी-पहचानी टेक',
      goal:'चार अलग शुरुआतों के साथ एक ही टेक सुनें।',
      misconception:'चौथी बार अंत में कुछ नया सुनाई नहीं दे सकता।',
      scene:'आख़िरी दो पंक्तियाँ इतनी याद हैं कि मन में पहले ही पूरी कर लीं। किसी ने पूछा कि ठीक पहले कौन सा चित्र था। आप रुक गए।',
      explanation:'सुनने की बात धरती और आकाश से बदले हुए बोलों और सहज ध्यान के रास्ते अथाह गहराई तक आई। जिसे माप न सकें उसकी भी थाह मिलने लगी। फिर भक्तों का आनंद और दुख व पाप के मिटने की बात लौटती है।',
      exercises:[
        ask('words','इस बार टेक से ठीक पहले क्या है?','deep',
          option('deep','ਹਾਥ ਹੋਵੈ ਅਸਗਾਹੁ','अथाह की थाह मिलने का अचरज टेक तक ले आता है।'),
          option('joy','ਸਦਾ ਵਿਗਾਸੁ','यह तो टेक में है।')),
        ask('reading','चारों पउड़ियाँ कैसे जुड़ती हैं?','return',
          option('one','सब उन्हीं आध्यात्मिक हस्तियों से शुरू होती हैं।','दसवीं की शुरुआत में संतोष और ज्ञान देखें।'),
          option('return','नए चित्र सुनने और उन्हीं दो अंतिम पंक्तियों पर लौटते हैं।','हर बार लौटने से पहले एक अलग यात्रा है।'))
      ],
      recall:ask('recall','किस चित्र से ग्यारहवीं पौड़ी पहचानेंगे?','pools',
        option('pools','गुणों के सरोवर','इनसे टेक से ठीक पहले की गहराई का संकेत मिलता है।'),
        option('sky','धरती और आकाश','यह आठवीं के शुरू में है।')),
      reflection:'चारों में से किस पंक्ति के बाद टेक आपको अलग लगी?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਜਾਣੀ ਪਛਾਣੀ ਟੇਕ',
      goal:'ਚਾਰ ਵੱਖਰੀਆਂ ਸ਼ੁਰੂਆਤਾਂ ਨਾਲ ਇੱਕੋ ਟੇਕ ਸੁਣੋ।',
      misconception:'ਚੌਥੀ ਵਾਰ ਅਖ਼ੀਰ ਉੱਤੇ ਕੁਝ ਨਵਾਂ ਸੁਣਾਈ ਨਹੀਂ ਦੇ ਸਕਦਾ।',
      scene:'ਅਖ਼ੀਰਲੀਆਂ ਦੋ ਪੰਕਤੀਆਂ ਇੰਨੀਆਂ ਯਾਦ ਹਨ ਕਿ ਮਨ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ ਪੂਰੀਆਂ ਕਰ ਲਈਆਂ। ਕਿਸੇ ਪੁੱਛਿਆ ਕਿ ਐਨ ਪਹਿਲਾਂ ਕਿਹੜਾ ਚਿੱਤਰ ਸੀ। ਤੁਸੀਂ ਰੁਕ ਗਏ।',
      explanation:'ਸੁਣਨ ਦੀ ਗੱਲ ਧਰਤੀ ਤੇ ਅਸਮਾਨ ਤੋਂ ਬਦਲੇ ਹੋਏ ਬੋਲਾਂ ਤੇ ਸਹਿਜ ਧਿਆਨ ਦੇ ਰਾਹੀਂ ਅਥਾਹ ਡੂੰਘਾਈ ਤੱਕ ਆਈ। ਜਿਸ ਨੂੰ ਮਿਣ ਨਾ ਸਕੀਏ ਉਹਦੀ ਵੀ ਥਾਹ ਪੈਣ ਲੱਗੀ। ਫੇਰ ਭਗਤਾਂ ਦਾ ਅਨੰਦ ਤੇ ਦੁੱਖ ਅਤੇ ਪਾਪ ਦੇ ਮਿਟਣ ਦੀ ਗੱਲ ਮੁੜਦੀ ਹੈ।',
      exercises:[
        ask('words','ਇਸ ਵਾਰ ਟੇਕ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕੀ ਹੈ?','deep',
          option('joy','ਸਦਾ ਵਿਗਾਸੁ','ਇਹ ਤਾਂ ਟੇਕ ਵਿੱਚ ਹੈ।'),
          option('deep','ਹਾਥ ਹੋਵੈ ਅਸਗਾਹੁ','ਅਥਾਹ ਦੀ ਥਾਹ ਪੈਣ ਦਾ ਅਚੰਭਾ ਟੇਕ ਤੱਕ ਲੈ ਆਉਂਦਾ ਹੈ।')),
        ask('reading','ਚਾਰੇ ਪਉੜੀਆਂ ਕਿਵੇਂ ਜੁੜਦੀਆਂ ਹਨ?','return',
          option('return','ਨਵੇਂ ਚਿੱਤਰ ਸੁਣਨ ਤੇ ਉਨ੍ਹਾਂ ਹੀ ਦੋ ਅਖ਼ੀਰਲੀਆਂ ਪੰਕਤੀਆਂ ਵੱਲ ਮੁੜਦੇ ਹਨ।','ਹਰ ਵਾਰ ਪਰਤਣ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਵੱਖਰਾ ਸਫ਼ਰ ਹੈ।'),
          option('one','ਸਾਰੀਆਂ ਉਨ੍ਹਾਂ ਹੀ ਆਤਮਕ ਹਸਤੀਆਂ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ।','ਦਸਵੀਂ ਦੀ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਸੰਤੋਖ ਤੇ ਗਿਆਨ ਵੇਖੋ।'))
      ],
      recall:ask('recall','ਕਿਹੜੇ ਚਿੱਤਰ ਤੋਂ ਗਿਆਰ੍ਹਵੀਂ ਪਉੜੀ ਪਛਾਣੋਗੇ?','pools',
        option('sky','ਧਰਤੀ ਤੇ ਅਸਮਾਨ','ਇਹ ਅੱਠਵੀਂ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਹੈ।'),
        option('pools','ਗੁਣਾਂ ਦੇ ਸਰੋਵਰ','ਇਨ੍ਹਾਂ ਤੋਂ ਟੇਕ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਦੀ ਡੂੰਘਾਈ ਦਾ ਸੰਕੇਤ ਮਿਲਦਾ ਹੈ।')),
      reflection:'ਚਾਰਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਪੰਕਤੀ ਮਗਰੋਂ ਟੇਕ ਤੁਹਾਨੂੰ ਵੱਖਰੀ ਲੱਗੀ?'
    }
  ]
};
