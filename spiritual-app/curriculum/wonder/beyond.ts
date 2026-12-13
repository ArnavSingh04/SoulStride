import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const beyond:Objective = {
  id:'japji.24', order:24, passageId:'japji.24',
  lineIds:['jp.209','jp.210','jp.211','jp.212','jp.213','jp.214','jp.215','jp.216',
    'jp.217','jp.218','jp.219','jp.220','jp.221','jp.222','jp.223','jp.224'],
  author:'Guru Nanak Dev Ji', ang:5, prerequisites:['japji.23'],
  quote:`ਅੰਤੁ ਨ ਸਿਫਤੀ ਕਹਣਿ ਨ ਅੰਤੁ ॥
ਅੰਤੁ ਨ ਕਰਣੈ ਦੇਣਿ ਨ ਅੰਤੁ ॥
ਅੰਤੁ ਨ ਵੇਖਣਿ ਸੁਣਣਿ ਨ ਅੰਤੁ ॥
ਅੰਤੁ ਨ ਜਾਪੈ ਕਿਆ ਮਨਿ ਮੰਤੁ ॥
ਅੰਤੁ ਨ ਜਾਪੈ ਕੀਤਾ ਆਕਾਰੁ ॥
ਅੰਤੁ ਨ ਜਾਪੈ ਪਾਰਾਵਾਰੁ ॥
ਅੰਤ ਕਾਰਣਿ ਕੇਤੇ ਬਿਲਲਾਹਿ ॥
ਤਾ ਕੇ ਅੰਤ ਨ ਪਾਏ ਜਾਹਿ ॥
ਏਹੁ ਅੰਤੁ ਨ ਜਾਣੈ ਕੋਇ ॥
ਬਹੁਤਾ ਕਹੀਐ ਬਹੁਤਾ ਹੋਇ ॥
ਵਡਾ ਸਾਹਿਬੁ ਊਚਾ ਥਾਉ ॥
ਊਚੇ ਉਪਰਿ ਊਚਾ ਨਾਉ ॥
ਏਵਡੁ ਊਚਾ ਹੋਵੈ ਕੋਇ ॥
ਤਿਸੁ ਊਚੇ ਕਉ ਜਾਣੈ ਸੋਇ ॥
ਜੇਵਡੁ ਆਪਿ ਜਾਣੈ ਆਪਿ ਆਪਿ ॥
ਨਾਨਕ ਨਦਰੀ ਕਰਮੀ ਦਾਤਿ ॥੨੪॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'One more thank you',
      goal:'Spot the words for giving without end.',
      misconception:'Once my turn is over, I have named every gift.',
      scene:'At lunch you take turns naming one gift each. You say, “This sweet mango!” Just as it’s your cousin’s turn, you remember the shade of the mango tree.',
      explanation:'Your turn can end while the gifts keep coming to mind. Guru Nanak Dev Ji says we cannot find the end of the One’s giving. The more we say in praise, the more there is to say.',
      exercises:[
        ask('words','Which words go with giving without end?','give',
          option('give','ਦੇਣਿ ਨ ਅੰਤੁ','ਦੇਣਿ is about giving.'),
          option('hear','ਸੁਣਣਿ ਨ ਅੰਤੁ','This is about hearing. Look one line up.')),
        ask('application','What did the tree teach you?','more',
          option('page','I need a longer turn so I can name every gift.','More time might help. How would you know you had named them all?'),
          option('more','Even when my turn ends I can think of another gift.','There was shade as well as fruit.'))
      ],
      recall:ask('recall','What does ਅੰਤੁ mean in the opening lines?','end',
        option('end','An end','The same word keeps coming back.'),
        option('gift','A gift','Look for ਦਾਤਿ near the close for a gift.')),
      reflection:'Which gift would you mention on your next turn?'
    },
    {
      stage:'child',locale:'hi',
      title:'एक और शुक्रिया',
      goal:'बिना अंत के देने वाले बोल पहचानो।',
      misconception:'मेरी बारी ख़त्म हुई तो सारी देन गिना दी।',
      scene:'खाना खाते हुए सब बारी-बारी से एक देन का नाम लेते हैं। तुम कहते हो, “ये मीठा आम!” अब बहन की बारी आई तो तुम्हें आम के पेड़ की छाँव भी याद आ गई।',
      explanation:'बारी ख़त्म हो सकती है और देन याद आती रहती है। गुरु नानक देव जी कहते हैं कि प्रभु के देने का अंत नहीं मिलता। जितनी सिफ़त करें उतनी और रह जाती है।',
      exercises:[
        ask('words','कौन से बोल बताते हैं कि देने का अंत नहीं?','give',
          option('hear','ਸੁਣਣਿ ਨ ਅੰਤੁ','यह सुनने की बात है। एक पंक्ति ऊपर देखो।'),
          option('give','ਦੇਣਿ ਨ ਅੰਤੁ','ਦੇਣਿ देने की बात है।')),
        ask('application','पेड़ से क्या सीखा?','more',
          option('more','बारी ख़त्म होने पर भी एक और देन याद आ गई।','फल के साथ छाँव भी थी।'),
          option('page','थोड़ा और समय मिले तो सारी देन गिना दूँ।','समय और मिल जाए तो कैसे जानोगे कि कुछ भी नहीं छूटा?'))
      ],
      recall:ask('recall','शुरू की पंक्तियों में ਅੰਤੁ का क्या मतलब है?','end',
        option('gift','देन','देन के लिए आख़िर में ਦਾਤਿ देखो।'),
        option('end','अंत','यही शब्द बार-बार लौटता है।')),
      reflection:'अगली बारी में किस देन का नाम लोगे?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਇੱਕ ਹੋਰ ਸ਼ੁਕਰਾਨਾ',
      goal:'ਬਿਨਾਂ ਅੰਤ ਦੇ ਦੇਣ ਵਾਲੇ ਬੋਲ ਪਛਾਣ।',
      misconception:'ਮੇਰੀ ਵਾਰੀ ਮੁੱਕੀ ਤਾਂ ਸਾਰੀਆਂ ਦਾਤਾਂ ਗਿਣ ਦਿੱਤੀਆਂ।',
      scene:'ਰੋਟੀ ਖਾਂਦਿਆਂ ਸਾਰੇ ਵਾਰੋ ਵਾਰੀ ਇੱਕ ਦਾਤ ਦਾ ਨਾਂ ਲੈਂਦੇ ਹੋ। ਤੂੰ ਆਖਦਾ ਹੈਂ, “ਇਹ ਮਿੱਠਾ ਅੰਬ!” ਭੈਣ ਦੀ ਵਾਰੀ ਆਈ ਤਾਂ ਤੈਨੂੰ ਅੰਬ ਦੇ ਰੁੱਖ ਦੀ ਛਾਂ ਵੀ ਚੇਤੇ ਆ ਗਈ।',
      explanation:'ਵਾਰੀ ਮੁੱਕ ਸਕਦੀ ਹੈ ਤੇ ਦਾਤਾਂ ਚੇਤੇ ਆਉਂਦੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਆਖਦੇ ਹਨ ਕਿ ਕਰਤਾਰ ਦੇ ਦੇਣ ਦਾ ਅੰਤ ਨਹੀਂ ਲੱਭਦਾ। ਜਿੰਨੀ ਸਿਫ਼ਤ ਕਰੀਏ ਓਨੀ ਹੋਰ ਰਹਿ ਜਾਂਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਦੱਸਦੇ ਹਨ ਕਿ ਦੇਣ ਦਾ ਅੰਤ ਨਹੀਂ?','give',
          option('give','ਦੇਣਿ ਨ ਅੰਤੁ','ਦੇਣਿ ਦੇਣ ਦੀ ਗੱਲ ਹੈ।'),
          option('hear','ਸੁਣਣਿ ਨ ਅੰਤੁ','ਇਹ ਸੁਣਨ ਦੀ ਗੱਲ ਹੈ। ਇੱਕ ਪੰਕਤੀ ਉੱਪਰ ਵੇਖ।')),
        ask('application','ਰੁੱਖ ਤੋਂ ਕੀ ਸਿੱਖਿਆ?','more',
          option('page','ਥੋੜ੍ਹਾ ਹੋਰ ਸਮਾਂ ਮਿਲੇ ਤਾਂ ਸਾਰੀਆਂ ਦਾਤਾਂ ਗਿਣ ਦਿਆਂ।','ਹੋਰ ਸਮਾਂ ਮਿਲ ਜਾਵੇ ਤਾਂ ਕਿਵੇਂ ਜਾਣੇਂਗਾ ਕਿ ਕੋਈ ਦਾਤ ਨਹੀਂ ਰਹਿ ਗਈ?'),
          option('more','ਵਾਰੀ ਮੁੱਕ ਗਈ ਤਾਂ ਵੀ ਇੱਕ ਹੋਰ ਦਾਤ ਚੇਤੇ ਆ ਗਈ।','ਫਲ ਦੇ ਨਾਲ ਛਾਂ ਵੀ ਸੀ।'))
      ],
      recall:ask('recall','ਸ਼ੁਰੂ ਦੀਆਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਅੰਤੁ ਦਾ ਕੀ ਮਤਲਬ ਹੈ?','end',
        option('end','ਅਖ਼ੀਰ','ਉਹੀ ਸ਼ਬਦ ਵਾਰ-ਵਾਰ ਮੁੜਦਾ ਹੈ।'),
        option('gift','ਦਾਤ','ਦਾਤ ਲਈ ਅਖ਼ੀਰ ਉੱਤੇ ਦਾਤਿ ਵੇਖ।')),
      reflection:'ਅਗਲੀ ਵਾਰੀ ਕਿਹੜੀ ਦਾਤ ਦਾ ਨਾਂ ਲਵੇਂਗਾ?'
    },
    {
      stage:'teen',locale:'en',
      title:'The edges of the frame',
      goal:'See how a word frames three different pairs.',
      misconception:'If my recording is clear, it captures everything.',
      scene:'Your film shows a busy market. Your friend asks about a flute just out of shot. You never noticed it until you played the clip back.',
      explanation:'In the first three lines ਅੰਤੁ appears at both ends. Praise and speech, making and giving, seeing and hearing all sit inside that frame. Each line says there is no end to be found.',
      exercises:[
        ask('words','Which pair belongs in the third frame?','see',
          option('make','ਕਰਣੈ ਦੇਣਿ','Making and giving are in the second.'),
          option('see','ਵੇਖਣਿ ਸੁਣਣਿ','Seeing and hearing sit between two occurrences of ਅੰਤੁ.')),
        ask('reading','What is striking about the shape of the lines?','open',
          option('open','The same word marks the edges while the meaning opens beyond them.','You see the word for an end twice and hear that none can be found.'),
          option('close','Each pair finishes a list of everything the One does.','Look at the small ਨ next to ਅੰਤੁ.'))
      ],
      recall:ask('recall','What happens as praise grows in ਬਹੁਤਾ ਕਹੀਐ ਬਹੁਤਾ ਹੋਇ?','more',
        option('full','The picture finally fits the frame.','The word ਬਹੁਤਾ comes back.'),
        option('more','There is still more to express.','Saying more opens up more.')),
      reflection:'What would someone miss by seeing just one frame of your day?'
    },
    {
      stage:'teen',locale:'hi',
      title:'फ़्रेम के किनारे',
      goal:'देखो कि एक शब्द तीन जोड़ियों को कैसे घेरता है।',
      misconception:'साफ़ रिकॉर्डिंग में सब कुछ आ जाता है।',
      scene:'तुम्हारी फ़िल्म में भरा बाज़ार है। दोस्त ने पूछा कि बाहर बाँसुरी कौन बजा रहा था। दोबारा चलाने तक तुम्हारा ध्यान ही नहीं गया।',
      explanation:'पहली तीन पंक्तियों के दोनों सिरों पर ਅੰਤੁ है। बीच में सिफ़त और कहना, करना और देना, देखना और सुनना हैं। हर पंक्ति कहती है कि अंत नहीं मिलता।',
      exercises:[
        ask('words','तीसरे फ़्रेम में कौन सी जोड़ी है?','see',
          option('see','ਵੇਖਣਿ ਸੁਣਣਿ','देखना और सुनना दोनों ओर के ਅੰਤੁ के बीच हैं।'),
          option('make','ਕਰਣੈ ਦੇਣਿ','करना और देना दूसरे में हैं।')),
        ask('reading','पंक्तियों के आकार में क्या ख़ास है?','open',
          option('close','हर जोड़ी प्रभु के सारे कामों की सूची पूरी करती है।','ਅੰਤੁ के पास छोटा सा ਨ देखो।'),
          option('open','एक शब्द किनारे बनाता है मगर भाव उनसे आगे खुलता है।','अंत दो बार दिखता है और सुनते हैं कि अंत मिलता ही नहीं।'))
      ],
      recall:ask('recall','ਬਹੁਤਾ ਕਹੀਐ ਬਹੁਤਾ ਹੋਇ में सिफ़त बढ़ने पर क्या होता है?','more',
        option('more','और भी कहना बाक़ी है।','जितना कहें उतना और खुलता है।'),
        option('full','पूरा चित्र फ़्रेम में आ जाता है।','ਬਹੁਤਾ फिर आता है।')),
      reflection:'तुम्हारे दिन का एक ही फ़्रेम देखने से क्या छूट जाएगा?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਫ਼ਰੇਮ ਦੇ ਕਿਨਾਰੇ',
      goal:'ਵੇਖ ਕਿ ਇੱਕ ਸ਼ਬਦ ਤਿੰਨ ਜੋੜੀਆਂ ਨੂੰ ਕਿਵੇਂ ਘੇਰਦਾ ਹੈ।',
      misconception:'ਸਾਫ਼ ਰਿਕਾਰਡਿੰਗ ਵਿੱਚ ਸਭ ਕੁਝ ਆ ਜਾਂਦਾ ਹੈ।',
      scene:'ਤੇਰੀ ਫ਼ਿਲਮ ਵਿੱਚ ਭਰਿਆ ਬਾਜ਼ਾਰ ਹੈ। ਸਾਥੀ ਨੇ ਪੁੱਛਿਆ ਬਾਹਰ ਵੰਝਲੀ ਕੌਣ ਵਜਾ ਰਿਹਾ ਸੀ। ਦੁਬਾਰਾ ਚਲਾਉਣ ਤੱਕ ਤੇਰਾ ਧਿਆਨ ਹੀ ਨਹੀਂ ਗਿਆ।',
      explanation:'ਪਹਿਲੀਆਂ ਤਿੰਨ ਪੰਕਤੀਆਂ ਦੇ ਦੋਹਾਂ ਸਿਰਿਆਂ ਉੱਤੇ ਅੰਤੁ ਹੈ। ਵਿਚਕਾਰ ਸਿਫ਼ਤ ਤੇ ਕਹਿਣਾ, ਕਰਨਾ ਤੇ ਦੇਣਾ, ਵੇਖਣਾ ਤੇ ਸੁਣਨਾ ਹਨ। ਹਰ ਪੰਕਤੀ ਆਖਦੀ ਹੈ ਕਿ ਅੰਤ ਨਹੀਂ ਲੱਭਦਾ।',
      exercises:[
        ask('words','ਤੀਜੇ ਫ਼ਰੇਮ ਵਿੱਚ ਕਿਹੜੀ ਜੋੜੀ ਹੈ?','see',
          option('make','ਕਰਣੈ ਦੇਣਿ','ਕਰਨਾ ਤੇ ਦੇਣਾ ਦੂਜੇ ਵਿੱਚ ਹਨ।'),
          option('see','ਵੇਖਣਿ ਸੁਣਣਿ','ਵੇਖਣਾ ਤੇ ਸੁਣਨਾ ਦੋਵੇਂ ਪਾਸਿਆਂ ਦੇ ਅੰਤੁ ਵਿਚਕਾਰ ਹਨ।')),
        ask('reading','ਪੰਕਤੀਆਂ ਦੀ ਬਣਤਰ ਵਿੱਚ ਕੀ ਖ਼ਾਸ ਹੈ?','open',
          option('open','ਇੱਕ ਸ਼ਬਦ ਕਿਨਾਰੇ ਬਣਾਉਂਦਾ ਹੈ ਪਰ ਭਾਵ ਉਨ੍ਹਾਂ ਤੋਂ ਅੱਗੇ ਖੁੱਲ੍ਹਦਾ ਹੈ।','ਅੰਤ ਦੋ ਵਾਰ ਦਿਸਦਾ ਹੈ ਤੇ ਸੁਣਦੇ ਹਾਂ ਕਿ ਅੰਤ ਲੱਭਦਾ ਹੀ ਨਹੀਂ।'),
          option('close','ਹਰ ਜੋੜੀ ਪ੍ਰਭੂ ਦੇ ਸਾਰੇ ਕੰਮਾਂ ਦੀ ਸੂਚੀ ਪੂਰੀ ਕਰਦੀ ਹੈ।','ਅੰਤੁ ਕੋਲ ਨਿੱਕਾ ਜਿਹਾ ਨ ਵੇਖ।'))
      ],
      recall:ask('recall','ਬਹੁਤਾ ਕਹੀਐ ਬਹੁਤਾ ਹੋਇ ਵਿੱਚ ਸਿਫ਼ਤ ਵਧਣ ਨਾਲ ਕੀ ਹੁੰਦਾ ਹੈ?','more',
        option('full','ਸਾਰਾ ਚਿੱਤਰ ਫ਼ਰੇਮ ਵਿੱਚ ਆ ਜਾਂਦਾ ਹੈ।','ਬਹੁਤਾ ਫੇਰ ਆਉਂਦਾ ਹੈ।'),
        option('more','ਹੋਰ ਵੀ ਕਹਿਣਾ ਬਾਕੀ ਹੈ।','ਜਿੰਨਾ ਕਹੀਏ ਓਨਾ ਹੋਰ ਖੁੱਲ੍ਹਦਾ ਹੈ।')),
      reflection:'ਤੇਰੇ ਦਿਨ ਦਾ ਇੱਕੋ ਫ਼ਰੇਮ ਵੇਖਣ ਨਾਲ ਕੀ ਰਹਿ ਜਾਏਗਾ?'
    },
    {
      stage:'young',locale:'en',
      title:'Where the map stops',
      goal:'Trace the search for an outer limit.',
      misconception:'A search without a final answer has no value.',
      scene:'Your first research project ends with three new questions. You stare at the last blank slide. Can you present what you learnt without pretending you found the edge?',
      explanation:'Guru Nanak Dev Ji moves from what is in the divine mind to the shape and reach of creation. Many strain to find its bounds. Even when that search fails, the pauri keeps unfolding in praise.',
      exercises:[
        ask('words','Which phrase turns to the forms created?','edge',
          option('edge','ਕੀਤਾ ਆਕਾਰੁ','The next line looks for the farthest extent.'),
          option('mind','ਮਨਿ ਮੰਤੁ','This is the preceding question about intention.')),
        ask('reading','What follows the admission that nobody knows the limit?','keep',
          option('stop','The speaker gives up speaking.','Read the next line beginning ਬਹੁਤਾ.'),
          option('keep','Praise continues and the image of height takes shape.','The limit on knowledge leaves room for wonder.'))
      ],
      recall:ask('recall','Which image follows the attempt to find the bounds?','higher',
        option('higher','Height beyond height','Find ਊਚੇ ਉਪਰਿ.'),
        option('shore','Two shores','The language of limits comes earlier.')),
      reflection:'What is one question you value more after studying it?'
    },
    {
      stage:'young',locale:'hi',
      title:'जहाँ नक़्शा रुकता है',
      goal:'आख़िरी सीमा खोजने की कोशिश देखें।',
      misconception:'अंतिम उत्तर के बिना खोज बेकार है।',
      scene:'पहली शोध परियोजना के अंत में तीन नए सवाल हैं। आख़िरी स्लाइड ख़ाली है। सीमा मिल जाने का दावा किए बिना जो सीखा वह कैसे दिखाएँगे?',
      explanation:'गुरु नानक देव जी प्रभु के मन की बात से सृष्टि के आकार और फैलाव तक आते हैं। कितने ही लोग सीमा खोजते हुए बेचैन हैं। अंत न मिलने पर भी पउड़ी में सिफ़त आगे बढ़ती है।',
      exercises:[
        ask('words','कौन से शब्द रचे गए रूपों की ओर मुड़ते हैं?','edge',
          option('mind','ਮਨਿ ਮੰਤੁ','यह पहले का प्रभु के विचार का सवाल है।'),
          option('edge','ਕੀਤਾ ਆਕਾਰੁ','अगली पंक्ति में पारावार की खोज है।')),
        ask('reading','कोई अंत नहीं जानता, यह मानने के बाद क्या होता है?','keep',
          option('keep','सिफ़त चलती रहती है और ऊँचाई का चित्र उभरता है।','ज्ञान की सीमा के बाद भी अचरज की जगह है।'),
          option('stop','कहना बंद हो जाता है।','ਬਹੁਤਾ से शुरू अगली पंक्ति पढ़ें।'))
      ],
      recall:ask('recall','सीमा की खोज के बाद कौन सा चित्र आता है?','higher',
        option('shore','दो किनारे।','पारावार की बात पहले आई।'),
        option('higher','ऊँचाई से भी ऊपर।','ਊਚੇ ਉਪਰਿ ढूँढ़ें।')),
      reflection:'कौन सा प्रश्न पढ़ाई के बाद और मूल्यवान लगा?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਜਿੱਥੇ ਨਕਸ਼ਾ ਰੁਕਦਾ ਹੈ',
      goal:'ਅਖ਼ੀਰਲੀ ਹੱਦ ਲੱਭਣ ਦਾ ਜਤਨ ਵੇਖੋ।',
      misconception:'ਅੰਤਿਮ ਜਵਾਬ ਬਿਨਾਂ ਖੋਜ ਬੇਕਾਰ ਹੈ।',
      scene:'ਪਹਿਲੇ ਖੋਜ ਕਾਰਜ ਦੇ ਅਖ਼ੀਰ ਉੱਤੇ ਤਿੰਨ ਨਵੇਂ ਸਵਾਲ ਹਨ। ਅਖ਼ੀਰਲੀ ਸਲਾਈਡ ਖ਼ਾਲੀ ਹੈ। ਹੱਦ ਲੱਭ ਜਾਣ ਦਾ ਦਾਅਵਾ ਕੀਤੇ ਬਿਨਾਂ ਜੋ ਸਿੱਖਿਆ ਉਹ ਕਿਵੇਂ ਵਿਖਾਓਗੇ?',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪ੍ਰਭੂ ਦੇ ਮਨ ਦੀ ਗੱਲ ਤੋਂ ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਆਕਾਰ ਤੇ ਪਸਾਰੇ ਤੱਕ ਆਉਂਦੇ ਹਨ। ਕਿੰਨੇ ਹੀ ਲੋਕ ਹੱਦ ਲੱਭਦਿਆਂ ਬਿਲਕਦੇ ਹਨ। ਅੰਤ ਨਾ ਲੱਭਣ ਉੱਤੇ ਵੀ ਪਉੜੀ ਵਿੱਚ ਸਿਫ਼ਤ ਅੱਗੇ ਤੁਰਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਰਚੇ ਹੋਏ ਰੂਪਾਂ ਵੱਲ ਮੁੜਦੇ ਹਨ?','edge',
          option('edge','ਕੀਤਾ ਆਕਾਰੁ','ਅਗਲੀ ਪੰਕਤੀ ਵਿੱਚ ਪਾਰਾਵਾਰ ਦੀ ਭਾਲ ਹੈ।'),
          option('mind','ਮਨਿ ਮੰਤੁ','ਇਹ ਪਹਿਲਾਂ ਦਾ ਪ੍ਰਭੂ ਦੇ ਖ਼ਿਆਲ ਬਾਰੇ ਸਵਾਲ ਹੈ।')),
        ask('reading','ਕੋਈ ਅੰਤ ਨਹੀਂ ਜਾਣਦਾ, ਇਹ ਮੰਨਣ ਮਗਰੋਂ ਕੀ ਹੁੰਦਾ ਹੈ?','keep',
          option('stop','ਕਹਿਣਾ ਬੰਦ ਹੋ ਜਾਂਦਾ ਹੈ।','ਬਹੁਤਾ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਅਗਲੀ ਪੰਕਤੀ ਪੜ੍ਹੋ।'),
          option('keep','ਸਿਫ਼ਤ ਚੱਲਦੀ ਰਹਿੰਦੀ ਹੈ ਤੇ ਉਚਾਈ ਦਾ ਚਿੱਤਰ ਉੱਭਰਦਾ ਹੈ।','ਗਿਆਨ ਦੀ ਹੱਦ ਮਗਰੋਂ ਵੀ ਅਚੰਭੇ ਲਈ ਥਾਂ ਹੈ।'))
      ],
      recall:ask('recall','ਹੱਦ ਦੀ ਭਾਲ ਮਗਰੋਂ ਕਿਹੜਾ ਚਿੱਤਰ ਆਉਂਦਾ ਹੈ?','higher',
        option('higher','ਉਚਾਈ ਤੋਂ ਵੀ ਉੱਪਰ।','ਊਚੇ ਉਪਰਿ ਲੱਭੋ।'),
        option('shore','ਦੋ ਕੰਢੇ।','ਪਾਰਾਵਾਰ ਦੀ ਗੱਲ ਪਹਿਲਾਂ ਆਈ।')),
      reflection:'ਕਿਹੜਾ ਸਵਾਲ ਪੜ੍ਹਾਈ ਮਗਰੋਂ ਹੋਰ ਕੀਮਤੀ ਲੱਗਿਆ?'
    },
    {
      stage:'adult',locale:'en',
      title:'Who could stand that high?',
      goal:'Follow the turn from height to self-knowledge and grace.',
      misconception:'If I study enough, I can measure the whole greatness of the One.',
      scene:'From a lookout your family can see three valleys. A child asks where to stand to see everything. You remember a question near the end of this pauri.',
      explanation:'The Name rises above the heights. To know the One fully, who could stand as high? The repetition of ਆਪਿ returns that knowledge to the One. The last word to dwell on is ਦਾਤਿ, a gift of grace.',
      exercises:[
        ask('words','Which words place the Name beyond the heights?','high',
          option('place','ਊਚਾ ਥਾਉ','This names the lofty place just before.'),
          option('high','ਊਚੇ ਉਪਰਿ ਊਚਾ ਨਾਉ','The image climbs again with the Name.')),
        ask('reading','How is the condition of being equally high resolved?','one',
          option('one','The One alone knows the full extent.','Notice how often ਆਪਿ appears in one line.'),
          option('long','The seeker who speaks the longest meets it.','Earlier, saying more left more to be said.'))
      ],
      recall:ask('recall','What closes the pauri after the question of knowing?','gift',
        option('view','The farthest view of creation','The limits of creation were considered earlier.'),
        option('gift','A gift through grace','The close brings ਨਦਰੀ and ਦਾਤਿ together.')),
      reflection:'Where has admitting a limit made you more receptive?'
    },
    {
      stage:'adult',locale:'hi',
      title:'इतनी ऊँचाई पर कौन खड़ा हो?',
      goal:'ऊँचाई से प्रभु के अपने ज्ञान और कृपा तक का मोड़ देखें।',
      misconception:'काफ़ी पढ़ लूँ तो प्रभु की पूरी बड़ाई माप सकता हूँ।',
      scene:'पहाड़ी से परिवार को तीन घाटियाँ दिखती हैं। बच्चा पूछता है कि सब कुछ देखने के लिए कहाँ खड़े हों। पउड़ी के अंत का एक सवाल याद आता है।',
      explanation:'नाम ऊँचाइयों से भी ऊपर है। प्रभु को पूरा जानने के लिए उसके बराबर ऊँचा कौन हो सकता है? बार-बार आए ਆਪਿ से यह जानना उसी के पास लौटता है। अंत में ਦਾਤਿ है, कृपा से मिली देन।',
      exercises:[
        ask('words','कौन से शब्द नाम को ऊँचाइयों से ऊपर रखते हैं?','high',
          option('high','ਊਚੇ ਉਪਰਿ ਊਚਾ ਨਾਉ','नाम के साथ चित्र और ऊँचा उठता है।'),
          option('place','ਊਚਾ ਥਾਉ','यह पहले आए ऊँचे स्थान का ज़िक्र है।')),
        ask('reading','बराबर ऊँचा होने की शर्त का उत्तर क्या है?','one',
          option('long','जो सबसे देर बोले वह वहाँ पहुँचेगा।','पहले ज़्यादा कहने पर और कहना बचता था।'),
          option('one','पूरा फैलाव प्रभु ख़ुद जानता है।','देखें एक पंक्ति में कितनी बार ਆਪਿ आया।'))
      ],
      recall:ask('recall','जानने की बात के बाद पउड़ी कैसे पूरी होती है?','gift',
        option('gift','कृपा से मिली देन से।','अंत में ਨਦਰੀ और ਦਾਤਿ साथ हैं।'),
        option('view','सृष्टि के सबसे दूर के दृश्य से।','सृष्टि की हद की बात पहले थी।')),
      reflection:'अपनी सीमा मानने पर कब कुछ ग्रहण करना आसान लगा?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਏਨੀ ਉਚਾਈ ਉੱਤੇ ਕੌਣ ਖੜ੍ਹੇ?',
      goal:'ਉਚਾਈ ਤੋਂ ਪ੍ਰਭੂ ਦੀ ਆਪਣੀ ਜਾਣਕਾਰੀ ਤੇ ਮਿਹਰ ਤੱਕ ਦਾ ਮੋੜ ਵੇਖੋ।',
      misconception:'ਬਥੇਰਾ ਪੜ੍ਹ ਲਵਾਂ ਤਾਂ ਪ੍ਰਭੂ ਦੀ ਸਾਰੀ ਵਡਿਆਈ ਮਿਣ ਸਕਦਾ ਹਾਂ।',
      scene:'ਪਹਾੜੀ ਤੋਂ ਪਰਿਵਾਰ ਨੂੰ ਤਿੰਨ ਵਾਦੀਆਂ ਦਿਸਦੀਆਂ ਹਨ। ਬੱਚਾ ਪੁੱਛਦਾ ਹੈ ਕਿ ਸਭ ਕੁਝ ਵੇਖਣ ਲਈ ਕਿੱਥੇ ਖੜ੍ਹੀਏ। ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਦਾ ਇੱਕ ਸਵਾਲ ਚੇਤੇ ਆਉਂਦਾ ਹੈ।',
      explanation:'ਨਾਮ ਉਚਾਈਆਂ ਤੋਂ ਵੀ ਉੱਪਰ ਹੈ। ਪ੍ਰਭੂ ਨੂੰ ਪੂਰਾ ਜਾਣਨ ਲਈ ਉਹਦੇ ਜਿੰਨਾ ਉੱਚਾ ਕੌਣ ਹੋ ਸਕਦਾ ਹੈ? ਵਾਰ-ਵਾਰ ਆਏ ਆਪਿ ਨਾਲ ਇਹ ਜਾਣਨਾ ਉਸੇ ਕੋਲ ਪਰਤਦਾ ਹੈ। ਅਖ਼ੀਰ ਉੱਤੇ ਦਾਤਿ ਹੈ, ਮਿਹਰ ਨਾਲ ਮਿਲੀ ਦਾਤ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਨਾਮ ਨੂੰ ਉਚਾਈਆਂ ਤੋਂ ਉੱਪਰ ਰੱਖਦੇ ਹਨ?','high',
          option('place','ਊਚਾ ਥਾਉ','ਇਹ ਪਹਿਲਾਂ ਆਏ ਉੱਚੇ ਥਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ।'),
          option('high','ਊਚੇ ਉਪਰਿ ਊਚਾ ਨਾਉ','ਨਾਮ ਦੇ ਨਾਲ ਚਿੱਤਰ ਹੋਰ ਉੱਚਾ ਉੱਠਦਾ ਹੈ।')),
        ask('reading','ਬਰਾਬਰ ਉੱਚੇ ਹੋਣ ਦੀ ਸ਼ਰਤ ਦਾ ਕੀ ਜਵਾਬ ਹੈ?','one',
          option('one','ਸਾਰਾ ਪਸਾਰਾ ਪ੍ਰਭੂ ਆਪ ਜਾਣਦਾ ਹੈ।','ਵੇਖੋ ਇੱਕ ਪੰਕਤੀ ਵਿੱਚ ਕਿੰਨੀ ਵਾਰ ਆਪਿ ਆਇਆ।'),
          option('long','ਜੋ ਸਭ ਤੋਂ ਵੱਧ ਦੇਰ ਬੋਲੇ ਉਹ ਪਹੁੰਚੇਗਾ।','ਪਹਿਲਾਂ ਵੱਧ ਕਹਿਣ ਨਾਲ ਹੋਰ ਕਹਿਣਾ ਰਹਿੰਦਾ ਸੀ।'))
      ],
      recall:ask('recall','ਜਾਣਨ ਦੀ ਗੱਲ ਮਗਰੋਂ ਪਉੜੀ ਕਿਵੇਂ ਮੁੱਕਦੀ ਹੈ?','gift',
        option('view','ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਸਭ ਤੋਂ ਦੂਰ ਦੇ ਦ੍ਰਿਸ਼ ਨਾਲ।','ਸ੍ਰਿਸ਼ਟੀ ਦੀ ਹੱਦ ਦੀ ਗੱਲ ਪਹਿਲਾਂ ਸੀ।'),
        option('gift','ਮਿਹਰ ਨਾਲ ਮਿਲੀ ਦਾਤ ਨਾਲ।','ਅਖ਼ੀਰ ਉੱਤੇ ਨਦਰੀ ਤੇ ਦਾਤਿ ਇਕੱਠੇ ਹਨ।')),
      reflection:'ਆਪਣੀ ਹੱਦ ਮੰਨਣ ਨਾਲ ਕਦੋਂ ਕੁਝ ਗ੍ਰਹਿਣ ਕਰਨਾ ਸੌਖਾ ਲੱਗਿਆ?'
    }
  ]
};
