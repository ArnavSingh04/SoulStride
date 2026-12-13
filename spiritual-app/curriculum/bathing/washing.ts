import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const washing:Objective = {
  id:'japji.20', order:20, passageId:'japji.20',
  lineIds:['jp.172','jp.173','jp.174','jp.175','jp.176','jp.177','jp.178','jp.179','jp.180','jp.181'],
  author:'Guru Nanak Dev Ji', ang:4, prerequisites:['japji.19'],
  quote:`ਭਰੀਐ ਹਥੁ ਪੈਰੁ ਤਨੁ ਦੇਹ ॥
ਪਾਣੀ ਧੋਤੈ ਉਤਰਸੁ ਖੇਹ ॥
ਮੂਤ ਪਲੀਤੀ ਕਪੜੁ ਹੋਇ ॥
ਦੇ ਸਾਬੂਣੁ ਲਈਐ ਓਹੁ ਧੋਇ ॥
ਭਰੀਐ ਮਤਿ ਪਾਪਾ ਕੈ ਸੰਗਿ ॥
ਓਹੁ ਧੋਪੈ ਨਾਵੈ ਕੈ ਰੰਗਿ ॥
ਪੁੰਨੀ ਪਾਪੀ ਆਖਣੁ ਨਾਹਿ ॥
ਕਰਿ ਕਰਿ ਕਰਣਾ ਲਿਖਿ ਲੈ ਜਾਹੁ ॥
ਆਪੇ ਬੀਜਿ ਆਪੇ ਹੀ ਖਾਹੁ ॥
ਨਾਨਕ ਹੁਕਮੀ ਆਵਹੁ ਜਾਹੁ ॥੨੦॥`,
  variants:[
    {
      stage:'child', locale:'en',
      title:'Mud on the floor',
      goal:'Tell what water washes from what needs care inside.',
      misconception:'Washing away the mud clears up a lie too.',
      scene:'Your muddy feet left little prints in the hall. You said the dog did it. Now your feet are clean and someone is telling the dog off.',
      explanation:'Guru Nanak Dev Ji starts with dust on our bodies. Water washes it off. Soap cleans dirty clothes. What washes our thinking when we do wrong? Love for Naam, the Name of the One.',
      exercises:[
        ask('words','What washes off the dust in the second line?','water',
          option('soap','ਸਾਬੂਣੁ','Soap comes later with the dirty cloth.'),
          option('water','ਪਾਣੀ','Water washes the dust away. Look for ਖੇਹ at the end.')),
        ask('application','Which step takes care of the part water missed?','tell',
          option('tell','Say, “Those are my prints.”','You can remember the One and speak up for the dog.'),
          option('mop','Mop the floor until it shines.','That helps the floor. Who is still getting told off?'))
      ],
      recall:ask('recall','A shirt has a stain. Which word goes with clothes in the pauri?','soap',
        option('colour','ਨਾਵੈ ਕੈ ਰੰਗਿ','This is love for the Name. Think of the line about the mind.'),
        option('soap','ਸਾਬੂਣੁ','Soap goes with the cloth. Then the picture changes.')),
      reflection:'When did you find words to put something right?'
    },
    {
      stage:'child', locale:'hi',
      title:'फ़र्श पर मिट्टी',
      goal:'देखो पानी क्या धोता है और मन को किसकी ज़रूरत है।',
      misconception:'मिट्टी धोने से झूठ भी धुल जाता है।',
      scene:'तुम्हारे पैरों की मिट्टी से फ़र्श पर निशान बने। तुमने कह दिया कि कुत्ते ने किए। अब पैर साफ़ हैं और डाँट कुत्ते को पड़ रही है।',
      explanation:'गुरु नानक देव जी पहले शरीर की धूल की बात करते हैं। पानी से धूल उतरती है। साबुन से मैला कपड़ा धुलता है। ग़लत काम से मन मैला हो तो क्या उसे धोता है? करतार के नाम का प्यार।',
      exercises:[
        ask('words','दूसरी पंक्ति में धूल किससे उतरती है?','water',
          option('water','ਪਾਣੀ','पानी से धूल उतरती है। अंत में ਖੇਹ यानी धूल देखो।'),
          option('soap','ਸਾਬੂਣੁ','साबुन आगे मैले कपड़े के साथ आता है।')),
        ask('application','जो पानी से ठीक नहीं हुआ उसके लिए क्या करोगे?','tell',
          option('mop','पोछा लगाकर फ़र्श चमका दूँ।','फ़र्श साफ़ हो गया। डाँट अब भी किसे पड़ रही है?'),
          option('tell','कह दूँ, “ये मेरे पैरों के निशान हैं।”','करतार को याद करके कुत्ते के लिए सच बोल सकते हो।'))
      ],
      recall:ask('recall','कमीज़ पर दाग़ है। पौड़ी में कपड़े के साथ कौन सा शब्द है?','soap',
        option('soap','ਸਾਬੂਣੁ','साबुन कपड़े के साथ है। फिर तस्वीर बदलती है।'),
        option('colour','ਨਾਵੈ ਕੈ ਰੰਗਿ','यह नाम का प्यार है। मन वाली पंक्ति याद करो।')),
      reflection:'तुमने कब कुछ कहकर कोई ग़लती सुधारी?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਫ਼ਰਸ਼ ਉੱਤੇ ਮਿੱਟੀ',
      goal:'ਵੇਖ ਪਾਣੀ ਕੀ ਧੋਂਦਾ ਹੈ ਤੇ ਮਨ ਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ।',
      misconception:'ਮਿੱਟੀ ਧੋਤਿਆਂ ਝੂਠ ਵੀ ਧੁਪ ਜਾਂਦਾ ਹੈ।',
      scene:'ਤੇਰੇ ਮਿੱਟੀ ਵਾਲੇ ਪੈਰਾਂ ਦੇ ਨਿਸ਼ਾਨ ਫ਼ਰਸ਼ ਉੱਤੇ ਪੈ ਗਏ। ਤੂੰ ਆਖ ਦਿੱਤਾ ਕਿ ਕਤੂਰੇ ਨੇ ਪਾਏ ਹਨ। ਹੁਣ ਪੈਰ ਸਾਫ਼ ਹਨ ਤੇ ਝਿੜਕਾਂ ਕਤੂਰੇ ਨੂੰ ਪੈ ਰਹੀਆਂ ਹਨ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪਹਿਲਾਂ ਪਿੰਡੇ ਦੀ ਧੂੜ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਪਾਣੀ ਨਾਲ ਧੂੜ ਲਹਿੰਦੀ ਹੈ। ਸਾਬਣ ਨਾਲ ਮੈਲਾ ਕੱਪੜਾ ਧੁਪਦਾ ਹੈ। ਮਾੜੇ ਕੰਮ ਨਾਲ ਮਤ ਮੈਲੀ ਹੋਵੇ ਤਾਂ ਉਹਨੂੰ ਕੀ ਧੋਂਦਾ ਹੈ? ਕਰਤਾਰ ਦੇ ਨਾਮ ਦਾ ਪਿਆਰ।',
      exercises:[
        ask('words','ਦੂਜੀ ਤੁਕ ਵਿਚ ਧੂੜ ਕਾਹਦੇ ਨਾਲ ਲਹਿੰਦੀ ਹੈ?','water',
          option('soap','ਸਾਬੂਣੁ','ਸਾਬਣ ਅੱਗੇ ਮੈਲੇ ਕੱਪੜੇ ਨਾਲ ਆਉਂਦਾ ਹੈ।'),
          option('water','ਪਾਣੀ','ਪਾਣੀ ਧੂੜ ਲਾਹੁੰਦਾ ਹੈ। ਅੰਤ ਵਿਚ ਖੇਹ ਭਾਵ ਧੂੜ ਵੇਖ।')),
        ask('application','ਜੋ ਪਾਣੀ ਨਾਲ ਠੀਕ ਨਹੀਂ ਹੋਇਆ ਉਹਦੇ ਲਈ ਕੀ ਕਰੇਂਗਾ?','tell',
          option('tell','ਆਖ ਦਿਆਂ, “ਇਹ ਮੇਰੇ ਪੈਰਾਂ ਦੇ ਨਿਸ਼ਾਨ ਹਨ।”','ਕਰਤਾਰ ਨੂੰ ਯਾਦ ਕਰ ਕੇ ਕਤੂਰੇ ਲਈ ਸੱਚ ਬੋਲ ਸਕਦਾ ਹੈਂ।'),
          option('mop','ਪੋਚਾ ਲਾ ਕੇ ਫ਼ਰਸ਼ ਲਿਸ਼ਕਾ ਦਿਆਂ।','ਫ਼ਰਸ਼ ਸਾਫ਼ ਹੋ ਗਿਆ। ਝਿੜਕਾਂ ਅਜੇ ਵੀ ਕਿਹਨੂੰ ਪੈ ਰਹੀਆਂ ਹਨ?'))
      ],
      recall:ask('recall','ਕਮੀਜ਼ ਉੱਤੇ ਦਾਗ਼ ਹੈ। ਪਉੜੀ ਵਿਚ ਕੱਪੜੇ ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਹੈ?','soap',
        option('colour','ਨਾਵੈ ਕੈ ਰੰਗਿ','ਇਹ ਨਾਮ ਦਾ ਪਿਆਰ ਹੈ। ਮਤ ਵਾਲੀ ਤੁਕ ਚੇਤੇ ਕਰ।'),
        option('soap','ਸਾਬੂਣੁ','ਸਾਬਣ ਕੱਪੜੇ ਨਾਲ ਹੈ। ਫੇਰ ਚਿੱਤਰ ਬਦਲਦਾ ਹੈ।')),
      reflection:'ਤੂੰ ਕਦੋਂ ਕੁਝ ਆਖ ਕੇ ਕੋਈ ਭੁੱਲ ਸੁਧਾਰੀ?'
    },
    {
      stage:'teen', locale:'en',
      title:'The nickname that stuck',
      goal:'Distinguish a label from something you keep doing.',
      misconception:'A good reputation settles the effect of my actions.',
      scene:'Friends call you the peacemaker. Yet every lunch you use a nickname that makes a new student go quiet. You meant it as a welcome.',
      explanation:'After speaking of cleansing the mind through love of Naam, Guru Nanak Dev Ji turns from words like good and bad to the marks left by repeated actions. Listen for the same short word twice.',
      exercises:[
        ask('words','Which words sound like doing something again and again?','repeat',
          option('repeat','ਕਰਿ ਕਰਿ ਕਰਣਾ','The repeated ਕਰਿ makes a habit audible.'),
          option('labels','ਪੁੰਨੀ ਪਾਪੀ','These words describe virtue and wrongdoing. Look at what follows.')),
        ask('application','Which response addresses the habit?','name',
          option('explain','Explain to the group how the friendly nickname began.','Your intention matters. What will the student hear tomorrow?'),
          option('name','Ask privately what name they prefer and use it at lunch.','You can change the repeated action without deciding what kind of person you are.'),
          option('vote','Ask friends if they still see you as a peacemaker.','A reassuring answer leaves the nickname in place.'))
      ],
      recall:ask('recall','A class elects a “good listener”. Which evidence fits ਕਰਿ ਕਰਿ?','habit',
        option('habit','Making time each week to hear classmates.','That is something done repeatedly.'),
        option('title','The title on the certificate.','That names a quality. What actions show it?')),
      reflection:'Which small action would you like to make a habit?'
    },
    {
      stage:'teen', locale:'hi',
      title:'मज़ाक में रखा नाम',
      goal:'मिली हुई पहचान और बार बार किए काम का फ़र्क़ समझो।',
      misconception:'मेरी अच्छी छवि से तय हो जाता है कि मेरे काम का असर अच्छा है।',
      scene:'दोस्त कहते हैं कि तुम सबकी सुलह कराते हो। पर रोज़ खाने पर तुम नए साथी को जिस नाम से बुलाते हो उसे सुनकर वह चुप हो जाता है। तुम तो अपनापन दिखाना चाहते थे।',
      explanation:'नाम के प्रेम से मन की सफ़ाई की बात के बाद गुरु नानक देव जी भला या बुरा कहलाने से आगे बार बार किए काम की छाप की ओर ध्यान दिलाते हैं। सुनो, एक छोटा शब्द दो बार आया है।',
      exercises:[
        ask('words','कहाँ बार बार करने की धुन सुनाई देती है?','repeat',
          option('labels','ਪੁੰਨੀ ਪਾਪੀ','ये पुण्य और पाप से जुड़े शब्द हैं। आगे देखो।'),
          option('repeat','ਕਰਿ ਕਰਿ ਕਰਣਾ','दो बार ਕਰਿ में आदत की गूँज सुनाई देती है।')),
        ask('application','किस जवाब में आदत पर ध्यान गया?','name',
          option('vote','पूछूँ कि क्या दोस्त अब भी मुझे सुलह कराने वाला मानते हैं।','अच्छा जवाब मिलने पर भी बुलाने का नाम वही रहा।'),
          option('explain','सबको बताऊँ कि प्यार से यह नाम कैसे रखा था।','नीयत मायने रखती है। कल साथी क्या सुनेगा?'),
          option('name','अकेले में उसकी पसंद का नाम पूछूँ और खाने पर वही लूँ।','ख़ुद को भला या बुरा ठहराए बिना रोज़ का काम बदल सकते हो।'))
      ],
      recall:ask('recall','कक्षा ने “अच्छा श्रोता” चुना। ਕਰਿ ਕਰਿ किसमें दिखेगा?','habit',
        option('title','प्रमाणपत्र पर लिखे ख़िताब में।','यह एक गुण का नाम है। काम क्या है?'),
        option('habit','हर हफ़्ते साथियों की बात सुनने के लिए समय निकालने में।','यह बार बार किया गया काम है।')),
      reflection:'किस छोटे काम को तुम आदत बनाना चाहोगे?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਮਖੌਲ ਵਿਚ ਪਿਆ ਨਾਂ',
      goal:'ਮਿਲੇ ਖ਼ਿਤਾਬ ਤੇ ਵਾਰ ਵਾਰ ਕੀਤੇ ਕੰਮ ਦਾ ਫ਼ਰਕ ਸਮਝੋ।',
      misconception:'ਮੇਰਾ ਚੰਗਾ ਨਾਂ ਹੀ ਦੱਸਦਾ ਹੈ ਕਿ ਮੇਰੇ ਕੰਮ ਦਾ ਅਸਰ ਚੰਗਾ ਹੈ।',
      scene:'ਦੋਸਤ ਕਹਿੰਦੇ ਹਨ ਕਿ ਤੂੰ ਸਭ ਦੀ ਸੁਲ੍ਹਾ ਕਰਵਾ ਦਿੰਦਾ ਹੈਂ। ਪਰ ਰੋਜ਼ ਰੋਟੀ ਵੇਲੇ ਨਵੇਂ ਸਾਥੀ ਨੂੰ ਜਿਸ ਨਾਂ ਨਾਲ ਸੱਦਦਾ ਹੈਂ ਉਹ ਸੁਣ ਕੇ ਉਹ ਚੁੱਪ ਹੋ ਜਾਂਦਾ ਹੈ। ਤੂੰ ਤਾਂ ਅਪਣੱਤ ਵਿਖਾਉਣੀ ਚਾਹੀ ਸੀ।',
      explanation:'ਨਾਮ ਦੇ ਪਿਆਰ ਨਾਲ ਮਤ ਦੀ ਸਫ਼ਾਈ ਦੀ ਗੱਲ ਮਗਰੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਭਲਾ ਜਾਂ ਮਾੜਾ ਅਖਵਾਉਣ ਤੋਂ ਅੱਗੇ ਵਾਰ ਵਾਰ ਕੀਤੇ ਕੰਮ ਦੀ ਛਾਪ ਵੱਲ ਧਿਆਨ ਦਿਵਾਉਂਦੇ ਹਨ। ਸੁਣ, ਇਕ ਨਿੱਕਾ ਸ਼ਬਦ ਦੋ ਵਾਰ ਆਇਆ ਹੈ।',
      exercises:[
        ask('words','ਕਿੱਥੇ ਵਾਰ ਵਾਰ ਕਰਨ ਦੀ ਲੈ ਸੁਣਦੀ ਹੈ?','repeat',
          option('repeat','ਕਰਿ ਕਰਿ ਕਰਣਾ','ਦੋ ਵਾਰ ਕਰਿ ਵਿਚ ਆਦਤ ਦੀ ਗੂੰਜ ਸੁਣਦੀ ਹੈ।'),
          option('labels','ਪੁੰਨੀ ਪਾਪੀ','ਇਹ ਪੁੰਨ ਤੇ ਪਾਪ ਨਾਲ ਜੁੜੇ ਸ਼ਬਦ ਹਨ। ਅੱਗੇ ਵੇਖ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿਚ ਆਦਤ ਵੱਲ ਧਿਆਨ ਗਿਆ?','name',
          option('name','ਇਕੱਲਿਆਂ ਉਹਦੀ ਪਸੰਦ ਦਾ ਨਾਂ ਪੁੱਛਾਂ ਤੇ ਰੋਟੀ ਵੇਲੇ ਉਹੀ ਸੱਦਾਂ।','ਆਪਣੇ ਆਪ ਨੂੰ ਭਲਾ ਮਾੜਾ ਆਖੇ ਬਿਨਾਂ ਰੋਜ਼ ਦਾ ਕੰਮ ਬਦਲ ਸਕਦਾ ਹੈਂ।'),
          option('vote','ਪੁੱਛਾਂ ਕਿ ਦੋਸਤ ਅਜੇ ਵੀ ਮੈਨੂੰ ਸੁਲ੍ਹਾ ਕਰਾਉਣ ਵਾਲਾ ਮੰਨਦੇ ਹਨ।','ਚੰਗਾ ਜਵਾਬ ਮਿਲਿਆਂ ਵੀ ਸੱਦਣ ਵਾਲਾ ਨਾਂ ਉਹੀ ਰਿਹਾ।'),
          option('explain','ਸਭ ਨੂੰ ਦੱਸਾਂ ਕਿ ਪਿਆਰ ਨਾਲ ਇਹ ਨਾਂ ਕਿਵੇਂ ਰੱਖਿਆ ਸੀ।','ਨੀਅਤ ਦੀ ਕਦਰ ਹੈ। ਕੱਲ੍ਹ ਸਾਥੀ ਕੀ ਸੁਣੇਗਾ?'))
      ],
      recall:ask('recall','ਜਮਾਤ ਨੇ “ਚੰਗਾ ਸਰੋਤਾ” ਚੁਣਿਆ। ਕਰਿ ਕਰਿ ਕਿੱਥੇ ਦਿਸੇਗਾ?','habit',
        option('habit','ਹਰ ਹਫ਼ਤੇ ਸਾਥੀਆਂ ਦੀ ਗੱਲ ਸੁਣਨ ਲਈ ਵੇਲਾ ਕੱਢਣ ਵਿਚ।','ਇਹ ਵਾਰ ਵਾਰ ਕੀਤਾ ਕੰਮ ਹੈ।'),
        option('title','ਸਰਟੀਫਿਕੇਟ ਉੱਤੇ ਲਿਖੇ ਖ਼ਿਤਾਬ ਵਿਚ।','ਇਹ ਗੁਣ ਦਾ ਨਾਂ ਹੈ। ਕੰਮ ਕੀ ਹੈ?')),
      reflection:'ਕਿਹੜੇ ਨਿੱਕੇ ਜਿਹੇ ਕੰਮ ਨੂੰ ਤੂੰ ਆਦਤ ਬਣਾਉਣਾ ਚਾਹੇਂਗਾ?'
    },
    {
      stage:'young', locale:'en',
      title:'Why wash with colour?',
      goal:'Follow the turn from a garment to the mind.',
      misconception:'ਰੰਗਿ means a dye for the cloth here.',
      scene:'At the laundrette a red sock has turned your shirts pink. You reach the word ਰੰਗਿ and laugh. How could colour be part of washing?',
      explanation:'When ਭਰੀਐ returns, the subject changes. Now wrongdoing clouds our understanding. Here the colour is love for Naam, the Name of the One. The image gives washing a new meaning.',
      exercises:[
        ask('words','What follows the second ਭਰੀਐ?','mind',
          option('body','ਹਥੁ ਪੈਰੁ','Hands and feet follow the first occurrence.'),
          option('mind','ਮਤਿ','Our understanding has taken the place of hands and feet.')),
        ask('reading','What makes sense of the colour?','love',
          option('love','Love of Naam cleanses the mind.','The word ਨਾਵੈ gives the colour its spiritual sense.'),
          option('dye','A stronger dye hides the old stain.','The shirt makes that tempting. Look at what is being washed now.'))
      ],
      recall:ask('recall','A potter washes clay from her hands. Which pairing goes beyond her sink?','naam',
        option('dust','Water and dust.','That fits the opening scene at the sink.'),
        option('naam','Understanding and love for Naam.','The second ਭਰੀਐ takes the image inward.')),
      reflection:'Where did a familiar word surprise you in this reading?'
    },
    {
      stage:'young', locale:'hi',
      title:'रंग से धुलाई कैसे?',
      goal:'कपड़े से मन की ओर मोड़ पहचानें।',
      misconception:'यहाँ ਰੰਗਿ कपड़ा रंगने का रंग है।',
      scene:'धुलाई में एक लाल मोज़े से आपकी कमीज़ें गुलाबी हो गईं। ਰੰਗਿ पढ़कर हँसी आ गई। रंग से सफ़ाई कैसे होगी?',
      explanation:'ਭਰੀਐ फिर आता है तो बात बदलती है। अब ग़लत काम से समझ मैली हुई है। यहाँ रंग है करतार के नाम का प्यार। धुलाई का नया भाव खुलता है।',
      exercises:[
        ask('words','दूसरे ਭਰੀਐ के बाद क्या आया?','mind',
          option('mind','ਮਤਿ','हाथ पाँव की जगह अब हमारी समझ है।'),
          option('body','ਹਥੁ ਪੈਰੁ','हाथ पाँव पहले ਭਰੀਐ के बाद हैं।')),
        ask('reading','रंग का कौन सा अर्थ यहाँ बैठता है?','love',
          option('dye','गहरे रंग से पुराना दाग़ छिपता है।','कमीज़ देखकर ऐसा लगता है। अब किसकी सफ़ाई हो रही है?'),
          option('love','नाम के प्रेम से मन साफ़ होता है।','ਨਾਵੈ से रंग का आत्मिक भाव मिलता है।'))
      ],
      recall:ask('recall','कुम्हार हाथों की मिट्टी धो रहा है। कौन सी जोड़ी इससे आगे जाती है?','naam',
        option('naam','समझ और नाम का प्रेम।','दूसरा ਭਰੀਐ चित्र को मन के भीतर ले जाता है।'),
        option('dust','पानी और धूल।','यह शुरू की धुलाई का ही चित्र है।')),
      reflection:'किस जाने पहचाने शब्द ने यहाँ आपको चौंकाया?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਰੰਗ ਨਾਲ ਧੁਲਾਈ ਕਿਵੇਂ?',
      goal:'ਕੱਪੜੇ ਤੋਂ ਮਤ ਵੱਲ ਮੋੜ ਪਛਾਣੋ।',
      misconception:'ਇੱਥੇ ਰੰਗਿ ਕੱਪੜੇ ਨੂੰ ਚਾੜ੍ਹਨ ਵਾਲਾ ਰੰਗ ਹੈ।',
      scene:'ਧੋਣ ਵੇਲੇ ਇਕ ਲਾਲ ਜੁਰਾਬ ਨੇ ਤੁਹਾਡੀਆਂ ਕਮੀਜ਼ਾਂ ਗੁਲਾਬੀ ਕਰ ਦਿੱਤੀਆਂ। ਰੰਗਿ ਪੜ੍ਹ ਕੇ ਹਾਸਾ ਆ ਗਿਆ। ਰੰਗ ਨਾਲ ਸਫ਼ਾਈ ਕਿਵੇਂ ਹੋਵੇਗੀ?',
      explanation:'ਭਰੀਐ ਮੁੜ ਆਉਂਦਾ ਹੈ ਤਾਂ ਗੱਲ ਬਦਲਦੀ ਹੈ। ਹੁਣ ਮਾੜੇ ਕੰਮ ਨਾਲ ਮਤ ਮੈਲੀ ਹੋਈ ਹੈ। ਇੱਥੇ ਰੰਗ ਹੈ ਕਰਤਾਰ ਦੇ ਨਾਮ ਦਾ ਪਿਆਰ। ਧੋਣ ਦਾ ਨਵਾਂ ਭਾਵ ਖੁੱਲ੍ਹਦਾ ਹੈ।',
      exercises:[
        ask('words','ਦੂਜੇ ਭਰੀਐ ਮਗਰੋਂ ਕੀ ਆਇਆ?','mind',
          option('body','ਹਥੁ ਪੈਰੁ','ਹੱਥ ਪੈਰ ਪਹਿਲੇ ਭਰੀਐ ਮਗਰੋਂ ਹਨ।'),
          option('mind','ਮਤਿ','ਹੱਥਾਂ ਪੈਰਾਂ ਦੀ ਥਾਂ ਹੁਣ ਸਾਡੀ ਮਤ ਹੈ।')),
        ask('reading','ਰੰਗ ਦਾ ਕਿਹੜਾ ਭਾਵ ਇੱਥੇ ਢੁਕਦਾ ਹੈ?','love',
          option('love','ਨਾਮ ਦੇ ਪਿਆਰ ਨਾਲ ਮਤ ਸਾਫ਼ ਹੁੰਦੀ ਹੈ।','ਨਾਵੈ ਤੋਂ ਰੰਗ ਦਾ ਆਤਮਕ ਭਾਵ ਮਿਲਦਾ ਹੈ।'),
          option('dye','ਗੂੜ੍ਹੇ ਰੰਗ ਨਾਲ ਪੁਰਾਣਾ ਦਾਗ਼ ਲੁਕਦਾ ਹੈ।','ਕਮੀਜ਼ ਵੇਖ ਕੇ ਇਉਂ ਲੱਗਦਾ ਹੈ। ਹੁਣ ਕਾਹਦੀ ਸਫ਼ਾਈ ਹੋ ਰਹੀ ਹੈ?'))
      ],
      recall:ask('recall','ਘੁਮਿਆਰ ਹੱਥਾਂ ਦੀ ਮਿੱਟੀ ਧੋ ਰਿਹਾ ਹੈ। ਕਿਹੜੀ ਜੋੜੀ ਇਸ ਤੋਂ ਅੱਗੇ ਜਾਂਦੀ ਹੈ?','naam',
        option('dust','ਪਾਣੀ ਤੇ ਧੂੜ।','ਇਹ ਸ਼ੁਰੂ ਦੀ ਧੁਲਾਈ ਦਾ ਹੀ ਚਿੱਤਰ ਹੈ।'),
        option('naam','ਮਤ ਤੇ ਨਾਮ ਦਾ ਪਿਆਰ।','ਦੂਜਾ ਭਰੀਐ ਚਿੱਤਰ ਨੂੰ ਮਨ ਅੰਦਰ ਲੈ ਜਾਂਦਾ ਹੈ।')),
      reflection:'ਕਿਹੜੇ ਜਾਣੇ ਪਛਾਣੇ ਸ਼ਬਦ ਨੇ ਇੱਥੇ ਤੁਹਾਨੂੰ ਹੈਰਾਨ ਕੀਤਾ?'
    },
    {
      stage:'adult', locale:'en',
      title:'The empty garden bed',
      goal:'Read sowing as a call to examine your own actions.',
      misconception:'A neighbour’s loss proves what they deserve.',
      scene:'Your community garden plot is thriving. Floodwater ruined the next bed. Someone points to the harvest line and asks what the neighbour did wrong.',
      explanation:'After cleansing through love of Naam, the verse turns to what our actions inscribe. Twice ਆਪੇ brings sowing and eating home to us. Our coming and going is within Hukam, the order of the One.',
      exercises:[
        ask('words','Which words complete the picture begun by ਆਪੇ ਬੀਜਿ?','eat',
          option('eat','ਆਪੇ ਹੀ ਖਾਹੁ','The one who sows also eats the fruit.'),
          option('come','ਆਵਹੁ ਜਾਹੁ','Coming and going close the pauri. Look back one line.')),
        ask('application','Which response keeps the focus of ਆਪੇ?','own',
          option('guess','“Let’s find out what mistakes cost them the crop.”','A flood gives no evidence of moral fault.'),
          option('own','“What am I sowing if I walk past without offering help?”','You examine your response while leaving their worth out of the judgement.'),
          option('fate','“It is all Hukam. What I do now makes no difference.”','The final line follows a vivid account of actions and consequences.'))
      ],
      recall:ask('recall','A shopkeeper corrects a recurring error. Which pair closes the pauri beyond sowing?','coming',
        option('coming','Coming and going within Hukam.','The scope widens from one action to life itself.'),
        option('labels','The labels good and bad.','Those come before the sowing image.')),
      reflection:'Which repeated choice of your own would you like to revisit?'
    },
    {
      stage:'adult', locale:'hi',
      title:'खाली क्यारी',
      goal:'बोने के चित्र में अपने कामों की जाँच का बुलावा सुनें।',
      misconception:'पड़ोसी का नुक़सान बताता है कि वह किस लायक़ है।',
      scene:'साझे बाग़ में आपकी क्यारी लहलहा रही है। बाढ़ से अगली क्यारी उजड़ गई। किसी ने बोने वाली पंक्ति सुनाकर पूछा, “पड़ोसी ने क्या ग़लत किया?”',
      explanation:'नाम के प्रेम से सफ़ाई के बाद अपने कर्मों की छाप की बात है। दो बार ਆਪੇ हमें अपने बोने और खाने की ओर लौटाता है। आना जाना करतार के हुकम में है।',
      exercises:[
        ask('words','ਆਪੇ ਬੀਜਿ से शुरू हुआ चित्र कहाँ पूरा होता है?','eat',
          option('come','ਆਵਹੁ ਜਾਹੁ','आने जाने से पौड़ी ख़त्म होती है। एक पंक्ति पीछे देखें।'),
          option('eat','ਆਪੇ ਹੀ ਖਾਹੁ','जो बोता है वही फल भी खाता है।')),
        ask('application','किस जवाब में ਆਪੇ का ध्यान रखा गया?','own',
          option('own','“मदद की बात किए बिना निकल जाऊँ तो मैं क्या बो रहा हूँ?”','आप अपनी प्रतिक्रिया पर सोचते हैं। पड़ोसी की योग्यता का फ़ैसला नहीं करते।'),
          option('fate','“सब हुकम है। अब मेरे करने से क्या फ़र्क़ पड़ेगा?”','अंत से ठीक पहले कर्म और फल का चित्र है।'),
          option('guess','“ढूँढ़ें कौन सी ग़लती से उनकी फ़सल गई।”','बाढ़ किसी का नैतिक दोष साबित नहीं करती।'))
      ],
      recall:ask('recall','दुकानदार ने बार बार होने वाली भूल सुधारी। बोने के आगे पौड़ी किस जोड़ी पर समाप्त होती है?','coming',
        option('labels','भला और बुरा कहलाना।','यह बोने के चित्र से पहले है।'),
        option('coming','हुकम में आना जाना।','बात एक कर्म से पूरे जीवन तक पहुँची।')),
      reflection:'अपने किस रोज़ के फ़ैसले पर आप फिर सोचना चाहेंगे?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਖਾਲੀ ਕਿਆਰੀ',
      goal:'ਬੀਜਣ ਦੇ ਚਿੱਤਰ ਰਾਹੀਂ ਆਪਣੇ ਕੰਮਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ।',
      misconception:'ਗੁਆਂਢੀ ਦਾ ਨੁਕਸਾਨ ਦੱਸਦਾ ਹੈ ਕਿ ਉਹ ਕਾਹਦੇ ਲਾਇਕ ਹੈ।',
      scene:'ਸਾਂਝੇ ਬਾਗ਼ ਵਿਚ ਤੁਹਾਡੀ ਕਿਆਰੀ ਲਹਿਰਾ ਰਹੀ ਹੈ। ਹੜ੍ਹ ਨਾਲ ਅਗਲੀ ਕਿਆਰੀ ਉੱਜੜ ਗਈ। ਕਿਸੇ ਨੇ ਬੀਜਣ ਵਾਲੀ ਤੁਕ ਸੁਣਾ ਕੇ ਪੁੱਛਿਆ, “ਗੁਆਂਢੀ ਨੇ ਕੀ ਮਾੜਾ ਕੀਤਾ ਸੀ?”',
      explanation:'ਨਾਮ ਦੇ ਪਿਆਰ ਨਾਲ ਸਫ਼ਾਈ ਮਗਰੋਂ ਆਪਣੇ ਕਰਮਾਂ ਦੀ ਛਾਪ ਦੀ ਗੱਲ ਹੈ। ਦੋ ਵਾਰ ਆਪੇ ਸਾਨੂੰ ਆਪਣੇ ਬੀਜਣ ਤੇ ਖਾਣ ਵੱਲ ਮੋੜਦਾ ਹੈ। ਆਉਣਾ ਜਾਣਾ ਕਰਤਾਰ ਦੇ ਹੁਕਮ ਵਿਚ ਹੈ।',
      exercises:[
        ask('words','ਆਪੇ ਬੀਜਿ ਤੋਂ ਸ਼ੁਰੂ ਹੋਇਆ ਚਿੱਤਰ ਕਿੱਥੇ ਪੂਰਾ ਹੁੰਦਾ ਹੈ?','eat',
          option('eat','ਆਪੇ ਹੀ ਖਾਹੁ','ਜੋ ਬੀਜਦਾ ਹੈ ਉਹੀ ਫਲ ਵੀ ਖਾਂਦਾ ਹੈ।'),
          option('come','ਆਵਹੁ ਜਾਹੁ','ਆਉਣ ਜਾਣ ਨਾਲ ਪਉੜੀ ਮੁੱਕਦੀ ਹੈ। ਇਕ ਤੁਕ ਪਿੱਛੇ ਵੇਖੋ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿਚ ਆਪੇ ਦਾ ਖ਼ਿਆਲ ਰੱਖਿਆ ਗਿਆ?','own',
          option('fate','“ਸਭ ਹੁਕਮ ਹੈ। ਹੁਣ ਮੇਰੇ ਕਰਨ ਨਾਲ ਕੀ ਫ਼ਰਕ ਪਵੇਗਾ?”','ਅੰਤ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕਰਮ ਤੇ ਫਲ ਦਾ ਚਿੱਤਰ ਹੈ।'),
          option('guess','“ਲੱਭੀਏ ਕਿਹੜੀ ਭੁੱਲ ਕਰਕੇ ਉਹਨਾਂ ਦੀ ਫ਼ਸਲ ਗਈ।”','ਹੜ੍ਹ ਕਿਸੇ ਦਾ ਨੈਤਿਕ ਦੋਸ਼ ਸਾਬਤ ਨਹੀਂ ਕਰਦਾ।'),
          option('own','“ਮਦਦ ਦੀ ਪੇਸ਼ਕਸ਼ ਕੀਤੇ ਬਿਨਾਂ ਲੰਘ ਜਾਵਾਂ ਤਾਂ ਮੈਂ ਕੀ ਬੀਜ ਰਿਹਾ ਹਾਂ?”','ਤੁਸੀਂ ਆਪਣੇ ਕਰਮ ਵੱਲ ਵੇਖਿਆ ਤੇ ਗੁਆਂਢੀ ਦੀ ਪਰਖ ਕਰਨੋਂ ਬਚੇ।'))
      ],
      recall:ask('recall','ਦੁਕਾਨਦਾਰ ਨੇ ਵਾਰ ਵਾਰ ਹੁੰਦੀ ਭੁੱਲ ਸੁਧਾਰੀ। ਬੀਜਣ ਤੋਂ ਅੱਗੇ ਪਉੜੀ ਕਿਹੜੀ ਜੋੜੀ ਉੱਤੇ ਮੁੱਕਦੀ ਹੈ?','coming',
        option('coming','ਹੁਕਮ ਵਿਚ ਆਉਣਾ ਜਾਣਾ।','ਗੱਲ ਇਕ ਕਰਮ ਤੋਂ ਸਾਰੇ ਜੀਵਨ ਤੱਕ ਪਹੁੰਚੀ।'),
        option('labels','ਭਲਾ ਤੇ ਮਾੜਾ ਅਖਵਾਉਣਾ।','ਇਹ ਬੀਜਣ ਦੇ ਚਿੱਤਰ ਤੋਂ ਪਹਿਲਾਂ ਹੈ।')),
      reflection:'ਆਪਣੇ ਕਿਹੜੇ ਨਿੱਤ ਦੇ ਫ਼ੈਸਲੇ ਉੱਤੇ ਤੁਸੀਂ ਮੁੜ ਸੋਚਣਾ ਚਾਹੋਗੇ?'
    }
  ]
};
