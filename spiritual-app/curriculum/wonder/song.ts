import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const song:Objective = {
  id:'japji.27.song', order:27, passageId:'japji.27',
  lineIds:['jp.268','jp.269','jp.270','jp.271','jp.272','jp.273','jp.274','jp.275',
    'jp.276','jp.277','jp.278','jp.279','jp.280','jp.281','jp.282','jp.283'],
  author:'Guru Nanak Dev Ji', ang:6, prerequisites:['japji.26'],
  quote:`ਸੋ ਦਰੁ ਕੇਹਾ ਸੋ ਘਰੁ ਕੇਹਾ ਜਿਤੁ ਬਹਿ ਸਰਬ ਸਮਾਲੇ ॥
ਵਾਜੇ ਨਾਦ ਅਨੇਕ ਅਸੰਖਾ ਕੇਤੇ ਵਾਵਣਹਾਰੇ ॥
ਕੇਤੇ ਰਾਗ ਪਰੀ ਸਿਉ ਕਹੀਅਨਿ ਕੇਤੇ ਗਾਵਣਹਾਰੇ ॥
ਗਾਵਹਿ ਤੁਹਨੋ ਪਉਣੁ ਪਾਣੀ ਬੈਸੰਤਰੁ ਗਾਵੈ ਰਾਜਾ ਧਰਮੁ ਦੁਆਰੇ ॥
ਗਾਵਹਿ ਚਿਤੁ ਗੁਪਤੁ ਲਿਖਿ ਜਾਣਹਿ ਲਿਖਿ ਲਿਖਿ ਧਰਮੁ ਵੀਚਾਰੇ ॥
ਗਾਵਹਿ ਈਸਰੁ ਬਰਮਾ ਦੇਵੀ ਸੋਹਨਿ ਸਦਾ ਸਵਾਰੇ ॥
ਗਾਵਹਿ ਇੰਦ ਇਦਾਸਣਿ ਬੈਠੇ ਦੇਵਤਿਆ ਦਰਿ ਨਾਲੇ ॥
ਗਾਵਹਿ ਸਿਧ ਸਮਾਧੀ ਅੰਦਰਿ ਗਾਵਨਿ ਸਾਧ ਵਿਚਾਰੇ ॥
ਗਾਵਨਿ ਜਤੀ ਸਤੀ ਸੰਤੋਖੀ ਗਾਵਹਿ ਵੀਰ ਕਰਾਰੇ ॥
ਗਾਵਨਿ ਪੰਡਿਤ ਪੜਨਿ ਰਖੀਸਰ ਜੁਗੁ ਜੁਗੁ ਵੇਦਾ ਨਾਲੇ ॥
ਗਾਵਹਿ ਮੋਹਣੀਆ ਮਨੁ ਮੋਹਨਿ ਸੁਰਗਾ ਮਛ ਪਇਆਲੇ ॥
ਗਾਵਨਿ ਰਤਨ ਉਪਾਏ ਤੇਰੇ ਅਠਸਠਿ ਤੀਰਥ ਨਾਲੇ ॥
ਗਾਵਹਿ ਜੋਧ ਮਹਾਬਲ ਸੂਰਾ ਗਾਵਹਿ ਖਾਣੀ ਚਾਰੇ ॥
ਗਾਵਹਿ ਖੰਡ ਮੰਡਲ ਵਰਭੰਡਾ ਕਰਿ ਕਰਿ ਰਖੇ ਧਾਰੇ ॥
ਸੇਈ ਤੁਧੁਨੋ ਗਾਵਹਿ ਜੋ ਤੁਧੁ ਭਾਵਨਿ ਰਤੇ ਤੇਰੇ ਭਗਤ ਰਸਾਲੇ ॥
ਹੋਰਿ ਕੇਤੇ ਗਾਵਨਿ ਸੇ ਮੈ ਚਿਤਿ ਨ ਆਵਨਿ ਨਾਨਕੁ ਕਿਆ ਵੀਚਾਰੇ ॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'A song outside the door',
      goal:'Find three surprising singers.',
      misconception:'Only someone holding an instrument can join the song.',
      scene:'Wind rattles a gate. Rain taps a bucket. A little flame flickers in a lamp. Imagine all three joining a song.',
      explanation:'Guru Nanak Dev Ji asks about the doorway and home of the One who cares for all. Soon there is music everywhere. Even wind, water and fire sing in praise!',
      exercises:[
        ask('words','Which three singers go with our gate, bucket and flame?','three',
          option('three','ਪਉਣੁ ਪਾਣੀ ਬੈਸੰਤਰੁ','Wind, water and fire share a line.'),
          option('room','ਦਰੁ ਕੇਹਾ ਸੋ ਘਰੁ','These words belong to the question about a door and home.')),
        ask('reading','Who else could you draw among the singers?','water',
          option('only','Only people who play music.','Go back to the rain in the bucket.'),
          option('water','A stream flowing over stones.','The stream brings water into your picture.'))
      ],
      recall:ask('recall','What is the first question about?','door',
        option('door','A door and a home','Look for ਦਰੁ and ਘਰੁ.'),
        option('rain','A rainy day','Rain was our way into the picture.')),
      reflection:'What sound near you could join the song?'
    },
    {
      stage:'child',locale:'hi',
      title:'दरवाज़े के बाहर गीत',
      goal:'तीन अनोखे गाने वाले ढूँढ़ो।',
      misconception:'जिसके हाथ में साज़ हो बस वही गीत में जुड़ सकता है।',
      scene:'हवा से फाटक खड़का। बारिश बाल्टी पर टपकी। दीये की लौ हिली। सोचो तीनों मिलकर गा रहे हैं।',
      explanation:'गुरु नानक देव जी सबकी सँभाल करने वाले प्रभु के दर और घर के बारे में पूछते हैं। फिर चारों ओर संगीत है। हवा, पानी और आग भी सिफ़त गाते हैं!',
      exercises:[
        ask('words','फाटक, बाल्टी और लौ से कौन से तीन गायक जुड़ते हैं?','three',
          option('room','ਦਰੁ ਕੇਹਾ ਸੋ ਘਰੁ','ये दर और घर के सवाल के शब्द हैं।'),
          option('three','ਪਉਣੁ ਪਾਣੀ ਬੈਸੰਤਰੁ','हवा, पानी और आग एक पंक्ति में हैं।')),
        ask('reading','गाने वालों में और किसका चित्र बना सकते हो?','water',
          option('water','पत्थरों पर बहती धारा।','धारा से चित्र में पानी आया।'),
          option('only','सिर्फ़ साज़ बजाने वालों का।','बाल्टी में गिरती बारिश याद करो।'))
      ],
      recall:ask('recall','पहला सवाल किस बारे में है?','door',
        option('rain','बारिश के दिन के बारे में।','बारिश हमारी मिसाल थी।'),
        option('door','दर और घर के बारे में।','ਦਰੁ और ਘਰੁ ढूँढ़ो।')),
      reflection:'पास की कौन सी आवाज़ इस गीत में जुड़ सकती है?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਬੂਹੇ ਤੋਂ ਬਾਹਰ ਗੀਤ',
      goal:'ਤਿੰਨ ਅਨੋਖੇ ਗਾਉਣ ਵਾਲੇ ਲੱਭ।',
      misconception:'ਜਿਹਦੇ ਹੱਥ ਵਿੱਚ ਸਾਜ਼ ਹੋਵੇ ਬਸ ਉਹੀ ਗੀਤ ਵਿੱਚ ਜੁੜ ਸਕਦਾ ਹੈ।',
      scene:'ਹਵਾ ਨਾਲ ਫਾਟਕ ਖੜਕਿਆ। ਮੀਂਹ ਬਾਲਟੀ ਉੱਤੇ ਟਪਕਿਆ। ਦੀਵੇ ਦੀ ਲੋਅ ਹਿੱਲੀ। ਸੋਚ ਤਿੰਨੇ ਰਲ ਕੇ ਗਾ ਰਹੇ ਹਨ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਭ ਦੀ ਸੰਭਾਲ ਕਰਨ ਵਾਲੇ ਪ੍ਰਭੂ ਦੇ ਦਰ ਤੇ ਘਰ ਬਾਰੇ ਪੁੱਛਦੇ ਹਨ। ਫੇਰ ਚਾਰੇ ਪਾਸੇ ਸੰਗੀਤ ਹੈ। ਹਵਾ, ਪਾਣੀ ਤੇ ਅੱਗ ਵੀ ਸਿਫ਼ਤ ਗਾਉਂਦੇ ਹਨ!',
      exercises:[
        ask('words','ਫਾਟਕ, ਬਾਲਟੀ ਤੇ ਲੋਅ ਨਾਲ ਕਿਹੜੇ ਤਿੰਨ ਗਾਇਕ ਜੁੜਦੇ ਹਨ?','three',
          option('three','ਪਉਣੁ ਪਾਣੀ ਬੈਸੰਤਰੁ','ਹਵਾ, ਪਾਣੀ ਤੇ ਅੱਗ ਇੱਕ ਪੰਕਤੀ ਵਿੱਚ ਹਨ।'),
          option('room','ਦਰੁ ਕੇਹਾ ਸੋ ਘਰੁ','ਇਹ ਦਰ ਤੇ ਘਰ ਦੇ ਸਵਾਲ ਦੇ ਸ਼ਬਦ ਹਨ।')),
        ask('reading','ਗਾਉਣ ਵਾਲਿਆਂ ਵਿੱਚ ਹੋਰ ਕਿਹਦਾ ਚਿੱਤਰ ਬਣਾ ਸਕਦਾ ਹੈਂ?','water',
          option('only','ਸਿਰਫ਼ ਸਾਜ਼ ਵਜਾਉਣ ਵਾਲਿਆਂ ਦਾ।','ਬਾਲਟੀ ਵਿੱਚ ਪੈਂਦਾ ਮੀਂਹ ਚੇਤੇ ਕਰ।'),
          option('water','ਪੱਥਰਾਂ ਉੱਤੋਂ ਵਗਦਾ ਚਸ਼ਮਾ।','ਚਸ਼ਮੇ ਨਾਲ ਚਿੱਤਰ ਵਿੱਚ ਪਾਣੀ ਆਇਆ।'))
      ],
      recall:ask('recall','ਪਹਿਲਾ ਸਵਾਲ ਕਾਹਦੇ ਬਾਰੇ ਹੈ?','door',
        option('door','ਦਰ ਤੇ ਘਰ ਬਾਰੇ।','ਦਰੁ ਤੇ ਘਰੁ ਲੱਭ।'),
        option('rain','ਮੀਂਹ ਵਾਲੇ ਦਿਨ ਬਾਰੇ।','ਮੀਂਹ ਸਾਡੀ ਮਿਸਾਲ ਸੀ।')),
      reflection:'ਨੇੜੇ ਦੀ ਕਿਹੜੀ ਆਵਾਜ਼ ਇਸ ਗੀਤ ਵਿੱਚ ਜੁੜ ਸਕਦੀ ਹੈ?'
    },
    {
      stage:'teen',locale:'en',
      title:'The concert programme',
      goal:'Track the change from music to a chorus of unexpected voices.',
      misconception:'These lines describe only a performance by trained singers.',
      scene:'You design a programme for a concert inspired by this pauri. You leave spaces for instruments, raags and singers. Soon you are out of space.',
      explanation:'There are countless sounds, players and melodies. Then the song of praise takes in figures of justice, deities, people in meditation, the contented, heroes and scholars. Look for both ਗਾਵਹਿ and ਗਾਵਨਿ.',
      exercises:[
        ask('words','Which words put the siddhs in meditation among the singers?','still',
          option('players','ਕੇਤੇ ਵਾਵਣਹਾਰੇ','This is about those playing instruments.'),
          option('still','ਗਾਵਹਿ ਸਿਧ ਸਮਾਧੀ ਅੰਦਰਿ','Stillness and song meet here.')),
        ask('application','Which change to the programme fits the next few lines?','widen',
          option('widen','Leave room for meditators, heroes and readers of the Vedas.','The voices extend well beyond musicians.'),
          option('music','Add more kinds of instruments and leave the singers as they are.','That fits the early soundscape. Who comes in later?'))
      ],
      recall:ask('recall','What do ਗਾਵਹਿ and ਗਾਵਨਿ have in common here?','sing',
        option('tune','Both name a raag.','Raags are mentioned nearer the beginning.'),
        option('sing','Both bring voices into singing.','Watch who takes up the song after each.')),
      reflection:'Whose name would surprise you on the programme?'
    },
    {
      stage:'teen',locale:'hi',
      title:'संगीत सभा का पर्चा',
      goal:'संगीत से अनोखी आवाज़ों तक का बदलाव देखो।',
      misconception:'इन पंक्तियों में सिर्फ़ सीखे हुए गायकों का कार्यक्रम है।',
      scene:'पउड़ी से प्रेरित संगीत सभा का पर्चा बनाना है। साज़, राग और गायकों की जगह छोड़ी। जल्दी ही जगह ख़त्म हो गई।',
      explanation:'अनगिनत धुनें, बजाने वाले और राग हैं। फिर सिफ़त में न्याय से जुड़ी हस्तियाँ, देवता, ध्यान में बैठे लोग, संतोषी, वीर और विद्वान भी हैं। ਗਾਵਹਿ और ਗਾਵਨਿ दोनों देखो।',
      exercises:[
        ask('words','किन बोलों में समाधि में बैठे सिद्ध गा रहे हैं?','still',
          option('still','ਗਾਵਹਿ ਸਿਧ ਸਮਾਧੀ ਅੰਦਰਿ','ठहराव और गीत यहाँ मिलते हैं।'),
          option('players','ਕੇਤੇ ਵਾਵਣਹਾਰੇ','ये साज़ बजाने वाले हैं।')),
        ask('application','अगली पंक्तियों के लिए पर्चे पर क्या बदलोगे?','widen',
          option('music','साज़ और लिखूँ, गायक वही रखूँ।','यह शुरू के संगीत को दिखाएगा। आगे कौन आया?'),
          option('widen','ध्यान करने वालों, वीरों और वेद पढ़ने वालों को जगह दूँ।','आवाज़ें संगीतकारों से बहुत आगे जाती हैं।'))
      ],
      recall:ask('recall','यहाँ ਗਾਵਹਿ और ਗਾਵਨਿ में क्या साझा है?','sing',
        option('sing','दोनों गाने की बात लाते हैं।','देखो हर बार गीत कौन उठाता है।'),
        option('tune','दोनों राग के नाम हैं।','रागों की बात शुरू में आती है।')),
      reflection:'पर्चे पर किसका नाम देखकर हैरानी होगी?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਸੰਗੀਤ ਸਭਾ ਦਾ ਪਰਚਾ',
      goal:'ਸੰਗੀਤ ਤੋਂ ਅਨੋਖੀਆਂ ਆਵਾਜ਼ਾਂ ਤੱਕ ਦਾ ਬਦਲਾਅ ਵੇਖ।',
      misconception:'ਇਨ੍ਹਾਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਸਿਰਫ਼ ਸਿੱਖੇ ਹੋਏ ਗਾਇਕਾਂ ਦਾ ਪ੍ਰੋਗਰਾਮ ਹੈ।',
      scene:'ਪਉੜੀ ਤੋਂ ਪ੍ਰੇਰਿਤ ਸੰਗੀਤ ਸਭਾ ਦਾ ਪਰਚਾ ਬਣਾਉਣਾ ਹੈ। ਸਾਜ਼ਾਂ, ਰਾਗਾਂ ਤੇ ਗਾਇਕਾਂ ਦੀ ਥਾਂ ਛੱਡੀ। ਛੇਤੀ ਹੀ ਥਾਂ ਮੁੱਕ ਗਈ।',
      explanation:'ਅਣਗਿਣਤ ਧੁਨਾਂ, ਵਜਾਉਣ ਵਾਲੇ ਤੇ ਰਾਗ ਹਨ। ਫੇਰ ਸਿਫ਼ਤ ਵਿੱਚ ਨਿਆਂ ਨਾਲ ਜੁੜੀਆਂ ਹਸਤੀਆਂ, ਦੇਵਤੇ, ਧਿਆਨ ਵਿੱਚ ਬੈਠੇ ਲੋਕ, ਸੰਤੋਖੀ, ਵੀਰ ਤੇ ਵਿਦਵਾਨ ਵੀ ਹਨ। ਗਾਵਹਿ ਤੇ ਗਾਵਨਿ ਦੋਵੇਂ ਵੇਖ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲਾਂ ਵਿੱਚ ਸਮਾਧੀ ਵਿੱਚ ਬੈਠੇ ਸਿੱਧ ਗਾ ਰਹੇ ਹਨ?','still',
          option('players','ਕੇਤੇ ਵਾਵਣਹਾਰੇ','ਇਹ ਸਾਜ਼ ਵਜਾਉਣ ਵਾਲੇ ਹਨ।'),
          option('still','ਗਾਵਹਿ ਸਿਧ ਸਮਾਧੀ ਅੰਦਰਿ','ਠਹਿਰਾਅ ਤੇ ਗੀਤ ਇੱਥੇ ਮਿਲਦੇ ਹਨ।')),
        ask('application','ਅਗਲੀਆਂ ਪੰਕਤੀਆਂ ਲਈ ਪਰਚੇ ਉੱਤੇ ਕੀ ਬਦਲੇਂਗਾ?','widen',
          option('widen','ਧਿਆਨ ਕਰਨ ਵਾਲਿਆਂ, ਵੀਰਾਂ ਤੇ ਵੇਦ ਪੜ੍ਹਨ ਵਾਲਿਆਂ ਨੂੰ ਥਾਂ ਦਿਆਂ।','ਆਵਾਜ਼ਾਂ ਸੰਗੀਤਕਾਰਾਂ ਤੋਂ ਬਹੁਤ ਅੱਗੇ ਜਾਂਦੀਆਂ ਹਨ।'),
          option('music','ਸਾਜ਼ ਹੋਰ ਲਿਖਾਂ, ਗਾਇਕ ਉਹੀ ਰੱਖਾਂ।','ਇਹ ਸ਼ੁਰੂ ਦਾ ਸੰਗੀਤ ਵਿਖਾਏਗਾ। ਅੱਗੇ ਕੌਣ ਆਇਆ?'))
      ],
      recall:ask('recall','ਇੱਥੇ ਗਾਵਹਿ ਤੇ ਗਾਵਨਿ ਵਿੱਚ ਕੀ ਸਾਂਝਾ ਹੈ?','sing',
        option('tune','ਦੋਵੇਂ ਰਾਗਾਂ ਦੇ ਨਾਂ ਹਨ।','ਰਾਗਾਂ ਦੀ ਗੱਲ ਸ਼ੁਰੂ ਵਿੱਚ ਆਉਂਦੀ ਹੈ।'),
        option('sing','ਦੋਵੇਂ ਗਾਉਣ ਦੀ ਗੱਲ ਲਿਆਉਂਦੇ ਹਨ।','ਵੇਖ ਹਰ ਵਾਰ ਗੀਤ ਕੌਣ ਚੁੱਕਦਾ ਹੈ।')),
      reflection:'ਪਰਚੇ ਉੱਤੇ ਕਿਹਦਾ ਨਾਂ ਵੇਖ ਕੇ ਹੈਰਾਨੀ ਹੋਵੇਗੀ?'
    },
    {
      stage:'young',locale:'en',
      title:'Pull the camera back',
      goal:'Trace the widening scale of the song.',
      misconception:'The list ends once every kind of person has sung.',
      scene:'Your team is storyboarding a short film. One frame holds a jewel. The next needs room for places of pilgrimage. How far will the camera pull back?',
      explanation:'The pauri sweeps across realms of beauty, jewels, sacred places, mighty figures and forms of life. Whole worlds sustained by the One join the song. The act of singing links very different scales.',
      exercises:[
        ask('words','Which words take the view out to whole worlds?','worlds',
          option('worlds','ਖੰਡ ਮੰਡਲ ਵਰਭੰਡਾ','Regions, spheres and universes fill the view.'),
          option('places','ਅਠਸਠਿ ਤੀਰਥ','The sixty-eight sacred places enter earlier.')),
        ask('reading','What connects the close-up of jewels to that vast view?','sing',
          option('size','Both are described as the same size.','The scale has changed dramatically.'),
          option('sing','Both are pictured singing to their Maker.','Compare ਗਾਵਨਿ ਰਤਨ with ਗਾਵਹਿ ਖੰਡ.'))
      ],
      recall:ask('recall','What has changed since the bathing image in pauri ten?','places',
        option('places','The sacred places themselves are among the singers.','Look for them beside the jewels.'),
        option('number','A different number of sacred places appears.','The word ਅਠਸਠਿ returns.')),
      reflection:'Where would you pause the camera to take in the change of scale?'
    },
    {
      stage:'young',locale:'hi',
      title:'कैमरा पीछे ले जाएँ',
      goal:'गीत के बढ़ते फैलाव को देखें।',
      misconception:'हर तरह का मनुष्य गा ले तो सूची पूरी है।',
      scene:'आपकी टोली छोटी फ़िल्म के दृश्य बना रही है। एक फ़्रेम में रत्न है। अगले में तीर्थों की जगह चाहिए। कैमरा कितनी दूर तक पीछे जाएगा?',
      explanation:'पउड़ी में मन मोहने वाले रूप, रत्न, तीर्थ, बलवान और जीवन के कई रूप आते हैं। प्रभु के सँभाले पूरे ब्रह्मांड गाने लगते हैं। गाने का काम इतने अलग आकारों को जोड़ता है।',
      exercises:[
        ask('words','कौन से बोल पूरे ब्रह्मांड तक ले जाते हैं?','worlds',
          option('places','ਅਠਸਠਿ ਤੀਰਥ','अड़सठ तीर्थ पहले आए।'),
          option('worlds','ਖੰਡ ਮੰਡਲ ਵਰਭੰਡਾ','खंड, मंडल और ब्रह्मांड दृश्य में भर गए।')),
        ask('reading','रत्न के पास से लिए दृश्य को इतने फैलाव से क्या जोड़ता है?','sing',
          option('sing','दोनों अपने रचने वाले की सिफ़त गा रहे हैं।','ਗਾਵਨਿ ਰਤਨ और ਗਾਵਹਿ ਖੰਡ मिलाकर देखें।'),
          option('size','दोनों का आकार एक बताया गया है।','आकार तो बहुत बदल गया।'))
      ],
      recall:ask('recall','दसवीं पउड़ी के स्नान वाले चित्र से क्या बदला?','places',
        option('number','तीर्थों की संख्या बदल गई।','ਅਠਸਠਿ फिर आया है।'),
        option('places','तीर्थ ख़ुद गाने वालों में हैं।','रत्नों के साथ उन्हें ढूँढ़ें।')),
      reflection:'फैलाव का फ़र्क़ समझने के लिए कैमरा कहाँ रोकेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਕੈਮਰਾ ਪਿੱਛੇ ਲੈ ਜਾਓ',
      goal:'ਗੀਤ ਦਾ ਵਧਦਾ ਪਸਾਰਾ ਵੇਖੋ।',
      misconception:'ਹਰ ਕਿਸਮ ਦਾ ਮਨੁੱਖ ਗਾ ਲਵੇ ਤਾਂ ਸੂਚੀ ਪੂਰੀ ਹੈ।',
      scene:'ਤੁਹਾਡੀ ਟੋਲੀ ਨਿੱਕੀ ਫ਼ਿਲਮ ਦੇ ਦ੍ਰਿਸ਼ ਬਣਾ ਰਹੀ ਹੈ। ਇੱਕ ਫ਼ਰੇਮ ਵਿੱਚ ਰਤਨ ਹੈ। ਅਗਲੇ ਵਿੱਚ ਤੀਰਥਾਂ ਦੀ ਥਾਂ ਚਾਹੀਦੀ ਹੈ। ਕੈਮਰਾ ਕਿੰਨੀ ਦੂਰ ਪਿੱਛੇ ਜਾਵੇਗਾ?',
      explanation:'ਪਉੜੀ ਵਿੱਚ ਮਨ ਮੋਹਣ ਵਾਲੇ ਰੂਪ, ਰਤਨ, ਤੀਰਥ, ਬਲਵਾਨ ਤੇ ਜੀਵਨ ਦੇ ਕਈ ਰੂਪ ਆਉਂਦੇ ਹਨ। ਪ੍ਰਭੂ ਦੇ ਸੰਭਾਲੇ ਸਾਰੇ ਬ੍ਰਹਿਮੰਡ ਗਾਉਣ ਲੱਗਦੇ ਹਨ। ਗਾਉਣ ਦਾ ਕੰਮ ਇੰਨੇ ਵੱਖਰੇ ਆਕਾਰਾਂ ਨੂੰ ਜੋੜਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਸਾਰੇ ਬ੍ਰਹਿਮੰਡ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ?','worlds',
          option('worlds','ਖੰਡ ਮੰਡਲ ਵਰਭੰਡਾ','ਖੰਡ, ਮੰਡਲ ਤੇ ਬ੍ਰਹਿਮੰਡ ਦ੍ਰਿਸ਼ ਵਿੱਚ ਭਰ ਗਏ।'),
          option('places','ਅਠਸਠਿ ਤੀਰਥ','ਅਠਾਹਠ ਤੀਰਥ ਪਹਿਲਾਂ ਆਏ।')),
        ask('reading','ਰਤਨ ਦੇ ਨੇੜਿਓਂ ਲਏ ਦ੍ਰਿਸ਼ ਨੂੰ ਇੰਨੇ ਪਸਾਰੇ ਨਾਲ ਕੀ ਜੋੜਦਾ ਹੈ?','sing',
          option('size','ਦੋਹਾਂ ਦਾ ਆਕਾਰ ਇੱਕ ਦੱਸਿਆ ਹੈ।','ਆਕਾਰ ਤਾਂ ਬਹੁਤ ਬਦਲ ਗਿਆ।'),
          option('sing','ਦੋਵੇਂ ਆਪਣੇ ਰਚਣ ਵਾਲੇ ਦੀ ਸਿਫ਼ਤ ਗਾ ਰਹੇ ਹਨ।','ਗਾਵਨਿ ਰਤਨ ਤੇ ਗਾਵਹਿ ਖੰਡ ਮਿਲਾ ਕੇ ਵੇਖੋ।'))
      ],
      recall:ask('recall','ਦਸਵੀਂ ਪਉੜੀ ਦੇ ਇਸ਼ਨਾਨ ਵਾਲੇ ਚਿੱਤਰ ਤੋਂ ਕੀ ਬਦਲਿਆ?','places',
        option('places','ਤੀਰਥ ਆਪ ਗਾਉਣ ਵਾਲਿਆਂ ਵਿੱਚ ਹਨ।','ਰਤਨਾਂ ਨਾਲ ਉਨ੍ਹਾਂ ਨੂੰ ਲੱਭੋ।'),
        option('number','ਤੀਰਥਾਂ ਦੀ ਗਿਣਤੀ ਬਦਲ ਗਈ।','ਅਠਸਠਿ ਫੇਰ ਆਇਆ ਹੈ।')),
      reflection:'ਪਸਾਰੇ ਦਾ ਫ਼ਰਕ ਸਮਝਣ ਲਈ ਕੈਮਰਾ ਕਿੱਥੇ ਰੋਕੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The names I cannot recall',
      goal:'Read the admission that the list of singers remains open.',
      misconception:'Silence about a voice means that voice is excluded.',
      scene:'You are thanking people after a gathering. Midway through the list you realise how many helped out of sight. The names you know are only a beginning.',
      explanation:'After whole worlds sing, the pauri turns to devotees steeped in love who please the One. Then comes a tender admission. So many other singers do not even come to mind. The limit belongs to the speaker’s reach.',
      exercises:[
        ask('words','Where is that limit acknowledged?','mind',
          option('devotees','ਰਤੇ ਤੇਰੇ ਭਗਤ ਰਸਾਲੇ','This describes the devotion of those singing.'),
          option('mind','ਸੇ ਮੈ ਚਿਤਿ ਨ ਆਵਨਿ','The speaker cannot call all the others to mind.')),
        ask('reading','What follows from that admission?','open',
          option('open','The song extends beyond the names already given.','ਹੋਰਿ ਕੇਤੇ leaves room for many more.'),
          option('closed','The named singers form the complete company.','Read on past the description of devotees.'))
      ],
      recall:ask('recall','Whose remembered voices immediately precede the admission?','devotees',
        option('scholars','Scholars reading the Vedas','They sing earlier in the passage.'),
        option('devotees','Devotees steeped in love','The image draws close after the sweep of worlds.')),
      reflection:'Whose quiet contribution has stayed with you long after an event?'
    },
    {
      stage:'adult',locale:'hi',
      title:'जिनके नाम याद नहीं आते',
      goal:'समझें कि गाने वालों की सूची खुली कैसे रहती है।',
      misconception:'किसी का नाम नहीं आया तो वह बाहर है।',
      scene:'समागम के बाद आप धन्यवाद दे रहे हैं। बीच में याद आता है कि कितनों ने पर्दे के पीछे काम किया। जिनके नाम पता हैं वे तो शुरुआत हैं।',
      explanation:'पूरे ब्रह्मांड के गाने के बाद पउड़ी प्रभु को भाने वाले प्रेम में रंगे भक्तों पर आती है। फिर बड़ी विनम्रता से बात कही गई है। कितने और गाते हैं जो मन में भी नहीं आते। हद कहने वाले की पहुँच की है।',
      exercises:[
        ask('words','यह हद कहाँ मानी गई?','mind',
          option('mind','ਸੇ ਮੈ ਚਿਤਿ ਨ ਆਵਨਿ','कहने वाले को सभी याद नहीं आते।'),
          option('devotees','ਰਤੇ ਤੇਰੇ ਭਗਤ ਰਸਾਲੇ','यह गाने वालों की भक्ति का वर्णन है।')),
        ask('reading','इससे क्या समझ आता है?','open',
          option('closed','जिनके नाम आए वही सारे गायक हैं।','भक्तों के ज़िक्र से आगे पढ़ें।'),
          option('open','गीत कहे गए नामों से आगे जाता है।','ਹੋਰਿ ਕੇਤੇ में और कितनों की जगह है।'))
      ],
      recall:ask('recall','इस बात से ठीक पहले किनकी आवाज़ का ज़िक्र है?','devotees',
        option('devotees','प्रेम में रंगे भक्त।','ब्रह्मांड के फैलाव के बाद चित्र पास आता है।'),
        option('scholars','वेद पढ़ने वाले विद्वान।','वे पहले गाते हैं।')),
      reflection:'कार्यक्रम बीतने पर भी किसकी अनदेखी सेवा याद रही?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਜਿਨ੍ਹਾਂ ਦੇ ਨਾਂ ਚੇਤੇ ਨਹੀਂ ਆਉਂਦੇ',
      goal:'ਸਮਝੋ ਕਿ ਗਾਉਣ ਵਾਲਿਆਂ ਦੀ ਸੂਚੀ ਖੁੱਲ੍ਹੀ ਕਿਵੇਂ ਰਹਿੰਦੀ ਹੈ।',
      misconception:'ਕਿਸੇ ਦਾ ਨਾਂ ਨਹੀਂ ਆਇਆ ਤਾਂ ਉਹ ਬਾਹਰ ਹੈ।',
      scene:'ਸਮਾਗਮ ਮਗਰੋਂ ਤੁਸੀਂ ਧੰਨਵਾਦ ਕਰ ਰਹੇ ਹੋ। ਵਿਚਾਲੇ ਚੇਤੇ ਆਉਂਦਾ ਹੈ ਕਿ ਕਿੰਨਿਆਂ ਨੇ ਪਰਦੇ ਪਿੱਛੇ ਕੰਮ ਕੀਤਾ। ਜਿਨ੍ਹਾਂ ਦੇ ਨਾਂ ਪਤਾ ਹਨ ਉਹ ਤਾਂ ਸ਼ੁਰੂਆਤ ਹਨ।',
      explanation:'ਸਾਰੇ ਬ੍ਰਹਿਮੰਡ ਦੇ ਗਾਉਣ ਮਗਰੋਂ ਪਉੜੀ ਪ੍ਰਭੂ ਨੂੰ ਭਾਉਣ ਵਾਲੇ ਪਿਆਰ ਵਿੱਚ ਰੰਗੇ ਭਗਤਾਂ ਵੱਲ ਆਉਂਦੀ ਹੈ। ਫੇਰ ਬੜੀ ਨਿਮਰਤਾ ਨਾਲ ਗੱਲ ਆਖੀ ਹੈ। ਕਿੰਨੇ ਹੋਰ ਗਾਉਂਦੇ ਹਨ ਜੋ ਚਿੱਤ ਵਿੱਚ ਵੀ ਨਹੀਂ ਆਉਂਦੇ। ਹੱਦ ਆਖਣ ਵਾਲੇ ਦੀ ਪਹੁੰਚ ਦੀ ਹੈ।',
      exercises:[
        ask('words','ਇਹ ਹੱਦ ਕਿੱਥੇ ਮੰਨੀ ਗਈ?','mind',
          option('devotees','ਰਤੇ ਤੇਰੇ ਭਗਤ ਰਸਾਲੇ','ਇਹ ਗਾਉਣ ਵਾਲਿਆਂ ਦੀ ਭਗਤੀ ਦਾ ਵਰਣਨ ਹੈ।'),
          option('mind','ਸੇ ਮੈ ਚਿਤਿ ਨ ਆਵਨਿ','ਆਖਣ ਵਾਲੇ ਨੂੰ ਸਾਰੇ ਚੇਤੇ ਨਹੀਂ ਆਉਂਦੇ।')),
        ask('reading','ਇਸ ਤੋਂ ਕੀ ਸਮਝ ਆਉਂਦੀ ਹੈ?','open',
          option('open','ਗੀਤ ਦੱਸੇ ਗਏ ਨਾਵਾਂ ਤੋਂ ਅੱਗੇ ਜਾਂਦਾ ਹੈ।','ਹੋਰਿ ਕੇਤੇ ਵਿੱਚ ਹੋਰ ਕਿੰਨਿਆਂ ਦੀ ਥਾਂ ਹੈ।'),
          option('closed','ਜਿਨ੍ਹਾਂ ਦੇ ਨਾਂ ਆਏ ਉਹੀ ਸਾਰੇ ਗਾਇਕ ਹਨ।','ਭਗਤਾਂ ਦੇ ਜ਼ਿਕਰ ਤੋਂ ਅੱਗੇ ਪੜ੍ਹੋ।'))
      ],
      recall:ask('recall','ਇਸ ਗੱਲ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕਿਨ੍ਹਾਂ ਦੀ ਆਵਾਜ਼ ਦਾ ਜ਼ਿਕਰ ਹੈ?','devotees',
        option('scholars','ਵੇਦ ਪੜ੍ਹਨ ਵਾਲੇ ਵਿਦਵਾਨ।','ਉਹ ਪਹਿਲਾਂ ਗਾਉਂਦੇ ਹਨ।'),
        option('devotees','ਪਿਆਰ ਵਿੱਚ ਰੰਗੇ ਭਗਤ।','ਬ੍ਰਹਿਮੰਡ ਦੇ ਪਸਾਰੇ ਮਗਰੋਂ ਚਿੱਤਰ ਨੇੜੇ ਆਉਂਦਾ ਹੈ।')),
      reflection:'ਸਮਾਗਮ ਲੰਘਣ ਮਗਰੋਂ ਵੀ ਕਿਹਦੀ ਅਣਦਿਸਦੀ ਸੇਵਾ ਚੇਤੇ ਰਹੀ?'
    }
  ]
};
