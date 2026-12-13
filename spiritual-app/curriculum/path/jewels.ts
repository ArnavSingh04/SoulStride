import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const jewels:Objective = {
  id:'japji.6', order:6, passageId:'japji.6',
  lineIds:['jp.049','jp.050','jp.051','jp.052','jp.053'],
  author:'Guru Nanak Dev Ji', ang:2, prerequisites:['japji.5.giver'],
  quote:`ਤੀਰਥਿ ਨਾਵਾ ਜੇ ਤਿਸੁ ਭਾਵਾ ਵਿਣੁ ਭਾਣੇ ਕਿ ਨਾਇ ਕਰੀ ॥
ਜੇਤੀ ਸਿਰਠਿ ਉਪਾਈ ਵੇਖਾ ਵਿਣੁ ਕਰਮਾ ਕਿ ਮਿਲੈ ਲਈ ॥
ਮਤਿ ਵਿਚਿ ਰਤਨ ਜਵਾਹਰ ਮਾਣਿਕ ਜੇ ਇਕ ਗੁਰ ਕੀ ਸਿਖ ਸੁਣੀ ॥
ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ ॥
ਸਭਨਾ ਜੀਆ ਕਾ ਇਕੁ ਦਾਤਾ ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ ॥੬॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'Jewels without pockets',
      goal:'Find where the jewels are in the picture Guru Nanak Dev Ji gives us.',
      misconception:'The jewels in the line are things I can put in a pocket.',
      scene:'Imagine finding a ruby on a path. Pat your pockets. Where would you keep it? Now try to find the jewels in the middle line.',
      explanation:'Guru Nanak Dev Ji pictures jewels in our understanding. How can we find something so precious? Listen to even one teaching of the Guru. The pauri ends with one to remember, the one Giver of all.',
      exercises:[
        ask('words','Where does the line put the jewels?','mind',
          option('mind','ਮਤਿ ਵਿਚਿ','In our understanding. That’s a place without pockets!'),
          option('place','ਤੀਰਥਿ','This points to a place people visit on pilgrimage. Look right before ਰਤਨ.')),
        ask('reading','What can be precious like a jewel here?','teaching',
          option('stone','A shiny stone I bring back from a trip.','That might be a lovely keepsake. What does the line ask you to listen to?'),
          option('teaching','One teaching I hear and carry in my mind.','Even one teaching of the Guru can give you something to treasure.'))
      ],
      recall:ask('recall','Your pockets are empty on the way to school. What can you still take with you from the last line?','giver',
        option('giver','All living beings have one Giver.','You found the reminder at the end of the pauri.'),
        option('ruby','The colour of a ruby.','That came from our picture. Look for ਇਕੁ ਦਾਤਾ in the last line.')),
      reflection:'Which words would you put in an invisible treasure box?'
    },
    {
      stage:'child',locale:'hi',
      title:'बिना जेब के रत्न',
      goal:'देखो कि गुरु नानक देव जी की तस्वीर में रत्न कहाँ हैं।',
      misconception:'पंक्ति वाले रत्न मैं जेब में रख सकता हूँ।',
      scene:'सोचो कि रास्ते में लाल माणिक मिला। अपनी जेबें टटोलो। इसे कहाँ रखोगे? अब बीच की पंक्ति में रत्न ढूँढ़ो।',
      explanation:'गुरु नानक देव जी हमारी समझ में रत्नों की तस्वीर दिखाते हैं। इतनी क़ीमती चीज़ कैसे मिले? गुरु की एक सीख भी ध्यान से सुनो। पौड़ी के अंत में याद रखने की एक बात है, सारे जीवों का एक दाता है।',
      exercises:[
        ask('words','पंक्ति में रत्न कहाँ रखे हैं?','mind',
          option('place','ਤੀਰਥਿ','यह उस जगह की बात है जहाँ लोग तीर्थ करने जाते हैं। ਰਤਨ से ठीक पहले देखो।'),
          option('mind','ਮਤਿ ਵਿਚਿ','हमारी समझ में। इस जगह को जेब नहीं चाहिए!')),
        ask('reading','यहाँ रत्न जैसी क़ीमती चीज़ क्या हो सकती है?','teaching',
          option('teaching','एक सीख जो सुनकर मन में रख लूँ।','गुरु की एक सीख भी सँभालकर रखने वाला ख़ज़ाना हो सकती है।'),
          option('stone','एक चमकीला पत्थर जो यात्रा से लाऊँ।','वह सुंदर निशानी हो सकती है। पंक्ति में क्या सुनने को कहा है?'))
      ],
      recall:ask('recall','स्कूल जाते वक़्त जेबें ख़ाली हैं। आख़िरी पंक्ति से क्या साथ ले जा सकते हो?','giver',
        option('ruby','माणिक का रंग।','वह हमारी तस्वीर से आया था। आख़िरी पंक्ति में ਇਕੁ ਦਾਤਾ देखो।'),
        option('giver','सारे जीवों का एक दाता है।','तुमने अंत की याद रखने वाली बात खोज ली।')),
      reflection:'कौन से शब्द एक अनदेखे ख़ज़ाने के डिब्बे में रखोगे?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਜੇਬਾਂ ਤੋਂ ਬਿਨਾਂ ਰਤਨ',
      goal:'ਵੇਖੋ ਕਿ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੀ ਤਸਵੀਰ ਵਿੱਚ ਰਤਨ ਕਿੱਥੇ ਹਨ।',
      misconception:'ਪੰਕਤੀ ਵਾਲੇ ਰਤਨ ਮੈਂ ਜੇਬ ਵਿੱਚ ਰੱਖ ਸਕਦਾ ਹਾਂ।',
      scene:'ਸੋਚ ਰਾਹ ਵਿੱਚ ਲਾਲ ਮਾਣਕ ਲੱਭ ਪਿਆ। ਆਪਣੀਆਂ ਜੇਬਾਂ ਟੋਹ। ਇਹਨੂੰ ਕਿੱਥੇ ਰੱਖੇਂਗਾ? ਹੁਣ ਵਿਚਕਾਰਲੀ ਪੰਕਤੀ ਵਿੱਚ ਰਤਨ ਲੱਭ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਾਡੀ ਮੱਤ ਵਿੱਚ ਰਤਨਾਂ ਦੀ ਤਸਵੀਰ ਵਿਖਾਉਂਦੇ ਹਨ। ਏਨੀ ਕੀਮਤੀ ਚੀਜ਼ ਕਿਵੇਂ ਲੱਭੇ? ਗੁਰੂ ਦੀ ਇੱਕ ਸਿੱਖਿਆ ਵੀ ਧਿਆਨ ਨਾਲ ਸੁਣ। ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਚੇਤੇ ਰੱਖਣ ਵਾਲੀ ਇੱਕ ਗੱਲ ਹੈ, ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਇੱਕ ਦਾਤਾ ਹੈ।',
      exercises:[
        ask('words','ਪੰਕਤੀ ਵਿੱਚ ਰਤਨ ਕਿੱਥੇ ਰੱਖੇ ਹਨ?','mind',
          option('mind','ਮਤਿ ਵਿਚਿ','ਸਾਡੀ ਸਮਝ ਵਿੱਚ। ਇਸ ਥਾਂ ਨੂੰ ਜੇਬ ਨਹੀਂ ਚਾਹੀਦੀ!'),
          option('place','ਤੀਰਥਿ','ਇਹ ਤਾਂ ਉਸ ਥਾਂ ਦੀ ਗੱਲ ਹੈ ਜਿੱਥੇ ਲੋਕ ਤੀਰਥ ਕਰਨ ਜਾਂਦੇ ਹਨ। ਰਤਨ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਵੇਖ।')),
        ask('reading','ਇੱਥੇ ਰਤਨ ਜਿੰਨੀ ਕੀਮਤੀ ਚੀਜ਼ ਕੀ ਹੋ ਸਕਦੀ ਹੈ?','teaching',
          option('stone','ਇੱਕ ਚਮਕੀਲਾ ਪੱਥਰ ਜੋ ਸਫ਼ਰ ਤੋਂ ਲਿਆਵਾਂ।','ਉਹ ਸੋਹਣੀ ਨਿਸ਼ਾਨੀ ਹੋ ਸਕਦੀ ਹੈ। ਪੰਕਤੀ ਵਿੱਚ ਕੀ ਸੁਣਨ ਲਈ ਆਖਿਆ ਹੈ?'),
          option('teaching','ਇੱਕ ਸਿੱਖਿਆ ਜੋ ਸੁਣ ਕੇ ਮਨ ਵਿੱਚ ਰੱਖ ਲਵਾਂ।','ਗੁਰੂ ਦੀ ਇੱਕ ਸਿੱਖਿਆ ਵੀ ਸਾਂਭ ਕੇ ਰੱਖਣ ਵਾਲਾ ਖ਼ਜ਼ਾਨਾ ਹੋ ਸਕਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਸਕੂਲ ਜਾਂਦਿਆਂ ਜੇਬਾਂ ਖ਼ਾਲੀ ਹਨ। ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਤੋਂ ਕੀ ਨਾਲ ਲੈ ਜਾ ਸਕਦਾ ਹੈਂ?','giver',
        option('giver','ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਇੱਕ ਦਾਤਾ ਹੈ।','ਤੂੰ ਅਖ਼ੀਰ ਦੀ ਚੇਤੇ ਰੱਖਣ ਵਾਲੀ ਗੱਲ ਲੱਭ ਲਈ।'),
        option('ruby','ਮਾਣਕ ਦਾ ਰੰਗ।','ਉਹ ਤਾਂ ਸਾਡੀ ਤਸਵੀਰ ਵਿੱਚੋਂ ਆਇਆ ਸੀ। ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਵਿੱਚ ਇਕੁ ਦਾਤਾ ਵੇਖ।')),
      reflection:'ਕਿਹੜੇ ਸ਼ਬਦ ਇੱਕ ਅਣਦਿੱਸੇ ਖ਼ਜ਼ਾਨੇ ਦੇ ਡੱਬੇ ਵਿੱਚ ਰੱਖੇਂਗਾ?'
    },
    {
      stage:'teen',locale:'en',
      title:'Have we read this bit already?',
      goal:'Recognise a repeated prayer and locate it by what comes before.',
      misconception:'A repeated line means the reader has lost their place.',
      scene:'You are following paath with a younger cousin. At ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ he whispers, “You went back a page!” You remember hearing it too.',
      explanation:'Pauris five and six end with the same prayer to remember the one Giver. In pauri five we hear about the limits of speech. Here Guru Nanak Dev Ji has just pictured jewels in the mind if we listen to the Guru’s teaching. The return matters.',
      exercises:[
        ask('words','Which words just before the prayer confirm you are in pauri six?','gems',
          option('prayer','ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ','You found the words that return. Can you look one line earlier?'),
          option('gems','ਮਤਿ ਵਿਚਿ ਰਤਨ','The jewels locate this occurrence. The earlier pauri approaches the prayer another way.')),
        ask('reading','Why might this prayer follow the jewel image?','example',
          option('example','It gives us one understanding to treasure, the one Giver of all.','Read ਇਕ ਗੁਰ ਕੀ ਸਿਖ and then ਇਕੁ ਦਾਤਾ. The prayer lets us carry a teaching away.'),
          option('skip','It signals that we can skip straight to pauri seven.','Skipping would lose the connection between listening to a teaching and the one Giver.'))
      ],
      recall:ask('recall','You join a reading midway through the shared prayer. What could you check before announcing a pauri number?','number',
        option('words','Whether the reader said ਗੁਰਾ ਇਕ.','Both occurrences begin that way. You still have two possibilities.'),
        option('number','The closing number in the text, ੫ or ੬.','The words return, and the printed number identifies the occurrence.')),
      reflection:'When has the same line felt different the second time around?'
    },
    {
      stage:'teen',locale:'hi',
      title:'क्या यह अभी पढ़ा था?',
      goal:'लौटती अरदास पहचानो और पिछली पंक्ति से उसकी जगह ढूँढ़ो।',
      misconception:'वही पंक्ति फिर आई तो पाठ करने वाला जगह भूल गया होगा।',
      scene:'तुम छोटे भाई के साथ पाठ पढ़ रहे हो। ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ पर वह धीरे से बोला, “तुम पीछे चले गए!” तुम्हें भी याद है कि ये शब्द सुने थे।',
      explanation:'पाँचवीं और छठी पौड़ी के अंत में एक दाता को याद रखने की वही अरदास है। पाँचवीं में पहले वर्णन की सीमा थी। यहाँ गुरु नानक देव जी ने अभी गुरु की सीख सुनने पर मति में रत्नों की तस्वीर दिखाई है। इसी जगह अरदास फिर आती है।',
      exercises:[
        ask('words','अरदास से ठीक पहले कौन से शब्द बताते हैं कि यह छठी पौड़ी है?','gems',
          option('gems','ਮਤਿ ਵਿਚਿ ਰਤਨ','रत्नों से इस जगह का पता चला। पिछली पौड़ी में अरदास तक रास्ता अलग था।'),
          option('prayer','ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ','तुमने लौटते शब्द पकड़ लिए। एक पंक्ति पीछे देख सकते हो?')),
        ask('reading','रत्नों की तस्वीर के बाद यह अरदास क्यों आई होगी?','example',
          option('skip','यह इशारा है कि सीधे सातवीं पौड़ी पर जा सकते हैं।','छोड़ने से सीख सुनने और एक दाता के बीच का रिश्ता छूट जाएगा।'),
          option('example','यह सँभालने के लिए एक समझ देती है कि सारे जीवों का एक दाता है।','ਇਕ ਗੁਰ ਕੀ ਸਿਖ के बाद ਇਕੁ ਦਾਤਾ पढ़ो। अरदास से एक सीख साथ ले जा सकते हो।'))
      ],
      recall:ask('recall','तुम लौटती अरदास के बीच में आ मिले। पौड़ी का नंबर बताने से पहले क्या जाँचोगे?','number',
        option('number','अंत में लिखा अंक, ੫ या ੬।','शब्द फिर आए हैं। लिखा हुआ अंक जगह बताता है।'),
        option('words','क्या पाठ करने वाले ने ਗੁਰਾ ਇਕ कहा।','दोनों में शुरुआत ऐसी है। अभी दो जगहें हो सकती हैं।')),
      reflection:'कब एक ही पंक्ति दूसरी बार सुनने पर कुछ अलग लगी?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਕੀ ਇਹ ਹੁਣੇ ਪੜ੍ਹਿਆ ਸੀ?',
      goal:'ਮੁੜ ਆਉਂਦੀ ਅਰਦਾਸ ਪਛਾਣੋ ਤੇ ਪਿਛਲੀ ਪੰਕਤੀ ਤੋਂ ਉਹਦੀ ਥਾਂ ਲੱਭੋ।',
      misconception:'ਉਹੀ ਪੰਕਤੀ ਫੇਰ ਆਈ ਤਾਂ ਪਾਠੀ ਥਾਂ ਭੁੱਲ ਗਿਆ ਹੋਵੇਗਾ।',
      scene:'ਤੂੰ ਛੋਟੇ ਵੀਰ ਨਾਲ ਪਾਠ ਪੜ੍ਹ ਰਿਹਾ ਹੈਂ। ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ ਉੱਤੇ ਉਹ ਹੌਲੀ ਜਿਹੀ ਬੋਲਿਆ, “ਤੂੰ ਪਿੱਛੇ ਚਲਾ ਗਿਆ!” ਤੈਨੂੰ ਵੀ ਚੇਤੇ ਹੈ ਕਿ ਇਹ ਸ਼ਬਦ ਸੁਣੇ ਸਨ।',
      explanation:'ਪੰਜਵੀਂ ਤੇ ਛੇਵੀਂ ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਇੱਕ ਦਾਤੇ ਨੂੰ ਚੇਤੇ ਰੱਖਣ ਦੀ ਉਹੀ ਅਰਦਾਸ ਹੈ। ਪੰਜਵੀਂ ਵਿੱਚ ਪਹਿਲਾਂ ਬਿਆਨ ਦੀ ਹੱਦ ਸੀ। ਇੱਥੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨੇ ਹੁਣੇ ਗੁਰੂ ਦੀ ਸਿੱਖਿਆ ਸੁਣਨ ’ਤੇ ਮੱਤ ਵਿੱਚ ਰਤਨਾਂ ਦੀ ਤਸਵੀਰ ਵਿਖਾਈ ਹੈ। ਇਸੇ ਥਾਂ ਅਰਦਾਸ ਮੁੜਦੀ ਹੈ।',
      exercises:[
        ask('words','ਅਰਦਾਸ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕਿਹੜੇ ਸ਼ਬਦ ਦੱਸਦੇ ਹਨ ਕਿ ਇਹ ਛੇਵੀਂ ਪਉੜੀ ਹੈ?','gems',
          option('prayer','ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ','ਤੂੰ ਮੁੜ ਆਉਂਦੇ ਸ਼ਬਦ ਪਛਾਣ ਲਏ। ਇੱਕ ਪੰਕਤੀ ਪਿੱਛੇ ਵੇਖ ਸਕਦਾ ਹੈਂ?'),
          option('gems','ਮਤਿ ਵਿਚਿ ਰਤਨ','ਰਤਨਾਂ ਤੋਂ ਇਸ ਥਾਂ ਦਾ ਪਤਾ ਲੱਗਾ। ਪਿਛਲੀ ਪਉੜੀ ਵਿੱਚ ਅਰਦਾਸ ਤੱਕ ਰਾਹ ਵੱਖਰਾ ਸੀ।')),
        ask('reading','ਰਤਨਾਂ ਦੀ ਤਸਵੀਰ ਪਿੱਛੋਂ ਇਹ ਅਰਦਾਸ ਕਿਉਂ ਆਈ ਹੋਵੇਗੀ?','example',
          option('example','ਇਹ ਸਾਂਭਣ ਲਈ ਇੱਕ ਸਮਝ ਦਿੰਦੀ ਹੈ ਕਿ ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਇੱਕ ਦਾਤਾ ਹੈ।','ਇਕ ਗੁਰ ਕੀ ਸਿਖ ਤੋਂ ਅੱਗੇ ਇਕੁ ਦਾਤਾ ਪੜ੍ਹ। ਅਰਦਾਸ ਤੋਂ ਇੱਕ ਸਿੱਖਿਆ ਨਾਲ ਲੈ ਜਾ ਸਕਦਾ ਹੈਂ।'),
          option('skip','ਇਹ ਇਸ਼ਾਰਾ ਹੈ ਕਿ ਸਿੱਧੇ ਸੱਤਵੀਂ ਪਉੜੀ ਵੱਲ ਜਾ ਸਕਦੇ ਹਾਂ।','ਛੱਡਣ ਨਾਲ ਸਿੱਖਿਆ ਸੁਣਨ ਤੇ ਇੱਕ ਦਾਤੇ ਵਿਚਲੀ ਸਾਂਝ ਰਹਿ ਜਾਵੇਗੀ।'))
      ],
      recall:ask('recall','ਤੂੰ ਮੁੜਦੀ ਅਰਦਾਸ ਦੇ ਵਿਚਕਾਰ ਆ ਰਲਿਆ। ਪਉੜੀ ਦਾ ਨੰਬਰ ਦੱਸਣ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਵੇਖੇਂਗਾ?','number',
        option('words','ਕੀ ਪਾਠੀ ਨੇ ਗੁਰਾ ਇਕ ਆਖਿਆ।','ਦੋਹਾਂ ਦਾ ਮੁੱਢ ਇੰਜ ਹੀ ਹੈ। ਅਜੇ ਦੋ ਥਾਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ।'),
        option('number','ਅਖ਼ੀਰ ਵਿੱਚ ਲਿਖਿਆ ਅੰਕ, ੫ ਜਾਂ ੬।','ਸ਼ਬਦ ਮੁੜੇ ਹਨ। ਲਿਖਿਆ ਅੰਕ ਥਾਂ ਦੱਸਦਾ ਹੈ।')),
      reflection:'ਕਦੋਂ ਇੱਕੋ ਪੰਕਤੀ ਦੂਜੀ ਵਾਰ ਸੁਣ ਕੇ ਕੁਝ ਵੱਖਰੀ ਲੱਗੀ?'
    },
    {
      stage:'young',locale:'en',
      title:'A condition in the first line',
      goal:'Hear the question about pilgrimage without turning it into a rule about travel.',
      misconception:'Making the trip automatically proves spiritual achievement.',
      scene:'Your friends are planning a pilgrimage. You can just afford the fare if you skip a family visit. Someone says the trip itself will guarantee a spiritual breakthrough.',
      explanation:'In pauri six, Guru Nanak Dev Ji puts a condition beside bathing at a pilgrimage place. What matters is what pleases the One. The pauri asks what we can receive and then locates jewels in the understanding that listens to the Guru.',
      exercises:[
        ask('words','Which phrase would the guarantee leave out?','if',
          option('bath','ਤੀਰਥਿ ਨਾਵਾ','These are the words about bathing. Look for the condition that follows.'),
          option('if','ਜੇ ਤਿਸੁ ਭਾਵਾ','ਜੇ opens the question of what pleases the One. The journey alone cannot settle it.')),
        ask('application','Which response lets you consider the journey without overstating the line?','listen',
          option('listen','“I’d like to go. I can also ask what I’m listening for, whether I travel or stay.”','You leave room for a meaningful visit and for the teaching that can reach you at home.'),
          option('refuse','“The question tells me that all travel for worship is pointless.”','A question about what makes an act meaningful is narrower than a ban on travel.'),
          option('distance','“Perhaps a longer journey will make the result more certain.”','A longer journey changes the fare. What has it changed about ਜੇ ਤਿਸੁ ਭਾਵਾ?'))
      ],
      recall:ask('recall','You hear a teaching on an ordinary train ride. What makes the jewel image relevant?','hear',
        option('ticket','The cost of the ticket shows how valuable the day was.','The value in the image is located in ਮਤਿ, our understanding.'),
        option('hear','The line links the jewels to hearing even one teaching of the Guru.','ਜੇ ਇਕ ਗੁਰ ਕੀ ਸਿਖ ਸੁਣੀ brings listening into view wherever you are.')),
      reflection:'What might you hope to hear on a journey you value?'
    },
    {
      stage:'young',locale:'hi',
      title:'पहली पंक्ति में एक शर्त',
      goal:'तीर्थ का सवाल समझें और यात्रा का फ़ैसला अलग रखें।',
      misconception:'यात्रा कर लेने से आत्मिक उपलब्धि तय हो जाती है।',
      scene:'दोस्त तीर्थ जाने की योजना बना रहे हैं। घर जाने की बारी छोड़ें तो किराया जुट जाएगा। किसी ने कहा कि बस वहाँ पहुँचने से आध्यात्मिक जीवन बदलना तय है।',
      explanation:'छठी पौड़ी में गुरु नानक देव जी तीर्थ पर स्नान की बात के साथ एक शर्त रखते हैं। अहम है कि करतार को क्या भाता है। फिर सवाल आता है कि हमें क्या मिल सकता है। रत्न उस मति में हैं जो गुरु की सीख सुनती है।',
      exercises:[
        ask('words','पक्का नतीजा बताने में कौन से शब्द छूट जाएँगे?','if',
          option('if','ਜੇ ਤਿਸੁ ਭਾਵਾ','ਜੇ के साथ सवाल आता है कि करतार को क्या भाता है। सिर्फ़ यात्रा से यह तय नहीं होता।'),
          option('bath','ਤੀਰਥਿ ਨਾਵਾ','ये स्नान वाले शब्द हैं। आगे की शर्त देखें।')),
        ask('application','किस जवाब में पंक्ति का भाव सँभालकर यात्रा पर विचार कर सकते हैं?','listen',
          option('distance','“शायद लंबी यात्रा से नतीजा और पक्का होगा।”','लंबी यात्रा से किराया बदला। ਜੇ ਤਿਸੁ ਭਾਵਾ में क्या बदला?'),
          option('listen','“जाने का मन है। घर रहूँ या जाऊँ, यह भी सोचूँ कि मैं क्या सुनना चाहता हूँ।”','आपने यात्रा के अर्थ और घर तक पहुँचने वाली सीख दोनों के लिए जगह रखी।'),
          option('refuse','“सवाल का अर्थ है कि हर तीर्थयात्रा बेकार है।”','किसी काम के अर्थ पर सवाल उठाना हर यात्रा पर रोक लगाने से अलग है।'))
      ],
      recall:ask('recall','रोज़ की ट्रेन में गुरु की एक सीख सुनी। रत्नों की तस्वीर कैसे जुड़ती है?','hear',
        option('hear','रत्नों का रिश्ता गुरु की एक सीख भी सुनने से है।','ਜੇ ਇਕ ਗੁਰ ਕੀ ਸਿਖ ਸੁਣੀ में सुनने की बात है, आप जहाँ भी हों।'),
        option('ticket','टिकट के दाम से दिन की क़ीमत पता चलती है।','रत्न ਮਤਿ यानी हमारी समझ में हैं।')),
      reflection:'अपनी किसी ख़ास यात्रा में आप क्या सुनने की उम्मीद रखेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਪਹਿਲੀ ਪੰਕਤੀ ਵਿੱਚ ਇੱਕ ਸ਼ਰਤ',
      goal:'ਤੀਰਥ ਦਾ ਸਵਾਲ ਸਮਝੋ ਤੇ ਸਫ਼ਰ ਦਾ ਫ਼ੈਸਲਾ ਵੱਖਰਾ ਰੱਖੋ।',
      misconception:'ਯਾਤਰਾ ਕਰ ਲੈਣ ਨਾਲ ਆਤਮਕ ਪ੍ਰਾਪਤੀ ਪੱਕੀ ਹੋ ਜਾਂਦੀ ਹੈ।',
      scene:'ਦੋਸਤ ਤੀਰਥ ਜਾਣ ਦੀ ਵਿਉਂਤ ਬਣਾ ਰਹੇ ਹਨ। ਘਰ ਜਾਣ ਦੀ ਵਾਰੀ ਛੱਡੋ ਤਾਂ ਕਿਰਾਇਆ ਜੁੜ ਜਾਵੇਗਾ। ਕਿਸੇ ਆਖਿਆ ਕਿ ਬਸ ਉੱਥੇ ਪਹੁੰਚਿਆਂ ਆਤਮਕ ਜੀਵਨ ਬਦਲਣਾ ਪੱਕਾ ਹੈ।',
      explanation:'ਛੇਵੀਂ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਤੀਰਥ ਉੱਤੇ ਇਸ਼ਨਾਨ ਦੀ ਗੱਲ ਨਾਲ ਇੱਕ ਸ਼ਰਤ ਰੱਖਦੇ ਹਨ। ਅਹਿਮ ਹੈ ਕਿ ਕਰਤਾਰ ਨੂੰ ਕੀ ਭਾਉਂਦਾ ਹੈ। ਫੇਰ ਸਵਾਲ ਆਉਂਦਾ ਹੈ ਕਿ ਸਾਨੂੰ ਕੀ ਮਿਲ ਸਕਦਾ ਹੈ। ਰਤਨ ਉਸ ਮੱਤ ਵਿੱਚ ਹਨ ਜੋ ਗੁਰੂ ਦੀ ਸਿੱਖਿਆ ਸੁਣਦੀ ਹੈ।',
      exercises:[
        ask('words','ਪੱਕਾ ਨਤੀਜਾ ਦੱਸਣ ਲੱਗਿਆਂ ਕਿਹੜੇ ਸ਼ਬਦ ਰਹਿ ਜਾਣਗੇ?','if',
          option('bath','ਤੀਰਥਿ ਨਾਵਾ','ਇਹ ਇਸ਼ਨਾਨ ਵਾਲੇ ਸ਼ਬਦ ਹਨ। ਅਗਲੀ ਸ਼ਰਤ ਵੇਖੋ।'),
          option('if','ਜੇ ਤਿਸੁ ਭਾਵਾ','ਜੇ ਨਾਲ ਸਵਾਲ ਆਉਂਦਾ ਹੈ ਕਿ ਕਰਤਾਰ ਨੂੰ ਕੀ ਭਾਉਂਦਾ ਹੈ। ਇਕੱਲੀ ਯਾਤਰਾ ਨਾਲ ਇਹ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਪੰਕਤੀ ਦਾ ਭਾਵ ਸਾਂਭ ਕੇ ਯਾਤਰਾ ਬਾਰੇ ਸੋਚ ਸਕਦੇ ਹਾਂ?','listen',
          option('refuse','“ਸਵਾਲ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਹਰ ਤੀਰਥ ਯਾਤਰਾ ਬੇਕਾਰ ਹੈ।”','ਕਿਸੇ ਕੰਮ ਦੇ ਅਰਥ ਬਾਰੇ ਸਵਾਲ ਚੁੱਕਣਾ ਹਰ ਯਾਤਰਾ ਉੱਤੇ ਰੋਕ ਲਾਉਣ ਤੋਂ ਵੱਖਰਾ ਹੈ।'),
          option('distance','“ਸ਼ਾਇਦ ਲੰਮੇ ਸਫ਼ਰ ਨਾਲ ਨਤੀਜਾ ਹੋਰ ਪੱਕਾ ਹੋਵੇ।”','ਲੰਮੇ ਸਫ਼ਰ ਨਾਲ ਕਿਰਾਇਆ ਬਦਲਿਆ। ਜੇ ਤਿਸੁ ਭਾਵਾ ਵਿੱਚ ਕੀ ਬਦਲਿਆ?'),
          option('listen','“ਜਾਣ ਨੂੰ ਜੀ ਕਰਦਾ ਹੈ। ਘਰ ਰਹਾਂ ਜਾਂ ਜਾਵਾਂ, ਇਹ ਵੀ ਸੋਚਾਂ ਕਿ ਮੈਂ ਕੀ ਸੁਣਨਾ ਚਾਹੁੰਦਾ ਹਾਂ।”','ਤੁਸੀਂ ਯਾਤਰਾ ਦੇ ਅਰਥ ਤੇ ਘਰ ਤੱਕ ਪਹੁੰਚਣ ਵਾਲੀ ਸਿੱਖਿਆ ਦੋਹਾਂ ਲਈ ਥਾਂ ਰੱਖੀ।'))
      ],
      recall:ask('recall','ਰੋਜ਼ ਵਾਲੀ ਰੇਲ ਵਿੱਚ ਗੁਰੂ ਦੀ ਇੱਕ ਸਿੱਖਿਆ ਸੁਣੀ। ਰਤਨਾਂ ਦੀ ਤਸਵੀਰ ਕਿਵੇਂ ਜੁੜਦੀ ਹੈ?','hear',
        option('ticket','ਟਿਕਟ ਦੇ ਮੁੱਲ ਤੋਂ ਦਿਨ ਦੀ ਕੀਮਤ ਪਤਾ ਲੱਗਦੀ ਹੈ।','ਰਤਨ ਮਤਿ ਭਾਵ ਸਾਡੀ ਸਮਝ ਵਿੱਚ ਹਨ।'),
        option('hear','ਰਤਨਾਂ ਦਾ ਸਬੰਧ ਗੁਰੂ ਦੀ ਇੱਕ ਸਿੱਖਿਆ ਵੀ ਸੁਣਨ ਨਾਲ ਹੈ।','ਜੇ ਇਕ ਗੁਰ ਕੀ ਸਿਖ ਸੁਣੀ ਵਿੱਚ ਸੁਣਨ ਦੀ ਗੱਲ ਹੈ, ਤੁਸੀਂ ਜਿੱਥੇ ਵੀ ਹੋਵੋ।')),
      reflection:'ਆਪਣੇ ਕਿਸੇ ਖ਼ਾਸ ਸਫ਼ਰ ਵਿੱਚ ਤੁਸੀਂ ਕੀ ਸੁਣਨ ਦੀ ਆਸ ਰੱਖੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'One teaching at the table',
      goal:'Follow the change from looking across creation to listening for one teaching.',
      misconception:'The list of places I have visited measures what I have learned.',
      scene:'After a family trip, you spread photographs across the table. An older relative asks about one thing you heard that you want to remember. You start listing the places you visited.',
      explanation:'In pauri six, Guru Nanak Dev Ji asks about bathing on pilgrimage and looks across creation, asking what we can receive. Then the scale changes. Jewels appear in the mind through hearing even one teaching. The prayer about the one Giver returns.',
      exercises:[
        ask('words','What signals the widest view before the image of jewels?','creation',
          option('creation','ਜੇਤੀ ਸਿਰਠਿ ਉਪਾਈ ਵੇਖਾ','The view opens out to creation. The next line takes us into our understanding.'),
          option('one','ਇਕ ਗੁਰ ਕੀ ਸਿਖ','Here the focus has narrowed to a single teaching. Read back one line.')),
        ask('application','What could you add to the photographs to answer the question?','insight',
          option('map','A map showing how far we travelled in one week.','That would preserve the route. Your relative asked about a teaching worth keeping.'),
          option('insight','A note about recognising one Giver even when our family is divided.','The closing prayer gives you one thought to carry from the trip into life at this table.'))
      ],
      recall:ask('recall','During paath you hear the prayer about the Giver twice. What brings us to it the second time?','jewels',
        option('jewels','The value of hearing one teaching, pictured as jewels.','This is the setting of the shared ending in pauri six.'),
        option('limits','The limits of saying all that one knows.','That leads to the earlier occurrence in pauri five.')),
      reflection:'Which teaching could you share without needing to show a photograph?'
    },
    {
      stage:'adult',locale:'hi',
      title:'मेज़ पर एक सीख',
      goal:'पूरी सृष्टि को देखने से एक सीख सुनने तक का मोड़ पहचानें।',
      misconception:'जितनी जगहें देखीं उतनी ही सीख मिली।',
      scene:'परिवार के साथ यात्रा से लौटकर आपने मेज़ पर तस्वीरें फैलाईं। एक बुज़ुर्ग पूछते हैं कि ऐसी कौन सी एक बात सुनी जो याद रखना चाहेंगे। आप जगहों के नाम गिनाने लगे।',
      explanation:'छठी पौड़ी में गुरु नानक देव जी तीर्थ पर स्नान का सवाल उठाते हैं। सृष्टि को देखते हुए पूछते हैं कि हमें क्या मिल सकता है। फिर ध्यान बदलता है। गुरु की एक सीख भी सुनने से मति में रत्न हैं। एक दाता की अरदास लौटती है।',
      exercises:[
        ask('words','रत्नों की तस्वीर से पहले सबसे बड़ा दायरा किन शब्दों में दिखता है?','creation',
          option('one','ਇਕ ਗੁਰ ਕੀ ਸਿਖ','यहाँ ध्यान एक सीख पर आ गया। एक पंक्ति पीछे पढ़ें।'),
          option('creation','ਜੇਤੀ ਸਿਰਠਿ ਉਪਾਈ ਵੇਖਾ','नज़र पूरी सृष्टि तक जाती है। अगली पंक्ति में हमारी समझ के अंदर आती है।')),
        ask('application','बुज़ुर्ग के सवाल का जवाब देने के लिए तस्वीरों में क्या जोड़ सकते हैं?','insight',
          option('insight','एक पर्ची कि परिवार में मतभेद हो तब भी एक दाता को पहचानना है।','आख़िरी अरदास से एक बात यात्रा से घर की मेज़ तक आ गई।'),
          option('map','नक़्शा कि एक हफ़्ते में कितनी दूर गए।','इससे रास्ता याद रहेगा। उन्होंने याद रखने लायक सीख के बारे में पूछा था।'))
      ],
      recall:ask('recall','पाठ में एक दाता की अरदास दो बार सुनी। दूसरी बार उससे पहले क्या आता है?','jewels',
        option('limits','जानते हुए भी सब कह पाने की सीमा।','यह पाँचवीं पौड़ी में पहले वाली जगह है।'),
        option('jewels','रत्नों की तस्वीर से एक सीख सुनने की क़ीमत।','छठी पौड़ी में इसी के बाद पहले वाली अरदास आती है।')),
      reflection:'बिना तस्वीर दिखाए कौन सी सीख आप साझा कर सकते हैं?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਮੇਜ਼ ਉੱਤੇ ਇੱਕ ਸਿੱਖਿਆ',
      goal:'ਸਾਰੀ ਸ੍ਰਿਸ਼ਟੀ ਨੂੰ ਵੇਖਣ ਤੋਂ ਇੱਕ ਸਿੱਖਿਆ ਸੁਣਨ ਤੱਕ ਦਾ ਮੋੜ ਪਛਾਣੋ।',
      misconception:'ਜਿੰਨੀਆਂ ਥਾਵਾਂ ਵੇਖੀਆਂ ਓਨਾ ਹੀ ਸਿੱਖਿਆ।',
      scene:'ਪਰਿਵਾਰ ਨਾਲ ਯਾਤਰਾ ਤੋਂ ਮੁੜ ਕੇ ਤੁਸੀਂ ਮੇਜ਼ ਉੱਤੇ ਤਸਵੀਰਾਂ ਖਿਲਾਰੀਆਂ। ਇੱਕ ਬਜ਼ੁਰਗ ਪੁੱਛਦੇ ਹਨ ਕਿ ਅਜਿਹੀ ਕਿਹੜੀ ਇੱਕ ਗੱਲ ਸੁਣੀ ਜੋ ਚੇਤੇ ਰੱਖਣੀ ਚਾਹੋਗੇ। ਤੁਸੀਂ ਥਾਵਾਂ ਦੇ ਨਾਂ ਗਿਣਾਉਣ ਲੱਗ ਪਏ।',
      explanation:'ਛੇਵੀਂ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਤੀਰਥ ’ਤੇ ਇਸ਼ਨਾਨ ਦਾ ਸਵਾਲ ਚੁੱਕਦੇ ਹਨ। ਸ੍ਰਿਸ਼ਟੀ ਨੂੰ ਵੇਖਦਿਆਂ ਪੁੱਛਦੇ ਹਨ ਕਿ ਸਾਨੂੰ ਕੀ ਮਿਲ ਸਕਦਾ ਹੈ। ਫੇਰ ਧਿਆਨ ਬਦਲਦਾ ਹੈ। ਗੁਰੂ ਦੀ ਇੱਕ ਸਿੱਖਿਆ ਵੀ ਸੁਣਿਆਂ ਮੱਤ ਵਿੱਚ ਰਤਨ ਹਨ। ਇੱਕ ਦਾਤੇ ਦੀ ਅਰਦਾਸ ਮੁੜਦੀ ਹੈ।',
      exercises:[
        ask('words','ਰਤਨਾਂ ਦੀ ਤਸਵੀਰ ਤੋਂ ਪਹਿਲਾਂ ਸਭ ਤੋਂ ਵੱਡਾ ਘੇਰਾ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਦਿਸਦਾ ਹੈ?','creation',
          option('creation','ਜੇਤੀ ਸਿਰਠਿ ਉਪਾਈ ਵੇਖਾ','ਨਜ਼ਰ ਸਾਰੀ ਸ੍ਰਿਸ਼ਟੀ ਤੱਕ ਜਾਂਦੀ ਹੈ। ਅਗਲੀ ਪੰਕਤੀ ਵਿੱਚ ਸਾਡੀ ਸਮਝ ਅੰਦਰ ਆਉਂਦੀ ਹੈ।'),
          option('one','ਇਕ ਗੁਰ ਕੀ ਸਿਖ','ਇੱਥੇ ਧਿਆਨ ਇੱਕ ਸਿੱਖਿਆ ਉੱਤੇ ਆ ਗਿਆ। ਇੱਕ ਪੰਕਤੀ ਪਿੱਛੇ ਪੜ੍ਹੋ।')),
        ask('application','ਬਜ਼ੁਰਗ ਦੇ ਸਵਾਲ ਦਾ ਜਵਾਬ ਦੇਣ ਲਈ ਤਸਵੀਰਾਂ ਨਾਲ ਕੀ ਰੱਖ ਸਕਦੇ ਹੋ?','insight',
          option('map','ਨਕਸ਼ਾ ਕਿ ਇੱਕ ਹਫ਼ਤੇ ਵਿੱਚ ਕਿੰਨੀ ਦੂਰ ਗਏ।','ਇਸ ਤੋਂ ਰਾਹ ਚੇਤੇ ਰਹੇਗਾ। ਉਨ੍ਹਾਂ ਨੇ ਚੇਤੇ ਰੱਖਣ ਜੋਗੀ ਸਿੱਖਿਆ ਬਾਰੇ ਪੁੱਛਿਆ ਸੀ।'),
          option('insight','ਇੱਕ ਪਰਚੀ ਕਿ ਘਰ ਵਿੱਚ ਮਤਭੇਦ ਹੋਵੇ ਤਾਂ ਵੀ ਇੱਕ ਦਾਤੇ ਨੂੰ ਪਛਾਣਨਾ ਹੈ।','ਅਖ਼ੀਰਲੀ ਅਰਦਾਸ ਤੋਂ ਇੱਕ ਗੱਲ ਯਾਤਰਾ ਤੋਂ ਘਰ ਦੇ ਮੇਜ਼ ਤੱਕ ਆ ਗਈ।'))
      ],
      recall:ask('recall','ਪਾਠ ਵਿੱਚ ਇੱਕ ਦਾਤੇ ਦੀ ਅਰਦਾਸ ਦੋ ਵਾਰ ਸੁਣੀ। ਦੂਜੀ ਵਾਰ ਉਸ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਆਉਂਦਾ ਹੈ?','jewels',
        option('jewels','ਰਤਨਾਂ ਦੀ ਤਸਵੀਰ ਤੋਂ ਇੱਕ ਸਿੱਖਿਆ ਸੁਣਨ ਦੀ ਕੀਮਤ।','ਛੇਵੀਂ ਪਉੜੀ ਵਿੱਚ ਇਸੇ ਮਗਰੋਂ ਪਹਿਲਾਂ ਵਾਲੀ ਅਰਦਾਸ ਆਉਂਦੀ ਹੈ।'),
        option('limits','ਜਾਣਦਿਆਂ ਵੀ ਸਭ ਕੁਝ ਕਹਿ ਸਕਣ ਦੀ ਹੱਦ।','ਇਹ ਪੰਜਵੀਂ ਪਉੜੀ ਵਿੱਚ ਪਹਿਲੀ ਥਾਂ ਹੈ।')),
      reflection:'ਬਿਨਾਂ ਤਸਵੀਰ ਵਿਖਾਏ ਕਿਹੜੀ ਸਿੱਖਿਆ ਤੁਸੀਂ ਸਾਂਝੀ ਕਰ ਸਕਦੇ ਹੋ?'
    }
  ]
};
