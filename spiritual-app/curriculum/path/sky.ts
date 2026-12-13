import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const sky:Objective = {
  id:'japji.8', order:8, passageId:'japji.8',
  lineIds:['jp.061','jp.062','jp.063','jp.064','jp.065','jp.066'],
  author:'Guru Nanak Dev Ji', ang:2, prerequisites:['japji.7'],
  quote:`ਸੁਣਿਐ ਸਿਧ ਪੀਰ ਸੁਰਿ ਨਾਥ ॥
ਸੁਣਿਐ ਧਰਤਿ ਧਵਲ ਆਕਾਸ ॥
ਸੁਣਿਐ ਦੀਪ ਲੋਅ ਪਾਤਾਲ ॥
ਸੁਣਿਐ ਪੋਹਿ ਨ ਸਕੈ ਕਾਲੁ ॥
ਨਾਨਕ ਭਗਤਾ ਸਦਾ ਵਿਗਾਸੁ ॥
ਸੁਣਿਐ ਦੂਖ ਪਾਪ ਕਾ ਨਾਸੁ ॥੮॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'Room for the sky',
      goal:'Find the word for listening as the picture grows.',
      misconception:'A louder sound means I listen better.',
      scene:'You draw the ground on a little card. Your sister wants the whole sky on it too. “How can I fit that in?”',
      explanation:'Guru Nanak Dev Ji fits earth and sky in a single line! Look for ਸੁਣਿਐ, listening with care to the Name of the One. Each time it comes back, there is more to wonder about.',
      exercises:[
        ask('words','Which word starts each of the first four lines?','listen',
          option('sky','ਆਕਾਸ','That is the sky. Look at the other end of that line.'),
          option('listen','ਸੁਣਿਐ','There it is again at the start of the last line too.')),
        ask('reading','What fits on the same line as earth?','sky',
          option('sky','The sky','Find ਧਰਤਿ and follow along to ਆਕਾਸ.'),
          option('joy','The joy of the devotees','That comes later, after the picture has grown.'))
      ],
      recall:ask('recall','You turn up a recording while looking for your shoes. What could help you listen closely?','pause',
        option('loud','One more turn of the volume knob.','You can hear every sound and still be thinking about shoes.'),
        option('pause','When I find them, go back and follow one line.','Now there’s room to notice the words.')),
      reflection:'What would you draw around the word for listening?'
    },
    {
      stage:'child',locale:'hi',
      title:'आसमान की जगह',
      goal:'बढ़ते चित्र में सुनने वाला शब्द ढूँढ़ो।',
      misconception:'आवाज़ जितनी तेज़ हो उतने ध्यान से सुनता हूँ।',
      scene:'तुम एक छोटे कार्ड पर ज़मीन बनाते हो। बहन कहती है कि पूरा आसमान भी बनाओ। इतनी जगह कहाँ है?',
      explanation:'गुरु नानक देव जी की एक ही पंक्ति में धरती और आकाश आ जाते हैं! ਸੁਣਿਐ ढूँढ़ो। यहाँ भाव है एक प्रभु का नाम ध्यान से सुनना। हर बार यह शब्द आए तो देखो कि अब कौन सी नई बात आती है।',
      exercises:[
        ask('words','पहली चारों पंक्तियाँ किस शब्द से शुरू होती हैं?','listen',
          option('listen','ਸੁਣਿਐ','आख़िरी पंक्ति भी इसी से शुरू होती है।'),
          option('sky','ਆਕਾਸ','यह तो आसमान है। उसी पंक्ति का दूसरा सिरा देखो।')),
        ask('reading','धरती वाली पंक्ति में और क्या आता है?','sky',
          option('joy','भक्तों की ख़ुशी','यह तो चित्र बड़ा हो जाने के बाद आती है।'),
          option('sky','आसमान','ਧਰਤਿ से चलकर ਆਕਾਸ तक पहुँचो।'))
      ],
      recall:ask('recall','जूते ढूँढ़ते हुए तुमने पाठ की आवाज़ बढ़ाई। अब ध्यान से कैसे सुनोगे?','pause',
        option('pause','जूते मिल जाएँ तो पीछे जाकर एक पंक्ति फिर सुनूँ।','अब शब्दों पर ध्यान जा सकेगा।'),
        option('loud','आवाज़ थोड़ी और बढ़ा दूँ।','सब सुनाई दे फिर भी मन जूतों में लगा रह सकता है।')),
      reflection:'सुनने वाले शब्द के आस-पास तुम क्या बनाओगे?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਅਸਮਾਨ ਲਈ ਥਾਂ',
      goal:'ਵੱਡੇ ਹੁੰਦੇ ਚਿੱਤਰ ਵਿੱਚ ਸੁਣਨ ਵਾਲਾ ਸ਼ਬਦ ਲੱਭ।',
      misconception:'ਜਿੰਨੀ ਉੱਚੀ ਆਵਾਜ਼ ਓਨੇ ਧਿਆਨ ਨਾਲ ਸੁਣਦਾ ਹਾਂ।',
      scene:'ਤੂੰ ਨਿੱਕੇ ਜਿਹੇ ਕਾਰਡ ਉੱਤੇ ਜ਼ਮੀਨ ਬਣਾਈ। ਭੈਣ ਆਖਦੀ ਹੈ ਸਾਰਾ ਅਸਮਾਨ ਵੀ ਬਣਾ। ਐਨੀ ਥਾਂ ਕਿੱਥੋਂ ਆਵੇਗੀ?',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਇੱਕੋ ਪੰਕਤੀ ਵਿੱਚ ਧਰਤੀ ਤੇ ਅਸਮਾਨ ਆ ਜਾਂਦੇ ਹਨ! ਸੁਣਿਐ ਲੱਭ। ਇੱਥੇ ਭਾਵ ਹੈ ਇੱਕ ਕਰਤਾਰ ਦਾ ਨਾਮ ਧਿਆਨ ਨਾਲ ਸੁਣਨਾ। ਹਰ ਵਾਰ ਇਹ ਸ਼ਬਦ ਆਵੇ ਤਾਂ ਵੇਖ ਹੁਣ ਕਿਹੜੀ ਨਵੀਂ ਗੱਲ ਆਉਂਦੀ ਹੈ।',
      exercises:[
        ask('words','ਪਹਿਲੀਆਂ ਚਾਰੇ ਪੰਕਤੀਆਂ ਕਿਹੜੇ ਸ਼ਬਦ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ?','listen',
          option('sky','ਆਕਾਸ','ਇਹ ਤਾਂ ਅਸਮਾਨ ਹੈ। ਉਸੇ ਪੰਕਤੀ ਦਾ ਦੂਜਾ ਸਿਰਾ ਵੇਖ।'),
          option('listen','ਸੁਣਿਐ','ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਵੀ ਇਸੇ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।')),
        ask('reading','ਧਰਤੀ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਹੋਰ ਕੀ ਆਉਂਦਾ ਹੈ?','sky',
          option('sky','ਅਸਮਾਨ','ਧਰਤਿ ਤੋਂ ਤੁਰ ਕੇ ਆਕਾਸ ਤੱਕ ਪਹੁੰਚ।'),
          option('joy','ਭਗਤਾਂ ਦੀ ਖ਼ੁਸ਼ੀ','ਇਹ ਤਾਂ ਚਿੱਤਰ ਵੱਡਾ ਹੋ ਜਾਣ ਮਗਰੋਂ ਆਉਂਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਜੁੱਤੀ ਲੱਭਦਿਆਂ ਤੂੰ ਪਾਠ ਦੀ ਆਵਾਜ਼ ਵਧਾ ਦਿੱਤੀ। ਹੁਣ ਧਿਆਨ ਨਾਲ ਕਿਵੇਂ ਸੁਣੇਂਗਾ?','pause',
        option('loud','ਆਵਾਜ਼ ਥੋੜ੍ਹੀ ਹੋਰ ਵਧਾ ਦਿਆਂ।','ਸਭ ਸੁਣਾਈ ਦੇਵੇ ਤਾਂ ਵੀ ਮਨ ਜੁੱਤੀ ਵਿੱਚ ਲੱਗਾ ਹੋ ਸਕਦਾ ਹੈ।'),
        option('pause','ਜੁੱਤੀ ਲੱਭ ਜਾਵੇ ਤਾਂ ਪਿੱਛੇ ਜਾ ਕੇ ਇੱਕ ਪੰਕਤੀ ਫੇਰ ਸੁਣਾਂ।','ਹੁਣ ਸ਼ਬਦਾਂ ਵੱਲ ਧਿਆਨ ਜਾ ਸਕੇਗਾ।')),
      reflection:'ਸੁਣਨ ਵਾਲੇ ਸ਼ਬਦ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਤੂੰ ਕੀ ਬਣਾਏਂਗਾ?'
    },
    {
      stage:'teen',locale:'en',
      title:'Cut the repeat?',
      goal:'Explain what the return of ਸੁਣਿਐ does.',
      misconception:'A repeated word adds nothing after the first time.',
      scene:'You’re planning a short talk about this pauri. Your notes say “listening” five times. A friend suggests putting it once at the top to save space.',
      explanation:'Try the lines both ways. After the names of spiritual figures, earth and sky come into view, then whole worlds. Guru Nanak Dev Ji brings us back to listening to Naam, the divine Name, at each change of scale.',
      exercises:[
        ask('words','Which pair puts us among spiritual figures?','people',
          option('people','ਸਿਧ ਪੀਰ','Siddhs and pirs come before the view opens out.'),
          option('worlds','ਦੀਪ ਲੋਅ','These belong to the widening picture of creation.')),
        ask('application','What might your short notes leave out?','beat',
          option('detail','The order of the images, even if I leave them in sequence.','Your notes can keep the order. Try saying the repeated word aloud.'),
          option('beat','The way each new image calls me back to listening.','The sound returns just as the subject changes.'))
      ],
      recall:ask('recall','A classmate remembers the sky but forgets the opening. What cue helps?','before',
        option('before','Find the same word just before the siddhs and just before earth.','Both lines begin with ਸੁਣਿਐ.'),
        option('after','Look for earth again at the end of every line.','Earth is one image. Check the beginnings.')),
      reflection:'At which change of scene did you most notice the repeated word?'
    },
    {
      stage:'teen',locale:'hi',
      title:'दोहराव हटा दें?',
      goal:'समझो कि ਸੁਣਿਐ बार-बार आने से क्या होता है।',
      misconception:'पहली बार के बाद उस शब्द से कुछ नहीं जुड़ता।',
      scene:'पौड़ी पर दो मिनट बोलना है। नोट्स में तुमने पाँच बार “सुनने से” लिखा। दोस्त कहता है ऊपर एक बार लिख दो, जगह बचेगी।',
      explanation:'पंक्तियाँ दोनों तरह पढ़कर देखो। पहले सिद्ध और पीर आते हैं, फिर धरती और आकाश, फिर कई लोक। दृश्य बदलते ही गुरु नानक देव जी हमारा ध्यान फिर प्रभु का नाम सुनने पर लाते हैं।',
      exercises:[
        ask('words','किस जोड़ी में आध्यात्मिक हस्तियों का ज़िक्र है?','people',
          option('worlds','ਦੀਪ ਲੋਅ','ये सृष्टि के फैलते दृश्य का हिस्सा हैं।'),
          option('people','ਸਿਧ ਪੀਰ','सिद्ध और पीर पहले आते हैं, फिर दृश्य खुलता है।')),
        ask('application','नोट्स छोटे करने से क्या छूट सकता है?','beat',
          option('beat','हर नए दृश्य के साथ फिर सुनने की ओर लौटना।','बात बदलते ही वही बोल लौट आते हैं।'),
          option('detail','दृश्य सिलसिले से लिखूँ तब भी उनका क्रम।','क्रम तो लिख सकते हो। अब दोहराया शब्द बोलकर देखो।'))
      ],
      recall:ask('recall','साथी को आसमान याद है मगर शुरुआत भूल गई। क्या इशारा दोगे?','before',
        option('after','हर पंक्ति के अंत में धरती ढूँढ़ो।','धरती एक दृश्य है। शुरुआत देखो।'),
        option('before','सिद्धों और धरती से ठीक पहले एक ही शब्द ढूँढ़ो।','दोनों की शुरुआत ਸੁਣਿਐ से होती है।')),
      reflection:'किस दृश्य को पढ़ते हुए दोहराव पर सबसे ज़्यादा ध्यान गया?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਦੁਹਰਾਉਣਾ ਛੱਡ ਦੇਈਏ?',
      goal:'ਸਮਝ ਕਿ ਸੁਣਿਐ ਵਾਰ-ਵਾਰ ਆਉਣ ਨਾਲ ਕੀ ਹੁੰਦਾ ਹੈ।',
      misconception:'ਪਹਿਲੀ ਵਾਰੀ ਮਗਰੋਂ ਉਸ ਸ਼ਬਦ ਨਾਲ ਕੁਝ ਨਹੀਂ ਜੁੜਦਾ।',
      scene:'ਪਉੜੀ ਬਾਰੇ ਦੋ ਮਿੰਟ ਬੋਲਣਾ ਹੈ। ਨੋਟਾਂ ਵਿੱਚ ਤੂੰ ਪੰਜ ਵਾਰੀ “ਸੁਣਨ ਨਾਲ” ਲਿਖਿਆ। ਮਿੱਤਰ ਆਖਦਾ ਹੈ ਉੱਤੇ ਇੱਕ ਵਾਰ ਲਿਖ ਦੇ, ਥਾਂ ਬਚੇਗੀ।',
      explanation:'ਪੰਕਤੀਆਂ ਦੋਹਾਂ ਤਰੀਕਿਆਂ ਨਾਲ ਪੜ੍ਹ ਕੇ ਵੇਖ। ਪਹਿਲਾਂ ਸਿੱਧ ਤੇ ਪੀਰ ਆਉਂਦੇ ਹਨ, ਫਿਰ ਧਰਤੀ ਤੇ ਅਸਮਾਨ, ਫਿਰ ਕਈ ਲੋਕ। ਦ੍ਰਿਸ਼ ਬਦਲਦੇ ਸਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਾਡਾ ਧਿਆਨ ਫੇਰ ਪ੍ਰਭੂ ਦਾ ਨਾਮ ਸੁਣਨ ਵੱਲ ਲਿਆਉਂਦੇ ਹਨ।',
      exercises:[
        ask('words','ਕਿਹੜੀ ਜੋੜੀ ਵਿੱਚ ਆਤਮਕ ਹਸਤੀਆਂ ਦਾ ਜ਼ਿਕਰ ਹੈ?','people',
          option('people','ਸਿਧ ਪੀਰ','ਸਿੱਧ ਤੇ ਪੀਰ ਪਹਿਲਾਂ ਆਉਂਦੇ ਹਨ, ਫੇਰ ਦ੍ਰਿਸ਼ ਖੁੱਲ੍ਹਦਾ ਹੈ।'),
          option('worlds','ਦੀਪ ਲੋਅ','ਇਹ ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਫੈਲਦੇ ਦ੍ਰਿਸ਼ ਦਾ ਹਿੱਸਾ ਹਨ।')),
        ask('application','ਨੋਟਾਂ ਵਿੱਚ ਸੁਣਿਐ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਲਿਖਣ ਨਾਲ ਕਿਹੜੀ ਗੱਲ ਖੁੰਝ ਸਕਦੀ ਹੈ?','beat',
          option('detail','ਦ੍ਰਿਸ਼ ਤਰਤੀਬ ਨਾਲ ਲਿਖਾਂ ਤਾਂ ਵੀ ਉਨ੍ਹਾਂ ਦਾ ਕ੍ਰਮ।','ਕ੍ਰਮ ਤਾਂ ਲਿਖ ਸਕਦਾ ਹੈਂ। ਹੁਣ ਦੁਹਰਾਇਆ ਸ਼ਬਦ ਬੋਲ ਕੇ ਵੇਖ।'),
          option('beat','ਹਰ ਨਵੇਂ ਦ੍ਰਿਸ਼ ਨਾਲ ਫੇਰ ਸੁਣਨ ਵੱਲ ਮੁੜਨਾ।','ਗੱਲ ਬਦਲਦੇ ਸਾਰ ਉਹੀ ਬੋਲ ਪਰਤਦੇ ਹਨ।'))
      ],
      recall:ask('recall','ਸਾਥੀ ਨੂੰ ਅਸਮਾਨ ਯਾਦ ਹੈ ਪਰ ਸ਼ੁਰੂਆਤ ਭੁੱਲ ਗਈ। ਕੀ ਇਸ਼ਾਰਾ ਦੇਵੇਂਗਾ?','before',
        option('before','ਸਿੱਧਾਂ ਤੇ ਧਰਤੀ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਇੱਕੋ ਸ਼ਬਦ ਲੱਭ।','ਦੋਵੇਂ ਸੁਣਿਐ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ।'),
        option('after','ਹਰ ਪੰਕਤੀ ਦੇ ਅਖ਼ੀਰ ਉੱਤੇ ਧਰਤੀ ਲੱਭ।','ਧਰਤੀ ਇੱਕ ਦ੍ਰਿਸ਼ ਹੈ। ਸ਼ੁਰੂਆਤ ਵੇਖ।')),
      reflection:'ਕਿਹੜਾ ਦ੍ਰਿਸ਼ ਪੜ੍ਹਦਿਆਂ ਦੁਹਰਾਅ ਵੱਲ ਸਭ ਤੋਂ ਵੱਧ ਧਿਆਨ ਗਿਆ?'
    },
    {
      stage:'young',locale:'en',
      title:'When the night bus stops',
      goal:'Follow the change from the vastness of creation to the hold of death.',
      misconception:'The line about death promises a longer life.',
      scene:'The night bus stops in open country. You look up from a message about a funeral back home. The stars go on forever. A life can be so short.',
      explanation:'From whole worlds the pauri turns to ਕਾਲੁ, death. One way to hear the line is that death loses its hold over a life attuned to Naam. Remember the enormous lifespan imagined in pauri seven. Here Guru Nanak Dev Ji speaks of the joy of devotees.',
      exercises:[
        ask('words','Where does the focus change from worlds to mortality?','death',
          option('death','ਪੋਹਿ ਨ ਸਕੈ ਕਾਲੁ','Death and its reach come into view here.'),
          option('worlds','ਲੋਅ ਪਾਤਾਲ','The picture of worlds still fills this line.')),
        ask('reading','What distinguishes the two pauris?','hold',
          option('years','Seven imagines a long life. Eight tells how to secure it.','Look for a promise about years in eight. The emphasis has shifted.'),
          option('hold','Seven imagines length of life. Eight asks us to consider the hold of death.','The refrain speaks of joy.'))
      ],
      recall:ask('recall','What word would you circle to find the joy after the line on death?','joy',
        option('joy','ਵਿਗਾਸੁ','It evokes a blossoming in the devotees.'),
        option('pain','ਦੂਖ','This names the pain addressed in the last line.')),
      reflection:'Which image, if any, would you want to sit with a little longer?'
    },
    {
      stage:'young',locale:'hi',
      title:'रात की बस रुकी',
      goal:'सृष्टि के फैलाव से मृत्यु के असर तक पौड़ी का मोड़ पहचानें।',
      misconception:'मृत्यु वाली पंक्ति लंबी उम्र का वादा करती है।',
      scene:'रात की बस खुले मैदान के पास रुकी है। घर से किसी के गुज़रने का संदेश आया है। फ़ोन से नज़र उठाई तो दूर तक तारे थे। जीवन कितना छोटा हो सकता है।',
      explanation:'कई लोकों से बात ਕਾਲੁ यानी मृत्यु तक आती है। एक समझ यह है कि प्रभु का नाम मन लगाकर सुनने वाले पर मृत्यु का ज़ोर ढीला पड़ जाता है। सातवीं पौड़ी की लंबी उम्र याद करें। यहाँ गुरु नानक देव जी भक्तों के आनंद की बात करते हैं।',
      exercises:[
        ask('words','लोकों से मृत्यु की ओर बात कहाँ मुड़ती है?','death',
          option('worlds','ਲੋਅ ਪਾਤਾਲ','अभी कई लोकों का दृश्य है।'),
          option('death','ਪੋਹਿ ਨ ਸਕੈ ਕਾਲੁ','यहाँ मृत्यु और उसकी पहुँच की बात है।')),
        ask('reading','दोनों पउड़ियों में क्या अंतर है?','hold',
          option('hold','सातवीं में लंबी उम्र की कल्पना है। आठवीं में मृत्यु के ज़ोर पर ध्यान जाता है।','अंत में आनंद का ज़िक्र है।'),
          option('years','सातवीं की लंबी उम्र पाने का तरीक़ा आठवीं में है।','क्या आठवीं में बरसों का कोई वादा है? बात बदल गई है।'))
      ],
      recall:ask('recall','मृत्यु वाली पंक्ति के बाद आनंद के लिए किस शब्द पर गोला लगाएँगे?','joy',
        option('pain','ਦੂਖ','आख़िरी पंक्ति में यह दुख का ज़िक्र है।'),
        option('joy','ਵਿਗਾਸੁ','इससे भक्तों के मन के खिल उठने का भाव आता है।')),
      reflection:'किस दृश्य के साथ कुछ देर और ठहरना चाहेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਰਾਤ ਦੀ ਬੱਸ ਰੁਕੀ',
      goal:'ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਪਸਾਰੇ ਤੋਂ ਮੌਤ ਦੇ ਜ਼ੋਰ ਤੱਕ ਪਉੜੀ ਦਾ ਮੋੜ ਪਛਾਣੋ।',
      misconception:'ਮੌਤ ਵਾਲੀ ਪੰਕਤੀ ਲੰਮੀ ਉਮਰ ਦਾ ਵਾਅਦਾ ਕਰਦੀ ਹੈ।',
      scene:'ਰਾਤ ਦੀ ਬੱਸ ਖੁੱਲ੍ਹੇ ਮੈਦਾਨ ਕੋਲ ਰੁਕੀ ਹੈ। ਘਰੋਂ ਕਿਸੇ ਦੇ ਗੁਜ਼ਰ ਜਾਣ ਦਾ ਸੁਨੇਹਾ ਆਇਆ ਹੈ। ਫ਼ੋਨ ਤੋਂ ਨਜ਼ਰ ਚੁੱਕੀ ਤਾਂ ਦੂਰ ਤੱਕ ਤਾਰੇ ਸਨ। ਜ਼ਿੰਦਗੀ ਕਿੰਨੀ ਛੋਟੀ ਹੋ ਸਕਦੀ ਹੈ।',
      explanation:'ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਪਸਾਰੇ ਤੋਂ ਗੱਲ ਕਾਲੁ ਯਾਨੀ ਮੌਤ ਤੱਕ ਆਉਂਦੀ ਹੈ। ਇੱਕ ਸਮਝ ਇਹ ਹੈ ਕਿ ਪ੍ਰਭੂ ਦਾ ਨਾਮ ਮਨ ਲਾ ਕੇ ਸੁਣਨ ਵਾਲੇ ਉੱਤੇ ਮੌਤ ਦਾ ਜ਼ੋਰ ਢਿੱਲਾ ਪੈ ਜਾਂਦਾ ਹੈ। ਸੱਤਵੀਂ ਪਉੜੀ ਦੀ ਲੰਮੀ ਉਮਰ ਯਾਦ ਕਰੋ। ਇੱਥੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਭਗਤਾਂ ਦੇ ਅਨੰਦ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ।',
      exercises:[
        ask('words','ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਪਸਾਰੇ ਤੋਂ ਮੌਤ ਵੱਲ ਗੱਲ ਕਿੱਥੇ ਮੁੜਦੀ ਹੈ?','death',
          option('death','ਪੋਹਿ ਨ ਸਕੈ ਕਾਲੁ','ਇੱਥੇ ਮੌਤ ਤੇ ਉਹਦੀ ਪਹੁੰਚ ਦੀ ਗੱਲ ਹੈ।'),
          option('worlds','ਲੋਅ ਪਾਤਾਲ','ਅਜੇ ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਪਸਾਰੇ ਦੀ ਗੱਲ ਹੈ।')),
        ask('reading','ਦੋਹਾਂ ਪਉੜੀਆਂ ਵਿੱਚ ਕੀ ਫ਼ਰਕ ਹੈ?','hold',
          option('years','ਸੱਤਵੀਂ ਦੀ ਲੰਮੀ ਉਮਰ ਪਾਉਣ ਦਾ ਤਰੀਕਾ ਅੱਠਵੀਂ ਵਿੱਚ ਹੈ।','ਕੀ ਅੱਠਵੀਂ ਵਿੱਚ ਵਰ੍ਹਿਆਂ ਦਾ ਕੋਈ ਵਾਅਦਾ ਹੈ? ਗੱਲ ਬਦਲ ਗਈ ਹੈ।'),
          option('hold','ਸੱਤਵੀਂ ਵਿੱਚ ਲੰਮੀ ਉਮਰ ਦਾ ਖ਼ਿਆਲ ਹੈ। ਅੱਠਵੀਂ ਵਿੱਚ ਮੌਤ ਦੇ ਜ਼ੋਰ ਵੱਲ ਧਿਆਨ ਜਾਂਦਾ ਹੈ।','ਅਖ਼ੀਰ ਉੱਤੇ ਅਨੰਦ ਦਾ ਜ਼ਿਕਰ ਹੈ।'))
      ],
      recall:ask('recall','ਮੌਤ ਵਾਲੀ ਪੰਕਤੀ ਮਗਰੋਂ ਅਨੰਦ ਲਈ ਕਿਹੜੇ ਸ਼ਬਦ ਦੁਆਲੇ ਗੋਲਾ ਲਾਓਗੇ?','joy',
        option('joy','ਵਿਗਾਸੁ','ਇਸ ਤੋਂ ਭਗਤਾਂ ਦੇ ਮਨ ਦੇ ਖਿੜ ਉੱਠਣ ਦਾ ਭਾਵ ਆਉਂਦਾ ਹੈ।'),
        option('pain','ਦੂਖ','ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਵਿੱਚ ਇਹ ਦੁੱਖ ਦਾ ਜ਼ਿਕਰ ਹੈ।')),
      reflection:'ਕਿਹੜੇ ਦ੍ਰਿਸ਼ ਕੋਲ ਕੁਝ ਦੇਰ ਹੋਰ ਠਹਿਰਨਾ ਚਾਹੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'A question over the washing up',
      goal:'Read the refrain about joy, suffering and wrongdoing with care.',
      misconception:'If my sorrow returns, I must have listened badly.',
      scene:'After the family paath your brother stays to wash up. “I still miss her,” he says. “What am I doing wrong when I listen?”',
      explanation:'The closing lines hold together the blossoming of devotees and the dissolving of sorrow and wrongdoing through listening to Naam. This is a spiritual horizon. The pauri gives us no timetable for another person’s grief.',
      exercises:[
        ask('words','What does the closing line name together?','pair',
          option('joy','ਸਦਾ ਵਿਗਾਸੁ','That is the abiding joy of the line before.'),
          option('pair','ਦੂਖ ਪਾਪ','Suffering and wrongdoing are both named.')),
        ask('application','Which response makes room for his grief without judging how well he listened?','sit',
          option('sit','“I miss her too. Shall we sit with those two lines together?”','You can take the words seriously and make room for grief.'),
          option('count','“How many days have you tried listening so far?”','A count might help with routine. It cannot measure his listening by his loss.'))
      ],
      recall:ask('recall','Which reading of the refrain could guide your next conversation?','joy',
        option('proof','Joy must be visible before I can say someone listened.','The refrain gives no outward test for another person.'),
        option('joy','It speaks of deep joy in devotion even when I cannot see inside another’s experience.','That leaves their experience in their own hands.')),
      reflection:'What might you listen for when someone asks a question like his?'
    },
    {
      stage:'adult',locale:'hi',
      title:'बर्तन धोते हुए एक सवाल',
      goal:'आनंद, दुख और पाप की लौटती पंक्तियाँ ध्यान से पढ़ें।',
      misconception:'दुख लौट आया तो ज़रूर मेरे सुनने में कमी थी।',
      scene:'घर में पाठ के बाद भाई बर्तन धोने रुकता है। “उनकी याद अब भी आती है। सुनते समय मुझसे क्या ग़लती होती है?”',
      explanation:'अंत में भक्तों के मन का खिलना और नाम सुनने से दुख और पाप का मिटना साथ आते हैं। यह आध्यात्मिक अनुभव की बात है। किसी का शोक कब तक रहेगा, इसकी अवधि यहाँ तय नहीं की गई।',
      exercises:[
        ask('words','आख़िरी पंक्ति में किन दो बातों का ज़िक्र साथ है?','pair',
          option('pair','ਦੂਖ ਪਾਪ','दुख और पाप दोनों का नाम आया है।'),
          option('joy','ਸਦਾ ਵਿਗਾਸੁ','यह पहले वाली पंक्ति का सदा रहने वाला आनंद है।')),
        ask('application','कौन सा जवाब भाई के दुख को जगह देता है, बिना यह परखे कि उसने कितने ध्यान से सुना?','sit',
          option('count','“कितने दिन से सुनने की कोशिश कर रहे हो?”','गिनती दिनचर्या में काम आती है। दुख से सुनने की गहराई कैसे नापें?'),
          option('sit','“मुझे भी याद आती है। दोनों पंक्तियाँ साथ बैठकर पढ़ें?”','बाणी को गंभीरता से लेते हुए भी दुख के लिए जगह है।'))
      ],
      recall:ask('recall','अगली बातचीत में इन पंक्तियों का कौन सा भाव याद रखेंगे?','joy',
        option('joy','भक्ति में गहरा आनंद है। दूसरे के मन का हाल मुझसे छिपा हो सकता है।','अपने अनुभव के बारे में वे ख़ुद कह सकते हैं।'),
        option('proof','ध्यान से सुनने वाले की ख़ुशी बाहर दिखनी चाहिए।','यहाँ दूसरों को परखने की कोई बाहरी कसौटी नहीं है।')),
      reflection:'किसी के ऐसे सवाल में आप क्या सुनना चाहेंगे?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਭਾਂਡੇ ਮਾਂਜਦਿਆਂ ਇੱਕ ਸਵਾਲ',
      goal:'ਅਨੰਦ, ਦੁੱਖ ਤੇ ਪਾਪ ਦੀਆਂ ਮੁੜ ਆਉਂਦੀਆਂ ਪੰਕਤੀਆਂ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ।',
      misconception:'ਦੁੱਖ ਮੁੜ ਆਇਆ ਤਾਂ ਜ਼ਰੂਰ ਮੇਰੇ ਸੁਣਨ ਵਿੱਚ ਕੋਈ ਕਮੀ ਸੀ।',
      scene:'ਘਰ ਵਿੱਚ ਪਾਠ ਮਗਰੋਂ ਵੀਰ ਭਾਂਡੇ ਮਾਂਜਣ ਲਈ ਰੁਕਦਾ ਹੈ। “ਉਨ੍ਹਾਂ ਦੀ ਯਾਦ ਅਜੇ ਵੀ ਆਉਂਦੀ ਹੈ। ਸੁਣਨ ਵੇਲੇ ਮੈਥੋਂ ਕੀ ਗ਼ਲਤੀ ਹੁੰਦੀ ਹੈ?”',
      explanation:'ਅਖ਼ੀਰ ਉੱਤੇ ਭਗਤਾਂ ਦੇ ਮਨ ਦਾ ਖਿੜਨਾ ਤੇ ਨਾਮ ਸੁਣਨ ਨਾਲ ਦੁੱਖ ਤੇ ਪਾਪ ਦਾ ਮਿਟਣਾ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ। ਇਹ ਆਤਮਕ ਅਨੁਭਵ ਦੀ ਗੱਲ ਹੈ। ਕਿਸੇ ਦਾ ਸੋਗ ਕਿੰਨਾ ਚਿਰ ਰਹੇਗਾ, ਇਹਦੀ ਮਿਆਦ ਇੱਥੇ ਨਹੀਂ ਮਿੱਥੀ।',
      exercises:[
        ask('words','ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਵਿੱਚ ਕਿਹੜੀਆਂ ਦੋ ਗੱਲਾਂ ਦਾ ਜ਼ਿਕਰ ਇਕੱਠਾ ਹੈ?','pair',
          option('joy','ਸਦਾ ਵਿਗਾਸੁ','ਇਹ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਵਾਲੀ ਪੰਕਤੀ ਦਾ ਸਦਾ ਰਹਿਣ ਵਾਲਾ ਅਨੰਦ ਹੈ।'),
          option('pair','ਦੂਖ ਪਾਪ','ਦੁੱਖ ਤੇ ਪਾਪ ਦੋਹਾਂ ਦਾ ਨਾਂ ਆਇਆ ਹੈ।')),
        ask('application','ਕਿਹੜਾ ਜਵਾਬ ਭਰਾ ਦਾ ਦੁੱਖ ਸੁਣਦਾ ਹੈ, ਬਿਨਾਂ ਇਹ ਪਰਖੇ ਕਿ ਉਸ ਨੇ ਕਿੰਨੇ ਧਿਆਨ ਨਾਲ ਸੁਣਿਆ?','sit',
          option('sit','“ਮੈਨੂੰ ਵੀ ਯਾਦ ਆਉਂਦੀ ਹੈ। ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਇਕੱਠੇ ਬਹਿ ਕੇ ਪੜ੍ਹੀਏ?”','ਬਾਣੀ ਨੂੰ ਗੰਭੀਰਤਾ ਨਾਲ ਲੈਂਦਿਆਂ ਵੀ ਦੁੱਖ ਲਈ ਥਾਂ ਹੈ।'),
          option('count','“ਕਿੰਨੇ ਦਿਨਾਂ ਤੋਂ ਸੁਣਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰ ਰਿਹਾ ਹੈਂ?”','ਗਿਣਤੀ ਨੇਮ ਲਈ ਕੰਮ ਆਉਂਦੀ ਹੈ। ਦੁੱਖ ਤੋਂ ਸੁਣਨ ਦੀ ਡੂੰਘਾਈ ਕਿਵੇਂ ਮਿਣੀਏ?'))
      ],
      recall:ask('recall','ਅਗਲੀ ਗੱਲਬਾਤ ਵੇਲੇ ਇਨ੍ਹਾਂ ਪੰਕਤੀਆਂ ਦਾ ਕਿਹੜਾ ਭਾਵ ਚੇਤੇ ਰੱਖੋਗੇ?','joy',
        option('proof','ਧਿਆਨ ਨਾਲ ਸੁਣਨ ਵਾਲੇ ਦੀ ਖ਼ੁਸ਼ੀ ਬਾਹਰ ਦਿਸਣੀ ਚਾਹੀਦੀ ਹੈ।','ਇੱਥੇ ਦੂਜਿਆਂ ਨੂੰ ਪਰਖਣ ਦੀ ਕੋਈ ਬਾਹਰੀ ਕਸੌਟੀ ਨਹੀਂ ਹੈ।'),
        option('joy','ਭਗਤੀ ਵਿੱਚ ਡੂੰਘਾ ਅਨੰਦ ਹੈ। ਦੂਜੇ ਦੇ ਮਨ ਦਾ ਹਾਲ ਮੈਥੋਂ ਗੁੱਝਾ ਹੋ ਸਕਦਾ ਹੈ।','ਆਪਣੇ ਅਨੁਭਵ ਬਾਰੇ ਉਹ ਆਪ ਦੱਸ ਸਕਦੇ ਹਨ।')),
      reflection:'ਕਿਸੇ ਦੇ ਅਜਿਹੇ ਸਵਾਲ ਵਿੱਚ ਤੁਸੀਂ ਕੀ ਸੁਣਨਾ ਚਾਹੋਗੇ?'
    }
  ]
};
