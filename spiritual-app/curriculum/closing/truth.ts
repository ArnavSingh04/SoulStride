import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const truth:Objective = {
  id:'japji.37', order:37.5, passageId:'japji.37',
  lineIds:['jp.364','jp.365','jp.366','jp.367','jp.368','jp.369','jp.370','jp.371'],
  author:'Guru Nanak Dev Ji', ang:8, prerequisites:['japji.37.grace'],
  quote:`ਸਚ ਖੰਡਿ ਵਸੈ ਨਿਰੰਕਾਰੁ ॥
ਕਰਿ ਕਰਿ ਵੇਖੈ ਨਦਰਿ ਨਿਹਾਲ ॥
ਤਿਥੈ ਖੰਡ ਮੰਡਲ ਵਰਭੰਡ ॥
ਜੇ ਕੋ ਕਥੈ ਤ ਅੰਤ ਨ ਅੰਤ ॥
ਤਿਥੈ ਲੋਅ ਲੋਅ ਆਕਾਰ ॥
ਜਿਵ ਜਿਵ ਹੁਕਮੁ ਤਿਵੈ ਤਿਵ ਕਾਰ ॥
ਵੇਖੈ ਵਿਗਸੈ ਕਰਿ ਵੀਚਾਰੁ ॥
ਨਾਨਕ ਕਥਨਾ ਕਰੜਾ ਸਾਰੁ ॥੩੭॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'What shape would you draw?',
      goal:'Recognise the word for the Formless One.',
      misconception:'Every word here must belong to a shape I can draw.',
      scene:'You draw a circle for a planet and a crescent for the moon. Someone asks you to draw the One who made them. Would a bigger circle do?',
      explanation:'In Sach Khand, the realm of truth, Guru Nanak Dev Ji speaks of ਨਿਰੰਕਾਰੁ, the One without a shape. There are so many worlds and shapes in the creation!',
      exercises:[
        ask('words','Which word points to the One without a shape?','formless',
          option('formless','ਨਿਰੰਕਾਰੁ','Find it in the line about Sach Khand.'),
          option('shape','ਆਕਾਰ','This points to the shapes we see.')),
        ask('reading','What can the biggest circle on the page show?','world',
          option('one','The exact shape of the One.','A bigger circle is still a shape.'),
          option('world','Another world in the picture.','There is room for many worlds.'))
      ],
      recall:ask('recall','Which realm did we read about with ਨਿਰੰਕਾਰੁ?','truth',
        option('truth','Sach Khand, the realm of truth.','ਸਚ ਖੰਡਿ opens this part.'),
        option('grace','Karam Khand, the realm of grace.','We read about strength there just before.')),
      reflection:'Which shape in the world do you most like to draw?'
    },
    {
      stage:'child',locale:'hi',
      title:'कौन सा आकार बनाओगे?',
      goal:'बिना आकार वाले प्रभु का शब्द पहचानो।',
      misconception:'यहाँ हर शब्द का आकार बना सकता हूँ।',
      scene:'ग्रह के लिए गोला बनाया और चाँद के लिए पतली सी चाप। किसी ने कहा कि बनाने वाले प्रभु का भी चित्र बनाओ। क्या बड़ा गोला चलेगा?',
      explanation:'सच खंड यानी सच के क्षेत्र में गुरु नानक देव जी ਨਿਰੰਕਾਰੁ की बात करते हैं। प्रभु का अपना कोई आकार नहीं। उसकी रचना में कितने लोक और आकार हैं!',
      exercises:[
        ask('words','कौन सा शब्द बिना आकार वाले प्रभु को बताता है?','formless',
          option('shape','ਆਕਾਰ','यह दिखने वाले रूपों की बात है।'),
          option('formless','ਨਿਰੰਕਾਰੁ','सच खंड वाली पंक्ति में ढूँढ़ो।')),
        ask('reading','पन्ने का सबसे बड़ा गोला क्या दिखा सकता है?','world',
          option('world','चित्र में एक और दुनिया।','कई दुनियाओं की जगह है।'),
          option('one','प्रभु का सही आकार।','बड़ा गोला भी तो एक आकार है।'))
      ],
      recall:ask('recall','ਨਿਰੰਕਾਰੁ के साथ कौन सा खंड पढ़ा?','truth',
        option('grace','करम खंड, कृपा का क्षेत्र।','इससे पहले वहाँ बल की बात थी।'),
        option('truth','सच खंड, सच का क्षेत्र।','ਸਚ ਖੰਡਿ इस हिस्से की शुरुआत है।')),
      reflection:'दुनिया में किस आकार का चित्र बनाना सबसे अच्छा लगता है?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਕਿਹੜਾ ਆਕਾਰ ਬਣਾਏਂਗਾ?',
      goal:'ਬਿਨਾਂ ਆਕਾਰ ਵਾਲੇ ਪ੍ਰਭੂ ਦਾ ਸ਼ਬਦ ਪਛਾਣ।',
      misconception:'ਇੱਥੇ ਹਰ ਸ਼ਬਦ ਦਾ ਆਕਾਰ ਬਣਾ ਸਕਦਾ ਹਾਂ।',
      scene:'ਗ੍ਰਹਿ ਲਈ ਗੋਲਾ ਬਣਾਇਆ ਤੇ ਚੰਦ ਲਈ ਪਤਲੀ ਜਿਹੀ ਫਾੜੀ। ਕਿਸੇ ਆਖਿਆ ਕਿ ਬਣਾਉਣ ਵਾਲੇ ਪ੍ਰਭੂ ਦਾ ਵੀ ਚਿੱਤਰ ਬਣਾ। ਕੀ ਵੱਡਾ ਗੋਲਾ ਚੱਲੇਗਾ?',
      explanation:'ਸਚ ਖੰਡ ਯਾਨੀ ਸੱਚ ਦੇ ਖੇਤਰ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨਿਰੰਕਾਰੁ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਪ੍ਰਭੂ ਦਾ ਆਪਣਾ ਕੋਈ ਆਕਾਰ ਨਹੀਂ। ਉਹਦੀ ਰਚਨਾ ਵਿੱਚ ਕਿੰਨੇ ਜਹਾਨ ਤੇ ਆਕਾਰ ਹਨ!',
      exercises:[
        ask('words','ਕਿਹੜਾ ਸ਼ਬਦ ਬਿਨਾਂ ਆਕਾਰ ਵਾਲੇ ਪ੍ਰਭੂ ਨੂੰ ਦੱਸਦਾ ਹੈ?','formless',
          option('formless','ਨਿਰੰਕਾਰੁ','ਸਚ ਖੰਡ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਲੱਭ।'),
          option('shape','ਆਕਾਰ','ਇਹ ਦਿਸਦੇ ਰੂਪਾਂ ਦੀ ਗੱਲ ਹੈ।')),
        ask('reading','ਸਫ਼ੇ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਗੋਲਾ ਕੀ ਵਿਖਾ ਸਕਦਾ ਹੈ?','world',
          option('one','ਪ੍ਰਭੂ ਦਾ ਠੀਕ ਆਕਾਰ।','ਵੱਡਾ ਗੋਲਾ ਵੀ ਤਾਂ ਇੱਕ ਆਕਾਰ ਹੈ।'),
          option('world','ਚਿੱਤਰ ਵਿੱਚ ਇੱਕ ਹੋਰ ਦੁਨੀਆ।','ਕਈ ਦੁਨੀਆਵਾਂ ਦੀ ਥਾਂ ਹੈ।'))
      ],
      recall:ask('recall','ਨਿਰੰਕਾਰੁ ਨਾਲ ਕਿਹੜਾ ਖੰਡ ਪੜ੍ਹਿਆ?','truth',
        option('truth','ਸਚ ਖੰਡ, ਸੱਚ ਦਾ ਖੇਤਰ।','ਸਚ ਖੰਡਿ ਇਸ ਹਿੱਸੇ ਦੀ ਸ਼ੁਰੂਆਤ ਹੈ।'),
        option('grace','ਕਰਮ ਖੰਡ, ਬਖ਼ਸ਼ਿਸ਼ ਦਾ ਖੇਤਰ।','ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਉੱਥੇ ਬਲ ਦੀ ਗੱਲ ਸੀ।')),
      reflection:'ਦੁਨੀਆ ਵਿੱਚ ਕਿਹੜੇ ਆਕਾਰ ਦਾ ਚਿੱਤਰ ਬਣਾਉਣਾ ਸਭ ਤੋਂ ਚੰਗਾ ਲੱਗਦਾ ਹੈ?'
    },
    {
      stage:'teen',locale:'en',
      title:'The map that keeps unfolding',
      goal:'Hear how repetition stretches the picture of creation.',
      misconception:'The list gives a final count of worlds.',
      scene:'A friend sends you a sky map. Every time you zoom in, more lights appear. You try to fit them all on one screenshot.',
      explanation:'Regions, spheres and universes come into view. Then ਅੰਤ returns twice in one short line. Try following the very next line. Worlds keep coming, and even the word for world repeats.',
      exercises:[
        ask('words','Which phrase repeats the word for world?','worlds',
          option('action','ਜਿਵ ਜਿਵ','This repetition belongs to the line on Hukam.'),
          option('worlds','ਲੋਅ ਲੋਅ','Read it after the doubled ਅੰਤ.')),
        ask('reading','Why put the two repetitions so close?','more',
          option('more','Just when we look for an end, more worlds appear.','The sound carries us beyond any final count.'),
          option('two','To say there are exactly two worlds.','Look back at the range of the preceding list.'))
      ],
      recall:ask('recall','Which earlier pauri began with repeated ਅੰਤੁ?','limits',
        option('song','The doorway and its singers in twenty-seven.','That begins with a question about a door.'),
        option('limits','The search for a limit in twenty-four.','The old question returns among whole worlds.')),
      reflection:'When did looking more closely make something seem bigger?'
    },
    {
      stage:'teen',locale:'hi',
      title:'खुलता ही जाता नक़्शा',
      goal:'सुनो कि दोहराव से रचना का चित्र कैसे फैलता है।',
      misconception:'सूची में सारे लोकों की आख़िरी गिनती है।',
      scene:'दोस्त ने आसमान का नक़्शा भेजा। जितना पास से देखो उतनी और रोशनियाँ दिखती हैं। तुम सबको एक तस्वीर में लेना चाहते हो।',
      explanation:'खंड, मंडल और ब्रह्मांड आते हैं। फिर एक छोटी पंक्ति में ਅੰਤ दो बार है। अगली पंक्ति के साथ चलो। आगे और भी लोक दिखते हैं। लोक के लिए आया शब्द भी दो बार है।',
      exercises:[
        ask('words','कहाँ लोक का शब्द दोहराया है?','worlds',
          option('worlds','ਲੋਅ ਲੋਅ','दो बार आए ਅੰਤ के बाद पढ़ो।'),
          option('action','ਜਿਵ ਜਿਵ','यह दोहराव हुक्म वाली पंक्ति में है।')),
        ask('reading','दोनों दोहराव इतने पास क्यों?','more',
          option('two','बताते हैं कि ठीक दो लोक हैं।','पहले की सूची का फैलाव देखो।'),
          option('more','अंत ढूँढ़ते ही और लोक दिखने लगते हैं।','ध्वनि आख़िरी गिनती से आगे ले जाती है।'))
      ],
      recall:ask('recall','पहले कौन सी पउड़ी बार-बार ਅੰਤੁ से शुरू हुई थी?','limits',
        option('limits','चौबीसवीं में सीमा की खोज।','लोकों के बीच वही सवाल लौटता है।'),
        option('song','सत्ताईसवीं का दरवाज़ा और गायक।','वह दर के सवाल से शुरू हुई।')),
      reflection:'पास से देखने पर कब कोई चीज़ और बड़ी लगी?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਖੁੱਲ੍ਹਦਾ ਹੀ ਜਾਂਦਾ ਨਕਸ਼ਾ',
      goal:'ਸੁਣ ਕਿ ਦੁਹਰਾਅ ਨਾਲ ਰਚਨਾ ਦਾ ਚਿੱਤਰ ਕਿਵੇਂ ਫੈਲਦਾ ਹੈ।',
      misconception:'ਸੂਚੀ ਵਿੱਚ ਸਾਰੇ ਜਹਾਨਾਂ ਦੀ ਅਖ਼ੀਰਲੀ ਗਿਣਤੀ ਹੈ।',
      scene:'ਮਿੱਤਰ ਨੇ ਅਸਮਾਨ ਦਾ ਨਕਸ਼ਾ ਭੇਜਿਆ। ਜਿੰਨਾ ਨੇੜਿਓਂ ਵੇਖੋ ਓਨੀਆਂ ਹੋਰ ਰੋਸ਼ਨੀਆਂ ਦਿਸਦੀਆਂ ਹਨ। ਤੂੰ ਸਾਰੀਆਂ ਨੂੰ ਇੱਕ ਤਸਵੀਰ ਵਿੱਚ ਲੈਣਾ ਚਾਹੁੰਦਾ ਹੈਂ।',
      explanation:'ਖੰਡ, ਮੰਡਲ ਤੇ ਬ੍ਰਹਿਮੰਡ ਆਉਂਦੇ ਹਨ। ਫੇਰ ਇੱਕ ਨਿੱਕੀ ਪੰਕਤੀ ਵਿੱਚ ਅੰਤ ਦੋ ਵਾਰ ਹੈ। ਅਗਲੀ ਪੰਕਤੀ ਨਾਲ ਤੁਰ। ਅੱਗੇ ਹੋਰ ਜਹਾਨ ਦਿਸਦੇ ਹਨ। ਜਹਾਨ ਲਈ ਵਰਤਿਆ ਸ਼ਬਦ ਵੀ ਦੋ ਵਾਰ ਆਉਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲਾਂ ਵਿੱਚ ਜਹਾਨ ਲਈ ਵਰਤਿਆ ਸ਼ਬਦ ਦੁਹਰਾਇਆ ਹੈ?','worlds',
          option('action','ਜਿਵ ਜਿਵ','ਇਹ ਦੁਹਰਾਅ ਹੁਕਮ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਹੈ।'),
          option('worlds','ਲੋਅ ਲੋਅ','ਦੋ ਵਾਰ ਆਏ ਅੰਤ ਮਗਰੋਂ ਪੜ੍ਹ।')),
        ask('reading','ਦੋਵੇਂ ਦੁਹਰਾਅ ਇੰਨੇ ਨੇੜੇ ਕਿਉਂ?','more',
          option('more','ਅੰਤ ਲੱਭਦਿਆਂ ਹੀ ਹੋਰ ਜਹਾਨ ਦਿਸਣ ਲੱਗਦੇ ਹਨ।','ਧੁਨ ਅਖ਼ੀਰਲੀ ਗਿਣਤੀ ਤੋਂ ਅੱਗੇ ਲੈ ਜਾਂਦੀ ਹੈ।'),
          option('two','ਦੱਸਦੇ ਹਨ ਕਿ ਪੂਰੇ ਦੋ ਜਹਾਨ ਹਨ।','ਪਹਿਲਾਂ ਦੀ ਸੂਚੀ ਦਾ ਪਸਾਰਾ ਵੇਖ।'))
      ],
      recall:ask('recall','ਪਹਿਲਾਂ ਕਿਹੜੀ ਪਉੜੀ ਵਾਰ-ਵਾਰ ਅੰਤੁ ਨਾਲ ਸ਼ੁਰੂ ਹੋਈ ਸੀ?','limits',
        option('song','ਸਤਾਈਵੀਂ ਦਾ ਦਰਵਾਜ਼ਾ ਤੇ ਗਾਇਕ।','ਉਹ ਦਰ ਦੇ ਸਵਾਲ ਨਾਲ ਸ਼ੁਰੂ ਹੋਈ।'),
        option('limits','ਚੌਵੀਵੀਂ ਵਿੱਚ ਹੱਦ ਦੀ ਭਾਲ।','ਜਹਾਨਾਂ ਵਿਚਕਾਰ ਉਹੀ ਸਵਾਲ ਮੁੜਦਾ ਹੈ।')),
      reflection:'ਨੇੜਿਓਂ ਵੇਖਣ ਉੱਤੇ ਕਦੋਂ ਕੋਈ ਚੀਜ਼ ਹੋਰ ਵੱਡੀ ਲੱਗੀ?'
    },
    {
      stage:'young',locale:'en',
      title:'Two halves of a line',
      goal:'Hear the relationship between Hukam and action.',
      misconception:'The language of Hukam leaves no place for action.',
      scene:'One person in your reading group says, “If everything is within Hukam, why talk about doing anything?” You divide a line in two and take a half each.',
      explanation:'In the realm of truth the pauri takes in worlds of many forms. Listen to the answering rhythm of ਜਿਵ ਜਿਵ and ਤਿਵੈ ਤਿਵ. What happens in creation follows Hukam, the divine order. The line brings Hukam and action together.',
      exercises:[
        ask('words','Which words answer ਜਿਵ ਜਿਵ ਹੁਕਮੁ?','action',
          option('action','ਤਿਵੈ ਤਿਵ ਕਾਰ','The second half answers with activity.'),
          option('world','ਲੋਅ ਲੋਅ ਆਕਾਰ','This is the picture of forms just before.')),
        ask('reading','What happens if you stop at ਹੁਕਮੁ?','half',
          option('all','The thought is complete.','Try listening for the answering rhythm.'),
          option('half','You lose the part about what is done.','ਕਾਰ gives the second half its weight.'))
      ],
      recall:ask('recall','Which earlier question does this help revisit?','walk',
        option('walk','How might I walk in Hukam?','Pauri one already brought Hukam into the language of walking.'),
        option('how','How many instruments play?','That belongs to the doorway and song.')),
      reflection:'Where do you notice yourself waiting when there is still something to do?'
    },
    {
      stage:'young',locale:'hi',
      title:'एक पंक्ति के दो हिस्से',
      goal:'हुक्म और काम का संबंध सुनें।',
      misconception:'हुक्म की बात में काम करने की जगह नहीं।',
      scene:'साथ पढ़ते हुए किसी ने कहा, “सब हुक्म में है तो कुछ करने की बात क्यों?” आप एक पंक्ति आधी-आधी बाँटकर पढ़ते हैं।',
      explanation:'सच खंड में कई लोक और रूप आते हैं। ਜਿਵ ਜਿਵ और ਤਿਵੈ ਤਿਵ की जवाब देती लय सुनें। जैसा प्रभु का हुक्म वैसा काम। पंक्ति हुक्म और काम को साथ रखती है।',
      exercises:[
        ask('words','ਜਿਵ ਜਿਵ ਹੁਕਮੁ का जवाब किन बोलों में है?','action',
          option('world','ਲੋਅ ਲੋਅ ਆਕਾਰ','यह पहले वाली पंक्ति के रूपों का चित्र है।'),
          option('action','ਤਿਵੈ ਤਿਵ ਕਾਰ','दूसरे हिस्से में काम के साथ जवाब आया।')),
        ask('reading','ਹੁਕਮੁ पर रुकने से क्या होगा?','half',
          option('half','काम वाला हिस्सा छूट जाएगा।','ਕਾਰ दूसरे हिस्से को वज़न देता है।'),
          option('all','बात पूरी हो जाएगी।','जवाब देती लय सुनकर देखें।'))
      ],
      recall:ask('recall','पहले का कौन सा सवाल यहाँ फिर सोच सकते हैं?','walk',
        option('how','कितने साज़ बजते हैं?','यह दर और गीत की बात है।'),
        option('walk','हुक्म में कैसे चलूँ?','पहली पउड़ी में ही हुक्म के साथ चलना आया था।')),
      reflection:'कहाँ आप इंतज़ार करते हैं जबकि अभी कुछ कर सकते हैं?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਇੱਕ ਪੰਕਤੀ ਦੇ ਦੋ ਹਿੱਸੇ',
      goal:'ਹੁਕਮ ਤੇ ਕਾਰ ਦਾ ਰਿਸ਼ਤਾ ਸੁਣੋ।',
      misconception:'ਹੁਕਮ ਦੀ ਗੱਲ ਵਿੱਚ ਕੰਮ ਕਰਨ ਦੀ ਥਾਂ ਨਹੀਂ।',
      scene:'ਨਾਲ ਪੜ੍ਹਦਿਆਂ ਕਿਸੇ ਆਖਿਆ, “ਸਭ ਹੁਕਮ ਵਿੱਚ ਹੈ ਤਾਂ ਕੁਝ ਕਰਨ ਦੀ ਗੱਲ ਕਿਉਂ?” ਤੁਸੀਂ ਇੱਕ ਪੰਕਤੀ ਅੱਧੀ-ਅੱਧੀ ਵੰਡ ਕੇ ਪੜ੍ਹਦੇ ਹੋ।',
      explanation:'ਸਚ ਖੰਡ ਵਿੱਚ ਕਈ ਜਹਾਨ ਤੇ ਰੂਪ ਆਉਂਦੇ ਹਨ। ਜਿਵ ਜਿਵ ਤੇ ਤਿਵੈ ਤਿਵ ਦੀ ਜਵਾਬ ਦਿੰਦੀ ਲੈਅ ਸੁਣੋ। ਜਿਹੋ ਜਿਹਾ ਪ੍ਰਭੂ ਦਾ ਹੁਕਮ ਉਹੋ ਜਿਹੀ ਕਾਰ। ਪੰਕਤੀ ਹੁਕਮ ਤੇ ਕਾਰ ਨੂੰ ਇਕੱਠੇ ਰੱਖਦੀ ਹੈ।',
      exercises:[
        ask('words','ਜਿਵ ਜਿਵ ਹੁਕਮੁ ਦਾ ਜਵਾਬ ਕਿਹੜੇ ਬੋਲਾਂ ਵਿੱਚ ਹੈ?','action',
          option('action','ਤਿਵੈ ਤਿਵ ਕਾਰ','ਦੂਜੇ ਹਿੱਸੇ ਵਿੱਚ ਕਾਰ ਨਾਲ ਜਵਾਬ ਆਇਆ।'),
          option('world','ਲੋਅ ਲੋਅ ਆਕਾਰ','ਇਹ ਪਹਿਲਾਂ ਵਾਲੀ ਪੰਕਤੀ ਦੇ ਰੂਪਾਂ ਦਾ ਚਿੱਤਰ ਹੈ।')),
        ask('reading','ਹੁਕਮੁ ਉੱਤੇ ਰੁਕਣ ਨਾਲ ਕੀ ਹੋਵੇਗਾ?','half',
          option('all','ਗੱਲ ਪੂਰੀ ਹੋ ਜਾਵੇਗੀ।','ਜਵਾਬ ਦਿੰਦੀ ਲੈਅ ਸੁਣ ਕੇ ਵੇਖੋ।'),
          option('half','ਕਾਰ ਵਾਲਾ ਹਿੱਸਾ ਰਹਿ ਜਾਵੇਗਾ।','ਕਾਰ ਦੂਜੇ ਹਿੱਸੇ ਨੂੰ ਭਾਰ ਦਿੰਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਪਹਿਲਾਂ ਦਾ ਕਿਹੜਾ ਸਵਾਲ ਇੱਥੇ ਮੁੜ ਸੋਚ ਸਕਦੇ ਹਾਂ?','walk',
        option('walk','ਹੁਕਮ ਵਿੱਚ ਕਿਵੇਂ ਤੁਰਾਂ?','ਪਹਿਲੀ ਪਉੜੀ ਵਿੱਚ ਹੀ ਹੁਕਮ ਨਾਲ ਤੁਰਨਾ ਆਇਆ ਸੀ।'),
        option('how','ਕਿੰਨੇ ਸਾਜ਼ ਵੱਜਦੇ ਹਨ?','ਇਹ ਦਰ ਤੇ ਗੀਤ ਦੀ ਗੱਲ ਹੈ।')),
      reflection:'ਕਿੱਥੇ ਤੁਸੀਂ ਉਡੀਕ ਕਰਦੇ ਹੋ ਜਦੋਂ ਅਜੇ ਕੁਝ ਕਰ ਸਕਦੇ ਹੋ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The gaze that returns',
      goal:'Connect the two occurrences of ਵੇਖੈ with grace and delight.',
      misconception:'The Maker is distant from what has been made.',
      scene:'You sit quietly as a child opens a box you made. You remember the making, but the delight of seeing it used is another moment. What might a repeated verb help you notice?',
      explanation:'Early in this part, creating and looking come with the gracious glance. Near the end ਵੇਖੈ returns with delight and contemplation. Then Guru Nanak Dev Ji names how hard this is to tell. Our everyday picture can only go so far.',
      exercises:[
        ask('words','What accompanies the second ਵੇਖੈ?','delight',
          option('grace','ਨਦਰਿ ਨਿਹਾਲ','That follows the first occurrence here.'),
          option('delight','ਵਿਗਸੈ ਕਰਿ ਵੀਚਾਰੁ','Notice delight and contemplation together.')),
        ask('reading','What does reading both lines together bring out?','care',
          option('care','Making, gracious regard and delight belong together.','The repeated seeing brings us back to the relation with creation.'),
          option('gone','Once creation is made, it disappears from view.','Why would the verb for looking return?'))
      ],
      recall:ask('recall','How does the account of Sach Khand close?','hard',
        option('done','A declaration that every detail has been told.','The earlier language already resisted an end.'),
        option('hard','With the difficulty of putting it into words.','Look back to ਕਥਨਾ ਕਰੜਾ.')),
      reflection:'What did you notice on a second reading that the first left hidden?'
    },
    {
      stage:'adult',locale:'hi',
      title:'फिर लौटती नज़र',
      goal:'दो बार आए ਵੇਖੈ को कृपा और आनंद के साथ पढ़ें।',
      misconception:'रचने वाला अपनी रचना से दूर है।',
      scene:'आपने एक डिब्बा बनाया। बच्चा खोलता है तो आप चुपचाप देखते हैं। बनाने की याद है पर इस्तेमाल होते देखने की ख़ुशी अलग है। दोहराया शब्द क्या दिखाएगा?',
      explanation:'इस हिस्से के शुरू में रचना और देखना मेहर की नज़र के साथ हैं। अंत के पास ਵੇਖੈ आनंद और विचार के साथ लौटता है। फिर गुरु नानक देव जी इसे कहने की कठिनाई बताते हैं। हमारी रोज़ की मिसाल की एक हद है।',
      exercises:[
        ask('words','दूसरे ਵੇਖੈ के साथ क्या है?','delight',
          option('delight','ਵਿਗਸੈ ਕਰਿ ਵੀਚਾਰੁ','खिलना और विचार साथ देखें।'),
          option('grace','ਨਦਰਿ ਨਿਹਾਲ','यह यहाँ पहले वाले के बाद है।')),
        ask('reading','दोनों पंक्तियाँ साथ पढ़ने से क्या उभरता है?','care',
          option('gone','रचना बनते ही नज़र से दूर हो गई।','फिर देखने वाला शब्द क्यों लौटा?'),
          option('care','रचना, मेहर की नज़र और आनंद साथ हैं।','फिर देखने से रचना के साथ रिश्ता सामने आता है।'))
      ],
      recall:ask('recall','सच खंड का वर्णन कैसे पूरा होता है?','hard',
        option('hard','शब्दों में कहने की कठिनाई के साथ।','ਕਥਨਾ ਕਰੜਾ फिर देखें।'),
        option('done','ऐलान होता है कि हर बात कह दी गई।','पहले भी अंत नहीं मिला था।')),
      reflection:'दूसरी बार पढ़ने पर क्या दिखा जो पहली बार छिपा था?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਫੇਰ ਮੁੜਦੀ ਨਜ਼ਰ',
      goal:'ਦੋ ਵਾਰ ਆਏ ਵੇਖੈ ਨੂੰ ਮਿਹਰ ਤੇ ਅਨੰਦ ਨਾਲ ਪੜ੍ਹੋ।',
      misconception:'ਰਚਣ ਵਾਲਾ ਆਪਣੀ ਰਚਨਾ ਤੋਂ ਦੂਰ ਹੈ।',
      scene:'ਤੁਸੀਂ ਇੱਕ ਡੱਬਾ ਬਣਾਇਆ। ਬੱਚਾ ਖੋਲ੍ਹਦਾ ਹੈ ਤਾਂ ਤੁਸੀਂ ਚੁੱਪ ਕਰ ਕੇ ਵੇਖਦੇ ਹੋ। ਬਣਾਉਣ ਦੀ ਯਾਦ ਹੈ ਪਰ ਵਰਤੋਂ ਹੁੰਦੀ ਵੇਖਣ ਦਾ ਚਾਅ ਵੱਖਰਾ ਹੈ। ਦੁਹਰਾਇਆ ਸ਼ਬਦ ਕੀ ਵਿਖਾਏਗਾ?',
      explanation:'ਇਸ ਹਿੱਸੇ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਰਚਣਾ ਤੇ ਵੇਖਣਾ ਮਿਹਰ ਦੀ ਨਜ਼ਰ ਨਾਲ ਹਨ। ਅਖ਼ੀਰ ਨੇੜੇ ਵੇਖੈ ਅਨੰਦ ਤੇ ਵਿਚਾਰ ਨਾਲ ਮੁੜਦਾ ਹੈ। ਫੇਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇਹਨੂੰ ਕਹਿਣ ਦੀ ਔਖ ਦੱਸਦੇ ਹਨ। ਸਾਡੀ ਨਿੱਤ ਦੀ ਮਿਸਾਲ ਦੀ ਇੱਕ ਹੱਦ ਹੈ।',
      exercises:[
        ask('words','ਦੂਜੇ ਵੇਖੈ ਨਾਲ ਕੀ ਹੈ?','delight',
          option('grace','ਨਦਰਿ ਨਿਹਾਲ','ਇਹ ਇੱਥੇ ਪਹਿਲੇ ਵਾਲੇ ਮਗਰੋਂ ਹੈ।'),
          option('delight','ਵਿਗਸੈ ਕਰਿ ਵੀਚਾਰੁ','ਖਿੜਨਾ ਤੇ ਵਿਚਾਰ ਇਕੱਠੇ ਵੇਖੋ।')),
        ask('reading','ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਨਾਲ ਪੜ੍ਹਨ ਤੋਂ ਕੀ ਉੱਭਰਦਾ ਹੈ?','care',
          option('care','ਰਚਣਾ, ਮਿਹਰ ਦੀ ਨਜ਼ਰ ਤੇ ਅਨੰਦ ਇਕੱਠੇ ਹਨ।','ਫੇਰ ਵੇਖਣ ਨਾਲ ਰਚਨਾ ਨਾਲ ਰਿਸ਼ਤਾ ਸਾਹਮਣੇ ਆਉਂਦਾ ਹੈ।'),
          option('gone','ਰਚਨਾ ਬਣਦਿਆਂ ਹੀ ਨਜ਼ਰੋਂ ਦੂਰ ਹੋ ਗਈ।','ਫੇਰ ਵੇਖਣ ਵਾਲਾ ਸ਼ਬਦ ਕਿਉਂ ਮੁੜਿਆ?'))
      ],
      recall:ask('recall','ਸਚ ਖੰਡ ਦਾ ਵਰਣਨ ਕਿਵੇਂ ਮੁੱਕਦਾ ਹੈ?','hard',
        option('done','ਐਲਾਨ ਹੁੰਦਾ ਹੈ ਕਿ ਹਰ ਗੱਲ ਆਖ ਦਿੱਤੀ ਗਈ।','ਪਹਿਲਾਂ ਵੀ ਅੰਤ ਨਹੀਂ ਲੱਭਿਆ ਸੀ।'),
        option('hard','ਸ਼ਬਦਾਂ ਵਿੱਚ ਆਖਣ ਦੀ ਔਖ ਨਾਲ।','ਕਥਨਾ ਕਰੜਾ ਫੇਰ ਵੇਖੋ।')),
      reflection:'ਦੂਜੀ ਵਾਰ ਪੜ੍ਹਦਿਆਂ ਕੀ ਦਿਸਿਆ ਜੋ ਪਹਿਲੀ ਵਾਰ ਲੁਕਿਆ ਸੀ?'
    }
  ]
};
