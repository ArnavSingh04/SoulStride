import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const inward:Objective = {
  id:'japji.21', order:21, passageId:'japji.21',
  lineIds:['jp.182','jp.183','jp.184','jp.185','jp.186','jp.187','jp.188','jp.189','jp.190',
    'jp.191','jp.192','jp.193','jp.194','jp.195','jp.196','jp.197','jp.198','jp.199'],
  author:'Guru Nanak Dev Ji', ang:4, prerequisites:['japji.20'],
  quote:`ਤੀਰਥੁ ਤਪੁ ਦਇਆ ਦਤੁ ਦਾਨੁ ॥
ਜੇ ਕੋ ਪਾਵੈ ਤਿਲ ਕਾ ਮਾਨੁ ॥
ਸੁਣਿਆ ਮੰਨਿਆ ਮਨਿ ਕੀਤਾ ਭਾਉ ॥
ਅੰਤਰਗਤਿ ਤੀਰਥਿ ਮਲਿ ਨਾਉ ॥
ਸਭਿ ਗੁਣ ਤੇਰੇ ਮੈ ਨਾਹੀ ਕੋਇ ॥
ਵਿਣੁ ਗੁਣ ਕੀਤੇ ਭਗਤਿ ਨ ਹੋਇ ॥
ਸੁਅਸਤਿ ਆਥਿ ਬਾਣੀ ਬਰਮਾਉ ॥
ਸਤਿ ਸੁਹਾਣੁ ਸਦਾ ਮਨਿ ਚਾਉ ॥
ਕਵਣੁ ਸੁ ਵੇਲਾ ਵਖਤੁ ਕਵਣੁ ਕਵਣ ਥਿਤਿ ਕਵਣੁ ਵਾਰੁ ॥
ਕਵਣਿ ਸਿ ਰੁਤੀ ਮਾਹੁ ਕਵਣੁ ਜਿਤੁ ਹੋਆ ਆਕਾਰੁ ॥
ਵੇਲ ਨ ਪਾਈਆ ਪੰਡਤੀ ਜਿ ਹੋਵੈ ਲੇਖੁ ਪੁਰਾਣੁ ॥
ਵਖਤੁ ਨ ਪਾਇਓ ਕਾਦੀਆ ਜਿ ਲਿਖਨਿ ਲੇਖੁ ਕੁਰਾਣੁ ॥
ਥਿਤਿ ਵਾਰੁ ਨਾ ਜੋਗੀ ਜਾਣੈ ਰੁਤਿ ਮਾਹੁ ਨਾ ਕੋਈ ॥
ਜਾ ਕਰਤਾ ਸਿਰਠੀ ਕਉ ਸਾਜੇ ਆਪੇ ਜਾਣੈ ਸੋਈ ॥
ਕਿਵ ਕਰਿ ਆਖਾ ਕਿਵ ਸਾਲਾਹੀ ਕਿਉ ਵਰਨੀ ਕਿਵ ਜਾਣਾ ॥
ਨਾਨਕ ਆਖਣਿ ਸਭੁ ਕੋ ਆਖੈ ਇਕ ਦੂ ਇਕੁ ਸਿਆਣਾ ॥
ਵਡਾ ਸਾਹਿਬੁ ਵਡੀ ਨਾਈ ਕੀਤਾ ਜਾ ਕਾ ਹੋਵੈ ॥
ਨਾਨਕ ਜੇ ਕੋ ਆਪੌ ਜਾਣੈ ਅਗੈ ਗਇਆ ਨ ਸੋਹੈ ॥੨੧॥`,
  variants:[
    {
      stage:'child', locale:'en',
      title:'Does this bath need a towel?',
      goal:'Find the three clues to a bath within.',
      misconception:'Every bath in this pauri needs a pool.',
      scene:'You pack a towel for a family trip. Your sister reads about a bathing place inside us. You both look at the towel.',
      explanation:'Remember how love of the Name washes the mind? Guru Nanak Dev Ji pictures a special bathing place within. Listen, take the Name to heart and hold love there. Start with lines three and four.',
      exercises:[
        ask('words','Which words put listening and trusting side by side?','both',
          option('both','ਸੁਣਿਆ ਮੰਨਿਆ','You found listening and trusting. Look along the same line for love, ਭਾਉ.'),
          option('when','ਰੁਤਿ ਮਾਹੁ','These are a season and a month. Later we hear a question about when the world began.')),
        ask('reading','What could go on a packing list for the bath within?','love',
          option('towel','The softest towel we own.','Keep that for drying your skin. Where is this bathing place?'),
          option('love','Love in the heart.','ਮਨਿ ਕੀਤਾ ਭਾਉ gives the last clue before the bath within.'))
      ],
      recall:ask('recall','A friend listens to paath at home. How far away is the bathing place in the picture?','inside',
        option('inside','It is within.','ਅੰਤਰਗਤਿ points inside. Your friend can listen with love at home.'),
        option('far','It is at the end of a long trip.','A family can travel together. Look for the place in the fourth line.')),
      reflection:'What helps you listen with love?'
    },
    {
      stage:'child', locale:'hi',
      title:'इस नहाने के लिए तौलिया चाहिए?',
      goal:'मन के भीतर नहाने के तीन सुराग़ ढूँढ़ो।',
      misconception:'पौड़ी में हर बार नहाने के लिए तालाब चाहिए।',
      scene:'परिवार के साथ घूमने के लिए तुमने तौलिया रखा। बहन ने पढ़ा कि नहाने की एक जगह हमारे अंदर भी है। तुम दोनों तौलिये को देखने लगे।',
      explanation:'याद है, नाम के प्यार से मन कैसे धुलता है? गुरु नानक देव जी भीतर के तीर्थ की तस्वीर दिखाते हैं। नाम सुनो, मन से मानो और मन में प्यार रखो। पहले तीसरी और चौथी पंक्ति देखो।',
      exercises:[
        ask('words','सुनना और मानना किन शब्दों में साथ हैं?','both',
          option('when','ਰੁਤਿ ਮਾਹੁ','ये मौसम और महीना हैं। आगे सवाल आता है कि दुनिया कब बनी।'),
          option('both','ਸੁਣਿਆ ਮੰਨਿਆ','सुनना और मानना मिल गए। इसी पंक्ति में प्यार यानी ਭਾਉ ढूँढ़ो।')),
        ask('reading','मन के भीतर नहाने के लिए क्या साथ रखोगे?','love',
          option('love','मन में प्यार।','भीतर के तीर्थ से पहले आख़िरी सुराग़ है ਮਨਿ ਕੀਤਾ ਭਾਉ।'),
          option('towel','घर का सबसे मुलायम तौलिया।','उसे शरीर पोंछने के लिए रखो। यह तीर्थ कहाँ है?'))
      ],
      recall:ask('recall','दोस्त घर पर पाठ सुन रहा है। इस चित्र का तीर्थ कितनी दूर है?','inside',
        option('far','लंबे सफ़र के बाद आएगा।','परिवार साथ घूम सकता है। चौथी पंक्ति में जगह ढूँढ़ो।'),
        option('inside','वह भीतर है।','ਅੰਤਰਗਤਿ का इशारा अंदर की ओर है। दोस्त घर पर भी प्यार से सुन सकता है।')),
      reflection:'प्यार से सुनने में तुम्हें किससे मदद मिलती है?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਇਸ ਇਸ਼ਨਾਨ ਲਈ ਤੌਲੀਆ ਚਾਹੀਦਾ ਹੈ?',
      goal:'ਅੰਦਰਲੇ ਇਸ਼ਨਾਨ ਦੀਆਂ ਤਿੰਨ ਨਿਸ਼ਾਨੀਆਂ ਲੱਭ।',
      misconception:'ਪਉੜੀ ਵਿਚ ਹਰ ਇਸ਼ਨਾਨ ਲਈ ਸਰੋਵਰ ਚਾਹੀਦਾ ਹੈ।',
      scene:'ਘਰਦਿਆਂ ਨਾਲ ਘੁੰਮਣ ਜਾਣ ਲਈ ਤੂੰ ਤੌਲੀਆ ਰੱਖਿਆ। ਭੈਣ ਨੇ ਪੜ੍ਹਿਆ ਕਿ ਇਕ ਤੀਰਥ ਸਾਡੇ ਅੰਦਰ ਵੀ ਹੈ। ਤੁਸੀਂ ਦੋਵੇਂ ਤੌਲੀਏ ਵੱਲ ਵੇਖਣ ਲੱਗ ਪਏ।',
      explanation:'ਚੇਤੇ ਹੈ ਨਾਮ ਦੇ ਪਿਆਰ ਨਾਲ ਮਨ ਕਿਵੇਂ ਧੁਪਦਾ ਹੈ? ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਅੰਦਰਲੇ ਤੀਰਥ ਦਾ ਚਿੱਤਰ ਵਿਖਾਉਂਦੇ ਹਨ। ਨਾਮ ਸੁਣ, ਮਨੋਂ ਮੰਨ ਤੇ ਮਨ ਵਿਚ ਪਿਆਰ ਰੱਖ। ਪਹਿਲਾਂ ਤੀਜੀ ਤੇ ਚੌਥੀ ਤੁਕ ਵੇਖ।',
      exercises:[
        ask('words','ਸੁਣਨਾ ਤੇ ਮੰਨਣਾ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿਚ ਇਕੱਠੇ ਹਨ?','both',
          option('both','ਸੁਣਿਆ ਮੰਨਿਆ','ਸੁਣਨਾ ਤੇ ਮੰਨਣਾ ਲੱਭ ਗਏ। ਇਸੇ ਤੁਕ ਵਿਚ ਪਿਆਰ ਭਾਵ ਭਾਉ ਲੱਭ।'),
          option('when','ਰੁਤਿ ਮਾਹੁ','ਇਹ ਰੁੱਤ ਤੇ ਮਹੀਨਾ ਹਨ। ਅੱਗੇ ਸਵਾਲ ਆਉਂਦਾ ਹੈ ਕਿ ਜਗਤ ਕਦੋਂ ਬਣਿਆ।')),
        ask('reading','ਅੰਦਰਲੇ ਇਸ਼ਨਾਨ ਲਈ ਕੀ ਨਾਲ ਰੱਖੇਂਗਾ?','love',
          option('towel','ਘਰ ਦਾ ਸਭ ਤੋਂ ਨਰਮ ਤੌਲੀਆ।','ਉਹ ਪਿੰਡਾ ਪੂੰਝਣ ਲਈ ਰੱਖ। ਇਹ ਤੀਰਥ ਕਿੱਥੇ ਹੈ?'),
          option('love','ਮਨ ਵਿਚ ਪਿਆਰ।','ਅੰਦਰਲੇ ਤੀਰਥ ਤੋਂ ਪਹਿਲਾਂ ਆਖ਼ਰੀ ਨਿਸ਼ਾਨੀ ਹੈ ਮਨਿ ਕੀਤਾ ਭਾਉ।'))
      ],
      recall:ask('recall','ਦੋਸਤ ਘਰ ਪਾਠ ਸੁਣ ਰਿਹਾ ਹੈ। ਇਸ ਚਿੱਤਰ ਦਾ ਤੀਰਥ ਕਿੰਨੀ ਦੂਰ ਹੈ?','inside',
        option('inside','ਉਹ ਅੰਦਰ ਹੈ।','ਅੰਤਰਗਤਿ ਦਾ ਇਸ਼ਾਰਾ ਅੰਦਰ ਵੱਲ ਹੈ। ਦੋਸਤ ਘਰ ਵੀ ਪਿਆਰ ਨਾਲ ਸੁਣ ਸਕਦਾ ਹੈ।'),
        option('far','ਲੰਮੇ ਸਫ਼ਰ ਮਗਰੋਂ ਆਵੇਗਾ।','ਘਰਦੇ ਰਲ ਕੇ ਘੁੰਮ ਸਕਦੇ ਹਨ। ਚੌਥੀ ਤੁਕ ਵਿਚ ਥਾਂ ਲੱਭ।')),
      reflection:'ਪਿਆਰ ਨਾਲ ਸੁਣਨ ਵਿਚ ਤੇਰੀ ਮਦਦ ਕਿਹੜੀ ਚੀਜ਼ ਕਰਦੀ ਹੈ?'
    },
    {
      stage:'teen', locale:'en',
      title:'When your name misses the list',
      goal:'Hear what is small in the opening and where goodness comes from.',
      misconception:'If recognition is tiny, helping must be worth very little.',
      scene:'You spent Saturday sorting donated coats by size. On Monday the school thanks the drivers and leaves out the sorting crew. You still want your team mentioned.',
      explanation:'Pilgrimage, discipline, kindness and giving open this pauri. The honour one might get is tiny as a sesame seed. After listening, trusting and loving comes a turn to the One as the source of every good quality and the ground of devotion.',
      exercises:[
        ask('words','What is compared with a tiny seed?','honour',
          option('gifts','ਦਤੁ ਦਾਨੁ','Giving is in the list. Look at what someone might receive.'),
          option('honour','ਤਿਲ ਕਾ ਮਾਨੁ','ਮਾਨੁ is honour. The seed tells us about its size.')),
        ask('application','What could you say to a teammate?','coats',
          option('coats','“Let’s ask for a correction. The coats still reached people in the right sizes.”','Recognition matters to you. It doesn’t measure all that the work did.'),
          option('less','“Without the announcement, our work counted less than driving.”','The announcement left something out. The need for sorted coats was real.'),
          option('quiet','“If we ask, that proves we never cared about helping.”','Wanting fair credit can sit alongside care.'))
      ],
      recall:ask('recall','Someone praises your patience with a beginner. Where does ਸਭਿ ਗੁਣ ਤੇਰੇ turn your attention?','source',
        option('self','To how much better you are at teaching.','The next words set aside a claim to personal credit.'),
        option('source','To the One as the source of qualities.','ਤੇਰੇ turns the speaker toward the One. The next line connects qualities with devotion.')),
      reflection:'Which quality did you see someone bring to a shared task?'
    },
    {
      stage:'teen', locale:'hi',
      title:'सूची में नाम छूट गया',
      goal:'समझो कि शुरू में किसे छोटा कहा है और गुण कहाँ से आते हैं।',
      misconception:'सम्मान थोड़ा मिले तो मदद की क़ीमत भी थोड़ी है।',
      scene:'शनिवार को तुमने दान में आए कोट नाप के हिसाब से छाँटे। सोमवार को स्कूल ने सामान पहुँचाने वालों को धन्यवाद दिया। तुम्हारी टोली का नाम छूट गया। तुम चाहते हो कि उनका ज़िक्र हो।',
      explanation:'पौड़ी की शुरुआत तीर्थ, तप, दया और दान से होती है। इनसे मान मिले भी तो तिल जितना। सुनने, मानने और प्रेम के बाद ध्यान करतार पर जाता है। सारे गुण उसी से हैं और गुणों से भक्ति जुड़ी है।',
      exercises:[
        ask('words','तिल जितना किसे कहा गया है?','honour',
          option('honour','ਤਿਲ ਕਾ ਮਾਨੁ','ਮਾਨੁ यानी सम्मान। तिल से उसका आकार बताया।'),
          option('gifts','ਦਤੁ ਦਾਨੁ','दान सूची में है। देखो कि बदले में क्या मिल सकता है।')),
        ask('application','साथी से क्या कह सकते हो?','coats',
          option('quiet','“नाम जुड़वाना चाहा तो साबित होगा कि मदद की परवाह ही नहीं थी।”','काम का श्रेय चाहने के साथ लोगों की परवाह भी हो सकती है।'),
          option('coats','“नाम जोड़ने को कहें। लोगों को सही नाप के कोट तो मिले।”','श्रेय ज़रूरी लग सकता है। उससे काम का पूरा असर नहीं मापा जाता।'),
          option('less','“घोषणा नहीं हुई तो हमारा काम सामान पहुँचाने से कम गिना जाएगा, इसलिए कम क़ीमती है।”','घोषणा में कमी थी। कोट छाँटने की ज़रूरत अपनी जगह थी।'))
      ],
      recall:ask('recall','नए साथी को सिखाते वक़्त तुम्हारे धीरज की तारीफ़ हुई। ਸਭਿ ਗੁਣ ਤੇਰੇ से ध्यान कहाँ जाता है?','source',
        option('source','करतार की ओर, जिससे गुण मिलते हैं।','ਤੇਰੇ बोलने वाले को करतार की ओर मोड़ता है। आगे गुणों का नाता भक्ति से है।'),
        option('self','इस ओर कि मैं कितना अच्छा सिखाता हूँ।','अगले शब्द ख़ुद श्रेय लेने का दावा छोड़ते हैं।')),
      reflection:'मिलकर काम करते वक़्त तुम्हें किसी का कौन सा गुण दिखा?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਸੂਚੀ ਵਿਚੋਂ ਨਾਂ ਰਹਿ ਗਿਆ',
      goal:'ਸਮਝੋ ਸ਼ੁਰੂ ਵਿਚ ਕਿਸ ਨੂੰ ਨਿੱਕਾ ਆਖਿਆ ਹੈ ਤੇ ਗੁਣ ਕਿੱਥੋਂ ਮਿਲਦੇ ਹਨ।',
      misconception:'ਮਾਣ ਥੋੜ੍ਹਾ ਮਿਲੇ ਤਾਂ ਮਦਦ ਦਾ ਮੁੱਲ ਵੀ ਥੋੜ੍ਹਾ ਹੈ।',
      scene:'ਸ਼ਨਿੱਚਰਵਾਰ ਤੂੰ ਦਾਨ ਵਿਚ ਆਏ ਕੋਟ ਮੇਚ ਮੁਤਾਬਕ ਛਾਂਟੇ। ਸੋਮਵਾਰ ਸਕੂਲ ਨੇ ਸਾਮਾਨ ਪਹੁੰਚਾਉਣ ਵਾਲਿਆਂ ਦਾ ਧੰਨਵਾਦ ਕੀਤਾ। ਤੁਹਾਡੀ ਟੋਲੀ ਦਾ ਨਾਂ ਰਹਿ ਗਿਆ। ਤੂੰ ਚਾਹੁੰਦਾ ਹੈਂ ਕਿ ਉਹਨਾਂ ਦਾ ਜ਼ਿਕਰ ਹੋਵੇ।',
      explanation:'ਪਉੜੀ ਤੀਰਥ, ਤਪ, ਦਇਆ ਤੇ ਦਾਨ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ। ਇਹਨਾਂ ਤੋਂ ਮਾਣ ਮਿਲੇ ਵੀ ਤਾਂ ਤਿਲ ਜਿੰਨਾ। ਸੁਣਨ, ਮੰਨਣ ਤੇ ਪਿਆਰ ਮਗਰੋਂ ਧਿਆਨ ਕਰਤਾਰ ਵੱਲ ਜਾਂਦਾ ਹੈ। ਸਾਰੇ ਗੁਣ ਉਸੇ ਤੋਂ ਹਨ ਤੇ ਗੁਣਾਂ ਨਾਲ ਭਗਤੀ ਜੁੜੀ ਹੈ।',
      exercises:[
        ask('words','ਤਿਲ ਜਿੰਨਾ ਕਿਸ ਨੂੰ ਆਖਿਆ ਹੈ?','honour',
          option('gifts','ਦਤੁ ਦਾਨੁ','ਦਾਨ ਸੂਚੀ ਵਿਚ ਹੈ। ਵੇਖ ਬਦਲੇ ਵਿਚ ਕੀ ਮਿਲ ਸਕਦਾ ਹੈ।'),
          option('honour','ਤਿਲ ਕਾ ਮਾਨੁ','ਮਾਨੁ ਭਾਵ ਇੱਜ਼ਤ। ਤਿਲ ਤੋਂ ਉਹਦਾ ਆਕਾਰ ਦੱਸਿਆ।')),
        ask('application','ਸਾਥੀ ਨੂੰ ਕੀ ਆਖ ਸਕਦਾ ਹੈਂ?','coats',
          option('less','“ਐਲਾਨ ਨਹੀਂ ਹੋਇਆ ਤਾਂ ਸਾਡੇ ਕੰਮ ਦਾ ਮੁੱਲ ਸਾਮਾਨ ਪਹੁੰਚਾਉਣ ਨਾਲੋਂ ਘੱਟ ਹੈ।”','ਐਲਾਨ ਵਿਚ ਘਾਟ ਸੀ। ਕੋਟ ਛਾਂਟਣ ਦੀ ਲੋੜ ਆਪਣੀ ਥਾਂ ਸੀ।'),
          option('quiet','“ਨਾਂ ਪਵਾਇਆ ਤਾਂ ਸਾਬਤ ਹੋਵੇਗਾ ਕਿ ਸਾਨੂੰ ਮਦਦ ਦੀ ਪਰਵਾਹ ਹੀ ਨਹੀਂ ਸੀ।”','ਕੰਮ ਦੀ ਕਦਰ ਵੀ ਚਾਹ ਸਕਦੇ ਹਾਂ ਤੇ ਲੋਕਾਂ ਦੀ ਪਰਵਾਹ ਵੀ ਕਰ ਸਕਦੇ ਹਾਂ।'),
          option('coats','“ਨਾਂ ਪਾਉਣ ਲਈ ਕਹੀਏ। ਲੋਕਾਂ ਨੂੰ ਮੇਚ ਦੇ ਕੋਟ ਤਾਂ ਮਿਲੇ।”','ਕਦਰ ਦੀ ਚਾਹ ਹੋ ਸਕਦੀ ਹੈ। ਉਹਦੇ ਨਾਲ ਕੰਮ ਦਾ ਪੂਰਾ ਅਸਰ ਨਹੀਂ ਮਿਣਿਆ ਜਾਂਦਾ।'))
      ],
      recall:ask('recall','ਨਵੇਂ ਸਾਥੀ ਨੂੰ ਸਿਖਾਉਂਦਿਆਂ ਤੇਰੇ ਧੀਰਜ ਦੀ ਸਿਫ਼ਤ ਹੋਈ। ਸਭਿ ਗੁਣ ਤੇਰੇ ਤੋਂ ਧਿਆਨ ਕਿੱਥੇ ਜਾਂਦਾ ਹੈ?','source',
        option('self','ਇਸ ਗੱਲ ਵੱਲ ਕਿ ਮੈਂ ਕਿੰਨਾ ਚੰਗਾ ਸਿਖਾਉਂਦਾ ਹਾਂ।','ਅਗਲੇ ਸ਼ਬਦ ਆਪ ਸਿਹਰਾ ਲੈਣ ਦਾ ਦਾਅਵਾ ਛੱਡਦੇ ਹਨ।'),
        option('source','ਕਰਤਾਰ ਵੱਲ ਜਿਸ ਤੋਂ ਗੁਣ ਮਿਲਦੇ ਹਨ।','ਤੇਰੇ ਬੋਲਣ ਵਾਲੇ ਨੂੰ ਕਰਤਾਰ ਵੱਲ ਮੋੜਦਾ ਹੈ। ਅੱਗੇ ਗੁਣਾਂ ਦਾ ਨਾਤਾ ਭਗਤੀ ਨਾਲ ਹੈ।')),
      reflection:'ਰਲ ਕੇ ਕੰਮ ਕਰਦਿਆਂ ਤੈਨੂੰ ਕਿਸੇ ਦਾ ਕਿਹੜਾ ਗੁਣ ਦਿਸਿਆ?'
    },
    {
      stage:'young', locale:'en',
      title:'A blank space on the timeline',
      goal:'Follow the questions about creation to the one who knows.',
      misconception:'The verse awards the correct date to one group of scholars.',
      scene:'At an interfaith exhibition your group has left a gap beside “When did creation begin?” Someone suggests putting the three answers from Japji Sahib there. Read the passage before printing.',
      explanation:'A greeting of praise opens into questions of time, day, season and month. Pandits and the Puranas, qazis and the Quran, then yogis appear. No date settles the question. Guru Nanak Dev Ji points to the Creator.',
      exercises:[
        ask('words','Which words answer who knows?','knows',
          option('knows','ਆਪੇ ਜਾਣੈ ਸੋਈ','Follow this line back to ਕਰਤਾ, the Creator.'),
          option('month','ਕਵਣਿ ਸਿ ਰੁਤੀ ਮਾਹੁ ਕਵਣੁ','Season and month extend the question. What comes after the yogis?')),
        ask('reading','Which caption fits this passage?','creator',
          option('dates','“Three calendars offer three dates.”','Three groups appear. Try to find a single proposed date.'),
          option('creator','“The question passes among learned people and returns to the Creator.”','The sequence shows a limit shared by different seekers.'),
          option('stop','“Asking about beginnings has no place here.”','The pauri itself asks with care and in detail.'))
      ],
      recall:ask('recall','A host wants a contest between pandits and qazis. What does the paired wording suggest?','parallel',
        option('parallel','Both face the same limit in naming the time.','ਵੇਲ and ਵਖਤੁ echo each other across the two lines.'),
        option('first','The first group wins because it comes first.','Order alone confers no greater knowledge here.')),
      reflection:'What question would you leave open for a visitor?'
    },
    {
      stage:'young', locale:'hi',
      title:'समयरेखा में खाली जगह',
      goal:'सृष्टि के समय से लेकर उसे जानने वाले तक सवाल का पीछा करें।',
      misconception:'पौड़ी विद्वानों के एक समूह की तारीख़ सही ठहराती है।',
      scene:'अलग अलग धर्मों की प्रदर्शनी में “सृष्टि कब बनी?” के पास जगह खाली है। सुझाव आया कि यहाँ जपुजी साहिब के तीन जवाब लिख दें। छपने से पहले पौड़ी पढ़ें।',
      explanation:'वंदना के बाद समय, दिन, ऋतु और महीने के सवाल हैं। पंडित और पुराण, क़ाज़ी और क़ुरान, फिर जोगी आते हैं। कोई तारीख़ तय नहीं होती। गुरु नानक देव जी सृष्टि बनाने वाले की ओर इशारा करते हैं।',
      exercises:[
        ask('words','कौन जानता है, इसका जवाब किन शब्दों में है?','knows',
          option('month','ਕਵਣਿ ਸਿ ਰੁਤੀ ਮਾਹੁ ਕਵਣੁ','ऋतु और महीने से सवाल आगे बढ़ा। जोगियों के बाद क्या आता है?'),
          option('knows','ਆਪੇ ਜਾਣੈ ਸੋਈ','इसी पंक्ति में पीछे ਕਰਤਾ यानी रचने वाले को देखें।')),
        ask('reading','कौन सा परिचय पौड़ी से मेल खाता है?','creator',
          option('creator','“विद्वानों से होता हुआ सवाल रचने वाले तक लौटता है।”','अलग अलग खोजियों की एक साझा सीमा दिखती है।'),
          option('stop','“आरंभ के बारे में पूछने की यहाँ जगह नहीं।”','पौड़ी ख़ुद कितने विस्तार से पूछती है।'),
          option('dates','“तीन पंचांग, तीन तारीख़ें।”','तीन समूह दिखते हैं। कोई एक बताई हुई तारीख़ ढूँढ़कर देखें।'))
      ],
      recall:ask('recall','संचालक पंडितों और क़ाज़ियों का मुक़ाबला दिखाना चाहते हैं। मिलती जुलती पंक्तियाँ क्या सुझाती हैं?','parallel',
        option('first','पहले आने से पहला समूह जीता।','क्रम से अधिक ज्ञान साबित नहीं होता।'),
        option('parallel','समय बताने की सीमा दोनों के सामने है।','दोनों पंक्तियों में ਵੇਲ और ਵਖਤੁ की गूँज है।')),
      reflection:'दर्शकों के लिए आप कौन सा सवाल खुला छोड़ेंगे?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਸਮੇਂ ਦੀ ਲਕੀਰ ਵਿਚ ਖਾਲੀ ਥਾਂ',
      goal:'ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਸਮੇਂ ਤੋਂ ਉਹਨੂੰ ਜਾਣਨ ਵਾਲੇ ਤੱਕ ਸਵਾਲ ਦੀ ਲੜੀ ਵੇਖੋ।',
      misconception:'ਪਉੜੀ ਵਿਦਵਾਨਾਂ ਦੀ ਇਕ ਧਿਰ ਦੀ ਤਾਰੀਖ਼ ਠੀਕ ਮੰਨਦੀ ਹੈ।',
      scene:'ਵੱਖੋ ਵੱਖ ਧਰਮਾਂ ਦੀ ਨੁਮਾਇਸ਼ ਵਿਚ “ਸ੍ਰਿਸ਼ਟੀ ਕਦੋਂ ਬਣੀ?” ਕੋਲ ਥਾਂ ਖਾਲੀ ਹੈ। ਸੁਝਾਅ ਆਇਆ ਕਿ ਇੱਥੇ ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਤਿੰਨ ਜਵਾਬ ਲਿਖ ਦੇਈਏ। ਛਪਣ ਤੋਂ ਪਹਿਲਾਂ ਪਉੜੀ ਪੜ੍ਹੋ।',
      explanation:'ਨਮਸਕਾਰ ਮਗਰੋਂ ਵੇਲੇ, ਦਿਨ, ਰੁੱਤ ਤੇ ਮਹੀਨੇ ਦੇ ਸਵਾਲ ਹਨ। ਪੰਡਤ ਤੇ ਪੁਰਾਣ, ਕਾਜ਼ੀ ਤੇ ਕੁਰਾਨ, ਫੇਰ ਜੋਗੀ ਆਉਂਦੇ ਹਨ। ਕੋਈ ਤਾਰੀਖ਼ ਮਿਥੀ ਨਹੀਂ ਜਾਂਦੀ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਕਰਤਾ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੇ ਹਨ।',
      exercises:[
        ask('words','ਕੌਣ ਜਾਣਦਾ ਹੈ, ਇਹਦਾ ਜਵਾਬ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿਚ ਹੈ?','knows',
          option('knows','ਆਪੇ ਜਾਣੈ ਸੋਈ','ਇਸੇ ਤੁਕ ਵਿਚ ਪਿੱਛੇ ਕਰਤਾ ਭਾਵ ਸਿਰਜਣ ਵਾਲੇ ਨੂੰ ਵੇਖੋ।'),
          option('month','ਕਵਣਿ ਸਿ ਰੁਤੀ ਮਾਹੁ ਕਵਣੁ','ਰੁੱਤ ਤੇ ਮਹੀਨੇ ਨਾਲ ਸਵਾਲ ਅੱਗੇ ਵਧਿਆ। ਜੋਗੀਆਂ ਮਗਰੋਂ ਕੀ ਆਉਂਦਾ ਹੈ?')),
        ask('reading','ਕਿਹੜੀ ਜਾਣ-ਪਛਾਣ ਪਉੜੀ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਹੈ?','creator',
          option('dates','“ਤਿੰਨ ਜੰਤਰੀਆਂ, ਤਿੰਨ ਤਾਰੀਖ਼ਾਂ।”','ਤਿੰਨ ਧਿਰਾਂ ਦਿਸਦੀਆਂ ਹਨ। ਕੋਈ ਇਕ ਦੱਸੀ ਤਾਰੀਖ਼ ਲੱਭ ਕੇ ਵੇਖੋ।'),
          option('stop','“ਮੁੱਢ ਬਾਰੇ ਪੁੱਛਣ ਦੀ ਇੱਥੇ ਥਾਂ ਨਹੀਂ।”','ਪਉੜੀ ਆਪ ਕਿੰਨੇ ਵਿਸਥਾਰ ਨਾਲ ਪੁੱਛਦੀ ਹੈ।'),
          option('creator','“ਵਿਦਵਾਨਾਂ ਕੋਲੋਂ ਹੁੰਦਾ ਹੋਇਆ ਸਵਾਲ ਕਰਤਾਰ ਵੱਲ ਮੁੜਦਾ ਹੈ।”','ਵੱਖੋ ਵੱਖ ਖੋਜੀਆਂ ਦੀ ਇਕ ਸਾਂਝੀ ਹੱਦ ਦਿਸਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਪ੍ਰਬੰਧਕ ਪੰਡਤਾਂ ਤੇ ਕਾਜ਼ੀਆਂ ਦਾ ਮੁਕਾਬਲਾ ਵਿਖਾਉਣਾ ਚਾਹੁੰਦੇ ਹਨ। ਮਿਲਦੀਆਂ ਤੁਕਾਂ ਕੀ ਸੁਝਾਉਂਦੀਆਂ ਹਨ?','parallel',
        option('parallel','ਵੇਲਾ ਦੱਸਣ ਦੀ ਹੱਦ ਦੋਹਾਂ ਅੱਗੇ ਹੈ।','ਦੋਹਾਂ ਤੁਕਾਂ ਵਿਚ ਵੇਲ ਤੇ ਵਖਤੁ ਦੀ ਗੂੰਜ ਹੈ।'),
        option('first','ਪਹਿਲਾਂ ਆਉਣ ਕਰਕੇ ਪਹਿਲੀ ਧਿਰ ਜਿੱਤੀ।','ਤਰਤੀਬ ਤੋਂ ਵੱਧ ਗਿਆਨ ਸਾਬਤ ਨਹੀਂ ਹੁੰਦਾ।')),
      reflection:'ਵੇਖਣ ਵਾਲਿਆਂ ਲਈ ਤੁਸੀਂ ਕਿਹੜਾ ਸਵਾਲ ਖੁੱਲ੍ਹਾ ਛੱਡੋਗੇ?'
    },
    {
      stage:'adult', locale:'en',
      title:'When the room looks to you',
      goal:'Trace the turn from asking when to asking how to praise.',
      misconception:'Leading a discussion means having the last word about the Creator.',
      scene:'Two speakers at your reading circle keep correcting each other. “You have led this group for years,” one says. “Tell us who understands the Creator best.”',
      explanation:'After asking when creation began, the speaker asks how to speak, praise, describe and know. Across the turn of the Ang, everyone seems wiser than the next. The pauri closes in praise of the One and a warning about claiming knowledge on our own.',
      exercises:[
        ask('words','Where does the speaker ask how to praise?','how',
          option('when','ਕਵਣੁ ਸੁ ਵੇਲਾ','This asks about the time. Follow the question past the creation lines.'),
          option('how','ਕਿਵ ਸਾਲਾਹੀ','Listen for ਕਿਵ on either side. The speaker is questioning their own ability.')),
        ask('application','Which invitation follows the closing lines?','praise',
          option('years','“Let’s give the last word to whoever has read longest.”','Experience can help. Years cannot settle who knows the One best.'),
          option('praise','“Read ਵਡਾ ਸਾਹਿਬੁ together. Whose greatness are we here to describe?”','The question shifts attention from comparing speakers to praising the One.'),
          option('end','“Let’s stop praising until we know enough.”','Praise already rings through the words about truth, beauty and joy.'))
      ],
      recall:ask('recall','An introduction says, “Our speaker has mastered every mystery.” Which words most directly caution against that claim?','claim',
        option('claim','ਜੇ ਕੋ ਆਪੌ ਜਾਣੈ','The ending questions our claim to know by ourselves.'),
        option('joy','ਸਤਿ ਸੁਹਾਣੁ ਸਦਾ ਮਨਿ ਚਾਉ','These are words of praise. Look for the caution in the closing line.')),
      reflection:'Which question might you bring to a group you usually lead?'
    },
    {
      stage:'adult', locale:'hi',
      title:'जब सब आपकी ओर देखें',
      goal:'कब से कैसे तक का मोड़ पहचानें, सृष्टि से स्तुति तक।',
      misconception:'चर्चा चलाने वाले को करतार के बारे में अंतिम फ़ैसला देना होता है।',
      scene:'पाठ की बैठक में दो लोग बार बार एक दूसरे को टोक रहे हैं। एक बोले, “आप बरसों से बैठक चलाते हैं। बताइए करतार को सबसे अच्छा कौन समझता है?”',
      explanation:'“सृष्टि कब बनी?” इस सवाल से बात आगे बढ़ती है। मैं कैसे कहूँ, सराहूँ, वर्णन करूँ और जानूँ? अंग बदलते ही सब एक से बढ़कर एक सयाने दिखते हैं। अंत में करतार की स्तुति और अपने बल पर सब जानने के दावे से सावधान रहने की बात है।',
      exercises:[
        ask('words','कहाँ सवाल है कि मैं स्तुति कैसे करूँ?','how',
          option('how','ਕਿਵ ਸਾਲਾਹੀ','आसपास ਕਿਵ सुनें। बोलने वाले का सवाल अब अपनी सामर्थ्य पर है।'),
          option('when','ਕਵਣੁ ਸੁ ਵੇਲਾ','यह समय का सवाल है। सृष्टि की पंक्तियों से आगे देखें।')),
        ask('application','अंत की पंक्तियों के साथ कौन सा सुझाव मेल खाता है?','praise',
          option('end','“जब पूरा ज्ञान होगा तभी स्तुति करेंगे।”','सत्य, सुंदरता और आनंद की बात में पहले ही स्तुति सुनाई देती है।'),
          option('years','“सबसे ज़्यादा बरस पढ़ने वाले की बात आख़िरी मानें।”','अनुभव सहायक है। बरसों से कैसे तय करें कि करतार को सबसे अच्छा कौन जानता है?'),
          option('praise','“साथ में ਵਡਾ ਸਾਹਿਬੁ पढ़ें। हम किसकी बड़ाई करने आए हैं?”','ध्यान वक्ताओं की तुलना से हटकर करतार की स्तुति पर आया।'))
      ],
      recall:ask('recall','परिचय में लिखा है, “हमारे वक्ता हर रहस्य जान चुके हैं।” कौन से शब्द सीधे इस दावे से सावधान करते हैं?','claim',
        option('joy','ਸਤਿ ਸੁਹਾਣੁ ਸਦਾ ਮਨਿ ਚਾਉ','यह स्तुति है। चेतावनी के लिए आख़िरी पंक्ति देखें।'),
        option('claim','ਜੇ ਕੋ ਆਪੌ ਜਾਣੈ','अंत अपने बल पर जानने के दावे पर सवाल उठाता है।')),
      reflection:'जिस बैठक को आप चलाते हैं उसमें कौन सा सवाल लेकर जाएँगे?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਜਦੋਂ ਸਾਰੇ ਤੁਹਾਡੇ ਵੱਲ ਵੇਖਣ',
      goal:'ਕਦੋਂ ਤੋਂ ਕਿਵੇਂ ਵੱਲ ਮੋੜ ਪਛਾਣੋ, ਸ੍ਰਿਸ਼ਟੀ ਤੋਂ ਸਿਫ਼ਤ ਤੱਕ।',
      misconception:'ਵਿਚਾਰ ਕਰਵਾਉਣ ਵਾਲੇ ਨੇ ਕਰਤਾਰ ਬਾਰੇ ਅੰਤਲਾ ਫ਼ੈਸਲਾ ਦੇਣਾ ਹੁੰਦਾ ਹੈ।',
      scene:'ਪਾਠ ਦੀ ਬੈਠਕ ਵਿਚ ਦੋ ਜਣੇ ਵਾਰ ਵਾਰ ਇਕ ਦੂਜੇ ਨੂੰ ਟੋਕ ਰਹੇ ਹਨ। ਇਕ ਬੋਲੇ, “ਤੁਸੀਂ ਸਾਲਾਂ ਤੋਂ ਵਿਚਾਰ ਕਰਵਾਉਂਦੇ ਹੋ। ਦੱਸੋ ਕਰਤਾਰ ਨੂੰ ਸਭ ਤੋਂ ਚੰਗੀ ਤਰ੍ਹਾਂ ਕੌਣ ਜਾਣਦਾ ਹੈ?”',
      explanation:'“ਸ੍ਰਿਸ਼ਟੀ ਕਦੋਂ ਬਣੀ?” ਇਸ ਸਵਾਲ ਤੋਂ ਗੱਲ ਅੱਗੇ ਤੁਰਦੀ ਹੈ। ਮੈਂ ਕਿਵੇਂ ਆਖਾਂ, ਸਾਲਾਹਾਂ, ਵਰਨਣ ਕਰਾਂ ਤੇ ਜਾਣਾਂ? ਅੰਗ ਬਦਲਦਿਆਂ ਹੀ ਸਾਰੇ ਇਕ ਦੂਜੇ ਤੋਂ ਸਿਆਣੇ ਦਿਸਦੇ ਹਨ। ਅਖ਼ੀਰ ਵਿਚ ਕਰਤਾਰ ਦੀ ਸਿਫ਼ਤ ਤੇ ਆਪਣੇ ਬਲ ਉੱਤੇ ਸਭ ਜਾਣਨ ਦੇ ਦਾਅਵੇ ਤੋਂ ਖ਼ਬਰਦਾਰ ਹੋਣ ਦੀ ਗੱਲ ਹੈ।',
      exercises:[
        ask('words','ਕਿੱਥੇ ਸਵਾਲ ਹੈ ਕਿ ਮੈਂ ਸਿਫ਼ਤ ਕਿਵੇਂ ਕਰਾਂ?','how',
          option('when','ਕਵਣੁ ਸੁ ਵੇਲਾ','ਇਹ ਵੇਲੇ ਦਾ ਸਵਾਲ ਹੈ। ਸ੍ਰਿਸ਼ਟੀ ਵਾਲੀਆਂ ਤੁਕਾਂ ਤੋਂ ਅੱਗੇ ਵੇਖੋ।'),
          option('how','ਕਿਵ ਸਾਲਾਹੀ','ਆਲੇ ਦੁਆਲੇ ਕਿਵ ਸੁਣੋ। ਬੋਲਣ ਵਾਲੇ ਦਾ ਸਵਾਲ ਹੁਣ ਆਪਣੀ ਸਮਰੱਥਾ ਬਾਰੇ ਹੈ।')),
        ask('application','ਅੰਤਲੀਆਂ ਤੁਕਾਂ ਨਾਲ ਕਿਹੜੀ ਸਲਾਹ ਮੇਲ ਖਾਂਦੀ ਹੈ?','praise',
          option('praise','“ਰਲ ਕੇ ਵਡਾ ਸਾਹਿਬੁ ਪੜ੍ਹੀਏ। ਅਸੀਂ ਕਿਹਦੀ ਵਡਿਆਈ ਕਰਨ ਆਏ ਹਾਂ?”','ਧਿਆਨ ਬੁਲਾਰਿਆਂ ਦੇ ਮੁਕਾਬਲੇ ਤੋਂ ਹਟ ਕੇ ਕਰਤਾਰ ਦੀ ਸਿਫ਼ਤ ਵੱਲ ਗਿਆ।'),
          option('years','“ਸਭ ਤੋਂ ਵੱਧ ਸਾਲ ਪੜ੍ਹਨ ਵਾਲੇ ਦੀ ਗੱਲ ਅਖ਼ੀਰਲੀ ਮੰਨੀਏ।”','ਤਜਰਬਾ ਕੰਮ ਆਉਂਦਾ ਹੈ। ਸਾਲਾਂ ਤੋਂ ਕਿਵੇਂ ਮਿਥੀਏ ਕਿ ਕਰਤਾਰ ਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਕੌਣ ਜਾਣਦਾ ਹੈ?'),
          option('end','“ਜਦੋਂ ਪੂਰਾ ਗਿਆਨ ਹੋਵੇਗਾ ਉਦੋਂ ਹੀ ਸਿਫ਼ਤ ਕਰਾਂਗੇ।”','ਸੱਚ, ਸੁਹੱਪਣ ਤੇ ਚਾਅ ਦੀ ਗੱਲ ਵਿਚ ਪਹਿਲਾਂ ਹੀ ਸਿਫ਼ਤ ਸੁਣਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਜਾਣ-ਪਛਾਣ ਵਿਚ ਲਿਖਿਆ ਹੈ, “ਸਾਡੇ ਬੁਲਾਰੇ ਹਰ ਭੇਤ ਜਾਣ ਚੁੱਕੇ ਹਨ।” ਕਿਹੜੇ ਸ਼ਬਦ ਸਿੱਧੇ ਇਸ ਦਾਅਵੇ ਤੋਂ ਖ਼ਬਰਦਾਰ ਕਰਦੇ ਹਨ?','claim',
        option('claim','ਜੇ ਕੋ ਆਪੌ ਜਾਣੈ','ਅੰਤ ਵਿਚ ਆਪਣੇ ਬਲ ਉੱਤੇ ਜਾਣਨ ਦੇ ਦਾਅਵੇ ਉੱਤੇ ਸਵਾਲ ਉੱਠਦਾ ਹੈ।'),
        option('joy','ਸਤਿ ਸੁਹਾਣੁ ਸਦਾ ਮਨਿ ਚਾਉ','ਇਹ ਸਿਫ਼ਤ ਹੈ। ਚੇਤਾਵਨੀ ਲਈ ਆਖ਼ਰੀ ਤੁਕ ਵੇਖੋ।')),
      reflection:'ਜਿਸ ਬੈਠਕ ਵਿਚ ਤੁਸੀਂ ਵਿਚਾਰ ਕਰਵਾਉਂਦੇ ਹੋ ਉੱਥੇ ਕਿਹੜਾ ਸਵਾਲ ਲੈ ਕੇ ਜਾਓਗੇ?'
    }
  ]
};
