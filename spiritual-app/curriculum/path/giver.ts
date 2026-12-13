import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const giver:Objective = {
  id:'japji.5.giver', order:5.5, passageId:'japji.5',
  lineIds:['jp.044','jp.045','jp.046','jp.047','jp.048'],
  author:'Guru Nanak Dev Ji', ang:2, prerequisites:['japji.5.sing'],
  quote:`ਗੁਰਮੁਖਿ ਨਾਦੰ ਗੁਰਮੁਖਿ ਵੇਦੰ ਗੁਰਮੁਖਿ ਰਹਿਆ ਸਮਾਈ ॥
ਗੁਰੁ ਈਸਰੁ ਗੁਰੁ ਗੋਰਖੁ ਬਰਮਾ ਗੁਰੁ ਪਾਰਬਤੀ ਮਾਈ ॥
ਜੇ ਹਉ ਜਾਣਾ ਆਖਾ ਨਾਹੀ ਕਹਣਾ ਕਥਨੁ ਨ ਜਾਈ ॥
ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ ॥
ਸਭਨਾ ਜੀਆ ਕਾ ਇਕੁ ਦਾਤਾ ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ ॥੫॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'Room for the sparrow',
      goal:'Find the words that include all living beings.',
      misconception:'The Giver is only for the people at my table.',
      scene:'A sparrow lands by your window at breakfast. You were just thinking about who gives us food. Does the sparrow count too?',
      explanation:'At the end of pauri five, listen for one thing the Guru helps us understand. There is one Giver for all living beings. The last words ask to remember that One always.',
      exercises:[
        ask('words','Which words make room for a sparrow too?','all',
          option('all','ਸਭਨਾ ਜੀਆ','All living beings. Even the little visitor on the sill.'),
          option('one','ਇਕੁ ਦਾਤਾ','These name one Giver. Look just before them for everyone who receives.')),
        ask('reading','Your sister asks, “How many Givers does that make?”','one',
          option('many','One for each kind of bird and one for us.','There are many kinds of birds. Count the Giver in ਇਕੁ ਦਾਤਾ.'),
          option('one','One Giver for the bird and for us.','ਸਭਨਾ tells us how wide the circle is. ਇਕੁ tells us how many Givers.'))
      ],
      recall:ask('recall','A tiny ant crosses the path. What can you remember?','remember',
        option('remember','The same Giver is for the ant too.','You carried ਸਭਨਾ ਜੀਆ from the window to the path.'),
        option('birds','Only creatures big enough to see from my window count.','Think about the word for all. Does size change it?')),
      reflection:'Which small living thing did you notice today?'
    },
    {
      stage:'child',locale:'hi',
      title:'गौरैया के लिए भी जगह',
      goal:'वे शब्द ढूँढ़ो जिनमें सारे जीव आते हैं।',
      misconception:'दाता मेरी मेज़ पर बैठे लोगों के लिए ही है।',
      scene:'नाश्ते पर खिड़की के पास गौरैया आ बैठी। तुम सोच रहे थे कि हमें खाना कौन देता है। क्या गौरैया भी इसमें आती है?',
      explanation:'पाँचवीं पौड़ी के अंत में सुनो कि गुरु हमें कौन सी एक बात समझाते हैं। सारे जीवों का एक दाता है। आख़िरी शब्दों में अरदास है कि मैं उस दाता को कभी न भूलूँ।',
      exercises:[
        ask('words','किन शब्दों में गौरैया की भी जगह है?','all',
          option('one','ਇਕੁ ਦਾਤਾ','इनमें एक दाता का नाम है। लेने वाले सब लोग और जीव इससे पहले ढूँढ़ो।'),
          option('all','ਸਭਨਾ ਜੀਆ','सारे जीव। खिड़की पर बैठी नन्ही मेहमान भी।')),
        ask('reading','बहन पूछती है, “तो कितने दाता हुए?”','one',
          option('one','चिड़िया और हमारा एक ही दाता।','ਸਭਨਾ बताता है कि कितने जीव आते हैं। ਇਕੁ बताता है कि दाता कितने हैं।'),
          option('many','हर तरह की चिड़िया के लिए एक और हमारे लिए एक।','चिड़ियाँ कई तरह की हैं। ਇਕੁ ਦਾਤਾ में दाता गिनो।'))
      ],
      recall:ask('recall','रास्ते में नन्ही चींटी दिखी। क्या याद रख सकते हो?','remember',
        option('birds','बस वही जीव गिने जाते हैं जो खिड़की से दिखें।','सब वाला शब्द याद करो। क्या छोटे होने से फ़र्क़ पड़ता है?'),
        option('remember','चींटी का भी वही दाता है।','तुम्हें खिड़की से रास्ते तक ਸਭਨਾ ਜੀਆ याद रहा।')),
      reflection:'आज तुम्हारी नज़र किस छोटे से जीव पर पड़ी?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਚਿੜੀ ਲਈ ਵੀ ਥਾਂ',
      goal:'ਉਹ ਸ਼ਬਦ ਲੱਭੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਸਾਰੇ ਜੀਵ ਆਉਂਦੇ ਹਨ।',
      misconception:'ਦਾਤਾ ਮੇਰੇ ਮੇਜ਼ ਕੋਲ ਬੈਠੇ ਲੋਕਾਂ ਲਈ ਹੀ ਹੈ।',
      scene:'ਨਾਸ਼ਤੇ ਵੇਲੇ ਬਾਰੀ ਕੋਲ ਚਿੜੀ ਆ ਬੈਠੀ। ਤੂੰ ਸੋਚ ਰਿਹਾ ਸੀ ਕਿ ਸਾਨੂੰ ਖਾਣਾ ਕੌਣ ਦਿੰਦਾ ਹੈ। ਕੀ ਚਿੜੀ ਵੀ ਇਹਦੇ ਵਿੱਚ ਆਉਂਦੀ ਹੈ?',
      explanation:'ਪੰਜਵੀਂ ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ ਸੁਣ ਕਿ ਗੁਰੂ ਸਾਨੂੰ ਕਿਹੜੀ ਇੱਕ ਗੱਲ ਸਮਝਾਉਂਦੇ ਹਨ। ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਇੱਕ ਦਾਤਾ ਹੈ। ਅਖ਼ੀਰਲੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਅਰਦਾਸ ਹੈ ਕਿ ਉਹ ਕਦੇ ਨਾ ਵਿੱਸਰੇ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਚਿੜੀ ਲਈ ਵੀ ਥਾਂ ਹੈ?','all',
          option('all','ਸਭਨਾ ਜੀਆ','ਸਾਰੇ ਜੀਵ। ਬਾਰੀ ਉੱਤੇ ਬੈਠੀ ਨਿੱਕੀ ਮਹਿਮਾਨ ਵੀ।'),
          option('one','ਇਕੁ ਦਾਤਾ','ਇੱਥੇ ਇੱਕ ਦਾਤੇ ਦੀ ਗੱਲ ਹੈ। ਲੈਣ ਵਾਲੇ ਸਾਰੇ ਜੀਵ ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਲੱਭ।')),
        ask('reading','ਭੈਣ ਪੁੱਛਦੀ ਹੈ, “ਫੇਰ ਕਿੰਨੇ ਦਾਤੇ ਹੋਏ?”','one',
          option('one','ਚਿੜੀ ਤੇ ਸਾਡਾ ਇੱਕੋ ਦਾਤਾ।','ਸਭਨਾ ਦੱਸਦਾ ਹੈ ਕਿ ਕਿੰਨੇ ਜੀਵ ਆਉਂਦੇ ਹਨ। ਇਕੁ ਦੱਸਦਾ ਹੈ ਕਿ ਦਾਤੇ ਕਿੰਨੇ ਹਨ।'),
          option('many','ਹਰ ਤਰ੍ਹਾਂ ਦੀ ਚਿੜੀ ਲਈ ਇੱਕ ਤੇ ਸਾਡੇ ਲਈ ਇੱਕ।','ਚਿੜੀਆਂ ਕਈ ਤਰ੍ਹਾਂ ਦੀਆਂ ਹਨ। ਇਕੁ ਦਾਤਾ ਵਿੱਚ ਦਾਤੇ ਗਿਣ।'))
      ],
      recall:ask('recall','ਰਾਹ ਵਿੱਚ ਨਿੱਕੀ ਕੀੜੀ ਦਿਸੀ। ਕੀ ਚੇਤੇ ਰੱਖ ਸਕਦਾ ਹੈਂ?','remember',
        option('birds','ਬਸ ਉਹੀ ਜੀਵ ਗਿਣੇ ਜਾਂਦੇ ਹਨ ਜੋ ਬਾਰੀ ਤੋਂ ਦਿਸਣ।','ਸਾਰਿਆਂ ਵਾਲਾ ਸ਼ਬਦ ਚੇਤੇ ਕਰ। ਕੀ ਨਿੱਕੇ ਹੋਣ ਨਾਲ ਫ਼ਰਕ ਪੈਂਦਾ ਹੈ?'),
        option('remember','ਕੀੜੀ ਦਾ ਵੀ ਉਹੀ ਦਾਤਾ ਹੈ।','ਤੈਨੂੰ ਬਾਰੀ ਤੋਂ ਰਾਹ ਤੱਕ ਸਭਨਾ ਜੀਆ ਚੇਤੇ ਰਿਹਾ।')),
      reflection:'ਅੱਜ ਤੇਰੀ ਨਜ਼ਰ ਕਿਹੜੇ ਨਿੱਕੇ ਜਿਹੇ ਜੀਵ ਉੱਤੇ ਪਈ?'
    },
    {
      stage:'teen',locale:'en',
      title:'A page full of names',
      goal:'Follow the repeated reference to the Guru into the closing insight.',
      misconception:'The names in these lines make a list of separate givers.',
      scene:'You’re using a highlighter. Some of the names in the second line look familiar from stories. A friend suggests making one flashcard for every name. Try marking the repeated word first.',
      explanation:'These lines draw on names and images from the religious world of Guru Nanak Dev Ji’s listeners. Hear ਗੁਰੁ returning before the names. Follow the Guru’s teaching to the end of the pauri, where all living beings share one Giver.',
      exercises:[
        ask('words','Which word keeps returning in the line with ਈਸਰੁ and ਪਾਰਬਤੀ?','guru',
          option('one','ਇਕੁ','You’ll find this near the end of the pauri. Look before ਈਸਰੁ.'),
          option('guru','ਗੁਰੁ','Three times in this line, drawing attention back to the Guru.')),
        ask('reading','Which heading would keep the flashcards connected to the ending?','one',
          option('one','Many familiar names, one insight from the Guru.','Read ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ with ਇਕੁ ਦਾਤਾ. The many names lead into a single insight.'),
          option('many','A different giver for every group.','The names are varied. What would that heading do to ਸਭਨਾ ਜੀਆ ਕਾ ਇਕੁ ਦਾਤਾ?'))
      ],
      recall:ask('recall','Someone remembers the names but forgets the last request. What does the speaker hope to keep in mind?','giver',
        option('names','The order of all the names.','Remembering an order can help recitation. Look for the subject of the closing words.'),
        option('giver','The one Giver of all living beings.','ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ follows the words about the Giver.')),
      reflection:'Which repeated word helps you stay with a challenging passage?'
    },
    {
      stage:'teen',locale:'hi',
      title:'नामों से भरा पन्ना',
      goal:'गुरु के बार-बार आते ज़िक्र को अंत की सीख से जोड़ो।',
      misconception:'ये नाम अलग-अलग दाताओं की सूची हैं।',
      scene:'तुम अपनी कॉपी में निशान लगा रहे हो। दूसरी पंक्ति के कुछ नाम कहानियों में सुने हैं। दोस्त कहता है हर नाम का एक कार्ड बना लें। पहले वह शब्द देखो जो बार-बार आया है।',
      explanation:'इन पंक्तियों में ऐसे नाम और तस्वीरें हैं जिनसे गुरु नानक देव जी के सुनने वाले परिचित थे। नामों से पहले ਗੁਰੁ बार-बार सुनो। गुरु की सीख के साथ पौड़ी के अंत तक चलो। वहाँ सारे जीवों का एक दाता है।',
      exercises:[
        ask('words','ਈਸਰੁ और ਪਾਰਬਤੀ वाली पंक्ति में कौन सा शब्द बार-बार आता है?','guru',
          option('guru','ਗੁਰੁ','इस पंक्ति में तीन बार ध्यान गुरु की ओर लौटता है।'),
          option('one','ਇਕੁ','यह पौड़ी के अंत के पास है। ਈਸਰੁ से पहले देखो।')),
        ask('reading','किस शीर्षक से कार्ड अंत की बात से जुड़े रहेंगे?','one',
          option('many','हर टोली का अपना अलग दाता।','नाम अलग हैं। पर फिर ਸਭਨਾ ਜੀਆ ਕਾ ਇਕੁ ਦਾਤਾ का क्या होगा?'),
          option('one','कई जाने-पहचाने नाम, गुरु से एक समझ।','ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ को ਇਕੁ ਦਾਤਾ के साथ पढ़ो। कई नामों से बात एक समझ तक आती है।'))
      ],
      recall:ask('recall','किसी को नाम याद हैं पर अंत की अरदास भूल गई। बोलने वाला किसे याद रखना चाहता है?','giver',
        option('giver','सारे जीवों के एक दाता को।','ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ से पहले दाता का ज़िक्र है।'),
        option('names','सभी नामों का क्रम।','क्रम याद रखने से पाठ में मदद मिल सकती है। अंत के शब्द किसके बारे में हैं?')),
      reflection:'मुश्किल अंश पढ़ते हुए कौन सा दोहराया शब्द तुम्हारा ध्यान टिकाता है?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਨਾਵਾਂ ਨਾਲ ਭਰਿਆ ਵਰਕਾ',
      goal:'ਗੁਰੂ ਦੇ ਮੁੜ-ਮੁੜ ਆਉਂਦੇ ਜ਼ਿਕਰ ਨੂੰ ਅਖ਼ੀਰਲੀ ਸਿੱਖਿਆ ਨਾਲ ਜੋੜੋ।',
      misconception:'ਇਹ ਨਾਂ ਵੱਖੋ-ਵੱਖ ਦਾਤਿਆਂ ਦੀ ਸੂਚੀ ਹਨ।',
      scene:'ਤੂੰ ਕਾਪੀ ਵਿੱਚ ਨਿਸ਼ਾਨ ਲਾ ਰਿਹਾ ਹੈਂ। ਦੂਜੀ ਪੰਕਤੀ ਦੇ ਕੁਝ ਨਾਂ ਕਹਾਣੀਆਂ ਵਿੱਚ ਸੁਣੇ ਹਨ। ਦੋਸਤ ਆਖਦਾ ਹੈ ਹਰ ਨਾਂ ਦਾ ਇੱਕ ਕਾਰਡ ਬਣਾ ਲਈਏ। ਪਹਿਲਾਂ ਉਹ ਸ਼ਬਦ ਵੇਖ ਜੋ ਮੁੜ-ਮੁੜ ਆਇਆ ਹੈ।',
      explanation:'ਇਨ੍ਹਾਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਅਜਿਹੇ ਨਾਂ ਤੇ ਤਸਵੀਰਾਂ ਹਨ ਜਿਨ੍ਹਾਂ ਤੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਸਰੋਤੇ ਜਾਣੂ ਸਨ। ਨਾਵਾਂ ਤੋਂ ਪਹਿਲਾਂ ਗੁਰੁ ਮੁੜ-ਮੁੜ ਸੁਣ। ਗੁਰੂ ਦੀ ਸਿੱਖਿਆ ਨਾਲ ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਤੱਕ ਚੱਲ। ਉੱਥੇ ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਇੱਕ ਦਾਤਾ ਹੈ।',
      exercises:[
        ask('words','ਈਸਰੁ ਤੇ ਪਾਰਬਤੀ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਮੁੜ-ਮੁੜ ਆਉਂਦਾ ਹੈ?','guru',
          option('one','ਇਕੁ','ਇਹ ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਨੇੜੇ ਹੈ। ਈਸਰੁ ਤੋਂ ਪਹਿਲਾਂ ਵੇਖ।'),
          option('guru','ਗੁਰੁ','ਇਸ ਪੰਕਤੀ ਵਿੱਚ ਤਿੰਨ ਵਾਰ ਧਿਆਨ ਗੁਰੂ ਵੱਲ ਮੁੜਦਾ ਹੈ।')),
        ask('reading','ਕਿਹੜੇ ਸਿਰਲੇਖ ਨਾਲ ਕਾਰਡ ਅਖ਼ੀਰਲੀ ਗੱਲ ਨਾਲ ਜੁੜੇ ਰਹਿਣਗੇ?','one',
          option('one','ਕਈ ਜਾਣੇ-ਪਛਾਣੇ ਨਾਂ, ਗੁਰੂ ਤੋਂ ਇੱਕ ਸਮਝ।','ਗੁਰਾ ਇਕ ਦੇਹਿ ਬੁਝਾਈ ਨੂੰ ਇਕੁ ਦਾਤਾ ਨਾਲ ਪੜ੍ਹ। ਕਈ ਨਾਵਾਂ ਤੋਂ ਗੱਲ ਇੱਕ ਸਮਝ ਤੱਕ ਆਉਂਦੀ ਹੈ।'),
          option('many','ਹਰ ਟੋਲੀ ਦਾ ਆਪਣਾ ਵੱਖਰਾ ਦਾਤਾ।','ਨਾਂ ਵੱਖਰੇ ਹਨ। ਪਰ ਫੇਰ ਸਭਨਾ ਜੀਆ ਕਾ ਇਕੁ ਦਾਤਾ ਦਾ ਕੀ ਬਣੇਗਾ?'))
      ],
      recall:ask('recall','ਕਿਸੇ ਨੂੰ ਨਾਂ ਚੇਤੇ ਹਨ ਪਰ ਅਖ਼ੀਰਲੀ ਅਰਦਾਸ ਭੁੱਲ ਗਈ। ਬੋਲਣ ਵਾਲਾ ਕਿਹਨੂੰ ਚੇਤੇ ਰੱਖਣਾ ਚਾਹੁੰਦਾ ਹੈ?','giver',
        option('giver','ਸਾਰੇ ਜੀਵਾਂ ਦੇ ਇੱਕ ਦਾਤੇ ਨੂੰ।','ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ ਤੋਂ ਪਹਿਲਾਂ ਦਾਤੇ ਦਾ ਜ਼ਿਕਰ ਹੈ।'),
        option('names','ਸਾਰੇ ਨਾਵਾਂ ਦਾ ਕ੍ਰਮ।','ਕ੍ਰਮ ਚੇਤੇ ਹੋਣ ਨਾਲ ਪਾਠ ਵਿੱਚ ਮਦਦ ਮਿਲ ਸਕਦੀ ਹੈ। ਅਖ਼ੀਰਲੇ ਸ਼ਬਦ ਕਿਹਦੇ ਬਾਰੇ ਹਨ?')),
      reflection:'ਔਖਾ ਹਿੱਸਾ ਪੜ੍ਹਦਿਆਂ ਕਿਹੜਾ ਦੁਹਰਾਇਆ ਸ਼ਬਦ ਤੇਰਾ ਧਿਆਨ ਟਿਕਾਉਂਦਾ ਹੈ?'
    },
    {
      stage:'young',locale:'en',
      title:'When the glossary runs out',
      goal:'Trace the movement from the Guru’s teaching to the limits of description.',
      misconception:'If words cannot say everything, no understanding is possible.',
      scene:'You’ve been preparing a glossary for your first discussion group. There are entries for ਨਾਦੰ and ਵੇਦੰ. You get to ਕਹਣਾ ਕਥਨੁ ਨ ਜਾਈ and wonder whether a glossary can ever be enough.',
      explanation:'Listen to ਗੁਰਮੁਖਿ three times, bringing sound, wisdom and pervading presence into relation with the Guru. Guru Nanak Dev Ji acknowledges a limit to what can be said. The next lines still offer one insight to live with, the one Giver of all.',
      exercises:[
        ask('words','Which phrase signals the limit of putting this into words?','limit',
          option('limit','ਕਹਣਾ ਕਥਨੁ ਨ ਜਾਈ','Listen to the repeated sound of saying and telling as the line reaches the limit of both.'),
          option('sound','ਗੁਰਮੁਖਿ ਨਾਦੰ','This introduces sound in relation to the Guru. Look two lines further.')),
        ask('reading','How would you close the glossary?','insight',
          option('blank','Leave the last two lines blank because understanding is impossible.','The speaker recognises a limit, then speaks of ਬੁਝਾਈ, understanding.'),
          option('insight','Link ਬੁਝਾਈ to the next line, which names one Giver for all beings.','The ending makes a distinction between saying everything and carrying one insight.'))
      ],
      recall:ask('recall','You hear ਗੁਰਮੁਖਿ three times on the way to work. What does the repetition keep before you?','guru',
        option('guru','The central place of the Guru across different images.','Sound and wisdom are held together by the return to the Guru.'),
        option('three','Three different givers, one for each image.','Follow the sequence to ਇਕੁ ਦਾਤਾ. The count belongs to the repeated word.')),
      reflection:'What would you keep learning about even if you could never explain it fully?'
    },
    {
      stage:'young',locale:'hi',
      title:'जब शब्दावली कम पड़ जाए',
      goal:'गुरु की सीख से वर्णन की सीमा तक का मोड़ पहचानें।',
      misconception:'अगर शब्द सब नहीं कह सकते तो कुछ समझना भी संभव नहीं।',
      scene:'पहली चर्चा के लिए आप शब्दावली बना रहे हैं। ਨਾਦੰ और ਵੇਦੰ की जगह तय है। ਕਹਣਾ ਕਥਨੁ ਨ ਜਾਈ पर आकर आप सोचते हैं कि क्या शब्दावली कभी काफ़ी होगी।',
      explanation:'तीन बार ਗੁਰਮੁਖਿ सुनें। नाद, ज्ञान और हर ओर मौजूदगी की बात गुरु से जुड़ती है। गुरु नानक देव जी बताते हैं कि कहने की एक सीमा है। आगे फिर भी जीवन में रखने की एक समझ मिलती है, सबका दाता एक है।',
      exercises:[
        ask('words','शब्दों में बाँधने की सीमा कहाँ सुनाई देती है?','limit',
          option('sound','ਗੁਰਮੁਖਿ ਨਾਦੰ','यहाँ गुरु से नाद की बात जुड़ती है। दो पंक्तियाँ आगे देखें।'),
          option('limit','ਕਹਣਾ ਕਥਨੁ ਨ ਜਾਈ','कहने और कथन की ध्वनि सुनें। पंक्ति दोनों की सीमा तक पहुँचती है।')),
        ask('reading','शब्दावली का अंत कैसे करेंगे?','insight',
          option('insight','ਬੁਝਾਈ को अगली पंक्ति से जोड़ूँ जहाँ सारे जीवों का एक दाता है।','सब कुछ कह देने और एक समझ साथ रखने के बीच फ़र्क़ दिखाई देता है।'),
          option('blank','अंत की दो पंक्तियाँ ख़ाली छोड़ दूँ क्योंकि समझना मुमकिन नहीं।','सीमा पहचानकर भी आगे ਬੁਝਾਈ यानी समझ की बात आती है।'))
      ],
      recall:ask('recall','काम पर जाते हुए तीन बार ਗੁਰਮੁਖਿ सुनते हैं। इस दोहराव से क्या सामने रहता है?','guru',
        option('three','तीन अलग दाता, हर तस्वीर के लिए एक।','ਇਕੁ ਦਾਤਾ तक पढ़ें। गिनती तो दोहराए हुए शब्द की है।'),
        option('guru','अलग तस्वीरों में गुरु की मुख्य जगह।','गुरु का ज़िक्र लौटने से नाद और ज्ञान साथ जुड़ते हैं।')),
      reflection:'किस बारे में आप सीखते रहना चाहेंगे भले ही उसे पूरा बयान न कर सकें?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਜਦੋਂ ਸ਼ਬਦਾਵਲੀ ਘੱਟ ਪੈ ਜਾਵੇ',
      goal:'ਗੁਰੂ ਦੀ ਸਿੱਖਿਆ ਤੋਂ ਬਿਆਨ ਦੀ ਹੱਦ ਤੱਕ ਦਾ ਮੋੜ ਪਛਾਣੋ।',
      misconception:'ਜੇ ਸ਼ਬਦ ਸਭ ਕੁਝ ਨਹੀਂ ਕਹਿ ਸਕਦੇ ਤਾਂ ਕੁਝ ਵੀ ਸਮਝਣਾ ਸੰਭਵ ਨਹੀਂ।',
      scene:'ਪਹਿਲੀ ਵਿਚਾਰ ਗੋਸ਼ਟੀ ਲਈ ਤੁਸੀਂ ਸ਼ਬਦਾਵਲੀ ਬਣਾ ਰਹੇ ਹੋ। ਨਾਦੰ ਤੇ ਵੇਦੰ ਦੀ ਥਾਂ ਮਿੱਥੀ ਹੈ। ਕਹਣਾ ਕਥਨੁ ਨ ਜਾਈ ਉੱਤੇ ਆ ਕੇ ਤੁਸੀਂ ਸੋਚਦੇ ਹੋ ਕਿ ਕੀ ਸ਼ਬਦਾਵਲੀ ਕਦੇ ਕਾਫ਼ੀ ਹੋਵੇਗੀ।',
      explanation:'ਤਿੰਨ ਵਾਰ ਗੁਰਮੁਖਿ ਸੁਣੋ। ਨਾਦ, ਗਿਆਨ ਤੇ ਹਰ ਥਾਂ ਹਾਜ਼ਰੀ ਦੀ ਗੱਲ ਗੁਰੂ ਨਾਲ ਜੁੜਦੀ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਕਹਿਣ ਦੀ ਇੱਕ ਹੱਦ ਹੈ। ਅੱਗੇ ਫੇਰ ਵੀ ਜੀਵਨ ਵਿੱਚ ਰੱਖਣ ਲਈ ਇੱਕ ਸਮਝ ਮਿਲਦੀ ਹੈ, ਸਾਰਿਆਂ ਦਾ ਦਾਤਾ ਇੱਕ ਹੈ।',
      exercises:[
        ask('words','ਸ਼ਬਦਾਂ ਵਿੱਚ ਬੰਨ੍ਹਣ ਦੀ ਹੱਦ ਕਿੱਥੇ ਸੁਣਦੀ ਹੈ?','limit',
          option('limit','ਕਹਣਾ ਕਥਨੁ ਨ ਜਾਈ','ਕਹਿਣ ਤੇ ਕਥਨ ਦੀ ਧੁਨੀ ਸੁਣੋ। ਪੰਕਤੀ ਦੋਹਾਂ ਦੀ ਹੱਦ ਤੱਕ ਪਹੁੰਚਦੀ ਹੈ।'),
          option('sound','ਗੁਰਮੁਖਿ ਨਾਦੰ','ਇੱਥੇ ਗੁਰੂ ਨਾਲ ਨਾਦ ਦੀ ਗੱਲ ਜੁੜਦੀ ਹੈ। ਦੋ ਪੰਕਤੀਆਂ ਅੱਗੇ ਵੇਖੋ।')),
        ask('reading','ਸ਼ਬਦਾਵਲੀ ਦਾ ਅਖ਼ੀਰ ਕਿਵੇਂ ਕਰੋਗੇ?','insight',
          option('blank','ਅਖ਼ੀਰਲੀਆਂ ਦੋ ਪੰਕਤੀਆਂ ਖ਼ਾਲੀ ਛੱਡ ਦਿਆਂ ਕਿਉਂਕਿ ਸਮਝਣਾ ਮੁਮਕਿਨ ਨਹੀਂ।','ਹੱਦ ਪਛਾਣ ਕੇ ਵੀ ਅੱਗੇ ਬੁਝਾਈ ਭਾਵ ਸਮਝ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।'),
          option('insight','ਬੁਝਾਈ ਨੂੰ ਅਗਲੀ ਪੰਕਤੀ ਨਾਲ ਜੋੜਾਂ ਜਿੱਥੇ ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਇੱਕ ਦਾਤਾ ਹੈ।','ਸਭ ਕੁਝ ਕਹਿ ਦੇਣ ਤੇ ਇੱਕ ਸਮਝ ਨਾਲ ਰੱਖਣ ਵਿਚਲਾ ਫ਼ਰਕ ਦਿਸਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਕੰਮ ’ਤੇ ਜਾਂਦਿਆਂ ਤਿੰਨ ਵਾਰ ਗੁਰਮੁਖਿ ਸੁਣਦੇ ਹੋ। ਇਸ ਦੁਹਰਾਈ ਨਾਲ ਕੀ ਸਾਹਮਣੇ ਰਹਿੰਦਾ ਹੈ?','guru',
        option('guru','ਵੱਖਰੀਆਂ ਤਸਵੀਰਾਂ ਵਿੱਚ ਗੁਰੂ ਦੀ ਮੁੱਖ ਥਾਂ।','ਗੁਰੂ ਦਾ ਜ਼ਿਕਰ ਮੁੜਨ ਨਾਲ ਨਾਦ ਤੇ ਗਿਆਨ ਇਕੱਠੇ ਜੁੜਦੇ ਹਨ।'),
        option('three','ਤਿੰਨ ਵੱਖਰੇ ਦਾਤੇ, ਹਰ ਤਸਵੀਰ ਲਈ ਇੱਕ।','ਇਕੁ ਦਾਤਾ ਤੱਕ ਪੜ੍ਹੋ। ਗਿਣਤੀ ਤਾਂ ਦੁਹਰਾਏ ਸ਼ਬਦ ਦੀ ਹੈ।')),
      reflection:'ਕਿਹੜੀ ਗੱਲ ਬਾਰੇ ਤੁਸੀਂ ਸਿੱਖਦੇ ਰਹਿਣਾ ਚਾਹੋਗੇ ਭਾਵੇਂ ਉਹਨੂੰ ਪੂਰਾ ਬਿਆਨ ਨਾ ਕਰ ਸਕੋ?'
    },
    {
      stage:'adult',locale:'en',
      title:'A name on the visitor list',
      goal:'Connect the one Giver of all with the request to remember.',
      misconception:'Remembering the Giver stops at the edge of my own community.',
      scene:'At a neighbourhood breakfast you recognise the name of someone who opposed your housing proposal. You have one minute before opening the doors. The last line of pauri five comes to mind.',
      explanation:'After naming the limits of description, Guru Nanak Dev Ji turns to one understanding from the Guru. There is one Giver for every living being. The line ends with a wish to keep that One in mind. Notice how wide the first half is and how personal the second.',
      exercises:[
        ask('words','Which words turn a statement about all beings into a personal request?','wish',
          option('all','ਸਭਨਾ ਜੀਆ ਕਾ','This is the widest part, covering all living beings. Look for ਮੈ near the end.'),
          option('wish','ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ','ਮੈ brings the wish home. May I remember the One I’ve just spoken of.')),
        ask('application','Which greeting could carry that remembrance while the disagreement remains?','welcome',
          option('welcome','“Good morning. Come in. We can leave the proposal for the meeting.”','You can welcome someone who shares the same Giver while keeping a real difference for its proper time.'),
          option('agree','“I’ll tell them I agree now, so the welcome feels sincere.”','Agreement can feel easier. The verse includes everyone without requiring you to change your position.'))
      ],
      recall:ask('recall','A garden club argues over whose plants deserve the rain. What pair might you revisit?','pair',
        option('sound','Sound and wisdom.','These appear earlier. Find the words that name both the recipients and the Giver.'),
        option('pair','ਸਭਨਾ ਜੀਆ and ਇਕੁ ਦਾਤਾ','The wide reach of “all living beings” meets the singular Giver.')),
      reflection:'Whose name would make you pause at the door?'
    },
    {
      stage:'adult',locale:'hi',
      title:'मेहमानों की सूची में एक नाम',
      goal:'सबके एक दाता को याद रखने की निजी अरदास पहचानें।',
      misconception:'दाता की याद अपने समुदाय तक सीमित है।',
      scene:'मोहल्ले के नाश्ते की सूची में उस व्यक्ति का नाम है जिसने आपकी आवास योजना का विरोध किया था। दरवाज़े खोलने में एक मिनट है। पाँचवीं पौड़ी की आख़िरी पंक्ति याद आती है।',
      explanation:'वर्णन की सीमा के बाद गुरु नानक देव जी गुरु से मिली एक समझ की ओर आते हैं। सारे जीवों का एक दाता है। अंत में उसे याद रखने की अरदास है। ध्यान दें कि पहली बात कितनी व्यापक है और दूसरी कितनी निजी।',
      exercises:[
        ask('words','सबकी बात किन शब्दों में अपनी अरदास बनती है?','wish',
          option('wish','ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ','ਮੈ से बात अपने तक आती है। जिस एक का ज़िक्र किया उसे मैं कभी न भूलूँ।'),
          option('all','ਸਭਨਾ ਜੀਆ ਕਾ','यह सबसे व्यापक हिस्सा है। सारे जीव इसमें हैं। अंत के पास ਮੈ देखें।')),
        ask('application','अलग राय रहते हुए भी किस स्वागत में यह याद बनी रहेगी?','welcome',
          option('agree','“कह दूँ कि अब मैं सहमत हूँ ताकि स्वागत सच्चा लगे।”','सहमत होना आसान लग सकता है। पंक्ति में सब शामिल हैं। अपनी राय बदलने की शर्त कहाँ है?'),
          option('welcome','“आइए, आपका स्वागत है। योजना की बात बैठक में कर लेंगे।”','एक ही दाता को याद करके किसी का स्वागत कर सकते हैं और अलग राय के लिए सही समय रख सकते हैं।'))
      ],
      recall:ask('recall','बाग़वानी की टोली में बहस है कि बारिश किसके पौधों को मिलनी चाहिए। किस जोड़ी पर लौटेंगे?','pair',
        option('pair','ਸਭਨਾ ਜੀਆ और ਇਕੁ ਦਾਤਾ','सारे जीवों का विस्तार और दाता का एक होना साथ आते हैं।'),
        option('sound','नाद और ज्ञान।','इनका ज़िक्र पहले है। लेने वालों और दाता को साथ बताने वाले शब्द देखें।')),
      reflection:'दरवाज़ा खोलते वक़्त किसका नाम आपको एक पल रोक लेगा?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਮਹਿਮਾਨਾਂ ਦੀ ਸੂਚੀ ਵਿੱਚ ਇੱਕ ਨਾਂ',
      goal:'ਸਾਰਿਆਂ ਦੇ ਇੱਕ ਦਾਤੇ ਨੂੰ ਚੇਤੇ ਰੱਖਣ ਦੀ ਆਪਣੀ ਅਰਦਾਸ ਪਛਾਣੋ।',
      misconception:'ਦਾਤੇ ਦੀ ਯਾਦ ਆਪਣੇ ਭਾਈਚਾਰੇ ਤੱਕ ਸੀਮਤ ਹੈ।',
      scene:'ਮੁਹੱਲੇ ਦੇ ਨਾਸ਼ਤੇ ਦੀ ਸੂਚੀ ਵਿੱਚ ਉਸ ਜਣੇ ਦਾ ਨਾਂ ਹੈ ਜਿਹਨੇ ਤੁਹਾਡੀ ਰਿਹਾਇਸ਼ੀ ਯੋਜਨਾ ਦਾ ਵਿਰੋਧ ਕੀਤਾ ਸੀ। ਬੂਹੇ ਖੋਲ੍ਹਣ ਵਿੱਚ ਇੱਕ ਮਿੰਟ ਹੈ। ਪੰਜਵੀਂ ਪਉੜੀ ਦੀ ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਚੇਤੇ ਆਉਂਦੀ ਹੈ।',
      explanation:'ਬਿਆਨ ਦੀ ਹੱਦ ਮਗਰੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਗੁਰੂ ਤੋਂ ਮਿਲੀ ਇੱਕ ਸਮਝ ਵੱਲ ਆਉਂਦੇ ਹਨ। ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਇੱਕ ਦਾਤਾ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ਉਹਨੂੰ ਚੇਤੇ ਰੱਖਣ ਦੀ ਅਰਦਾਸ ਹੈ। ਧਿਆਨ ਦਿਓ ਕਿ ਪਹਿਲੀ ਗੱਲ ਕਿੰਨੀ ਵਿਆਪਕ ਹੈ ਤੇ ਦੂਜੀ ਕਿੰਨੀ ਨਿੱਜੀ।',
      exercises:[
        ask('words','ਸਾਰਿਆਂ ਦੀ ਗੱਲ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਆਪਣੀ ਅਰਦਾਸ ਬਣਦੀ ਹੈ?','wish',
          option('all','ਸਭਨਾ ਜੀਆ ਕਾ','ਇਹ ਸਭ ਤੋਂ ਵੱਡਾ ਘੇਰਾ ਹੈ। ਸਾਰੇ ਜੀਵ ਇਸ ਵਿੱਚ ਹਨ। ਅਖ਼ੀਰ ਨੇੜੇ ਮੈ ਵੇਖੋ।'),
          option('wish','ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ','ਮੈ ਤੋਂ ਗੱਲ ਆਪਣੇ ਤੱਕ ਆਉਂਦੀ ਹੈ। ਜਿਸ ਇੱਕ ਦਾ ਜ਼ਿਕਰ ਕੀਤਾ ਉਹ ਮੈਨੂੰ ਕਦੇ ਨਾ ਵਿੱਸਰੇ।')),
        ask('application','ਰਾਇ ਵੱਖਰੀ ਹੁੰਦਿਆਂ ਵੀ ਕਿਹੜੇ ਸਵਾਗਤ ਵਿੱਚ ਇਹ ਯਾਦ ਬਣੀ ਰਹੇਗੀ?','welcome',
          option('welcome','“ਆਓ ਜੀ, ਜੀ ਆਇਆਂ ਨੂੰ। ਯੋਜਨਾ ਦੀ ਗੱਲ ਮੀਟਿੰਗ ਵਿੱਚ ਕਰ ਲਵਾਂਗੇ।”','ਇੱਕੋ ਦਾਤੇ ਨੂੰ ਚੇਤੇ ਕਰ ਕੇ ਕਿਸੇ ਦਾ ਸਵਾਗਤ ਕਰ ਸਕਦੇ ਹੋ ਤੇ ਵੱਖਰੀ ਰਾਇ ਲਈ ਢੁੱਕਵਾਂ ਵੇਲਾ ਰੱਖ ਸਕਦੇ ਹੋ।'),
          option('agree','“ਆਖ ਦਿਆਂ ਹੁਣ ਮੈਂ ਸਹਿਮਤ ਹਾਂ ਤਾਂ ਜੋ ਸਵਾਗਤ ਸੱਚਾ ਲੱਗੇ।”','ਸਹਿਮਤ ਹੋਣਾ ਸੌਖਾ ਲੱਗ ਸਕਦਾ ਹੈ। ਪੰਕਤੀ ਵਿੱਚ ਸਾਰੇ ਸ਼ਾਮਲ ਹਨ। ਰਾਇ ਬਦਲਣ ਦੀ ਸ਼ਰਤ ਕਿੱਥੇ ਹੈ?'))
      ],
      recall:ask('recall','ਬਾਗ਼ਬਾਨੀ ਦੀ ਟੋਲੀ ਵਿੱਚ ਬਹਿਸ ਹੈ ਕਿ ਮੀਂਹ ਕਿਹਦੇ ਬੂਟਿਆਂ ਨੂੰ ਮਿਲਣਾ ਚਾਹੀਦਾ ਹੈ। ਕਿਹੜੀ ਜੋੜੀ ਵੱਲ ਮੁੜੋਗੇ?','pair',
        option('pair','ਸਭਨਾ ਜੀਆ ਤੇ ਇਕੁ ਦਾਤਾ','ਸਾਰੇ ਜੀਵਾਂ ਦਾ ਘੇਰਾ ਤੇ ਦਾਤੇ ਦਾ ਇੱਕ ਹੋਣਾ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ।'),
        option('sound','ਨਾਦ ਤੇ ਗਿਆਨ।','ਇਨ੍ਹਾਂ ਦਾ ਜ਼ਿਕਰ ਪਹਿਲਾਂ ਹੈ। ਲੈਣ ਵਾਲਿਆਂ ਤੇ ਦਾਤੇ ਨੂੰ ਇਕੱਠੇ ਦੱਸਣ ਵਾਲੇ ਸ਼ਬਦ ਵੇਖੋ।')),
      reflection:'ਬੂਹਾ ਖੋਲ੍ਹਣ ਵੇਲੇ ਕਿਹਦਾ ਨਾਂ ਤੁਹਾਨੂੰ ਇੱਕ ਪਲ ਰੋਕ ਲਵੇਗਾ?'
    }
  ]
};
