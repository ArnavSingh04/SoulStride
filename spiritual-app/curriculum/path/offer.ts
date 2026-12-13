import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const offer:Objective = {
  id:'japji.4', order:4, passageId:'japji.4',
  lineIds:['jp.031','jp.032','jp.033','jp.034','jp.035','jp.036','jp.037'],
  author:'Guru Nanak Dev Ji',ang:2,prerequisites:['japji.3.giving'],
  quote:`ਸਾਚਾ ਸਾਹਿਬੁ ਸਾਚੁ ਨਾਇ ਭਾਖਿਆ ਭਾਉ ਅਪਾਰੁ ॥
ਆਖਹਿ ਮੰਗਹਿ ਦੇਹਿ ਦੇਹਿ ਦਾਤਿ ਕਰੇ ਦਾਤਾਰੁ ॥
ਫੇਰਿ ਕਿ ਅਗੈ ਰਖੀਐ ਜਿਤੁ ਦਿਸੈ ਦਰਬਾਰੁ ॥
ਮੁਹੌ ਕਿ ਬੋਲਣੁ ਬੋਲੀਐ ਜਿਤੁ ਸੁਣਿ ਧਰੇ ਪਿਆਰੁ ॥
ਅੰਮ੍ਰਿਤ ਵੇਲਾ ਸਚੁ ਨਾਉ ਵਡਿਆਈ ਵੀਚਾਰੁ ॥
ਕਰਮੀ ਆਵੈ ਕਪੜਾ ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ ॥
ਨਾਨਕ ਏਵੈ ਜਾਣੀਐ ਸਭੁ ਆਪੇ ਸਚਿਆਰੁ ॥੪॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'What can I give back?',
      goal:'Hear the change from asking for a gift to remembering the Giver.',
      misconception:'I need to bring something expensive before I can remember the One.',
      scene:'You draw the morning sky as a thank-you. Where did the colours come from? Where did the sky come from? What could you give the One who already gives so much?',
      explanation:'Guru Nanak Dev Ji hears us asking, “Give, give.” Then come questions. What could we bring? What could we say? At Amrit Vela, the quiet time before dawn, the pauri points to remembering the true Name and thinking about the greatness of the One.',
      exercises:[
        ask('words','Which two words sound like asking again?','ask',
          option('name','ਸਚੁ ਨਾਉ','These words are about the true Name. Look for the same word twice.'),
          option('ask','ਦੇਹਿ ਦੇਹਿ','You can hear “give” twice. What question comes next?')),
        ask('reading','Do you need special paints before you can begin?','remember',
          option('remember','I can start by remembering the One who gives.','Your drawing can express thanks. The pauri points you towards the Name.'),
          option('paint','I need colours beautiful enough to pay for the sky.','Beautiful colours can be fun. Where does the pauri name a price for the sky?'))
      ],
      recall:ask('recall','You see the moon before sunrise. What words name the early time in the pauri?','dawn',
        option('dawn','ਅੰਮ੍ਰਿਤ ਵੇਲਾ','Amrit Vela is a time for remembering and reflecting.'),
        option('gift','ਦਾਤਿ ਕਰੇ ਦਾਤਾਰੁ','Here is the Giver. Find ਵੇਲਾ for the time.')),
      reflection:'What colour would you put in a picture of this morning?'
    },
    {
      stage:'child',locale:'hi',
      title:'बदले में क्या दूँ?',
      goal:'सुनो कि दात माँगने से बात दाता को याद करने तक कैसे जाती है।',
      misconception:'करतार को याद करने से पहले महँगी चीज़ लानी पड़ेगी।',
      scene:'शुक्रिया कहने के लिए तुमने सुबह के आसमान की तस्वीर बनाई। रंग कहाँ से आए? आसमान कहाँ से आया? जो इतना कुछ देता है उसे तुम क्या दोगे?',
      explanation:'गुरु नानक देव जी हमारे माँगने की आवाज़ सुनाते हैं, “दो, दो।” फिर सवाल आते हैं। क्या लाएँ? क्या कहें? सुबह उजाला होने से पहले के शांत समय को अमृत वेला कहते हैं। पौड़ी में इस समय सच्चा नाम याद करने और करतार की बड़ाई पर सोचने की बात है।',
      exercises:[
        ask('words','किन दो शब्दों से फिर माँगने की आवाज़ आती है?','ask',
          option('ask','ਦੇਹਿ ਦੇਹਿ','“दो” की आवाज़ दो बार आई। आगे कौन सा सवाल है?'),
          option('name','ਸਚੁ ਨਾਉ','ये सच्चे नाम के शब्द हैं। एक ही शब्द दो बार ढूँढ़ो।')),
        ask('reading','क्या शुरू करने के लिए ख़ास रंग चाहिए?','remember',
          option('paint','आसमान की क़ीमत चुकाने लायक सुंदर रंग लाने पड़ेंगे।','सुंदर रंगों में मज़ा आता है। पौड़ी में आसमान की क़ीमत कहाँ लिखी है?'),
          option('remember','मैं देने वाले करतार को याद करके शुरू कर सकता हूँ।','तस्वीर से शुक्रिया कह सकते हो। पौड़ी नाम की ओर ले जाती है।'))
      ],
      recall:ask('recall','सूरज निकलने से पहले चाँद दिखता है। पौड़ी में सुबह के इस समय का नाम क्या है?','dawn',
        option('gift','ਦਾਤਿ ਕਰੇ ਦਾਤਾਰੁ','यहाँ दाता है। समय के लिए ਵੇਲਾ ढूँढ़ो।'),
        option('dawn','ਅੰਮ੍ਰਿਤ ਵੇਲਾ','अमृत वेला याद करने और सोचने का समय है।')),
      reflection:'आज की सुबह की तस्वीर में तुम कौन सा रंग भरोगे?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਅੱਗੋਂ ਮੈਂ ਕੀ ਦਿਆਂ?',
      goal:'ਸੁਣੋ ਕਿ ਦਾਤ ਮੰਗਣ ਤੋਂ ਗੱਲ ਦਾਤੇ ਨੂੰ ਚੇਤੇ ਕਰਨ ਤੱਕ ਕਿਵੇਂ ਪਹੁੰਚਦੀ ਹੈ।',
      misconception:'ਕਰਤਾਰ ਨੂੰ ਚੇਤੇ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਮਹਿੰਗੀ ਚੀਜ਼ ਲਿਆਉਣੀ ਪਵੇਗੀ।',
      scene:'ਸ਼ੁਕਰੀਆ ਆਖਣ ਲਈ ਤੂੰ ਸਵੇਰ ਦੇ ਅਸਮਾਨ ਦੀ ਤਸਵੀਰ ਬਣਾਈ। ਰੰਗ ਕਿੱਥੋਂ ਆਏ? ਅਸਮਾਨ ਕਿੱਥੋਂ ਆਇਆ? ਜਿਹੜਾ ਏਨਾ ਕੁਝ ਦਿੰਦਾ ਹੈ ਉਹਨੂੰ ਤੂੰ ਕੀ ਦੇਵੇਂਗਾ?',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਾਡੇ ਮੰਗਣ ਦੀ ਆਵਾਜ਼ ਸੁਣਾਉਂਦੇ ਹਨ, “ਦੇਹ, ਦੇਹ।” ਫੇਰ ਸਵਾਲ ਆਉਂਦੇ ਹਨ। ਕੀ ਲਿਆਈਏ? ਕੀ ਆਖੀਏ? ਪਹੁ ਫੁੱਟਣ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਸ਼ਾਂਤ ਵੇਲੇ ਨੂੰ ਅੰਮ੍ਰਿਤ ਵੇਲਾ ਆਖਦੇ ਹਨ। ਪਉੜੀ ਵਿੱਚ ਉਦੋਂ ਸੱਚਾ ਨਾਮ ਸਿਮਰਨ ਤੇ ਕਰਤਾਰ ਦੀ ਵਡਿਆਈ ਵਿਚਾਰਨ ਦੀ ਗੱਲ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਦੋ ਸ਼ਬਦਾਂ ਵਿੱਚ ਮੁੜ ਮੰਗਣ ਦੀ ਆਵਾਜ਼ ਆਉਂਦੀ ਹੈ?','ask',
          option('name','ਸਚੁ ਨਾਉ','ਇਹ ਸੱਚੇ ਨਾਮ ਦੇ ਸ਼ਬਦ ਹਨ। ਇੱਕੋ ਸ਼ਬਦ ਦੋ ਵਾਰ ਲੱਭ।'),
          option('ask','ਦੇਹਿ ਦੇਹਿ','“ਦੇਹ” ਦੀ ਆਵਾਜ਼ ਦੋ ਵਾਰ ਆਈ। ਅੱਗੇ ਕਿਹੜਾ ਸਵਾਲ ਹੈ?')),
        ask('reading','ਕੀ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਖ਼ਾਸ ਰੰਗ ਚਾਹੀਦੇ ਹਨ?','remember',
          option('remember','ਮੈਂ ਦੇਣ ਵਾਲੇ ਕਰਤਾਰ ਨੂੰ ਚੇਤੇ ਕਰ ਕੇ ਸ਼ੁਰੂ ਕਰ ਸਕਦਾ ਹਾਂ।','ਤਸਵੀਰ ਨਾਲ ਸ਼ੁਕਰੀਆ ਆਖ ਸਕਦਾ ਹੈਂ। ਪਉੜੀ ਨਾਮ ਵੱਲ ਲੈ ਜਾਂਦੀ ਹੈ।'),
          option('paint','ਅਸਮਾਨ ਦਾ ਮੁੱਲ ਤਾਰਨ ਜੋਗੇ ਸੋਹਣੇ ਰੰਗ ਲਿਆਉਣੇ ਪੈਣਗੇ।','ਸੋਹਣੇ ਰੰਗਾਂ ਨਾਲ ਮਜ਼ਾ ਆਉਂਦਾ ਹੈ। ਪਉੜੀ ਵਿੱਚ ਅਸਮਾਨ ਦਾ ਮੁੱਲ ਕਿੱਥੇ ਲਿਖਿਆ ਹੈ?'))
      ],
      recall:ask('recall','ਸੂਰਜ ਚੜ੍ਹਨ ਤੋਂ ਪਹਿਲਾਂ ਚੰਦ ਦਿਸਦਾ ਹੈ। ਪਉੜੀ ਵਿੱਚ ਸਵੇਰ ਦੇ ਇਸ ਵੇਲੇ ਦਾ ਕੀ ਨਾਂ ਹੈ?','dawn',
        option('dawn','ਅੰਮ੍ਰਿਤ ਵੇਲਾ','ਅੰਮ੍ਰਿਤ ਵੇਲਾ ਸਿਮਰਨ ਤੇ ਵਿਚਾਰ ਦਾ ਸਮਾਂ ਹੈ।'),
        option('gift','ਦਾਤਿ ਕਰੇ ਦਾਤਾਰੁ','ਇੱਥੇ ਦਾਤਾ ਹੈ। ਸਮੇਂ ਲਈ ਵੇਲਾ ਲੱਭ।')),
      reflection:'ਅੱਜ ਦੀ ਸਵੇਰ ਦੀ ਤਸਵੀਰ ਵਿੱਚ ਤੂੰ ਕਿਹੜਾ ਰੰਗ ਭਰੇਂਗਾ?'
    },
    {
      stage:'teen',locale:'en',
      title:'Looking for the perfect words',
      goal:'Follow the two questions into the invitation to remember and reflect.',
      misconception:'A flawless phrase guarantees the result I ask for.',
      scene:'You have a big exam tomorrow. You start writing a prayer, then cross it out. Maybe there’s a better way to ask. Is there a set of words that will make sure you pass?',
      explanation:'Pauri four opens with truth and love. People ask the Giver for gifts. Guru Nanak Dev Ji asks what we can offer and what we can say. The response draws our attention to the true Name at Amrit Vela, before dawn, to reflection and to grace.',
      exercises:[
        ask('words','Which phrase begins the question about speech?','say',
          option('say','ਮੁਹੌ ਕਿ ਬੋਲਣੁ ਬੋਲੀਐ','You can hear the sound of speaking repeated. Read the next line for the response.'),
          option('offer','ਫੇਰਿ ਕਿ ਅਗੈ ਰਖੀਐ','That question asks what to place before the One. Look one line lower.')),
        ask('application','Which thought fits the movement of the pauri?','reflect',
          option('bargain','“If I get every word right before dawn, the result is settled.”','Care with words matters. The pauri gives no exam guarantee.'),
          option('reflect','“I can bring my worry and take time to remember the One, even with the result open.”','The wish to pass is real. Remembering the Giver can matter while you wait for an answer.'),
          option('silence','“I should never have asked for help.”','The pauri recognises asking. It also draws us towards what we remember after asking.'))
      ],
      recall:ask('recall','A friend wants to turn an early alarm into a challenge. Which words name what to do with that time?','think',
        option('time','ਅੰਮ੍ਰਿਤ ਵੇਲਾ','That names the time. Read on for what fills it.'),
        option('think','ਵਡਿਆਈ ਵੀਚਾਰੁ','Reflecting on the greatness of the One gives the time a purpose.')),
      reflection:'What might you want to remember on a morning when you don’t know how things will go?'
    },
    {
      stage:'teen',locale:'hi',
      title:'बिल्कुल सही शब्दों की तलाश',
      goal:'दो सवालों से नाम याद करने और विचार करने तक की बात समझो।',
      misconception:'बिल्कुल सही शब्द बोल दूँ तो माँगी हुई चीज़ मिलनी तय है।',
      scene:'कल बड़ी परीक्षा है। तुम अरदास के लिए कुछ लिखते हो, फिर काट देते हो। शायद माँगने का कोई बेहतर तरीका हो। क्या ऐसे शब्द हैं जिनसे पास होना तय हो जाए?',
      explanation:'चौथी पौड़ी की शुरुआत सच और प्रेम से होती है। लोग दाता से दात माँगते हैं। गुरु नानक देव जी पूछते हैं कि हम क्या भेंट करें और क्या कहें। जवाब ध्यान सुबह के अमृत वेले में सच्चे नाम, विचार और कृपा की ओर ले जाता है।',
      exercises:[
        ask('words','बोलने वाला सवाल किन शब्दों से शुरू होता है?','say',
          option('offer','ਫੇਰਿ ਕਿ ਅਗੈ ਰਖੀਐ','इसमें पूछा है कि क्या सामने रखें। एक पंक्ति नीचे देखो।'),
          option('say','ਮੁਹੌ ਕਿ ਬੋਲਣੁ ਬੋਲੀਐ','बोलने की ध्वनि दो बार आई। जवाब के लिए अगली पंक्ति पढ़ो।')),
        ask('application','कौन सा ख़याल पौड़ी की दिशा से मेल खाता है?','reflect',
          option('silence','“मुझे मदद माँगनी ही नहीं चाहिए थी।”','पौड़ी में माँगने की बात है। फिर ध्यान वहाँ जाता है कि माँगने के बाद हम किसे याद करें।'),
          option('bargain','“भोर से पहले हर शब्द ठीक बोल दिया तो नतीजा पक्का है।”','शब्दों का ध्यान रखना अच्छा है। पौड़ी परीक्षा में पास होने की गारंटी नहीं देती।'),
          option('reflect','“चिंता साथ हो तब भी करतार को याद करने का समय निकाल सकता हूँ। अभी पता नहीं कि नतीजा क्या होगा।”','पास होने की इच्छा अपनी जगह है। जवाब के इंतज़ार में भी दाता को याद करना मायने रखता है।'))
      ],
      recall:ask('recall','दोस्त सुबह जल्दी उठने की चुनौती रखना चाहता है। किन शब्दों में बताया है कि उस समय क्या करें?','think',
        option('think','ਵਡਿਆਈ ਵੀਚਾਰੁ','करतार की बड़ाई पर विचार करने से उस समय को मक़सद मिलता है।'),
        option('time','ਅੰਮ੍ਰਿਤ ਵੇਲਾ','यह समय का नाम है। आगे पढ़ो कि उसमें क्या करें।')),
      reflection:'जिस सुबह पता न हो कि दिन कैसा बीतेगा उस दिन तुम क्या याद रखना चाहोगे?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਐਨ ਠੀਕ ਸ਼ਬਦਾਂ ਦੀ ਭਾਲ',
      goal:'ਦੋ ਸਵਾਲਾਂ ਤੋਂ ਨਾਮ ਸਿਮਰਨ ਤੇ ਵਿਚਾਰ ਕਰਨ ਤੱਕ ਦੀ ਗੱਲ ਸਮਝੋ।',
      misconception:'ਐਨ ਠੀਕ ਸ਼ਬਦ ਬੋਲ ਦਿਆਂ ਤਾਂ ਮੰਗੀ ਚੀਜ਼ ਮਿਲਣੀ ਪੱਕੀ ਹੈ।',
      scene:'ਕੱਲ੍ਹ ਵੱਡਾ ਇਮਤਿਹਾਨ ਹੈ। ਤੂੰ ਅਰਦਾਸ ਲਈ ਕੁਝ ਲਿਖਦਾ ਹੈਂ ਤੇ ਫੇਰ ਕੱਟ ਦਿੰਦਾ ਹੈਂ। ਸ਼ਾਇਦ ਮੰਗਣ ਦਾ ਕੋਈ ਹੋਰ ਚੰਗਾ ਢੰਗ ਹੋਵੇ। ਕੀ ਅਜਿਹੇ ਸ਼ਬਦ ਹਨ ਜਿਨ੍ਹਾਂ ਨਾਲ ਪਾਸ ਹੋਣਾ ਪੱਕਾ ਹੋ ਜਾਵੇ?',
      explanation:'ਚੌਥੀ ਪਉੜੀ ਦਾ ਮੁੱਢ ਸੱਚ ਤੇ ਪਿਆਰ ਨਾਲ ਬੱਝਦਾ ਹੈ। ਲੋਕ ਦਾਤੇ ਤੋਂ ਦਾਤਾਂ ਮੰਗਦੇ ਹਨ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪੁੱਛਦੇ ਹਨ ਕਿ ਅਸੀਂ ਕੀ ਭੇਟ ਕਰੀਏ ਤੇ ਕੀ ਆਖੀਏ। ਜਵਾਬ ਧਿਆਨ ਤੜਕੇ ਅੰਮ੍ਰਿਤ ਵੇਲੇ ਸੱਚੇ ਨਾਮ, ਵਿਚਾਰ ਤੇ ਮਿਹਰ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਬੋਲਣ ਵਾਲਾ ਸਵਾਲ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ?','say',
          option('say','ਮੁਹੌ ਕਿ ਬੋਲਣੁ ਬੋਲੀਐ','ਬੋਲਣ ਦੀ ਧੁਨੀ ਦੋ ਵਾਰ ਆਈ। ਜਵਾਬ ਲਈ ਅਗਲੀ ਪੰਕਤੀ ਪੜ੍ਹ।'),
          option('offer','ਫੇਰਿ ਕਿ ਅਗੈ ਰਖੀਐ','ਇੱਥੇ ਪੁੱਛਿਆ ਹੈ ਕਿ ਕੀ ਸਾਹਮਣੇ ਰੱਖੀਏ। ਇੱਕ ਪੰਕਤੀ ਹੇਠਾਂ ਵੇਖ।')),
        ask('application','ਕਿਹੜਾ ਖ਼ਿਆਲ ਪਉੜੀ ਦੀ ਸੇਧ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ?','reflect',
          option('reflect','“ਚਿੰਤਾ ਨਾਲ ਹੋਵੇ ਤਾਂ ਵੀ ਕਰਤਾਰ ਨੂੰ ਚੇਤੇ ਕਰਨ ਦਾ ਸਮਾਂ ਕੱਢ ਸਕਦਾ ਹਾਂ। ਨਤੀਜਾ ਅਜੇ ਪਤਾ ਨਹੀਂ।”','ਪਾਸ ਹੋਣ ਦੀ ਚਾਹ ਆਪਣੀ ਥਾਂ ਹੈ। ਜਵਾਬ ਦੀ ਉਡੀਕ ਵਿੱਚ ਵੀ ਦਾਤੇ ਨੂੰ ਚੇਤੇ ਕਰਨ ਦਾ ਆਪਣਾ ਮੁੱਲ ਹੈ।'),
          option('silence','“ਮੈਨੂੰ ਮਦਦ ਮੰਗਣੀ ਹੀ ਨਹੀਂ ਸੀ ਚਾਹੀਦੀ।”','ਪਉੜੀ ਵਿੱਚ ਮੰਗਣ ਦੀ ਗੱਲ ਹੈ। ਫੇਰ ਧਿਆਨ ਉੱਧਰ ਜਾਂਦਾ ਹੈ ਕਿ ਮੰਗਣ ਮਗਰੋਂ ਅਸੀਂ ਕਿਹਨੂੰ ਚੇਤੇ ਕਰੀਏ।'),
          option('bargain','“ਪਹੁ ਫੁੱਟਣ ਤੋਂ ਪਹਿਲਾਂ ਹਰ ਸ਼ਬਦ ਠੀਕ ਬੋਲ ਦਿੱਤਾ ਤਾਂ ਨਤੀਜਾ ਪੱਕਾ ਹੈ।”','ਸ਼ਬਦਾਂ ਦਾ ਧਿਆਨ ਰੱਖਣਾ ਚੰਗਾ ਹੈ। ਪਉੜੀ ਇਮਤਿਹਾਨ ਵਿੱਚ ਪਾਸ ਹੋਣ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਦਿੰਦੀ।'))
      ],
      recall:ask('recall','ਦੋਸਤ ਤੜਕੇ ਉੱਠਣ ਦੀ ਚੁਣੌਤੀ ਰੱਖਣੀ ਚਾਹੁੰਦਾ ਹੈ। ਕਿਹੜੇ ਸ਼ਬਦ ਦੱਸਦੇ ਹਨ ਕਿ ਉਸ ਵੇਲੇ ਕੀ ਕਰੀਏ?','think',
        option('time','ਅੰਮ੍ਰਿਤ ਵੇਲਾ','ਇਹ ਵੇਲੇ ਦਾ ਨਾਂ ਹੈ। ਅੱਗੇ ਪੜ੍ਹ ਕਿ ਉਦੋਂ ਕੀ ਕਰੀਏ।'),
        option('think','ਵਡਿਆਈ ਵੀਚਾਰੁ','ਕਰਤਾਰ ਦੀ ਵਡਿਆਈ ਵਿਚਾਰਨ ਨਾਲ ਉਸ ਵੇਲੇ ਨੂੰ ਮਕਸਦ ਮਿਲਦਾ ਹੈ।')),
      reflection:'ਜਿਸ ਸਵੇਰ ਪਤਾ ਨਾ ਹੋਵੇ ਕਿ ਦਿਨ ਕਿਵੇਂ ਲੰਘੇਗਾ ਉਸ ਦਿਨ ਤੂੰ ਕੀ ਚੇਤੇ ਰੱਖਣਾ ਚਾਹੇਂਗਾ?'
    },
    {
      stage:'young',locale:'en',
      title:'What belongs in the envelope?',
      goal:'Read the questions about gifts and speech in light of the Giver and grace.',
      misconception:'The size of an offering determines the amount of grace received.',
      scene:'This is your first visit to the gurdwara since starting paid work. You put a note in an envelope, then wonder what a generous person would put in. You take it out and count again.',
      explanation:'The fourth pauri begins with love and a Giver who already gives. What could we offer? What could we say? Guru Nanak Dev Ji turns us towards the true Name and reflection at Amrit Vela, before dawn. The image of a doorway links liberation with grace.',
      exercises:[
        ask('words','Which words tell us who is already giving the gifts?','giver',
          option('giver','ਦਾਤਿ ਕਰੇ ਦਾਤਾਰੁ','The One to whom we might bring something is already the source of gifts.'),
          option('ask','ਦੇਹਿ ਦੇਹਿ','Here we hear ourselves asking. Read on to see who gives.')),
        ask('reading','How does ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ change the way you think about the envelope?','grace',
          option('amount','I should work out the right amount for that door to open.','It can help to budget a donation. The image links the door with grace, without putting a price on it.'),
          option('grace','I can give within my means without treating generosity as a way to buy grace.','An offering can be meaningful while the doorway remains a gift.'),
          option('empty','If the Giver already gives, sharing anything is pointless.','The pauri asks what we can offer. It leaves room to share without demanding a return.'))
      ],
      recall:ask('recall','A friend thinks only the words of a request matter. Which early phrase brings love into the conversation?','love',
        option('love','ਭਾਖਿਆ ਭਾਉ ਅਪਾਰੁ','ਭਾਉ brings love into the pauri before the questions even begin.'),
        option('door','ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ','The image of grace and liberation comes later. Find ਭਾਉ near the start.')),
      reflection:'What would you like a gift to express if nobody ever knew its cost?'
    },
    {
      stage:'young',locale:'hi',
      title:'लिफ़ाफ़े में क्या रखें?',
      goal:'दाता और कृपा की रोशनी में भेंट और बोल के सवाल पढ़ें।',
      misconception:'जितनी बड़ी भेंट होगी उतनी ही कृपा मिलेगी।',
      scene:'नौकरी शुरू करने के बाद पहली बार गुरुद्वारे जा रहे हैं। लिफ़ाफ़े में एक नोट रखा। फिर सोचा कि कोई दरियादिल इंसान कितना रखता। आपने पैसे निकालकर दोबारा गिने।',
      explanation:'चौथी पौड़ी शुरू होती है प्रेम और उस दाता से जो पहले ही दे रहा है। हम क्या चढ़ाएँ? क्या कहें? गुरु नानक देव जी भोर के अमृत वेले में सच्चे नाम और विचार की ओर ले जाते हैं। द्वार की तस्वीर मुक्ति को कृपा से जोड़ती है।',
      exercises:[
        ask('words','किन शब्दों से पता चलता है कि हमें ये उपहार कौन दे रहा है?','giver',
          option('ask','ਦੇਹਿ ਦੇਹਿ','यहाँ हमारी माँग सुनाई देती है। आगे पढ़ें कि देता कौन है।'),
          option('giver','ਦਾਤਿ ਕਰੇ ਦਾਤਾਰੁ','जिसे कुछ देने की सोच रहे हैं, वही तो सारे उपहारों का दाता है।')),
        ask('reading','ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ पढ़कर लिफ़ाफ़े के बारे में क्या सोचेंगे?','grace',
          option('grace','अपनी हैसियत के अनुसार दे सकता हूँ। उदारता से कृपा ख़रीदने की उम्मीद छोड़ सकता हूँ।','भेंट मायने रख सकती है। द्वार खुलना फिर भी कृपा की बात है।'),
          option('empty','दाता पहले ही देता है तो कुछ बाँटना बेकार है।','पौड़ी पूछती है हम क्या भेंट करें। बदले में कुछ माँगे बिना भी बाँटने की जगह है।'),
          option('amount','द्वार खुलने के लिए सही रक़म का हिसाब लगा लूँ।','दान के लिए बजट बनाना अच्छा है। द्वार का रिश्ता कृपा से है। उसका दाम कहाँ लिखा है?'))
      ],
      recall:ask('recall','दोस्त को लगता है कि माँगने के शब्द ही मायने रखते हैं। शुरुआत में कौन से शब्द प्रेम की बात लाते हैं?','love',
        option('door','ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ','कृपा और मुक्ति की तस्वीर बाद में आती है। शुरू में ਭਾਉ देखें।'),
        option('love','ਭਾਖਿਆ ਭਾਉ ਅਪਾਰੁ','सवाल शुरू होने से पहले ही ਭਾਉ प्रेम की बात ले आता है।')),
      reflection:'अगर किसी को कभी क़ीमत पता न चले तो आप अपनी भेंट से क्या कहना चाहेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਲਿਫ਼ਾਫ਼ੇ ਵਿੱਚ ਕੀ ਰੱਖੀਏ?',
      goal:'ਦਾਤੇ ਤੇ ਮਿਹਰ ਦੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਭੇਟਾ ਤੇ ਬੋਲਾਂ ਦੇ ਸਵਾਲ ਪੜ੍ਹੋ।',
      misconception:'ਜਿੰਨੀ ਵੱਡੀ ਭੇਟਾ ਹੋਵੇਗੀ ਓਨੀ ਹੀ ਮਿਹਰ ਹੋਵੇਗੀ।',
      scene:'ਨੌਕਰੀ ਸ਼ੁਰੂ ਕਰਨ ਮਗਰੋਂ ਪਹਿਲੀ ਵਾਰ ਗੁਰਦੁਆਰੇ ਜਾ ਰਹੇ ਹੋ। ਲਿਫ਼ਾਫ਼ੇ ਵਿੱਚ ਇੱਕ ਨੋਟ ਰੱਖਿਆ। ਫੇਰ ਸੋਚਿਆ ਕਿ ਕੋਈ ਖੁੱਲ੍ਹੇ ਦਿਲ ਵਾਲਾ ਕਿੰਨਾ ਕੁ ਰੱਖਦਾ। ਤੁਸੀਂ ਪੈਸੇ ਕੱਢ ਕੇ ਮੁੜ ਗਿਣੇ।',
      explanation:'ਚੌਥੀ ਪਉੜੀ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ ਪਿਆਰ ਤੇ ਉਸ ਦਾਤੇ ਤੋਂ ਜੋ ਪਹਿਲਾਂ ਹੀ ਦੇ ਰਿਹਾ ਹੈ। ਆਪਾਂ ਕੀ ਭੇਟ ਕਰੀਏ? ਕੀ ਆਖੀਏ? ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਤੜਕੇ ਅੰਮ੍ਰਿਤ ਵੇਲੇ ਸੱਚੇ ਨਾਮ ਤੇ ਵਿਚਾਰ ਵੱਲ ਲੈ ਜਾਂਦੇ ਹਨ। ਦਰਵਾਜ਼ੇ ਦੀ ਤਸਵੀਰ ਮੁਕਤੀ ਨੂੰ ਮਿਹਰ ਨਾਲ ਜੋੜਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਦੱਸਦੇ ਹਨ ਕਿ ਦਾਤਾਂ ਪਹਿਲਾਂ ਹੀ ਕੌਣ ਦੇ ਰਿਹਾ ਹੈ?','giver',
          option('giver','ਦਾਤਿ ਕਰੇ ਦਾਤਾਰੁ','ਜਿਹਨੂੰ ਕੁਝ ਦੇਣ ਦੀ ਸੋਚ ਰਹੇ ਹਾਂ ਉਹੀ ਤਾਂ ਸਾਰੀਆਂ ਦਾਤਾਂ ਦਾ ਦਾਤਾ ਹੈ।'),
          option('ask','ਦੇਹਿ ਦੇਹਿ','ਇੱਥੇ ਸਾਡੀ ਮੰਗ ਸੁਣਦੀ ਹੈ। ਅੱਗੇ ਪੜ੍ਹੋ ਕਿ ਦਿੰਦਾ ਕੌਣ ਹੈ।')),
        ask('reading','ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ ਪੜ੍ਹ ਕੇ ਲਿਫ਼ਾਫ਼ੇ ਬਾਰੇ ਕੀ ਸੋਚੋਗੇ?','grace',
          option('empty','ਦਾਤਾ ਪਹਿਲਾਂ ਹੀ ਦਿੰਦਾ ਹੈ ਤਾਂ ਕੁਝ ਵੰਡਣਾ ਬੇਕਾਰ ਹੈ।','ਪਉੜੀ ਪੁੱਛਦੀ ਹੈ ਕਿ ਆਪਾਂ ਕੀ ਭੇਟ ਕਰੀਏ। ਬਦਲੇ ਵਿੱਚ ਕੁਝ ਮੰਗੇ ਬਿਨਾਂ ਵੀ ਵੰਡਣ ਦੀ ਥਾਂ ਹੈ।'),
          option('amount','ਦਰਵਾਜ਼ਾ ਖੁੱਲ੍ਹਣ ਲਈ ਠੀਕ ਰਕਮ ਦਾ ਹਿਸਾਬ ਲਾ ਲਵਾਂ।','ਦਾਨ ਲਈ ਬਜਟ ਬਣਾਉਣਾ ਚੰਗਾ ਹੈ। ਦਰਵਾਜ਼ੇ ਦਾ ਸਬੰਧ ਮਿਹਰ ਨਾਲ ਹੈ। ਉਹਦਾ ਮੁੱਲ ਕਿੱਥੇ ਲਿਖਿਆ ਹੈ?'),
          option('grace','ਆਪਣੀ ਸਮਰੱਥਾ ਅਨੁਸਾਰ ਦੇ ਸਕਦਾ ਹਾਂ। ਖੁੱਲ੍ਹਦਿਲੀ ਨਾਲ ਮਿਹਰ ਖ਼ਰੀਦਣ ਦੀ ਆਸ ਛੱਡ ਸਕਦਾ ਹਾਂ।','ਭੇਟਾ ਦੀ ਅਹਿਮੀਅਤ ਹੋ ਸਕਦੀ ਹੈ। ਦਰਵਾਜ਼ਾ ਖੁੱਲ੍ਹਣਾ ਫੇਰ ਵੀ ਮਿਹਰ ਦੀ ਗੱਲ ਹੈ।'))
      ],
      recall:ask('recall','ਦੋਸਤ ਨੂੰ ਲੱਗਦਾ ਹੈ ਕਿ ਸਿਰਫ਼ ਮੰਗਣ ਦੇ ਸ਼ਬਦ ਜ਼ਰੂਰੀ ਹਨ। ਮੁੱਢ ਵਿੱਚ ਕਿਹੜੇ ਸ਼ਬਦ ਪਿਆਰ ਦੀ ਗੱਲ ਲਿਆਉਂਦੇ ਹਨ?','love',
        option('door','ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ','ਮਿਹਰ ਤੇ ਮੁਕਤੀ ਦੀ ਤਸਵੀਰ ਪਿੱਛੋਂ ਆਉਂਦੀ ਹੈ। ਮੁੱਢ ਵਿੱਚ ਭਾਉ ਵੇਖੋ।'),
        option('love','ਭਾਖਿਆ ਭਾਉ ਅਪਾਰੁ','ਸਵਾਲ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਭਾਉ ਪਿਆਰ ਦੀ ਗੱਲ ਲਿਆਉਂਦਾ ਹੈ।')),
      reflection:'ਜੇ ਕਿਸੇ ਨੂੰ ਕਦੇ ਮੁੱਲ ਪਤਾ ਨਾ ਲੱਗੇ ਤਾਂ ਤੁਸੀਂ ਆਪਣੀ ਭੇਟਾ ਨਾਲ ਕੀ ਆਖਣਾ ਚਾਹੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The alarm and the question',
      goal:'Connect Amrit Vela to remembrance, reflection and grace.',
      misconception:'A recorded wake-up time measures the worth of my practice.',
      scene:'An early alarm goes off. You’ve spent the last hour helping a child settle. Beside the clock is a calendar of mornings you managed to sit for paath. The empty square seems very large.',
      explanation:'After asking what to offer and what to say, Guru Nanak Dev Ji names Amrit Vela, the early hours before dawn, the true Name and reflection on divine greatness. The pauri speaks of grace and closes by turning us to the True One. Read the words after the time.',
      exercises:[
        ask('words','What completes the line after ਅੰਮ੍ਰਿਤ ਵੇਲਾ?','practice',
          option('end','ਸਭੁ ਆਪੇ ਸਚਿਆਰੁ','These words close the pauri. Stay with the line naming the early hours.'),
          option('practice','ਸਚੁ ਨਾਉ ਵਡਿਆਈ ਵੀਚਾਰੁ','The time is joined to the Name and to reflection. A tick on the calendar records only a small part.')),
        ask('application','What might the reading invite as you plan another morning?','return',
          option('tally','“I can make up the missing square by recording two sessions tomorrow.”','A calendar can help organise practice. A second tick does not measure remembrance.'),
          option('return','“I value that early time. I can plan support and come back to what I’m there to remember.”','You keep the invitation of Amrit Vela in view while acknowledging what this night asked of you.'),
          option('ignore','“If grace matters, the words about time need no attention.”','Grace matters. So do the words the pauri gives us about time and reflection.'))
      ],
      recall:ask('recall','A new app offers a trophy after thirty mornings. Which words caution against promising liberation as a reward?','grace',
        option('grace','ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ','The image connects liberation with grace. A trophy can only count occasions.'),
        option('asking','ਆਖਹਿ ਮੰਗਹਿ','That introduces our requests. Look for the image of a doorway.')),
      reflection:'What small change would make space for reflection in the life you actually have?'
    },
    {
      stage:'adult',locale:'hi',
      title:'अलार्म और एक सवाल',
      goal:'अमृत वेले का रिश्ता सिमरन, विचार और कृपा से जोड़ें।',
      misconception:'उठने का दर्ज समय मेरी साधना का मूल्य बताता है।',
      scene:'तड़के अलार्म बजता है। पिछला एक घंटा बच्चे को सुलाने में बीता। घड़ी के पास कैलेंडर पर उन सुबहों के निशान हैं जब आप पाठ के लिए बैठ पाए थे। आज का ख़ाली ख़ाना बहुत बड़ा लगता है।',
      explanation:'क्या भेंट करें और क्या कहें, इन सवालों के बाद गुरु नानक देव जी भोर से पहले के अमृत वेले, सच्चे नाम और करतार की बड़ाई पर विचार की बात करते हैं। पौड़ी में कृपा का ज़िक्र है और अंत में ध्यान सच्चे करतार पर लौटता है। समय के बाद वाले शब्द पढ़ें।',
      exercises:[
        ask('words','ਅੰਮ੍ਰਿਤ ਵੇਲਾ के बाद किन शब्दों से पंक्ति पूरी होती है?','practice',
          option('practice','ਸਚੁ ਨਾਉ ਵਡਿਆਈ ਵੀਚਾਰੁ','समय के साथ नाम और विचार जुड़े हैं। कैलेंडर का निशान इसका छोटा सा हिस्सा दर्ज करता है।'),
          option('end','ਸਭੁ ਆਪੇ ਸਚਿਆਰੁ','ये शब्द पौड़ी के अंत में हैं। अभी भोर वाली पंक्ति में रहें।')),
        ask('application','अगली सुबह की योजना में इस पढ़ाई से क्या ले सकते हैं?','return',
          option('ignore','“कृपा मायने रखती है तो समय वाले शब्दों पर ध्यान देने की ज़रूरत नहीं।”','कृपा की बात अहम है। समय और विचार के लिए आए शब्दों का भी अपना महत्व है।'),
          option('tally','“कल दो बार पाठ दर्ज करके आज का ख़ाना भर लूँगा।”','कैलेंडर से योजना बनती है। दूसरे निशान से सिमरन को कैसे मापेंगे?'),
          option('return','“तड़के का समय मेरे लिए क़ीमती है। मदद की बात करूँ और फिर याद करूँ कि मैं किसके लिए बैठता हूँ।”','आपने अमृत वेले की बात याद रखी और रात की ज़रूरत भी पहचानी।'))
      ],
      recall:ask('recall','एक ऐप तीस सुबहों के बाद ट्रॉफ़ी देता है। कौन से शब्द मुक्ति को इनाम बताने से सावधान करते हैं?','grace',
        option('asking','ਆਖਹਿ ਮੰਗਹਿ','यहाँ हमारी माँगें आती हैं। द्वार की तस्वीर ढूँढ़ें।'),
        option('grace','ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ','मुक्ति का रिश्ता कृपा से है। ट्रॉफ़ी तो बस मौक़े गिन सकती है।')),
      reflection:'आपकी मौजूदा दिनचर्या में किस छोटे से बदलाव से विचार के लिए जगह बनेगी?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਅਲਾਰਮ ਤੇ ਇੱਕ ਸਵਾਲ',
      goal:'ਅੰਮ੍ਰਿਤ ਵੇਲੇ ਦਾ ਸਬੰਧ ਸਿਮਰਨ, ਵਿਚਾਰ ਤੇ ਮਿਹਰ ਨਾਲ ਜੋੜੋ।',
      misconception:'ਉੱਠਣ ਦਾ ਦਰਜ ਕੀਤਾ ਵੇਲਾ ਮੇਰੇ ਸਿਮਰਨ ਦਾ ਮੁੱਲ ਦੱਸਦਾ ਹੈ।',
      scene:'ਤੜਕੇ ਅਲਾਰਮ ਵੱਜਦਾ ਹੈ। ਪਿਛਲਾ ਘੰਟਾ ਬੱਚੇ ਨੂੰ ਸੁਲਾਉਣ ਵਿੱਚ ਲੰਘਿਆ। ਘੜੀ ਕੋਲ ਕੈਲੰਡਰ ਉੱਤੇ ਉਨ੍ਹਾਂ ਸਵੇਰਾਂ ਦੇ ਨਿਸ਼ਾਨ ਹਨ ਜਦੋਂ ਤੁਸੀਂ ਪਾਠ ਲਈ ਬੈਠ ਸਕੇ ਸੀ। ਅੱਜ ਦਾ ਖ਼ਾਲੀ ਖ਼ਾਨਾ ਬੜਾ ਵੱਡਾ ਲੱਗਦਾ ਹੈ।',
      explanation:'ਕੀ ਭੇਟ ਕਰੀਏ ਤੇ ਕੀ ਆਖੀਏ, ਇਨ੍ਹਾਂ ਸਵਾਲਾਂ ਪਿੱਛੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪਹੁ ਫੁੱਟਣ ਤੋਂ ਪਹਿਲਾਂ ਦੇ ਅੰਮ੍ਰਿਤ ਵੇਲੇ, ਸੱਚੇ ਨਾਮ ਤੇ ਕਰਤਾਰ ਦੀ ਵਡਿਆਈ ਵਿਚਾਰਨ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਪਉੜੀ ਵਿੱਚ ਮਿਹਰ ਦਾ ਜ਼ਿਕਰ ਹੈ ਤੇ ਅਖ਼ੀਰ ਵਿੱਚ ਧਿਆਨ ਸੱਚੇ ਕਰਤਾਰ ਵੱਲ ਮੁੜਦਾ ਹੈ। ਵੇਲੇ ਤੋਂ ਅੱਗੇ ਦੇ ਸ਼ਬਦ ਪੜ੍ਹੋ।',
      exercises:[
        ask('words','ਅੰਮ੍ਰਿਤ ਵੇਲਾ ਤੋਂ ਅੱਗੇ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਨਾਲ ਪੰਕਤੀ ਪੂਰੀ ਹੁੰਦੀ ਹੈ?','practice',
          option('end','ਸਭੁ ਆਪੇ ਸਚਿਆਰੁ','ਇਹ ਸ਼ਬਦ ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਹਨ। ਅਜੇ ਤੜਕੇ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਰਹੋ।'),
          option('practice','ਸਚੁ ਨਾਉ ਵਡਿਆਈ ਵੀਚਾਰੁ','ਵੇਲੇ ਨਾਲ ਨਾਮ ਤੇ ਵਿਚਾਰ ਜੁੜੇ ਹਨ। ਕੈਲੰਡਰ ਦਾ ਨਿਸ਼ਾਨ ਇਹਦਾ ਨਿੱਕਾ ਜਿਹਾ ਹਿੱਸਾ ਦਰਜ ਕਰਦਾ ਹੈ।')),
        ask('application','ਅਗਲੀ ਸਵੇਰ ਦੀ ਵਿਉਂਤ ਵਿੱਚ ਇਸ ਪੜ੍ਹਾਈ ਤੋਂ ਕੀ ਲੈ ਸਕਦੇ ਹੋ?','return',
          option('return','“ਤੜਕੇ ਦਾ ਵੇਲਾ ਮੇਰੇ ਲਈ ਕੀਮਤੀ ਹੈ। ਮਦਦ ਦੀ ਗੱਲ ਕਰਾਂ ਤੇ ਮੁੜ ਚੇਤੇ ਕਰਾਂ ਕਿ ਮੈਂ ਕਿਹਦੇ ਲਈ ਬੈਠਦਾ ਹਾਂ।”','ਤੁਸੀਂ ਅੰਮ੍ਰਿਤ ਵੇਲੇ ਦੀ ਗੱਲ ਚੇਤੇ ਰੱਖੀ ਤੇ ਰਾਤ ਦੀ ਲੋੜ ਵੀ ਪਛਾਣੀ।'),
          option('ignore','“ਮਿਹਰ ਦੀ ਗੱਲ ਹੈ ਤਾਂ ਵੇਲੇ ਵਾਲੇ ਸ਼ਬਦਾਂ ਵੱਲ ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ ਨਹੀਂ।”','ਮਿਹਰ ਦੀ ਗੱਲ ਅਹਿਮ ਹੈ। ਵੇਲੇ ਤੇ ਵਿਚਾਰ ਲਈ ਆਏ ਸ਼ਬਦਾਂ ਦੀ ਵੀ ਆਪਣੀ ਥਾਂ ਹੈ।'),
          option('tally','“ਭਲਕੇ ਦੋ ਵਾਰ ਪਾਠ ਦਰਜ ਕਰ ਕੇ ਅੱਜ ਦਾ ਖ਼ਾਨਾ ਭਰ ਲਵਾਂਗਾ।”','ਕੈਲੰਡਰ ਨਾਲ ਵਿਉਂਤ ਬਣਦੀ ਹੈ। ਦੂਜੇ ਨਿਸ਼ਾਨ ਨਾਲ ਸਿਮਰਨ ਨੂੰ ਕਿਵੇਂ ਮਾਪੋਗੇ?'))
      ],
      recall:ask('recall','ਇੱਕ ਐਪ ਤੀਹ ਸਵੇਰਾਂ ਮਗਰੋਂ ਟਰਾਫ਼ੀ ਦਿੰਦੀ ਹੈ। ਕਿਹੜੇ ਸ਼ਬਦ ਮੁਕਤੀ ਨੂੰ ਇਨਾਮ ਆਖਣ ਤੋਂ ਸੁਚੇਤ ਕਰਦੇ ਹਨ?','grace',
        option('grace','ਨਦਰੀ ਮੋਖੁ ਦੁਆਰੁ','ਮੁਕਤੀ ਦਾ ਸਬੰਧ ਮਿਹਰ ਨਾਲ ਹੈ। ਟਰਾਫ਼ੀ ਤਾਂ ਬਸ ਵਾਰੀਆਂ ਗਿਣ ਸਕਦੀ ਹੈ।'),
        option('asking','ਆਖਹਿ ਮੰਗਹਿ','ਇੱਥੇ ਸਾਡੀਆਂ ਮੰਗਾਂ ਆਉਂਦੀਆਂ ਹਨ। ਦਰਵਾਜ਼ੇ ਦੀ ਤਸਵੀਰ ਲੱਭੋ।')),
      reflection:'ਤੁਹਾਡੇ ਅੱਜ ਦੇ ਜੀਵਨ ਵਿੱਚ ਕਿਹੜੇ ਨਿੱਕੇ ਜਿਹੇ ਫ਼ਰਕ ਨਾਲ ਵਿਚਾਰ ਲਈ ਥਾਂ ਬਣੇਗੀ?'
    }
  ]
};
