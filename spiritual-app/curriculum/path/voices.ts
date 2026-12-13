import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const voices:Objective = {
  id:'japji.3.voices', order:3, passageId:'japji.3',
  lineIds:['jp.017','jp.018','jp.019','jp.020','jp.021','jp.022','jp.023','jp.024'],
  author:'Guru Nanak Dev Ji', ang:1, prerequisites:['japji.2'],
  quote:`ਗਾਵੈ ਕੋ ਤਾਣੁ ਹੋਵੈ ਕਿਸੈ ਤਾਣੁ ॥
ਗਾਵੈ ਕੋ ਦਾਤਿ ਜਾਣੈ ਨੀਸਾਣੁ ॥
ਗਾਵੈ ਕੋ ਗੁਣ ਵਡਿਆਈਆ ਚਾਰ ॥
ਗਾਵੈ ਕੋ ਵਿਦਿਆ ਵਿਖਮੁ ਵੀਚਾਰੁ ॥
ਗਾਵੈ ਕੋ ਸਾਜਿ ਕਰੇ ਤਨੁ ਖੇਹ ॥
ਗਾਵੈ ਕੋ ਜੀਅ ਲੈ ਫਿਰਿ ਦੇਹ ॥
ਗਾਵੈ ਕੋ ਜਾਪੈ ਦਿਸੈ ਦੂਰਿ ॥
ਗਾਵੈ ਕੋ ਵੇਖੈ ਹਾਦਰਾ ਹਦੂਰਿ ॥`,
  variants:[
    {
      locale:'en',stage:'child',
      title:'What did you hear in the rain?',
      goal:'Hear the same opening words lead to different kinds of praise.',
      misconception:'Everyone has to praise the One in exactly the same way.',
      scene:'Thunder rattles the windows. You hear how strong the storm is. Your sister sees the empty water tank filling up. “What a gift!” she says.',
      explanation:'In pauri three, Guru Nanak Dev Ji lets us hear many voices praising the One. Someone sings of power. Someone sings of a gift. Follow ਗਾਵੈ ਕੋ down the page. What comes next keeps changing.',
      exercises:[
        ask('words','Which word goes with your sister’s “What a gift”?','gift',
          option('power','ਤਾਣੁ','That goes with the power you heard. Look one line lower.'),
          option('gift','ਦਾਤਿ','ਦਾਤਿ is a gift. You found the word after ਗਾਵੈ ਕੋ.')),
        ask('reading','Why do both lines start with ਗਾਵੈ ਕੋ?','voices',
          option('voices','We hear someone singing, then someone else praising in a different way.','Two voices, both praising the One. Keep listening for what changes.'),
          option('same','Both lines tell us to use the same words for the storm.','The rain is our example. In Japji Sahib, see how ਤਾਣੁ changes to ਦਾਤਿ.'))
      ],
      recall:ask('recall','A waterfall roars so loudly that you feel the ground shake. Which word might you think of?','power',
        option('power','ਤਾਣੁ','The roar brings power to mind.'),
        option('far','ਦੂਰਿ','This word suggests distance. The shaking ground gives you another clue.')),
      reflection:'What would you notice first on a rainy day?'
    },
    {
      locale:'hi',stage:'child',
      title:'बारिश में क्या सुना?',
      goal:'सुनो कि एक जैसे शब्दों से शुरू होकर तारीफ़ कैसे बदलती है।',
      misconception:'सबको एक करतार की तारीफ़ बिल्कुल एक तरह से करनी है।',
      scene:'बादल गरजे तो खिड़की हिल गई। तुमने तूफ़ान की ताक़त सुनी। बहन ने देखा कि पानी की ख़ाली टंकी भर रही है। “क्या सौगात मिली!” वह बोली।',
      explanation:'तीसरी पौड़ी में गुरु नानक देव जी हमें एक करतार की तारीफ़ करती कई आवाज़ें सुनाते हैं। कोई ताक़त के गीत गाता है। कोई मिली हुई दात के। हर पंक्ति में ਗਾਵੈ ਕੋ देखो। इसके आगे शब्द बदलते जाते हैं।',
      exercises:[
        ask('words','बहन की “सौगात” से कौन सा शब्द मेल खाता है?','gift',
          option('gift','ਦਾਤਿ','ਦਾਤਿ यानी सौगात। तुमने ਗਾਵੈ ਕੋ के बाद का शब्द पहचान लिया।'),
          option('power','ਤਾਣੁ','यह तो ताक़त है जो तुमने सुनी। एक पंक्ति नीचे देखो।')),
        ask('reading','दोनों पंक्तियाँ ਗਾਵੈ ਕੋ से क्यों शुरू होती हैं?','voices',
          option('same','दोनों बताती हैं कि तूफ़ान के लिए एक ही बात कहनी है।','बारिश तो हमारी कहानी थी। जपुजी साहिब में ਤਾਣੁ की जगह अगली बार ਦਾਤਿ आता है।'),
          option('voices','पहले एक आवाज़ सुनते हैं, फिर कोई और अपने ढंग से गुण गाता है।','दो आवाज़ें, दोनों एक करतार की तारीफ़ करती हैं। सुनो कि आगे क्या बदलता है।'))
      ],
      recall:ask('recall','झरना इतनी ज़ोर से गिरता है कि ज़मीन हिलती है। कौन सा शब्द याद आएगा?','power',
        option('far','ਦੂਰਿ','इसमें दूरी की बात है। हिलती ज़मीन से और क्या पता चलता है?'),
        option('power','ਤਾਣੁ','झरने की गूँज से ताक़त याद आती है।')),
      reflection:'बारिश के दिन तुम्हारा ध्यान सबसे पहले किधर जाएगा?'
    },
    {
      locale:'pa',stage:'child',
      title:'ਮੀਂਹ ਵਿੱਚ ਕੀ ਸੁਣਿਆ?',
      goal:'ਸੁਣੋ ਕਿ ਇੱਕੋ ਜਿਹੇ ਸ਼ਬਦਾਂ ਨਾਲ ਸ਼ੁਰੂ ਹੋ ਕੇ ਸਿਫ਼ਤ ਕਿਵੇਂ ਬਦਲਦੀ ਹੈ।',
      misconception:'ਸਾਰਿਆਂ ਨੇ ਇੱਕ ਕਰਤਾਰ ਦੀ ਸਿਫ਼ਤ ਹੂਬਹੂ ਇੱਕੋ ਤਰ੍ਹਾਂ ਕਰਨੀ ਹੈ।',
      scene:'ਬੱਦਲ ਗੱਜੇ ਤਾਂ ਬਾਰੀ ਹਿੱਲ ਗਈ। ਤੂੰ ਹਨੇਰੀ ਦਾ ਜ਼ੋਰ ਸੁਣਿਆ। ਭੈਣ ਨੇ ਵੇਖਿਆ ਕਿ ਪਾਣੀ ਦੀ ਖ਼ਾਲੀ ਟੈਂਕੀ ਭਰ ਰਹੀ ਹੈ। “ਕਿੱਡੀ ਦਾਤ ਮਿਲੀ!” ਉਹ ਬੋਲੀ।',
      explanation:'ਤੀਜੀ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਾਨੂੰ ਇੱਕ ਕਰਤਾਰ ਦੀ ਸਿਫ਼ਤ ਕਰਦੀਆਂ ਕਈ ਆਵਾਜ਼ਾਂ ਸੁਣਾਉਂਦੇ ਹਨ। ਕੋਈ ਤਾਕਤ ਦੇ ਗੀਤ ਗਾਉਂਦਾ ਹੈ। ਕੋਈ ਮਿਲੀ ਹੋਈ ਦਾਤ ਦੇ। ਹਰ ਪੰਕਤੀ ਵਿੱਚ ਗਾਵੈ ਕੋ ਵੇਖ। ਅੱਗੇ ਸ਼ਬਦ ਬਦਲਦੇ ਜਾਂਦੇ ਹਨ।',
      exercises:[
        ask('words','ਭੈਣ ਦੀ ਗੱਲ ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਮੇਲ ਖਾਂਦਾ ਹੈ?','gift',
          option('power','ਤਾਣੁ','ਇਹ ਤਾਂ ਉਹ ਜ਼ੋਰ ਹੈ ਜੋ ਤੂੰ ਸੁਣਿਆ। ਇੱਕ ਪੰਕਤੀ ਹੇਠਾਂ ਵੇਖ।'),
          option('gift','ਦਾਤਿ','ਭੈਣ ਨੇ ਵੀ ਦਾਤ ਆਖਿਆ। ਤੂੰ ਗਾਵੈ ਕੋ ਤੋਂ ਅੱਗੇ ਵਾਲਾ ਸ਼ਬਦ ਪਛਾਣ ਲਿਆ।')),
        ask('reading','ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਗਾਵੈ ਕੋ ਨਾਲ ਕਿਉਂ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ?','voices',
          option('voices','ਪਹਿਲਾਂ ਇੱਕ ਆਵਾਜ਼ ਸੁਣਦੇ ਹਾਂ ਤੇ ਫੇਰ ਕੋਈ ਹੋਰ ਆਪਣੇ ਢੰਗ ਨਾਲ ਗੁਣ ਗਾਉਂਦਾ ਹੈ।','ਦੋ ਆਵਾਜ਼ਾਂ, ਦੋਵੇਂ ਇੱਕ ਕਰਤਾਰ ਦੀ ਸਿਫ਼ਤ ਕਰਦੀਆਂ ਹਨ। ਸੁਣ ਕਿ ਅੱਗੇ ਕੀ ਬਦਲਦਾ ਹੈ।'),
          option('same','ਦੋਵੇਂ ਦੱਸਦੀਆਂ ਹਨ ਕਿ ਹਨੇਰੀ ਬਾਰੇ ਇੱਕੋ ਗੱਲ ਕਹਿਣੀ ਹੈ।','ਮੀਂਹ ਤਾਂ ਸਾਡੀ ਕਹਾਣੀ ਸੀ। ਜਪੁਜੀ ਸਾਹਿਬ ਵਿੱਚ ਤਾਣੁ ਦੀ ਥਾਂ ਅਗਲੀ ਵਾਰ ਦਾਤਿ ਆਉਂਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਝਰਨਾ ਏਨੇ ਜ਼ੋਰ ਨਾਲ ਡਿੱਗਦਾ ਹੈ ਕਿ ਧਰਤੀ ਹਿੱਲਦੀ ਹੈ। ਕਿਹੜਾ ਸ਼ਬਦ ਚੇਤੇ ਆਵੇਗਾ?','power',
        option('far','ਦੂਰਿ','ਇੱਥੇ ਦੂਰੀ ਦੀ ਗੱਲ ਹੈ। ਹਿੱਲਦੀ ਧਰਤੀ ਤੋਂ ਹੋਰ ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?'),
        option('power','ਤਾਣੁ','ਝਰਨੇ ਦੀ ਗੂੰਜ ਤੋਂ ਤਾਕਤ ਚੇਤੇ ਆਉਂਦੀ ਹੈ।')),
      reflection:'ਮੀਂਹ ਵਾਲੇ ਦਿਨ ਤੇਰਾ ਧਿਆਨ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਕਿੱਧਰ ਜਾਵੇਗਾ?'
    },
    {
      locale:'en',stage:'teen',
      title:'Read across the page turn',
      goal:'Find the contrast between distance and presence across two Angs.',
      misconception:'The end of an Ang always ends the thought.',
      scene:'At the end of Ang 1 a reader pauses on ਦੂਰਿ. Someone in your group says, “So the One is far away?” You turn to Ang 2. There’s that same opening again.',
      explanation:'Eight lines of pauri three start with ਗਾਵੈ ਕੋ. Guru Nanak Dev Ji brings different ways of singing praise together. One singer speaks of seeming distance. The next speaks of presence, right here. The pair crosses the page turn.',
      exercises:[
        ask('words','What on Ang 2 gives you the other side of ਦੂਰਿ?','near',
          option('near','ਹਾਦਰਾ ਹਦੂਰਿ','Here the voice sings of immediate presence. Read the two endings together.'),
          option('gift','ਦਾਤਿ','That belongs to a voice singing of gifts earlier on Ang 1.')),
        ask('reading','Which reading note keeps the contrast intact?','both',
          option('cancel','Cross out the first impression once you turn the page.','The new line adds a voice. Notice the repeated opening shared by both.'),
          option('both','Draw a link between the last ਗਾਵੈ ਕੋ on Ang 1 and the first on Ang 2.','Now you can follow two voices through a change of page without silencing either.'),
          option('split','Start a new pauri each time the Ang changes.','The page changed here. The pattern and pauri continue.'))
      ],
      recall:ask('recall','A friend hears the Divine as distant today. What might help you listen?','open',
        option('open','The pauri makes space for a voice that speaks of distance.','You can listen to their experience before offering another line.'),
        option('rank','The person who feels closer must be the better reader.','The passage gathers voices. It does not give readers a score for what they feel.')),
      reflection:'What question could you ask when a friend hears a line differently?'
    },
    {
      locale:'hi',stage:'teen',
      title:'पन्ना पलटकर भी पढ़ो',
      goal:'दो अंगों में फैली दूरी और हाज़िरी की बात पहचानो।',
      misconception:'अंग ख़त्म होते ही बात भी ख़त्म हो जाती है।',
      scene:'अंग १ के अंत में पाठ करने वाला ਦੂਰਿ पर रुकता है। कोई पूछता है, “तो क्या करतार दूर है?” तुम अंग २ खोलते हो। शुरुआत फिर उन्हीं शब्दों से हुई है।',
      explanation:'तीसरी पौड़ी की आठ पंक्तियाँ ਗਾਵੈ ਕੋ से शुरू होती हैं। गुरु नानक देव जी गुण गाने के अलग ढंग साथ लाते हैं। किसी को करतार दूर लगता है। अगली आवाज़ उसे यहीं हाज़िर देखती है। दोनों पंक्तियाँ पन्ना पलटने पर जुड़ती हैं।',
      exercises:[
        ask('words','अंग २ पर ਦੂਰਿ का दूसरा पहलू कहाँ दिखता है?','near',
          option('gift','ਦਾਤਿ','यह दात के गुण गाने वाली आवाज़ है। वह अंग १ पर पहले आई थी।'),
          option('near','ਹਾਦਰਾ ਹਦੂਰਿ','यहाँ आवाज़ करतार को सामने हाज़िर देखती है। दोनों पंक्तियों के अंत साथ पढ़ो।')),
        ask('reading','अपनी कॉपी में इस फ़र्क़ को कैसे बचाओगे?','both',
          option('both','अंग १ के आख़िरी ਗਾਵੈ ਕੋ को अंग २ के पहले ਗਾਵੈ ਕੋ से जोड़ूँ।','पन्ना बदलने पर भी दोनों आवाज़ें साथ सुन सकते हो।'),
          option('split','हर बार अंग बदले तो नई पौड़ी शुरू करूँ।','यहाँ पन्ना बदला है। शब्दों का सिलसिला और पौड़ी अभी जारी हैं।'),
          option('cancel','नया पन्ना पढ़कर पहले वाले ख़याल को काट दूँ।','नई पंक्ति एक आवाज़ जोड़ती है। दोनों की शुरुआत एक जैसी है, ध्यान दो।'))
      ],
      recall:ask('recall','दोस्त को आज करतार दूर लगता है। कौन सी बात ध्यान से सुनने में मदद करेगी?','open',
        option('rank','जिसे करतार पास लगे वही बेहतर पाठक होगा।','पौड़ी में अलग आवाज़ें हैं। किसी को क्या महसूस हुआ, उसके अंक नहीं दिए गए।'),
        option('open','पौड़ी में दूरी की बात करने वाली आवाज़ के लिए भी जगह है।','दूसरी पंक्ति सुनाने से पहले दोस्त की बात सुन सकते हो।')),
      reflection:'दोस्त को किसी पंक्ति का भाव अलग लगे तो तुम उससे क्या पूछोगे?'
    },
    {
      locale:'pa',stage:'teen',
      title:'ਵਰਕਾ ਪਰਤ ਕੇ ਵੀ ਪੜ੍ਹ',
      goal:'ਦੋ ਅੰਗਾਂ ਵਿੱਚ ਆਈ ਦੂਰੀ ਤੇ ਹਾਜ਼ਰੀ ਦੀ ਗੱਲ ਪਛਾਣੋ।',
      misconception:'ਅੰਗ ਮੁੱਕਦਿਆਂ ਹੀ ਗੱਲ ਮੁੱਕ ਜਾਂਦੀ ਹੈ।',
      scene:'ਅੰਗ ੧ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਪਾਠ ਕਰਨ ਵਾਲਾ ਦੂਰਿ ਉੱਤੇ ਰੁਕਦਾ ਹੈ। ਕੋਈ ਪੁੱਛਦਾ ਹੈ, “ਤਾਂ ਕੀ ਕਰਤਾਰ ਦੂਰ ਹੈ?” ਤੂੰ ਅੰਗ ੨ ਖੋਲ੍ਹਦਾ ਹੈਂ। ਸ਼ੁਰੂਆਤ ਫੇਰ ਉਨ੍ਹਾਂ ਹੀ ਸ਼ਬਦਾਂ ਨਾਲ ਹੋਈ ਹੈ।',
      explanation:'ਤੀਜੀ ਪਉੜੀ ਦੀਆਂ ਅੱਠ ਪੰਕਤੀਆਂ ਗਾਵੈ ਕੋ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਗੁਣ ਗਾਉਣ ਦੇ ਵੱਖਰੇ ਢੰਗ ਇਕੱਠੇ ਲਿਆਉਂਦੇ ਹਨ। ਕਿਸੇ ਨੂੰ ਕਰਤਾਰ ਦੂਰ ਜਾਪਦਾ ਹੈ। ਅਗਲੀ ਆਵਾਜ਼ ਉਹਨੂੰ ਇੱਥੇ ਹੀ ਹਾਜ਼ਰ ਵੇਖਦੀ ਹੈ। ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਵਰਕਾ ਪਰਤਿਆਂ ਜੁੜਦੀਆਂ ਹਨ।',
      exercises:[
        ask('words','ਅੰਗ ੨ ਉੱਤੇ ਦੂਰਿ ਦਾ ਦੂਜਾ ਪਾਸਾ ਕਿੱਥੇ ਦਿਸਦਾ ਹੈ?','near',
          option('near','ਹਾਦਰਾ ਹਦੂਰਿ','ਇੱਥੇ ਆਵਾਜ਼ ਕਰਤਾਰ ਨੂੰ ਸਾਹਮਣੇ ਹਾਜ਼ਰ ਵੇਖਦੀ ਹੈ। ਦੋਹਾਂ ਪੰਕਤੀਆਂ ਦੇ ਅਖ਼ੀਰ ਇਕੱਠੇ ਪੜ੍ਹ।'),
          option('gift','ਦਾਤਿ','ਇਹ ਦਾਤ ਦੇ ਗੁਣ ਗਾਉਣ ਵਾਲੀ ਆਵਾਜ਼ ਹੈ। ਉਹ ਅੰਗ ੧ ਉੱਤੇ ਪਹਿਲਾਂ ਆਈ ਸੀ।')),
        ask('reading','ਆਪਣੀ ਕਾਪੀ ਵਿੱਚ ਇਹ ਫ਼ਰਕ ਕਿਵੇਂ ਕਾਇਮ ਰੱਖੇਂਗਾ?','both',
          option('split','ਹਰ ਵਾਰ ਅੰਗ ਬਦਲੇ ਤਾਂ ਨਵੀਂ ਪਉੜੀ ਸ਼ੁਰੂ ਕਰਾਂ।','ਇੱਥੇ ਵਰਕਾ ਬਦਲਿਆ ਹੈ। ਸ਼ਬਦਾਂ ਦੀ ਲੜੀ ਤੇ ਪਉੜੀ ਅਜੇ ਚੱਲ ਰਹੀਆਂ ਹਨ।'),
          option('cancel','ਵਰਕਾ ਪਰਤ ਕੇ ਪਹਿਲੇ ਖ਼ਿਆਲ ਨੂੰ ਕੱਟ ਦਿਆਂ।','ਨਵੀਂ ਪੰਕਤੀ ਇੱਕ ਆਵਾਜ਼ ਜੋੜਦੀ ਹੈ। ਦੋਹਾਂ ਦਾ ਮੁੱਢ ਇੱਕੋ ਜਿਹਾ ਹੈ, ਧਿਆਨ ਦੇ।'),
          option('both','ਅੰਗ ੧ ਦੇ ਅਖ਼ੀਰਲੇ ਗਾਵੈ ਕੋ ਨੂੰ ਅੰਗ ੨ ਦੇ ਪਹਿਲੇ ਗਾਵੈ ਕੋ ਨਾਲ ਜੋੜਾਂ।','ਵਰਕਾ ਬਦਲਣ ’ਤੇ ਵੀ ਦੋਵੇਂ ਆਵਾਜ਼ਾਂ ਇਕੱਠੀਆਂ ਸੁਣ ਸਕਦਾ ਹੈਂ।'))
      ],
      recall:ask('recall','ਦੋਸਤ ਨੂੰ ਅੱਜ ਕਰਤਾਰ ਦੂਰ ਜਾਪਦਾ ਹੈ। ਕਿਹੜੀ ਗੱਲ ਮਨ ਲਾ ਕੇ ਸੁਣਨ ਵਿੱਚ ਮਦਦ ਕਰੇਗੀ?','open',
        option('open','ਪਉੜੀ ਵਿੱਚ ਦੂਰੀ ਦੀ ਗੱਲ ਕਰਨ ਵਾਲੀ ਆਵਾਜ਼ ਲਈ ਵੀ ਥਾਂ ਹੈ।','ਦੂਜੀ ਪੰਕਤੀ ਸੁਣਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਦੋਸਤ ਦੀ ਗੱਲ ਸੁਣ ਸਕਦਾ ਹੈਂ।'),
        option('rank','ਜਿਹਨੂੰ ਕਰਤਾਰ ਨੇੜੇ ਜਾਪੇ ਉਹੀ ਚੰਗਾ ਪਾਠੀ ਹੋਵੇਗਾ।','ਪਉੜੀ ਵਿੱਚ ਵੱਖਰੀਆਂ ਆਵਾਜ਼ਾਂ ਹਨ। ਕਿਸੇ ਨੂੰ ਕੀ ਮਹਿਸੂਸ ਹੋਇਆ, ਉਸ ਦੇ ਅੰਕ ਨਹੀਂ ਦਿੱਤੇ।')),
      reflection:'ਦੋਸਤ ਨੂੰ ਕਿਸੇ ਪੰਕਤੀ ਦਾ ਭਾਵ ਵੱਖਰਾ ਲੱਗੇ ਤਾਂ ਤੂੰ ਉਹਨੂੰ ਕੀ ਪੁੱਛੇਂਗਾ?'
    },
    {
      locale:'en',stage:'young',
      title:'Keeping the repeated opening',
      goal:'See how repetition brings praise of qualities and searching thought into one sequence.',
      misconception:'A repeated start means each line contributes the same idea.',
      scene:'You’re laying out a bilingual booklet for a study evening. A designer wants to put ਗਾਵੈ ਕੋ once at the top. Before you reply, read the third and fourth lines aloud.',
      explanation:'In pauri three Guru Nanak Dev Ji returns to ਗਾਵੈ ਕੋ eight times. One voice praises beautiful qualities. Another sings of knowledge and the difficulty of reflection. Each new beginning carries a different way of praising the One.',
      exercises:[
        ask('words','Which words would you mark for knowledge and difficult reflection?','study',
          option('virtue','ਗੁਣ ਵਡਿਆਈਆ ਚਾਰ','This phrase points to beautiful qualities and greatness. Read the next opening too.'),
          option('study','ਵਿਦਿਆ ਵਿਖਮੁ ਵੀਚਾਰੁ','ਵਿਦਿਆ signals learning. ਵਿਖਮੁ brings difficulty into the act of reflection.')),
        ask('reading','What could the designer lose by moving the phrase into a heading?','rhythm',
          option('rhythm','The sound of another voice entering each time the words return.','Try reading the openings in alternating voices. The shared rhythm makes changes audible.'),
          option('meaning','All the words about gifts and learning would disappear too.','Those words would remain. Listen for how their introductions work.'))
      ],
      recall:ask('recall','A friend reads only the line about learning and wonders whether study is the sole way to praise. Where could you point?','gift',
        option('repeat','Only to the difficult word ਵਿਖਮੁ.','That clarifies one voice. Listen for another use of ਗਾਵੈ ਕੋ.'),
        option('gift','To the line about recognising a gift, with the same opening.','Learning and noticing a gift both enter this pattern of praise.')),
      reflection:'Which change did you hear more clearly when you read aloud?'
    },
    {
      locale:'hi',stage:'young',
      title:'हर पंक्ति की शुरुआत सँभालना',
      goal:'देखें कि गुणों की प्रशंसा और गहरा विचार एक लय में कैसे जुड़ते हैं।',
      misconception:'हर बार शुरुआत एक जैसी है तो अर्थ भी वही होगा।',
      scene:'आप पाठ की बैठक के लिए दो भाषाओं में पुस्तिका बना रहे हैं। डिज़ाइनर कहता है, “ਗਾਵੈ ਕੋ ऊपर एक बार रख दें?” जवाब देने से पहले तीसरी और चौथी पंक्ति बोलकर पढ़ें।',
      explanation:'तीसरी पौड़ी में गुरु नानक देव जी आठ बार ਗਾਵੈ ਕੋ पर लौटते हैं। एक आवाज़ सुंदर गुणों का बखान करती है। दूसरी विद्या और गहरे विचार की कठिनाई के गीत गाती है। हर शुरुआत एक करतार के गुण गाने का अलग ढंग लाती है।',
      exercises:[
        ask('words','विद्या और कठिन विचार के लिए किन शब्दों पर निशान लगाएँगे?','study',
          option('study','ਵਿਦਿਆ ਵਿਖਮੁ ਵੀਚਾਰੁ','ਵਿਦਿਆ में सीखने की बात है। ਵਿਖਮੁ से विचार की कठिनाई का पता चलता है।'),
          option('virtue','ਗੁਣ ਵਡਿਆਈਆ ਚਾਰ','इनमें सुंदर गुणों और बड़ाई का ज़िक्र है। अगली शुरुआत भी पढ़ें।')),
        ask('reading','इन शब्दों को एक बार ऊपर लिख देने से क्या छूट सकता है?','rhythm',
          option('meaning','दात और विद्या वाले सभी शब्द भी गायब हो जाएँगे।','वे शब्द तो रहेंगे। सुनें कि उनकी शुरुआत कैसे होती है।'),
          option('rhythm','हर बार शब्द लौटने पर एक और आवाज़ के जुड़ने का एहसास।','बारी-बारी से अलग आवाज़ों में पढ़ें। एक सी लय में बदलाव सुनाई देता है।'))
      ],
      recall:ask('recall','दोस्त ने बस विद्या वाली पंक्ति पढ़ी। पूछा कि क्या पढ़ाई ही गुण गाने का इकलौता ढंग है। कहाँ ध्यान दिलाएँगे?','gift',
        option('gift','दात पहचानने वाली पंक्ति पर, जो उन्हीं शब्दों से शुरू होती है।','सीखना और दात पहचानना दोनों गुण गाने की इस लय में आते हैं।'),
        option('repeat','केवल कठिन शब्द ਵਿਖਮੁ पर।','इससे एक आवाज़ समझ आती है। अब किसी और ਗਾਵੈ ਕੋ को सुनें।')),
      reflection:'बोलकर पढ़ने पर कौन सा बदलाव आपको ज़्यादा साफ़ सुनाई दिया?'
    },
    {
      locale:'pa',stage:'young',
      title:'ਹਰ ਪੰਕਤੀ ਦਾ ਮੁੱਢ ਸਾਂਭਣਾ',
      goal:'ਵੇਖੋ ਕਿ ਗੁਣਾਂ ਦੀ ਸਿਫ਼ਤ ਤੇ ਡੂੰਘੀ ਵਿਚਾਰ ਇੱਕੋ ਲੈਅ ਵਿੱਚ ਕਿਵੇਂ ਜੁੜਦੇ ਹਨ।',
      misconception:'ਹਰ ਵਾਰ ਮੁੱਢ ਇੱਕੋ ਜਿਹਾ ਹੈ ਤਾਂ ਭਾਵ ਵੀ ਉਹੀ ਹੋਵੇਗਾ।',
      scene:'ਪਾਠ ਦੀ ਬੈਠਕ ਲਈ ਤੁਸੀਂ ਦੋ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਕਿਤਾਬਚਾ ਬਣਾ ਰਹੇ ਹੋ। ਡਿਜ਼ਾਈਨਰ ਪੁੱਛਦਾ ਹੈ, “ਗਾਵੈ ਕੋ ਉੱਪਰ ਇੱਕ ਵਾਰ ਹੀ ਰੱਖ ਦਈਏ?” ਜਵਾਬ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਤੀਜੀ ਤੇ ਚੌਥੀ ਪੰਕਤੀ ਬੋਲ ਕੇ ਪੜ੍ਹੋ।',
      explanation:'ਤੀਜੀ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਅੱਠ ਵਾਰ ਗਾਵੈ ਕੋ ਵੱਲ ਪਰਤਦੇ ਹਨ। ਇੱਕ ਆਵਾਜ਼ ਸੋਹਣੇ ਗੁਣਾਂ ਦੀ ਸਿਫ਼ਤ ਕਰਦੀ ਹੈ। ਦੂਜੀ ਵਿੱਦਿਆ ਤੇ ਡੂੰਘੀ ਵਿਚਾਰ ਦੀ ਔਖਿਆਈ ਦੀ ਗੱਲ ਕਰਦੀ ਹੈ। ਹਰ ਸ਼ੁਰੂਆਤ ਇੱਕ ਕਰਤਾਰ ਦੇ ਗੁਣ ਗਾਉਣ ਦਾ ਵੱਖਰਾ ਢੰਗ ਲਿਆਉਂਦੀ ਹੈ।',
      exercises:[
        ask('words','ਵਿੱਦਿਆ ਤੇ ਔਖੀ ਵਿਚਾਰ ਲਈ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਉੱਤੇ ਨਿਸ਼ਾਨ ਲਾਓਗੇ?','study',
          option('virtue','ਗੁਣ ਵਡਿਆਈਆ ਚਾਰ','ਇਨ੍ਹਾਂ ਵਿੱਚ ਸੋਹਣੇ ਗੁਣਾਂ ਤੇ ਵਡਿਆਈ ਦਾ ਜ਼ਿਕਰ ਹੈ। ਅਗਲਾ ਮੁੱਢ ਵੀ ਪੜ੍ਹੋ।'),
          option('study','ਵਿਦਿਆ ਵਿਖਮੁ ਵੀਚਾਰੁ','ਵਿਦਿਆ ਵਿੱਚ ਸਿੱਖਣ ਦੀ ਗੱਲ ਹੈ। ਵਿਖਮੁ ਤੋਂ ਵਿਚਾਰ ਦੀ ਔਖਿਆਈ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।')),
        ask('reading','ਇਹ ਸ਼ਬਦ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਸਿਰਲੇਖ ਵਿੱਚ ਲਿਖਣ ਨਾਲ ਕੀ ਗੁਆਚ ਸਕਦਾ ਹੈ?','rhythm',
          option('rhythm','ਹਰ ਵਾਰ ਸ਼ਬਦ ਪਰਤਣ ’ਤੇ ਇੱਕ ਹੋਰ ਆਵਾਜ਼ ਜੁੜਨ ਦਾ ਅਹਿਸਾਸ।','ਵਾਰੋ-ਵਾਰੀ ਵੱਖਰੀਆਂ ਆਵਾਜ਼ਾਂ ਵਿੱਚ ਪੜ੍ਹੋ। ਇੱਕੋ ਲੈਅ ਵਿੱਚ ਬਦਲਾਅ ਸੁਣਦਾ ਹੈ।'),
          option('meaning','ਦਾਤ ਤੇ ਵਿੱਦਿਆ ਵਾਲੇ ਸਾਰੇ ਸ਼ਬਦ ਵੀ ਗਾਇਬ ਹੋ ਜਾਣਗੇ।','ਉਹ ਸ਼ਬਦ ਤਾਂ ਰਹਿਣਗੇ। ਸੁਣੋ ਕਿ ਉਨ੍ਹਾਂ ਦੀ ਸ਼ੁਰੂਆਤ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਦੋਸਤ ਨੇ ਬਸ ਵਿੱਦਿਆ ਵਾਲੀ ਪੰਕਤੀ ਪੜ੍ਹੀ। ਪੁੱਛਿਆ ਕੀ ਪੜ੍ਹਾਈ ਹੀ ਗੁਣ ਗਾਉਣ ਦਾ ਇੱਕੋ ਢੰਗ ਹੈ। ਕਿੱਧਰ ਧਿਆਨ ਦਿਵਾਓਗੇ?','gift',
        option('gift','ਦਾਤ ਪਛਾਣਨ ਵਾਲੀ ਪੰਕਤੀ ਵੱਲ, ਜੋ ਉਨ੍ਹਾਂ ਹੀ ਸ਼ਬਦਾਂ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।','ਸਿੱਖਣਾ ਤੇ ਦਾਤ ਪਛਾਣਨੀ ਦੋਵੇਂ ਗੁਣ ਗਾਉਣ ਦੀ ਇਸ ਲੈਅ ਵਿੱਚ ਆਉਂਦੇ ਹਨ।'),
        option('repeat','ਸਿਰਫ਼ ਔਖੇ ਸ਼ਬਦ ਵਿਖਮੁ ਵੱਲ।','ਇਸ ਤੋਂ ਇੱਕ ਆਵਾਜ਼ ਸਮਝ ਆਉਂਦੀ ਹੈ। ਹੁਣ ਕਿਸੇ ਹੋਰ ਗਾਵੈ ਕੋ ਨੂੰ ਸੁਣੋ।')),
      reflection:'ਬੋਲ ਕੇ ਪੜ੍ਹਿਆਂ ਕਿਹੜਾ ਬਦਲਾਅ ਤੁਹਾਨੂੰ ਵੱਧ ਸਾਫ਼ ਸੁਣਿਆ?'
    },
    {
      locale:'en',stage:'adult',
      title:'Two photographs in the album',
      goal:'Read praise of creation and mortality as part of the same sequence.',
      misconception:'Praise can only speak about pleasant experiences.',
      scene:'A family album opens at your father’s last birthday. On the facing page is a baby born a month after he died. Someone suggests skipping the first picture so the family can celebrate.',
      explanation:'In the third pauri, the repeated ਗਾਵੈ ਕੋ introduces voices singing of the One. Among them are images of a body formed and returning to dust, of life taken and given again. Praise here has room to speak of both beginnings and endings.',
      exercises:[
        ask('words','Which phrase holds making and returning to dust together?','dust',
          option('dust','ਸਾਜਿ ਕਰੇ ਤਨੁ ਖੇਹ','ਸਾਜਿ evokes forming. ਖੇਹ brings the image of dust. The same voice names both.'),
          option('quality','ਗੁਣ ਵਡਿਆਈਆ ਚਾਰ','Beautiful qualities are another way of singing. Look below for ਤਨੁ, the body.')),
        ask('application','Which response respects both the reading and someone’s wish to pause?','hold',
          option('insist','“We have to show everyone both photos right now.”','The pauri holds the two images. It gives no timetable for someone’s grief.'),
          option('hold','“We can pause here. It’s possible to remember him and welcome the baby too.”','You leave room for the family to choose when to look. Neither part of its story has to disappear.'),
          option('cheer','“Let’s keep only cheerful memories for a day of praise.”','Choosing a gentle moment matters. The lines about mortality show that praise can hold more.'))
      ],
      recall:ask('recall','At a gathering one person speaks of a gift, another of loss. What links the voices in the pauri?','common',
        option('same','They all describe the same feeling.','The images and feelings can differ. Listen again to the beginning of each line.'),
        option('common','Each begins with ਗਾਵੈ ਕੋ, introducing a voice in praise.','One opening accommodates accounts of both giving and taking life.')),
      reflection:'What memory would you choose to share, if the time felt right?'
    },
    {
      locale:'hi',stage:'adult',
      title:'एल्बम में दो तस्वीरें',
      goal:'रचना और नश्वरता की बात को एक ही स्तुति में सुनें।',
      misconception:'स्तुति में केवल सुखद अनुभवों की बात हो सकती है।',
      scene:'एल्बम में पिताजी के आख़िरी जन्मदिन की तस्वीर खुलती है। सामने उस बच्चे की तस्वीर है जो उनके जाने के एक महीने बाद पैदा हुआ। कोई कहता है कि ख़ुशी के दिन पहली तस्वीर छोड़ दें।',
      explanation:'तीसरी पौड़ी में बार-बार आता ਗਾਵੈ ਕੋ एक करतार के गुण गाती आवाज़ें सामने लाता है। इनमें शरीर के बनने और मिट्टी में मिलने, जीवन लेने और फिर देने की तस्वीरें हैं। इस स्तुति में शुरू और अंत दोनों की बात हो सकती है।',
      exercises:[
        ask('words','किन शब्दों में बनाना और मिट्टी में मिलना साथ आते हैं?','dust',
          option('quality','ਗੁਣ ਵਡਿਆਈਆ ਚਾਰ','सुंदर गुण गाना एक और ढंग है। नीचे ਤਨੁ यानी शरीर देखें।'),
          option('dust','ਸਾਜਿ ਕਰੇ ਤਨੁ ਖੇਹ','ਸਾਜਿ में रचने की बात है। ਖੇਹ से मिट्टी की तस्वीर बनती है। एक ही आवाज़ में दोनों हैं।')),
        ask('application','कौन सा जवाब पंक्ति और किसी की रुकने की इच्छा दोनों का मान रखता है?','hold',
          option('hold','“हम रुक सकते हैं। उनकी याद भी आ सकती है और बच्चे का स्वागत भी कर सकते हैं।”','परिवार तय कर सकता है कि कब देखना है। उसकी कहानी का कोई हिस्सा मिटाना ज़रूरी नहीं।'),
          option('cheer','“स्तुति के दिन बस हँसती-खेलती यादें रखें।”','सही वक़्त चुनना अहम है। मिट्टी की बात से दिखता है कि स्तुति में और भी जगह है।'),
          option('insist','“अभी दोनों तस्वीरें सबको दिखानी ही होंगी।”','पौड़ी में दोनों तस्वीरें साथ हैं। किसी के दुख का समय उसमें तय नहीं है।'))
      ],
      recall:ask('recall','एक व्यक्ति दात की, दूसरा बिछुड़ने की बात करता है। पौड़ी में आवाज़ों को क्या जोड़ता है?','common',
        option('common','पहली आठ पंक्तियों में से हर एक ਗਾਵੈ ਕੋ से एक आवाज़ को स्तुति में जोड़ती है।','जीवन देने और लेने की बात एक ही शुरुआत में आ सकती है।'),
        option('same','सब एक ही एहसास का वर्णन करते हैं।','तस्वीरें और एहसास अलग हो सकते हैं। हर पंक्ति की शुरुआत फिर सुनें।')),
      reflection:'वक़्त सही लगे तो कौन सी याद साझा करना चाहेंगे?'
    },
    {
      locale:'pa',stage:'adult',
      title:'ਐਲਬਮ ਵਿੱਚ ਦੋ ਤਸਵੀਰਾਂ',
      goal:'ਸਿਰਜਣਾ ਤੇ ਨਾਸਵੰਤ ਹੋਣ ਦੀ ਗੱਲ ਇੱਕੋ ਸਿਫ਼ਤ ਵਿੱਚ ਸੁਣੋ।',
      misconception:'ਸਿਫ਼ਤ ਵਿੱਚ ਸਿਰਫ਼ ਸੁਖਦਾਈ ਗੱਲਾਂ ਆ ਸਕਦੀਆਂ ਹਨ।',
      scene:'ਐਲਬਮ ਵਿੱਚ ਪਿਤਾ ਜੀ ਦੇ ਅਖ਼ੀਰਲੇ ਜਨਮ ਦਿਨ ਦੀ ਤਸਵੀਰ ਖੁੱਲ੍ਹਦੀ ਹੈ। ਸਾਹਮਣੇ ਉਸ ਬੱਚੇ ਦੀ ਤਸਵੀਰ ਹੈ ਜੋ ਉਨ੍ਹਾਂ ਦੇ ਜਾਣ ਤੋਂ ਮਹੀਨੇ ਬਾਅਦ ਜੰਮਿਆ ਸੀ। ਕੋਈ ਆਖਦਾ ਹੈ ਕਿ ਖ਼ੁਸ਼ੀ ਦੇ ਦਿਨ ਪਹਿਲੀ ਤਸਵੀਰ ਛੱਡ ਦੇਈਏ।',
      explanation:'ਤੀਜੀ ਪਉੜੀ ਵਿੱਚ ਮੁੜ-ਮੁੜ ਆਉਂਦਾ ਗਾਵੈ ਕੋ ਇੱਕ ਕਰਤਾਰ ਦੇ ਗੁਣ ਗਾਉਂਦੀਆਂ ਆਵਾਜ਼ਾਂ ਸਾਹਮਣੇ ਲਿਆਉਂਦਾ ਹੈ। ਇਨ੍ਹਾਂ ਵਿੱਚ ਸਰੀਰ ਬਣਨ ਤੇ ਮਿੱਟੀ ਵਿੱਚ ਮਿਲਣ, ਜਿੰਦ ਲੈਣ ਤੇ ਮੁੜ ਦੇਣ ਦੀਆਂ ਤਸਵੀਰਾਂ ਹਨ। ਇਸ ਸਿਫ਼ਤ ਵਿੱਚ ਮੁੱਢ ਤੇ ਅੰਤ ਦੋਹਾਂ ਦੀ ਗੱਲ ਹੋ ਸਕਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਬਣਾਉਣਾ ਤੇ ਮਿੱਟੀ ਵਿੱਚ ਮਿਲਣਾ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ?','dust',
          option('dust','ਸਾਜਿ ਕਰੇ ਤਨੁ ਖੇਹ','ਸਾਜਿ ਵਿੱਚ ਸਿਰਜਣ ਦੀ ਗੱਲ ਹੈ। ਖੇਹ ਤੋਂ ਮਿੱਟੀ ਦੀ ਤਸਵੀਰ ਬਣਦੀ ਹੈ। ਇੱਕੋ ਆਵਾਜ਼ ਵਿੱਚ ਦੋਵੇਂ ਹਨ।'),
          option('quality','ਗੁਣ ਵਡਿਆਈਆ ਚਾਰ','ਸੋਹਣੇ ਗੁਣ ਗਾਉਣੇ ਇੱਕ ਹੋਰ ਢੰਗ ਹੈ। ਹੇਠਾਂ ਤਨੁ ਭਾਵ ਸਰੀਰ ਵੇਖੋ।')),
        ask('application','ਕਿਹੜਾ ਜਵਾਬ ਪੰਕਤੀ ਤੇ ਕਿਸੇ ਦੀ ਰੁਕਣ ਦੀ ਇੱਛਾ ਦੋਹਾਂ ਦਾ ਮਾਣ ਰੱਖਦਾ ਹੈ?','hold',
          option('cheer','“ਸਿਫ਼ਤ ਦੇ ਦਿਨ ਬਸ ਹੱਸਦੀਆਂ-ਖੇਡਦੀਆਂ ਯਾਦਾਂ ਰੱਖੀਏ।”','ਢੁੱਕਵਾਂ ਵੇਲਾ ਚੁਣਨਾ ਅਹਿਮ ਹੈ। ਮਿੱਟੀ ਦੀ ਗੱਲ ਤੋਂ ਦਿਸਦਾ ਹੈ ਕਿ ਸਿਫ਼ਤ ਵਿੱਚ ਹੋਰ ਵੀ ਥਾਂ ਹੈ।'),
          option('insist','“ਹੁਣੇ ਦੋਵੇਂ ਤਸਵੀਰਾਂ ਸਾਰਿਆਂ ਨੂੰ ਵਿਖਾਉਣੀਆਂ ਹੀ ਪੈਣਗੀਆਂ।”','ਪਉੜੀ ਵਿੱਚ ਦੋਵੇਂ ਤਸਵੀਰਾਂ ਇਕੱਠੀਆਂ ਹਨ। ਕਿਸੇ ਦੇ ਦੁੱਖ ਦਾ ਵੇਲਾ ਇਸ ਵਿੱਚ ਮਿੱਥਿਆ ਨਹੀਂ।'),
          option('hold','“ਆਪਾਂ ਰੁਕ ਸਕਦੇ ਹਾਂ। ਉਹ ਚੇਤੇ ਵੀ ਆ ਸਕਦੇ ਹਨ ਤੇ ਬੱਚੇ ਨੂੰ ਜੀ ਆਇਆਂ ਵੀ ਆਖ ਸਕਦੇ ਹਾਂ।”','ਪਰਿਵਾਰ ਮਿੱਥ ਸਕਦਾ ਹੈ ਕਿ ਕਦੋਂ ਵੇਖਣਾ ਹੈ। ਉਹਦੀ ਕਹਾਣੀ ਦਾ ਕੋਈ ਹਿੱਸਾ ਮਿਟਾਉਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।'))
      ],
      recall:ask('recall','ਇੱਕ ਜਣਾ ਦਾਤ ਦੀ, ਦੂਜਾ ਵਿਛੋੜੇ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ। ਪਉੜੀ ਵਿੱਚ ਆਵਾਜ਼ਾਂ ਨੂੰ ਕੀ ਜੋੜਦਾ ਹੈ?','common',
        option('same','ਸਾਰੇ ਇੱਕੋ ਅਹਿਸਾਸ ਬਿਆਨ ਕਰਦੇ ਹਨ।','ਤਸਵੀਰਾਂ ਤੇ ਅਹਿਸਾਸ ਵੱਖਰੇ ਹੋ ਸਕਦੇ ਹਨ। ਹਰ ਪੰਕਤੀ ਦਾ ਮੁੱਢ ਫੇਰ ਸੁਣੋ।'),
        option('common','ਪਹਿਲੀਆਂ ਅੱਠ ਪੰਕਤੀਆਂ ਵਿੱਚੋਂ ਹਰ ਇੱਕ ਗਾਵੈ ਕੋ ਨਾਲ ਇੱਕ ਆਵਾਜ਼ ਸਿਫ਼ਤ ਵਿੱਚ ਜੋੜਦੀ ਹੈ।','ਜਿੰਦ ਦੇਣ ਤੇ ਲੈਣ ਦੀ ਗੱਲ ਇੱਕੋ ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਆ ਸਕਦੀ ਹੈ।')),
      reflection:'ਵੇਲਾ ਢੁੱਕਵਾਂ ਲੱਗੇ ਤਾਂ ਕਿਹੜੀ ਯਾਦ ਸਾਂਝੀ ਕਰਨੀ ਚਾਹੋਗੇ?'
    }
  ]
};
