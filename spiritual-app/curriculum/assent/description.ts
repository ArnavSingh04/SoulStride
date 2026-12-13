import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const description:Objective = {
  id:'japji.12', order:12, passageId:'japji.12',
  lineIds:['jp.085','jp.086','jp.087','jp.088','jp.089','jp.090'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.11'],
  quote:`ਮੰਨੇ ਕੀ ਗਤਿ ਕਹੀ ਨ ਜਾਇ ॥
ਜੇ ਕੋ ਕਹੈ ਪਿਛੈ ਪਛੁਤਾਇ ॥
ਕਾਗਦਿ ਕਲਮ ਨ ਲਿਖਣਹਾਰੁ ॥
ਮੰਨੇ ਕਾ ਬਹਿ ਕਰਨਿ ਵੀਚਾਰੁ ॥
ਐਸਾ ਨਾਮੁ ਨਿਰੰਜਨੁ ਹੋਇ ॥
ਜੇ ਕੋ ਮੰਨਿ ਜਾਣੈ ਮਨਿ ਕੋਇ ॥੧੨॥`,
  variants:[
    {
      stage:'child', locale:'en',
      title:'Can you post a taste?',
      goal:'Find what a pen can do and where it has to stop.',
      misconception:'More words can put the whole experience on paper.',
      scene:'Your cousin has never tasted a mango. You write “sweet, soft, sticky” on a postcard. Will she taste it when the card arrives?',
      explanation:'After four pauris about listening, Guru Nanak Dev Ji speaks of taking Naam, the Name of the One, to heart. Even the best writer cannot put all of what that is like on paper.',
      exercises:[
        ask('words','Find two things you could use to write.','pen',
          option('mind','ਮੰਨਿ ਜਾਣੈ','These words tell us about knowing something for ourselves. Look for ਕਲਮ.'),
          option('pen','ਕਾਗਦਿ ਕਲਮ','Paper and pen! Now see if you can spot the writer, ਲਿਖਣਹਾਰੁ.')),
        ask('reading','What can a note about remembering the One do?','hint',
          option('hint','Help a friend get an idea of it.','Like your postcard, a note can give a clue. Your friend still has something to discover.'),
          option('all','Give a friend the whole feeling if I fill both sides.','More room helps you write. Can an extra page give your cousin a taste?'))
      ],
      recall:ask('recall','You read about floating. What does the book leave for a swimming lesson?','feel',
        option('spell','Learning how to spell “float”.','You can see each letter on the page. Think of something you learn in water.'),
        option('feel','Finding out how floating feels.','That gap between reading and finding out helps us think about the pen in pauri twelve.')),
      reflection:'What is something you would love to show a friend because it is hard to describe?'
    },
    {
      stage:'child', locale:'hi',
      title:'क्या स्वाद डाक से भेज सकते हो?',
      goal:'देखो कि कलम से क्या लिख सकते हो और क्या छूट जाता है।',
      misconception:'खूब सारा लिख दो तो पूरा अनुभव काग़ज़ पर आ जाता है।',
      scene:'तुम्हारी बहन ने कभी आम नहीं खाया। तुमने उसे चिट्ठी में लिखा, “मीठा, मुलायम, रस भरा।” चिट्ठी पढ़कर क्या उसे आम का स्वाद आ जाएगा?',
      explanation:'सुनने की बात चार पौड़ियों में आई। अब गुरु नानक देव जी बताते हैं कि जब मन करतार के नाम में लग जाए तो कैसा लगता है, यह बड़े से बड़ा लेखक भी पूरा नहीं लिख सकता।',
      exercises:[
        ask('words','लिखने के काम आने वाली दो चीज़ें ढूँढ़ो।','pen',
          option('pen','ਕਾਗਦਿ ਕਲਮ','काग़ज़ और कलम! अब लिखने वाले को ढूँढ़ो। उसके लिए शब्द है ਲਿਖਣਹਾਰੁ।'),
          option('mind','ਮੰਨਿ ਜਾਣੈ','यहाँ ख़ुद जानने की बात है। कलम के लिए ਕਲਮ ढूँढ़ो।')),
        ask('reading','करतार को याद करने के बारे में किसी दोस्त को लिखो तो क्या हो सकता है?','hint',
          option('all','दोनों तरफ़ लिख दूँ तो उसे बिल्कुल वैसा ही लगेगा।','जगह तो बढ़ जाएगी। पर क्या एक और पन्ने से बहन को आम का स्वाद आ जाएगा?'),
          option('hint','उसे थोड़ा अंदाज़ा मिल सकता है।','चिट्ठी से झलक मिलती है। कुछ बातें दोस्त को ख़ुद जाननी होंगी।'))
      ],
      recall:ask('recall','तैरने की किताब पढ़ ली। पानी में उतरकर क्या पता चलेगा?','feel',
        option('feel','पानी पर तैरते हुए कैसा लगता है।','पढ़ने और ख़ुद जानने का यही फ़र्क़ बारहवीं पौड़ी की कलम याद दिलाता है।'),
        option('spell','“तैरना” कैसे लिखते हैं।','यह तो किताब में दिखता है। पानी में क्या नया जानोगे?')),
      reflection:'कौन सी बात बताने में मुश्किल पर दोस्त को दिखाने में आसान है?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਸੁਆਦ ਵੀ ਡਾਕ ਰਾਹੀਂ ਭੇਜ ਸਕਦੇ ਹਾਂ?',
      goal:'ਵੇਖ ਕਲਮ ਨਾਲ ਕੀ ਲਿਖਿਆ ਜਾ ਸਕਦਾ ਹੈ ਤੇ ਕੀ ਰਹਿ ਜਾਂਦਾ ਹੈ।',
      misconception:'ਬਹੁਤ ਸਾਰਾ ਲਿਖ ਦੇਈਏ ਤਾਂ ਮਨ ਦੀ ਸਾਰੀ ਗੱਲ ਕਾਗਜ਼ ਉੱਤੇ ਆ ਜਾਂਦੀ ਹੈ।',
      scene:'ਤੇਰੀ ਭੈਣ ਨੇ ਕਦੇ ਅੰਬ ਨਹੀਂ ਖਾਧਾ। ਤੂੰ ਚਿੱਠੀ ਵਿਚ ਲਿਖਿਆ, “ਮਿੱਠਾ, ਪੋਲਾ, ਰਸ ਨਾਲ ਭਰਿਆ।” ਚਿੱਠੀ ਪੜ੍ਹ ਕੇ ਉਹਨੂੰ ਅੰਬ ਦਾ ਸੁਆਦ ਆ ਜਾਵੇਗਾ?',
      explanation:'ਚਾਰ ਪਉੜੀਆਂ ਵਿਚ ਸੁਣਨ ਦੀ ਗੱਲ ਆਈ। ਹੁਣ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਜਦੋਂ ਮਨ ਕਰਤਾਰ ਦੇ ਨਾਮ ਵਿਚ ਲੱਗ ਜਾਵੇ ਤਾਂ ਕਿਹੋ ਜਿਹਾ ਹਾਲ ਹੁੰਦਾ ਹੈ। ਵੱਡੇ ਤੋਂ ਵੱਡਾ ਲਿਖਾਰੀ ਵੀ ਇਹਨੂੰ ਪੂਰਾ ਨਹੀਂ ਲਿਖ ਸਕਦਾ।',
      exercises:[
        ask('words','ਲਿਖਣ ਦੇ ਕੰਮ ਆਉਣ ਵਾਲੀਆਂ ਦੋ ਚੀਜ਼ਾਂ ਲੱਭ।','pen',
          option('mind','ਮੰਨਿ ਜਾਣੈ','ਇੱਥੇ ਆਪ ਜਾਣਨ ਦੀ ਗੱਲ ਹੈ। ਕਲਮ ਕਿੱਥੇ ਲਿਖਿਆ ਹੈ?'),
          option('pen','ਕਾਗਦਿ ਕਲਮ','ਕਾਗਜ਼ ਤੇ ਕਲਮ! ਹੁਣ ਲਿਖਾਰੀ ਲਈ ਸ਼ਬਦ ਲੱਭ। ਉਹ ਹੈ ਲਿਖਣਹਾਰੁ।')),
        ask('reading','ਕਿਸੇ ਦੋਸਤ ਨੂੰ ਕਰਤਾਰ ਦੀ ਯਾਦ ਬਾਰੇ ਲਿਖੇਂ ਤਾਂ ਕੀ ਹੋ ਸਕਦਾ ਹੈ?','hint',
          option('hint','ਉਹਨੂੰ ਥੋੜ੍ਹਾ ਜਿਹਾ ਪਤਾ ਲੱਗ ਸਕਦਾ ਹੈ।','ਚਿੱਠੀ ਵਿਚ ਝਲਕ ਮਿਲਦੀ ਹੈ। ਕੁਝ ਗੱਲਾਂ ਦੋਸਤ ਨੇ ਆਪ ਜਾਣਨੀਆਂ ਹਨ।'),
          option('all','ਦੋਵੇਂ ਪਾਸੇ ਲਿਖ ਦਿਆਂ ਤਾਂ ਉਹਨੂੰ ਉਵੇਂ ਹੀ ਲੱਗੇਗਾ ਜਿਵੇਂ ਮੈਨੂੰ ਲੱਗਦਾ ਹੈ।','ਹੋਰ ਲਿਖਣ ਨੂੰ ਥਾਂ ਮਿਲ ਜਾਵੇਗੀ। ਕੀ ਇਕ ਹੋਰ ਵਰਕੇ ਨਾਲ ਭੈਣ ਨੂੰ ਸੁਆਦ ਆ ਜਾਵੇਗਾ?'))
      ],
      recall:ask('recall','ਤੈਰਨ ਬਾਰੇ ਕਿਤਾਬ ਪੜ੍ਹ ਲਈ। ਪਾਣੀ ਵਿਚ ਉੱਤਰ ਕੇ ਕੀ ਪਤਾ ਲੱਗੇਗਾ?','feel',
        option('spell','“ਤੈਰਨਾ” ਕਿਵੇਂ ਲਿਖਦੇ ਹਨ।','ਇਹ ਤਾਂ ਕਿਤਾਬ ਵਿਚ ਦਿਸਦਾ ਹੈ। ਪਾਣੀ ਵਿਚ ਕੀ ਨਵਾਂ ਸਿੱਖੇਂਗਾ?'),
        option('feel','ਪਾਣੀ ਉੱਤੇ ਤੈਰਦਿਆਂ ਕਿਵੇਂ ਲੱਗਦਾ ਹੈ।','ਪੜ੍ਹਨ ਤੇ ਆਪ ਜਾਣਨ ਦਾ ਇਹ ਫ਼ਰਕ ਬਾਰ੍ਹਵੀਂ ਪਉੜੀ ਦੀ ਕਲਮ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹੈ।')),
      reflection:'ਕਿਹੜੀ ਗੱਲ ਦੋਸਤ ਨੂੰ ਦੱਸਣੀ ਔਖੀ ਪਰ ਵਿਖਾਉਣੀ ਸੌਖੀ ਹੈ?'
    },
    {
      stage:'teen', locale:'en',
      title:'A caption for the last note',
      goal:'See why a speaker might want to take back a claim.',
      misconception:'If words fall short, I have to keep silent.',
      scene:'Your friend plays the last note of a shabad on the harmonium. You have a clip for the school concert page. You type, “Now you know exactly what she felt.” Your thumb hovers over Post.',
      explanation:'The opening of pauri twelve speaks of someone who has taken Naam, the Name of the One, to heart. A person trying to describe that inner state may regret the attempt. Even a careful account leaves something out.',
      exercises:[
        ask('words','What happens after someone tries to tell it all?','regret',
          option('regret','ਪਿਛੈ ਪਛੁਤਾਇ','The regret comes later. Read back to the limit on what can be said.'),
          option('think','ਬਹਿ ਕਰਨਿ ਵੀਚਾਰੁ','People sit and reflect here. Look at the end of the second line for the speaker’s change of heart.')),
        ask('application','Your friend agreed to share the clip. Which edit respects the limit in the pauri?','own',
          option('long','Post the whole performance so everyone can tell how she felt.','A longer clip gives more music. Can it give you access to someone’s inner life?'),
          option('own','Write “I kept hearing that last note on the walk home.”','You can speak about what stayed with you and leave room for her experience.'),
          option('none','Leave it blank because writing about a shabad is forbidden.','A blank caption is fine. The pauri itself uses words to help us reflect.'))
      ],
      recall:ask('recall','A diary entry says very little about paath. What can you infer?','entry',
        option('little','The writer felt very little.','A short entry can accompany a deep experience.'),
        option('entry','The writer put very little into words.','That is all the page shows. Think back to the pen and paper.')),
      reflection:'Which moment from this week would you want to describe in your own words?'
    },
    {
      stage:'teen', locale:'hi',
      title:'आख़िरी सुर के नीचे क्या लिखें?',
      goal:'देखो कि अपनी कही बात पर बाद में पछतावा क्यों हो सकता है।',
      misconception:'शब्द कम पड़ें तो चुप रहना ज़रूरी है।',
      scene:'स्कूल के कार्यक्रम में तुम्हारी दोस्त ने हारमोनियम पर शबद की आख़िरी तान बजाई। वीडियो के नीचे तुमने लिखा, “अब आपको ठीक वही महसूस हुआ जो उसे हुआ।” पोस्ट करने से पहले हाथ रुक गया।',
      explanation:'बारहवीं पौड़ी की शुरुआत उस इंसान से होती है जिसका मन करतार के नाम में लग गया है। उसके मन की दशा बताने चले किसी को बाद में पछतावा हो सकता है। कितने भी ध्यान से कहें, कुछ छूट जाता है।',
      exercises:[
        ask('words','सब कुछ बताने की कोशिश के बाद क्या होता है?','regret',
          option('think','ਬਹਿ ਕਰਨਿ ਵੀਚਾਰੁ','यहाँ बैठकर विचार करने की बात है। दूसरी पंक्ति के अंत में देखो।'),
          option('regret','ਪਿਛੈ ਪਛੁਤਾਇ','बाद में पछतावा होता है। पहली पंक्ति में देखो कि क्या कहना मुश्किल है।')),
        ask('application','दोस्त ने वीडियो डालने की हामी भरी है। पौड़ी का ध्यान रखते हुए क्या बदलोगे?','own',
          option('none','कुछ न लिखें क्योंकि शबद के बारे में लिखने की मनाही है।','खाली छोड़ना ठीक है। पौड़ी ख़ुद शब्दों के सहारे सोचने का मौक़ा देती है।'),
          option('long','पूरा वीडियो डालें ताकि सब जान लें कि उसे कैसा लगा।','और संगीत सुनाई देगा। क्या किसी के मन की पूरी बात भी सुनाई देगी?'),
          option('own','लिखें, “घर लौटते वक़्त भी वह आख़िरी सुर कानों में गूँज रहा था।”','अपनी बात कह दी। दोस्त के अनुभव को अपने शब्दों में बाँधने का दावा भी नहीं किया।'))
      ],
      recall:ask('recall','किसी की डायरी में पाठ के बारे में दो शब्द हैं। क्या पता चलता है?','entry',
        option('entry','उसने बहुत कम लिखा।','इतना पन्ने से पता चलता है। काग़ज़ और कलम याद हैं?'),
        option('little','उसे बहुत कम महसूस हुआ।','गहरा अनुभव भी दो शब्दों में दर्ज हो सकता है।')),
      reflection:'इस हफ़्ते का कौन सा पल तुम अपने शब्दों में बताना चाहोगे?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਆਖ਼ਰੀ ਸੁਰ ਬਾਰੇ ਕੀ ਲਿਖੀਏ?',
      goal:'ਵੇਖੋ ਕਿ ਆਪਣੀ ਕਹੀ ਗੱਲ ਉੱਤੇ ਮਗਰੋਂ ਪਛਤਾਵਾ ਕਿਉਂ ਹੋ ਸਕਦਾ ਹੈ।',
      misconception:'ਜੇ ਲਫ਼ਜ਼ ਥੁੜ ਜਾਣ ਤਾਂ ਚੁੱਪ ਰਹਿਣਾ ਪੈਂਦਾ ਹੈ।',
      scene:'ਸਕੂਲ ਦੇ ਸਮਾਗਮ ਵਿਚ ਤੇਰੀ ਸਹੇਲੀ ਨੇ ਵਾਜੇ ਉੱਤੇ ਸ਼ਬਦ ਦੀ ਆਖ਼ਰੀ ਤਾਨ ਵਜਾਈ। ਵੀਡੀਓ ਹੇਠ ਤੂੰ ਲਿਖਿਆ, “ਹੁਣ ਤੁਹਾਨੂੰ ਹੂਬਹੂ ਪਤਾ ਲੱਗ ਗਿਆ ਕਿ ਉਹਦੇ ਮਨ ਵਿਚ ਕੀ ਬੀਤੀ।” ਪੋਸਟ ਕਰਨ ਲੱਗਿਆਂ ਹੱਥ ਰੁਕ ਗਿਆ।',
      explanation:'ਬਾਰ੍ਹਵੀਂ ਪਉੜੀ ਦੇ ਸ਼ੁਰੂ ਵਿਚ ਉਸ ਮਨੁੱਖ ਦੀ ਗੱਲ ਹੈ ਜਿਸ ਦਾ ਮਨ ਕਰਤਾਰ ਦੇ ਨਾਮ ਵਿਚ ਪਤੀਜ ਗਿਆ ਹੈ। ਉਹਦੀ ਅਵਸਥਾ ਬਿਆਨ ਕਰਨ ਤੁਰੇ ਬੰਦੇ ਨੂੰ ਮਗਰੋਂ ਪਛਤਾਵਾ ਹੋ ਸਕਦਾ ਹੈ। ਜਿੰਨਾ ਮਰਜ਼ੀ ਸੋਚ ਕੇ ਦੱਸੀਏ, ਕੁਝ ਰਹਿ ਜਾਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਸਾਰਾ ਹਾਲ ਦੱਸਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਮਗਰੋਂ ਕੀ ਹੁੰਦਾ ਹੈ?','regret',
          option('regret','ਪਿਛੈ ਪਛੁਤਾਇ','ਮਗਰੋਂ ਪਛਤਾਵਾ ਹੁੰਦਾ ਹੈ। ਪਹਿਲੀ ਤੁਕ ਵਿਚ ਵੇਖ ਕਿ ਕੀ ਕਹਿਣਾ ਔਖਾ ਹੈ।'),
          option('think','ਬਹਿ ਕਰਨਿ ਵੀਚਾਰੁ','ਇੱਥੇ ਬੈਠ ਕੇ ਵਿਚਾਰ ਕਰਨ ਦੀ ਗੱਲ ਹੈ। ਦੂਜੀ ਤੁਕ ਦਾ ਅੰਤ ਵੇਖ।')),
        ask('application','ਸਹੇਲੀ ਵੀਡੀਓ ਪਾਉਣ ਲਈ ਰਾਜ਼ੀ ਹੈ। ਪਉੜੀ ਦਾ ਖ਼ਿਆਲ ਰੱਖਦਿਆਂ ਕੀ ਬਦਲੇਂਗਾ?','own',
          option('own','ਲਿਖੀਏ, “ਘਰ ਮੁੜਦਿਆਂ ਵੀ ਉਹ ਆਖ਼ਰੀ ਸੁਰ ਕੰਨਾਂ ਵਿਚ ਗੂੰਜਦਾ ਰਿਹਾ।”','ਆਪਣੀ ਗੱਲ ਦੱਸੀ। ਸਹੇਲੀ ਦੇ ਮਨ ਦੀ ਸਾਰੀ ਗੱਲ ਜਾਣਨ ਦਾ ਦਾਅਵਾ ਵੀ ਨਹੀਂ ਕੀਤਾ।'),
          option('none','ਕੁਝ ਨਾ ਲਿਖੀਏ ਕਿਉਂਕਿ ਸ਼ਬਦ ਬਾਰੇ ਲਿਖਣ ਦੀ ਮਨਾਹੀ ਹੈ।','ਖਾਲੀ ਛੱਡਣ ਦੀ ਖੁੱਲ੍ਹ ਹੈ। ਪਉੜੀ ਆਪ ਲਫ਼ਜ਼ਾਂ ਰਾਹੀਂ ਵਿਚਾਰ ਕਰਨ ਦਾ ਮੌਕਾ ਦਿੰਦੀ ਹੈ।'),
          option('long','ਸਾਰੀ ਵੀਡੀਓ ਪਾਈਏ ਤਾਂ ਜੋ ਸਭ ਨੂੰ ਉਹਦੇ ਮਨ ਦਾ ਪਤਾ ਲੱਗ ਜਾਵੇ।','ਹੋਰ ਸੰਗੀਤ ਸੁਣਾਈ ਦੇਵੇਗਾ। ਕੀ ਕਿਸੇ ਦੇ ਮਨ ਦੀ ਸਾਰੀ ਗੱਲ ਵੀ ਸੁਣਾਈ ਦੇਵੇਗੀ?'))
      ],
      recall:ask('recall','ਕਿਸੇ ਦੀ ਡਾਇਰੀ ਵਿਚ ਪਾਠ ਬਾਰੇ ਦੋ ਲਫ਼ਜ਼ ਹਨ। ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?','entry',
        option('little','ਉਹਨੂੰ ਬਹੁਤਾ ਕੁਝ ਮਹਿਸੂਸ ਨਹੀਂ ਹੋਇਆ।','ਡੂੰਘੇ ਅਨੁਭਵ ਬਾਰੇ ਵੀ ਕੋਈ ਦੋ ਲਫ਼ਜ਼ ਲਿਖ ਸਕਦਾ ਹੈ।'),
        option('entry','ਉਹਨੇ ਥੋੜ੍ਹਾ ਜਿਹਾ ਲਿਖਿਆ।','ਵਰਕੇ ਤੋਂ ਏਨਾ ਹੀ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਕਾਗਜ਼ ਤੇ ਕਲਮ ਚੇਤੇ ਹਨ?')),
      reflection:'ਇਸ ਹਫ਼ਤੇ ਦਾ ਕਿਹੜਾ ਪਲ ਤੂੰ ਆਪਣੇ ਲਫ਼ਜ਼ਾਂ ਵਿਚ ਦੱਸਣਾ ਚਾਹੇਂਗਾ?'
    },
    {
      stage:'young', locale:'en',
      title:'Two words in the margin',
      goal:'Distinguish taking Naam to heart from where it is known.',
      misconception:'The two similar words in the last line do the same job.',
      scene:'A study partner has circled ਮੰਨਿ and ਮਨਿ in the last line. On your phone they look almost alike. Look just above the first letter in each.',
      explanation:'Guru Nanak Dev Ji moves from the limits of a writer’s account to a way of knowing. Read ਮੰਨਿ as taking Naam, the Name of the One, to heart. Later, ਮਨਿ points to where that knowing happens, within the mind.',
      exercises:[
        ask('words','Which word after ਜਾਣੈ points to “within the mind”?','within',
          option('trust','ਮੰਨਿ','The mark above the first letter is a clue. This word comes before ਜਾਣੈ and points to trust.'),
          option('within','ਮਨਿ','Here the word without the dot-like mark above ਮ points inward.')),
        ask('reading','What changes between the pen and the last line?','knower',
          option('knower','The question turns from what can be recorded to how one comes to know.','A writer can reflect on another’s state. The closing invitation reaches the reader personally.'),
          option('scribe','A more experienced writer takes over the account.','Look for the new writer. The final line speaks of knowing within.'))
      ],
      recall:ask('recall','A friend learns the definition of Naam. What would the refrain invite them to explore next?','trust',
        option('volume','How many definitions would make a complete account?','Comparison helps study. More entries still leave the question of knowing within.'),
        option('trust','What might it mean to take Naam to heart?','The question links ਮੰਨਿ with ਮਨਿ without asking your friend to prove anything.')),
      reflection:'Which small mark changed how you read a line today?'
    },
    {
      stage:'young', locale:'hi',
      title:'हाशिये पर दो शब्द',
      goal:'नाम को मन से मानने और मन में जानने का फ़र्क़ पहचानें।',
      misconception:'अंत में एक जैसे दिखने वाले दोनों शब्दों का काम एक है।',
      scene:'साथ पढ़ रहे एक दोस्त ने आख़िरी पंक्ति में ਮੰਨਿ और ਮਨਿ पर गोला बनाया है। फ़ोन पर दोनों एक जैसे लगते हैं। पहले अक्षर के ऊपर देखें।',
      explanation:'गुरु नानक देव जी लेखक की सीमा से आगे जानने की बात करते हैं। ਮੰਨਿ को यहाँ करतार के नाम में विश्वास रखने के अर्थ में पढ़ें। आगे ਮਨਿ बताता है कि यह समझ कहाँ आती है, अपने मन में।',
      exercises:[
        ask('words','ਜਾਣੈ के बाद कौन सा शब्द “मन में” का भाव देता है?','within',
          option('within','ਮਨਿ','यहाँ ਮ के ऊपर निशान नहीं है। बात मन के भीतर की है।'),
          option('trust','ਮੰਨਿ','ऊपर का निशान देखें। यह शब्द ਜਾਣੈ से पहले आया है और विश्वास की बात करता है।')),
        ask('reading','कलम से आख़िरी पंक्ति तक आते हुए क्या बदलता है?','knower',
          option('scribe','अब कोई अनुभवी लेखक वर्णन करता है।','नए लेखक का ज़िक्र कहाँ है? अंत में अपने मन में जानने की बात है।'),
          option('knower','क्या लिख सकते हैं, इससे आगे बढ़कर सवाल है कि ख़ुद कैसे जानें।','लेखक किसी की दशा पर विचार कर सकता है। आख़िरी पंक्ति पढ़ने वाले को भी इसमें शामिल कर लेती है।'))
      ],
      recall:ask('recall','दोस्त ने नाम की परिभाषा सीखी। आख़िरी दो पंक्तियों से आगे कौन सा सवाल उठता है?','trust',
        option('trust','नाम में मन लगने का क्या मतलब है?','इस सवाल में ਮੰਨਿ और ਮਨਿ जुड़ते हैं। दोस्त को कुछ साबित नहीं करना।'),
        option('volume','कितनी परिभाषाएँ मिलाकर बात पूरी होगी?','तुलना काम आती है। फिर भी मन में जानने का सवाल बचता है।')),
      reflection:'आज किस छोटे से निशान पर ध्यान देने से पढ़ने का ढंग बदला?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਹਾਸ਼ੀਏ ਉੱਤੇ ਦੋ ਸ਼ਬਦ',
      goal:'ਨਾਮ ਵਿਚ ਮਨ ਪਤੀਜਣ ਤੇ ਮਨ ਅੰਦਰ ਜਾਣਨ ਦਾ ਫ਼ਰਕ ਪਛਾਣੋ।',
      misconception:'ਅਖ਼ੀਰ ਵਿਚ ਇਕੋ ਜਿਹੇ ਦਿਸਦੇ ਦੋਹਾਂ ਸ਼ਬਦਾਂ ਦਾ ਕੰਮ ਇੱਕੋ ਹੈ।',
      scene:'ਨਾਲ ਪੜ੍ਹਦੇ ਸਾਥੀ ਨੇ ਆਖ਼ਰੀ ਤੁਕ ਵਿਚ ਮੰਨਿ ਤੇ ਮਨਿ ਦੁਆਲੇ ਗੋਲ ਚੱਕਰ ਲਾਏ ਹਨ। ਫ਼ੋਨ ਉੱਤੇ ਦੋਵੇਂ ਇਕੋ ਜਿਹੇ ਲੱਗਦੇ ਹਨ। ਪਹਿਲੇ ਅੱਖਰ ਦੇ ਉੱਪਰ ਵੇਖੋ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਲਿਖਾਰੀ ਦੀ ਹੱਦ ਤੋਂ ਅੱਗੇ ਜਾਣਨ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਮੰਨਿ ਵਿਚ ਕਰਤਾਰ ਦੇ ਨਾਮ ਉੱਤੇ ਪਰਤੀਤ ਰੱਖਣ ਦਾ ਭਾਵ ਹੈ। ਅੱਗੇ ਮਨਿ ਦੱਸਦਾ ਹੈ ਕਿ ਇਹ ਸੂਝ ਕਿੱਥੇ ਪੈਂਦੀ ਹੈ, ਆਪਣੇ ਮਨ ਵਿਚ।',
      exercises:[
        ask('words','ਜਾਣੈ ਮਗਰੋਂ ਕਿਹੜੇ ਸ਼ਬਦ ਦਾ ਭਾਵ ਹੈ “ਮਨ ਵਿਚ”?','within',
          option('trust','ਮੰਨਿ','ਟਿੱਪੀ ਵੱਲ ਧਿਆਨ ਦਿਓ। ਜਾਣੈ ਤੋਂ ਪਹਿਲਾਂ ਆਏ ਇਸ ਸ਼ਬਦ ਵਿਚ ਪਰਤੀਤ ਦਾ ਭਾਵ ਹੈ।'),
          option('within','ਮਨਿ','ਇੱਥੇ ਮ ਉੱਤੇ ਟਿੱਪੀ ਨਹੀਂ। ਗੱਲ ਮਨ ਦੇ ਅੰਦਰ ਦੀ ਹੈ।')),
        ask('reading','ਕਲਮ ਤੋਂ ਆਖ਼ਰੀ ਤੁਕ ਤੱਕ ਆਉਂਦਿਆਂ ਕੀ ਬਦਲਦਾ ਹੈ?','knower',
          option('knower','ਕੀ ਲਿਖ ਸਕਦੇ ਹਾਂ ਤੋਂ ਅੱਗੇ ਗੱਲ ਇੱਥੇ ਆਉਂਦੀ ਹੈ ਕਿ ਆਪ ਕਿਵੇਂ ਜਾਣੀਏ।','ਲਿਖਾਰੀ ਕਿਸੇ ਦੀ ਅਵਸਥਾ ਬਾਰੇ ਵਿਚਾਰ ਕਰ ਸਕਦਾ ਹੈ। ਅਖ਼ੀਰਲੀ ਤੁਕ ਪੜ੍ਹਨ ਵਾਲੇ ਨੂੰ ਵੀ ਨਾਲ ਜੋੜ ਲੈਂਦੀ ਹੈ।'),
          option('scribe','ਹੁਣ ਕੋਈ ਤਜਰਬੇਕਾਰ ਲਿਖਾਰੀ ਹਾਲ ਦੱਸਦਾ ਹੈ।','ਨਵੇਂ ਲਿਖਾਰੀ ਦਾ ਜ਼ਿਕਰ ਕਿੱਥੇ ਹੈ? ਅੰਤ ਵਿਚ ਆਪਣੇ ਮਨ ਅੰਦਰ ਜਾਣਨ ਦੀ ਗੱਲ ਹੈ।'))
      ],
      recall:ask('recall','ਦੋਸਤ ਨੇ ਨਾਮ ਦੀ ਪਰਿਭਾਸ਼ਾ ਸਿੱਖੀ। ਅੰਤਲੀਆਂ ਦੋ ਤੁਕਾਂ ਤੋਂ ਅੱਗੇ ਕਿਹੜਾ ਸਵਾਲ ਉੱਠਦਾ ਹੈ?','trust',
        option('volume','ਕਿੰਨੀਆਂ ਪਰਿਭਾਸ਼ਾਵਾਂ ਮਿਲਾ ਕੇ ਗੱਲ ਪੂਰੀ ਹੋਵੇਗੀ?','ਤੁਲਨਾ ਕਰਨ ਦਾ ਲਾਭ ਹੈ। ਫੇਰ ਵੀ ਮਨ ਅੰਦਰ ਜਾਣਨ ਦਾ ਸਵਾਲ ਰਹਿੰਦਾ ਹੈ।'),
        option('trust','ਨਾਮ ਵਿਚ ਮਨ ਲੱਗਣ ਦਾ ਕੀ ਭਾਵ ਹੈ?','ਇਹ ਸਵਾਲ ਮੰਨਿ ਤੇ ਮਨਿ ਨੂੰ ਜੋੜਦਾ ਹੈ। ਦੋਸਤ ਨੇ ਕੁਝ ਸਾਬਤ ਨਹੀਂ ਕਰਨਾ।')),
      reflection:'ਅੱਜ ਕਿਹੜੀ ਛੋਟੀ ਜਿਹੀ ਲਗ ਜਾਂ ਲਗਾਖਰ ਨੇ ਤੁਹਾਡਾ ਧਿਆਨ ਖਿੱਚਿਆ?'
    },
    {
      stage:'adult', locale:'en',
      title:'Dad’s chair by the window',
      goal:'Distinguish a shared memory from a full account of someone’s faith.',
      misconception:'Enough witnesses can piece together another person’s inner life.',
      scene:'For Dad’s birthday the family is making a book. You all remember his chair by the window and the sound of his morning paath. Your sister asks you to explain exactly what those mornings meant to him.',
      explanation:'People sit together to reflect on someone whose heart rests in Naam, the Name of the One. In pauri twelve even a writer with pen and paper falls short. The closing lines turn to the pure Name and to knowing it within.',
      exercises:[
        ask('words','Which phrase evokes the family sitting together to reflect?','reflect',
          option('reflect','ਬਹਿ ਕਰਨਿ ਵੀਚਾਰੁ','Their reflection has a place in the verse alongside the limits of writing.'),
          option('writer','ਨ ਲਿਖਣਹਾਰੁ','This points to the limits of the writer. Look at the next line for the group.')),
        ask('application','What could you put in the book?','memory',
          option('vote','Ask everyone which feeling Dad had most often and print the majority view.','Agreement can establish a shared memory. Feelings are harder to settle by vote.'),
          option('memory','“I knew it was morning when I heard his voice.” Leave space for Dad’s own words.','You name what you knew and invite him to share as much as he wishes.'),
          option('omit','Omit those mornings. Even recalling them would go against the pauri.','A private memory may stay private. The line about reflection leaves room to remember together.'))
      ],
      recall:ask('recall','An oral history records a volunteer’s own story of simran. How might you introduce it?','voice',
        option('voice','“One person’s words about remembering the One.”','A first-hand account is precious even when words have limits.'),
        option('complete','“A complete record of what simran feels like.”','Even a recording of the speaker’s own voice cannot contain the whole experience.')),
      reflection:'Whose memory would you like to invite into a family story?'
    },
    {
      stage:'adult', locale:'hi',
      title:'खिड़की के पास पापा की कुर्सी',
      goal:'साझी याद और किसी की श्रद्धा के पूरे बयान का फ़र्क़ समझें।',
      misconception:'कई लोग मिलकर किसी के मन का पूरा हाल लिख सकते हैं।',
      scene:'पापा के जन्मदिन पर घर के लोग एक किताब बना रहे हैं। खिड़की के पास उनकी कुर्सी और सुबह पाठ की आवाज़ सबको याद है। बहन कहती है, “तुम लिखो कि उन सुबहों में पापा को ठीक कैसा लगता था।”',
      explanation:'जिसका मन करतार के नाम में लगा है उसकी दशा पर लोग मिलकर विचार करते हैं। बारहवीं पौड़ी में लेखक के पास काग़ज़ और कलम होते हुए भी बात अधूरी रहती है। अंत में ध्यान निर्मल नाम और उसे मन में जानने पर आता है।',
      exercises:[
        ask('words','कौन से शब्द मिलकर बैठने और सोचने की याद दिलाते हैं?','reflect',
          option('writer','ਨ ਲਿਖਣਹਾਰੁ','यह लेखक की सीमा की बात है। साथ बैठने के लिए अगली पंक्ति देखें।'),
          option('reflect','ਬਹਿ ਕਰਨਿ ਵੀਚਾਰੁ','लिखने की सीमा के साथ पौड़ी में मिलकर विचार करने की भी जगह है।')),
        ask('application','किताब में क्या लिख सकते हैं?','memory',
          option('memory','“उनकी आवाज़ से पता चलता था कि सुबह हो गई।” आगे पापा के लिए जगह छोड़ दें।','अपनी याद दर्ज हुई। पापा जितना चाहें अपनी बात जोड़ सकते हैं।'),
          option('omit','सुबह का ज़िक्र छोड़ दें। याद करना भी पौड़ी के ख़िलाफ़ होगा।','निजी याद अपने पास रख सकते हैं। विचार वाली पंक्ति में मिलकर याद करने की भी गुंजाइश है।'),
          option('vote','सबसे पूछकर पापा का वह भाव लिखें जिस पर सबसे ज़्यादा लोग सहमत हों।','साझी याद पर सहमति हो सकती है। किसी के मन का हाल बहुमत से कैसे तय होगा?'))
      ],
      recall:ask('recall','एक सेवादार ने सिमरन का अपना अनुभव रिकॉर्ड कराया। क्या परिचय देंगे?','voice',
        option('complete','“सिमरन में कैसा लगता है, इसका पूरा ब्योरा।”','अपनी आवाज़ में भी पूरा अनुभव समेटना कठिन है।'),
        option('voice','“करतार की याद के बारे में एक सेवादार की अपनी बात।”','शब्दों की सीमा होते हुए भी आपबीती अनमोल है।')),
      reflection:'घर की किसी कहानी में आप किसकी यादें शामिल करना चाहेंगे?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਬਾਰੀ ਕੋਲ ਭਾਪਾ ਜੀ ਦੀ ਕੁਰਸੀ',
      goal:'ਸਾਂਝੀ ਯਾਦ ਤੇ ਕਿਸੇ ਦੀ ਸ਼ਰਧਾ ਦਾ ਪੂਰਾ ਹਾਲ ਦੱਸਣ ਵਿਚ ਫ਼ਰਕ ਸਮਝੋ।',
      misconception:'ਕਈ ਜਣੇ ਰਲ ਕੇ ਕਿਸੇ ਦੇ ਮਨ ਦਾ ਸਾਰਾ ਹਾਲ ਲਿਖ ਸਕਦੇ ਹਨ।',
      scene:'ਭਾਪਾ ਜੀ ਦੇ ਜਨਮ ਦਿਨ ਉੱਤੇ ਘਰ ਦੇ ਜੀਅ ਕਿਤਾਬ ਬਣਾ ਰਹੇ ਹਨ। ਬਾਰੀ ਕੋਲ ਉਹਨਾਂ ਦੀ ਕੁਰਸੀ ਤੇ ਸਵੇਰੇ ਪਾਠ ਦੀ ਆਵਾਜ਼ ਸਾਰਿਆਂ ਨੂੰ ਚੇਤੇ ਹੈ। ਭੈਣ ਕਹਿੰਦੀ ਹੈ, “ਤੁਸੀਂ ਲਿਖੋ ਪਈ ਉਹਨਾਂ ਸਵੇਰਾਂ ਨੂੰ ਭਾਪਾ ਜੀ ਦੇ ਮਨ ਵਿਚ ਕੀ ਬੀਤਦੀ ਸੀ।”',
      explanation:'ਜਿਸ ਦਾ ਮਨ ਕਰਤਾਰ ਦੇ ਨਾਮ ਵਿਚ ਪਤੀਜ ਗਿਆ ਹੈ, ਉਹਦੀ ਅਵਸਥਾ ਬਾਰੇ ਲੋਕ ਰਲ ਕੇ ਵਿਚਾਰ ਕਰਦੇ ਹਨ। ਬਾਰ੍ਹਵੀਂ ਪਉੜੀ ਵਿਚ ਲਿਖਾਰੀ ਕੋਲ ਕਾਗਜ਼ ਤੇ ਕਲਮ ਹੁੰਦਿਆਂ ਵੀ ਗੱਲ ਅਧੂਰੀ ਰਹਿੰਦੀ ਹੈ। ਅਖ਼ੀਰ ਵਿਚ ਧਿਆਨ ਨਿਰਮਲ ਨਾਮ ਤੇ ਉਹਨੂੰ ਮਨ ਅੰਦਰ ਜਾਣਨ ਵੱਲ ਜਾਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਰਲ ਕੇ ਬੈਠਣ ਤੇ ਸੋਚਣ ਦੀ ਯਾਦ ਦਿਵਾਉਂਦੇ ਹਨ?','reflect',
          option('reflect','ਬਹਿ ਕਰਨਿ ਵੀਚਾਰੁ','ਲਿਖਣ ਦੀ ਹੱਦ ਦੇ ਨਾਲ ਹੀ ਪਉੜੀ ਵਿਚ ਰਲ ਕੇ ਵਿਚਾਰ ਕਰਨ ਦੀ ਵੀ ਥਾਂ ਹੈ।'),
          option('writer','ਨ ਲਿਖਣਹਾਰੁ','ਇੱਥੇ ਲਿਖਾਰੀ ਦੀ ਹੱਦ ਦੀ ਗੱਲ ਹੈ। ਰਲ ਬੈਠਣ ਲਈ ਅਗਲੀ ਤੁਕ ਵੇਖੋ।')),
        ask('application','ਕਿਤਾਬ ਵਿਚ ਕੀ ਪਾ ਸਕਦੇ ਹੋ?','memory',
          option('vote','ਸਾਰਿਆਂ ਨੂੰ ਪੁੱਛ ਕੇ ਉਹ ਭਾਵ ਲਿਖੀਏ ਜਿਸ ਬਾਰੇ ਬਹੁਤੇ ਜੀਅ ਸਹਿਮਤ ਹੋਣ।','ਸਾਂਝੀ ਯਾਦ ਉੱਤੇ ਸਹਿਮਤੀ ਹੋ ਸਕਦੀ ਹੈ। ਕਿਸੇ ਦੇ ਮਨ ਦਾ ਹਾਲ ਬਹੁਮਤ ਨਾਲ ਕਿਵੇਂ ਮਿਥੀਏ?'),
          option('omit','ਸਵੇਰ ਦਾ ਜ਼ਿਕਰ ਛੱਡ ਦੇਈਏ। ਯਾਦ ਕਰਨਾ ਵੀ ਪਉੜੀ ਦੇ ਉਲਟ ਹੋਵੇਗਾ।','ਨਿੱਜੀ ਯਾਦ ਕੋਲ ਰੱਖ ਸਕਦੇ ਹਾਂ। ਵਿਚਾਰ ਵਾਲੀ ਤੁਕ ਵਿਚ ਰਲ ਕੇ ਯਾਦ ਕਰਨ ਦੀ ਵੀ ਥਾਂ ਹੈ।'),
          option('memory','“ਉਹਨਾਂ ਦੀ ਆਵਾਜ਼ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਸੀ ਕਿ ਦਿਨ ਚੜ੍ਹ ਗਿਆ।” ਅੱਗੇ ਭਾਪਾ ਜੀ ਲਈ ਥਾਂ ਛੱਡੀਏ।','ਆਪਣੀ ਯਾਦ ਲਿਖੀ। ਭਾਪਾ ਜੀ ਜਿੰਨਾ ਚਾਹੁਣ ਆਪਣੀ ਗੱਲ ਜੋੜ ਸਕਦੇ ਹਨ।'))
      ],
      recall:ask('recall','ਇਕ ਸੇਵਾਦਾਰ ਨੇ ਸਿਮਰਨ ਦਾ ਆਪਣਾ ਅਨੁਭਵ ਰਿਕਾਰਡ ਕਰਵਾਇਆ। ਕੀ ਜਾਣ-ਪਛਾਣ ਦਿਓਗੇ?','voice',
        option('voice','“ਕਰਤਾਰ ਦੀ ਯਾਦ ਬਾਰੇ ਇਕ ਸੇਵਾਦਾਰ ਦੀ ਆਪਣੀ ਗੱਲ।”','ਲਫ਼ਜ਼ਾਂ ਦੀ ਹੱਦ ਹੁੰਦਿਆਂ ਵੀ ਹੱਡਬੀਤੀ ਅਨਮੋਲ ਹੈ।'),
        option('complete','“ਸਿਮਰਨ ਕਰਦਿਆਂ ਕਿਵੇਂ ਲੱਗਦਾ ਹੈ, ਇਹਦਾ ਪੂਰਾ ਵੇਰਵਾ।”','ਆਪਣੀ ਆਵਾਜ਼ ਵਿਚ ਵੀ ਸਾਰਾ ਅਨੁਭਵ ਸਮੇਟਣਾ ਔਖਾ ਹੈ।')),
      reflection:'ਘਰ ਦੀ ਕਿਸੇ ਕਹਾਣੀ ਵਿਚ ਤੁਸੀਂ ਕਿਸ ਦੀਆਂ ਯਾਦਾਂ ਸ਼ਾਮਲ ਕਰਨੀਆਂ ਚਾਹੋਗੇ?'
    }
  ]
};
