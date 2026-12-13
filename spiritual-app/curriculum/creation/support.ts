import type { Objective } from '../../shared/v1';
import { study } from './study';

export const support:Objective = {
  id:'japji.16.support', order:16.25, passageId:'japji.16',
  lineIds:['jp.115','jp.116','jp.117','jp.118','jp.119','jp.120'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.16.honour'],
  quote:`ਧੌਲੁ ਧਰਮੁ ਦਇਆ ਕਾ ਪੂਤੁ ॥
ਸੰਤੋਖੁ ਥਾਪਿ ਰਖਿਆ ਜਿਨਿ ਸੂਤਿ ॥
ਜੇ ਕੋ ਬੁਝੈ ਹੋਵੈ ਸਚਿਆਰੁ ॥
ਧਵਲੈ ਉਪਰਿ ਕੇਤਾ ਭਾਰੁ ॥
ਧਰਤੀ ਹੋਰੁ ਪਰੈ ਹੋਰੁ ਹੋਰੁ ॥
ਤਿਸ ਤੇ ਭਾਰੁ ਤਲੈ ਕਵਣੁ ਜੋਰੁ ॥`,
  variants:[
    ...study({
      stage:'child',
      title:['A bull and a thread','बैल और डोरी','ਬਲਦ ਤੇ ਡੋਰੀ'],
      goal:['Find kindness in the picture of the bull.','बैल की तस्वीर में दया ढूँढ़ो।','ਬਲਦ ਦੀ ਤਸਵੀਰ ਵਿਚ ਦਇਆ ਲੱਭੋ।'],
      misconception:['Only strong muscles matter in this picture.','इस तस्वीर में बस ताक़त की बात है।','ਇਸ ਤਸਵੀਰ ਵਿਚ ਸਿਰਫ਼ ਜ਼ੋਰ ਦੀ ਗੱਲ ਹੈ।'],
      scene:['You draw a huge bull carrying the earth. Your sister draws a tiny heart beside it. “What goes here?”','तुमने धरती उठाए एक बड़ा बैल बनाया। बहन ने साथ में नन्हा सा दिल बनाया। “यहाँ क्या लिखूँ?”','ਤੂੰ ਧਰਤੀ ਚੁੱਕੀ ਇਕ ਵੱਡਾ ਬਲਦ ਬਣਾਇਆ। ਭੈਣ ਨੇ ਨਾਲ ਨਿੱਕਾ ਜਿਹਾ ਦਿਲ ਬਣਾਇਆ। “ਇੱਥੇ ਕੀ ਲਿਖਾਂ?”'],
      explanation:['Guru Nanak Dev Ji uses the bull as a picture of dharam, what holds things right. Dharam is called the child of compassion. Contentment helps hold things together like a thread.','गुरु नानक देव जी बैल की मिसाल से धर्म की बात समझाते हैं। धर्म सबको सँभालता है। उसे दया का बेटा कहा है। संतोष डोरी की तरह सबको बाँधता है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਬਲਦ ਦੀ ਮਿਸਾਲ ਨਾਲ ਧਰਮ ਦੀ ਗੱਲ ਸਮਝਾਉਂਦੇ ਹਨ। ਧਰਮ ਸਭ ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ। ਇਸ ਨੂੰ ਦਇਆ ਦਾ ਪੁੱਤਰ ਕਿਹਾ ਹੈ। ਸੰਤੋਖ ਡੋਰੀ ਵਾਂਗ ਸਭ ਨੂੰ ਜੋੜਦਾ ਹੈ।'],
      words:[['Which word for compassion fits the heart?','दिल में दया के लिए क्या लिखोगे?','ਦਿਲ ਵਿਚ ਤਰਸ ਲਈ ਕੀ ਲਿਖੇਂਗਾ?'],'care',
        ['care','ਦਇਆ',['This is caring when someone hurts.','किसी की तकलीफ़ देखकर दिल पसीजना।','ਕਿਸੇ ਦਾ ਦੁੱਖ ਵੇਖ ਕੇ ਦਿਲ ਪਿਘਲਣਾ।']],
        ['weight','ਭਾਰੁ',['That is the load on the bull.','यह बैल पर रखा बोझ है।','ਇਹ ਬਲਦ ਉੱਤੇ ਭਾਰ ਹੈ।']]],
      reading:[['Who is called the child?','बेटा किसे कहा है?','ਪੁੱਤਰ ਕਿਸ ਨੂੰ ਕਿਹਾ ਹੈ?'],'dharam',
        ['care',['Compassion','दया को','ਦਇਆ ਨੂੰ'],['Read ਦਇਆ ਕਾ. Whose child?','ਦਇਆ ਕਾ पढ़ो। किसका बेटा?','ਦਇਆ ਕਾ ਪੜ੍ਹ। ਕਿਸ ਦਾ ਪੁੱਤਰ?']],
        ['dharam',['Dharam','धर्म को','ਧਰਮ ਨੂੰ'],['Dharam grows from compassion.','दया से धर्म पनपता है।','ਦਇਆ ਤੋਂ ਧਰਮ ਉੱਗਦਾ ਹੈ।']]],
      recall:[['A friend drops her crayons. Where does compassion begin?','सहेली के रंग गिर गए। दया कहाँ से शुरू होगी?','ਸਹੇਲੀ ਦੇ ਰੰਗ ਡਿੱਗ ਪਏ। ਦਇਆ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਹੋਵੇਗੀ?'],'notice',
        ['notice',['Seeing she needs help','उसे मदद चाहिए, यह देखकर','ਵੇਖ ਕੇ ਕਿ ਉਹਨੂੰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ'],['You saw her trouble.','तुमने उसकी परेशानी देखी।','ਤੂੰ ਉਹਦੀ ਔਖ ਵੇਖੀ।']],
        ['count',['Counting the crayons','रंग गिनकर','ਰੰਗ ਗਿਣ ਕੇ'],['Counting helps find them. What made you want to help?','गिनने से रंग मिलेंगे। मदद का मन क्यों हुआ?','ਗਿਣ ਕੇ ਰੰਗ ਲੱਭਣਗੇ। ਮਦਦ ਦਾ ਮਨ ਕਿਉਂ ਕੀਤਾ?']]],
      reflection:['What would you draw beside the thread?','डोरी के पास क्या बनाओगे?','ਡੋਰੀ ਕੋਲ ਕੀ ਬਣਾਵੇਂਗਾ?']
    }),
    ...study({
      stage:'teen',
      title:['Whose turn to eat?','खाने की बारी किसकी?','ਖਾਣ ਦੀ ਵਾਰੀ ਕਿਹਦੀ?'],
      goal:['Connect compassion with contentment.','दया और संतोष का रिश्ता देखो।','ਦਇਆ ਤੇ ਸੰਤੋਖ ਦਾ ਰਿਸ਼ਤਾ ਵੇਖੋ।'],
      misconception:['Contentment means accepting an unfair share.','संतोष का मतलब है कम मिले तो चुप रहो।','ਸੰਤੋਖ ਦਾ ਮਤਲਬ ਹੈ ਘੱਟ ਮਿਲੇ ਤਾਂ ਚੁੱਪ ਰਹੋ।'],
      scene:['At camp you want seconds. Someone coming off kitchen duty has had nothing. There may be more food in the next pot.','कैंप में तुम्हारा फिर लेने का मन है। रसोई से लौटी साथी को अभी कुछ नहीं मिला। शायद दूसरे बर्तन में और खाना हो।','ਕੈਂਪ ਵਿਚ ਤੇਰਾ ਹੋਰ ਲੈਣ ਨੂੰ ਜੀ ਕਰਦਾ ਹੈ। ਰਸੋਈ ਤੋਂ ਮੁੜੀ ਸਾਥਣ ਨੂੰ ਅਜੇ ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ। ਸ਼ਾਇਦ ਦੂਜੇ ਭਾਂਡੇ ਵਿਚ ਹੋਰ ਹੋਵੇ।'],
      explanation:['Guru Nanak Dev Ji pictures dharam as born of compassion. The next line brings in contentment and a thread holding things in order. Try reading the two qualities together.','गुरु नानक देव जी धर्म को दया की संतान कहते हैं। आगे संतोष और सबको एक सूत्र में रखने की बात है। दोनों गुणों को साथ रखकर देखो।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਧਰਮ ਨੂੰ ਦਇਆ ਦਾ ਪੁੱਤਰ ਆਖਦੇ ਹਨ। ਅੱਗੇ ਸੰਤੋਖ ਤੇ ਸਭ ਨੂੰ ਇਕ ਸੂਤ ਵਿਚ ਰੱਖਣ ਦੀ ਗੱਲ ਹੈ। ਦੋਵੇਂ ਗੁਣ ਜੋੜ ਕੇ ਵੇਖੋ।'],
      words:[['Which word names contentment?','संतोष का शब्द पहचानो।','ਰੱਜੇ ਮਨ ਦਾ ਭਾਵ ਕਿਹੜੇ ਸ਼ਬਦ ਵਿਚ ਹੈ?'],'enough',
        ['thread','ਸੂਤਿ',['Think of a thread holding things together.','यहाँ डोरी की तस्वीर है।','ਇੱਥੇ ਡੋਰੀ ਦਾ ਖ਼ਿਆਲ ਆਉਂਦਾ ਹੈ।']],
        ['enough','ਸੰਤੋਖੁ',['The sense of having enough.','जितना है उसमें तसल्ली।','ਜਿੰਨਾ ਹੈ ਉਸ ਵਿਚ ਤਸੱਲੀ।']]],
      application:[['Which thought brings both qualities to your own choice?','अपनी बारी पर दोनों गुण कैसे याद रखोगे?','ਆਪਣੀ ਵਾਰੀ ਦੋਵੇਂ ਗੁਣ ਕਿਵੇਂ ਚੇਤੇ ਰੱਖੋਗੇ?'],'wait',
        ['wait',['I can wait for her first serving and ask about more.','पहले उसे खाना मिल जाए, फिर पूछूँ कि और है क्या।','ਪਹਿਲਾਂ ਉਹਨੂੰ ਖਾਣਾ ਮਿਲ ਜਾਵੇ, ਫਿਰ ਪੁੱਛਾਂ ਕਿ ਹੋਰ ਹੈ?'],['You notice her need and still have room for hunger.','उसका ध्यान रखा। तुम्हें भूख लगना भी ठीक है।','ਉਹਦਾ ਖ਼ਿਆਲ ਰੱਖਿਆ। ਤੈਨੂੰ ਭੁੱਖ ਲੱਗਣੀ ਵੀ ਠੀਕ ਹੈ।']],
        ['split',['Take half now and tell her to be content with half.','आधा लेकर उसे भी आधे में संतोष करने को कहूँ।','ਅੱਧਾ ਲੈ ਕੇ ਉਹਨੂੰ ਵੀ ਅੱਧੇ ਵਿਚ ਸੰਤੋਖ ਕਰਨ ਲਈ ਆਖਾਂ।'],['Halves sound fair. Who already had a serving?','आधा बराबर लगता है। पहले किसे मिल चुका है?','ਅੱਧਾ ਬਰਾਬਰ ਲੱਗਦਾ ਹੈ। ਪਹਿਲਾਂ ਕਿਸ ਨੂੰ ਮਿਲ ਚੁੱਕਾ ਹੈ?']]],
      recall:[['Your band has one practice room. What adds compassion to a timetable?','बैंड के पास एक कमरा है। समय बाँटने में दया कैसे जुड़ेगी?','ਬੈਂਡ ਕੋਲ ਇਕ ਕਮਰਾ ਹੈ। ਸਮਾਂ ਵੰਡਣ ਵਿਚ ਦਇਆ ਕਿਵੇਂ ਜੁੜੇਗੀ?'],'bus',
        ['clock',['Check each slot is equal.','सबका समय बराबर देखना।','ਸਭ ਦਾ ਸਮਾਂ ਬਰਾਬਰ ਵੇਖਣਾ।'],['Equal minutes can still leave someone out.','बराबर समय में भी कोई छूट सकता है।','ਬਰਾਬਰ ਸਮੇਂ ਵਿਚ ਵੀ ਕੋਈ ਰਹਿ ਸਕਦਾ ਹੈ।']],
        ['bus',['Check who misses out because of the bus.','देखना कि बस के कारण किसकी बारी छूटती है।','ਵੇਖਣਾ ਕਿ ਬੱਸ ਕਰਕੇ ਕਿਹਦੀ ਵਾਰੀ ਖੁੰਝਦੀ ਹੈ।'],['That brings a real difficulty into view.','इससे किसी की मजबूरी दिखती है।','ਇਸ ਨਾਲ ਕਿਸੇ ਦੀ ਔਖ ਦਿਸਦੀ ਹੈ।']]],
      reflection:['When did someone save a turn for you?','किसी ने तुम्हारी बारी कब बचाकर रखी?','ਕਿਸੇ ਨੇ ਤੇਰੀ ਵਾਰੀ ਕਦੋਂ ਰੱਖੀ?']
    }),
    ...study({
      stage:'young',
      title:['Under the model','मॉडल के नीचे','ਮਾਡਲ ਦੇ ਥੱਲੇ'],
      goal:['Trace the question about support.','देखें, सहारे का सवाल कैसे आगे बढ़ता है।','ਵੇਖੋ, ਆਸਰੇ ਦਾ ਸਵਾਲ ਕਿਵੇਂ ਅੱਗੇ ਤੁਰਦਾ ਹੈ।'],
      misconception:['Another support settles the question.','एक और सहारे से सवाल हल हो जाता है।','ਇਕ ਹੋਰ ਆਸਰੇ ਨਾਲ ਸਵਾਲ ਹੱਲ ਹੋ ਜਾਂਦਾ ਹੈ।'],
      scene:['A studio model shows a globe resting on a bull. A visitor asks what holds up the bull. You have one more block of wood.','प्रदर्शनी में एक बैल पर धरती का गोला टिका है। किसी ने पूछा, “बैल किस पर टिका है?” आपके पास लकड़ी का एक टुकड़ा और है।','ਪ੍ਰਦਰਸ਼ਨੀ ਵਿਚ ਬਲਦ ਉੱਤੇ ਧਰਤੀ ਦਾ ਗੋਲਾ ਟਿਕਿਆ ਹੈ। ਕਿਸੇ ਨੇ ਪੁੱਛਿਆ, “ਬਲਦ ਕਾਹਦੇ ਉੱਤੇ ਟਿਕਿਆ ਹੈ?” ਤੁਹਾਡੇ ਕੋਲ ਲੱਕੜ ਦਾ ਇਕ ਹੋਰ ਟੋਟਾ ਹੈ।'],
      explanation:['The image of dharam born of compassion leads to understanding and truthfulness. Then Guru Nanak Dev Ji presses the picture of a physical load. Hear ਹੋਰੁ return before the question about power below.','दया से जन्मे धर्म की छवि के बाद समझ और सच्चा होने की बात आती है। फिर गुरु नानक देव जी भार की कल्पना को आगे ले जाते हैं। नीचे की शक्ति के सवाल से पहले लौटता ਹੋਰੁ सुनें।','ਦਇਆ ਤੋਂ ਜੰਮੇ ਧਰਮ ਦੀ ਮਿਸਾਲ ਮਗਰੋਂ ਸਮਝ ਤੇ ਸਚਿਆਰ ਹੋਣ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ। ਫਿਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਭਾਰ ਦੀ ਤਸਵੀਰ ਅੱਗੇ ਤੋਰਦੇ ਹਨ। ਹੇਠਲੇ ਜ਼ੋਰ ਦੇ ਸਵਾਲ ਤੋਂ ਪਹਿਲਾਂ ਹੋਰੁ ਮੁੜ ਮੁੜ ਸੁਣੋ।'],
      words:[['Which words ask what power?','कौन से शब्द पूछते हैं कि कौन सी शक्ति?','ਕਿਹੜੇ ਸ਼ਬਦ ਪੁੱਛਦੇ ਹਨ ਕਿ ਕਿਹੜੀ ਤਾਕਤ?'],'power',
        ['power','ਕਵਣੁ ਜੋਰੁ',['The question ends here.','यहाँ सवाल पूरा होता है।','ਇੱਥੇ ਸਵਾਲ ਮੁੱਕਦਾ ਹੈ।']],
        ['load','ਕੇਤਾ ਭਾਰੁ',['This asks about the load.','यह बोझ कितना है, उसकी बात है।','ਇਹ ਭਾਰ ਕਿੰਨਾ ਹੈ, ਉਸ ਦੀ ਗੱਲ ਹੈ।']]],
      reading:[['What does adding the block do?','लकड़ी लगाने से क्या बदला?','ਲੱਕੜ ਲਾਉਣ ਨਾਲ ਕੀ ਬਦਲਿਆ?'],'move',
        ['settle',['It settles what sustains everything.','सबका सहारा मिल गया।','ਸਭ ਦਾ ਆਸਰਾ ਮਿਲ ਗਿਆ।'],['That steadies one model. Read ਹੋਰੁ again.','एक मॉडल टिक गया। ਹੋਰੁ फिर पढ़ें।','ਇਕ ਮਾਡਲ ਟਿਕ ਗਿਆ। ਹੋਰੁ ਮੁੜ ਪੜ੍ਹੋ।']],
        ['move',['It moves the question down a step.','सवाल एक पायदान नीचे पहुँचा।','ਸਵਾਲ ਇਕ ਡੰਡਾ ਹੇਠਾਂ ਆ ਗਿਆ।'],['Now what holds the block?','अब लकड़ी किस पर टिकी है?','ਹੁਣ ਲੱਕੜ ਕਾਹਦੇ ਉੱਤੇ ਟਿਕੀ ਹੈ?']]],
      recall:[['A diagram shows only weights. Which opening link is missing?','चित्र में बस वज़न हैं। शुरू की कौन सी कड़ी छूटी?','ਚਿੱਤਰ ਵਿਚ ਸਿਰਫ਼ ਵਜ਼ਨ ਹਨ। ਮੁੱਢ ਦੀ ਕਿਹੜੀ ਕੜੀ ਰਹਿ ਗਈ?'],'origin',
        ['origin',['Dharam and compassion','धर्म और दया','ਧਰਮ ਤੇ ਦਇਆ'],['ਦਇਆ ਕਾ ਪੂਤੁ supplies that link.','ਦਇਆ ਕਾ ਪੂਤੁ से रिश्ता दिखता है।','ਦਇਆ ਕਾ ਪੂਤੁ ਤੋਂ ਰਿਸ਼ਤਾ ਦਿਸਦਾ ਹੈ।']],
        ['scale',['The exact load','बोझ का सही माप','ਭਾਰ ਦਾ ਸਹੀ ਮਾਪ'],['The pauri asks about weight without giving a figure.','पौड़ी में भार का सवाल है, कोई अंक नहीं।','ਪਉੜੀ ਵਿਚ ਭਾਰ ਦਾ ਸਵਾਲ ਹੈ, ਕੋਈ ਅੰਕ ਨਹੀਂ।']]],
      reflection:['Which question would you print beside the model?','मॉडल के पास कौन सा सवाल लिखेंगे?','ਮਾਡਲ ਕੋਲ ਕਿਹੜਾ ਸਵਾਲ ਲਿਖੋਗੇ?']
    }),
    ...study({
      stage:'adult',
      title:['The spare key','दूसरी चाबी','ਦੂਜੀ ਚਾਬੀ'],
      goal:['Read the image of support without assigning someone the whole load.','सहारे की छवि में देखें कि बोझ कौन उठा रहा है।','ਆਸਰੇ ਦੀ ਮਿਸਾਲ ਵਿਚ ਵੇਖੋ ਕਿ ਭਾਰ ਕੌਣ ਚੁੱਕ ਰਿਹਾ ਹੈ।'],
      misconception:['A compassionate person must always carry more.','दयालु इंसान को हमेशा और भार लेना चाहिए।','ਦਇਆਵਾਨ ਬੰਦੇ ਨੂੰ ਹਮੇਸ਼ਾ ਹੋਰ ਭਾਰ ਚੁੱਕਣਾ ਚਾਹੀਦਾ ਹੈ।'],
      scene:['Your aunt opens the hall every morning. “She holds this place up,” everyone says. She hands you the spare key and asks for Wednesdays off.','मौसी रोज़ सुबह हॉल खोलती हैं। सब कहते हैं, “इन्हीं के सहारे चलता है।” आज दूसरी चाबी आपको देकर कहती हैं, “बुधवार कोई और खोल दे।”','ਮਾਸੀ ਰੋਜ਼ ਸਵੇਰੇ ਹਾਲ ਖੋਲ੍ਹਦੇ ਹਨ। ਸਾਰੇ ਆਖਦੇ ਹਨ, “ਇਨ੍ਹਾਂ ਦੇ ਸਿਰ ਤੇ ਚੱਲਦਾ ਹੈ।” ਅੱਜ ਦੂਜੀ ਚਾਬੀ ਤੁਹਾਨੂੰ ਦੇ ਕੇ ਆਖਦੇ ਹਨ, “ਬੁੱਧਵਾਰ ਕੋਈ ਹੋਰ ਖੋਲ੍ਹ ਦੇਵੇ।”'],
      explanation:['Guru Nanak Dev Ji connects dharam with compassion and contentment. The image of a bull bearing weight leads to a question about what supports it. That question can also turn our attention to a helper.','गुरु नानक देव जी धर्म को दया और संतोष से जोड़ते हैं। बोझ उठाए बैल से सवाल उठता है कि उसे कौन सँभालता है। यही सवाल हमें मदद करने वाले की सुध दिला सकता है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਧਰਮ ਨੂੰ ਦਇਆ ਤੇ ਸੰਤੋਖ ਨਾਲ ਜੋੜਦੇ ਹਨ। ਭਾਰ ਚੁੱਕੀ ਬਲਦ ਤੋਂ ਸਵਾਲ ਉੱਠਦਾ ਹੈ ਕਿ ਉਹਨੂੰ ਕੌਣ ਸੰਭਾਲਦਾ ਹੈ। ਇਹੋ ਸਵਾਲ ਸਾਨੂੰ ਮਦਦ ਕਰਨ ਵਾਲੇ ਦੀ ਸਾਰ ਲੈਣ ਵੱਲ ਤੋਰ ਸਕਦਾ ਹੈ।'],
      words:[['Which word connects understanding to becoming truthful?','समझने के साथ सच्चा होने का कौन सा शब्द आया है?','ਸਮਝਣ ਨਾਲ ਸੱਚਾ ਹੋਣ ਦਾ ਕਿਹੜਾ ਸ਼ਬਦ ਆਇਆ ਹੈ?'],'truth',
        ['enough','ਸੰਤੋਖੁ',['Contentment appears earlier.','संतोष पहले आया है।','ਸੰਤੋਖ ਪਹਿਲਾਂ ਆਇਆ ਹੈ।']],
        ['truth','ਸਚਿਆਰੁ',['Read it with ਜੇ ਕੋ ਬੁਝੈ.','इसे ਜੇ ਕੋ ਬੁਝੈ के साथ पढ़ें।','ਇਸ ਨੂੰ ਜੇ ਕੋ ਬੁਝੈ ਨਾਲ ਪੜ੍ਹੋ।']]],
      application:[['You work Wednesdays too. Which reply attends to both loads?','बुधवार को आपकी भी ड्यूटी है। दोनों का ख़याल किसमें है?','ਬੁੱਧਵਾਰ ਤੁਹਾਡੀ ਵੀ ਡਿਊਟੀ ਹੈ। ਦੋਵਾਂ ਦਾ ਖ਼ਿਆਲ ਕਿਹੜੇ ਜਵਾਬ ਵਿਚ ਹੈ?'],'rota',
        ['rota',['I work then. Let’s ask the morning group who can take the key.','उस दिन मैं काम पर हूँ। सुबह वालों से पूछें, चाबी कौन ले सकता है?','ਮੈਂ ਉਸ ਦਿਨ ਕੰਮ ਤੇ ਹਾਂ। ਸਵੇਰ ਵਾਲਿਆਂ ਨੂੰ ਪੁੱਛੀਏ, ਚਾਬੀ ਕੌਣ ਲੈ ਸਕਦਾ ਹੈ?'],['Her request and your limit both shape the plan.','उनकी ज़रूरत और आपका समय, दोनों सामने हैं।','ਉਨ੍ਹਾਂ ਦੀ ਲੋੜ ਤੇ ਤੁਹਾਡਾ ਸਮਾਂ ਦੋਵੇਂ ਸਾਹਮਣੇ ਹਨ।']],
        ['thanks',['I’ll make sure everyone hears how much we rely on you.','सबको बताऊँगा कि आपका कितना सहारा है।','ਸਭ ਨੂੰ ਦੱਸਾਂਗਾ ਕਿ ਤੁਹਾਡਾ ਕਿੰਨਾ ਆਸਰਾ ਹੈ।'],['Appreciation matters. Who opens on Wednesday?','क़द्र ज़रूरी है। बुधवार को कौन खोलेगा?','ਕਦਰ ਜ਼ਰੂਰੀ ਹੈ। ਬੁੱਧਵਾਰ ਕੌਣ ਖੋਲ੍ਹੇਗਾ?']]],
      recall:[['A carer asks, “Does the bull mean I must go on alone?” Where would you start?','कोई पूछे, “क्या बैल की तरह अकेले सेवा करता रहूँ?” कहाँ से शुरू करेंगे?','ਕੋਈ ਪੁੱਛੇ, “ਕੀ ਬਲਦ ਵਾਂਗ ਇਕੱਲਾ ਸੇਵਾ ਕਰਦਾ ਰਹਾਂ?” ਕਿੱਥੋਂ ਗੱਲ ਤੋਰੋਗੇ?'],'image',
        ['weight',['The size of the load sets your duty.','जितना बोझ है, उतना आपका फ़र्ज़ है।','ਜਿੰਨਾ ਭਾਰ ਹੈ, ਓਨਾ ਤੁਹਾਡਾ ਫ਼ਰਜ਼ ਹੈ।'],['A question about weight sets no quota.','भार का सवाल किसी का हिस्सा तय नहीं करता।','ਭਾਰ ਦਾ ਸਵਾਲ ਕਿਸੇ ਦਾ ਹਿੱਸਾ ਨਹੀਂ ਮਿੱਥਦਾ।']],
        ['image',['The image begins with compassion. Who supports you?','मिसाल दया से शुरू होती है। आपका सहारा कौन है?','ਮਿਸਾਲ ਦਇਆ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ। ਤੁਹਾਡਾ ਆਸਰਾ ਕੌਣ ਹੈ?'],['The carer deserves care too.','सेवा करने वाले का भी ख़याल रखें।','ਸੇਵਾ ਕਰਨ ਵਾਲੇ ਦੀ ਵੀ ਸਾਰ ਲਈਏ।']]],
      reflection:['Who else could hold a spare key?','दूसरी चाबी और किसके पास हो सकती है?','ਦੂਜੀ ਚਾਬੀ ਹੋਰ ਕਿਸ ਕੋਲ ਹੋ ਸਕਦੀ ਹੈ?']
    })
  ]
};
