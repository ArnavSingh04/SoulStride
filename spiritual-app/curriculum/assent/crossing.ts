import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const crossing:Objective = {
  id:'japji.15', order:15, passageId:'japji.15',
  lineIds:['jp.103','jp.104','jp.105','jp.106','jp.107','jp.108'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.14'],
  quote:`ਮੰਨੈ ਪਾਵਹਿ ਮੋਖੁ ਦੁਆਰੁ ॥
ਮੰਨੈ ਪਰਵਾਰੈ ਸਾਧਾਰੁ ॥
ਮੰਨੈ ਤਰੈ ਤਾਰੇ ਗੁਰੁ ਸਿਖ ॥
ਮੰਨੈ ਨਾਨਕ ਭਵਹਿ ਨ ਭਿਖ ॥
ਐਸਾ ਨਾਮੁ ਨਿਰੰਜਨੁ ਹੋਇ ॥
ਜੇ ਕੋ ਮੰਨਿ ਜਾਣੈ ਮਨਿ ਕੋਇ ॥੧੫॥`,
  variants:[
    {
      stage:'child', locale:'en',
      title:'A door in your drawing',
      goal:'Find the door and see who else comes into the picture.',
      misconception:'The door in the pauri is part of a house.',
      scene:'You draw a big open door. Your little brother asks, “Is it the front door? Where do I go in the picture?”',
      explanation:'Guru Nanak Dev Ji gives us a picture of freedom, like finding a door out. Taking the Name of the One to heart can help a whole family. Look who appears just after the door.',
      exercises:[
        ask('words','Which words mean a door to freedom?','door',
          option('family','ਪਰਵਾਰੈ ਸਾਧਾਰੁ','Here the family gets support. Look one line higher.'),
          option('door','ਮੋਖੁ ਦੁਆਰੁ','ਮੋਖੁ points to freedom. ਦੁਆਰੁ gives us the door.')),
        ask('reading','What could you tell your brother?','include',
          option('include','“It shows freedom. Let’s draw our family too.”','You found the picture in the first line and the family in the next.'),
          option('house','“We need to draw the right house first.”','Can you find a house number? The door stands for freedom.'))
      ],
      recall:ask('recall','A bookmark shows a doorway and a family. What comes first in pauri fifteen?','first',
        option('people','The family getting support.','That comes next. Look for ਦੁਆਰੁ at the start of the pauri.'),
        option('first','The door to freedom.','Then the picture grows to include the family.')),
      reflection:'Who would you like to draw beside you?'
    },
    {
      stage:'child', locale:'hi',
      title:'तुम्हारे चित्र में दरवाज़ा',
      goal:'दरवाज़ा ढूँढ़ो और देखो कि आगे कौन आया।',
      misconception:'पौड़ी में किसी घर का दरवाज़ा है।',
      scene:'तुमने बड़ा सा खुला दरवाज़ा बनाया। छोटा भाई पूछता है, “यह घर का दरवाज़ा है? चित्र में मैं कहाँ हूँ?”',
      explanation:'गुरु नानक देव जी मुक्ति यानी आज़ादी की एक तस्वीर दिखाते हैं। जैसे बाहर निकलने का दरवाज़ा मिल गया! करतार के नाम में मन लगाने से पूरे परिवार को सहारा मिल सकता है। देखो दरवाज़े के बाद कौन आया।',
      exercises:[
        ask('words','किन शब्दों का मतलब है मुक्ति का दरवाज़ा?','door',
          option('door','ਮੋਖੁ ਦੁਆਰੁ','ਮੋਖੁ यानी मुक्ति और ਦੁਆਰੁ यानी दरवाज़ा।'),
          option('family','ਪਰਵਾਰੈ ਸਾਧਾਰੁ','यहाँ परिवार को सहारा मिला। एक पंक्ति ऊपर देखो।')),
        ask('reading','भाई से क्या कह सकते हो?','include',
          option('house','“पहले सही घर बनाना होगा।”','घर का नंबर दिखा? दरवाज़ा मुक्ति की तस्वीर है।'),
          option('include','“यह आज़ादी दिखाता है। चलो परिवार को भी बनाएँ।”','पहली पंक्ति में दरवाज़ा और अगली में परिवार मिल गया।'))
      ],
      recall:ask('recall','एक बुकमार्क पर दरवाज़ा और परिवार बने हैं। पंद्रहवीं पौड़ी में पहले क्या आया?','first',
        option('first','मुक्ति का दरवाज़ा।','फिर तस्वीर में परिवार भी आ गया।'),
        option('people','परिवार को सहारा मिलना।','यह बाद में है। शुरू में ਦੁਆਰੁ ढूँढ़ो।')),
      reflection:'चित्र में अपने पास किसे बनाना चाहोगे?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਤੇਰੇ ਚਿੱਤਰ ਵਿਚ ਬੂਹਾ',
      goal:'ਬੂਹਾ ਲੱਭ ਤੇ ਵੇਖ ਅੱਗੇ ਕੌਣ ਆਇਆ।',
      misconception:'ਪਉੜੀ ਵਿਚ ਕਿਸੇ ਘਰ ਦਾ ਬੂਹਾ ਹੈ।',
      scene:'ਤੂੰ ਇਕ ਵੱਡਾ ਸਾਰਾ ਖੁੱਲ੍ਹਾ ਬੂਹਾ ਵਾਹਿਆ। ਨਿੱਕਾ ਵੀਰ ਪੁੱਛਦਾ ਹੈ, “ਇਹ ਘਰ ਦਾ ਬੂਹਾ ਹੈ? ਚਿੱਤਰ ਵਿਚ ਮੈਂ ਕਿੱਥੇ ਹਾਂ?”',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਮੁਕਤੀ ਭਾਵ ਆਜ਼ਾਦੀ ਦੀ ਇਕ ਤਸਵੀਰ ਵਿਖਾਉਂਦੇ ਹਨ। ਜਿਵੇਂ ਬਾਹਰ ਨਿਕਲਣ ਦਾ ਬੂਹਾ ਲੱਭ ਪਿਆ! ਕਰਤਾਰ ਦੇ ਨਾਮ ਵਿਚ ਮਨ ਲਾਇਆਂ ਸਾਰੇ ਪਰਿਵਾਰ ਨੂੰ ਆਸਰਾ ਮਿਲ ਸਕਦਾ ਹੈ। ਵੇਖ ਬੂਹੇ ਮਗਰੋਂ ਕੌਣ ਆਇਆ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਦਾ ਮਤਲਬ ਹੈ ਮੁਕਤੀ ਦਾ ਬੂਹਾ?','door',
          option('family','ਪਰਵਾਰੈ ਸਾਧਾਰੁ','ਇੱਥੇ ਪਰਿਵਾਰ ਨੂੰ ਆਸਰਾ ਮਿਲਿਆ। ਇਕ ਤੁਕ ਉੱਪਰ ਵੇਖ।'),
          option('door','ਮੋਖੁ ਦੁਆਰੁ','ਮੋਖੁ ਭਾਵ ਮੁਕਤੀ ਤੇ ਦੁਆਰੁ ਭਾਵ ਬੂਹਾ।')),
        ask('reading','ਵੀਰ ਨੂੰ ਕੀ ਦੱਸ ਸਕਦਾ ਹੈਂ?','include',
          option('include','“ਇਹ ਆਜ਼ਾਦੀ ਵਿਖਾਉਂਦਾ ਹੈ। ਚੱਲ ਪਰਿਵਾਰ ਵੀ ਬਣਾਈਏ।”','ਪਹਿਲੀ ਤੁਕ ਵਿਚ ਬੂਹਾ ਤੇ ਅਗਲੀ ਵਿਚ ਪਰਿਵਾਰ ਲੱਭ ਪਿਆ।'),
          option('house','“ਪਹਿਲਾਂ ਠੀਕ ਘਰ ਬਣਾਉਣਾ ਪਵੇਗਾ।”','ਘਰ ਦਾ ਨੰਬਰ ਦਿਸਿਆ? ਬੂਹਾ ਮੁਕਤੀ ਦਾ ਚਿੱਤਰ ਹੈ।'))
      ],
      recall:ask('recall','ਕਿਤਾਬ ਦੀ ਨਿਸ਼ਾਨੀ ਉੱਤੇ ਬੂਹਾ ਤੇ ਪਰਿਵਾਰ ਬਣੇ ਹਨ। ਪੰਦਰ੍ਹਵੀਂ ਪਉੜੀ ਵਿਚ ਪਹਿਲਾਂ ਕੀ ਆਇਆ?','first',
        option('people','ਪਰਿਵਾਰ ਨੂੰ ਆਸਰਾ ਮਿਲਣਾ।','ਇਹ ਮਗਰੋਂ ਹੈ। ਸ਼ੁਰੂ ਵਿਚ ਦੁਆਰੁ ਲੱਭ।'),
        option('first','ਮੁਕਤੀ ਦਾ ਬੂਹਾ।','ਫੇਰ ਚਿੱਤਰ ਵਿਚ ਪਰਿਵਾਰ ਵੀ ਆ ਗਿਆ।')),
      reflection:'ਚਿੱਤਰ ਵਿਚ ਆਪਣੇ ਕੋਲ ਕਿਹਨੂੰ ਬਣਾਉਣਾ ਚਾਹੇਂਗਾ?'
    },
    {
      stage:'teen', locale:'en',
      title:'Wait for me on the next line',
      goal:'Read crossing and helping across together.',
      misconception:'Getting across is only about my own progress.',
      scene:'You read Gurmukhi faster than your cousin. At the bottom of the page she whispers, “I lost my place three lines ago. Can you help me find my line?” You had hoped to finish before practice.',
      explanation:'The door of liberation leads into support for family. Then listen to ਤਰੈ ਤਾਰੇ, crossing and helping across, in a line about Guru and Sikh. Sharing a page is one small way to explore that image.',
      exercises:[
        ask('words','Which pair brings the two actions together?','cross',
          option('cross','ਤਰੈ ਤਾਰੇ','Hear how similar they sound. The second brings another person into the crossing.'),
          option('who','ਗੁਰੁ ਸਿਖ','These name Guru and Sikh. Look just before them for the actions.')),
        ask('application','How could you help her find her place with a minute left?','mark',
          option('finish','Finish alone now so she can say the page is done.','That finishes your reading. She still needs her place.'),
          option('mark','Find her line together and mark it for later.','You help her take the next step and keep your practice time.'),
          option('take','Read her part too and ask her to listen from wherever she is.','Listening matters. She asked to find her place on the page.'))
      ],
      recall:ask('recall','A new player gets lost in a warm-up. Which action echoes ਤਾਰੇ?','guide',
        option('guide','Walk them through the turn they missed.','Helping someone else across is part of the image.'),
        option('speed','Beat your own time through the turn.','That shows your own progress. Who else gets across?')),
      reflection:'When has someone made it easier for you to keep up?'
    },
    {
      stage:'teen', locale:'hi',
      title:'अगली पंक्ति पर रुकना',
      goal:'पार होने और पार लगाने को साथ पढ़ो।',
      misconception:'पार होने का मतलब बस मेरी अपनी तरक़्क़ी है।',
      scene:'तुम अपनी बहन से तेज़ गुरमुखी पढ़ते हो। पन्ना ख़त्म होने पर वह कहती है, “तीन पंक्तियाँ पहले मेरी जगह छूट गई।” अभ्यास के लिए निकलने में बस एक मिनट है।',
      explanation:'मुक्ति के द्वार के बाद परिवार को सहारा मिलता है। फिर गुरु और सिख वाली पंक्ति में ਤਰੈ ਤਾਰੇ सुनो, पार होना और पार लगाना। साथ पढ़ना इस चित्र को समझने का एक छोटा सा तरीक़ा है।',
      exercises:[
        ask('words','किस जोड़ी में दोनों काम हैं?','cross',
          option('who','ਗੁਰੁ ਸਿਖ','ये गुरु और सिख हैं। काम के लिए इनसे ठीक पहले देखो।'),
          option('cross','ਤਰੈ ਤਾਰੇ','दोनों की आवाज़ कितनी मिलती है। दूसरे में किसी और को पार लगाना भी आया।')),
        ask('application','एक मिनट में उसकी मदद कैसे करोगे?','mark',
          option('take','उसका हिस्सा भी पढ़ दो। जहाँ तक पहुँची है वहीं से सुने।','सुनना भी काम आता है। वह अपनी जगह ढूँढ़ना चाहती है।'),
          option('finish','अकेले पूरा कर लो ताकि वह कह सके कि पन्ना हो गया।','तुम्हारा पढ़ना पूरा हुआ। उसकी जगह अभी भी खोई है।'),
          option('mark','साथ में पंक्ति ढूँढ़कर बाद के लिए निशान रख दो।','उसे अगला क़दम मिला और तुम्हारा अभ्यास भी नहीं छूटा।'))
      ],
      recall:ask('recall','नया खिलाड़ी कसरत का एक मोड़ भूल गया। किस काम में ਤਾਰੇ की झलक है?','guide',
        option('speed','ख़ुद पहले से तेज़ मोड़ काटना।','यह अपनी तरक़्क़ी हुई। और कौन पार हुआ?'),
        option('guide','साथ चलकर वह मोड़ समझाना।','दूसरे को पार लगाना भी चित्र का हिस्सा है।')),
      reflection:'किसने तुम्हारे लिए साथ चलना आसान बनाया?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਅਗਲੀ ਤੁਕ ਉੱਤੇ ਰੁਕੀਂ',
      goal:'ਤਰਨਾ ਤੇ ਤਾਰਨਾ ਇਕੱਠੇ ਪੜ੍ਹੋ।',
      misconception:'ਪਾਰ ਲੰਘਣ ਦਾ ਮਤਲਬ ਸਿਰਫ਼ ਮੇਰੀ ਆਪਣੀ ਤਰੱਕੀ ਹੈ।',
      scene:'ਤੂੰ ਆਪਣੀ ਭੈਣ ਨਾਲੋਂ ਤੇਜ਼ ਗੁਰਮੁਖੀ ਪੜ੍ਹਦਾ ਹੈਂ। ਵਰਕਾ ਮੁੱਕਣ ਉੱਤੇ ਉਹ ਕਹਿੰਦੀ ਹੈ, “ਤਿੰਨ ਤੁਕਾਂ ਪਹਿਲਾਂ ਮੇਰਾ ਧਿਆਨ ਖੁੰਝ ਗਿਆ। ਹੁਣ ਕਿੱਥੇ ਹਾਂ?” ਅਭਿਆਸ ਲਈ ਤੁਰਨ ਵਿਚ ਇਕ ਮਿੰਟ ਹੈ।',
      explanation:'ਮੁਕਤੀ ਦੇ ਬੂਹੇ ਮਗਰੋਂ ਪਰਿਵਾਰ ਨੂੰ ਆਸਰਾ ਮਿਲਦਾ ਹੈ। ਫੇਰ ਗੁਰੂ ਤੇ ਸਿੱਖ ਵਾਲੀ ਤੁਕ ਵਿਚ ਤਰੈ ਤਾਰੇ ਸੁਣ, ਆਪ ਤਰਨਾ ਤੇ ਹੋਰਨਾਂ ਨੂੰ ਤਾਰਨਾ। ਇਕੱਠੇ ਪੜ੍ਹਨਾ ਇਸ ਚਿੱਤਰ ਨੂੰ ਸਮਝਣ ਦਾ ਨਿੱਕਾ ਜਿਹਾ ਢੰਗ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੀ ਜੋੜੀ ਵਿਚ ਦੋਵੇਂ ਕੰਮ ਹਨ?','cross',
          option('cross','ਤਰੈ ਤਾਰੇ','ਆਵਾਜ਼ ਕਿੰਨੀ ਮਿਲਦੀ ਹੈ। ਦੂਜੇ ਵਿਚ ਕਿਸੇ ਹੋਰ ਨੂੰ ਪਾਰ ਲੰਘਾਉਣਾ ਵੀ ਆ ਗਿਆ।'),
          option('who','ਗੁਰੁ ਸਿਖ','ਇਹ ਗੁਰੂ ਤੇ ਸਿੱਖ ਹਨ। ਕੰਮ ਲਈ ਐਨ ਪਹਿਲਾਂ ਵੇਖ।')),
        ask('application','ਇਕ ਮਿੰਟ ਵਿਚ ਉਹਦੀ ਮਦਦ ਕਿਵੇਂ ਕਰੇਂਗਾ?','mark',
          option('mark','ਰਲ ਕੇ ਤੁਕ ਲੱਭੀਏ ਤੇ ਮਗਰੋਂ ਪੜ੍ਹਨ ਲਈ ਨਿਸ਼ਾਨੀ ਰੱਖੀਏ।','ਉਹਨੂੰ ਅੱਗੇ ਤੁਰਨ ਦੀ ਸੂਝ ਮਿਲੀ ਤੇ ਤੇਰਾ ਅਭਿਆਸ ਵੀ ਨਹੀਂ ਖੁੰਝਿਆ।'),
          option('take','ਉਹਦਾ ਹਿੱਸਾ ਵੀ ਪੜ੍ਹ ਦੇਈਏ। ਜਿੱਥੋਂ ਤੱਕ ਪਹੁੰਚੀ ਹੈ ਉੱਥੋਂ ਸੁਣ ਲਵੇ।','ਸੁਣਨ ਦਾ ਵੀ ਲਾਭ ਹੈ। ਉਹ ਆਪਣੀ ਤੁਕ ਲੱਭਣਾ ਚਾਹੁੰਦੀ ਹੈ।'),
          option('finish','ਆਪ ਮੁਕਾ ਲਈਏ ਤਾਂ ਜੋ ਉਹ ਕਹਿ ਸਕੇ ਕਿ ਵਰਕਾ ਹੋ ਗਿਆ।','ਤੇਰਾ ਪੜ੍ਹਨਾ ਮੁੱਕ ਗਿਆ। ਉਹਦੀ ਤੁਕ ਅਜੇ ਨਹੀਂ ਲੱਭੀ।'))
      ],
      recall:ask('recall','ਨਵਾਂ ਖਿਡਾਰੀ ਕਸਰਤ ਦਾ ਇਕ ਮੋੜ ਭੁੱਲ ਗਿਆ। ਕਿਹੜੇ ਕੰਮ ਵਿਚ ਤਾਰੇ ਦੀ ਝਲਕ ਹੈ?','guide',
        option('guide','ਨਾਲ ਤੁਰ ਕੇ ਉਹਨੂੰ ਮੋੜ ਸਮਝਾਉਣਾ।','ਦੂਜੇ ਨੂੰ ਪਾਰ ਲੰਘਾਉਣਾ ਵੀ ਚਿੱਤਰ ਦਾ ਹਿੱਸਾ ਹੈ।'),
        option('speed','ਆਪ ਪਹਿਲਾਂ ਨਾਲੋਂ ਤੇਜ਼ ਮੋੜ ਕੱਟਣਾ।','ਇਹ ਆਪਣੀ ਤਰੱਕੀ ਹੋਈ। ਹੋਰ ਕੌਣ ਪਾਰ ਹੋਇਆ?')),
      reflection:'ਕਿਹਨੇ ਤੇਰੇ ਲਈ ਨਾਲ ਤੁਰਨਾ ਸੌਖਾ ਬਣਾਇਆ?'
    },
    {
      stage:'young', locale:'en',
      title:'Where does the reading resume?',
      goal:'Identify this return of the refrain and its place after liberation.',
      misconception:'The line about Naam uniquely identifies pauri fifteen.',
      scene:'You join a group reading at ਐਸਾ ਨਾਮੁ. Someone points to pauri twelve. A friend remembers hearing about a door and a crossing just before you arrived.',
      explanation:'Pauris twelve through fifteen share two closing lines about the pure Name and knowing within. In fifteen, they follow liberation, support for family, crossing and the end of wandering for alms.',
      exercises:[
        ask('words','Which clue from your friend points to fifteen among those four?','gate',
          option('name','ਐਸਾ ਨਾਮੁ ਨਿਰੰਜਨੁ ਹੋਇ','All four share these words. You need the earlier image.'),
          option('gate','ਮੋਖੁ ਦੁਆਰੁ','Only fifteen among these four opens with the door of liberation.')),
        ask('reading','What does the return add after the crossing?','root',
          option('root','It connects those images back to trust in Naam.','The images change across four pauris. The closing words keep bringing us inward.'),
          option('new','It begins a new subject outside the four pauris.','The same words close the earlier three. Look where the number falls.'))
      ],
      recall:ask('recall','A note contains only the first line of the refrain. Can you assign a single pauri?','more',
        option('last','Yes, choose its last occurrence.','The note gives no reason to favour the last one.'),
        option('more','Look for the preceding line or the closing number.','Those can distinguish otherwise matching words.')),
      reflection:'How does the same ending sound after a different opening?'
    },
    {
      stage:'young', locale:'hi',
      title:'पाठ में कहाँ से जुड़ें?',
      goal:'मुक्ति के ज़िक्र के बाद लौटने वाली पंक्तियों को पहचानें।',
      misconception:'नाम वाली पंक्ति से ही पंद्रहवीं पौड़ी पहचान सकते हैं।',
      scene:'आप सामूहिक पाठ में ਐਸਾ ਨਾਮੁ पर पहुँचे। किसी ने बारहवीं पौड़ी दिखाई। एक साथी को याद है कि अभी द्वार और पार होने की बात आई थी।',
      explanation:'बारह से पंद्रह तक चारों पौड़ियों के अंत में निर्मल नाम और मन में जानने की बात लौटती है। पंद्रहवीं में इससे पहले मुक्ति, परिवार का सहारा, पार होना और भिक्षा के लिए भटकने का अंत आते हैं।',
      exercises:[
        ask('words','इन चारों में पंद्रहवीं के लिए साथी का कौन सा संकेत काम आएगा?','gate',
          option('gate','ਮੋਖੁ ਦੁਆਰੁ','इन चारों में सिर्फ़ पंद्रहवीं मुक्ति के द्वार से शुरू होती है।'),
          option('name','ਐਸਾ ਨਾਮੁ ਨਿਰੰਜਨੁ ਹੋਇ','ये शब्द चारों में हैं। पहले का चित्र ढूँढ़ें।')),
        ask('reading','पार होने के बाद पंक्तियों का लौटना क्या जोड़ता है?','root',
          option('new','चारों पौड़ियों से अलग नया विषय शुरू होता है।','इन्हीं शब्दों से पिछली तीन भी ख़त्म होती हैं। अंक कहाँ है?'),
          option('root','इन चित्रों का रिश्ता फिर नाम में विश्वास से जुड़ता है।','चित्र बदलते हैं। अंत के शब्द बार बार मन के भीतर ले जाते हैं।'))
      ],
      recall:ask('recall','पर्ची पर दोहराई गई जोड़ी की सिर्फ़ पहली पंक्ति है। क्या एक पौड़ी चुन सकते हैं?','more',
        option('more','इससे पहले की पंक्ति या अंत का अंक देखें।','इनसे एक जैसे शब्दों की सही जगह मिल सकती है।'),
        option('last','हाँ, जहाँ आख़िरी बार आई वही चुनें।','पर्ची पर आख़िरी बार चुनने की कोई वजह नहीं है।')),
      reflection:'शुरुआत बदलने पर वही अंत कैसा सुनाई देता है?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਪਾਠ ਵਿਚ ਕਿੱਥੋਂ ਜੁੜੀਏ?',
      goal:'ਮੁਕਤੀ ਦੇ ਜ਼ਿਕਰ ਮਗਰੋਂ ਮੁੜ ਆਉਂਦੀਆਂ ਤੁਕਾਂ ਪਛਾਣੋ।',
      misconception:'ਨਾਮ ਵਾਲੀ ਤੁਕ ਤੋਂ ਹੀ ਪੰਦਰ੍ਹਵੀਂ ਪਉੜੀ ਪਛਾਣ ਸਕਦੇ ਹਾਂ।',
      scene:'ਤੁਸੀਂ ਸਾਂਝੇ ਪਾਠ ਵਿਚ ਐਸਾ ਨਾਮੁ ਵੇਲੇ ਪਹੁੰਚੇ। ਕਿਸੇ ਨੇ ਬਾਰ੍ਹਵੀਂ ਪਉੜੀ ਵਿਖਾਈ। ਇਕ ਸਾਥੀ ਨੂੰ ਚੇਤੇ ਹੈ ਕਿ ਹੁਣੇ ਬੂਹੇ ਤੇ ਪਾਰ ਲੰਘਣ ਦੀ ਗੱਲ ਆਈ ਸੀ।',
      explanation:'ਬਾਰਾਂ ਤੋਂ ਪੰਦਰਾਂ ਤੱਕ ਚਾਰੇ ਪਉੜੀਆਂ ਦੇ ਅੰਤ ਵਿਚ ਨਿਰਮਲ ਨਾਮ ਤੇ ਮਨ ਵਿਚ ਜਾਣਨ ਦੀ ਗੱਲ ਮੁੜਦੀ ਹੈ। ਪੰਦਰ੍ਹਵੀਂ ਵਿਚ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਮੁਕਤੀ, ਪਰਿਵਾਰ ਦਾ ਆਸਰਾ, ਪਾਰ ਲੰਘਣਾ ਤੇ ਭਿੱਖ ਲਈ ਭਟਕਣਾ ਮੁੱਕਣ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।',
      exercises:[
        ask('words','ਇਹਨਾਂ ਚਾਰਾਂ ਵਿਚੋਂ ਪੰਦਰ੍ਹਵੀਂ ਲੱਭਣ ਲਈ ਸਾਥੀ ਦਾ ਕਿਹੜਾ ਇਸ਼ਾਰਾ ਕੰਮ ਆਵੇਗਾ?','gate',
          option('name','ਐਸਾ ਨਾਮੁ ਨਿਰੰਜਨੁ ਹੋਇ','ਇਹ ਸ਼ਬਦ ਚਾਰਾਂ ਵਿਚ ਹਨ। ਪਹਿਲਾਂ ਆਇਆ ਚਿੱਤਰ ਲੱਭੋ।'),
          option('gate','ਮੋਖੁ ਦੁਆਰੁ','ਇਹਨਾਂ ਚਾਰਾਂ ਵਿਚੋਂ ਸਿਰਫ਼ ਪੰਦਰ੍ਹਵੀਂ ਮੁਕਤੀ ਦੇ ਬੂਹੇ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।')),
        ask('reading','ਪਾਰ ਲੰਘਣ ਮਗਰੋਂ ਤੁਕਾਂ ਮੁੜ ਆਉਣ ਨਾਲ ਕੀ ਜੁੜਦਾ ਹੈ?','root',
          option('root','ਇਹਨਾਂ ਚਿੱਤਰਾਂ ਦਾ ਨਾਤਾ ਮੁੜ ਨਾਮ ਵਿਚ ਪਰਤੀਤ ਨਾਲ ਜੁੜਦਾ ਹੈ।','ਚਿੱਤਰ ਬਦਲਦੇ ਹਨ। ਅੰਤਲੇ ਸ਼ਬਦ ਵਾਰ ਵਾਰ ਮਨ ਅੰਦਰ ਲੈ ਜਾਂਦੇ ਹਨ।'),
          option('new','ਚਾਰਾਂ ਪਉੜੀਆਂ ਤੋਂ ਵੱਖਰਾ ਮਜ਼ਮੂਨ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।','ਇਹਨਾਂ ਸ਼ਬਦਾਂ ਉੱਤੇ ਪਿਛਲੀਆਂ ਤਿੰਨ ਵੀ ਮੁੱਕਦੀਆਂ ਹਨ। ਅੰਕ ਕਿੱਥੇ ਹੈ?'))
      ],
      recall:ask('recall','ਪਰਚੀ ਉੱਤੇ ਦੁਹਰਾਈ ਜੋੜੀ ਦੀ ਪਹਿਲੀ ਤੁਕ ਹੀ ਹੈ। ਕੀ ਇੱਕ ਪਉੜੀ ਚੁਣ ਸਕਦੇ ਹਾਂ?','more',
        option('last','ਹਾਂ, ਜਿੱਥੇ ਅਖ਼ੀਰ ਵਾਰ ਆਈ ਉਹੀ ਚੁਣੀਏ।','ਪਰਚੀ ਉੱਤੇ ਅਖ਼ੀਰਲੀ ਚੁਣਨ ਦਾ ਕੋਈ ਕਾਰਨ ਨਹੀਂ।'),
        option('more','ਇਸ ਤੋਂ ਪਹਿਲੀ ਤੁਕ ਜਾਂ ਅੰਤਲਾ ਅੰਕ ਵੇਖੀਏ।','ਇਹਨਾਂ ਤੋਂ ਇਕੋ ਜਿਹੇ ਸ਼ਬਦਾਂ ਦੀ ਠੀਕ ਥਾਂ ਲੱਭ ਸਕਦੀ ਹੈ।')),
      reflection:'ਸ਼ੁਰੂਆਤ ਬਦਲਣ ਨਾਲ ਉਹੀ ਅੰਤ ਕਿਵੇਂ ਸੁਣਦਾ ਹੈ?'
    },
    {
      stage:'adult', locale:'en',
      title:'Who will bring dinner?',
      goal:'Read freedom from wandering alongside support for family.',
      misconception:'A person who trusts the One should refuse practical help.',
      scene:'While caring for Mum you have run out of time to cook. Your brother offers dinner. The line about begging comes to mind. Would accepting mean you lack faith?',
      explanation:'The image of wandering for alms ends in a pauri about liberation through trust in Naam. Read it as freedom from going door to door for spiritual support. The same pauri pictures a family finding support.',
      exercises:[
        ask('words','Which words bring the family into this reading?','family',
          option('family','ਪਰਵਾਰੈ ਸਾਧਾਰੁ','Family and support appear together just after the door of liberation.'),
          option('wander','ਭਵਹਿ ਨ ਭਿਖ','This is the image that prompted the question. Look two lines earlier.')),
        ask('application','Which thought leaves room for both images?','accept',
          option('alone','“I ought to cook alone to prove that I trust the One.”','Cooking can be an act of care. The verse gives no test of who cooks.'),
          option('accept','“I can trust the One and let my brother bring dinner.”','Sharing a task is one way to support family. It leaves spiritual trust intact.'))
      ],
      recall:ask('recall','A neighbour asks for a lift to the gurdwara. What can the request tell you?','need',
        option('need','They need transport.','A request for a ride tells you about a journey, not the depth of someone’s faith.'),
        option('trust','They have lost trust in Naam.','The pauri gives no way to measure a neighbour’s trust by a request.')),
      reflection:'Which everyday task could someone share with you this week?'
    },
    {
      stage:'adult', locale:'hi',
      title:'शाम का खाना कौन लाएगा?',
      goal:'भटकने से मुक्ति और परिवार के सहारे को साथ पढ़ें।',
      misconception:'करतार पर भरोसा हो तो मदद नहीं लेनी चाहिए।',
      scene:'माँ की देखभाल में खाना बनाने का समय नहीं मिला। भाई ने कहा, “खाना ले आऊँ?” भिक्षा वाली पंक्ति याद आई। हाँ कहने से क्या भरोसे की कमी झलकेगी?',
      explanation:'नाम में विश्वास से मुक्ति की इस पौड़ी में भिक्षा के लिए भटकना थमता है। इसका एक भाव है आत्मिक सहारे के लिए दर दर की भटकन से छुटकारा। इसी पौड़ी में परिवार को सहारा भी मिलता है।',
      exercises:[
        ask('words','किन शब्दों में परिवार का ज़िक्र है?','family',
          option('wander','ਭਵਹਿ ਨ ਭਿਖ','इस चित्र से सवाल उठा था। दो पंक्तियाँ पीछे देखें।'),
          option('family','ਪਰਵਾਰੈ ਸਾਧਾਰੁ','मुक्ति के द्वार के ठीक बाद परिवार और सहारा साथ आए हैं।')),
        ask('application','किस सोच में दोनों चित्रों की जगह है?','accept',
          option('accept','“करतार पर भरोसा रखते हुए भी भाई से खाना ले सकते हैं।”','काम बाँटने से घर को सहारा मिलता है। भरोसा अपनी जगह क़ायम है।'),
          option('alone','“भरोसा साबित करने के लिए ख़ुद बनाना चाहिए।”','खाना बनाना सेवा हो सकती है। कौन बनाएगा, यह श्रद्धा की परीक्षा नहीं है।'))
      ],
      recall:ask('recall','पड़ोसी गुरुद्वारे जाने के लिए गाड़ी में साथ चलना चाहते हैं। इससे क्या पता चलता है?','need',
        option('trust','उनका नाम से भरोसा उठ गया।','साथ माँगने से किसी का भरोसा नापने की बात पौड़ी में नहीं है।'),
        option('need','उन्हें सवारी चाहिए।','बात आने जाने की है। श्रद्धा की गहराई का अंदाज़ा इससे नहीं मिलता।')),
      reflection:'इस हफ़्ते किस रोज़मर्रा के काम में कोई आपका हाथ बँटा सकता है?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਸ਼ਾਮ ਦੀ ਰੋਟੀ ਕੌਣ ਲਿਆਵੇਗਾ?',
      goal:'ਭਟਕਣਾ ਮੁੱਕਣ ਤੇ ਪਰਿਵਾਰ ਨੂੰ ਆਸਰਾ ਮਿਲਣ ਦੀ ਗੱਲ ਇਕੱਠੀ ਪੜ੍ਹੋ।',
      misconception:'ਕਰਤਾਰ ਉੱਤੇ ਭਰੋਸਾ ਹੋਵੇ ਤਾਂ ਮਦਦ ਨਹੀਂ ਲੈਣੀ ਚਾਹੀਦੀ।',
      scene:'ਮਾਂ ਦੀ ਸਾਂਭ ਸੰਭਾਲ ਵਿਚ ਰੋਟੀ ਪਕਾਉਣ ਦਾ ਵੇਲਾ ਨਹੀਂ ਮਿਲਿਆ। ਭਰਾ ਪੁੱਛਦਾ ਹੈ, “ਰੋਟੀ ਲਿਆਵਾਂ?” ਭਿੱਖ ਵਾਲੀ ਤੁਕ ਚੇਤੇ ਆਈ। ਹਾਂ ਕਹਿਣ ਨਾਲ ਕੀ ਭਰੋਸੇ ਦੀ ਘਾਟ ਦਿਸੇਗੀ?',
      explanation:'ਨਾਮ ਵਿਚ ਪਰਤੀਤ ਨਾਲ ਮੁਕਤੀ ਦੀ ਇਸ ਪਉੜੀ ਵਿਚ ਭਿੱਖ ਲਈ ਭਟਕਣਾ ਮੁੱਕਦੀ ਹੈ। ਇਕ ਭਾਵ ਹੈ ਆਤਮਕ ਆਸਰੇ ਲਈ ਦਰ ਦਰ ਭਟਕਣ ਤੋਂ ਖ਼ਲਾਸੀ। ਇਸੇ ਪਉੜੀ ਵਿਚ ਪਰਿਵਾਰ ਨੂੰ ਆਸਰਾ ਵੀ ਮਿਲਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿਚ ਪਰਿਵਾਰ ਦਾ ਜ਼ਿਕਰ ਹੈ?','family',
          option('family','ਪਰਵਾਰੈ ਸਾਧਾਰੁ','ਮੁਕਤੀ ਦੇ ਬੂਹੇ ਤੋਂ ਇਕਦਮ ਬਾਅਦ ਪਰਿਵਾਰ ਤੇ ਆਸਰਾ ਇਕੱਠੇ ਆਏ ਹਨ।'),
          option('wander','ਭਵਹਿ ਨ ਭਿਖ','ਇਸ ਚਿੱਤਰ ਤੋਂ ਸਵਾਲ ਉੱਠਿਆ ਸੀ। ਦੋ ਤੁਕਾਂ ਪਿੱਛੇ ਵੇਖੋ।')),
        ask('application','ਕਿਹੜੀ ਸੋਚ ਵਿਚ ਦੋਹਾਂ ਚਿੱਤਰਾਂ ਲਈ ਥਾਂ ਹੈ?','accept',
          option('alone','“ਭਰੋਸਾ ਸਾਬਤ ਕਰਨ ਲਈ ਰੋਟੀ ਆਪ ਪਕਾਉਣੀ ਪਵੇਗੀ।”','ਰੋਟੀ ਪਕਾਉਣੀ ਸੇਵਾ ਹੋ ਸਕਦੀ ਹੈ। ਕੌਣ ਪਕਾਵੇਗਾ ਇਹ ਸ਼ਰਧਾ ਦਾ ਇਮਤਿਹਾਨ ਨਹੀਂ।'),
          option('accept','“ਕਰਤਾਰ ਉੱਤੇ ਭਰੋਸਾ ਰੱਖਦਿਆਂ ਵੀ ਭਰਾ ਤੋਂ ਰੋਟੀ ਲੈ ਸਕਦੇ ਹਾਂ।”','ਕੰਮ ਵੰਡਿਆਂ ਘਰ ਨੂੰ ਆਸਰਾ ਮਿਲਦਾ ਹੈ। ਭਰੋਸਾ ਆਪਣੀ ਥਾਂ ਕਾਇਮ ਹੈ।'))
      ],
      recall:ask('recall','ਗੁਆਂਢੀ ਗੁਰਦੁਆਰੇ ਜਾਣ ਲਈ ਗੱਡੀ ਵਿਚ ਨਾਲ ਬਿਠਾਉਣ ਨੂੰ ਕਹਿੰਦੇ ਹਨ। ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?','need',
        option('need','ਉਹਨਾਂ ਨੂੰ ਸਵਾਰੀ ਚਾਹੀਦੀ ਹੈ।','ਗੱਲ ਆਉਣ ਜਾਣ ਦੀ ਹੈ। ਸ਼ਰਧਾ ਦੀ ਡੂੰਘਾਈ ਦਾ ਅੰਦਾਜ਼ਾ ਇਸ ਤੋਂ ਨਹੀਂ ਲੱਗਦਾ।'),
        option('trust','ਉਹਨਾਂ ਦੀ ਨਾਮ ਵਿਚ ਪਰਤੀਤ ਨਹੀਂ ਰਹੀ।','ਨਾਲ ਜਾਣ ਦੀ ਬੇਨਤੀ ਤੋਂ ਕਿਸੇ ਦੀ ਪਰਤੀਤ ਮਾਪਣ ਦੀ ਗੱਲ ਪਉੜੀ ਵਿਚ ਨਹੀਂ ਹੈ।')),
      reflection:'ਇਸ ਹਫ਼ਤੇ ਕਿਹੜੇ ਨਿੱਤ ਦੇ ਕੰਮ ਵਿਚ ਕੋਈ ਤੁਹਾਡਾ ਹੱਥ ਵਟਾ ਸਕਦਾ ਹੈ?'
    }
  ]
};
