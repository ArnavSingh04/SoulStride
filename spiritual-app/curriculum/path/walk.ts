import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const walk:Objective = {
  id:'japji.1.walk', order:1.5, passageId:'japji.1', lineIds:['jp.009','jp.010'],
  author:'Guru Nanak Dev Ji', ang:1, prerequisites:['japji.1.limits'],
  quote:`ਕਿਵ ਸਚਿਆਰਾ ਹੋਈਐ ਕਿਵ ਕੂੜੈ ਤੁਟੈ ਪਾਲਿ ॥
ਹੁਕਮਿ ਰਜਾਈ ਚਲਣਾ ਨਾਨਕ ਲਿਖਿਆ ਨਾਲਿ ॥੧॥`,
  variants:[
    {
      locale:'en', stage:'child',
      title:'The missing puzzle piece',
      goal:'Find the two questions and one way to live truthfully.',
      misconception:'Thinking about telling the truth finishes the job.',
      scene:'You found the missing puzzle piece in your pocket. Yesterday you said it was in your brother’s room. He has been looking for ages.',
      explanation:'Guru Nanak Dev Ji asks how we can become truthful. How can the wall of falsehood break? He points to walking in Hukam, the way of the One. Walking takes steps. What truthful step could you take?',
      exercises:[
        ask('words','Which word asks “how” twice?','how',
          option('walk','ਚਲਣਾ','This means walking. Look for a word that comes twice in the first line.'),
          option('how','ਕਿਵ','One ਕਿਵ asks about being truthful. The next asks how the wall can break.')),
        ask('application','What might a truthful step look like here?','tell',
          option('tell','“It was in my pocket. Sorry you had to keep looking.”','Your brother now knows what happened. You helped take down a little wall between you.'),
          option('finish','I’ll finish the puzzle as a surprise for him.','A surprise might be nice. What would he still believe about his room?'))
      ],
      recall:ask('recall','You get thanked for a picture your friend drew. Which word reminds you to act?','walk',
        option('walk','ਚਲਣਾ','Take a step. You could tell them who drew it.'),
        option('how','ਕਿਵ','That asks how. Look for the word about walking.')),
      reflection:'When have you needed a little courage to say what happened?'
    },
    {
      locale:'hi', stage:'child',
      title:'पहेली का खोया टुकड़ा',
      goal:'दो सवाल और सच के रास्ते पर चलने का एक कदम पहचानो।',
      misconception:'सच बोलने का ख़याल आ गया तो काम हो गया।',
      scene:'पहेली का खोया टुकड़ा तुम्हारी जेब में मिला। कल तुमने कहा था कि वह भाई के कमरे में है। वह कब से ढूँढ़ रहा है।',
      explanation:'गुरु नानक देव जी पूछते हैं कि हम सच्चे कैसे बनें? झूठ की दीवार कैसे टूटे? वे हुकम में, यानी एक करतार की रज़ा में चलने की बात करते हैं। चलने के लिए कदम उठाना पड़ता है। तुम क्या कर सकते हो?',
      exercises:[
        ask('words','कौन सा शब्द दो बार “कैसे” पूछता है?','how',
          option('how','ਕਿਵ','पहला ਕਿਵ सच्चा बनने की बात पूछता है। दूसरा पूछता है कि दीवार कैसे टूटे।'),
          option('walk','ਚਲਣਾ','इसका मतलब चलना है। पहली पंक्ति में दो बार आया शब्द ढूँढ़ो।')),
        ask('application','यहाँ सच की ओर एक कदम क्या होगा?','tell',
          option('finish','भाई को ख़ुश करने के लिए पहेली पूरी कर दूँ।','उसे अच्छा लग सकता है। पर वह अपने कमरे के बारे में क्या सोचता रहेगा?'),
          option('tell','“टुकड़ा मेरी जेब में था। माफ़ करना, तुम्हें इतनी देर ढूँढ़ना पड़ा।”','अब भाई को पता है क्या हुआ। तुम दोनों के बीच की छोटी सी दीवार टूटने लगी।'))
      ],
      recall:ask('recall','दोस्त की बनाई तस्वीर के लिए तुम्हें शाबाशी मिली। कौन सा शब्द कदम उठाना याद दिलाता है?','walk',
        option('how','ਕਿਵ','यह पूछता है कैसे। चलने का शब्द देखो।'),
        option('walk','ਚਲਣਾ','एक कदम उठाओ। बता सकते हो कि तस्वीर किसने बनाई।')),
      reflection:'कब तुम्हें सच बताने के लिए थोड़ी हिम्मत जुटानी पड़ी?'
    },
    {
      locale:'pa', stage:'child',
      title:'ਬੁਝਾਰਤ ਦਾ ਗੁਆਚਿਆ ਟੁਕੜਾ',
      goal:'ਦੋ ਸਵਾਲ ਤੇ ਸੱਚ ਦੇ ਰਾਹ ਉੱਤੇ ਤੁਰਨ ਦਾ ਇੱਕ ਕਦਮ ਪਛਾਣੋ।',
      misconception:'ਸੱਚ ਬੋਲਣ ਦਾ ਖ਼ਿਆਲ ਆ ਗਿਆ ਤਾਂ ਕੰਮ ਹੋ ਗਿਆ।',
      scene:'ਟੁਕੜੇ ਜੋੜ ਕੇ ਤਸਵੀਰ ਬਣਾਉਣ ਵਾਲੀ ਖੇਡ ਦਾ ਗੁਆਚਿਆ ਟੁਕੜਾ ਤੇਰੀ ਜੇਬ ਵਿੱਚੋਂ ਨਿਕਲਿਆ। ਕੱਲ੍ਹ ਤੂੰ ਆਖਿਆ ਸੀ ਕਿ ਉਹ ਵੀਰ ਦੇ ਕਮਰੇ ਵਿੱਚ ਹੈ। ਵੀਰ ਕਦੋਂ ਦਾ ਲੱਭ ਰਿਹਾ ਹੈ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪੁੱਛਦੇ ਹਨ ਕਿ ਆਪਾਂ ਸਚਿਆਰ ਕਿਵੇਂ ਬਣੀਏ? ਕੂੜ ਦੀ ਕੰਧ ਕਿਵੇਂ ਟੁੱਟੇ? ਉਹ ਹੁਕਮ ਵਿੱਚ, ਇੱਕ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਵਿੱਚ ਤੁਰਨ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਤੁਰਨ ਲਈ ਕਦਮ ਚੁੱਕਣਾ ਪੈਂਦਾ ਹੈ। ਤੂੰ ਕੀ ਕਰ ਸਕਦਾ ਹੈਂ?',
      exercises:[
        ask('words','ਕਿਹੜਾ ਸ਼ਬਦ ਦੋ ਵਾਰ “ਕਿਵੇਂ” ਪੁੱਛਦਾ ਹੈ?','how',
          option('how','ਕਿਵ','ਪਹਿਲਾ ਕਿਵ ਸਚਿਆਰ ਬਣਨ ਦੀ ਗੱਲ ਪੁੱਛਦਾ ਹੈ। ਦੂਜਾ ਪੁੱਛਦਾ ਹੈ ਕਿ ਕੰਧ ਕਿਵੇਂ ਟੁੱਟੇ।'),
          option('walk','ਚਲਣਾ','ਇਹਦਾ ਮਤਲਬ ਤੁਰਨਾ ਹੈ। ਪਹਿਲੀ ਪੰਕਤੀ ਵਿੱਚ ਦੋ ਵਾਰ ਆਇਆ ਸ਼ਬਦ ਲੱਭ।')),
        ask('application','ਇੱਥੇ ਸੱਚ ਵੱਲ ਇੱਕ ਕਦਮ ਕਿਹੜਾ ਹੋਵੇਗਾ?','tell',
          option('tell','“ਟੁਕੜਾ ਮੇਰੀ ਜੇਬ ਵਿੱਚ ਸੀ। ਮਾਫ਼ ਕਰੀਂ, ਤੈਨੂੰ ਏਨੀ ਦੇਰ ਲੱਭਣਾ ਪਿਆ।”','ਹੁਣ ਵੀਰ ਨੂੰ ਪਤਾ ਹੈ ਕਿ ਕੀ ਹੋਇਆ। ਤੁਹਾਡੇ ਵਿਚਕਾਰਲੀ ਨਿੱਕੀ ਜਿਹੀ ਕੰਧ ਟੁੱਟਣ ਲੱਗੀ।'),
          option('finish','ਵੀਰ ਨੂੰ ਖ਼ੁਸ਼ ਕਰਨ ਲਈ ਤਸਵੀਰ ਪੂਰੀ ਕਰ ਦਿਆਂ।','ਉਹਨੂੰ ਚੰਗਾ ਲੱਗ ਸਕਦਾ ਹੈ। ਪਰ ਉਹ ਆਪਣੇ ਕਮਰੇ ਬਾਰੇ ਕੀ ਸੋਚਦਾ ਰਹੇਗਾ?'))
      ],
      recall:ask('recall','ਦੋਸਤ ਦੀ ਬਣਾਈ ਤਸਵੀਰ ਲਈ ਤੈਨੂੰ ਸ਼ਾਬਾਸ਼ ਮਿਲੀ। ਕਿਹੜਾ ਸ਼ਬਦ ਕਦਮ ਚੁੱਕਣਾ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹੈ?','walk',
        option('walk','ਚਲਣਾ','ਕਦਮ ਚੁੱਕ। ਤੂੰ ਦੱਸ ਸਕਦਾ ਹੈਂ ਕਿ ਤਸਵੀਰ ਕਿਹਨੇ ਬਣਾਈ।'),
        option('how','ਕਿਵ','ਇਹ ਪੁੱਛਦਾ ਹੈ ਕਿਵੇਂ। ਤੁਰਨ ਵਾਲਾ ਸ਼ਬਦ ਲੱਭ।')),
      reflection:'ਕਦੋਂ ਤੈਨੂੰ ਸੱਚ ਦੱਸਣ ਲਈ ਥੋੜ੍ਹਾ ਹੌਸਲਾ ਕਰਨਾ ਪਿਆ?'
    },
    {
      locale:'en', stage:'teen',
      title:'Who gets the credit?',
      goal:'Connect the two questions about truth to walking in Hukam.',
      misconception:'Walking in Hukam means accepting any claim a leader makes.',
      scene:'Your group’s film wins a prize. The team captain left the sound editor off the credits. “It’s already printed. Let it go,” he says. You remember the hours she spent fixing the wind noise.',
      explanation:'The first pauri turns on two questions. How can we become truthful? How can the barrier of falsehood break? Guru Nanak Dev Ji points to walking in Hukam, the divine order. A team captain’s wishes and that order are different things.',
      exercises:[
        ask('reading','What changes between the two ਕਿਵ questions?','barrier',
          option('barrier','We move from who we become to the barrier in the way.','ਸਚਿਆਰਾ points to being truthful. The image of a wall helps us ask what stands in the way.'),
          option('repeat','The second asks how often to repeat the first.','The earlier lines considered repetition. Look at the new image in ਕੂੜੈ ਤੁਟੈ ਪਾਲਿ.')),
        ask('application','What could walking truthfully look like after printing?','correct',
          option('private','Privately thank her and leave the public story alone.','She may appreciate that. Who will the audience think did the work?'),
          option('correct','Ask to name her at the screening and update the online credits.','The print run is over. There are still ways to correct the story without shaming the captain.'),
          option('defer','Trust the captain’s call because he’s in charge.','He knows the schedule. Being in charge doesn’t turn his preference into divine order.'))
      ],
      recall:ask('recall','A post about a match leaves out the substitute who scored. Where does the answer to the two questions begin?','answer',
        option('question','ਕਿਵ ਸਚਿਆਰਾ','That begins the first question. Look at the next line.'),
        option('answer','ਹੁਕਮਿ ਰਜਾਈ ਚਲਣਾ','Walking is part of the answer. You might help correct the post.')),
      reflection:'Whose quiet contribution might you be able to name this week?'
    },
    {
      locale:'hi', stage:'teen',
      title:'किसका नाम छूट गया?',
      goal:'सच से जुड़े दो सवालों को हुकम में चलने से जोड़ो।',
      misconception:'टीम का मुखिया जो कहे उसे मान लेना ही हुकम में चलना है।',
      scene:'तुम्हारी टीम की फ़िल्म को इनाम मिला। टीम के मुखिया ने आवाज़ सँवारने वाली साथी का नाम छोड़ दिया। वह कहता है, “अब तो छप गया, जाने दो।” तुम्हें याद है कि हवा का शोर हटाने में उसे कितने घंटे लगे थे।',
      explanation:'पहली पौड़ी में दो सवाल आते हैं। हम सच्चे कैसे बनें? झूठ की दीवार कैसे टूटे? गुरु नानक देव जी हुकम में, यानी करतार की रज़ा में चलने की बात करते हैं। टीम के मुखिया की मर्ज़ी और करतार की रज़ा अलग बातें हैं।',
      exercises:[
        ask('reading','दोनों ਕਿਵ वाले सवालों के बीच क्या बदला?','barrier',
          option('repeat','दूसरा पूछता है कि पहले सवाल को कितनी बार दोहराएँ।','दोहराने की बात पहले आई थी। ਕੂੜੈ ਤੁਟੈ ਪਾਲਿ में नई तस्वीर देखो।'),
          option('barrier','पहले पूछा हम कैसे बनें। फिर पूछा राह की दीवार कैसे टूटे।','ਸਚਿਆਰਾ सच्चा बनने की ओर ले जाता है। दीवार की तस्वीर रास्ते की रुकावट दिखाती है।')),
        ask('application','छप जाने के बाद भी सच की राह पर कैसे चल सकते हो?','correct',
          option('correct','फ़िल्म दिखाते वक़्त उसका नाम लें और ऑनलाइन सूची में जोड़ें।','छपाई हो गई। फिर भी मुखिया को शर्मिंदा किए बिना बात सुधारी जा सकती है।'),
          option('defer','मुखिया पर छोड़ दें क्योंकि ज़िम्मेदारी उसकी है।','उसे कार्यक्रम की जानकारी है। पद मिलने से उसकी मर्ज़ी करतार की रज़ा नहीं बन जाती।'),
          option('private','अकेले में उसका शुक्रिया अदा कर दें। सूची रहने दें।','उसे अच्छा लग सकता है। दर्शकों को कैसे पता चलेगा कि काम किसने किया?'))
      ],
      recall:ask('recall','मैच की पोस्ट में गोल करने वाले खिलाड़ी का नाम छूट गया। दोनों सवालों का जवाब कहाँ शुरू होता है?','answer',
        option('answer','ਹੁਕਮਿ ਰਜਾਈ ਚਲਣਾ','चलना जवाब का हिस्सा है। तुम पोस्ट ठीक करवाने में मदद कर सकते हो।'),
        option('question','ਕਿਵ ਸਚਿਆਰਾ','यहाँ पहला सवाल शुरू होता है। अगली पंक्ति देखो।')),
      reflection:'इस हफ़्ते किसके चुपचाप किए काम के लिए तुम उसका नाम ले सकते हो?'
    },
    {
      locale:'pa', stage:'teen',
      title:'ਕਿਹਦਾ ਨਾਂ ਰਹਿ ਗਿਆ?',
      goal:'ਸੱਚ ਬਾਰੇ ਦੋ ਸਵਾਲਾਂ ਨੂੰ ਹੁਕਮ ਵਿੱਚ ਤੁਰਨ ਨਾਲ ਜੋੜੋ।',
      misconception:'ਟੀਮ ਦਾ ਮੁਖੀ ਜੋ ਕਹੇ ਉਹ ਮੰਨ ਲੈਣਾ ਹੀ ਹੁਕਮ ਵਿੱਚ ਤੁਰਨਾ ਹੈ।',
      scene:'ਤੁਹਾਡੀ ਟੀਮ ਦੀ ਫ਼ਿਲਮ ਨੂੰ ਇਨਾਮ ਮਿਲਿਆ। ਟੀਮ ਦੇ ਮੁਖੀ ਨੇ ਆਵਾਜ਼ ਸੰਵਾਰਨ ਵਾਲੀ ਸਾਥਣ ਦਾ ਨਾਂ ਛੱਡ ਦਿੱਤਾ। ਉਹ ਆਖਦਾ ਹੈ, “ਹੁਣ ਤਾਂ ਛਪ ਗਿਆ, ਜਾਣ ਦੇ।” ਤੈਨੂੰ ਚੇਤੇ ਹੈ ਹਵਾ ਦਾ ਸ਼ੋਰ ਹਟਾਉਣ ਲਈ ਉਹਨੂੰ ਕਿੰਨੇ ਘੰਟੇ ਲੱਗੇ ਸਨ।',
      explanation:'ਪਹਿਲੀ ਪਉੜੀ ਵਿੱਚ ਦੋ ਸਵਾਲ ਆਉਂਦੇ ਹਨ। ਅਸੀਂ ਸਚਿਆਰ ਕਿਵੇਂ ਬਣੀਏ? ਕੂੜ ਦੀ ਕੰਧ ਕਿਵੇਂ ਟੁੱਟੇ? ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਹੁਕਮ ਵਿੱਚ, ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਵਿੱਚ ਤੁਰਨ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਟੀਮ ਦੇ ਮੁਖੀ ਦੀ ਮਰਜ਼ੀ ਤੇ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਵੱਖਰੀਆਂ ਗੱਲਾਂ ਹਨ।',
      exercises:[
        ask('reading','ਦੋਹਾਂ ਕਿਵ ਵਾਲੇ ਸਵਾਲਾਂ ਵਿਚਾਲੇ ਕੀ ਬਦਲਿਆ?','barrier',
          option('barrier','ਪਹਿਲਾਂ ਪੁੱਛਿਆ ਅਸੀਂ ਕਿਹੋ ਜਿਹੇ ਬਣੀਏ। ਫੇਰ ਪੁੱਛਿਆ ਰਾਹ ਦੀ ਕੰਧ ਕਿਵੇਂ ਟੁੱਟੇ।','ਸਚਿਆਰਾ ਸੱਚੇ ਬਣਨ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ। ਕੰਧ ਦੀ ਤਸਵੀਰ ਰਾਹ ਦੀ ਰੁਕਾਵਟ ਵਿਖਾਉਂਦੀ ਹੈ।'),
          option('repeat','ਦੂਜਾ ਪੁੱਛਦਾ ਹੈ ਕਿ ਪਹਿਲੇ ਸਵਾਲ ਨੂੰ ਕਿੰਨੀ ਵਾਰ ਦੁਹਰਾਈਏ।','ਦੁਹਰਾਉਣ ਦੀ ਗੱਲ ਪਹਿਲਾਂ ਆਈ ਸੀ। ਕੂੜੈ ਤੁਟੈ ਪਾਲਿ ਵਿੱਚ ਨਵੀਂ ਤਸਵੀਰ ਵੇਖ।')),
        ask('application','ਛਪ ਜਾਣ ਮਗਰੋਂ ਵੀ ਸੱਚ ਦੇ ਰਾਹ ਕਿਵੇਂ ਤੁਰ ਸਕਦੇ ਹੋ?','correct',
          option('defer','ਮੁਖੀ ਉੱਤੇ ਛੱਡ ਦੇਈਏ ਕਿਉਂਕਿ ਜ਼ਿੰਮੇਵਾਰੀ ਉਹਦੀ ਹੈ।','ਉਹਨੂੰ ਪ੍ਰੋਗਰਾਮ ਦੀ ਜਾਣਕਾਰੀ ਹੈ। ਅਹੁਦਾ ਮਿਲਣ ਨਾਲ ਉਹਦੀ ਮਰਜ਼ੀ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਨਹੀਂ ਬਣ ਜਾਂਦੀ।'),
          option('private','ਇਕੱਲਿਆਂ ਉਹਦਾ ਧੰਨਵਾਦ ਕਰ ਦਈਏ। ਸੂਚੀ ਰਹਿਣ ਦਈਏ।','ਉਹਨੂੰ ਚੰਗਾ ਲੱਗ ਸਕਦਾ ਹੈ। ਦਰਸ਼ਕਾਂ ਨੂੰ ਕਿਵੇਂ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਕੰਮ ਕਿਹਨੇ ਕੀਤਾ?'),
          option('correct','ਫ਼ਿਲਮ ਵਿਖਾਉਣ ਵੇਲੇ ਉਹਦਾ ਨਾਂ ਲਈਏ ਤੇ ਆਨਲਾਈਨ ਸੂਚੀ ਵਿੱਚ ਜੋੜੀਏ।','ਛਪਾਈ ਹੋ ਗਈ। ਫੇਰ ਵੀ ਮੁਖੀ ਨੂੰ ਸ਼ਰਮਿੰਦਾ ਕੀਤੇ ਬਿਨਾਂ ਗੱਲ ਸੁਧਾਰੀ ਜਾ ਸਕਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਮੈਚ ਦੀ ਪੋਸਟ ਵਿੱਚ ਗੋਲ ਕਰਨ ਵਾਲੇ ਖਿਡਾਰੀ ਦਾ ਨਾਂ ਰਹਿ ਗਿਆ। ਦੋਹਾਂ ਸਵਾਲਾਂ ਦਾ ਜਵਾਬ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ?','answer',
        option('question','ਕਿਵ ਸਚਿਆਰਾ','ਇੱਥੇ ਪਹਿਲਾ ਸਵਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਅਗਲੀ ਪੰਕਤੀ ਵੇਖ।'),
        option('answer','ਹੁਕਮਿ ਰਜਾਈ ਚਲਣਾ','ਤੁਰਨਾ ਜਵਾਬ ਦਾ ਹਿੱਸਾ ਹੈ। ਤੂੰ ਪੋਸਟ ਠੀਕ ਕਰਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈਂ।')),
      reflection:'ਇਸ ਹਫ਼ਤੇ ਚੁੱਪ-ਚਾਪ ਕੀਤੀ ਮਿਹਨਤ ਲਈ ਤੂੰ ਕਿਹਦਾ ਨਾਂ ਲੈ ਸਕਦਾ ਹੈਂ?'
    },
    {
      locale:'en', stage:'young',
      title:'The answer has a verb',
      goal:'Read the move from asking how to becoming a person who lives truthfully.',
      misconception:'Knowing a definition of Hukam is the whole answer.',
      scene:'Your journal page has four definitions of Hukam. Below them sits an unfinished message to a flatmate. You promised to check the lease yesterday. You forgot.',
      explanation:'In pauri one, Guru Nanak Dev Ji asks how we can become truthful and how the barrier of falsehood breaks. The answer includes ਚਲਣਾ, to walk. Hukam is the divine order we live within. The invitation reaches into how we live.',
      exercises:[
        ask('words','Which word moves from a definition to a way of living?','walk',
          option('question','ਕਿਵ','This asks how. Find the movement in the answer.'),
          option('walk','ਚਲਣਾ','Walking unfolds step by step. A definition can be a beginning.')),
        ask('application','Which draft brings the reading into the unfinished conversation?','admit',
          option('admit','“I forgot to check. I’ll read it now. Is there a part you’re worried about?”','You acknowledge the gap between what you promised and what happened. A concrete step follows.'),
          option('future','“I’ll have it read tonight, so no need to worry.”','A new deadline may help, but what happened to yesterday’s promise?'),
          option('explain','“Let me explain how complicated leases can be.”','That could be useful later. It can also put another layer between you and what happened.'))
      ],
      recall:ask('recall','After a missed rehearsal, someone says, “Everything is in Hukam, so there’s nothing for me to do.” Which detail complicates that?','verb',
        option('verb','The answer asks us to walk.','The idea of walking invites a way of acting within Hukam.'),
        option('count','The question occurs twice.','The repetition matters. The action itself comes in the next line.')),
      reflection:'Where is the distance between a word in your notebook and your next step?'
    },
    {
      locale:'hi', stage:'young',
      title:'जवाब में एक क्रिया है',
      goal:'“कैसे” के सवाल से सच्चा जीवन जीने तक का रास्ता पढ़ें।',
      misconception:'हुकम की परिभाषा जान लेना ही पूरा जवाब है।',
      scene:'डायरी में आपने हुकम की चार परिभाषाएँ लिखी हैं। नीचे साथ रहने वाले दोस्त के लिए अधूरा संदेश है। कल किराए का समझौता पढ़ने का वादा किया था। याद नहीं रहा।',
      explanation:'पहली पौड़ी में गुरु नानक देव जी पूछते हैं कि हम सच्चे कैसे बनें और झूठ की दीवार कैसे टूटे। जवाब में ਚਲਣਾ यानी चलना आता है। हुकम उस करतार की रज़ा है जिसमें हम जीते हैं। बात हमारे जीने के ढंग तक पहुँचती है।',
      exercises:[
        ask('words','कौन सा शब्द परिभाषा से आगे जीने के ढंग की ओर ले जाता है?','walk',
          option('walk','ਚਲਣਾ','चलते वक़्त एक-एक कदम उठता है। परिभाषा एक शुरुआत हो सकती है।'),
          option('question','ਕਿਵ','यह पूछता है कैसे। जवाब में गति बताने वाला शब्द ढूँढ़ें।')),
        ask('application','कौन सा संदेश इस पढ़ाई को अधूरी बातचीत से जोड़ता है?','admit',
          option('future','“आज रात तक पढ़ लूँगा। चिंता मत करना।”','नया समय तय करना मददगार है। कल के वादे का क्या हुआ?'),
          option('admit','“मैं भूल गया था। अभी पढ़ता हूँ। किसी बात की ख़ास चिंता है?”','वादे और जो हुआ, उनके बीच का फ़र्क़ आपने मान लिया। साथ में अगला कदम भी है।'),
          option('explain','“बताता हूँ कि किराए के समझौते कितने पेचीदा होते हैं।”','बाद में यह बात काम आ सकती है। अभी असली बात पर एक और परदा पड़ सकता है।'))
      ],
      recall:ask('recall','रिहर्सल छूटने पर कोई कहता है, “सब हुकम में है, अब मुझे क्या करना?” किस बात पर फिर ध्यान देंगे?','verb',
        option('count','सवाल दो बार आता है।','दोहराना अहम है। करने की बात अगली पंक्ति में आती है।'),
        option('verb','जवाब में चलने की बात है।','चलने का ख़याल हुकम के अंदर रहते हुए हमारे कर्म की ओर ले जाता है।')),
      reflection:'आपकी डायरी में लिखे किसी शब्द और आपके अगले कदम के बीच कितनी दूरी है?'
    },
    {
      locale:'pa', stage:'young',
      title:'ਜਵਾਬ ਵਿੱਚ ਇੱਕ ਕਿਰਿਆ ਹੈ',
      goal:'“ਕਿਵੇਂ” ਦੇ ਸਵਾਲ ਤੋਂ ਸਚਿਆਰਾ ਜੀਵਨ ਜੀਉਣ ਤੱਕ ਦਾ ਰਾਹ ਪੜ੍ਹੋ।',
      misconception:'ਹੁਕਮ ਦੀ ਪਰਿਭਾਸ਼ਾ ਜਾਣ ਲੈਣੀ ਹੀ ਪੂਰਾ ਜਵਾਬ ਹੈ।',
      scene:'ਤੁਸੀਂ ਡਾਇਰੀ ਵਿੱਚ ਹੁਕਮ ਦੀਆਂ ਚਾਰ ਪਰਿਭਾਸ਼ਾਵਾਂ ਲਿਖੀਆਂ ਹਨ। ਹੇਠਾਂ ਨਾਲ ਰਹਿੰਦੇ ਦੋਸਤ ਲਈ ਅਧੂਰਾ ਸੁਨੇਹਾ ਹੈ। ਕੱਲ੍ਹ ਕਿਰਾਏਨਾਮਾ ਪੜ੍ਹਨ ਦਾ ਵਾਅਦਾ ਕੀਤਾ ਸੀ। ਚੇਤੇ ਨਹੀਂ ਰਿਹਾ।',
      explanation:'ਪਹਿਲੀ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪੁੱਛਦੇ ਹਨ ਕਿ ਅਸੀਂ ਸਚਿਆਰ ਕਿਵੇਂ ਬਣੀਏ ਤੇ ਕੂੜ ਦੀ ਕੰਧ ਕਿਵੇਂ ਟੁੱਟੇ। ਜਵਾਬ ਵਿੱਚ ਚਲਣਾ ਆਉਂਦਾ ਹੈ। ਹੁਕਮ ਉਸ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਹੈ ਜਿਸ ਵਿੱਚ ਅਸੀਂ ਜੀਉਂਦੇ ਹਾਂ। ਗੱਲ ਸਾਡੇ ਜੀਉਣ ਦੇ ਢੰਗ ਤੱਕ ਪਹੁੰਚਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜਾ ਸ਼ਬਦ ਪਰਿਭਾਸ਼ਾ ਤੋਂ ਅੱਗੇ ਜੀਉਣ ਦੇ ਢੰਗ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ?','walk',
          option('question','ਕਿਵ','ਇਹ ਪੁੱਛਦਾ ਹੈ ਕਿਵੇਂ। ਜਵਾਬ ਵਿੱਚ ਤੁਰਨ ਵਾਲਾ ਸ਼ਬਦ ਲੱਭੋ।'),
          option('walk','ਚਲਣਾ','ਤੁਰਦਿਆਂ ਇੱਕ-ਇੱਕ ਕਦਮ ਚੁੱਕੀਦਾ ਹੈ। ਪਰਿਭਾਸ਼ਾ ਇੱਕ ਸ਼ੁਰੂਆਤ ਹੋ ਸਕਦੀ ਹੈ।')),
        ask('application','ਕਿਹੜਾ ਸੁਨੇਹਾ ਇਸ ਪੜ੍ਹਾਈ ਨੂੰ ਅਧੂਰੀ ਗੱਲਬਾਤ ਨਾਲ ਜੋੜਦਾ ਹੈ?','admit',
          option('explain','“ਦੱਸਦਾ ਹਾਂ ਕਿਰਾਏਨਾਮੇ ਕਿੰਨੇ ਉਲਝੇ ਹੋਏ ਹੁੰਦੇ ਹਨ।”','ਬਾਅਦ ਵਿੱਚ ਇਹ ਗੱਲ ਕੰਮ ਆ ਸਕਦੀ ਹੈ। ਹੁਣ ਅਸਲ ਗੱਲ ਉੱਤੇ ਇੱਕ ਹੋਰ ਪਰਦਾ ਪੈ ਸਕਦਾ ਹੈ।'),
          option('future','“ਅੱਜ ਰਾਤ ਤੱਕ ਪੜ੍ਹ ਲਵਾਂਗਾ। ਫ਼ਿਕਰ ਨਾ ਕਰੀਂ।”','ਨਵਾਂ ਸਮਾਂ ਮਿੱਥਣਾ ਕੰਮ ਆ ਸਕਦਾ ਹੈ। ਕੱਲ੍ਹ ਦੇ ਵਾਅਦੇ ਦਾ ਕੀ ਬਣਿਆ?'),
          option('admit','“ਮੈਂ ਭੁੱਲ ਗਿਆ ਸੀ। ਹੁਣੇ ਪੜ੍ਹਦਾ ਹਾਂ। ਕਿਸੇ ਗੱਲ ਦੀ ਖ਼ਾਸ ਚਿੰਤਾ ਹੈ?”','ਵਾਅਦੇ ਤੇ ਜੋ ਹੋਇਆ ਉਨ੍ਹਾਂ ਵਿਚਲਾ ਫ਼ਰਕ ਤੁਸੀਂ ਮੰਨ ਲਿਆ। ਨਾਲ ਅਗਲਾ ਕਦਮ ਵੀ ਹੈ।'))
      ],
      recall:ask('recall','ਰਿਹਰਸਲ ਰਹਿ ਜਾਣ ’ਤੇ ਕੋਈ ਆਖਦਾ ਹੈ, “ਸਭ ਹੁਕਮ ਵਿੱਚ ਹੈ, ਹੁਣ ਮੈਂ ਕੀ ਕਰਨਾ?” ਕਿਹੜੀ ਗੱਲ ਵੱਲ ਮੁੜ ਧਿਆਨ ਦਿਓਗੇ?','verb',
        option('verb','ਜਵਾਬ ਵਿੱਚ ਤੁਰਨ ਦੀ ਗੱਲ ਹੈ।','ਤੁਰਨ ਦਾ ਖ਼ਿਆਲ ਹੁਕਮ ਵਿੱਚ ਰਹਿੰਦਿਆਂ ਸਾਡੇ ਕਰਮ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ।'),
        option('count','ਸਵਾਲ ਦੋ ਵਾਰ ਆਉਂਦਾ ਹੈ।','ਦੁਹਰਾਈ ਅਹਿਮ ਹੈ। ਕਰਨ ਦੀ ਗੱਲ ਅਗਲੀ ਪੰਕਤੀ ਵਿੱਚ ਆਉਂਦੀ ਹੈ।')),
      reflection:'ਡਾਇਰੀ ਵਿੱਚ ਲਿਖੇ ਕਿਸੇ ਸ਼ਬਦ ਤੇ ਤੁਹਾਡੇ ਅਗਲੇ ਕਦਮ ਵਿਚਾਲੇ ਕਿੰਨੀ ਵਿੱਥ ਹੈ?'
    },
    {
      locale:'en', stage:'adult',
      title:'An honest answer at the door',
      goal:'Recognise how letting go of a false appearance can be a step towards truthful living.',
      misconception:'Accepting a difficult situation requires concealing a need for help.',
      scene:'You’ve been caring for an uncle while keeping up with work. A neighbour arrives with dinner. “How are things?” The usual “All fine” is on the tip of your tongue.',
      explanation:'How do we become truthful? How does the wall of falsehood break? In the first pauri Guru Nanak Dev Ji speaks of walking in Hukam, the divine order woven into our lives. A truthful response can respect the limits of what we wish to share.',
      exercises:[
        ask('words','Which words give the second question its image of a barrier breaking?','wall',
          option('wall','ਕੂੜੈ ਤੁਟੈ ਪਾਲਿ','A wall can come between us and truth. Think of an appearance we keep up even with ourselves.'),
          option('truth','ਸਚਿਆਰਾ ਹੋਈਐ','This names becoming truthful in the first question. Look after the second ਕਿਵ.')),
        ask('application','You want help tomorrow and privacy tonight. Which reply honours both?','boundary',
          option('detail','“I’d better tell you his whole history so you’ll understand.”','More detail might explain the strain. Honesty also leaves room for your uncle’s privacy.'),
          option('boundary','“It’s been a long week. I’d rather keep the details private. Could you pick up bread tomorrow?”','You let go of a pretence, keep a boundary and name one real need. That’s a possible step in your situation.'),
          option('fine','“All fine. We just have to accept what comes.”','Acceptance can be sustaining. Here “all fine” hides a need you already recognise.'))
      ],
      recall:ask('recall','A colleague is unsure a deadline can be met. Which thought carries ਚਲਣਾ into the meeting?','speak',
        option('defer','Acceptance means waiting to see if a delay happens.','Waiting may sometimes help. It needn’t prevent a truthful update now.'),
        option('speak','Name the uncertainty and agree on a time to check again.','This gives truth a place in how the team acts before the result is known.')),
      reflection:'What might one honest sentence sound like while keeping a confidence?'
    },
    {
      locale:'hi', stage:'adult',
      title:'दरवाज़े पर एक सच्चा जवाब',
      goal:'देखें कि दिखावा छोड़ना सच्चे जीवन की ओर एक कदम कैसे हो सकता है।',
      misconception:'मुश्किल हालत स्वीकार करने के लिए मदद की ज़रूरत छिपानी होगी।',
      scene:'आप काम के साथ चाचा जी की देखभाल कर रहे हैं। पड़ोस से कोई खाना लेकर आया है। “कैसे चल रहा है सब?” ज़बान पर वही पुराना जवाब है, “सब ठीक है।”',
      explanation:'हम सच्चे कैसे बनें? झूठ की दीवार कैसे टूटे? पहली पौड़ी में गुरु नानक देव जी उस हुकम में चलने की बात करते हैं जो जीवन के साथ जुड़ा है, यानी करतार की रज़ा में। सच बोलते हुए भी हम तय कर सकते हैं कि कितनी बात साझा करें।',
      exercises:[
        ask('words','दूसरे सवाल में दीवार टूटने की तस्वीर किन शब्दों से बनती है?','wall',
          option('truth','ਸਚਿਆਰਾ ਹੋਈਐ','पहले सवाल में सच्चा बनने की बात है। दूसरे ਕਿਵ के बाद देखें।'),
          option('wall','ਕੂੜੈ ਤੁਟੈ ਪਾਲਿ','हमारे और सच के बीच दीवार आ सकती है। उस दिखावे को याद करें जो हम अपने सामने भी करते हैं।')),
        ask('application','कल मदद चाहिए। आज निजी बातें अपने तक रखनी हैं। कौन सा जवाब दोनों का ख़याल रखता है?','boundary',
          option('boundary','“हफ़्ता भारी रहा। बाक़ी बात घर तक रखें तो अच्छा है। कल आप ब्रेड ला सकेंगे?”','आपने दिखावा छोड़ा, अपनी सीमा रखी और एक ज़रूरत बताई। इस हालत में यह एक संभव कदम है।'),
          option('fine','“सब ठीक है। जो हो रहा है, स्वीकार करना चाहिए।”','स्वीकार करने से सहारा मिल सकता है। यहाँ “सब ठीक है” से ज़रूरत छिप जाती है।'),
          option('detail','“समझाने के लिए चाचा जी की सारी कहानी बतानी पड़ेगी।”','विस्तार से बताने पर परेशानी समझ आ सकती है। सच बोलकर भी चाचा जी की निजी बात रख सकते हैं।'))
      ],
      recall:ask('recall','सहकर्मी को यक़ीन नहीं कि काम समय पर होगा। बैठक में ਚਲਣਾ से क्या सीख ले सकते हैं?','speak',
        option('speak','जो तय नहीं है उसे बताएँ और फिर जाँचने का समय रख लें।','नतीजा आने से पहले भी टीम के काम में सच के लिए जगह बन गई।'),
        option('defer','स्वीकार करने का मतलब है कि देर होने तक रुके रहें।','रुकना कभी काम आता है। फिर भी आज की सच्ची स्थिति बताई जा सकती है।')),
      reflection:'किसी की बात अपने तक रखते हुए भी आप कौन सा सच्चा वाक्य कह सकते हैं?'
    },
    {
      locale:'pa', stage:'adult',
      title:'ਬੂਹੇ ’ਤੇ ਇੱਕ ਸੱਚਾ ਜਵਾਬ',
      goal:'ਵੇਖੋ ਕਿ ਵਿਖਾਵਾ ਛੱਡਣਾ ਸਚਿਆਰੇ ਜੀਵਨ ਵੱਲ ਇੱਕ ਕਦਮ ਕਿਵੇਂ ਹੋ ਸਕਦਾ ਹੈ।',
      misconception:'ਔਖੀ ਘੜੀ ਨੂੰ ਕਬੂਲ ਕਰਨ ਲਈ ਮਦਦ ਦੀ ਲੋੜ ਲੁਕਾਉਣੀ ਪਵੇਗੀ।',
      scene:'ਤੁਸੀਂ ਕੰਮ ਦੇ ਨਾਲ ਚਾਚਾ ਜੀ ਦੀ ਸੰਭਾਲ ਕਰ ਰਹੇ ਹੋ। ਗੁਆਂਢੋਂ ਕੋਈ ਰੋਟੀ ਲੈ ਕੇ ਆਇਆ ਹੈ। “ਕਿਵੇਂ ਚੱਲ ਰਿਹਾ ਹੈ ਸਭ?” ਜ਼ਬਾਨ ’ਤੇ ਉਹੀ ਪੁਰਾਣਾ ਜਵਾਬ ਹੈ, “ਸਭ ਠੀਕ ਹੈ।”',
      explanation:'ਅਸੀਂ ਸਚਿਆਰ ਕਿਵੇਂ ਬਣੀਏ? ਕੂੜ ਦੀ ਕੰਧ ਕਿਵੇਂ ਟੁੱਟੇ? ਪਹਿਲੀ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਉਸ ਹੁਕਮ ਵਿੱਚ ਤੁਰਨ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਜੀਵਨ ਨਾਲ ਜੁੜਿਆ ਹੈ, ਭਾਵ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਵਿੱਚ। ਸੱਚ ਬੋਲਦਿਆਂ ਵੀ ਅਸੀਂ ਤੈਅ ਕਰ ਸਕਦੇ ਹਾਂ ਕਿ ਕਿੰਨੀ ਗੱਲ ਸਾਂਝੀ ਕਰੀਏ।',
      exercises:[
        ask('words','ਦੂਜੇ ਸਵਾਲ ਵਿੱਚ ਕੰਧ ਟੁੱਟਣ ਦੀ ਤਸਵੀਰ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਤੋਂ ਬਣਦੀ ਹੈ?','wall',
          option('wall','ਕੂੜੈ ਤੁਟੈ ਪਾਲਿ','ਸਾਡੇ ਤੇ ਸੱਚ ਵਿਚਾਲੇ ਕੰਧ ਆ ਸਕਦੀ ਹੈ। ਉਹ ਵਿਖਾਵਾ ਚੇਤੇ ਕਰੋ ਜੋ ਅਸੀਂ ਆਪਣੇ ਸਾਹਮਣੇ ਵੀ ਕਰਦੇ ਹਾਂ।'),
          option('truth','ਸਚਿਆਰਾ ਹੋਈਐ','ਪਹਿਲੇ ਸਵਾਲ ਵਿੱਚ ਸਚਿਆਰ ਬਣਨ ਦੀ ਗੱਲ ਹੈ। ਦੂਜੇ ਕਿਵ ਤੋਂ ਅੱਗੇ ਵੇਖੋ।')),
        ask('application','ਕੱਲ੍ਹ ਮਦਦ ਚਾਹੀਦੀ ਹੈ। ਅੱਜ ਨਿੱਜੀ ਗੱਲਾਂ ਆਪਣੇ ਤੱਕ ਰੱਖਣੀਆਂ ਹਨ। ਕਿਹੜਾ ਜਵਾਬ ਦੋਹਾਂ ਦਾ ਖ਼ਿਆਲ ਰੱਖਦਾ ਹੈ?','boundary',
          option('fine','“ਸਭ ਠੀਕ ਹੈ। ਜੋ ਹੋ ਰਿਹਾ ਹੈ, ਕਬੂਲ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ।”','ਕਬੂਲ ਕਰਨ ਨਾਲ ਸਹਾਰਾ ਮਿਲ ਸਕਦਾ ਹੈ। ਇੱਥੇ “ਸਭ ਠੀਕ ਹੈ” ਕਹਿਣ ਨਾਲ ਲੋੜ ਲੁਕ ਜਾਂਦੀ ਹੈ।'),
          option('detail','“ਸਮਝਾਉਣ ਲਈ ਚਾਚਾ ਜੀ ਦੀ ਸਾਰੀ ਕਹਾਣੀ ਦੱਸਣੀ ਪਵੇਗੀ।”','ਵਿਸਥਾਰ ਨਾਲ ਦੱਸਿਆਂ ਔਖ ਸਮਝ ਆ ਸਕਦੀ ਹੈ। ਸੱਚ ਬੋਲ ਕੇ ਵੀ ਚਾਚਾ ਜੀ ਦੀ ਨਿੱਜੀ ਗੱਲ ਰੱਖ ਸਕਦੇ ਹੋ।'),
          option('boundary','“ਹਫ਼ਤਾ ਭਾਰਾ ਲੰਘਿਆ। ਬਾਕੀ ਗੱਲ ਘਰ ਤੱਕ ਰਹੇ ਤਾਂ ਚੰਗਾ ਹੈ। ਕੱਲ੍ਹ ਤੁਸੀਂ ਡਬਲਰੋਟੀ ਲਿਆ ਸਕੋਗੇ?”','ਤੁਸੀਂ ਵਿਖਾਵਾ ਛੱਡਿਆ, ਆਪਣੀ ਹੱਦ ਰੱਖੀ ਤੇ ਇੱਕ ਲੋੜ ਦੱਸੀ। ਇਸ ਹਾਲਤ ਵਿੱਚ ਇਹ ਇੱਕ ਕਦਮ ਹੋ ਸਕਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਸਾਥੀ ਨੂੰ ਪੱਕ ਨਹੀਂ ਕਿ ਕੰਮ ਸਮੇਂ ਸਿਰ ਹੋਵੇਗਾ। ਮੀਟਿੰਗ ਵਿੱਚ ਚਲਣਾ ਤੋਂ ਕੀ ਸੇਧ ਲੈ ਸਕਦੇ ਹਾਂ?','speak',
        option('speak','ਜੋ ਪੱਕਾ ਨਹੀਂ ਉਹ ਦੱਸੀਏ ਤੇ ਮੁੜ ਵੇਖਣ ਦਾ ਵੇਲਾ ਮਿੱਥ ਲਈਏ।','ਨਤੀਜਾ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਵੀ ਟੀਮ ਦੇ ਕੰਮ ਵਿੱਚ ਸੱਚ ਲਈ ਥਾਂ ਬਣ ਗਈ।'),
        option('defer','ਕਬੂਲ ਕਰਨ ਦਾ ਮਤਲਬ ਹੈ ਦੇਰ ਹੋਣ ਤੱਕ ਉਡੀਕਦੇ ਰਹੀਏ।','ਉਡੀਕ ਕਦੇ ਕੰਮ ਆਉਂਦੀ ਹੈ। ਫੇਰ ਵੀ ਅੱਜ ਦਾ ਸੱਚ ਦੱਸਿਆ ਜਾ ਸਕਦਾ ਹੈ।')),
      reflection:'ਕਿਸੇ ਦੀ ਗੱਲ ਆਪਣੇ ਤੱਕ ਰੱਖਦਿਆਂ ਵੀ ਤੁਸੀਂ ਕਿਹੜਾ ਸੱਚਾ ਵਾਕ ਕਹਿ ਸਕਦੇ ਹੋ?'
    }
  ]
};
