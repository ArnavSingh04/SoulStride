import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const direction:Objective = {
  id:'japji.14', order:14, passageId:'japji.14',
  lineIds:['jp.097','jp.098','jp.099','jp.100','jp.101','jp.102'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.13'],
  quote:`ਮੰਨੈ ਮਾਰਗਿ ਠਾਕ ਨ ਪਾਇ ॥
ਮੰਨੈ ਪਤਿ ਸਿਉ ਪਰਗਟੁ ਜਾਇ ॥
ਮੰਨੈ ਮਗੁ ਨ ਚਲੈ ਪੰਥੁ ॥
ਮੰਨੈ ਧਰਮ ਸੇਤੀ ਸਨਬੰਧੁ ॥
ਐਸਾ ਨਾਮੁ ਨਿਰੰਜਨੁ ਹੋਇ ॥
ਜੇ ਕੋ ਮੰਨਿ ਜਾਣੈ ਮਨਿ ਕੋਇ ॥੧੪॥`,
  variants:[
    {
      stage:'child', locale:'en',
      title:'A tree across the road',
      goal:'Find the path you can follow even when a road closes.',
      misconception:'Remembering the One keeps every street open.',
      scene:'You promised to help Nan sort socks. A fallen tree blocks her street. Dad stops the car. “We’ll have to go round.”',
      explanation:'Guru Nanak Dev Ji speaks of a path that stays open when we take the Name of the One to heart. A clue comes later. The path has to do with dharam, living rightly.',
      exercises:[
        ask('words','Which word means a block in the way?','block',
          option('path','ਮਾਰਗਿ','This means on the path. Look one word further.'),
          option('block','ਠਾਕ','A block! The little ਨ after it says no.')),
        ask('application','What is still open to you?','promise',
          option('promise','Keeping my promise by going round with Dad.','The street is blocked. You can still be someone Nan can count on.'),
          option('road','That same street, as soon as I remember the One.','The tree is still there. Think about the kind of path in the fourth line.'))
      ],
      recall:ask('recall','Rain stops a picnic. Can you still share the food indoors?','share',
        option('wait','Only if the rain stops first.','Rain changed the picnic place. What about sharing?'),
        option('share','Yes, sharing can move inside too.','A plan can change while the way of caring stays open.')),
      reflection:'When did you find another way to help?'
    },
    {
      stage:'child', locale:'hi',
      title:'सड़क पर गिरा पेड़',
      goal:'वह राह ढूँढ़ो जो सड़क बंद होने पर भी खुली है।',
      misconception:'करतार को याद करो तो हर सड़क खुली रहती है।',
      scene:'तुमने नानी के मोज़ों की जोड़ियाँ बनाने का वादा किया। उनकी गली में पेड़ गिरा है। पापा ने गाड़ी रोकी, “घूमकर जाना पड़ेगा।”',
      explanation:'गुरु नानक देव जी ऐसी राह की बात करते हैं जो करतार के नाम में मन लगाने से खुली रहती है। आगे एक सुराग़ है। इस राह का रिश्ता धर्म से है, यानी सही ढंग से जीने से।',
      exercises:[
        ask('words','राह की रुकावट के लिए कौन सा शब्द है?','block',
          option('block','ਠਾਕ','रुकावट! उसके आगे छोटा सा ਨ है, यानी नहीं।'),
          option('path','ਮਾਰਗਿ','इसका मतलब है राह में। एक शब्द आगे देखो।')),
        ask('application','तुम्हारे लिए कौन सी राह खुली है?','promise',
          option('road','करतार को याद करते ही वही गली खुल जाएगी।','पेड़ अभी वहीं है। चौथी पंक्ति में कैसी राह की बात है?'),
          option('promise','पापा के साथ घूमकर जाकर वादा निभाना।','गली बंद है। फिर भी नानी तुम पर भरोसा कर सकती हैं।'))
      ],
      recall:ask('recall','बारिश से पिकनिक रुक गई। क्या घर में खाना बाँट सकते हो?','share',
        option('share','हाँ, घर में भी बाँट सकते हैं।','जगह बदली, एक दूसरे का ख़याल रखने की राह खुली है।'),
        option('wait','पहले बारिश रुकनी चाहिए।','बारिश ने बाहर बैठना रोका। बाँटना भी?')),
      reflection:'तुमने मदद का कोई दूसरा रास्ता कब ढूँढ़ा?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਸੜਕ ਉੱਤੇ ਡਿੱਗਾ ਰੁੱਖ',
      goal:'ਉਹ ਰਾਹ ਲੱਭ ਜੋ ਸੜਕ ਬੰਦ ਹੋਣ ਉੱਤੇ ਵੀ ਖੁੱਲ੍ਹਾ ਹੈ।',
      misconception:'ਕਰਤਾਰ ਨੂੰ ਚੇਤੇ ਕਰੀਏ ਤਾਂ ਹਰ ਸੜਕ ਖੁੱਲ੍ਹੀ ਰਹਿੰਦੀ ਹੈ।',
      scene:'ਤੂੰ ਨਾਨੀ ਦੀਆਂ ਜੁਰਾਬਾਂ ਦੇ ਜੋੜੇ ਬਣਾਉਣ ਦਾ ਵਾਅਦਾ ਕੀਤਾ। ਉਹਨਾਂ ਦੀ ਗਲੀ ਵਿਚ ਰੁੱਖ ਡਿੱਗ ਪਿਆ। ਪਾਪਾ ਨੇ ਗੱਡੀ ਰੋਕੀ, “ਘੁੰਮ ਕੇ ਜਾਣਾ ਪਵੇਗਾ।”',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਉਸ ਰਾਹ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਕਰਤਾਰ ਦੇ ਨਾਮ ਵਿਚ ਮਨ ਲਾਇਆਂ ਖੁੱਲ੍ਹਾ ਰਹਿੰਦਾ ਹੈ। ਅੱਗੇ ਇਕ ਇਸ਼ਾਰਾ ਹੈ। ਇਸ ਰਾਹ ਦਾ ਧਰਮ ਨਾਲ ਜੋੜ ਹੈ, ਭਾਵ ਚੰਗੀ ਤਰ੍ਹਾਂ ਜੀਉਣ ਨਾਲ।',
      exercises:[
        ask('words','ਰਾਹ ਵਿਚ ਰੋਕ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਹੈ?','block',
          option('path','ਮਾਰਗਿ','ਇਹਦਾ ਭਾਵ ਹੈ ਰਾਹ ਵਿਚ। ਇਕ ਸ਼ਬਦ ਅੱਗੇ ਵੇਖ।'),
          option('block','ਠਾਕ','ਰੋਕ! ਇਹਦੇ ਅੱਗੇ ਨਿੱਕਾ ਜਿਹਾ ਨ ਹੈ, ਭਾਵ ਨਹੀਂ।')),
        ask('application','ਤੇਰੇ ਲਈ ਕਿਹੜਾ ਰਾਹ ਖੁੱਲ੍ਹਾ ਹੈ?','promise',
          option('promise','ਪਾਪਾ ਨਾਲ ਘੁੰਮ ਕੇ ਜਾ ਕੇ ਵਾਅਦਾ ਨਿਭਾਉਣਾ।','ਗਲੀ ਬੰਦ ਹੈ। ਤਾਂ ਵੀ ਨਾਨੀ ਤੇਰੇ ਉੱਤੇ ਭਰੋਸਾ ਕਰ ਸਕਦੇ ਹਨ।'),
          option('road','ਕਰਤਾਰ ਨੂੰ ਯਾਦ ਕਰਦਿਆਂ ਹੀ ਉਹੀ ਗਲੀ ਖੁੱਲ੍ਹ ਜਾਵੇਗੀ।','ਰੁੱਖ ਅਜੇ ਉੱਥੇ ਹੀ ਹੈ। ਚੌਥੀ ਤੁਕ ਵਿਚ ਕਿਹੋ ਜਿਹੇ ਰਾਹ ਦੀ ਗੱਲ ਹੈ?'))
      ],
      recall:ask('recall','ਮੀਂਹ ਨੇ ਪਿਕਨਿਕ ਰੋਕ ਦਿੱਤੀ। ਕੀ ਘਰ ਵਿਚ ਖਾਣਾ ਵੰਡ ਸਕਦੇ ਹਾਂ?','share',
        option('wait','ਪਹਿਲਾਂ ਮੀਂਹ ਹਟੇ ਤਾਂ ਹੀ।','ਮੀਂਹ ਨੇ ਬਾਹਰ ਬੈਠਣਾ ਰੋਕਿਆ। ਵੰਡਣਾ ਵੀ?'),
        option('share','ਹਾਂ, ਘਰ ਅੰਦਰ ਵੀ ਵੰਡ ਸਕਦੇ ਹਾਂ।','ਥਾਂ ਬਦਲ ਗਈ। ਇਕ ਦੂਜੇ ਦਾ ਖ਼ਿਆਲ ਰੱਖਣ ਦਾ ਰਾਹ ਖੁੱਲ੍ਹਾ ਹੈ।')),
      reflection:'ਤੂੰ ਮਦਦ ਕਰਨ ਦਾ ਕੋਈ ਹੋਰ ਰਾਹ ਕਦੋਂ ਲੱਭਿਆ?'
    },
    {
      stage:'teen', locale:'en',
      title:'A medal for fair play',
      goal:'Read honour alongside a bond with dharam.',
      misconception:'The award decides whether the team played honourably.',
      scene:'Your team won the fair play medal. Then your captain admits she saw the last ball touch her hand. The referee had asked and she kept quiet. She wants to tell him now.',
      explanation:'Pauri fourteen links taking Naam to heart with honour. Two lines later comes a bond with dharam, a way of living rightly. Read those together when the medal and the truth pull apart.',
      exercises:[
        ask('words','Which phrase means “with honour”?','honour',
          option('honour','ਪਤਿ ਸਿਉ','Now follow the next two lines to ਧਰਮ.'),
          option('bond','ਸਨਬੰਧੁ','This means a connection. Look in the second line for honour.')),
        ask('application','What would support your captain’s wish to act honourably?','go',
          option('keep','“The referee decided. Let the medal settle it.”','The call was his. Only she knows what she saw.'),
          option('go','“I’ll go with you. You can explain what happened.”','You back her honesty even though the decision might stand or change.'),
          option('return','“Give the medal back quietly. No need to explain.”','That changes who holds the medal. The referee still lacks her account.'))
      ],
      recall:ask('recall','A vote for class captain ends in defeat. What could still show honour?','fair',
        option('fair','Counting every vote fairly.','Losing leaves the bond with dharam open.'),
        option('win','Winning the next vote.','A win tells you the result. How was the vote run?')),
      reflection:'Whose sense of fair play have you noticed lately?'
    },
    {
      stage:'teen', locale:'hi',
      title:'खेल भावना का पदक',
      goal:'सम्मान को धर्म से नाते के साथ पढ़ो।',
      misconception:'पदक से तय होता है कि टीम ईमानदारी से खेली।',
      scene:'टीम को खेल भावना का पदक मिला। अब कप्तान बताती है कि आख़िरी गेंद उसके हाथ से लगी थी। रेफ़री ने पूछा तो वह चुप रही। अब बताना चाहती है।',
      explanation:'चौदहवीं पौड़ी में करतार के नाम में विश्वास के साथ सम्मान आता है। दो पंक्तियाँ आगे धर्म से नाता है, यानी सही ढंग से जीने से। पदक और सच में खिंचाव हो तो दोनों पंक्तियाँ साथ पढ़ो।',
      exercises:[
        ask('words','किन शब्दों का भाव है “सम्मान के साथ”?','honour',
          option('bond','ਸਨਬੰਧੁ','यह नाता है। सम्मान के लिए दूसरी पंक्ति देखो।'),
          option('honour','ਪਤਿ ਸਿਉ','अब दो पंक्तियाँ आगे ਧਰਮ तक जाओ।')),
        ask('application','कप्तान की ईमानदारी से बात रखने में कैसे साथ दे सकते हो?','go',
          option('return','“चुपचाप पदक लौटा दो। बताने की ज़रूरत नहीं।”','पदक लौट जाएगा। रेफ़री तक उसकी बात कैसे पहुँचेगी?'),
          option('keep','“फ़ैसला हो गया। पदक मिलना ही काफ़ी है।”','फ़ैसला रेफ़री का था। उसने ख़ुद क्या देखा, यह कप्तान जानती है।'),
          option('go','“चलो, साथ चलते हैं। तुम बताना क्या हुआ।”','फ़ैसला रहे या बदले, तुमने सच कहने में साथ दिया।'))
      ],
      recall:ask('recall','कक्षा के चुनाव में हार हुई। फिर भी सम्मान किसमें दिख सकता है?','fair',
        option('win','अगला चुनाव जीतने में।','जीत से नतीजा पता चलता है। चुनाव कैसे हुआ?'),
        option('fair','हर वोट ईमानदारी से गिनने में।','हार के साथ भी धर्म से नाता बना रह सकता है।')),
      reflection:'हाल में किसके खेल में तुम्हें ईमानदारी दिखी?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਖੇਡ ਭਾਵਨਾ ਦਾ ਤਗਮਾ',
      goal:'ਇੱਜ਼ਤ ਨੂੰ ਧਰਮ ਨਾਲ ਨਾਤੇ ਦੇ ਨਾਲ ਰੱਖ ਕੇ ਪੜ੍ਹੋ।',
      misconception:'ਤਗਮੇ ਤੋਂ ਫ਼ੈਸਲਾ ਹੁੰਦਾ ਹੈ ਕਿ ਟੀਮ ਇਮਾਨਦਾਰੀ ਨਾਲ ਖੇਡੀ।',
      scene:'ਟੀਮ ਨੂੰ ਖੇਡ ਭਾਵਨਾ ਦਾ ਤਗਮਾ ਮਿਲਿਆ। ਹੁਣ ਕਪਤਾਨ ਦੱਸਦੀ ਹੈ ਕਿ ਆਖ਼ਰੀ ਗੇਂਦ ਉਹਦੇ ਹੱਥ ਨੂੰ ਲੱਗੀ ਸੀ। ਰੈਫ਼ਰੀ ਨੇ ਪੁੱਛਿਆ ਤਾਂ ਚੁੱਪ ਰਹੀ। ਹੁਣ ਦੱਸਣਾ ਚਾਹੁੰਦੀ ਹੈ।',
      explanation:'ਚੌਦ੍ਹਵੀਂ ਪਉੜੀ ਵਿਚ ਕਰਤਾਰ ਦੇ ਨਾਮ ਉੱਤੇ ਪਰਤੀਤ ਨਾਲ ਇੱਜ਼ਤ ਦਾ ਜ਼ਿਕਰ ਹੈ। ਦੋ ਤੁਕਾਂ ਅੱਗੇ ਧਰਮ ਨਾਲ ਜੋੜ ਹੈ, ਭਾਵ ਸਹੀ ਢੰਗ ਨਾਲ ਜੀਉਣ ਨਾਲ। ਜਦੋਂ ਤਗਮਾ ਤੇ ਸੱਚ ਵੱਖੋ ਵੱਖ ਪਾਸੇ ਖਿੱਚਣ ਤਾਂ ਦੋਵੇਂ ਤੁਕਾਂ ਇਕੱਠੀਆਂ ਪੜ੍ਹ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਦਾ ਭਾਵ ਹੈ “ਇੱਜ਼ਤ ਨਾਲ”?','honour',
          option('honour','ਪਤਿ ਸਿਉ','ਹੁਣ ਦੋ ਤੁਕਾਂ ਅੱਗੇ ਧਰਮ ਤੱਕ ਜਾ।'),
          option('bond','ਸਨਬੰਧੁ','ਇਹ ਨਾਤਾ ਹੈ। ਇੱਜ਼ਤ ਲਈ ਦੂਜੀ ਤੁਕ ਵੇਖ।')),
        ask('application','ਕਪਤਾਨ ਦਾ ਸੱਚ ਦੱਸਣ ਵਿਚ ਕਿਵੇਂ ਸਾਥ ਦੇ ਸਕਦੇ ਹੋ?','go',
          option('go','“ਚੱਲ ਇਕੱਠੇ ਚੱਲੀਏ। ਤੂੰ ਦੱਸੀਂ ਕੀ ਹੋਇਆ ਸੀ।”','ਫ਼ੈਸਲਾ ਬਦਲੇ ਜਾਂ ਨਾ ਬਦਲੇ, ਤੂੰ ਸੱਚ ਦੱਸਣ ਵਿਚ ਸਾਥ ਦਿੱਤਾ।'),
          option('return','“ਚੁੱਪ ਕਰ ਕੇ ਤਗਮਾ ਮੋੜ ਦੇ। ਦੱਸਣ ਦੀ ਲੋੜ ਨਹੀਂ।”','ਤਗਮਾ ਮੁੜ ਜਾਵੇਗਾ। ਰੈਫ਼ਰੀ ਤੱਕ ਉਹਦੀ ਗੱਲ ਕਿਵੇਂ ਪਹੁੰਚੇਗੀ?'),
          option('keep','“ਫ਼ੈਸਲਾ ਹੋ ਗਿਆ। ਤਗਮਾ ਮਿਲਣਾ ਹੀ ਬਥੇਰਾ ਹੈ।”','ਫ਼ੈਸਲਾ ਰੈਫ਼ਰੀ ਦਾ ਸੀ। ਆਪ ਕੀ ਵੇਖਿਆ, ਇਹ ਕਪਤਾਨ ਜਾਣਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਜਮਾਤ ਦੀ ਚੋਣ ਵਿਚ ਹਾਰ ਹੋਈ। ਫੇਰ ਵੀ ਇੱਜ਼ਤ ਵਾਲਾ ਕੰਮ ਕਿਹੜਾ ਹੋ ਸਕਦਾ ਹੈ?','fair',
        option('fair','ਹਰ ਵੋਟ ਇਮਾਨਦਾਰੀ ਨਾਲ ਗਿਣਨੀ।','ਹਾਰ ਕੇ ਵੀ ਧਰਮ ਨਾਲ ਨਾਤਾ ਬਣਿਆ ਰਹਿ ਸਕਦਾ ਹੈ।'),
        option('win','ਅਗਲੀ ਚੋਣ ਜਿੱਤਣੀ।','ਜਿੱਤ ਤੋਂ ਨਤੀਜਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਚੋਣ ਕਿਵੇਂ ਹੋਈ?')),
      reflection:'ਹੁਣੇ ਜਿਹੇ ਕਿਹਦੀ ਖੇਡ ਵਿਚ ਤੈਨੂੰ ਇਮਾਨਦਾਰੀ ਦਿਸੀ?'
    },
    {
      stage:'young', locale:'en',
      title:'Sketching a path',
      goal:'Trace path words to the relationship in the fourth line.',
      misconception:'The verse gives directions to a physical destination.',
      scene:'You sketch a road beside ਮਾਰਗਿ. Two lines later you see ਮਗੁ and ਪੰਥੁ. What belongs at the end of the sketch?',
      explanation:'The language of paths returns with a negative, ਨ, in the third line. The fourth names a positive bond with dharam. The closing pair roots that bond in taking Naam to heart.',
      exercises:[
        ask('words','Which phrase names what one is joined to?','dharam',
          option('route','ਮਗੁ ਨ ਚਲੈ ਪੰਥੁ','The path image returns here. Look for the bond in the next line.'),
          option('dharam','ਧਰਮ ਸੇਤੀ ਸਨਬੰਧੁ','ਸੇਤੀ means with. The connection is with dharam.')),
        ask('reading','Which label fits your sketch?','bond',
          option('bond','A way of life held close to dharam.','This brings the image of a path together with the relationship.'),
          option('map','A route to one particular place of worship.','Which place is named? The fourth line describes a connection.'))
      ],
      recall:ask('recall','A reading group circles ਮਗੁ and ਪੰਥੁ. Which earlier word belongs with them?','path',
        option('honour','ਪਤਿ','That adds honour to the picture. Look for the road itself.'),
        option('path','ਮਾਰਗਿ','The first line introduces the path image that returns in the third.')),
      reflection:'What would you add to your sketch after reading the last two lines?'
    },
    {
      stage:'young', locale:'hi',
      title:'राह का रेखाचित्र',
      goal:'राह के शब्दों से चौथी पंक्ति के नाते तक जाएँ।',
      misconception:'पौड़ी किसी जगह पहुँचने का रास्ता बताती है।',
      scene:'आपने ਮਾਰਗਿ के पास एक राह बनाई। दो पंक्तियाँ आगे ਮਗੁ और ਪੰਥੁ दिखे। चित्र के अंत में क्या रखेंगे?',
      explanation:'तीसरी पंक्ति में राह के साथ नकार ਨ आता है। चौथी बताती है कि नाता किससे है, धर्म से। अंत की दो पंक्तियाँ इस नाते को नाम में विश्वास से जोड़ती हैं।',
      exercises:[
        ask('words','किन शब्दों से पता चलता है कि नाता किससे है?','dharam',
          option('dharam','ਧਰਮ ਸੇਤੀ ਸਨਬੰਧੁ','ਸੇਤੀ यानी साथ। नाता धर्म से है।'),
          option('route','ਮਗੁ ਨ ਚਲੈ ਪੰਥੁ','यहाँ राह का चित्र फिर आया। नाते के लिए आगे देखें।')),
        ask('reading','चित्र के लिए कौन सा शीर्षक ठीक है?','bond',
          option('map','एक ख़ास प्रार्थना स्थल तक पहुँचने का रास्ता।','किस जगह का नाम है? चौथी पंक्ति एक नाता बताती है।'),
          option('bond','धर्म से जुड़ी जीवन की राह।','इसमें राह का चित्र और नाता साथ आए।'))
      ],
      recall:ask('recall','चर्चा में ਮਗੁ और ਪੰਥੁ पर गोला बना। पहले आया कौन सा शब्द इनके साथ जाएगा?','path',
        option('path','ਮਾਰਗਿ','पहली पंक्ति की राह तीसरी में फिर दिखती है।'),
        option('honour','ਪਤਿ','यह सम्मान जोड़ता है। राह का शब्द ढूँढ़ें।')),
      reflection:'अंत की दो पंक्तियाँ पढ़कर आप चित्र में क्या जोड़ेंगे?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਰਾਹ ਦਾ ਚਿੱਤਰ',
      goal:'ਰਾਹ ਵਾਲੇ ਸ਼ਬਦਾਂ ਤੋਂ ਚੌਥੀ ਤੁਕ ਦੇ ਨਾਤੇ ਤੱਕ ਜਾਓ।',
      misconception:'ਪਉੜੀ ਕਿਸੇ ਥਾਂ ਪਹੁੰਚਣ ਦਾ ਰਸਤਾ ਦੱਸਦੀ ਹੈ।',
      scene:'ਤੁਸੀਂ ਮਾਰਗਿ ਕੋਲ ਇਕ ਰਾਹ ਵਾਹਿਆ। ਦੋ ਤੁਕਾਂ ਅੱਗੇ ਮਗੁ ਤੇ ਪੰਥੁ ਦਿਸੇ। ਚਿੱਤਰ ਦੇ ਅਖ਼ੀਰ ਵਿਚ ਕੀ ਪਾਓਗੇ?',
      explanation:'ਤੀਜੀ ਤੁਕ ਵਿਚ ਰਾਹ ਦੇ ਨਾਲ ਨਾਂਹ ਲਈ ਨ ਆਇਆ ਹੈ। ਚੌਥੀ ਦੱਸਦੀ ਹੈ ਕਿ ਜੋੜ ਕਾਹਦੇ ਨਾਲ ਹੈ, ਧਰਮ ਨਾਲ। ਅੰਤਲੀਆਂ ਦੋ ਤੁਕਾਂ ਇਸ ਨਾਤੇ ਨੂੰ ਨਾਮ ਵਿਚ ਪਰਤੀਤ ਨਾਲ ਜੋੜਦੀਆਂ ਹਨ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਦੱਸਦੇ ਹਨ ਕਿ ਨਾਤਾ ਕਾਹਦੇ ਨਾਲ ਹੈ?','dharam',
          option('route','ਮਗੁ ਨ ਚਲੈ ਪੰਥੁ','ਇੱਥੇ ਰਾਹ ਦਾ ਚਿੱਤਰ ਮੁੜ ਆਇਆ। ਨਾਤੇ ਲਈ ਅੱਗੇ ਵੇਖੋ।'),
          option('dharam','ਧਰਮ ਸੇਤੀ ਸਨਬੰਧੁ','ਸੇਤੀ ਦਾ ਭਾਵ ਹੈ ਨਾਲ। ਨਾਤਾ ਧਰਮ ਨਾਲ ਹੈ।')),
        ask('reading','ਚਿੱਤਰ ਲਈ ਕਿਹੜਾ ਸਿਰਲੇਖ ਢੁਕਦਾ ਹੈ?','bond',
          option('bond','ਧਰਮ ਨਾਲ ਜੁੜਿਆ ਜੀਵਨ ਦਾ ਰਾਹ।','ਇੱਥੇ ਰਾਹ ਦਾ ਚਿੱਤਰ ਤੇ ਨਾਤਾ ਇਕੱਠੇ ਆ ਗਏ।'),
          option('map','ਇਕ ਖ਼ਾਸ ਧਰਮ ਅਸਥਾਨ ਤੱਕ ਪਹੁੰਚਣ ਦਾ ਰਾਹ।','ਕਿਹੜੀ ਥਾਂ ਦਾ ਨਾਂ ਹੈ? ਚੌਥੀ ਤੁਕ ਇਕ ਨਾਤਾ ਦੱਸਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਵਿਚਾਰ ਵੇਲੇ ਮਗੁ ਤੇ ਪੰਥੁ ਦੁਆਲੇ ਗੋਲੇ ਲਾਏ। ਪਹਿਲਾਂ ਆਇਆ ਕਿਹੜਾ ਸ਼ਬਦ ਇਹਨਾਂ ਨਾਲ ਜਾਵੇਗਾ?','path',
        option('honour','ਪਤਿ','ਇਸ ਨਾਲ ਇੱਜ਼ਤ ਦਾ ਭਾਵ ਜੁੜਦਾ ਹੈ। ਰਾਹ ਵਾਲਾ ਸ਼ਬਦ ਲੱਭੋ।'),
        option('path','ਮਾਰਗਿ','ਪਹਿਲੀ ਤੁਕ ਦਾ ਰਾਹ ਤੀਜੀ ਵਿਚ ਫੇਰ ਦਿਸਦਾ ਹੈ।')),
      reflection:'ਅੰਤਲੀਆਂ ਦੋ ਤੁਕਾਂ ਪੜ੍ਹ ਕੇ ਤੁਸੀਂ ਚਿੱਤਰ ਵਿਚ ਕੀ ਜੋੜੋਗੇ?'
    },
    {
      stage:'adult', locale:'en',
      title:'The missing half hour',
      goal:'Apply a bond with dharam when the easy route closes.',
      misconception:'The right choice is the one that meets no resistance.',
      scene:'You left half an hour off a colleague’s timesheet. Payroll has closed. You worry that reporting it now will hold up the whole team.',
      explanation:'In pauri fourteen the open path, honour and a bond with dharam belong together. Trust in Naam can steady a person in living rightly even when the next practical step is awkward.',
      exercises:[
        ask('reading','What helps interpret the unblocked path?','link',
          option('link','The fourth line names a bond with dharam.','Read the path as a way of living in that relationship.'),
          option('ease','The first line guarantees easy arrangements.','A closed payroll is a real obstacle. Read on to see what kind of path is at stake.')),
        ask('application','What keeps the missing time in view without guessing the outcome?','check',
          option('later','Add half an hour next week without telling anyone.','The total might balance. Your colleague still has an unexplained shortfall.'),
          option('check','Tell the colleague and ask payroll how to correct the entry.','You acknowledge the time worked and find out what is possible.'),
          option('wait','Wait for the colleague to raise it so you know it matters.','Silence could mean they have yet to see the error.'))
      ],
      recall:ask('recall','A venue cancels a community meal. What can remain steady?','care',
        option('place','The original booking must stand.','The pauri gives no promise about bookings.'),
        option('care','The commitment to feed people while another space is sought.','The plan changes while the bond guides the next step.')),
      reflection:'Which commitment could you carry into a changed plan?'
    },
    {
      stage:'adult', locale:'hi',
      title:'छूटा हुआ आधा घंटा',
      goal:'आसान रास्ता बंद हो तो धर्म से नाते का अर्थ सोचें।',
      misconception:'जिस काम में रुकावट न आए वही सही है।',
      scene:'आपसे एक साथी का आधा घंटा हाज़िरी में छूट गया। वेतन का हिसाब बंद हो चुका है। डर है कि अब बताने से सबका पैसा अटक जाएगा।',
      explanation:'चौदहवीं पौड़ी में खुली राह, सम्मान और धर्म से नाता साथ आते हैं। अगला क़दम कठिन हो तब भी नाम में विश्वास सही ढंग से जीने का हौसला दे सकता है।',
      exercises:[
        ask('reading','खुली राह का अर्थ किससे समझ आता है?','link',
          option('ease','पहली पंक्ति हर काम आसान होने का भरोसा देती है।','हिसाब बंद होना असली अड़चन है। आगे देखें कि राह कैसी है।'),
          option('link','चौथी पंक्ति धर्म से नाता बताती है।','राह को इसी नाते के साथ जीने का ढंग मानकर पढ़ें।')),
        ask('application','नतीजा पहले से तय माने बिना छूटे हुए आधे घंटे के बारे में क्या करें?','check',
          option('check','साथी को बताएँ और वेतन विभाग से सुधार का तरीक़ा पूछें।','काम का समय स्वीकार किया और पता किया कि क्या हो सकता है।'),
          option('later','बिना बताए अगले हफ़्ते आधा घंटा जोड़ दें।','कुल समय मिल सकता है। इस बार की कमी साथी को कैसे समझ आएगी?'),
          option('wait','साथी ख़ुद कहे तभी समझेंगे कि फ़र्क़ पड़ा।','हो सकता है अभी ग़लती दिखी ही न हो।'))
      ],
      recall:ask('recall','साझे भोजन के लिए तय जगह नहीं मिली। क्या क़ायम रह सकता है?','care',
        option('care','दूसरी जगह खोजते हुए भी सबको खाना खिलाने का इरादा।','योजना बदली, नाता फिर भी राह दिखाता है।'),
        option('place','पहली बुकिंग हर हाल में क़ायम रहेगी।','पौड़ी बुकिंग का आश्वासन नहीं देती।')),
      reflection:'योजना बदलने पर भी आप कौन सा वादा निभा सकते हैं?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਰਹਿ ਗਿਆ ਅੱਧਾ ਘੰਟਾ',
      goal:'ਸੌਖਾ ਰਾਹ ਬੰਦ ਹੋਵੇ ਤਾਂ ਧਰਮ ਨਾਲ ਨਾਤੇ ਦਾ ਭਾਵ ਵਿਚਾਰੋ।',
      misconception:'ਜਿਹੜੇ ਕੰਮ ਵਿਚ ਰੋਕ ਨਾ ਪਵੇ ਉਹੀ ਠੀਕ ਹੈ।',
      scene:'ਤੁਹਾਡੇ ਕੋਲੋਂ ਇਕ ਸਾਥੀ ਦਾ ਅੱਧਾ ਘੰਟਾ ਹਾਜ਼ਰੀ ਵਿਚ ਰਹਿ ਗਿਆ। ਤਨਖ਼ਾਹਾਂ ਦਾ ਹਿਸਾਬ ਬੰਦ ਹੋ ਚੁੱਕਾ ਹੈ। ਡਰ ਹੈ ਹੁਣ ਦੱਸਿਆਂ ਸਾਰਿਆਂ ਦੀ ਤਨਖ਼ਾਹ ਰੁਕ ਜਾਵੇਗੀ।',
      explanation:'ਚੌਦ੍ਹਵੀਂ ਪਉੜੀ ਵਿਚ ਖੁੱਲ੍ਹਾ ਰਾਹ, ਇੱਜ਼ਤ ਤੇ ਧਰਮ ਨਾਲ ਨਾਤਾ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ। ਅਗਲਾ ਕਦਮ ਔਖਾ ਹੋਵੇ ਤਾਂ ਵੀ ਨਾਮ ਵਿਚ ਪਰਤੀਤ ਸਹੀ ਢੰਗ ਨਾਲ ਜੀਉਣ ਦਾ ਹੌਸਲਾ ਦੇ ਸਕਦੀ ਹੈ।',
      exercises:[
        ask('reading','ਖੁੱਲ੍ਹੇ ਰਾਹ ਦਾ ਭਾਵ ਕਿੱਥੋਂ ਸਮਝ ਆਉਂਦਾ ਹੈ?','link',
          option('link','ਚੌਥੀ ਤੁਕ ਧਰਮ ਨਾਲ ਨਾਤਾ ਦੱਸਦੀ ਹੈ।','ਰਾਹ ਨੂੰ ਇਸੇ ਨਾਤੇ ਨਾਲ ਜੀਉਣ ਦਾ ਢੰਗ ਸਮਝ ਕੇ ਪੜ੍ਹੋ।'),
          option('ease','ਪਹਿਲੀ ਤੁਕ ਹਰ ਕੰਮ ਸੌਖਾ ਹੋਣ ਦਾ ਭਰੋਸਾ ਦਿੰਦੀ ਹੈ।','ਹਿਸਾਬ ਬੰਦ ਹੋਣਾ ਅਸਲੀ ਅੜਿੱਕਾ ਹੈ। ਅੱਗੇ ਵੇਖੋ ਰਾਹ ਕਿਹੋ ਜਿਹਾ ਹੈ।')),
        ask('application','ਨਤੀਜਾ ਪਹਿਲਾਂ ਹੀ ਮਿਥੇ ਬਿਨਾਂ ਰਹਿ ਗਏ ਸਮੇਂ ਦਾ ਖ਼ਿਆਲ ਕਿਵੇਂ ਰੱਖੀਏ?','check',
          option('wait','ਸਾਥੀ ਆਪ ਕਹੇ ਤਾਂ ਹੀ ਸਮਝਾਂਗੇ ਕਿ ਫ਼ਰਕ ਪਿਆ।','ਹੋ ਸਕਦਾ ਹੈ ਅਜੇ ਗ਼ਲਤੀ ਦਿਸੀ ਹੀ ਨਾ ਹੋਵੇ।'),
          option('later','ਬਿਨਾਂ ਦੱਸੇ ਅਗਲੇ ਹਫ਼ਤੇ ਅੱਧਾ ਘੰਟਾ ਜੋੜ ਦੇਈਏ।','ਕੁੱਲ ਸਮਾਂ ਮਿਲ ਸਕਦਾ ਹੈ। ਐਤਕੀਂ ਪਏ ਘਾਟੇ ਦਾ ਸਾਥੀ ਨੂੰ ਕਿਵੇਂ ਪਤਾ ਲੱਗੇਗਾ?'),
          option('check','ਸਾਥੀ ਨੂੰ ਦੱਸੀਏ ਤੇ ਤਨਖ਼ਾਹ ਬਣਾਉਣ ਵਾਲਿਆਂ ਤੋਂ ਸੋਧ ਦਾ ਤਰੀਕਾ ਪੁੱਛੀਏ।','ਕੰਮ ਦਾ ਸਮਾਂ ਮੰਨਿਆ ਤੇ ਪਤਾ ਕੀਤਾ ਕਿ ਕੀ ਹੋ ਸਕਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਸਾਂਝੀ ਰੋਟੀ ਲਈ ਮਿਥੀ ਥਾਂ ਨਹੀਂ ਮਿਲੀ। ਕੀ ਕਾਇਮ ਰਹਿ ਸਕਦਾ ਹੈ?','care',
        option('place','ਪਹਿਲੀ ਬੁਕਿੰਗ ਹਰ ਹਾਲ ਵਿਚ ਕਾਇਮ ਰਹੇਗੀ।','ਪਉੜੀ ਬੁਕਿੰਗ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਦਿੰਦੀ।'),
        option('care','ਹੋਰ ਥਾਂ ਲੱਭਦਿਆਂ ਵੀ ਸਭ ਨੂੰ ਰੋਟੀ ਖੁਆਉਣ ਦਾ ਇਰਾਦਾ।','ਯੋਜਨਾ ਬਦਲੀ, ਨਾਤਾ ਫੇਰ ਵੀ ਰਾਹ ਵਿਖਾਉਂਦਾ ਹੈ।')),
      reflection:'ਯੋਜਨਾ ਬਦਲਣ ਉੱਤੇ ਵੀ ਕਿਹੜਾ ਵਾਅਦਾ ਨਿਭਾ ਸਕਦੇ ਹੋ?'
    }
  ]
};
