import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const strength:Objective = {
  id:'japji.37.grace', order:37, passageId:'japji.37',
  lineIds:['jp.354','jp.355','jp.356','jp.357','jp.358','jp.359','jp.360','jp.361','jp.362','jp.363'],
  author:'Guru Nanak Dev Ji', ang:8, prerequisites:['japji.36'],
  quote:`ਕਰਮ ਖੰਡ ਕੀ ਬਾਣੀ ਜੋਰੁ ॥
ਤਿਥੈ ਹੋਰੁ ਨ ਕੋਈ ਹੋਰੁ ॥
ਤਿਥੈ ਜੋਧ ਮਹਾਬਲ ਸੂਰ ॥
ਤਿਨ ਮਹਿ ਰਾਮੁ ਰਹਿਆ ਭਰਪੂਰ ॥
ਤਿਥੈ ਸੀਤੋ ਸੀਤਾ ਮਹਿਮਾ ਮਾਹਿ ॥
ਤਾ ਕੇ ਰੂਪ ਨ ਕਥਨੇ ਜਾਹਿ ॥
ਨਾ ਓਹਿ ਮਰਹਿ ਨ ਠਾਗੇ ਜਾਹਿ ॥
ਜਿਨ ਕੈ ਰਾਮੁ ਵਸੈ ਮਨ ਮਾਹਿ ॥
ਤਿਥੈ ਭਗਤ ਵਸਹਿ ਕੇ ਲੋਅ ॥
ਕਰਹਿ ਅਨੰਦੁ ਸਚਾ ਮਨਿ ਸੋਇ ॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'A different kind of strong',
      goal:'Find the strength of a heart full of the One.',
      misconception:'The strongest person always lifts the most.',
      scene:'You can carry more library books than your friend. Your friend can speak up when everyone else is too shy. Could both be kinds of strength?',
      explanation:'Guru Nanak Dev Ji tells us about mighty heroes. Read one more line. It tells us the One fills them. In this picture, what is inside them matters.',
      exercises:[
        ask('words','Which word means strength?','strong',
          option('joy','ਅਨੰਦੁ','This is joy, near the end.'),
          option('strong','ਜੋਰੁ','It is at the end of the first line.')),
        ask('reading','What does the line after the heroes tell us?','full',
          option('full','The One fills them.','ਭਰਪੂਰ gives a picture of being full.'),
          option('carry','How much they can carry.','The books were in our story.'))
      ],
      recall:ask('recall','What do the devotees feel as they remember the True One?','joy',
        option('heavy','How heavy a book is.','Think of the last line, away from the library.'),
        option('joy','Joy','Look for ਅਨੰਦੁ.')),
      reflection:'When have you seen quiet courage?'
    },
    {
      stage:'child',locale:'hi',
      title:'दूसरी तरह की ताक़त',
      goal:'प्रभु से भरे मन की ताक़त पहचानो।',
      misconception:'जो सबसे ज़्यादा उठा ले वही सबसे ताक़तवर है।',
      scene:'तुम दोस्त से ज़्यादा किताबें उठा लेते हो। जब सब झिझकते हैं तब दोस्त बोल पाता है। क्या दोनों में ताक़त है?',
      explanation:'गुरु नानक देव जी बड़े बलवान वीरों की बात करते हैं। एक पंक्ति और पढ़ो। उनमें प्रभु भरपूर है। इस चित्र में उनके भीतर की बात ज़रूरी है।',
      exercises:[
        ask('words','कौन सा शब्द ताक़त बताता है?','strong',
          option('strong','ਜੋਰੁ','पहली पंक्ति के अंत में है।'),
          option('joy','ਅਨੰਦੁ','यह आनंद है, आख़िर में।')),
        ask('reading','वीरों के बाद की पंक्ति क्या बताती है?','full',
          option('carry','वे कितना उठा सकते हैं।','किताबें हमारी कहानी में थीं।'),
          option('full','उनमें प्रभु भरपूर है।','ਭਰਪੂਰ से भरा होने का चित्र मिलता है।'))
      ],
      recall:ask('recall','सच्चे प्रभु को मन में रखकर भक्त क्या महसूस करते हैं?','joy',
        option('joy','आनंद','ਅਨੰਦੁ ढूँढ़ो।'),
        option('heavy','किताब का भार।','किताब से हटकर आख़िरी पंक्ति सोचो।')),
      reflection:'तुमने बिना शोर वाली हिम्मत कब देखी?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਦੂਜੀ ਤਰ੍ਹਾਂ ਦੀ ਤਾਕਤ',
      goal:'ਪ੍ਰਭੂ ਨਾਲ ਭਰੇ ਮਨ ਦੀ ਤਾਕਤ ਪਛਾਣ।',
      misconception:'ਜੋ ਸਭ ਤੋਂ ਵੱਧ ਚੁੱਕ ਲਵੇ ਉਹੀ ਸਭ ਤੋਂ ਤਕੜਾ ਹੈ।',
      scene:'ਤੂੰ ਮਿੱਤਰ ਤੋਂ ਵੱਧ ਕਿਤਾਬਾਂ ਚੁੱਕ ਲੈਂਦਾ ਹੈਂ। ਜਦੋਂ ਸਾਰੇ ਝਿਜਕਦੇ ਹਨ ਉਦੋਂ ਮਿੱਤਰ ਬੋਲ ਲੈਂਦਾ ਹੈ। ਕੀ ਦੋਹਾਂ ਵਿੱਚ ਤਾਕਤ ਹੈ?',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਬੜੇ ਬਲਵਾਨ ਸੂਰਮਿਆਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਇੱਕ ਪੰਕਤੀ ਹੋਰ ਪੜ੍ਹ। ਉਨ੍ਹਾਂ ਵਿੱਚ ਪ੍ਰਭੂ ਭਰਪੂਰ ਹੈ। ਇਸ ਚਿੱਤਰ ਵਿੱਚ ਉਨ੍ਹਾਂ ਦੇ ਅੰਦਰ ਦੀ ਗੱਲ ਜ਼ਰੂਰੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜਾ ਸ਼ਬਦ ਤਾਕਤ ਦੱਸਦਾ ਹੈ?','strong',
          option('joy','ਅਨੰਦੁ','ਇਹ ਅਨੰਦ ਹੈ, ਅਖ਼ੀਰ ਉੱਤੇ।'),
          option('strong','ਜੋਰੁ','ਪਹਿਲੀ ਪੰਕਤੀ ਦੇ ਅਖ਼ੀਰ ਉੱਤੇ ਹੈ।')),
        ask('reading','ਸੂਰਮਿਆਂ ਮਗਰਲੀ ਪੰਕਤੀ ਕੀ ਦੱਸਦੀ ਹੈ?','full',
          option('full','ਉਨ੍ਹਾਂ ਵਿੱਚ ਪ੍ਰਭੂ ਭਰਪੂਰ ਹੈ।','ਭਰਪੂਰ ਤੋਂ ਭਰੇ ਹੋਣ ਦਾ ਚਿੱਤਰ ਮਿਲਦਾ ਹੈ।'),
          option('carry','ਉਹ ਕਿੰਨਾ ਚੁੱਕ ਸਕਦੇ ਹਨ।','ਕਿਤਾਬਾਂ ਸਾਡੀ ਕਹਾਣੀ ਵਿੱਚ ਸਨ।'))
      ],
      recall:ask('recall','ਸੱਚੇ ਪ੍ਰਭੂ ਨੂੰ ਮਨ ਵਿੱਚ ਰੱਖ ਕੇ ਭਗਤ ਕੀ ਮਹਿਸੂਸ ਕਰਦੇ ਹਨ?','joy',
        option('heavy','ਕਿਤਾਬ ਦਾ ਭਾਰ।','ਕਿਤਾਬ ਤੋਂ ਹਟ ਕੇ ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਸੋਚ।'),
        option('joy','ਅਨੰਦ','ਅਨੰਦੁ ਲੱਭ।')),
      reflection:'ਤੂੰ ਬਿਨਾਂ ਰੌਲੇ ਵਾਲਾ ਹੌਸਲਾ ਕਦੋਂ ਵੇਖਿਆ?'
    },
    {
      stage:'teen',locale:'en',
      title:'A quote cut short',
      goal:'Read the description of heroes together with what fills them.',
      misconception:'Strength here means winning over others.',
      scene:'Your friend designs a team banner. It ends with “mighty heroes”. You ask what the next line would add to the team’s idea of strength.',
      explanation:'Karam Khand, read here as the realm of grace, opens with strength. The One alone fills the picture. Right after the heroes we hear of the divine presence filling them. What gets lost in the cut?',
      exercises:[
        ask('words','Which words belong beside the description of heroes?','presence',
          option('presence','ਤਿਨ ਮਹਿ ਰਾਮੁ ਰਹਿਆ ਭਰਪੂਰ','They name the presence filling those heroes.'),
          option('many','ਤਿਥੈ ਭਗਤ ਵਸਹਿ ਕੇ ਲੋਅ','Devotees appear later in this part.')),
        ask('application','Which caption could keep that link?','inside',
          option('win','“Our win shows we have more grace.”','Does the line give you a way to compare teams?'),
          option('inside','“Look at what fills the strong.”','It invites the reader to continue into the next line.'))
      ],
      recall:ask('recall','Which image comes first in Karam Khand?','power',
        option('power','Strength','Look for ਜੋਰੁ.'),
        option('shape','Beauty taking shape','That marks the previous description of Saram Khand.')),
      reflection:'What part of a longer saying do you wish people would keep?'
    },
    {
      stage:'teen',locale:'hi',
      title:'अधूरी रह गई पंक्ति',
      goal:'वीरों के साथ पढ़ो कि उनमें कौन भरा है।',
      misconception:'यहाँ बल का अर्थ दूसरों को हराना है।',
      scene:'दोस्त ने टीम का बैनर बनाया। “महाबली वीर” पर बात ख़त्म हो गई। तुम पूछते हो कि अगली पंक्ति लेने से बल की समझ में क्या जुड़ेगा।',
      explanation:'करम खंड को यहाँ कृपा का क्षेत्र समझते हैं। शुरुआत बल से है और चित्र में एक प्रभु ही है। वीरों के ठीक बाद उनमें प्रभु के भरपूर होने की बात है। पंक्ति हटाने से क्या छूटा?',
      exercises:[
        ask('words','वीरों के वर्णन के पास कौन से बोल होने चाहिए?','presence',
          option('many','ਤਿਥੈ ਭਗਤ ਵਸਹਿ ਕੇ ਲੋਅ','भक्तों की बात इस हिस्से में आगे आई।'),
          option('presence','ਤਿਨ ਮਹਿ ਰਾਮੁ ਰਹਿਆ ਭਰਪੂਰ','ये वीरों में भरे प्रभु की बात करते हैं।')),
        ask('application','किस शीर्षक में नाता बना रहेगा?','inside',
          option('inside','“देखो बलवान के भीतर कौन है।”','यह अगली पंक्ति पढ़ने को बुलाता है।'),
          option('win','“हमारी जीत दिखाती है कि हम पर ज़्यादा कृपा है।”','क्या पंक्ति टीमों की तुलना का तरीक़ा देती है?'))
      ],
      recall:ask('recall','करम खंड में कौन सा चित्र पहले आता है?','power',
        option('shape','सुंदर रूप गढ़ना।','वह पिछले सरम खंड का वर्णन था।'),
        option('power','बल','ਜੋਰੁ देखो।')),
      reflection:'किस लंबी बात का कौन सा हिस्सा तुम चाहते हो कि लोग साथ पढ़ें?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਅਧੂਰੀ ਰਹਿ ਗਈ ਗੱਲ',
      goal:'ਸੂਰਮਿਆਂ ਨਾਲ ਪੜ੍ਹ ਕਿ ਉਨ੍ਹਾਂ ਵਿੱਚ ਕੌਣ ਭਰਿਆ ਹੈ।',
      misconception:'ਇੱਥੇ ਬਲ ਦਾ ਅਰਥ ਦੂਜਿਆਂ ਨੂੰ ਹਰਾਉਣਾ ਹੈ।',
      scene:'ਮਿੱਤਰ ਨੇ ਟੀਮ ਦਾ ਬੈਨਰ ਬਣਾਇਆ। “ਮਹਾਂਬਲੀ ਸੂਰਮੇ” ਉੱਤੇ ਗੱਲ ਮੁੱਕ ਗਈ। ਤੂੰ ਪੁੱਛਦਾ ਹੈਂ ਕਿ ਅਗਲੀ ਪੰਕਤੀ ਲੈਣ ਨਾਲ ਬਲ ਦੀ ਸਮਝ ਵਿੱਚ ਕੀ ਜੁੜੇਗਾ।',
      explanation:'ਕਰਮ ਖੰਡ ਨੂੰ ਇੱਥੇ ਬਖ਼ਸ਼ਿਸ਼ ਦਾ ਖੇਤਰ ਸਮਝਦੇ ਹਾਂ। ਸ਼ੁਰੂਆਤ ਬਲ ਤੋਂ ਹੈ ਤੇ ਚਿੱਤਰ ਵਿੱਚ ਇੱਕ ਪ੍ਰਭੂ ਹੀ ਹੈ। ਸੂਰਮਿਆਂ ਤੋਂ ਐਨ ਮਗਰੋਂ ਉਨ੍ਹਾਂ ਵਿੱਚ ਪ੍ਰਭੂ ਦੇ ਭਰਪੂਰ ਹੋਣ ਦੀ ਗੱਲ ਹੈ। ਪੰਕਤੀ ਹਟਾਉਣ ਨਾਲ ਕੀ ਰਹਿ ਗਿਆ?',
      exercises:[
        ask('words','ਸੂਰਮਿਆਂ ਦੇ ਵਰਣਨ ਕੋਲ ਕਿਹੜੇ ਬੋਲ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ?','presence',
          option('presence','ਤਿਨ ਮਹਿ ਰਾਮੁ ਰਹਿਆ ਭਰਪੂਰ','ਇਹ ਸੂਰਮਿਆਂ ਵਿੱਚ ਭਰੇ ਪ੍ਰਭੂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ।'),
          option('many','ਤਿਥੈ ਭਗਤ ਵਸਹਿ ਕੇ ਲੋਅ','ਭਗਤਾਂ ਦੀ ਗੱਲ ਇਸ ਹਿੱਸੇ ਵਿੱਚ ਅੱਗੇ ਆਈ।')),
        ask('application','ਕਿਹੜੇ ਸਿਰਲੇਖ ਵਿੱਚ ਨਾਤਾ ਬਣਿਆ ਰਹੇਗਾ?','inside',
          option('win','“ਸਾਡੀ ਜਿੱਤ ਵਿਖਾਉਂਦੀ ਹੈ ਕਿ ਸਾਡੇ ਉੱਤੇ ਵੱਧ ਮਿਹਰ ਹੈ।”','ਕੀ ਪੰਕਤੀ ਟੀਮਾਂ ਦੀ ਤੁਲਨਾ ਦਾ ਢੰਗ ਦਿੰਦੀ ਹੈ?'),
          option('inside','“ਵੇਖੋ ਬਲਵਾਨ ਦੇ ਅੰਦਰ ਕੌਣ ਹੈ।”','ਇਹ ਅਗਲੀ ਪੰਕਤੀ ਪੜ੍ਹਨ ਲਈ ਸੱਦਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਕਰਮ ਖੰਡ ਵਿੱਚ ਕਿਹੜਾ ਚਿੱਤਰ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ?','power',
        option('power','ਬਲ','ਜੋਰੁ ਵੇਖ।'),
        option('shape','ਸੋਹਣਾ ਰੂਪ ਘੜਨਾ।','ਉਹ ਪਿਛਲੇ ਸਰਮ ਖੰਡ ਦਾ ਵਰਣਨ ਸੀ।')),
      reflection:'ਕਿਹੜੀ ਲੰਮੀ ਗੱਲ ਦਾ ਕਿਹੜਾ ਹਿੱਸਾ ਤੂੰ ਚਾਹੁੰਦਾ ਹੈਂ ਕਿ ਲੋਕ ਨਾਲ ਪੜ੍ਹਨ?'
    },
    {
      stage:'young',locale:'en',
      title:'A portrait with no likeness',
      goal:'Distinguish the presence described from the appearance we cannot capture.',
      misconception:'Spiritual strength should be recognisable from a person’s looks.',
      scene:'You are asked to illustrate a person steeped in praise. You try a straight back, a bright face, a certain expression. None of them tells you what fills the heart.',
      explanation:'Glory and a form beyond description come together here. The lines speak of those in whose minds the One dwells, untouched by death or deceit. Read this as spiritual freedom. A portrait cannot certify it.',
      exercises:[
        ask('words','Where does the attempt to describe a form reach its limit?','form',
          option('form','ਤਾ ਕੇ ਰੂਪ ਨ ਕਥਨੇ ਜਾਹਿ','The very form resists being told.'),
          option('heart','ਜਿਨ ਕੈ ਰਾਮੁ ਵਸੈ ਮਨ ਮਾਹਿ','This tells you who dwells within.')),
        ask('reading','Which detail can you support from the passage?','heart',
          option('face','A particular expression shows a person cannot be deceived.','The line about form makes that claim difficult.'),
          option('heart','The One dwells in their minds.','The verse itself draws attention inward.'))
      ],
      recall:ask('recall','What is paired with freedom from death here?','deceit',
        option('deceit','Freedom from deceit','Look for ਠਾਗੇ.'),
        option('words','Freedom from all words','The difficulty of describing form belongs to a different line.')),
      reflection:'What would you choose to leave out of the portrait?'
    },
    {
      stage:'young',locale:'hi',
      title:'ऐसा चित्र जो पूरा न बने',
      goal:'भीतर की उपस्थिति और वर्णन से परे रूप का फ़र्क़ देखें।',
      misconception:'आध्यात्मिक बल चेहरे से पहचान लेना चाहिए।',
      scene:'आपको महिमा में लीन व्यक्ति का चित्र बनाना है। सीधी पीठ, चमकता चेहरा, ख़ास भाव बनाकर देखे। मन में कौन बसा है यह कैसे दिखाएँ?',
      explanation:'यहाँ महिमा और वर्णन से परे रूप साथ हैं। जिनके मन में प्रभु बसता है उनके लिए मृत्यु और छल से पार होने की बात आती है। इसे आत्मिक आज़ादी के भाव से पढ़ें। चित्र इसका प्रमाण नहीं दे सकता।',
      exercises:[
        ask('words','रूप का वर्णन करने की हद कहाँ आई?','form',
          option('heart','ਜਿਨ ਕੈ ਰਾਮੁ ਵਸੈ ਮਨ ਮਾਹਿ','यह भीतर बसने वाले की बात है।'),
          option('form','ਤਾ ਕੇ ਰੂਪ ਨ ਕਥਨੇ ਜਾਹਿ','रूप ख़ुद कहने से परे है।')),
        ask('reading','किस बात का आधार पंक्तियों में है?','heart',
          option('heart','उनके मन में प्रभु बसता है।','पंक्ति ख़ुद ध्यान भीतर ले जाती है।'),
          option('face','चेहरे के ख़ास भाव से पता चलेगा कि उन्हें ठग नहीं सकते।','रूप वाली पंक्ति ऐसे दावे को कठिन बनाती है।'))
      ],
      recall:ask('recall','मृत्यु से पार होने के साथ क्या आया है?','deceit',
        option('words','सभी शब्दों से छुटकारा।','रूप के वर्णन की कठिनाई दूसरी पंक्ति में है।'),
        option('deceit','छल से आज़ादी।','ਠਾਗੇ देखें।')),
      reflection:'चित्र में क्या छोड़ देना चाहेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਅਜਿਹਾ ਚਿੱਤਰ ਜੋ ਪੂਰਾ ਨਾ ਬਣੇ',
      goal:'ਅੰਦਰ ਦੀ ਹਾਜ਼ਰੀ ਤੇ ਵਰਣਨ ਤੋਂ ਪਰੇ ਰੂਪ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।',
      misconception:'ਆਤਮਕ ਬਲ ਚਿਹਰੇ ਤੋਂ ਪਛਾਣ ਲੈਣਾ ਚਾਹੀਦਾ ਹੈ।',
      scene:'ਤੁਹਾਨੂੰ ਮਹਿਮਾ ਵਿੱਚ ਲੀਨ ਬੰਦੇ ਦਾ ਚਿੱਤਰ ਬਣਾਉਣਾ ਹੈ। ਸਿੱਧੀ ਪਿੱਠ, ਚਮਕਦਾ ਚਿਹਰਾ, ਖ਼ਾਸ ਹਾਵ-ਭਾਵ ਬਣਾ ਕੇ ਵੇਖੇ। ਮਨ ਵਿੱਚ ਕੌਣ ਵੱਸਦਾ ਹੈ ਇਹ ਕਿਵੇਂ ਵਿਖਾਈਏ?',
      explanation:'ਇੱਥੇ ਮਹਿਮਾ ਤੇ ਵਰਣਨ ਤੋਂ ਪਰੇ ਰੂਪ ਇਕੱਠੇ ਹਨ। ਜਿਨ੍ਹਾਂ ਦੇ ਮਨ ਵਿੱਚ ਪ੍ਰਭੂ ਵੱਸਦਾ ਹੈ ਉਨ੍ਹਾਂ ਲਈ ਮੌਤ ਤੇ ਠੱਗੀ ਤੋਂ ਪਾਰ ਹੋਣ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ। ਇਸ ਨੂੰ ਆਤਮਕ ਆਜ਼ਾਦੀ ਦੇ ਭਾਵ ਨਾਲ ਪੜ੍ਹੋ। ਚਿੱਤਰ ਇਹਦਾ ਸਬੂਤ ਨਹੀਂ ਦੇ ਸਕਦਾ।',
      exercises:[
        ask('words','ਰੂਪ ਦਾ ਵਰਣਨ ਕਰਨ ਦੀ ਹੱਦ ਕਿੱਥੇ ਆਈ?','form',
          option('form','ਤਾ ਕੇ ਰੂਪ ਨ ਕਥਨੇ ਜਾਹਿ','ਰੂਪ ਆਪ ਕਹਿਣ ਤੋਂ ਪਰੇ ਹੈ।'),
          option('heart','ਜਿਨ ਕੈ ਰਾਮੁ ਵਸੈ ਮਨ ਮਾਹਿ','ਇਹ ਅੰਦਰ ਵੱਸਣ ਵਾਲੇ ਦੀ ਗੱਲ ਹੈ।')),
        ask('reading','ਕਿਹੜੀ ਗੱਲ ਦਾ ਆਧਾਰ ਪੰਕਤੀਆਂ ਵਿੱਚ ਹੈ?','heart',
          option('face','ਚਿਹਰੇ ਦੇ ਖ਼ਾਸ ਹਾਵ-ਭਾਵ ਤੋਂ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਉਨ੍ਹਾਂ ਨੂੰ ਠੱਗ ਨਹੀਂ ਸਕਦੇ।','ਰੂਪ ਵਾਲੀ ਪੰਕਤੀ ਅਜਿਹਾ ਦਾਅਵਾ ਔਖਾ ਬਣਾਉਂਦੀ ਹੈ।'),
          option('heart','ਉਨ੍ਹਾਂ ਦੇ ਮਨ ਵਿੱਚ ਪ੍ਰਭੂ ਵੱਸਦਾ ਹੈ।','ਪੰਕਤੀ ਆਪ ਧਿਆਨ ਅੰਦਰ ਲੈ ਜਾਂਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਮੌਤ ਤੋਂ ਪਾਰ ਹੋਣ ਦੇ ਨਾਲ ਕੀ ਆਇਆ ਹੈ?','deceit',
        option('deceit','ਠੱਗੀ ਤੋਂ ਆਜ਼ਾਦੀ।','ਠਾਗੇ ਵੇਖੋ।'),
        option('words','ਸਾਰੇ ਸ਼ਬਦਾਂ ਤੋਂ ਛੁਟਕਾਰਾ।','ਰੂਪ ਦੇ ਵਰਣਨ ਦੀ ਔਖ ਦੂਜੀ ਪੰਕਤੀ ਵਿੱਚ ਹੈ।')),
      reflection:'ਚਿੱਤਰ ਵਿੱਚ ਕੀ ਛੱਡ ਦੇਣਾ ਚਾਹੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'From heroes to devotees',
      goal:'Find the thread between strength and joy in Karam Khand.',
      misconception:'The heroes and the devotees belong to unrelated stories.',
      scene:'Two family members choose a line to linger over. One chooses the great heroes. The other chooses devotees in joy. What would they hear reading their choices together?',
      explanation:'The lines on heroes describe fullness of divine presence. Then we hear of the mind where the One dwells. Finally the devotees rejoice with the True One in mind. In this reading of the realm of grace, the images of strength and joy share a centre.',
      exercises:[
        ask('words','Which phrase gives the closing image of the True One in mind?','true',
          option('heroes','ਤਿਥੈ ਜੋਧ ਮਹਾਬਲ ਸੂਰ','These are the heroes near the start.'),
          option('true','ਸਚਾ ਮਨਿ ਸੋਇ','Follow the words for joy into this phrase.')),
        ask('reading','What links the two selections?','link',
          option('link','The presence of the One within.','Compare ਤਿਨ ਮਹਿ with ਮਨਿ.'),
          option('same','Exactly the same word for strength appears in both.','ਜੋਰੁ opens this part. Look for the different word for joy.'))
      ],
      recall:ask('recall','Which word returns from the joy in pauri thirty-six?','joy',
        option('power','ਜੋਰੁ','This introduces the realm of grace.'),
        option('joy','ਅਨੰਦੁ','It now comes with the devotees.')),
      reflection:'Which two lines would you want to hear beside one another?'
    },
    {
      stage:'adult',locale:'hi',
      title:'वीरों से भक्तों तक',
      goal:'करम खंड में बल और आनंद की कड़ी पहचानें।',
      misconception:'वीरों और भक्तों की बातों का कोई नाता नहीं।',
      scene:'परिवार में दो लोग एक-एक पंक्ति चुनते हैं। एक को महाबली वीरों पर ठहरना है। दूसरे को भक्तों के आनंद पर। साथ पढ़ने पर क्या सुनेंगे?',
      explanation:'वीरों में प्रभु भरपूर है। फिर उस मन की बात आती है जहाँ प्रभु बसता है। अंत में भक्त सच्चे प्रभु को मन में रखकर आनंद करते हैं। कृपा के इस क्षेत्र में बल और आनंद की जड़ एक दिखती है।',
      exercises:[
        ask('words','अंत में मन में सच्चे प्रभु की बात कहाँ है?','true',
          option('true','ਸਚਾ ਮਨਿ ਸੋਇ','आनंद वाले बोलों से यहाँ तक आएँ।'),
          option('heroes','ਤਿਥੈ ਜੋਧ ਮਹਾਬਲ ਸੂਰ','ये शुरू के वीर हैं।')),
        ask('reading','दोनों चुनावों को क्या जोड़ता है?','link',
          option('same','बल का एक ही शब्द दोनों में आया।','ਜੋਰੁ से शुरुआत है। आनंद के अलग शब्द को देखें।'),
          option('link','भीतर प्रभु की उपस्थिति।','ਤਿਨ ਮਹਿ को ਮਨਿ के साथ पढ़ें।'))
      ],
      recall:ask('recall','छत्तीसवीं पउड़ी की ख़ुशी वाला कौन सा शब्द लौटा?','joy',
        option('joy','ਅਨੰਦੁ','अब भक्तों के साथ आया है।'),
        option('power','ਜੋਰੁ','इससे कृपा का क्षेत्र शुरू होता है।')),
      reflection:'कौन सी दो पंक्तियाँ साथ सुनना चाहेंगे?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਸੂਰਮਿਆਂ ਤੋਂ ਭਗਤਾਂ ਤੱਕ',
      goal:'ਕਰਮ ਖੰਡ ਵਿੱਚ ਬਲ ਤੇ ਅਨੰਦ ਦੀ ਕੜੀ ਪਛਾਣੋ।',
      misconception:'ਸੂਰਮਿਆਂ ਤੇ ਭਗਤਾਂ ਦੀਆਂ ਗੱਲਾਂ ਦਾ ਕੋਈ ਨਾਤਾ ਨਹੀਂ।',
      scene:'ਪਰਿਵਾਰ ਵਿੱਚ ਦੋ ਜੀਅ ਇੱਕ-ਇੱਕ ਪੰਕਤੀ ਚੁਣਦੇ ਹਨ। ਇੱਕ ਨੇ ਮਹਾਂਬਲੀ ਸੂਰਮਿਆਂ ਕੋਲ ਠਹਿਰਨਾ ਹੈ। ਦੂਜੇ ਨੇ ਭਗਤਾਂ ਦੇ ਅਨੰਦ ਕੋਲ। ਇਕੱਠੇ ਪੜ੍ਹਨ ਉੱਤੇ ਕੀ ਸੁਣਨਗੇ?',
      explanation:'ਸੂਰਮਿਆਂ ਵਿੱਚ ਪ੍ਰਭੂ ਭਰਪੂਰ ਹੈ। ਫੇਰ ਉਸ ਮਨ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ ਜਿੱਥੇ ਪ੍ਰਭੂ ਵੱਸਦਾ ਹੈ। ਅਖ਼ੀਰ ਉੱਤੇ ਭਗਤ ਸੱਚੇ ਪ੍ਰਭੂ ਨੂੰ ਮਨ ਵਿੱਚ ਰੱਖ ਕੇ ਅਨੰਦ ਕਰਦੇ ਹਨ। ਬਖ਼ਸ਼ਿਸ਼ ਦੇ ਇਸ ਖੇਤਰ ਵਿੱਚ ਬਲ ਤੇ ਅਨੰਦ ਦੀ ਜੜ੍ਹ ਇੱਕ ਦਿਸਦੀ ਹੈ।',
      exercises:[
        ask('words','ਅਖ਼ੀਰ ਉੱਤੇ ਮਨ ਵਿੱਚ ਸੱਚੇ ਪ੍ਰਭੂ ਦੀ ਗੱਲ ਕਿੱਥੇ ਹੈ?','true',
          option('heroes','ਤਿਥੈ ਜੋਧ ਮਹਾਬਲ ਸੂਰ','ਇਹ ਸ਼ੁਰੂ ਦੇ ਸੂਰਮੇ ਹਨ।'),
          option('true','ਸਚਾ ਮਨਿ ਸੋਇ','ਅਨੰਦ ਵਾਲੇ ਬੋਲਾਂ ਤੋਂ ਇੱਥੇ ਤੱਕ ਆਓ।')),
        ask('reading','ਦੋਹਾਂ ਚੋਣਾਂ ਨੂੰ ਕੀ ਜੋੜਦਾ ਹੈ?','link',
          option('link','ਅੰਦਰ ਪ੍ਰਭੂ ਦੀ ਹਾਜ਼ਰੀ।','ਤਿਨ ਮਹਿ ਨੂੰ ਮਨਿ ਨਾਲ ਪੜ੍ਹੋ।'),
          option('same','ਬਲ ਦਾ ਇੱਕੋ ਸ਼ਬਦ ਦੋਹਾਂ ਵਿੱਚ ਆਇਆ।','ਜੋਰੁ ਤੋਂ ਸ਼ੁਰੂਆਤ ਹੈ। ਅਨੰਦ ਦਾ ਵੱਖਰਾ ਸ਼ਬਦ ਵੇਖੋ।'))
      ],
      recall:ask('recall','ਛੱਤੀਵੀਂ ਪਉੜੀ ਦੀ ਖ਼ੁਸ਼ੀ ਵਾਲਾ ਕਿਹੜਾ ਸ਼ਬਦ ਮੁੜਿਆ?','joy',
        option('power','ਜੋਰੁ','ਇਸ ਨਾਲ ਬਖ਼ਸ਼ਿਸ਼ ਦਾ ਖੇਤਰ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।'),
        option('joy','ਅਨੰਦੁ','ਹੁਣ ਭਗਤਾਂ ਨਾਲ ਆਇਆ ਹੈ।')),
      reflection:'ਕਿਹੜੀਆਂ ਦੋ ਪੰਕਤੀਆਂ ਇਕੱਠੀਆਂ ਸੁਣਨਾ ਚਾਹੋਗੇ?'
    }
  ]
};
