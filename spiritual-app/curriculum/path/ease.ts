import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const ease:Objective = {
  id:'japji.10', order:10, passageId:'japji.10',
  lineIds:['jp.073','jp.074','jp.075','jp.076','jp.077','jp.078'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.9'],
  quote:`ਸੁਣਿਐ ਸਤੁ ਸੰਤੋਖੁ ਗਿਆਨੁ ॥
ਸੁਣਿਐ ਅਠਸਠਿ ਕਾ ਇਸਨਾਨੁ ॥
ਸੁਣਿਐ ਪੜਿ ਪੜਿ ਪਾਵਹਿ ਮਾਨੁ ॥
ਸੁਣਿਐ ਲਾਗੈ ਸਹਜਿ ਧਿਆਨੁ ॥
ਨਾਨਕ ਭਗਤਾ ਸਦਾ ਵਿਗਾਸੁ ॥
ਸੁਣਿਐ ਦੂਖ ਪਾਪ ਕਾ ਨਾਸੁ ॥੧੦॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'One more sticker?',
      goal:'Recognise contentment in a small choice.',
      misconception:'Being content means I cannot like anything new.',
      scene:'Your page is full of star stickers. Then you spot a shiny moon. Can you like it and still enjoy your stars?',
      explanation:'Guru Nanak Dev Ji connects listening to the Name with ਸੰਤੋਖੁ, contentment. It can feel like noticing you have enough.',
      exercises:[
        ask('words','Which word could remind you of enough?','enough',
          option('know','ਗਿਆਨੁ','This means knowledge. Try the word before it.'),
          option('enough','ਸੰਤੋਖੁ','This is contentment.')),
        ask('application','What could contentment sound like?','stars',
          option('stars','“That moon is lovely. Look at my night sky!”','You like both and enjoy what you have.'),
          option('moon','“I must pretend the moon is ugly.”','You can still like it.'))
      ],
      recall:ask('recall','What opens the line about contentment?','listen',
        option('read','Reading again','Look for that in the third line.'),
        option('listen','Listening','ਸੁਣਿਐ comes first.')),
      reflection:'What do you already have that you love using?'
    },
    {
      stage:'child',locale:'hi',
      title:'एक और स्टिकर?',
      goal:'छोटी सी पसंद में संतोष पहचानो।',
      misconception:'संतोष हो तो कोई नई चीज़ पसंद नहीं आ सकती।',
      scene:'तुम्हारा पन्ना तारों के स्टिकर से भर गया। अब एक चमकीला चाँद दिखा। क्या चाँद पसंद आए फिर भी अपने तारों में मज़ा आएगा?',
      explanation:'गुरु नानक देव जी नाम सुनने को ਸੰਤੋਖੁ यानी संतोष से जोड़ते हैं। जैसे मन में आए कि मेरे पास काफ़ी है।',
      exercises:[
        ask('words','किस शब्द से याद आएगा कि काफ़ी है?','enough',
          option('enough','ਸੰਤੋਖੁ','यही संतोष है।'),
          option('know','ਗਿਆਨੁ','यह ज्ञान है। इससे पहले देखो।')),
        ask('application','किस बात में संतोष झलकता है?','stars',
          option('moon','“मुझे कहना होगा कि चाँद ख़राब है।”','चाँद अब भी पसंद आ सकता है।'),
          option('stars','“चाँद कितना प्यारा है। मेरा आसमान तो देखो!”','दोनों पसंद हैं और जो पास है उसका मज़ा लिया।'))
      ],
      recall:ask('recall','संतोष वाली पंक्ति किससे शुरू होती है?','listen',
        option('listen','सुनने से','ਸੁਣਿਐ पहले आता है।'),
        option('read','बार-बार पढ़ने से','यह तीसरी पंक्ति में ढूँढ़ो।')),
      reflection:'तुम्हारे पास क्या है जिसे इस्तेमाल करने में बड़ा मज़ा आता है?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਇੱਕ ਹੋਰ ਸਟਿੱਕਰ?',
      goal:'ਨਿੱਕੀ ਜਿਹੀ ਚੋਣ ਵਿੱਚ ਸੰਤੋਖ ਪਛਾਣ।',
      misconception:'ਸੰਤੋਖ ਹੋਵੇ ਤਾਂ ਕੋਈ ਨਵੀਂ ਚੀਜ਼ ਪਸੰਦ ਨਹੀਂ ਆ ਸਕਦੀ।',
      scene:'ਤੇਰਾ ਸਫ਼ਾ ਤਾਰਿਆਂ ਦੇ ਸਟਿੱਕਰਾਂ ਨਾਲ ਭਰ ਗਿਆ। ਹੁਣ ਇੱਕ ਲਿਸ਼ਕਦਾ ਚੰਦ ਦਿਸਿਆ। ਚੰਦ ਚੰਗਾ ਲੱਗੇ ਤਾਂ ਵੀ ਆਪਣੇ ਤਾਰਿਆਂ ਦਾ ਚਾਅ ਰਹਿ ਸਕਦਾ ਹੈ?',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨਾਮ ਸੁਣਨ ਨੂੰ ਸੰਤੋਖੁ ਯਾਨੀ ਸੰਤੋਖ ਨਾਲ ਜੋੜਦੇ ਹਨ। ਜਿਵੇਂ ਮਨ ਵਿੱਚ ਆਵੇ ਕਿ ਮੇਰੇ ਕੋਲ ਬਥੇਰਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜਾ ਸ਼ਬਦ ਚੇਤੇ ਕਰਾਏਗਾ ਕਿ ਬਥੇਰਾ ਹੈ?','enough',
          option('know','ਗਿਆਨੁ','ਇਹ ਗਿਆਨ ਹੈ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਵੇਖ।'),
          option('enough','ਸੰਤੋਖੁ','ਇਹੋ ਸੰਤੋਖ ਹੈ।')),
        ask('application','ਕਿਹੜੀ ਗੱਲ ਵਿੱਚ ਸੰਤੋਖ ਦਿਸਦਾ ਹੈ?','stars',
          option('stars','“ਚੰਦ ਕਿੰਨਾ ਪਿਆਰਾ ਹੈ। ਮੇਰਾ ਅਸਮਾਨ ਤਾਂ ਵੇਖੋ!”','ਦੋਵੇਂ ਚੰਗੇ ਲੱਗੇ ਤੇ ਜੋ ਕੋਲ ਹੈ ਉਹਦਾ ਚਾਅ ਵੀ ਹੈ।'),
          option('moon','“ਮੈਨੂੰ ਕਹਿਣਾ ਪਏਗਾ ਕਿ ਚੰਦ ਮਾੜਾ ਹੈ।”','ਚੰਦ ਅਜੇ ਵੀ ਚੰਗਾ ਲੱਗ ਸਕਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਸੰਤੋਖ ਵਾਲੀ ਪੰਕਤੀ ਕਿਵੇਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ?','listen',
        option('read','ਵਾਰ-ਵਾਰ ਪੜ੍ਹਨ ਨਾਲ','ਇਹ ਤੀਜੀ ਪੰਕਤੀ ਵਿੱਚ ਲੱਭ।'),
        option('listen','ਸੁਣਨ ਨਾਲ','ਸੁਣਿਐ ਪਹਿਲਾਂ ਆਉਂਦਾ ਹੈ।')),
      reflection:'ਤੇਰੇ ਕੋਲ ਕੀ ਹੈ ਜਿਸ ਨੂੰ ਵਰਤਣ ਦਾ ਬੜਾ ਚਾਅ ਹੈ?'
    },
    {
      stage:'teen',locale:'en',
      title:'A page with no memory',
      goal:'Distinguish repeated reading from settled attention.',
      misconception:'Finishing more pages always means deeper attention.',
      scene:'You read to the bottom twice. Ask what the first sentence said and you draw a blank. Your phone keeps lighting up.',
      explanation:'The pauri places the honour of much study beside attention settling naturally through listening to Naam. Look for ਪੜਿ ਪੜਿ and then ਸਹਜਿ.',
      exercises:[
        ask('words','Which pair repeats the act of reading?','read',
          option('read','ਪੜਿ ਪੜਿ','The repetition is visible.'),
          option('focus','ਸਹਜਿ ਧਿਆਨੁ','These words point to attention settling with ease.')),
        ask('application','Which experiment tests attention?','say',
          option('time','Time how fast I finish a third pass.','That measures speed.'),
          option('say','Put the phone aside and see what I can retell after one line.','Retelling gives you a clue about what you took in.'))
      ],
      recall:ask('recall','What goes with attention in the fourth line?','ease',
        option('ease','Ease','ਸਹਜਿ gives attention this quality.'),
        option('honour','Honour','ਮਾਨੁ appears just before this line.')),
      reflection:'When have you lost track of time listening closely?'
    },
    {
      stage:'teen',locale:'hi',
      title:'पन्ना पूरा, याद क्या है?',
      goal:'बार-बार पढ़ने और ध्यान टिकने का फ़र्क़ देखो।',
      misconception:'ज़्यादा पन्ने पढ़े तो ध्यान ज़्यादा लगा।',
      scene:'दो बार पूरा पन्ना पढ़ा। पहले वाक्य में क्या था, याद ही नहीं। फ़ोन की स्क्रीन बार-बार चमक रही है।',
      explanation:'पौड़ी में खूब पढ़ने के मान के साथ नाम सुनने से सहज ही ध्यान लगने की बात है। पहले ਪੜਿ ਪੜਿ और फिर ਸਹਜਿ देखो।',
      exercises:[
        ask('words','किन शब्दों में पढ़ना दोहराया गया?','read',
          option('focus','ਸਹਜਿ ਧਿਆਨੁ','यहाँ सहज ही ध्यान टिकने का भाव है।'),
          option('read','ਪੜਿ ਪੜਿ','दोहराव दिख भी रहा है।')),
        ask('application','ध्यान का अंदाज़ा कैसे लगाओगे?','say',
          option('say','फ़ोन हटाकर एक पंक्ति पढ़ूँ और अपने शब्दों में बताऊँ।','कुछ पता चलेगा कि भीतर क्या उतरा।'),
          option('time','तीसरी बार पढ़ने में लगा समय देखूँ।','इससे रफ़्तार पता चलेगी।'))
      ],
      recall:ask('recall','चौथी पंक्ति में ध्यान के साथ क्या है?','ease',
        option('honour','मान','ਮਾਨੁ इससे ठीक पहले आया है।'),
        option('ease','सहजता','ਸਹਜਿ से ध्यान की यह ख़ूबी पता चलती है।')),
      reflection:'कब ऐसा हुआ कि सुनते हुए समय का पता ही नहीं चला?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਸਫ਼ਾ ਪੂਰਾ, ਯਾਦ ਕੀ ਹੈ?',
      goal:'ਵਾਰ-ਵਾਰ ਪੜ੍ਹਨ ਤੇ ਧਿਆਨ ਟਿਕਣ ਦਾ ਫ਼ਰਕ ਵੇਖ।',
      misconception:'ਵੱਧ ਸਫ਼ੇ ਪੜ੍ਹੇ ਤਾਂ ਵੱਧ ਧਿਆਨ ਲੱਗਾ।',
      scene:'ਦੋ ਵਾਰ ਸਾਰਾ ਸਫ਼ਾ ਪੜ੍ਹਿਆ। ਪਹਿਲੇ ਵਾਕ ਵਿੱਚ ਕੀ ਸੀ, ਚੇਤੇ ਹੀ ਨਹੀਂ। ਫ਼ੋਨ ਦੀ ਸਕਰੀਨ ਵਾਰ-ਵਾਰ ਲਿਸ਼ਕਦੀ ਹੈ।',
      explanation:'ਪਉੜੀ ਵਿੱਚ ਬਹੁਤ ਪੜ੍ਹਨ ਦੇ ਮਾਣ ਦੇ ਨਾਲ ਨਾਮ ਸੁਣਨ ਤੋਂ ਸਹਿਜੇ ਹੀ ਧਿਆਨ ਲੱਗਣ ਦੀ ਗੱਲ ਹੈ। ਪਹਿਲਾਂ ਪੜਿ ਪੜਿ ਤੇ ਫੇਰ ਸਹਜਿ ਵੇਖ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਪੜ੍ਹਨਾ ਦੁਹਰਾਇਆ ਗਿਆ?','read',
          option('read','ਪੜਿ ਪੜਿ','ਦੁਹਰਾਅ ਦਿਸ ਵੀ ਰਿਹਾ ਹੈ।'),
          option('focus','ਸਹਜਿ ਧਿਆਨੁ','ਇੱਥੇ ਸਹਿਜੇ ਹੀ ਧਿਆਨ ਟਿਕਣ ਦਾ ਭਾਵ ਹੈ।')),
        ask('application','ਧਿਆਨ ਦਾ ਅੰਦਾਜ਼ਾ ਕਿਵੇਂ ਲਾਏਂਗਾ?','say',
          option('time','ਤੀਜੀ ਵਾਰ ਪੜ੍ਹਨ ਉੱਤੇ ਲੱਗਾ ਸਮਾਂ ਵੇਖਾਂ।','ਇਸ ਤੋਂ ਰਫ਼ਤਾਰ ਪਤਾ ਲੱਗੇਗੀ।'),
          option('say','ਫ਼ੋਨ ਲਾਂਭੇ ਕਰ ਕੇ ਇੱਕ ਪੰਕਤੀ ਪੜ੍ਹਾਂ ਤੇ ਆਪਣੇ ਬੋਲਾਂ ਵਿੱਚ ਦੱਸਾਂ।','ਕੁਝ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਅੰਦਰ ਕੀ ਉਤਰਿਆ।'))
      ],
      recall:ask('recall','ਚੌਥੀ ਪੰਕਤੀ ਵਿੱਚ ਧਿਆਨ ਨਾਲ ਕੀ ਹੈ?','ease',
        option('ease','ਸਹਿਜ','ਸਹਜਿ ਤੋਂ ਧਿਆਨ ਦੀ ਇਹ ਖ਼ੂਬੀ ਪਤਾ ਲੱਗਦੀ ਹੈ।'),
        option('honour','ਮਾਣ','ਮਾਨੁ ਇਸ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਆਇਆ ਹੈ।')),
      reflection:'ਕਦੋਂ ਇੰਜ ਹੋਇਆ ਕਿ ਸੁਣਦਿਆਂ ਵੇਲੇ ਦਾ ਪਤਾ ਹੀ ਨਾ ਲੱਗਾ?'
    },
    {
      stage:'young',locale:'en',
      title:'A map with sixty-eight pins',
      goal:'Read the bathing image alongside listening.',
      misconception:'I need to finish a pilgrimage circuit before I can listen.',
      scene:'A cousin plans a pilgrimage. Seeing the number in this pauri, you wonder whether the journey has to include dozens of places.',
      explanation:'The image evokes bathing at sixty-eight sacred places. As in pauri six, look at what surrounds bathing. Here ਸੁਣਿਐ brings the spiritual value of a vast pilgrimage into an act of listening to Naam.',
      exercises:[
        ask('words','Which words evoke the pilgrimage?','bath',
          option('bath','ਅਠਸਠਿ ਕਾ ਇਸਨਾਨੁ','The number and the bath go together.'),
          option('honour','ਪਾਵਹਿ ਮਾਨੁ','Honour appears in the line about study.')),
        ask('reading','What does the number describe?','image',
          option('route','A required route for listeners.','The line names no route.'),
          option('image','The scale of the image used for listening.','A great journey comes to mind in a single line.'))
      ],
      recall:ask('recall','Which word opens the line about bathing in pauri ten?','first',
        option('first','ਸੁਣਿਐ','It also opens the lines before and after it.'),
        option('read','ਪੜਿ','Find this in the next line.')),
      reflection:'What do you hope will stay with you after a special journey?'
    },
    {
      stage:'young',locale:'hi',
      title:'नक़्शे पर अड़सठ निशान',
      goal:'स्नान के चित्र को सुनने के साथ पढ़ें।',
      misconception:'नाम सुनने से पहले तीर्थों का चक्कर पूरा करना है।',
      scene:'घर में तीर्थयात्रा की तैयारी है। पौड़ी की गिनती देखकर ख़याल आया कि क्या दर्जनों जगह जाना होगा।',
      explanation:'यहाँ अड़सठ तीर्थों पर स्नान का चित्र है। छठी पौड़ी की तरह देखें कि स्नान के आस-पास क्या है। यहाँ ਸੁਣਿਐ इतनी बड़ी यात्रा के आध्यात्मिक फल को नाम सुनने से जोड़ता है।',
      exercises:[
        ask('words','कौन से शब्द तीर्थयात्रा याद दिलाते हैं?','bath',
          option('honour','ਪਾਵਹਿ ਮਾਨੁ','मान पढ़ाई वाली पंक्ति में है।'),
          option('bath','ਅਠਸਠਿ ਕਾ ਇਸਨਾਨੁ','गिनती और स्नान साथ आए हैं।')),
        ask('reading','गिनती से क्या पता चलता है?','image',
          option('image','सुनने के लिए लाए गए चित्र का फैलाव।','एक पंक्ति में बड़ी यात्रा याद आती है।'),
          option('route','सुनने वालों के लिए तय रास्ता।','पंक्ति में कोई रास्ता तय नहीं किया।'))
      ],
      recall:ask('recall','दसवीं में स्नान वाली पंक्ति किस शब्द से शुरू हुई?','first',
        option('read','ਪੜਿ','यह अगली पंक्ति में ढूँढ़ें।'),
        option('first','ਸੁਣਿਐ','आगे और पीछे की पंक्तियाँ भी इसी से खुलती हैं।')),
      reflection:'किसी ख़ास यात्रा से लौटकर क्या अपने साथ रखना चाहेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਨਕਸ਼ੇ ਉੱਤੇ ਅਠਾਹਠ ਨਿਸ਼ਾਨ',
      goal:'ਇਸ਼ਨਾਨ ਦੇ ਚਿੱਤਰ ਨੂੰ ਸੁਣਨ ਨਾਲ ਜੋੜ ਕੇ ਪੜ੍ਹੋ।',
      misconception:'ਨਾਮ ਸੁਣਨ ਤੋਂ ਪਹਿਲਾਂ ਤੀਰਥਾਂ ਦਾ ਗੇੜ ਪੂਰਾ ਕਰਨਾ ਹੈ।',
      scene:'ਘਰ ਵਿੱਚ ਤੀਰਥ ਯਾਤਰਾ ਦੀ ਤਿਆਰੀ ਹੈ। ਪਉੜੀ ਦੀ ਗਿਣਤੀ ਵੇਖ ਕੇ ਖ਼ਿਆਲ ਆਇਆ ਕਿ ਕੀ ਦਰਜਨਾਂ ਥਾਵਾਂ ਉੱਤੇ ਜਾਣਾ ਪਵੇਗਾ।',
      explanation:'ਇੱਥੇ ਅਠਾਹਠ ਤੀਰਥਾਂ ਉੱਤੇ ਇਸ਼ਨਾਨ ਦਾ ਚਿੱਤਰ ਹੈ। ਛੇਵੀਂ ਪਉੜੀ ਵਾਂਗ ਵੇਖੋ ਕਿ ਇਸ਼ਨਾਨ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਕੀ ਹੈ। ਇੱਥੇ ਸੁਣਿਐ ਇੰਨੀ ਵੱਡੀ ਯਾਤਰਾ ਦੇ ਆਤਮਕ ਫਲ ਨੂੰ ਨਾਮ ਸੁਣਨ ਨਾਲ ਜੋੜਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਤੀਰਥ ਯਾਤਰਾ ਚੇਤੇ ਕਰਾਉਂਦੇ ਹਨ?','bath',
          option('bath','ਅਠਸਠਿ ਕਾ ਇਸਨਾਨੁ','ਗਿਣਤੀ ਤੇ ਇਸ਼ਨਾਨ ਇਕੱਠੇ ਆਏ ਹਨ।'),
          option('honour','ਪਾਵਹਿ ਮਾਨੁ','ਮਾਣ ਪੜ੍ਹਾਈ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਹੈ।')),
        ask('reading','ਗਿਣਤੀ ਤੋਂ ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?','image',
          option('route','ਸੁਣਨ ਵਾਲਿਆਂ ਲਈ ਮਿੱਥਿਆ ਰਾਹ।','ਪੰਕਤੀ ਵਿੱਚ ਕੋਈ ਰਾਹ ਨਹੀਂ ਮਿੱਥਿਆ।'),
          option('image','ਸੁਣਨ ਲਈ ਲਿਆਂਦੇ ਚਿੱਤਰ ਦਾ ਪਸਾਰਾ।','ਇੱਕ ਪੰਕਤੀ ਵਿੱਚ ਵੱਡੀ ਯਾਤਰਾ ਚੇਤੇ ਆਉਂਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਦਸਵੀਂ ਵਿੱਚ ਇਸ਼ਨਾਨ ਵਾਲੀ ਪੰਕਤੀ ਕਿਹੜੇ ਸ਼ਬਦ ਨਾਲ ਸ਼ੁਰੂ ਹੋਈ?','first',
        option('first','ਸੁਣਿਐ','ਅੱਗੇ ਤੇ ਪਿੱਛੇ ਦੀਆਂ ਪੰਕਤੀਆਂ ਵੀ ਇਸੇ ਨਾਲ ਖੁੱਲ੍ਹਦੀਆਂ ਹਨ।'),
        option('read','ਪੜਿ','ਇਹ ਅਗਲੀ ਪੰਕਤੀ ਵਿੱਚ ਲੱਭੋ।')),
      reflection:'ਕਿਸੇ ਖ਼ਾਸ ਯਾਤਰਾ ਤੋਂ ਪਰਤ ਕੇ ਕੀ ਆਪਣੇ ਨਾਲ ਰੱਖਣਾ ਚਾਹੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The interrupted morning',
      goal:'Explore the ease in ਸਹਜਿ ਧਿਆਨੁ.',
      misconception:'A lapse of attention ruins the whole sitting.',
      scene:'You settle down for paath. The doorbell rings. Back in your chair, you keep thinking about the parcel.',
      explanation:'Alongside contentment and understanding, the pauri describes attention settling with ease through listening to Naam. One way to practise is to return gently when you notice your thoughts have wandered.',
      exercises:[
        ask('words','Where do ease and attention meet?','ease',
          option('knowledge','ਸੰਤੋਖੁ ਗਿਆਨੁ','These name contentment and knowledge.'),
          option('ease','ਸਹਜਿ ਧਿਆਨੁ','The quality of attention matters here.')),
        ask('application','Which approach gives that ease a chance?','return',
          option('return','Find my place and attend to the words again.','A return can be gentle.'),
          option('count','Keep a tally of every time I drift.','The tally itself could take over your attention.'))
      ],
      recall:ask('recall','What leads into the line about attention?','study',
        option('joy','The joy of devotees.','That follows it.'),
        option('study','The honour associated with study.','Follow ਪੜਿ ਪੜਿ into the next line.')),
      reflection:'What makes it easier for you to return after a pause?'
    },
    {
      stage:'adult',locale:'hi',
      title:'सुबह बीच में घंटी बजी',
      goal:'ਸਹਜਿ ਧਿਆਨੁ में सहजता का भाव समझें।',
      misconception:'एक बार ध्यान भटका तो पूरी बैठक बेकार गई।',
      scene:'पाठ करने बैठे ही थे कि दरवाज़े की घंटी बजी। वापस बैठे मगर मन उसी पार्सल में अटका है।',
      explanation:'संतोष और ज्ञान के साथ पौड़ी में नाम सुनने से सहज ही ध्यान लगने की बात है। एक अभ्यास यह है कि मन भटकने का पता चले तो आराम से फिर बोलों की ओर लौट आएँ।',
      exercises:[
        ask('words','सहजता और ध्यान कहाँ मिलते हैं?','ease',
          option('ease','ਸਹਜਿ ਧਿਆਨੁ','यहाँ ध्यान कैसा है, यह भी ज़रूरी है।'),
          option('knowledge','ਸੰਤੋਖੁ ਗਿਆਨੁ','ये संतोष और ज्ञान हैं।')),
        ask('application','सहजता के लिए जगह कैसे बनेगी?','return',
          option('count','हर बार मन भटकने का हिसाब रखूँ।','ध्यान हिसाब में ही लग सकता है।'),
          option('return','जहाँ रुका था वहाँ से फिर बोलों पर ध्यान दूँ।','आराम से लौटा जा सकता है।'))
      ],
      recall:ask('recall','ध्यान वाली पंक्ति से ठीक पहले क्या है?','study',
        option('study','पढ़ने से जुड़ा मान।','ਪੜਿ ਪੜਿ से अगली पंक्ति तक जाएँ।'),
        option('joy','भक्तों का आनंद।','यह उसके बाद है।')),
      reflection:'रुकने के बाद लौटना आपके लिए किससे आसान होता है?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਸਵੇਰੇ ਵਿਚਾਲੇ ਘੰਟੀ ਵੱਜੀ',
      goal:'ਸਹਜਿ ਧਿਆਨੁ ਵਿੱਚ ਸਹਿਜ ਦਾ ਭਾਵ ਸਮਝੋ।',
      misconception:'ਇੱਕ ਵਾਰ ਧਿਆਨ ਭਟਕਿਆ ਤਾਂ ਸਾਰੀ ਬੈਠਕ ਅਜਾਈਂ ਗਈ।',
      scene:'ਪਾਠ ਕਰਨ ਬੈਠੇ ਹੀ ਸੀ ਕਿ ਬੂਹੇ ਦੀ ਘੰਟੀ ਵੱਜੀ। ਮੁੜ ਬੈਠੇ ਪਰ ਮਨ ਉਸੇ ਪਾਰਸਲ ਵਿੱਚ ਅਟਕਿਆ ਹੈ।',
      explanation:'ਸੰਤੋਖ ਤੇ ਗਿਆਨ ਦੇ ਨਾਲ ਪਉੜੀ ਵਿੱਚ ਨਾਮ ਸੁਣਨ ਤੋਂ ਸਹਿਜੇ ਹੀ ਧਿਆਨ ਲੱਗਣ ਦੀ ਗੱਲ ਹੈ। ਇੱਕ ਅਭਿਆਸ ਇਹ ਹੈ ਕਿ ਮਨ ਭਟਕਣ ਦਾ ਪਤਾ ਲੱਗੇ ਤਾਂ ਆਰਾਮ ਨਾਲ ਫੇਰ ਬੋਲਾਂ ਵੱਲ ਪਰਤ ਆਈਏ।',
      exercises:[
        ask('words','ਸਹਿਜ ਤੇ ਧਿਆਨ ਕਿੱਥੇ ਮਿਲਦੇ ਹਨ?','ease',
          option('knowledge','ਸੰਤੋਖੁ ਗਿਆਨੁ','ਇਹ ਸੰਤੋਖ ਤੇ ਗਿਆਨ ਹਨ।'),
          option('ease','ਸਹਜਿ ਧਿਆਨੁ','ਇੱਥੇ ਧਿਆਨ ਕਿਹੋ ਜਿਹਾ ਹੈ, ਇਹ ਵੀ ਜ਼ਰੂਰੀ ਹੈ।')),
        ask('application','ਸਹਿਜ ਲਈ ਥਾਂ ਕਿਵੇਂ ਬਣੇਗੀ?','return',
          option('return','ਜਿੱਥੇ ਰੁਕਿਆ ਸੀ ਉੱਥੋਂ ਫੇਰ ਬੋਲਾਂ ਵੱਲ ਧਿਆਨ ਦੇਵਾਂ।','ਆਰਾਮ ਨਾਲ ਪਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ।'),
          option('count','ਹਰ ਵਾਰ ਮਨ ਭਟਕਣ ਦਾ ਹਿਸਾਬ ਰੱਖਾਂ।','ਧਿਆਨ ਹਿਸਾਬ ਵਿੱਚ ਹੀ ਲੱਗ ਸਕਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਧਿਆਨ ਵਾਲੀ ਪੰਕਤੀ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕੀ ਹੈ?','study',
        option('joy','ਭਗਤਾਂ ਦਾ ਅਨੰਦ।','ਇਹ ਉਸ ਤੋਂ ਮਗਰੋਂ ਹੈ।'),
        option('study','ਪੜ੍ਹਨ ਨਾਲ ਜੁੜਿਆ ਮਾਣ।','ਪੜਿ ਪੜਿ ਤੋਂ ਅਗਲੀ ਪੰਕਤੀ ਤੱਕ ਜਾਓ।')),
      reflection:'ਰੁਕਣ ਮਗਰੋਂ ਮੁੜਨਾ ਤੁਹਾਡੇ ਲਈ ਕਾਹਦੇ ਨਾਲ ਸੌਖਾ ਹੁੰਦਾ ਹੈ?'
    }
  ]
};
