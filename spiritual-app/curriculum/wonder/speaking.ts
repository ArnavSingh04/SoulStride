import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const speaking:Objective = {
  id:'japji.26', order:26.5, passageId:'japji.26',
  lineIds:['jp.252','jp.253','jp.254','jp.255','jp.256','jp.257','jp.258','jp.259',
    'jp.260','jp.261','jp.262','jp.263','jp.264','jp.265','jp.266','jp.267'],
  author:'Guru Nanak Dev Ji', ang:5, prerequisites:['japji.26.trade'],
  quote:`ਆਖਹਿ ਵੇਦ ਪਾਠ ਪੁਰਾਣ ॥
ਆਖਹਿ ਪੜੇ ਕਰਹਿ ਵਖਿਆਣ ॥
ਆਖਹਿ ਬਰਮੇ ਆਖਹਿ ਇੰਦ ॥
ਆਖਹਿ ਗੋਪੀ ਤੈ ਗੋਵਿੰਦ ॥
ਆਖਹਿ ਈਸਰ ਆਖਹਿ ਸਿਧ ॥
ਆਖਹਿ ਕੇਤੇ ਕੀਤੇ ਬੁਧ ॥
ਆਖਹਿ ਦਾਨਵ ਆਖਹਿ ਦੇਵ ॥
ਆਖਹਿ ਸੁਰਿ ਨਰ ਮੁਨਿ ਜਨ ਸੇਵ ॥
ਕੇਤੇ ਆਖਹਿ ਆਖਣਿ ਪਾਹਿ ॥
ਕੇਤੇ ਕਹਿ ਕਹਿ ਉਠਿ ਉਠਿ ਜਾਹਿ ॥
ਏਤੇ ਕੀਤੇ ਹੋਰਿ ਕਰੇਹਿ ॥
ਤਾ ਆਖਿ ਨ ਸਕਹਿ ਕੇਈ ਕੇਇ ॥
ਜੇਵਡੁ ਭਾਵੈ ਤੇਵਡੁ ਹੋਇ ॥
ਨਾਨਕ ਜਾਣੈ ਸਾਚਾ ਸੋਇ ॥
ਜੇ ਕੋ ਆਖੈ ਬੋਲੁਵਿਗਾੜੁ ॥
ਤਾ ਲਿਖੀਐ ਸਿਰਿ ਗਾਵਾਰਾ ਗਾਵਾਰੁ ॥੨੬॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'Pass the talking stick',
      goal:'Find the word that gives each new voice a turn.',
      misconception:'Only the first speaker has something to say.',
      scene:'Everyone in a circle takes a turn describing the sea. You say “blue”. The next child says “noisy”. What will the next voice add?',
      explanation:'Look for ਆਖਹਿ, “they speak”. Guru Nanak Dev Ji brings many voices into praise of the One. A different voice comes in and the same word returns.',
      exercises:[
        ask('words','Which word can you point to as each new line begins here?','say',
          option('say','ਆਖਹਿ','Try the first three lines of this part.'),
          option('many','ਕੇਤੇ','This means many. It starts two lines later on.')),
        ask('reading','What changes in those first lines?','voices',
          option('word','The first word changes every time.','Compare the word at the very start.'),
          option('voices','Who is speaking changes.','Different voices share the word for speaking.'))
      ],
      recall:ask('recall','Why might a circle of voices remind you of this part?','turn',
        option('turn','One voice speaks and another joins.','Listen for the return of ਆਖਹਿ.'),
        option('sea','It describes the sea.','The sea was our example. The voices here speak of the One.')),
      reflection:'What would you add to the circle’s picture of the sea?'
    },
    {
      stage:'child',locale:'hi',
      title:'अब किसकी बारी?',
      goal:'हर आवाज़ को बारी देने वाला शब्द ढूँढ़ो।',
      misconception:'बस पहले बोलने वाले के पास कहने को कुछ है।',
      scene:'गोले में बैठे बच्चे बारी से समंदर के बारे में बताते हैं। तुम कहते हो “नीला”। अगला बच्चा कहता है “शोर वाला”। अब क्या आएगा?',
      explanation:'ਆਖਹਿ ढूँढ़ो यानी “कहते हैं”। गुरु नानक देव जी प्रभु की सिफ़त में कई आवाज़ें लाते हैं। आवाज़ बदलती है और वही शब्द लौटता है।',
      exercises:[
        ask('words','यहाँ शुरू की पंक्तियों में किस शब्द पर बार-बार उँगली रख सकते हो?','say',
          option('many','ਕੇਤੇ','यह कितने ही का भाव है। आगे दो पंक्तियाँ इससे शुरू होती हैं।'),
          option('say','ਆਖਹਿ','इस हिस्से की पहली तीन पंक्तियाँ देखो।')),
        ask('reading','उन पंक्तियों में क्या बदलता है?','voices',
          option('voices','कौन बोल रहा है।','अलग आवाज़ों के साथ कहने का शब्द वही है।'),
          option('word','पहला शब्द हर बार बदलता है।','बिलकुल शुरू के शब्द मिलाकर देखो।'))
      ],
      recall:ask('recall','गोले में बैठकर बोलना इस हिस्से की याद क्यों दिलाता है?','turn',
        option('sea','इसमें समंदर की बात है।','समंदर हमारी मिसाल थी। यहाँ प्रभु की बात है।'),
        option('turn','एक आवाज़ आती है फिर दूसरी जुड़ती है।','ਆਖਹਿ का लौटना सुनो।')),
      reflection:'समंदर के चित्र में तुम क्या जोड़ोगे?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਹੁਣ ਕਿਹਦੀ ਵਾਰੀ?',
      goal:'ਹਰ ਆਵਾਜ਼ ਨੂੰ ਵਾਰੀ ਦੇਣ ਵਾਲਾ ਸ਼ਬਦ ਲੱਭ।',
      misconception:'ਬਸ ਪਹਿਲਾਂ ਬੋਲਣ ਵਾਲੇ ਕੋਲ ਕਹਿਣ ਨੂੰ ਕੁਝ ਹੈ।',
      scene:'ਗੋਲ ਬੈਠੇ ਬੱਚੇ ਵਾਰੀ ਨਾਲ ਸਮੁੰਦਰ ਬਾਰੇ ਦੱਸਦੇ ਹਨ। ਤੂੰ ਆਖਦਾ ਹੈਂ “ਨੀਲਾ”। ਅਗਲਾ ਬੱਚਾ ਆਖਦਾ ਹੈ “ਰੌਲੇ ਵਾਲਾ”। ਹੁਣ ਕੀ ਆਵੇਗਾ?',
      explanation:'ਆਖਹਿ ਲੱਭ ਯਾਨੀ “ਆਖਦੇ ਹਨ”। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪ੍ਰਭੂ ਦੀ ਸਿਫ਼ਤ ਵਿੱਚ ਕਈ ਆਵਾਜ਼ਾਂ ਲਿਆਉਂਦੇ ਹਨ। ਆਵਾਜ਼ ਬਦਲਦੀ ਹੈ ਤੇ ਉਹੀ ਸ਼ਬਦ ਮੁੜਦਾ ਹੈ।',
      exercises:[
        ask('words','ਇੱਥੇ ਸ਼ੁਰੂ ਦੀਆਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਕਿਹੜੇ ਸ਼ਬਦ ਉੱਤੇ ਵਾਰ-ਵਾਰ ਉਂਗਲ ਰੱਖ ਸਕਦਾ ਹੈਂ?','say',
          option('say','ਆਖਹਿ','ਇਸ ਹਿੱਸੇ ਦੀਆਂ ਪਹਿਲੀਆਂ ਤਿੰਨ ਪੰਕਤੀਆਂ ਵੇਖ।'),
          option('many','ਕੇਤੇ','ਇਹ ਕਿੰਨੇ ਹੀ ਦਾ ਭਾਵ ਹੈ। ਅੱਗੇ ਦੋ ਪੰਕਤੀਆਂ ਇਸ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ।')),
        ask('reading','ਉਨ੍ਹਾਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਕੀ ਬਦਲਦਾ ਹੈ?','voices',
          option('word','ਪਹਿਲਾ ਸ਼ਬਦ ਹਰ ਵਾਰ ਬਦਲਦਾ ਹੈ।','ਐਨ ਸ਼ੁਰੂ ਦੇ ਸ਼ਬਦ ਮਿਲਾ ਕੇ ਵੇਖ।'),
          option('voices','ਕੌਣ ਬੋਲ ਰਿਹਾ ਹੈ।','ਵੱਖਰੀਆਂ ਆਵਾਜ਼ਾਂ ਨਾਲ ਆਖਣ ਦਾ ਸ਼ਬਦ ਉਹੀ ਹੈ।'))
      ],
      recall:ask('recall','ਗੋਲ ਬੈਠ ਕੇ ਬੋਲਣਾ ਇਹ ਹਿੱਸਾ ਚੇਤੇ ਕਿਉਂ ਕਰਾਉਂਦਾ ਹੈ?','turn',
        option('turn','ਇੱਕ ਆਵਾਜ਼ ਆਉਂਦੀ ਹੈ ਫੇਰ ਦੂਜੀ ਜੁੜਦੀ ਹੈ।','ਆਖਹਿ ਦਾ ਮੁੜਨਾ ਸੁਣ।'),
        option('sea','ਇਸ ਵਿੱਚ ਸਮੁੰਦਰ ਦੀ ਗੱਲ ਹੈ।','ਸਮੁੰਦਰ ਸਾਡੀ ਮਿਸਾਲ ਸੀ। ਇੱਥੇ ਪ੍ਰਭੂ ਦੀ ਗੱਲ ਹੈ।')),
      reflection:'ਸਮੁੰਦਰ ਦੇ ਚਿੱਤਰ ਵਿੱਚ ਤੂੰ ਕੀ ਜੋੜੇਂਗਾ?'
    },
    {
      stage:'teen',locale:'en',
      title:'Who gets a speaking part?',
      goal:'Find the unlikely pair given the same action.',
      misconception:'This list contains only voices we would expect to hear together.',
      scene:'You colour-code a reading for two groups. In one line you spot both demons and divine beings. Which side gets the speaking part?',
      explanation:'The pauri gathers scriptures, learned readers, deities, seekers and many others. ਆਖਹਿ appears before both ਦਾਨਵ and ਦੇਵ. Even this striking contrast fits within the reach of praise.',
      exercises:[
        ask('words','Which line gives both groups the same action?','both',
          option('other','ਆਖਹਿ ਈਸਰ ਆਖਹਿ ਸਿਧ','The pattern fits. The second group here is the siddhs.'),
          option('both','ਆਖਹਿ ਦਾਨਵ ਆਖਹਿ ਦੇਵ','Each half begins the same way.')),
        ask('application','Which reading plan keeps that contrast audible?','share',
          option('share','Give each group its own ਆਖਹਿ and the word after it.','The repeated action links the different voices.'),
          option('split','Have one group speak and the other listen throughout.','Where would the second ਆਖਹਿ go?'))
      ],
      recall:ask('recall','Which pair comes near the start of this speaking sequence?','texts',
        option('texts','Vedas and Puranas','Look at the line before the learned speakers.'),
        option('trade','Traders and stores','Those opened the earlier part about price.')),
      reflection:'Which two voices surprised you most by appearing together?'
    },
    {
      stage:'teen',locale:'hi',
      title:'बोलने का हिस्सा किसे मिले?',
      goal:'एक ही काम करने वाली अनोखी जोड़ी ढूँढ़ो।',
      misconception:'सूची में बस वही आवाज़ें हैं जिन्हें साथ सुनना स्वाभाविक है।',
      scene:'दो टोलियों के लिए तुम पंक्तियाँ अलग रंग से चिन्हित करते हो। एक में दानव और देव दोनों हैं। बोलने का हिस्सा किसे मिलेगा?',
      explanation:'पउड़ी में ग्रंथ, विद्वान, देवता, साधक और कई दूसरे हैं। ਦਾਨਵ और ਦੇਵ दोनों से पहले ਆਖਹਿ आता है। सिफ़त के दायरे में इतना अंतर भी समा जाता है।',
      exercises:[
        ask('words','किस पंक्ति में दोनों टोलियाँ एक ही काम करती हैं?','both',
          option('both','ਆਖਹਿ ਦਾਨਵ ਆਖਹਿ ਦੇਵ','दोनों हिस्सों की शुरुआत एक सी है।'),
          option('other','ਆਖਹਿ ਈਸਰ ਆਖਹਿ ਸਿਧ','बनावट सही है। यहाँ दूसरी टोली सिद्धों की है।')),
        ask('application','फ़र्क़ सुनाई देने के लिए कैसे पढ़ोगे?','share',
          option('split','एक टोली बोले और दूसरी पूरे समय सुने।','दूसरा ਆਖਹਿ कहाँ जाएगा?'),
          option('share','दोनों को अपना ਆਖਹਿ और उसके बाद का शब्द दें।','दोहराया काम अलग आवाज़ों को जोड़ता है।'))
      ],
      recall:ask('recall','कहने के इस सिलसिले में शुरू में कौन सी जोड़ी है?','texts',
        option('trade','व्यापारी और भंडार।','ये मोल वाले पहले हिस्से में थे।'),
        option('texts','वेद और पुराण।','विद्वानों से पहले की पंक्ति देखो।')),
      reflection:'कौन सी दो आवाज़ें साथ देखकर सबसे ज़्यादा हैरानी हुई?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਬੋਲਣ ਦਾ ਹਿੱਸਾ ਕਿਹਨੂੰ ਮਿਲੇ?',
      goal:'ਇੱਕੋ ਕੰਮ ਕਰਨ ਵਾਲੀ ਅਨੋਖੀ ਜੋੜੀ ਲੱਭ।',
      misconception:'ਸੂਚੀ ਵਿੱਚ ਬਸ ਉਹੀ ਆਵਾਜ਼ਾਂ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਇਕੱਠੇ ਸੁਣਨਾ ਸੁਭਾਵਿਕ ਹੈ।',
      scene:'ਦੋ ਟੋਲੀਆਂ ਲਈ ਤੂੰ ਪੰਕਤੀਆਂ ਉੱਤੇ ਵੱਖਰੇ ਰੰਗ ਲਾਉਂਦਾ ਹੈਂ। ਇੱਕ ਵਿੱਚ ਦਾਨਵ ਤੇ ਦੇਵ ਦੋਵੇਂ ਹਨ। ਬੋਲਣ ਦਾ ਹਿੱਸਾ ਕਿਹਨੂੰ ਮਿਲੇਗਾ?',
      explanation:'ਪਉੜੀ ਵਿੱਚ ਗ੍ਰੰਥ, ਵਿਦਵਾਨ, ਦੇਵਤੇ, ਸਾਧਕ ਤੇ ਕਈ ਹੋਰ ਹਨ। ਦਾਨਵ ਤੇ ਦੇਵ ਦੋਹਾਂ ਤੋਂ ਪਹਿਲਾਂ ਆਖਹਿ ਆਉਂਦਾ ਹੈ। ਸਿਫ਼ਤ ਦੇ ਘੇਰੇ ਵਿੱਚ ਇੰਨਾ ਫ਼ਰਕ ਵੀ ਸਮਾ ਜਾਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੀ ਪੰਕਤੀ ਵਿੱਚ ਦੋਵੇਂ ਟੋਲੀਆਂ ਇੱਕੋ ਕੰਮ ਕਰਦੀਆਂ ਹਨ?','both',
          option('other','ਆਖਹਿ ਈਸਰ ਆਖਹਿ ਸਿਧ','ਬਣਤਰ ਠੀਕ ਹੈ। ਇੱਥੇ ਦੂਜੀ ਟੋਲੀ ਸਿੱਧਾਂ ਦੀ ਹੈ।'),
          option('both','ਆਖਹਿ ਦਾਨਵ ਆਖਹਿ ਦੇਵ','ਦੋਵੇਂ ਹਿੱਸੇ ਇੱਕੋ ਤਰ੍ਹਾਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ।')),
        ask('application','ਫ਼ਰਕ ਸੁਣਨ ਲਈ ਕਿਵੇਂ ਪੜ੍ਹੇਂਗਾ?','share',
          option('share','ਦੋਹਾਂ ਨੂੰ ਆਪਣਾ ਆਖਹਿ ਤੇ ਉਹਦੇ ਮਗਰਲਾ ਸ਼ਬਦ ਦੇਈਏ।','ਦੁਹਰਾਇਆ ਕੰਮ ਵੱਖਰੀਆਂ ਆਵਾਜ਼ਾਂ ਨੂੰ ਜੋੜਦਾ ਹੈ।'),
          option('split','ਇੱਕ ਟੋਲੀ ਬੋਲੇ ਤੇ ਦੂਜੀ ਸਾਰਾ ਸਮਾਂ ਸੁਣੇ।','ਦੂਜਾ ਆਖਹਿ ਕਿੱਥੇ ਜਾਏਗਾ?'))
      ],
      recall:ask('recall','ਆਖਣ ਦੇ ਇਸ ਸਿਲਸਿਲੇ ਵਿੱਚ ਸ਼ੁਰੂ ਵਿੱਚ ਕਿਹੜੀ ਜੋੜੀ ਹੈ?','texts',
        option('texts','ਵੇਦ ਤੇ ਪੁਰਾਣ।','ਵਿਦਵਾਨਾਂ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਪੰਕਤੀ ਵੇਖ।'),
        option('trade','ਵਪਾਰੀ ਤੇ ਭੰਡਾਰ।','ਇਹ ਮੁੱਲ ਵਾਲੇ ਪਹਿਲੇ ਹਿੱਸੇ ਵਿੱਚ ਸਨ।')),
      reflection:'ਕਿਹੜੀਆਂ ਦੋ ਆਵਾਜ਼ਾਂ ਇਕੱਠੀਆਂ ਵੇਖ ਕੇ ਸਭ ਤੋਂ ਵੱਧ ਹੈਰਾਨੀ ਹੋਈ?'
    },
    {
      stage:'young',locale:'en',
      title:'One more interview',
      goal:'Trace the move from named voices to countless possible speakers.',
      misconception:'Enough witnesses could give a complete account of the One.',
      scene:'You are collecting memories of a neighbourhood. Every interview leads to two more names. Would one more round make the record complete?',
      explanation:'Named voices give way to ਕੇਤੇ, so many. Speakers arrive and depart. The pauri imagines as many more being created. Even then the full greatness of the One would exceed their account.',
      exercises:[
        ask('words','Where do speakers rise and leave?','leave',
          option('leave','ਉਠਿ ਉਠਿ ਜਾਹਿ','The doubled word echoes the earlier ਕਹਿ ਕਹਿ.'),
          option('add','ਹੋਰਿ ਕਰੇਹਿ','This imagines more being created.')),
        ask('reading','Why imagine another multitude?','test',
          option('complete','To estimate how many voices are missing.','Look at the next line. Does it give a number?'),
          option('test','To test whether multiplying voices would overcome the limit.','Even that imagined increase falls short.'))
      ],
      recall:ask('recall','Which change signals the move beyond the named list?','many',
        option('many','Two lines begin with ਕੇਤੇ.','Now the number of speakers itself comes into focus.'),
        option('speak','The very first use of ਆਖਹਿ.','That begins the list of speakers.')),
      reflection:'How would you describe a record that is valuable and incomplete?'
    },
    {
      stage:'young',locale:'hi',
      title:'एक और मुलाक़ात',
      goal:'नामों से अनगिनत संभावित आवाज़ों तक का मोड़ देखें।',
      misconception:'काफ़ी गवाह हों तो प्रभु का पूरा ब्योरा दे सकते हैं।',
      scene:'आप मोहल्ले की यादें जुटा रहे हैं। हर मुलाक़ात में दो और नाम मिलते हैं। एक और दौर से क्या पूरा इतिहास मिल जाएगा?',
      explanation:'नामों के बाद आता है ਕੇਤੇ यानी कितने ही। बोलने वाले आते और चले जाते हैं। पउड़ी में उतने ही और रचने की कल्पना है। तब भी प्रभु की पूरी बड़ाई उनके कहने से आगे रहेगी।',
      exercises:[
        ask('words','बोलने वाले कहाँ उठकर चले जाते हैं?','leave',
          option('add','ਹੋਰਿ ਕਰੇਹਿ','यह और रचने की कल्पना है।'),
          option('leave','ਉਠਿ ਉਠਿ ਜਾਹਿ','दोहराव में पहले के ਕਹਿ ਕਹਿ की गूँज है।')),
        ask('reading','उतने ही और लोगों की कल्पना क्यों?','test',
          option('test','परखने के लिए कि आवाज़ें बढ़ने से सीमा पार होगी क्या।','इतना बढ़ाने पर भी बात अधूरी है।'),
          option('complete','कितनी आवाज़ें कम हैं इसका अंदाज़ा लेने को।','अगली पंक्ति कोई गिनती देती है क्या?'))
      ],
      recall:ask('recall','नामों की सूची से आगे जाने का संकेत क्या है?','many',
        option('speak','पहली बार ਆਖਹਿ आता है।','उससे तो सूची शुरू होती है।'),
        option('many','दो पंक्तियाँ ਕੇਤੇ से शुरू होती हैं।','अब बोलने वालों की संख्या पर ध्यान है।')),
      reflection:'एक ऐसा ब्योरा कैसे बताएँगे जो क़ीमती भी है और अधूरा भी?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਇੱਕ ਹੋਰ ਮੁਲਾਕਾਤ',
      goal:'ਨਾਵਾਂ ਤੋਂ ਅਣਗਿਣਤ ਹੋਰ ਆਵਾਜ਼ਾਂ ਤੱਕ ਦਾ ਮੋੜ ਵੇਖੋ।',
      misconception:'ਬਥੇਰੇ ਗਵਾਹ ਹੋਣ ਤਾਂ ਪ੍ਰਭੂ ਦਾ ਸਾਰਾ ਵੇਰਵਾ ਦੇ ਸਕਦੇ ਹਨ।',
      scene:'ਤੁਸੀਂ ਮੁਹੱਲੇ ਦੀਆਂ ਯਾਦਾਂ ਇਕੱਠੀਆਂ ਕਰ ਰਹੇ ਹੋ। ਹਰ ਮੁਲਾਕਾਤ ਵਿੱਚ ਦੋ ਹੋਰ ਨਾਂ ਮਿਲਦੇ ਹਨ। ਕੀ ਇੱਕ ਹੋਰ ਗੇੜ ਨਾਲ ਸਾਰਾ ਇਤਿਹਾਸ ਮਿਲ ਜਾਵੇਗਾ?',
      explanation:'ਨਾਵਾਂ ਮਗਰੋਂ ਆਉਂਦਾ ਹੈ ਕੇਤੇ ਯਾਨੀ ਕਿੰਨੇ ਹੀ। ਬੋਲਣ ਵਾਲੇ ਆਉਂਦੇ ਤੇ ਚਲੇ ਜਾਂਦੇ ਹਨ। ਪਉੜੀ ਵਿੱਚ ਓਨੇ ਹੀ ਹੋਰ ਰਚਣ ਦਾ ਖ਼ਿਆਲ ਹੈ। ਤਾਂ ਵੀ ਪ੍ਰਭੂ ਦੀ ਪੂਰੀ ਵਡਿਆਈ ਉਨ੍ਹਾਂ ਦੇ ਕਹਿਣ ਤੋਂ ਅੱਗੇ ਰਹੇਗੀ।',
      exercises:[
        ask('words','ਬੋਲਣ ਵਾਲੇ ਕਿੱਥੇ ਉੱਠ ਕੇ ਚਲੇ ਜਾਂਦੇ ਹਨ?','leave',
          option('leave','ਉਠਿ ਉਠਿ ਜਾਹਿ','ਦੁਹਰਾਅ ਵਿੱਚ ਪਹਿਲਾਂ ਦੇ ਕਹਿ ਕਹਿ ਦੀ ਗੂੰਜ ਹੈ।'),
          option('add','ਹੋਰਿ ਕਰੇਹਿ','ਇਹ ਹੋਰ ਰਚਣ ਦਾ ਖ਼ਿਆਲ ਹੈ।')),
        ask('reading','ਓਨੇ ਹੀ ਹੋਰ ਲੋਕਾਂ ਦਾ ਖ਼ਿਆਲ ਕਿਉਂ?','test',
          option('complete','ਕਿੰਨੀਆਂ ਆਵਾਜ਼ਾਂ ਘੱਟ ਹਨ ਇਹਦਾ ਅੰਦਾਜ਼ਾ ਲੈਣ ਲਈ।','ਅਗਲੀ ਪੰਕਤੀ ਕੋਈ ਗਿਣਤੀ ਦਿੰਦੀ ਹੈ ਕੀ?'),
          option('test','ਪਰਖਣ ਲਈ ਕਿ ਆਵਾਜ਼ਾਂ ਵਧਣ ਨਾਲ ਹੱਦ ਪਾਰ ਹੋਵੇਗੀ ਕੀ।','ਇੰਨਾ ਵਧਾਉਣ ਨਾਲ ਵੀ ਗੱਲ ਅਧੂਰੀ ਹੈ।'))
      ],
      recall:ask('recall','ਨਾਵਾਂ ਦੀ ਸੂਚੀ ਤੋਂ ਅੱਗੇ ਜਾਣ ਦਾ ਸੰਕੇਤ ਕੀ ਹੈ?','many',
        option('many','ਦੋ ਪੰਕਤੀਆਂ ਕੇਤੇ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ।','ਹੁਣ ਬੋਲਣ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ ਵੱਲ ਧਿਆਨ ਹੈ।'),
        option('speak','ਪਹਿਲੀ ਵਾਰ ਆਖਹਿ ਆਉਂਦਾ ਹੈ।','ਉਸ ਨਾਲ ਤਾਂ ਸੂਚੀ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।')),
      reflection:'ਅਜਿਹਾ ਵੇਰਵਾ ਕਿਵੇਂ ਦੱਸੋਗੇ ਜੋ ਕੀਮਤੀ ਵੀ ਹੈ ਤੇ ਅਧੂਰਾ ਵੀ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The last word at the table',
      goal:'Distinguish speaking in praise from claiming complete knowledge.',
      misconception:'The closing warning means nobody should speak of the One.',
      scene:'A discussion at dinner ends with “That settles everything about God.” Someone asks whether it would be better never to speak at all.',
      explanation:'The list of speakers crosses from Ang 5 to Ang 6. The True One knows the full extent. Read the sharp warning about distorted speech against that sweep of voices. It cautions us about claiming the last word.',
      exercises:[
        ask('words','Which phrase places knowing with the True One?','true',
          option('say','ਕੇਤੇ ਆਖਹਿ','This names the many who speak.'),
          option('true','ਜਾਣੈ ਸਾਚਾ ਸੋਇ','The line turns from many speakers to the One who knows.')),
        ask('application','Which reply respects both parts of the pauri?','both',
          option('both','“I can offer praise and acknowledge the limits of my account.”','The voices matter even as the ending checks overconfidence.'),
          option('silence','“The final warning cancels every voice we just heard.”','Why spend so many lines bringing those voices together?'))
      ],
      recall:ask('recall','Which question joins the two parts of pauri twenty-six?','limit',
        option('rank','Who ranks above the other speakers?','The recurring action is shared across the list.'),
        option('limit','Can what is beyond price be fully expressed?','The limit on putting a price becomes a limit on saying it all.')),
      reflection:'What would leave a family discussion open for another voice?'
    },
    {
      stage:'adult',locale:'hi',
      title:'मेज़ पर आख़िरी बात',
      goal:'सिफ़त करने और पूरा ज्ञान होने के दावे में फ़र्क़ समझें।',
      misconception:'अंत की चेतावनी का अर्थ है कि कोई प्रभु की बात न करे।',
      scene:'खाने पर चर्चा में किसी ने कहा, “बस, ईश्वर के बारे में सारी बात तय हो गई।” दूसरे ने पूछा कि फिर क्या कभी कुछ बोलना ही नहीं चाहिए।',
      explanation:'बोलने वालों की सूची अंग ५ से ६ तक जाती है। पूरा फैलाव सच्चा प्रभु जानता है। बिगड़े बोल की कड़ी चेतावनी इन आवाज़ों के साथ पढ़ें। यह आख़िरी बात कह देने के दावे से सावधान करती है।',
      exercises:[
        ask('words','कौन से बोल जानने को सच्चे प्रभु से जोड़ते हैं?','true',
          option('true','ਜਾਣੈ ਸਾਚਾ ਸੋਇ','कई बोलने वालों से बात जानने वाले एक की ओर मुड़ती है।'),
          option('say','ਕੇਤੇ ਆਖਹਿ','यहाँ कई बोलने वालों की बात है।')),
        ask('application','किस जवाब में दोनों हिस्सों का ध्यान है?','both',
          option('silence','“चेतावनी से पहले की सारी आवाज़ें बेकार हो गईं।”','फिर इतनी पंक्तियों में उन्हें साथ क्यों लाया गया?'),
          option('both','“सिफ़त कर सकता हूँ और अपनी बात की हद भी मान सकता हूँ।”','आवाज़ों की क़द्र है और अंत में अपने दावे पर लगाम भी।'))
      ],
      recall:ask('recall','छब्बीसवीं पउड़ी के दोनों हिस्सों को कौन सा सवाल जोड़ता है?','limit',
        option('limit','क्या अनमोल को पूरा कहा जा सकता है?','मोल लगाने की सीमा अब सब कहने की सीमा बनती है।'),
        option('rank','बोलने वालों में सबसे ऊँचा कौन है?','पूरी सूची में कहने का काम साझा है।')),
      reflection:'परिवार की चर्चा में एक और आवाज़ के लिए जगह कैसे रखेंगे?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਮੇਜ਼ ਉੱਤੇ ਅਖ਼ੀਰਲੀ ਗੱਲ',
      goal:'ਸਿਫ਼ਤ ਕਰਨ ਤੇ ਪੂਰਾ ਗਿਆਨ ਹੋਣ ਦੇ ਦਾਅਵੇ ਵਿੱਚ ਫ਼ਰਕ ਸਮਝੋ।',
      misconception:'ਅੰਤ ਦੀ ਚੇਤਾਵਨੀ ਦਾ ਅਰਥ ਹੈ ਕਿ ਕੋਈ ਪ੍ਰਭੂ ਦੀ ਗੱਲ ਨਾ ਕਰੇ।',
      scene:'ਰੋਟੀ ਵੇਲੇ ਵਿਚਾਰ ਕਰਦਿਆਂ ਕਿਸੇ ਆਖਿਆ, “ਬਸ, ਰੱਬ ਬਾਰੇ ਸਾਰੀ ਗੱਲ ਤੈਅ ਹੋ ਗਈ।” ਦੂਜੇ ਨੇ ਪੁੱਛਿਆ ਕਿ ਫੇਰ ਕੀ ਕਦੇ ਕੁਝ ਬੋਲਣਾ ਹੀ ਨਹੀਂ ਚਾਹੀਦਾ।',
      explanation:'ਬੋਲਣ ਵਾਲਿਆਂ ਦੀ ਸੂਚੀ ਅੰਗ ੫ ਤੋਂ ੬ ਤੱਕ ਜਾਂਦੀ ਹੈ। ਸਾਰਾ ਪਸਾਰਾ ਸੱਚਾ ਪ੍ਰਭੂ ਜਾਣਦਾ ਹੈ। ਵਿਗੜੇ ਬੋਲ ਦੀ ਸਖ਼ਤ ਚੇਤਾਵਨੀ ਇਨ੍ਹਾਂ ਆਵਾਜ਼ਾਂ ਨਾਲ ਪੜ੍ਹੋ। ਇਹ ਅਖ਼ੀਰਲੀ ਗੱਲ ਆਖ ਦੇਣ ਦੇ ਦਾਅਵੇ ਤੋਂ ਸਾਵਧਾਨ ਕਰਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਜਾਣਨ ਨੂੰ ਸੱਚੇ ਪ੍ਰਭੂ ਨਾਲ ਜੋੜਦੇ ਹਨ?','true',
          option('say','ਕੇਤੇ ਆਖਹਿ','ਇੱਥੇ ਕਈ ਬੋਲਣ ਵਾਲਿਆਂ ਦੀ ਗੱਲ ਹੈ।'),
          option('true','ਜਾਣੈ ਸਾਚਾ ਸੋਇ','ਕਈ ਬੋਲਣ ਵਾਲਿਆਂ ਤੋਂ ਗੱਲ ਜਾਣਨ ਵਾਲੇ ਇੱਕ ਵੱਲ ਮੁੜਦੀ ਹੈ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਦੋਹਾਂ ਹਿੱਸਿਆਂ ਦਾ ਧਿਆਨ ਹੈ?','both',
          option('both','“ਸਿਫ਼ਤ ਕਰ ਸਕਦਾ ਹਾਂ ਤੇ ਆਪਣੀ ਗੱਲ ਦੀ ਹੱਦ ਵੀ ਮੰਨ ਸਕਦਾ ਹਾਂ।”','ਆਵਾਜ਼ਾਂ ਦੀ ਕਦਰ ਹੈ ਤੇ ਅਖ਼ੀਰ ਉੱਤੇ ਆਪਣੇ ਦਾਅਵੇ ਨੂੰ ਲਗਾਮ ਵੀ।'),
          option('silence','“ਚੇਤਾਵਨੀ ਨਾਲ ਪਹਿਲਾਂ ਦੀਆਂ ਸਾਰੀਆਂ ਆਵਾਜ਼ਾਂ ਬੇਕਾਰ ਹੋ ਗਈਆਂ।”','ਫੇਰ ਇੰਨੀਆਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਉਨ੍ਹਾਂ ਨੂੰ ਇਕੱਠੇ ਕਿਉਂ ਲਿਆਂਦਾ ਗਿਆ?'))
      ],
      recall:ask('recall','ਛੱਬੀਵੀਂ ਪਉੜੀ ਦੇ ਦੋਵੇਂ ਹਿੱਸੇ ਕਿਹੜਾ ਸਵਾਲ ਜੋੜਦਾ ਹੈ?','limit',
        option('rank','ਬੋਲਣ ਵਾਲਿਆਂ ਵਿੱਚ ਸਭ ਤੋਂ ਉੱਚਾ ਕੌਣ ਹੈ?','ਸਾਰੀ ਸੂਚੀ ਵਿੱਚ ਆਖਣ ਦਾ ਕੰਮ ਸਾਂਝਾ ਹੈ।'),
        option('limit','ਕੀ ਅਨਮੋਲ ਨੂੰ ਪੂਰਾ ਕਿਹਾ ਜਾ ਸਕਦਾ ਹੈ?','ਮੁੱਲ ਪਾਉਣ ਦੀ ਹੱਦ ਹੁਣ ਸਭ ਕਹਿਣ ਦੀ ਹੱਦ ਬਣਦੀ ਹੈ।')),
      reflection:'ਪਰਿਵਾਰ ਦੀ ਗੱਲਬਾਤ ਵਿੱਚ ਇੱਕ ਹੋਰ ਆਵਾਜ਼ ਲਈ ਥਾਂ ਕਿਵੇਂ ਰੱਖੋਗੇ?'
    }
  ]
};
