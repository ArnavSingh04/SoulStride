import type { Objective } from '../shared/v1';
import { ask, option } from './choices';

export const win:Objective = {
  id:'japji.28', passageId:'japji.28', order:28, lineIds:['jp.292'],
  author:'Guru Nanak Dev Ji', ang:6, prerequisites:[],
  quote:'ਆਈ ਪੰਥੀ ਸਗਲ ਜਮਾਤੀ ਮਨਿ ਜੀਤੈ ਜਗੁ ਜੀਤੁ ॥',
  variants:[
    {
      stage:'young', locale:'en',
      title:'When your friend gets the win you wanted',
      goal:'Connect mastery of your mind with seeing everyone as part of your fellowship.',
      misconception:'Feeling disappointed makes a warm response dishonest.',
      scene:'You helped a friend practise for an internship interview. You applied for the same role. On Sunday, he rings and says, “I got it! You’re the first person I wanted to tell.” You meant it when you wished him luck. You also wish the offer had come to you.',
      explanation:'In this pauri, Guru Nanak Dev Ji speaks to yogis about belonging and spiritual discipline. The line brings two ideas together. See all people as part of your fellowship, and understand that the victory worth seeking is over your own mind.',
      exercises:[
        ask('words','Which words turn your attention inward?','mind',
          option('all','ਸਗਲ ਜਮਾਤੀ','These words widen the circle to include everyone. Look for the word for mind.'),
          option('mind','ਮਨਿ ਜੀਤੈ','ਮਨਿ ਜੀਤੈ points to your own mind. Notice what comes just before it about belonging.')),
        ask('application','Your friend is still on the phone. Which thought best puts the line into practice?','listen',
          option('strive','“I’ll use this feeling to work harder. Next time I want to be the one making this call.”','Ambition can help you prepare. Right now it keeps the conversation about who won. Where does your friend fit?'),
          option('listen','“I’m disappointed for myself. I’m also glad he called. I want to hear how he found out.”','ਮਨਿ ਜੀਤੈ points to your own mind. You notice the sting and still see the person on the phone as your friend. You can ask him how he found out even while part of you wishes things had gone differently. His offer hasn’t taken that choice away from you.'),
          option('wait','“I’ll call back when the disappointment has passed. Then my congratulations will feel genuine.”','A pause can help. But do you have to feel only happiness to be genuinely glad for him?'))
      ],
      recall:ask('recall','A flatmate wins a grant you missed. What does ਸਗਲ ਜਮਾਤੀ add to the work of steadying your mind?','share',
        option('share','There’s room for their good news in our kitchen, even today.','The circle includes the person whose news is hardest for you to hear.'),
        option('focus','I can use the kitchen chat to plan my next application.','That may help later. It tells you about your plans but leaves out your flatmate.')),
      reflection:'When someone shares good news, notice your first thought. What would you like your next thought to be?'
    },
    {
      stage:'child', locale:'en',
      title:'A photo at the finish line',
      goal:'Spot the words for everyone and for your mind.',
      misconception:'I have to stop feeling sad first.',
      scene:'You came second. Your friend came first. “Come be in my photo!” she calls. You wanted that shiny cup too.',
      explanation:'In Japji Sahib, Guru Nanak Dev Ji speaks to yogis. Everyone belongs. The win to work on is in your own mind. Even when you feel sad, you can choose what to do next.',
      exercises:[
        ask('words','Which words include all of us?','all',
          option('all','ਸਗਲ ਜਮਾਤੀ','ਸਗਲ means everyone. That includes you and your friend.'),
          option('mind','ਮਨਿ ਜੀਤੈ','These words point to your mind. Look for ਸਗਲ.')),
        ask('application','Which thought makes room for you both?','photo',
          option('mask','“I’ll hide my medal. Maybe then I’ll feel happy.”','You can keep your medal. You worked hard for it.'),
          option('later','“I’ll join her when coming second feels good.”','It’s fine to take a breath. Do you need to like coming second first?'),
          option('photo','“I wish I’d won. I still want a photo with her.”','You notice the wish. You still see your friend beside you. Both can be true.'))
      ],
      recall:ask('recall','Your brother gets the first turn on a swing. What can you choose?','ask',
        option('turn','Who got there first.','That already happened. Look for what you can do now.'),
        option('ask','How to ask for the next turn.','You can want a turn and still ask kindly.')),
      reflection:'When you feel left out, what could you say to a friend?'
    },
    {
      stage:'teen', locale:'en',
      title:'A seat in the front row',
      goal:'Read ਮਨਿ ਜੀਤੈ alongside the invitation to include everyone.',
      misconception:'Being a good friend means hiding that I wanted the solo.',
      scene:'You and Noor took turns rehearsing the same solo after school. She gets it. “Will you sit in the front row? I need a face I know.” You can still hear yourself singing those first four bars.',
      explanation:'Speaking to yogis in Japji Sahib, Guru Nanak Dev Ji asks us to recognise a fellowship that includes everyone. The struggle to win is within our own minds. That matters when a friend suddenly feels like a rival.',
      exercises:[
        ask('words','Which words point to the struggle inside you?','mind',
          option('mind','ਮਨਿ ਜੀਤੈ','ਮਨਿ draws your attention to the mind, where you can notice the comparison.'),
          option('all','ਸਗਲ ਜਮਾਤੀ','These words include Noor in your circle. Which words speak about your mind?')),
        ask('application','Which reply takes both parts of the line seriously?','honest',
          option('honest','“I really wanted that part. Give me a minute. I’d love to hear you sing it.”','You name the hurt and make room for Noor. Taking a minute still leaves you free to show up for her.'),
          option('pretend','“Front row for sure. I was hoping for the chorus anyway.”','Reassuring Noor is kind. But saying you never wanted the solo can hide the feeling you need to notice.'),
          option('compare','“I’ll sit up front to find out what the judges liked better.”','Learning from her can help you grow. Yet here she’s asking to see a friend in the crowd.'))
      ],
      recall:ask('recall','Someone else is picked as captain. How could you practise ਮਨਿ ਜੀਤੈ at training?','notice',
        option('extra','Make every drill a chance to beat the captain.','Extra practice can help. Comparing every score still gives the captain control of your mood.'),
        option('notice','Catch myself keeping score against them and call for a pass.','You notice the rivalry and make a choice as a teammate.')),
      reflection:'If you needed a little time, how could you ask for it without shutting a friend out?'
    },
    {
      stage:'adult', locale:'en',
      title:'The shift both of you needed',
      goal:'Hold on to fellowship while advocating for a practical need.',
      misconception:'Mastering my mind means giving up my claim to a fair arrangement.',
      scene:'A colleague gets the flexible shift you both requested. She can now take her dad to physio. She tells you at the lockers, just as the school asks who will collect your child on Thursday.',
      explanation:'In this pauri of Japji Sahib, Guru Nanak Dev Ji speaks to yogis about discipline. ਸਗਲ ਜਮਾਤੀ widens our fellowship to everyone. ਮਨਿ ਜੀਤੈ brings the work home to our minds, especially when needs collide.',
      exercises:[
        ask('words','Which phrase keeps your colleague inside your circle of concern?','all',
          option('mind','ਮਨਿ ਜੀਤੈ','These words concern your response. Look for the phrase that includes everyone.'),
          option('all','ਸਗਲ ਜਮਾਤੀ','ਸਗਲ includes you both. Your child’s needs count too.')),
        ask('application','Which response holds both needs in view?','arrange',
          option('yield','“I’m glad her dad’s sorted. I’ll stop asking so I don’t spoil that.”','You’re looking out for her dad. Acknowledging her relief can go hand in hand with speaking up for your child.'),
          option('arrange','“I’m glad that helps your dad. I still need Thursday covered. I’ll ask about a split shift.”','You catch the impulse to see her as the obstacle. Her relief matters, and you still act on the school’s message.'),
          option('rank','“Before I reply, I’ll list why school pickup should have taken priority.”','A fair process matters. Ranking whose care matters more can turn a shared scheduling problem into a contest.'))
      ],
      recall:ask('recall','A neighbour gets a place in a full respite programme. What can you carry forward?','both',
        option('both','Congratulate them and ask how to appeal your own decision.','Your neighbour is still part of your community. You can pursue a fair review too.'),
        option('silence','Set aside your appeal to prove you’ve overcome envy.','Letting go of resentment needn’t mean letting go of support.')),
      reflection:'What request would help your situation without making someone else defend theirs?'
    },
    {
      stage:'child', locale:'hi',
      title:'दौड़ के बाद एक फ़ोटो',
      goal:'उन शब्दों को पहचानो जो सबको साथ जोड़ते हैं।',
      misconception:'दोस्त के साथ खड़े होने से पहले उदासी जाना ज़रूरी है।',
      scene:'दौड़ में तुम्हें दूसरा इनाम मिला। तुम्हारी सहेली पहले नंबर पर आई। वह बुला रही है, “आओ, साथ में फ़ोटो खिंचवाएँ!” तुम्हारा मन भी उस कप पर था।',
      explanation:'जपुजी साहिब में गुरु नानक देव जी योगियों से बात करते हैं। सब अपने हैं। जीतना है अपने मन को। मन उदास हो, तब भी अगला कदम तुम चुन सकते हो।',
      exercises:[
        ask('words','कौन से शब्द हम सबको साथ जोड़ते हैं?','all',
          option('all','ਸਗਲ ਜਮਾਤੀ','ਸਗਲ यानी सब। तुम भी और तुम्हारी सहेली भी।'),
          option('mind','ਮਨਿ ਜੀਤੈ','यहाँ अपने मन की बात है। ज़रा ਸਗਲ ढूँढ़ो।')),
        ask('application','किस ख़याल में तुम दोनों की जगह है?','photo',
          option('photo','“मुझे भी कप चाहिए था। फिर भी उसके साथ फ़ोटो खिंचवाने का मन है।”','तुमने अपने मन की बात सुनी। और सहेली की पुकार भी।'),
          option('mask','“अपना मेडल छिपा लूँ तो शायद हँसी आ जाए।”','मेडल क्यों छिपाना? तुमने भी खूब मेहनत की है।'),
          option('later','“पहले मुझे दूसरे नंबर पर आना अच्छा लगने लगे, फिर जाऊँ।”','थोड़ा रुक सकते हो। पर क्या साथ जाने के लिए हार अच्छी लगना ज़रूरी है?'))
      ],
      recall:ask('recall','झूले पर पहली बारी भाई की है। अब तुम क्या चुन सकते हो?','ask',
        option('turn','पहली बारी किसे मिली।','यह तो तय हो गया। अब तुम्हारे हाथ में क्या है?'),
        option('ask','अगली बारी कैसे माँगूँ।','तुम्हें भी झूलना है। यह बात तुम प्यार से कह सकते हो।')),
      reflection:'मन उदास हो तो तुम दोस्त से क्या कहना चाहोगे?'
    },
    {
      stage:'teen', locale:'hi',
      title:'पहली कतार में एक सीट',
      goal:'समझो कि मन को जीतने का दोस्ती से क्या रिश्ता है।',
      misconception:'दोस्ती निभाने के लिए अपनी निराशा छिपानी पड़ती है।',
      scene:'स्कूल के बाद तुम और नूर बारी-बारी से एक ही गीत का रियाज़ करते थे। मंच पर अकेले गाने के लिए नूर चुनी गई। उसने पूछा, “पहली कतार में बैठोगे? सामने कोई अपना दिखेगा तो हिम्मत रहेगी।” धुन अब भी तुम्हारे होंठों पर है।',
      explanation:'जपुजी साहिब की इस पौड़ी में गुरु नानक देव जी योगियों से कहते हैं कि सबको अपना जानो। जीत अपने मन पर पानी है। जब किसी दोस्त में अचानक एक प्रतिद्वंद्वी दिखने लगे, तब ये दोनों बातें साथ याद आती हैं।',
      exercises:[
        ask('words','कौन से शब्द ध्यान अपने भीतर ले जाते हैं?','mind',
          option('all','ਸਗਲ ਜਮਾਤੀ','इनमें नूर भी शामिल है। अब मन की ओर इशारा करने वाले शब्द देखो।'),
          option('mind','ਮਨਿ ਜੀਤੈ','ਮਨਿ अपने मन की ओर ले जाता है। तुलना यहीं शुरू होती है।')),
        ask('application','किस जवाब में पंक्ति की दोनों बातें झलकती हैं?','honest',
          option('pretend','“हाँ, पक्का। वैसे भी मेरा मन तो सबके साथ गाने का था।”','नूर को तसल्ली मिलेगी। पर खुद से यह मानना भी ज़रूरी है कि तुम्हें वह मौका चाहिए था।'),
          option('compare','“आगे बैठकर देखूँ तो सही कि जजों को तुममें क्या ख़ास लगा।”','उससे सीखना अच्छा है। अभी उसे सामने एक दोस्त की ज़रूरत है।'),
          option('honest','“मेरा भी बड़ा मन था गाने का। ज़रा सँभल लूँ। तुम्हें गाते सुनने की ख़ुशी भी है।”','तुमने अपनी कसक भी पहचानी और नूर की बात भी सुनी। थोड़ा वक़्त माँगने से दोस्ती कम नहीं होती।'))
      ],
      recall:ask('recall','टीम की कप्तानी किसी और को मिली। अभ्यास में मन को कैसे सँभालोगे?','notice',
        option('notice','तुलना का ख़याल आए तो उसे पहचानकर कप्तान से पास माँगूँ।','तुमने मन की हलचल देखी और फिर साथी की तरह खेले।'),
        option('extra','हर बार कप्तान से ज़्यादा अंक बनाने की कोशिश करूँ।','मेहनत काम आएगी, पर हर वक़्त तुलना करने से मन किसके स्कोर में अटका रहेगा?')),
      reflection:'दोस्त से थोड़ा वक़्त माँगना हो तो तुम क्या कहोगे?'
    },
    {
      stage:'young', locale:'hi',
      title:'जिस मौके की चाह थी, वह दोस्त को मिला',
      goal:'सबको अपना मानने और अपने मन को जीतने का रिश्ता समझें।',
      misconception:'जब तक अपनी मायूसी दूर न हो, दिल से बधाई देना मुमकिन नहीं।',
      scene:'आपने एक दोस्त को इंटर्नशिप के इंटरव्यू की तैयारी करवाई थी। आपने भी उसी जगह आवेदन किया था। इतवार को उसका फ़ोन आया, “मेरा हो गया! सबसे पहले तुझे बताना था।” आपने दिल से उसके लिए अच्छा चाहा था। काश, वह ईमेल आपको आया होता।',
      explanation:'जपुजी साहिब की इस पौड़ी में गुरु नानक देव जी योगियों से बात करते हैं। इस पंक्ति में दो बातें जुड़ती हैं। सबको अपना समझना और अपने मन को जीतने की कोशिश करना।',
      exercises:[
        ask('words','किन शब्दों से ध्यान अपने मन की ओर जाता है?','mind',
          option('mind','ਮਨਿ ਜੀਤੈ','यहाँ जीत अपने ही मन पर पानी है। इससे ठीक पहले किन लोगों की बात है?'),
          option('all','ਸਗਲ ਜਮਾਤੀ','ये शब्द सबको अपने दायरे में लेने की बात करते हैं। मन का ज़िक्र कहाँ है?')),
        ask('application','दोस्त अभी फ़ोन पर है। किस सोच में इस पंक्ति की दोनों बातें साथ आती हैं?','listen',
          option('strive','“अब और मेहनत करनी है। अगली बार ऐसी ख़बर मेरी तरफ़ से जाएगी।”','यह जोश आगे काम आएगा। इस पल अगर सारा ध्यान अपनी बारी पर है तो दोस्त की ख़ुशी कहाँ रह गई?'),
          option('listen','“अपने लिए बुरा लग रहा है। अच्छा भी लगा कि उसने फ़ोन किया। पूछूँ, कैसे पता चला?”','ਮਨਿ ਜੀਤੈ आपका ध्यान अपने मन पर लाता है। चुभन के बीच भी फ़ोन पर वही दोस्त है। उसकी ख़बर सुनने की इच्छा और अपने लिए अफ़सोस एक साथ हो सकते हैं।'),
          option('wait','“मन हल्का होने पर वापस फ़ोन करूँ। तभी दिल से बधाई दे सकूँगा।”','थोड़ा वक़्त लेना ठीक है। पर क्या दोस्त के लिए सच्ची ख़ुशी तभी होगी जब अपना सारा दुख चला जाए?'))
      ],
      recall:ask('recall','साथ रहने वाले दोस्त को वज़ीफ़ा मिला, आपको नहीं। ਸਗਲ ਜਮਾਤੀ क्या याद दिलाता है?','share',
        option('focus','चाय पर अपनी अगली अर्जी की योजना बना लूँ।','योजना काम आएगी। इसमें दोस्त की ख़बर के लिए कितनी जगह है?'),
        option('share','आज भी साथ चाय पीते हुए उसकी ख़ुशी सुनने की जगह है।','जिसकी ख़बर सुनना मुश्किल है, वह भी अपनों में है।')),
      reflection:'कोई अच्छी ख़बर सुनाए तो मन में पहली बात क्या आती है? उसके बाद क्या सोचना चाहेंगे?'
    },
    {
      stage:'adult', locale:'hi',
      title:'जब दोनों को काम का वही समय चाहिए था',
      goal:'अपनी ज़रूरत के लिए आवाज़ उठाते हुए दूसरे को भी अपना समझें।',
      misconception:'मन जीतने के लिए अपनी ज़रूरत पीछे रख देनी चाहिए।',
      scene:'आप दोनों ने काम से जल्दी निकलने की अर्ज़ी दी थी। सहकर्मी की मंज़ूर हो गई। अब वह अपने पिताजी को फ़िज़ियोथेरेपी के लिए ले जा सकेंगी। तभी स्कूल का संदेश आता है, “गुरुवार को बच्चे को कौन लेने आएगा?”',
      explanation:'जपुजी साहिब की इस पौड़ी में गुरु नानक देव जी योगियों से मन की साधना की बात करते हैं। ਸਗਲ ਜਮਾਤੀ में सब अपने हैं। ਮਨਿ ਜੀਤੈ ध्यान अपने मन पर ले आता है, ख़ासकर जब दो ज़रूरतें एक साथ आ खड़ी हों।',
      exercises:[
        ask('words','किन शब्दों में आपकी सहकर्मी भी अपनों में गिनी जाती हैं?','all',
          option('all','ਸਗਲ ਜਮਾਤੀ','ਸਗਲ में दोनों आते हैं। आपके बच्चे की ज़रूरत भी मायने रखती है।'),
          option('mind','ਮਨਿ ਜੀਤੈ','यहाँ ध्यान आपकी प्रतिक्रिया पर है। सबको जोड़ने वाले शब्द कौन से हैं?')),
        ask('application','किस जवाब में दोनों की ज़रूरतों का ध्यान है?','arrange',
          option('yield','“उनके पिताजी का इंतज़ाम हो गया। अब मैं अपनी बात दोबारा नहीं उठाऊँगा।”','उनके लिए राहत महसूस होना सहज है। अपने बच्चे के लिए रास्ता ढूँढ़ने की गुंजाइश भी है।'),
          option('rank','“पहले समझाना होगा कि स्कूल से बच्चे को लाना ज़्यादा ज़रूरी क्यों है।”','फ़ैसले की वजह पूछना उचित है। क्या उसके लिए देखभाल के दो कामों के बीच होड़ ज़रूरी है?'),
          option('arrange','“अच्छा हुआ आपके पिताजी के साथ जाना हो पाएगा। गुरुवार के लिए मुझे अभी भी कोई रास्ता ढूँढ़ना है। काम के घंटे बाँटने की बात करूँ?”','आपने उनकी राहत देखी। उन्हें अड़चन मानने के बजाय अब आप स्कूल के संदेश का हल भी ढूँढ़ रहे हैं।'))
      ],
      recall:ask('recall','पड़ोसी को घर पर देखभाल की सुविधा मिली। आपकी अर्ज़ी नामंज़ूर हुई। इस पंक्ति से क्या सीख साथ रखेंगे?','both',
        option('both','उनकी राहत में शामिल होकर अपनी अर्ज़ी पर पुनर्विचार भी माँग सकता हूँ।','पड़ोसी अब भी अपने हैं। आपको भी मदद माँगने का हक़ है।'),
        option('silence','दोबारा अर्ज़ी न दूँ तो साबित होगा कि मुझे ईर्ष्या नहीं है।','ईर्ष्या छोड़ने के लिए ज़रूरी मदद क्यों छोड़ें?')),
      reflection:'अपनी ज़रूरत आप कैसे रखेंगे कि सामने वाले को अपनी सफ़ाई न देनी पड़े?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਦੌੜ ਮਗਰੋਂ ਇੱਕ ਫ਼ੋਟੋ',
      goal:'ਉਹ ਸ਼ਬਦ ਲੱਭੋ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਆਪਾਂ ਸਾਰੇ ਆਉਂਦੇ ਹਾਂ।',
      misconception:'ਪਹਿਲਾਂ ਉਦਾਸੀ ਦੂਰ ਹੋਵੇ, ਫੇਰ ਹੀ ਮੈਂ ਸਹੇਲੀ ਕੋਲ ਜਾ ਸਕਦੀ ਹਾਂ।',
      scene:'ਦੌੜ ਵਿੱਚ ਤੈਨੂੰ ਦੂਜਾ ਇਨਾਮ ਮਿਲਿਆ। ਤੇਰੀ ਸਹੇਲੀ ਪਹਿਲੇ ਨੰਬਰ ’ਤੇ ਆਈ। ਉਹ ਆਵਾਜ਼ ਮਾਰਦੀ ਹੈ, “ਆ ਜਾ, ਇਕੱਠੀਆਂ ਫ਼ੋਟੋ ਖਿਚਾਈਏ!” ਤੇਰਾ ਵੀ ਜੀ ਕਰਦਾ ਸੀ ਕਿ ਕੱਪ ਤੈਨੂੰ ਮਿਲੇ।',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਜੋਗੀਆਂ ਨਾਲ ਗੱਲ ਕਰਦੇ ਹਨ। ਸਾਰੇ ਆਪਣੇ ਹਨ। ਜਿੱਤਣਾ ਆਪਣੇ ਮਨ ਨੂੰ ਹੈ। ਮਨ ਉਦਾਸ ਹੋਵੇ ਤਾਂ ਵੀ ਤੂੰ ਸੋਚ ਸਕਦੀ ਹੈਂ ਕਿ ਹੁਣ ਕੀ ਕਰਨਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਆਪਾਂ ਸਾਰੇ ਆਉਂਦੇ ਹਾਂ?','all',
          option('mind','ਮਨਿ ਜੀਤੈ','ਇੱਥੇ ਗੱਲ ਆਪਣੇ ਮਨ ਦੀ ਹੈ। ਸਗਲ ਕਿੱਥੇ ਲਿਖਿਆ ਹੈ?'),
          option('all','ਸਗਲ ਜਮਾਤੀ','ਸਗਲ ਮਤਲਬ ਸਾਰੇ। ਤੂੰ ਵੀ ਤੇ ਤੇਰੀ ਸਹੇਲੀ ਵੀ।')),
        ask('application','ਕਿਹੜੀ ਸੋਚ ਵਿੱਚ ਦੋਹਾਂ ਲਈ ਥਾਂ ਹੈ?','photo',
          option('mask','“ਆਪਣਾ ਤਗਮਾ ਲੁਕਾ ਲਵਾਂ। ਸ਼ਾਇਦ ਫੇਰ ਹਾਸਾ ਆ ਜਾਵੇ।”','ਤਗਮਾ ਕਿਉਂ ਲੁਕਾਉਣਾ? ਤੂੰ ਵੀ ਬੜੀ ਮਿਹਨਤ ਕੀਤੀ ਹੈ।'),
          option('photo','“ਕੱਪ ਤਾਂ ਮੈਨੂੰ ਵੀ ਚਾਹੀਦਾ ਸੀ। ਉਹਦੇ ਨਾਲ ਫ਼ੋਟੋ ਵੀ ਖਿਚਾਉਣੀ ਹੈ।”','ਤੂੰ ਆਪਣੇ ਮਨ ਦੀ ਗੱਲ ਵੀ ਸੁਣੀ ਤੇ ਸਹੇਲੀ ਦੀ ਆਵਾਜ਼ ਵੀ।'),
          option('later','“ਜਦੋਂ ਦੂਜੇ ਨੰਬਰ ’ਤੇ ਆਉਣਾ ਚੰਗਾ ਲੱਗਣ ਲੱਗਿਆ, ਉਦੋਂ ਜਾਵਾਂਗੀ।”','ਥੋੜ੍ਹਾ ਰੁਕਣਾ ਠੀਕ ਹੈ। ਪਰ ਕੀ ਫ਼ੋਟੋ ਲਈ ਹਾਰ ਚੰਗੀ ਲੱਗਣੀ ਜ਼ਰੂਰੀ ਹੈ?'))
      ],
      recall:ask('recall','ਝੂਲੇ ’ਤੇ ਪਹਿਲੀ ਵਾਰੀ ਵੀਰ ਨੂੰ ਮਿਲੀ। ਹੁਣ ਤੇਰੇ ਹੱਥ ਕੀ ਹੈ?','ask',
        option('ask','ਆਪਣੀ ਵਾਰੀ ਕਿਵੇਂ ਮੰਗਣੀ ਹੈ।','ਤੇਰਾ ਵੀ ਝੂਟੇ ਲੈਣ ਨੂੰ ਜੀ ਕਰਦਾ ਹੈ। ਤੂੰ ਇਹ ਗੱਲ ਪਿਆਰ ਨਾਲ ਕਹਿ ਸਕਦੀ ਹੈਂ।'),
        option('turn','ਪਹਿਲੀ ਵਾਰੀ ਕਿਹਨੂੰ ਮਿਲੀ।','ਇਹ ਤਾਂ ਹੋ ਗਿਆ। ਹੁਣ ਤੂੰ ਕੀ ਕਰ ਸਕਦੀ ਹੈਂ?')),
      reflection:'ਜਦੋਂ ਮਨ ਉਦਾਸ ਹੋਵੇ ਤਾਂ ਤੂੰ ਸਹੇਲੀ ਨੂੰ ਕੀ ਕਹਿਣਾ ਚਾਹੇਂਗੀ?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਮੂਹਰਲੀ ਕਤਾਰ ਵਿੱਚ ਇੱਕ ਸੀਟ',
      goal:'ਆਪਣੇ ਮਨ ਨੂੰ ਜਿੱਤਣ ਤੇ ਸਭ ਨੂੰ ਆਪਣਾ ਜਾਣਨ ਦਾ ਮੇਲ ਵੇਖੋ।',
      misconception:'ਦੋਸਤੀ ਨਿਭਾਉਣ ਲਈ ਆਪਣਾ ਚਾਅ ਟੁੱਟਣ ਦੀ ਗੱਲ ਲੁਕਾਉਣੀ ਪੈਂਦੀ ਹੈ।',
      scene:'ਸਕੂਲੋਂ ਆ ਕੇ ਤੂੰ ਤੇ ਨੂਰ ਵਾਰੋ-ਵਾਰੀ ਇੱਕੋ ਗੀਤ ਦਾ ਰਿਆਜ਼ ਕਰਦੇ ਸੀ। ਸਟੇਜ ’ਤੇ ਇਕੱਲਿਆਂ ਗਾਉਣ ਲਈ ਨੂਰ ਚੁਣੀ ਗਈ। “ਮੂਹਰੇ ਬਹੇਂਗੀ? ਤੈਨੂੰ ਵੇਖ ਕੇ ਹੌਸਲਾ ਰਹੂ।” ਤੂੰ ਅਜੇ ਵੀ ਮਨ ਵਿੱਚ ਗੀਤ ਦੀਆਂ ਪਹਿਲੀਆਂ ਸਤਰਾਂ ਗਾ ਰਹੀ ਹੈਂ।',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਇਸ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਜੋਗੀਆਂ ਨੂੰ ਸਭ ਨੂੰ ਆਪਣਾ ਜਾਣਨ ਦੀ ਗੱਲ ਸਮਝਾਉਂਦੇ ਹਨ। ਜਿੱਤ ਆਪਣੇ ਮਨ ਉੱਤੇ ਪਾਉਣੀ ਹੈ। ਜਦੋਂ ਸਹੇਲੀ ਵਿੱਚ ਸ਼ਰੀਕ ਦਿੱਸਣ ਲੱਗ ਪਵੇ, ਦੋਵੇਂ ਗੱਲਾਂ ਇਕੱਠੀਆਂ ਚੇਤੇ ਆਉਂਦੀਆਂ ਹਨ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਤੇਰਾ ਧਿਆਨ ਅੰਦਰ ਵੱਲ ਲੈ ਜਾਂਦੇ ਹਨ?','mind',
          option('mind','ਮਨਿ ਜੀਤੈ','ਮਨਿ ਤੇਰਾ ਧਿਆਨ ਆਪਣੇ ਮਨ ਵੱਲ ਲਿਆਉਂਦਾ ਹੈ। ਇੱਥੇ ਹੀ ਤੂੰ ਆਪਣੇ ਆਪ ਨੂੰ ਨੂਰ ਨਾਲ ਤੋਲ ਰਹੀ ਹੈਂ।'),
          option('all','ਸਗਲ ਜਮਾਤੀ','ਇਨ੍ਹਾਂ ਸ਼ਬਦਾਂ ਵਿੱਚ ਨੂਰ ਵੀ ਆਪਣੀ ਹੈ। ਮਨ ਦੀ ਗੱਲ ਕਿੱਥੇ ਆਉਂਦੀ ਹੈ?')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਦੋਵੇਂ ਗੱਲਾਂ ਦਿਸਦੀਆਂ ਹਨ?','honest',
          option('pretend','“ਪੱਕੀ ਗੱਲ। ਉਂਜ ਵੀ ਮੇਰਾ ਤਾਂ ਸਾਰਿਆਂ ਨਾਲ ਰਲ ਕੇ ਗਾਉਣ ਨੂੰ ਜੀ ਸੀ।”','ਨੂਰ ਨੂੰ ਹੌਸਲਾ ਤਾਂ ਮਿਲੇਗਾ। ਆਪਣੇ ਮਨ ਦੀ ਰੀਝ ਨੂੰ ਵੀ ਪਛਾਣ ਕੇ ਵੇਖ।'),
          option('honest','“ਮੇਰਾ ਵੀ ਬੜਾ ਚਾਅ ਸੀ। ਰਤਾ ਕੁ ਸੰਭਲ ਲਵਾਂ। ਤੈਨੂੰ ਗਾਉਂਦੀ ਨੂੰ ਸੁਣਨਾ ਵੀ ਹੈ।”','ਤੂੰ ਆਪਣੀ ਕਸਕ ਵੀ ਮੰਨੀ ਤੇ ਨੂਰ ਦੀ ਗੱਲ ਵੀ ਸੁਣੀ। ਥੋੜ੍ਹਾ ਸਮਾਂ ਮੰਗਣ ਨਾਲ ਦੋਸਤੀ ਘਟ ਨਹੀਂ ਜਾਂਦੀ।'),
          option('compare','“ਮੂਹਰੇ ਬਹਿ ਕੇ ਵੇਖਾਂ ਤਾਂ ਸਹੀ, ਜੱਜਾਂ ਨੂੰ ਤੇਰੇ ਵਿੱਚ ਕੀ ਖ਼ਾਸ ਲੱਗਿਆ।”','ਉਸ ਤੋਂ ਸਿੱਖਣਾ ਚੰਗੀ ਗੱਲ ਹੈ। ਇਸ ਵੇਲੇ ਉਹਨੂੰ ਸਾਹਮਣੇ ਇੱਕ ਸਹੇਲੀ ਦੀ ਲੋੜ ਹੈ।'))
      ],
      recall:ask('recall','ਟੀਮ ਦੀ ਕਪਤਾਨ ਕੋਈ ਹੋਰ ਬਣ ਗਈ। ਅਭਿਆਸ ਵੇਲੇ ਮਨਿ ਜੀਤੈ ਕਿਵੇਂ ਚੇਤੇ ਰੱਖੇਂਗੀ?','notice',
        option('extra','ਹਰ ਵਾਰੀ ਉਹਦੇ ਨਾਲੋਂ ਵੱਧ ਅੰਕ ਲੈਣ ਦਾ ਟੀਚਾ ਰੱਖਾਂਗੀ।','ਮਿਹਨਤ ਕੰਮ ਆਵੇਗੀ। ਪਰ ਧਿਆਨ ਸਾਰਾ ਵੇਲਾ ਕਿਹਦੇ ਅੰਕਾਂ ’ਤੇ ਰਹੇਗਾ?'),
        option('notice','ਜਦੋਂ ਆਪਣੇ ਆਪ ਨੂੰ ਉਹਦੇ ਨਾਲ ਤੋਲਣ ਲੱਗਾਂ, ਧਿਆਨ ਕਰਾਂ ਤੇ ਉਹਤੋਂ ਪਾਸ ਮੰਗਾਂ।','ਮਨ ਦੀ ਖਿੱਚ ਪਛਾਣ ਕੇ ਤੂੰ ਫੇਰ ਸਾਥਣ ਬਣ ਕੇ ਖੇਡਣ ਲੱਗ ਪਈ।')),
      reflection:'ਸਹੇਲੀ ਤੋਂ ਥੋੜ੍ਹਾ ਸਮਾਂ ਮੰਗਣਾ ਹੋਵੇ ਤਾਂ ਤੂੰ ਕੀ ਆਖੇਂਗੀ?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਜਿਹੜਾ ਮੌਕਾ ਤੁਸੀਂ ਚਾਹੁੰਦੇ ਸੀ, ਉਹ ਦੋਸਤ ਨੂੰ ਮਿਲ ਗਿਆ',
      goal:'ਸਭ ਨੂੰ ਆਪਣਾ ਜਾਣਨ ਤੇ ਮਨ ਨੂੰ ਜਿੱਤਣ ਦਾ ਰਿਸ਼ਤਾ ਸਮਝੋ।',
      misconception:'ਜਿੰਨਾ ਚਿਰ ਮਨ ਵਿੱਚ ਕਸਕ ਹੈ, ਦਿਲੋਂ ਵਧਾਈ ਨਹੀਂ ਦਿੱਤੀ ਜਾ ਸਕਦੀ।',
      scene:'ਤੁਸੀਂ ਦੋਸਤ ਨੂੰ ਇੰਟਰਨਸ਼ਿਪ ਦੀ ਇੰਟਰਵਿਊ ਦੀ ਤਿਆਰੀ ਕਰਵਾਈ ਸੀ। ਅਰਜ਼ੀ ਤੁਸੀਂ ਵੀ ਉੱਥੇ ਹੀ ਦਿੱਤੀ ਸੀ। ਐਤਵਾਰ ਨੂੰ ਉਹਦਾ ਫ਼ੋਨ ਆਇਆ, “ਮੇਰੀ ਚੋਣ ਹੋ ਗਈ! ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਤੈਨੂੰ ਦੱਸਣਾ ਸੀ।” ਤੁਸੀਂ ਦਿਲੋਂ ਉਹਦਾ ਭਲਾ ਚਾਹਿਆ ਸੀ। ਜੀ ਤਾਂ ਤੁਹਾਡਾ ਵੀ ਸੀ ਕਿ ਇਹ ਸੁਨੇਹਾ ਤੁਹਾਨੂੰ ਆਉਂਦਾ।',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਇਸ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਜੋਗੀਆਂ ਨਾਲ ਗੱਲ ਕਰਦੇ ਹਨ। ਇਸ ਪੰਕਤੀ ਵਿੱਚ ਦੋ ਗੱਲਾਂ ਜੁੜਦੀਆਂ ਹਨ। ਸਾਰਿਆਂ ਨੂੰ ਆਪਣਾ ਜਾਣਨਾ ਤੇ ਆਪਣੇ ਮਨ ਉੱਤੇ ਜਿੱਤ ਪਾਉਣੀ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਧਿਆਨ ਆਪਣੇ ਅੰਦਰ ਵੱਲ ਲੈ ਜਾਂਦੇ ਹਨ?','mind',
          option('all','ਸਗਲ ਜਮਾਤੀ','ਇਹ ਸ਼ਬਦ ਸਾਰਿਆਂ ਨੂੰ ਆਪਣਾ ਮੰਨਣ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਮਨ ਦਾ ਜ਼ਿਕਰ ਕਿੱਥੇ ਆਉਂਦਾ ਹੈ?'),
          option('mind','ਮਨਿ ਜੀਤੈ','ਇੱਥੇ ਜਿੱਤ ਆਪਣੇ ਮਨ ਉੱਤੇ ਪਾਉਣੀ ਹੈ। ਇਸ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕਿਨ੍ਹਾਂ ਦੀ ਗੱਲ ਹੋਈ ਹੈ?')),
        ask('application','ਦੋਸਤ ਅਜੇ ਫ਼ੋਨ ’ਤੇ ਹੈ। ਕਿਹੜੀ ਸੋਚ ਵਿੱਚ ਪੰਕਤੀ ਦੀਆਂ ਦੋਵੇਂ ਗੱਲਾਂ ਆਉਂਦੀਆਂ ਹਨ?','listen',
          option('listen','“ਆਪਣੇ ਲਈ ਮਾੜਾ ਲੱਗ ਰਿਹਾ ਹੈ। ਚੰਗਾ ਵੀ ਲੱਗਿਆ ਕਿ ਉਹਨੇ ਫ਼ੋਨ ਕੀਤਾ। ਪੁੱਛਾਂ, ਤੈਨੂੰ ਕਿਵੇਂ ਪਤਾ ਲੱਗਿਆ?”','ਮਨਿ ਜੀਤੈ ਧਿਆਨ ਆਪਣੇ ਮਨ ਵੱਲ ਮੋੜਦਾ ਹੈ। ਤੁਸੀਂ ਚੋਭ ਮਹਿਸੂਸ ਕੀਤੀ ਤੇ ਫ਼ੋਨ ’ਤੇ ਬੋਲਣ ਵਾਲਾ ਅਜੇ ਵੀ ਤੁਹਾਡਾ ਦੋਸਤ ਹੈ। ਆਪਣਾ ਝੋਰਾ ਹੁੰਦਿਆਂ ਵੀ ਤੁਸੀਂ ਉਹਦੀ ਗੱਲ ਚਾਅ ਨਾਲ ਸੁਣ ਸਕਦੇ ਹੋ।'),
          option('wait','“ਜਦੋਂ ਮਨ ਹੌਲਾ ਹੋ ਗਿਆ, ਫੇਰ ਫ਼ੋਨ ਕਰਾਂਗਾ। ਤਾਂ ਹੀ ਦਿਲੋਂ ਵਧਾਈ ਦੇ ਸਕਾਂਗਾ।”','ਥੋੜ੍ਹਾ ਸਮਾਂ ਲੈਣਾ ਠੀਕ ਹੈ। ਪਰ ਕੀ ਉਹਦੀ ਖ਼ੁਸ਼ੀ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਆਪਣਾ ਸਾਰਾ ਝੋਰਾ ਮੁੱਕਣਾ ਜ਼ਰੂਰੀ ਹੈ?'),
          option('strive','“ਹੁਣ ਹੋਰ ਮਿਹਨਤ ਕਰਨੀ ਹੈ। ਅਗਲੀ ਵਾਰੀ ਇਹ ਖ਼ਬਰ ਮੈਂ ਦੇਣੀ ਹੈ।”','ਇਹ ਹੌਸਲਾ ਅੱਗੇ ਕੰਮ ਆਵੇਗਾ। ਜੇ ਹੁਣੇ ਧਿਆਨ ਆਪਣੀ ਵਾਰੀ ’ਤੇ ਟਿਕ ਗਿਆ ਤਾਂ ਉਹਦੀ ਗੱਲ ਕਦੋਂ ਸੁਣੋਗੇ?'))
      ],
      recall:ask('recall','ਨਾਲ ਰਹਿੰਦੇ ਦੋਸਤ ਨੂੰ ਵਜ਼ੀਫ਼ਾ ਮਿਲ ਗਿਆ, ਤੁਹਾਨੂੰ ਨਹੀਂ। ਸਗਲ ਜਮਾਤੀ ਕੀ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹੈ?','share',
        option('share','ਅੱਜ ਵੀ ਚਾਹ ਦੇ ਕੱਪ ਨਾਲ ਉਹਦੀ ਖ਼ੁਸ਼ੀ ਸਾਂਝੀ ਕਰ ਸਕਦੇ ਹਾਂ।','ਜਿਹਦੀ ਖ਼ਬਰ ਸੁਣਨੀ ਔਖੀ ਲੱਗਦੀ ਹੈ, ਉਹ ਵੀ ਆਪਣਿਆਂ ਵਿੱਚ ਹੈ।'),
        option('focus','ਚਾਹ ਪੀਂਦਿਆਂ ਅਗਲੀ ਅਰਜ਼ੀ ਦੀ ਤਿਆਰੀ ਕਰ ਲਈਏ।','ਤਿਆਰੀ ਕੰਮ ਆਵੇਗੀ। ਇਸ ਗੱਲ ਵਿੱਚ ਦੋਸਤ ਦੀ ਖ਼ਬਰ ਲਈ ਕਿੰਨੀ ਥਾਂ ਹੈ?')),
      reflection:'ਕੋਈ ਖ਼ੁਸ਼ਖ਼ਬਰੀ ਸੁਣਾਵੇ ਤਾਂ ਪਹਿਲਾ ਖ਼ਿਆਲ ਕੀ ਆਉਂਦਾ ਹੈ? ਅਗਲਾ ਖ਼ਿਆਲ ਕੀ ਹੋਵੇ, ਇਹ ਤੁਸੀਂ ਕੀ ਚਾਹੁੰਦੇ ਹੋ?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਜਦੋਂ ਦੋਹਾਂ ਨੂੰ ਇੱਕੋ ਸ਼ਿਫ਼ਟ ਚਾਹੀਦੀ ਸੀ',
      goal:'ਆਪਣੀ ਲੋੜ ਦੀ ਗੱਲ ਕਰਦਿਆਂ ਦੂਜੇ ਨੂੰ ਵੀ ਆਪਣਾ ਜਾਣੋ।',
      misconception:'ਮਨ ਜਿੱਤਣ ਲਈ ਆਪਣੀ ਲੋੜ ਛੱਡਣੀ ਪਵੇਗੀ।',
      scene:'ਤੁਸੀਂ ਤੇ ਤੁਹਾਡੀ ਸਹਿਕਰਮੀ ਨੇ ਕੰਮ ਤੋਂ ਛੇਤੀ ਜਾਣ ਵਾਲੀ ਸ਼ਿਫ਼ਟ ਮੰਗੀ ਸੀ। ਉਹਨੂੰ ਮਿਲ ਗਈ। ਹੁਣ ਉਹ ਆਪਣੇ ਪਿਤਾ ਜੀ ਨੂੰ ਫ਼ਿਜ਼ੀਓਥੈਰੇਪੀ ਲਈ ਲਿਜਾ ਸਕੇਗੀ। ਏਨੇ ਨੂੰ ਸਕੂਲੋਂ ਸੁਨੇਹਾ ਆਉਂਦਾ ਹੈ, “ਵੀਰਵਾਰ ਨੂੰ ਬੱਚੇ ਨੂੰ ਕੌਣ ਲੈਣ ਆਵੇਗਾ?”',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਦੀ ਇਸ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਜੋਗੀਆਂ ਨੂੰ ਮਨ ਸਾਧਣ ਦੀ ਗੱਲ ਸਮਝਾਉਂਦੇ ਹਨ। ਸਗਲ ਜਮਾਤੀ ਵਿੱਚ ਸਾਰੇ ਆਪਣੇ ਹਨ। ਜਦੋਂ ਦੋ ਲੋੜਾਂ ਆਹਮੋ-ਸਾਹਮਣੇ ਆ ਜਾਣ, ਮਨਿ ਜੀਤੈ ਧਿਆਨ ਆਪਣੇ ਮਨ ਵੱਲ ਮੋੜਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਤੁਹਾਡੀ ਸਹਿਕਰਮੀ ਵੀ ਆਪਣਿਆਂ ਵਿੱਚ ਗਿਣੀ ਜਾਂਦੀ ਹੈ?','all',
          option('all','ਸਗਲ ਜਮਾਤੀ','ਸਗਲ ਵਿੱਚ ਤੁਸੀਂ ਦੋਵੇਂ ਆਉਂਦੇ ਹੋ। ਤੁਹਾਡੇ ਬੱਚੇ ਦੀ ਲੋੜ ਵੀ ਅਹਿਮ ਹੈ।'),
          option('mind','ਮਨਿ ਜੀਤੈ','ਇੱਥੇ ਗੱਲ ਆਪਣੇ ਮਨ ਨੂੰ ਸਾਂਭਣ ਦੀ ਹੈ। ਸਾਰਿਆਂ ਨੂੰ ਜੋੜਨ ਵਾਲੇ ਸ਼ਬਦ ਲੱਭੋ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਦੋਹਾਂ ਦੀ ਲੋੜ ਦਾ ਖ਼ਿਆਲ ਹੈ?','arrange',
          option('rank','“ਪਹਿਲਾਂ ਸਮਝਾਉਣਾ ਪੈਣਾ ਹੈ ਕਿ ਸਕੂਲੋਂ ਬੱਚਾ ਲਿਆਉਣਾ ਵੱਧ ਜ਼ਰੂਰੀ ਕਿਉਂ ਸੀ।”','ਫ਼ੈਸਲੇ ਦਾ ਕਾਰਨ ਪੁੱਛਣਾ ਠੀਕ ਹੈ। ਕੀ ਇਸ ਲਈ ਦੋਹਾਂ ਦੇ ਫ਼ਰਜ਼ਾਂ ਨੂੰ ਤੱਕੜੀ ਵਿੱਚ ਤੋਲਣਾ ਜ਼ਰੂਰੀ ਹੈ?'),
          option('arrange','“ਚੰਗਾ ਹੋਇਆ ਤੁਸੀਂ ਪਿਤਾ ਜੀ ਨਾਲ ਜਾ ਸਕੋਗੇ। ਮੈਨੂੰ ਅਜੇ ਵੀਰਵਾਰ ਦਾ ਹੱਲ ਲੱਭਣਾ ਹੈ। ਮੈਂ ਘੰਟੇ ਵੰਡਣ ਦੀ ਗੱਲ ਕਰ ਕੇ ਵੇਖਾਂ।”','ਤੁਸੀਂ ਉਹਦਾ ਸੁਖ ਵੀ ਵੇਖਿਆ। ਹੁਣ ਉਹਨੂੰ ਰਾਹ ਦਾ ਅੜਿੱਕਾ ਮੰਨੇ ਬਿਨਾਂ ਸਕੂਲ ਦੇ ਸੁਨੇਹੇ ਦਾ ਹੱਲ ਲੱਭ ਰਹੇ ਹੋ।'),
          option('yield','“ਉਹਦੇ ਪਿਤਾ ਜੀ ਦਾ ਇੰਤਜ਼ਾਮ ਹੋ ਗਿਆ। ਹੁਣ ਮੈਂ ਆਪਣੀ ਗੱਲ ਫੇਰ ਨਹੀਂ ਛੇੜਦਾ।”','ਤੁਹਾਨੂੰ ਉਹਦੇ ਪਿਤਾ ਜੀ ਦਾ ਖ਼ਿਆਲ ਹੈ। ਨਾਲ ਹੀ ਆਪਣੇ ਬੱਚੇ ਲਈ ਵੀ ਰਾਹ ਲੱਭ ਸਕਦੇ ਹੋ।'))
      ],
      recall:ask('recall','ਗੁਆਂਢੀਆਂ ਨੂੰ ਘਰ ਵਿੱਚ ਦੇਖਭਾਲ ਲਈ ਮਦਦ ਮਿਲ ਗਈ। ਤੁਹਾਡੀ ਅਰਜ਼ੀ ਰੱਦ ਹੋ ਗਈ। ਕਿਹੜੀ ਗੱਲ ਪੱਲੇ ਬੰਨ੍ਹੋਗੇ?','both',
        option('silence','ਦੁਬਾਰਾ ਅਰਜ਼ੀ ਨਾ ਦੇਵਾਂ ਤਾਂ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਮੇਰੇ ਮਨ ਵਿੱਚ ਸਾੜਾ ਨਹੀਂ।','ਸਾੜਾ ਛੱਡਣ ਲਈ ਲੋੜੀਂਦੀ ਮਦਦ ਕਿਉਂ ਛੱਡਣੀ?'),
        option('both','ਉਨ੍ਹਾਂ ਦੀ ਖ਼ੁਸ਼ੀ ਸਾਂਝੀ ਕਰ ਕੇ ਆਪਣੀ ਅਰਜ਼ੀ ਮੁੜ ਵਿਚਾਰਨ ਲਈ ਵੀ ਕਹਿ ਸਕਦਾ ਹਾਂ।','ਗੁਆਂਢੀ ਅਜੇ ਵੀ ਆਪਣੇ ਹਨ। ਮਦਦ ਮੰਗਣ ਦਾ ਹੱਕ ਤੁਹਾਡਾ ਵੀ ਹੈ।')),
      reflection:'ਆਪਣੀ ਲੋੜ ਦੀ ਗੱਲ ਕਿਵੇਂ ਰੱਖੋਗੇ ਕਿ ਦੂਜੇ ਨੂੰ ਸਫ਼ਾਈ ਨਾ ਦੇਣੀ ਪਵੇ?'
    }
  ]
};
