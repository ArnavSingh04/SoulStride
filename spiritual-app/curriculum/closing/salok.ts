import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const salok:Objective = {
  id:'japji.salok', order:39, passageId:'japji.salok',
  lineIds:['jp.379','jp.380','jp.381','jp.382','jp.383','jp.384','jp.385'],
  author:'Guru Nanak Dev Ji', ang:8, prerequisites:['japji.38'],
  quote:`ਸਲੋਕੁ ॥
ਪਵਣੁ ਗੁਰੂ ਪਾਣੀ ਪਿਤਾ ਮਾਤਾ ਧਰਤਿ ਮਹਤੁ ॥
ਦਿਵਸੁ ਰਾਤਿ ਦੁਇ ਦਾਈ ਦਾਇਆ ਖੇਲੈ ਸਗਲ ਜਗਤੁ ॥
ਚੰਗਿਆਈਆ ਬੁਰਿਆਈਆ ਵਾਚੈ ਧਰਮੁ ਹਦੂਰਿ ॥
ਕਰਮੀ ਆਪੋ ਆਪਣੀ ਕੇ ਨੇੜੈ ਕੇ ਦੂਰਿ ॥
ਜਿਨੀ ਨਾਮੁ ਧਿਆਇਆ ਗਏ ਮਸਕਤਿ ਘਾਲਿ ॥
ਨਾਨਕ ਤੇ ਮੁਖ ਉਜਲੇ ਕੇਤੀ ਛੁਟੀ ਨਾਲਿ ॥੧॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'A family as big as the world',
      goal:'Recognise the family picture in the closing salok.',
      misconception:'Only people appear in this family picture.',
      scene:'You lie on the grass after a game. A breeze cools you. You take a drink. What has been looking after you all this time?',
      explanation:'ਸਲੋਕੁ marks the closing verse. Guru Nanak Dev Ji calls air our Guru, water a father and the great earth a mother. Day and night look after the whole world as it plays.',
      exercises:[
        ask('words','Which words put water with a father?','water',
          option('air','ਪਵਣੁ ਗੁਰੂ','This is air with the Guru.'),
          option('water','ਪਾਣੀ ਪਿਤਾ','ਪਾਣੀ is water. ਪਿਤਾ is father.')),
        ask('reading','Who plays while day and night care for them?','world',
          option('world','The whole world.','ਸਗਲ ਜਗਤੁ makes the picture very big.'),
          option('team','Just the children in our game.','The verse takes us beyond that patch of grass.'))
      ],
      recall:ask('recall','Which part of the picture is called a great mother?','earth',
        option('night','Night','Night looks after the world with day.'),
        option('earth','Earth','Remember the ground under you.')),
      reflection:'What could you do to take care of a place where you play?'
    },
    {
      stage:'child',locale:'hi',
      title:'दुनिया जितना बड़ा परिवार',
      goal:'अंत के सलोक में परिवार का चित्र पहचानो।',
      misconception:'इस परिवार के चित्र में सिर्फ़ लोग हैं।',
      scene:'खेलकर घास पर लेट गए। हवा ने ठंडक दी। तुमने पानी पिया। इस पूरे समय कौन तुम्हारी देखभाल कर रहा था?',
      explanation:'ਸਲੋਕੁ से अंत का सलोक शुरू होता है। गुरु नानक देव जी हवा को गुरु, पानी को पिता और बड़ी धरती को माँ कहते हैं। दिन और रात की देखभाल में सारी दुनिया खेलती है।',
      exercises:[
        ask('words','कौन से शब्द पानी को पिता के साथ रखते हैं?','water',
          option('water','ਪਾਣੀ ਪਿਤਾ','ਪਾਣੀ पानी है। ਪਿਤਾ पिता हैं।'),
          option('air','ਪਵਣੁ ਗੁਰੂ','यहाँ हवा को गुरु कहा है।')),
        ask('reading','दिन और रात की देखभाल में कौन खेलता है?','world',
          option('team','बस हमारे खेल के बच्चे।','सलोक घास के उस टुकड़े से आगे जाता है।'),
          option('world','सारी दुनिया।','ਸਗਲ ਜਗਤੁ से चित्र बहुत बड़ा हो जाता है।'))
      ],
      recall:ask('recall','सलोक में किसे माँ कहा गया है?','earth',
        option('earth','धरती को।','अपने नीचे की ज़मीन याद करो।'),
        option('night','रात को।','रात दिन के साथ दुनिया की देखभाल करती है।')),
      reflection:'जहाँ तुम खेलते हो उस जगह की देखभाल कैसे कर सकते हो?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਦੁਨੀਆ ਜਿੰਨਾ ਵੱਡਾ ਪਰਿਵਾਰ',
      goal:'ਅਖ਼ੀਰਲੇ ਸਲੋਕ ਵਿੱਚ ਪਰਿਵਾਰ ਦਾ ਚਿੱਤਰ ਪਛਾਣ।',
      misconception:'ਇਸ ਪਰਿਵਾਰ ਦੇ ਚਿੱਤਰ ਵਿੱਚ ਸਿਰਫ਼ ਲੋਕ ਹਨ।',
      scene:'ਖੇਡ ਕੇ ਘਾਹ ਉੱਤੇ ਲੇਟ ਗਿਆ। ਹਵਾ ਨੇ ਠੰਢ ਪਾਈ। ਤੂੰ ਪਾਣੀ ਪੀਤਾ। ਇਹ ਸਾਰਾ ਵੇਲਾ ਕੌਣ ਤੇਰੀ ਸੰਭਾਲ ਕਰ ਰਿਹਾ ਸੀ?',
      explanation:'ਸਲੋਕੁ ਤੋਂ ਅਖ਼ੀਰਲਾ ਸਲੋਕ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਹਵਾ ਨੂੰ ਗੁਰੂ, ਪਾਣੀ ਨੂੰ ਪਿਤਾ ਤੇ ਵੱਡੀ ਧਰਤੀ ਨੂੰ ਮਾਂ ਆਖਦੇ ਹਨ। ਦਿਨ ਤੇ ਰਾਤ ਦੀ ਸੰਭਾਲ ਵਿੱਚ ਸਾਰਾ ਜਗਤ ਖੇਡਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਪਾਣੀ ਨੂੰ ਪਿਤਾ ਨਾਲ ਰੱਖਦੇ ਹਨ?','water',
          option('air','ਪਵਣੁ ਗੁਰੂ','ਇੱਥੇ ਹਵਾ ਨੂੰ ਗੁਰੂ ਆਖਿਆ ਹੈ।'),
          option('water','ਪਾਣੀ ਪਿਤਾ','ਪਾਣੀ ਪਿਤਾ ਵਾਲੀ ਜੋੜੀ ਇੱਥੇ ਹੈ।')),
        ask('reading','ਦਿਨ ਤੇ ਰਾਤ ਦੀ ਸੰਭਾਲ ਵਿੱਚ ਕੌਣ ਖੇਡਦਾ ਹੈ?','world',
          option('world','ਸਾਰੀ ਦੁਨੀਆ।','ਸਗਲ ਜਗਤੁ ਨਾਲ ਚਿੱਤਰ ਬੜਾ ਵੱਡਾ ਹੋ ਜਾਂਦਾ ਹੈ।'),
          option('team','ਬਸ ਸਾਡੀ ਖੇਡ ਦੇ ਬੱਚੇ।','ਸਲੋਕ ਘਾਹ ਦੇ ਉਸ ਟੁਕੜੇ ਤੋਂ ਅੱਗੇ ਜਾਂਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਸਲੋਕ ਵਿੱਚ ਕਿਹਨੂੰ ਮਾਂ ਆਖਿਆ ਹੈ?','earth',
        option('night','ਰਾਤ ਨੂੰ।','ਰਾਤ ਦਿਨ ਨਾਲ ਜਗਤ ਦੀ ਸੰਭਾਲ ਕਰਦੀ ਹੈ।'),
        option('earth','ਧਰਤੀ ਨੂੰ।','ਆਪਣੇ ਹੇਠਲੀ ਜ਼ਮੀਨ ਚੇਤੇ ਕਰ।')),
      reflection:'ਜਿੱਥੇ ਤੂੰ ਖੇਡਦਾ ਹੈਂ ਉਸ ਥਾਂ ਦੀ ਸੰਭਾਲ ਕਿਵੇਂ ਕਰ ਸਕਦਾ ਹੈਂ?'
    },
    {
      stage:'teen',locale:'en',
      title:'After the referee leaves',
      goal:'Notice how the image of play leads into responsibility.',
      misconception:'My choices only count when somebody sees them.',
      scene:'After practice the referee goes home. A younger player asks if the ball was out. You were the only one close enough to see it cross the line.',
      explanation:'Day and night care for the world at play. Then the salok speaks of good and harmful deeds being considered by Dharam, divine justice, in the presence of the One. The image of play still leaves us responsible for our own part.',
      exercises:[
        ask('words','Which pair shifts attention to the quality of our actions?','deeds',
          option('deeds','ਚੰਗਿਆਈਆ ਬੁਰਿਆਈਆ','Good and bad are both brought into view.'),
          option('time','ਦਿਵਸੁ ਰਾਤਿ','Day and night belong to the picture just before.')),
        ask('application','What is still your responsibility after the referee leaves?','truth',
          option('score','Deciding what everyone on the field deserves.','Seeing the ball gives you one piece of knowledge.'),
          option('truth','Saying what I saw, even if the final call belongs to someone else.','You can answer for your own words.'))
      ],
      recall:ask('recall','What comes immediately before the lines on deeds?','play',
        option('play','The whole world at play.','The verse moves from being cared for to how we act.'),
        option('light','Radiant faces.','That image comes at the very end.')),
      reflection:'When has a small decision mattered after the game was over?'
    },
    {
      stage:'teen',locale:'hi',
      title:'रेफ़री के जाने के बाद',
      goal:'देखो कि खेल के चित्र से ज़िम्मेदारी की बात कैसे आती है।',
      misconception:'मेरी पसंद तभी मायने रखती है जब कोई देखता है।',
      scene:'अभ्यास के बाद रेफ़री घर चले गए। छोटा खिलाड़ी पूछता है कि गेंद बाहर थी क्या। सिर्फ़ तुमने गेंद को लकीर पार करते देखा।',
      explanation:'दिन और रात खेलती दुनिया को सँभालते हैं। फिर सलोक में प्रभु की हज़ूरी में धर्म यानी ईश्वरीय न्याय के सामने भले और बुरे कामों की परख आती है। खेल में भी अपने हिस्से की ज़िम्मेदारी है।',
      exercises:[
        ask('words','कौन से शब्द भले और बुरे कामों की बात करते हैं?','deeds',
          option('time','ਦਿਵਸੁ ਰਾਤਿ','दिन और रात ठीक पहले के चित्र में हैं।'),
          option('deeds','ਚੰਗਿਆਈਆ ਬੁਰਿਆਈਆ','भलाई और बुराई दोनों सामने हैं।')),
        ask('application','रेफ़री के जाने के बाद तुम्हारी ज़िम्मेदारी क्या है?','truth',
          option('truth','जो देखा वह बताऊँ, भले आख़िरी फ़ैसला किसी और का हो।','अपने बोल की ज़िम्मेदारी ले सकते हो।'),
          option('score','तय करूँ कि मैदान में कौन किस लायक है।','गेंद देखने से एक बात पता चली थी।'))
      ],
      recall:ask('recall','कामों की पंक्तियों से ठीक पहले क्या आता है?','play',
        option('light','उजले चेहरे।','यह चित्र बिलकुल अंत में है।'),
        option('play','खेलती हुई सारी दुनिया।','देखभाल मिलने से बात हमारे काम तक आती है।')),
      reflection:'खेल के बाद कब कोई छोटा फ़ैसला ज़रूरी लगा?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਰੈਫ਼ਰੀ ਦੇ ਜਾਣ ਮਗਰੋਂ',
      goal:'ਵੇਖ ਕਿ ਖੇਡ ਦੇ ਚਿੱਤਰ ਤੋਂ ਜ਼ਿੰਮੇਵਾਰੀ ਦੀ ਗੱਲ ਕਿਵੇਂ ਆਉਂਦੀ ਹੈ।',
      misconception:'ਮੇਰੀ ਚੋਣ ਉਦੋਂ ਹੀ ਮਾਇਨੇ ਰੱਖਦੀ ਹੈ ਜਦੋਂ ਕੋਈ ਵੇਖਦਾ ਹੈ।',
      scene:'ਅਭਿਆਸ ਮਗਰੋਂ ਰੈਫ਼ਰੀ ਘਰ ਚਲੇ ਗਏ। ਨਿੱਕਾ ਖਿਡਾਰੀ ਪੁੱਛਦਾ ਹੈ ਕਿ ਗੇਂਦ ਬਾਹਰ ਸੀ ਕੀ। ਸਿਰਫ਼ ਤੂੰ ਹੀ ਗੇਂਦ ਨੂੰ ਲਕੀਰ ਪਾਰ ਕਰਦਿਆਂ ਵੇਖਿਆ।',
      explanation:'ਦਿਨ ਤੇ ਰਾਤ ਖੇਡਦੇ ਜਗਤ ਨੂੰ ਸੰਭਾਲਦੇ ਹਨ। ਫੇਰ ਸਲੋਕ ਵਿੱਚ ਪ੍ਰਭੂ ਦੀ ਹਜ਼ੂਰੀ ਵਿੱਚ ਧਰਮ ਯਾਨੀ ਰੱਬੀ ਨਿਆਂ ਅੱਗੇ ਚੰਗੇ ਤੇ ਮਾੜੇ ਕੰਮਾਂ ਦੀ ਪਰਖ ਆਉਂਦੀ ਹੈ। ਖੇਡ ਵਿੱਚ ਵੀ ਆਪਣੇ ਹਿੱਸੇ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਚੰਗੇ ਤੇ ਮਾੜੇ ਕੰਮਾਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ?','deeds',
          option('deeds','ਚੰਗਿਆਈਆ ਬੁਰਿਆਈਆ','ਚੰਗਿਆਈ ਤੇ ਬੁਰਿਆਈ ਦੋਵੇਂ ਸਾਹਮਣੇ ਹਨ।'),
          option('time','ਦਿਵਸੁ ਰਾਤਿ','ਦਿਨ ਤੇ ਰਾਤ ਐਨ ਪਹਿਲਾਂ ਦੇ ਚਿੱਤਰ ਵਿੱਚ ਹਨ।')),
        ask('application','ਰੈਫ਼ਰੀ ਦੇ ਜਾਣ ਮਗਰੋਂ ਤੇਰੀ ਜ਼ਿੰਮੇਵਾਰੀ ਕੀ ਹੈ?','truth',
          option('score','ਮਿੱਥਾਂ ਕਿ ਮੈਦਾਨ ਵਿੱਚ ਕੌਣ ਕਾਹਦੇ ਲਾਇਕ ਹੈ।','ਗੇਂਦ ਵੇਖਣ ਤੋਂ ਇੱਕ ਗੱਲ ਪਤਾ ਲੱਗੀ ਸੀ।'),
          option('truth','ਜੋ ਵੇਖਿਆ ਉਹ ਦੱਸਾਂ, ਭਾਵੇਂ ਅਖ਼ੀਰਲਾ ਫ਼ੈਸਲਾ ਕਿਸੇ ਹੋਰ ਦਾ ਹੋਵੇ।','ਆਪਣੇ ਬੋਲ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਲੈ ਸਕਦਾ ਹੈਂ।'))
      ],
      recall:ask('recall','ਕੰਮਾਂ ਦੀਆਂ ਪੰਕਤੀਆਂ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕੀ ਆਉਂਦਾ ਹੈ?','play',
        option('play','ਖੇਡਦਾ ਹੋਇਆ ਸਾਰਾ ਜਗਤ।','ਸੰਭਾਲ ਮਿਲਣ ਤੋਂ ਗੱਲ ਸਾਡੇ ਕੰਮਾਂ ਤੱਕ ਆਉਂਦੀ ਹੈ।'),
        option('light','ਉੱਜਲੇ ਮੁਖ।','ਇਹ ਚਿੱਤਰ ਐਨ ਅਖ਼ੀਰ ਉੱਤੇ ਹੈ।')),
      reflection:'ਖੇਡ ਮਗਰੋਂ ਕਦੋਂ ਕੋਈ ਨਿੱਕਾ ਫ਼ੈਸਲਾ ਜ਼ਰੂਰੀ ਲੱਗਿਆ?'
    },
    {
      stage:'young',locale:'en',
      title:'Two names on one report',
      goal:'Read near and far alongside each person’s actions.',
      misconception:'A shared result tells me where each person stands spiritually.',
      scene:'You and a colleague receive the same recognition for a project. You remember a promise you did not keep. They covered for you. What can a joint award tell either of you?',
      explanation:'The salok places actions in the presence of divine justice. ਆਪੋ ਆਪਣੀ draws attention to each person’s own deeds. Near and far describe a spiritual relationship with the One. An award gives us no way to rank each other.',
      exercises:[
        ask('words','Which words bring responsibility back to each person?','own',
          option('world','ਸਗਲ ਜਗਤੁ','That takes in the whole world earlier.'),
          option('own','ਆਪੋ ਆਪਣੀ','The line turns to what each person does.')),
        ask('application','Which question follows that turn?','repair',
          option('repair','“What can I do about the promise I broke?”','Your own part is available for reflection and repair.'),
          option('rank','“Which of us is now closer to the One?”','An award cannot answer that for either of you.'))
      ],
      recall:ask('recall','What pair follows the words about each person’s actions?','near',
        option('time','Day and night','That earlier pair cares for the world.'),
        option('near','Near and far','Look for ਨੇੜੈ and ਦੂਰਿ.')),
      reflection:'Where do your own choices need a second look after a shared success?'
    },
    {
      stage:'young',locale:'hi',
      title:'एक रिपोर्ट पर दो नाम',
      goal:'पास और दूर को अपने-अपने कर्मों के साथ पढ़ें।',
      misconception:'साझा नतीजे से हर व्यक्ति की आध्यात्मिक स्थिति पता चलती है।',
      scene:'एक काम के लिए आपको और साथी को बराबर सम्मान मिला। एक अधूरा वादा याद आया। साथी ने आपकी कमी पूरी की थी। साझा इनाम क्या बता सकता है?',
      explanation:'सलोक में कर्म प्रभु की हज़ूरी में परखे जाते हैं। ਆਪੋ ਆਪਣੀ से हर व्यक्ति के अपने कर्म पर ध्यान जाता है। पास और दूर प्रभु से आत्मिक रिश्ते की बात है। इनाम से एक-दूसरे का दर्जा तय नहीं होता।',
      exercises:[
        ask('words','कौन से बोल ज़िम्मेदारी हर व्यक्ति के पास लौटाते हैं?','own',
          option('own','ਆਪੋ ਆਪਣੀ','पंक्ति हर किसी के अपने काम पर मुड़ती है।'),
          option('world','ਸਗਲ ਜਗਤੁ','वह पहले की सारी दुनिया है।')),
        ask('application','इस मोड़ से कौन सा सवाल निकलता है?','repair',
          option('rank','“हममें से प्रभु के ज़्यादा पास कौन है?”','इनाम इसका जवाब नहीं देगा।'),
          option('repair','“जो वादा तोड़ा उसके लिए अब क्या कर सकता हूँ?”','अपने हिस्से पर विचार और सुधार कर सकते हैं।'))
      ],
      recall:ask('recall','अपने-अपने कर्मों के बाद कौन सी जोड़ी आती है?','near',
        option('near','पास और दूर।','ਨੇੜੈ और ਦੂਰਿ देखें।'),
        option('time','दिन और रात।','वह पहली जोड़ी दुनिया को सँभालती है।')),
      reflection:'साझा सफलता के बाद अपने किस फ़ैसले को फिर देखना चाहेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਇੱਕ ਰਿਪੋਰਟ ਉੱਤੇ ਦੋ ਨਾਂ',
      goal:'ਨੇੜੇ ਤੇ ਦੂਰ ਨੂੰ ਆਪੋ-ਆਪਣੇ ਕਰਮਾਂ ਨਾਲ ਪੜ੍ਹੋ।',
      misconception:'ਸਾਂਝੇ ਨਤੀਜੇ ਤੋਂ ਹਰ ਜੀਅ ਦੀ ਆਤਮਕ ਹਾਲਤ ਪਤਾ ਲੱਗਦੀ ਹੈ।',
      scene:'ਇੱਕ ਕੰਮ ਲਈ ਤੁਹਾਨੂੰ ਤੇ ਸਾਥੀ ਨੂੰ ਬਰਾਬਰ ਮਾਣ ਮਿਲਿਆ। ਇੱਕ ਅਧੂਰਾ ਵਾਅਦਾ ਚੇਤੇ ਆਇਆ। ਸਾਥੀ ਨੇ ਤੁਹਾਡੀ ਘਾਟ ਪੂਰੀ ਕੀਤੀ ਸੀ। ਸਾਂਝਾ ਇਨਾਮ ਕੀ ਦੱਸ ਸਕਦਾ ਹੈ?',
      explanation:'ਸਲੋਕ ਵਿੱਚ ਕਰਮ ਪ੍ਰਭੂ ਦੀ ਹਜ਼ੂਰੀ ਵਿੱਚ ਪਰਖੇ ਜਾਂਦੇ ਹਨ। ਆਪੋ ਆਪਣੀ ਤੋਂ ਹਰ ਜੀਅ ਦੇ ਆਪਣੇ ਕਰਮ ਵੱਲ ਧਿਆਨ ਜਾਂਦਾ ਹੈ। ਨੇੜੇ ਤੇ ਦੂਰ ਪ੍ਰਭੂ ਨਾਲ ਆਤਮਕ ਰਿਸ਼ਤੇ ਦੀ ਗੱਲ ਹੈ। ਇਨਾਮ ਤੋਂ ਇੱਕ-ਦੂਜੇ ਦਾ ਦਰਜਾ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਜ਼ਿੰਮੇਵਾਰੀ ਹਰ ਜੀਅ ਕੋਲ ਮੋੜਦੇ ਹਨ?','own',
          option('world','ਸਗਲ ਜਗਤੁ','ਉਹ ਪਹਿਲਾਂ ਦਾ ਸਾਰਾ ਜਗਤ ਹੈ।'),
          option('own','ਆਪੋ ਆਪਣੀ','ਪੰਕਤੀ ਹਰ ਕਿਸੇ ਦੇ ਆਪਣੇ ਕੰਮ ਵੱਲ ਮੁੜਦੀ ਹੈ।')),
        ask('application','ਇਸ ਮੋੜ ਤੋਂ ਕਿਹੜਾ ਸਵਾਲ ਨਿਕਲਦਾ ਹੈ?','repair',
          option('repair','“ਜੋ ਵਾਅਦਾ ਤੋੜਿਆ ਉਹਦੇ ਲਈ ਹੁਣ ਕੀ ਕਰ ਸਕਦਾ ਹਾਂ?”','ਆਪਣੇ ਹਿੱਸੇ ਬਾਰੇ ਵਿਚਾਰ ਤੇ ਸੁਧਾਰ ਕਰ ਸਕਦੇ ਹੋ।'),
          option('rank','“ਸਾਡੇ ਵਿੱਚੋਂ ਪ੍ਰਭੂ ਦੇ ਵੱਧ ਨੇੜੇ ਕੌਣ ਹੈ?”','ਇਨਾਮ ਇਹਦਾ ਜਵਾਬ ਨਹੀਂ ਦੇਵੇਗਾ।'))
      ],
      recall:ask('recall','ਆਪੋ-ਆਪਣੇ ਕਰਮਾਂ ਮਗਰੋਂ ਕਿਹੜੀ ਜੋੜੀ ਆਉਂਦੀ ਹੈ?','near',
        option('time','ਦਿਨ ਤੇ ਰਾਤ।','ਉਹ ਪਹਿਲੀ ਜੋੜੀ ਜਗਤ ਨੂੰ ਸੰਭਾਲਦੀ ਹੈ।'),
        option('near','ਨੇੜੇ ਤੇ ਦੂਰ।','ਨੇੜੈ ਤੇ ਦੂਰਿ ਵੇਖੋ।')),
      reflection:'ਸਾਂਝੀ ਕਾਮਯਾਬੀ ਮਗਰੋਂ ਆਪਣਾ ਕਿਹੜਾ ਫ਼ੈਸਲਾ ਫੇਰ ਵੇਖਣਾ ਚਾਹੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The last word is “with”',
      goal:'Hold personal effort and shared liberation together in the closing salok.',
      misconception:'A path of remembrance concerns only the person practising it.',
      scene:'An older relative made time for Naam every morning. Years later you learn how many people began their own practice by sitting beside her. You had thought she sat alone.',
      explanation:'The salok first speaks of each person’s deeds. It closes with those who remembered Naam and gave themselves to sustained effort. Their faces shine, and many are freed with them. That final ਨਾਲਿ opens the picture beyond a solitary life.',
      exercises:[
        ask('words','Which words appear in the same line as ਨਾਮੁ ਧਿਆਇਆ?','effort',
          option('effort','ਮਸਕਤਿ ਘਾਲਿ','These words bring the labour of practice into the line.'),
          option('light','ਮੁਖ ਉਜਲੇ','The image of radiant faces comes in the next line.')),
        ask('reading','What changes between ਆਪੋ ਆਪਣੀ and ਨਾਲਿ?','shared',
          option('gone','One person’s effort cancels everyone else’s responsibility.','The earlier words about deeds remain in the salok.'),
          option('shared','Each person’s deeds matter, and freedom can reach many together.','Read the two phrases across the final lines.')),
        ask('application','What can the memory of sitting together illustrate?','influence',
          option('influence','One life of practice may touch others.','The memory helps us approach the image, without measuring anyone’s liberation.'),
          option('proof','A count of visitors proves how many people were liberated.','The verse supplies no such test.'))
      ],
      recall:ask('recall','Which word carries companionship to the very end of Japji Sahib?','with',
        option('own','ਆਪਣੀ','This earlier word points to one’s own part.'),
        option('with','ਨਾਲਿ','“With” is the final word before the numeral.')),
      reflection:'Whose company has changed the way you remember the One?'
    },
    {
      stage:'adult',locale:'hi',
      title:'आख़िरी शब्द है “साथ”',
      goal:'अंत के सलोक में अपनी मेहनत और कई लोगों की मुक्ति साथ देखें।',
      misconception:'नाम सिमरने का असर बस सिमरने वाले तक रहता है।',
      scene:'घर की एक बुज़ुर्ग हर सुबह नाम के लिए समय निकालती थीं। बरसों बाद पता चला कि कितनों ने उनके पास बैठकर शुरुआत की। आप समझते थे वे अकेली बैठती थीं।',
      explanation:'सलोक पहले अपने-अपने कर्म की बात करता है। अंत में वे हैं जिन्होंने नाम ध्याया और मेहनत की। उनके चेहरे उजले हैं और उनके साथ कितनों को मुक्ति मिली। आख़िरी ਨਾਲਿ से चित्र एक जीवन से आगे खुलता है।',
      exercises:[
        ask('words','ਨਾਮੁ ਧਿਆਇਆ वाली पंक्ति में कौन से शब्द हैं?','effort',
          option('light','ਮੁਖ ਉਜਲੇ','उजले चेहरों का चित्र अगली पंक्ति में है।'),
          option('effort','ਮਸਕਤਿ ਘਾਲਿ','इन बोलों से अभ्यास की मेहनत पंक्ति में आती है।')),
        ask('reading','ਆਪੋ ਆਪਣੀ से ਨਾਲਿ तक क्या बदला?','shared',
          option('shared','अपने कर्म मायने रखते हैं और मुक्ति कई लोगों तक साथ पहुँच सकती है।','आख़िरी पंक्तियों में दोनों को जोड़कर पढ़ें।'),
          option('gone','एक की मेहनत से बाक़ी सबकी ज़िम्मेदारी ख़त्म हो गई।','कर्म वाली बात अभी भी सलोक में है।')),
        ask('application','साथ बैठने की याद से क्या समझ सकते हैं?','influence',
          option('proof','आने वालों की गिनती से पता चला कि कितनों को मुक्ति मिली।','सलोक ऐसी कसौटी नहीं देता।'),
          option('influence','एक के सिमरन का असर औरों पर भी पड़ सकता है।','याद से चित्र समझते हैं। किसी की मुक्ति नहीं मापते।'))
      ],
      recall:ask('recall','जपुजी साहिब के बिलकुल अंत तक संग का भाव कौन सा शब्द लाता है?','with',
        option('with','ਨਾਲਿ','अंक से पहले आख़िरी शब्द “साथ” है।'),
        option('own','ਆਪਣੀ','यह पहले अपना हिस्सा दिखाता है।')),
      reflection:'किसके साथ ने प्रभु को याद करने का आपका ढंग बदला है?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਅਖ਼ੀਰਲਾ ਸ਼ਬਦ ਹੈ “ਨਾਲਿ”',
      goal:'ਅਖ਼ੀਰਲੇ ਸਲੋਕ ਵਿੱਚ ਆਪਣੀ ਘਾਲ ਤੇ ਕਈਆਂ ਦੀ ਮੁਕਤੀ ਇਕੱਠੀਆਂ ਵੇਖੋ।',
      misconception:'ਨਾਮ ਸਿਮਰਨ ਦਾ ਅਸਰ ਸਿਰਫ਼ ਸਿਮਰਨ ਕਰਨ ਵਾਲੇ ਤੱਕ ਰਹਿੰਦਾ ਹੈ।',
      scene:'ਘਰ ਦੀ ਇੱਕ ਬਜ਼ੁਰਗ ਹਰ ਸਵੇਰ ਨਾਮ ਲਈ ਸਮਾਂ ਕੱਢਦੀ ਸੀ। ਵਰ੍ਹਿਆਂ ਮਗਰੋਂ ਪਤਾ ਲੱਗਾ ਕਿ ਕਿੰਨਿਆਂ ਨੇ ਉਹਦੇ ਕੋਲ ਬਹਿ ਕੇ ਸ਼ੁਰੂਆਤ ਕੀਤੀ। ਤੁਸੀਂ ਸਮਝਦੇ ਸੀ ਉਹ ਇਕੱਲੀ ਬਹਿੰਦੀ ਸੀ।',
      explanation:'ਸਲੋਕ ਪਹਿਲਾਂ ਆਪੋ-ਆਪਣੇ ਕਰਮ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ। ਅਖ਼ੀਰ ਉੱਤੇ ਉਹ ਹਨ ਜਿਨ੍ਹਾਂ ਨੇ ਨਾਮ ਧਿਆਇਆ ਤੇ ਘਾਲ ਘਾਲੀ। ਉਨ੍ਹਾਂ ਦੇ ਮੁਖ ਉੱਜਲੇ ਹਨ ਤੇ ਉਨ੍ਹਾਂ ਨਾਲ ਕਿੰਨਿਆਂ ਨੂੰ ਮੁਕਤੀ ਮਿਲੀ। ਅਖ਼ੀਰਲੇ ਨਾਲਿ ਤੋਂ ਚਿੱਤਰ ਇੱਕ ਜੀਵਨ ਤੋਂ ਅੱਗੇ ਖੁੱਲ੍ਹਦਾ ਹੈ।',
      exercises:[
        ask('words','ਨਾਮੁ ਧਿਆਇਆ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਕਿਹੜੇ ਬੋਲ ਹਨ?','effort',
          option('effort','ਮਸਕਤਿ ਘਾਲਿ','ਇਨ੍ਹਾਂ ਬੋਲਾਂ ਨਾਲ ਅਭਿਆਸ ਦੀ ਮਿਹਨਤ ਪੰਕਤੀ ਵਿੱਚ ਆਉਂਦੀ ਹੈ।'),
          option('light','ਮੁਖ ਉਜਲੇ','ਉੱਜਲੇ ਮੁਖਾਂ ਦਾ ਚਿੱਤਰ ਅਗਲੀ ਪੰਕਤੀ ਵਿੱਚ ਹੈ।')),
        ask('reading','ਆਪੋ ਆਪਣੀ ਤੋਂ ਨਾਲਿ ਤੱਕ ਕੀ ਬਦਲਿਆ?','shared',
          option('gone','ਇੱਕ ਦੀ ਮਿਹਨਤ ਨਾਲ ਬਾਕੀ ਸਾਰਿਆਂ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਮੁੱਕ ਗਈ।','ਕਰਮ ਵਾਲੀ ਗੱਲ ਅਜੇ ਵੀ ਸਲੋਕ ਵਿੱਚ ਹੈ।'),
          option('shared','ਆਪਣੇ ਕਰਮ ਮਾਇਨੇ ਰੱਖਦੇ ਹਨ ਤੇ ਮੁਕਤੀ ਕਈਆਂ ਤੱਕ ਇਕੱਠੀ ਪਹੁੰਚ ਸਕਦੀ ਹੈ।','ਅਖ਼ੀਰਲੀਆਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਦੋਵੇਂ ਜੋੜ ਕੇ ਪੜ੍ਹੋ।')),
        ask('application','ਨਾਲ ਬਹਿਣ ਦੀ ਯਾਦ ਤੋਂ ਕੀ ਸਮਝ ਸਕਦੇ ਹਾਂ?','influence',
          option('influence','ਇੱਕ ਦੇ ਸਿਮਰਨ ਦਾ ਅਸਰ ਹੋਰਨਾਂ ਉੱਤੇ ਵੀ ਪੈ ਸਕਦਾ ਹੈ।','ਯਾਦ ਤੋਂ ਚਿੱਤਰ ਸਮਝਦੇ ਹਾਂ। ਕਿਸੇ ਦੀ ਮੁਕਤੀ ਨਹੀਂ ਮਿਣਦੇ।'),
          option('proof','ਆਉਣ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ ਤੋਂ ਪਤਾ ਲੱਗਾ ਕਿ ਕਿੰਨਿਆਂ ਨੂੰ ਮੁਕਤੀ ਮਿਲੀ।','ਸਲੋਕ ਅਜਿਹੀ ਕਸੌਟੀ ਨਹੀਂ ਦਿੰਦਾ।'))
      ],
      recall:ask('recall','ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਐਨ ਅਖ਼ੀਰ ਤੱਕ ਸੰਗ ਦਾ ਭਾਵ ਕਿਹੜਾ ਸ਼ਬਦ ਲਿਆਉਂਦਾ ਹੈ?','with',
        option('own','ਆਪਣੀ','ਇਹ ਪਹਿਲਾਂ ਆਪਣਾ ਹਿੱਸਾ ਵਿਖਾਉਂਦਾ ਹੈ।'),
        option('with','ਨਾਲਿ','ਅੰਕ ਤੋਂ ਪਹਿਲਾਂ ਅਖ਼ੀਰਲਾ ਸ਼ਬਦ “ਨਾਲਿ” ਹੈ।')),
      reflection:'ਕਿਹਦੀ ਸੰਗਤ ਨੇ ਪ੍ਰਭੂ ਨੂੰ ਚੇਤੇ ਕਰਨ ਦਾ ਤੁਹਾਡਾ ਢੰਗ ਬਦਲਿਆ ਹੈ?'
    }
  ]
};
