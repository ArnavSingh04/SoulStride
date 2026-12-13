import type { Objective } from '../../shared/v1';
import { study } from './study';

export const words:Objective = {
  id:'japji.19.words', order:19, passageId:'japji.19',
  lineIds:['jp.157','jp.158','jp.159','jp.160','jp.161','jp.162','jp.163','jp.164','jp.165'],
  author:'Guru Nanak Dev Ji', ang:4, prerequisites:['japji.18'],
  quote:`ਅਸੰਖ ਨਾਵ ਅਸੰਖ ਥਾਵ ॥
ਅਗੰਮ ਅਗੰਮ ਅਸੰਖ ਲੋਅ ॥
ਅਸੰਖ ਕਹਹਿ ਸਿਰਿ ਭਾਰੁ ਹੋਇ ॥
ਅਖਰੀ ਨਾਮੁ ਅਖਰੀ ਸਾਲਾਹ ॥
ਅਖਰੀ ਗਿਆਨੁ ਗੀਤ ਗੁਣ ਗਾਹ ॥
ਅਖਰੀ ਲਿਖਣੁ ਬੋਲਣੁ ਬਾਣਿ ॥
ਅਖਰਾ ਸਿਰਿ ਸੰਜੋਗੁ ਵਖਾਣਿ ॥
ਜਿਨਿ ਏਹਿ ਲਿਖੇ ਤਿਸੁ ਸਿਰਿ ਨਾਹਿ ॥
ਜਿਵ ਫੁਰਮਾਏ ਤਿਵ ਤਿਵ ਪਾਹਿ ॥`,
  variants:[
    ...study({
      stage:'child',
      title:['A song on paper','काग़ज़ पर गीत','ਕਾਗਜ਼ ਉੱਤੇ ਗੀਤ'],
      goal:['Find letters in both writing and speaking.','लिखने और बोलने में अक्षर पहचानो।','ਲਿਖਣ ਤੇ ਬੋਲਣ ਵਿਚ ਅੱਖਰ ਪਛਾਣੋ।'],
      misconception:['Letters only matter on paper.','अक्षर सिर्फ़ काग़ज़ पर काम आते हैं।','ਅੱਖਰ ਸਿਰਫ਼ ਕਾਗਜ਼ ਉੱਤੇ ਕੰਮ ਆਉਂਦੇ ਹਨ।'],
      scene:['You write a song for Grandma. She folds the paper and sings it back. Where did the words go?','तुमने दादी के लिए गीत लिखा। दादी ने काग़ज़ मोड़ा और वही गीत गा दिया। शब्द कहाँ गए?','ਤੂੰ ਦਾਦੀ ਲਈ ਗੀਤ ਲਿਖਿਆ। ਦਾਦੀ ਨੇ ਕਾਗਜ਼ ਮੋੜਿਆ ਤੇ ਉਹੀ ਗੀਤ ਗਾ ਦਿੱਤਾ। ਸ਼ਬਦ ਕਿੱਥੇ ਗਏ?'],
      explanation:['Listen for ਅਖਰੀ. Guru Nanak Dev Ji shows how we use letters and words to write, speak, sing and praise the One.','ਅਖਰੀ सुनो। गुरु नानक देव जी दिखाते हैं कि अक्षरों और शब्दों से हम लिखते, बोलते, गाते और करतार की सिफ़त करते हैं।','ਅਖਰੀ ਸੁਣ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਅੱਖਰਾਂ ਤੇ ਸ਼ਬਦਾਂ ਨਾਲ ਅਸੀਂ ਲਿਖਦੇ, ਬੋਲਦੇ, ਗਾਉਂਦੇ ਤੇ ਕਰਤਾਰ ਦੀ ਸਿਫ਼ਤ ਕਰਦੇ ਹਾਂ।'],
      words:[['Which word fits your pencil?','पेंसिल के काम वाला शब्द कौन सा है?','ਪੈਨਸਿਲ ਦੇ ਕੰਮ ਵਾਲਾ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?'],'write',
        ['speak','ਬੋਲਣੁ',['Try saying a word aloud.','कोई शब्द बोलकर देखो।','ਕੋਈ ਸ਼ਬਦ ਬੋਲ ਕੇ ਵੇਖ।']],
        ['write','ਲਿਖਣੁ',['You wrote with it.','इससे तुमने लिखा।','ਇਸ ਨਾਲ ਤੂੰ ਲਿਖਿਆ।']]],
      reading:[['What did you and Grandma both use?','तुमने और दादी ने क्या इस्तेमाल किया?','ਤੂੰ ਤੇ ਦਾਦੀ ਦੋਵਾਂ ਨੇ ਕੀ ਵਰਤਿਆ?'],'words',
        ['words',['The words of the song','गीत के शब्द','ਗੀਤ ਦੇ ਸ਼ਬਦ'],['You wrote them. She sang them.','तुमने लिखे। उन्होंने गाए।','ਤੂੰ ਲਿਖੇ। ਉਨ੍ਹਾਂ ਨੇ ਗਾਏ।']],
        ['pencil',['A pencil to make the words','शब्द बनाने के लिए पेंसिल','ਸ਼ਬਦ ਬਣਾਉਣ ਲਈ ਪੈਨਸਿਲ'],['She used her voice.','उन्होंने आवाज़ से गाया।','ਉਨ੍ਹਾਂ ਨੇ ਆਵਾਜ਼ ਨਾਲ ਗਾਇਆ।']]],
      recall:[['You hear praise with your eyes closed. Which word fits?','आँखें बंद करके भी सिफ़त सुनी। कौन सा शब्द मेल खाता है?','ਅੱਖਾਂ ਮੀਟ ਕੇ ਵੀ ਸਿਫ਼ਤ ਸੁਣੀ। ਕਿਹੜਾ ਸ਼ਬਦ ਮੇਲ ਖਾਂਦਾ ਹੈ?'],'praise',
        ['place','ਥਾਵ',['This points to places.','यह जगहों की बात है।','ਇਹ ਥਾਵਾਂ ਦੀ ਗੱਲ ਹੈ।']],
        ['praise','ਸਾਲਾਹ',['Praise can be heard too.','सिफ़त सुन भी सकते हैं।','ਸਿਫ਼ਤ ਸੁਣ ਵੀ ਸਕਦੇ ਹਾਂ।']]],
      reflection:['Which word would you like to sing?','कौन सा शब्द गाकर देखोगे?','ਕਿਹੜਾ ਸ਼ਬਦ ਗਾ ਕੇ ਵੇਖੇਂਗਾ?']
    }),
    ...study({
      stage:'teen',
      title:['Can one word hold the sky?','एक शब्द में पूरा आकाश?','ਇਕ ਸ਼ਬਦ ਵਿਚ ਸਾਰਾ ਅਸਮਾਨ?'],
      goal:['See why even “countless” has limits.','देखो, “अनगिनत” की भी क्या सीमा है।','ਵੇਖੋ, “ਅਣਗਿਣਤ” ਦੀ ਵੀ ਕੀ ਹੱਦ ਹੈ।'],
      misconception:['Calling something countless says everything about it.','अनगिनत कहने से सब बता दिया।','ਅਣਗਿਣਤ ਆਖ ਕੇ ਸਭ ਦੱਸ ਦਿੱਤਾ।'],
      scene:['For a sky photo you type “countless”. A friend who could not come asks, “But what did you see?”','आकाश की तस्वीर के नीचे लिखा “अनगिनत”। साथ न आ सकी दोस्त पूछती है, “पर तुम्हें दिखा क्या?”','ਅਸਮਾਨ ਦੀ ਤਸਵੀਰ ਹੇਠ ਲਿਖਿਆ “ਅਣਗਿਣਤ”। ਨਾਲ ਨਾ ਆ ਸਕੀ ਸਹੇਲੀ ਪੁੱਛਦੀ ਹੈ, “ਪਰ ਤੈਨੂੰ ਦਿੱਸਿਆ ਕੀ?”'],
      explanation:['Guru Nanak Dev Ji speaks of countless names, places and worlds beyond reach. Then saying ਅਸੰਖ itself carries a weight. One way to hear this is that even a vast word leaves much unsaid.','गुरु नानक देव जी अनगिनत नामों, जगहों और पहुँच से परे लोकों की बात करते हैं। फिर ਅਸੰਖ कहना भी भार बनता है। एक समझ यह है कि इतना बड़ा शब्द भी सब नहीं कह पाता।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਅਣਗਿਣਤ ਨਾਵਾਂ, ਥਾਵਾਂ ਤੇ ਪਹੁੰਚ ਤੋਂ ਪਰੇ ਜਹਾਨਾਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਫਿਰ ਅਸੰਖ ਆਖਣਾ ਵੀ ਭਾਰ ਬਣਦਾ ਹੈ। ਇਕ ਸਮਝ ਇਹ ਹੈ ਕਿ ਏਡਾ ਵੱਡਾ ਸ਼ਬਦ ਵੀ ਸਭ ਨਹੀਂ ਕਹਿ ਸਕਦਾ।'],
      words:[['Where does saying itself come into view?','कहाँ ख़ुद कहने की बात आती है?','ਕਿੱਥੇ ਆਪ ਆਖਣ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ?'],'say',
        ['say','ਅਸੰਖ ਕਹਹਿ',['ਕਹਹਿ draws attention to the speakers.','ਕਹਹਿ से ध्यान बोलने वालों पर आता है।','ਕਹਹਿ ਤੋਂ ਧਿਆਨ ਬੋਲਣ ਵਾਲਿਆਂ ਵੱਲ ਆਉਂਦਾ ਹੈ।']],
        ['places','ਅਸੰਖ ਥਾਵ',['Here the focus is places.','यहाँ जगहों का ज़िक्र है।','ਇੱਥੇ ਥਾਵਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ।']]],
      application:[['Which reply uses words while admitting their limit?','किस जवाब में शब्दों की ताक़त और सीमा दोनों हैं?','ਕਿਹੜੇ ਜਵਾਬ ਵਿਚ ਸ਼ਬਦਾਂ ਦੀ ਤਾਕਤ ਤੇ ਹੱਦ ਦੋਵੇਂ ਹਨ?'],'detail',
        ['enough',['Countless covers everything I saw.','अनगिनत में सब आ गया।','ਅਣਗਿਣਤ ਵਿਚ ਸਭ ਆ ਗਿਆ।'],['Could your friend picture the colours?','दोस्त को रंग समझ आए?','ਸਹੇਲੀ ਨੂੰ ਰੰਗਾਂ ਦਾ ਪਤਾ ਲੱਗਿਆ?']],
        ['detail',['A pale band crossed the sky. That’s one part of it.','हल्की सी पट्टी आसमान में फैली थी। यह एक झलक है।','ਫਿੱਕੀ ਜਿਹੀ ਪੱਟੀ ਅਸਮਾਨ ਵਿਚ ਫੈਲੀ ਸੀ। ਇਹ ਇਕ ਝਲਕ ਹੈ।'],['You shared one detail and left room for more.','एक बात कही, और की जगह रखी।','ਇਕ ਗੱਲ ਦੱਸੀ, ਹੋਰ ਲਈ ਥਾਂ ਰੱਖੀ।']]],
      recall:[['A poet asks why write if words fall short. What comes after the burden?','कवि पूछता है, शब्द कम पड़ें तो लिखें क्यों? बोझ के बाद क्या है?','ਕਵੀ ਪੁੱਛਦਾ ਹੈ, ਸ਼ਬਦ ਥੁੜਨ ਤਾਂ ਲਿਖੀਏ ਕਿਉਂ? ਭਾਰ ਪਿੱਛੋਂ ਕੀ ਹੈ?'],'use',
        ['use',['Words still carry praise and song.','शब्दों में फिर भी सिफ़त और गीत हैं।','ਸ਼ਬਦਾਂ ਵਿਚ ਫਿਰ ਵੀ ਸਿਫ਼ਤ ਤੇ ਗੀਤ ਹਨ।'],['Follow the repeated ਅਖਰੀ.','लौटता ਅਖਰੀ देखें।','ਮੁੜਦਾ ਅਖਰੀ ਵੇਖੋ।']],
        ['stop',['A request to fall silent.','चुप रहने को कहा है।','ਚੁੱਪ ਰਹਿਣ ਲਈ ਕਿਹਾ ਹੈ।'],['Listen for ਬੋਲਣੁ.','ਬੋਲਣੁ सुनो।','ਬੋਲਣੁ ਸੁਣੋ।']]],
      reflection:['What detail would you add to a one-word caption?','एक शब्द के नीचे क्या और लिखोगे?','ਇਕ ਸ਼ਬਦ ਹੇਠ ਹੋਰ ਕੀ ਲਿਖੋਗੇ?']
    }),
    ...study({
      stage:'young',
      title:['Two colours of ink','दो रंग की स्याही','ਦੋ ਰੰਗਾਂ ਦੀ ਸਿਆਹੀ'],
      goal:['Track the change from ਅਸੰਖ to ਅਖਰੀ.','ਅਸੰਖ से ਅਖਰੀ तक का बदलाव देखें।','ਅਸੰਖ ਤੋਂ ਅਖਰੀ ਤੱਕ ਦਾ ਮੋੜ ਵੇਖੋ।'],
      misconception:['The second repeated word simply adds more places.','दूसरा दोहराया शब्द भी और जगहें गिनाता है।','ਦੂਜਾ ਮੁੜਦਾ ਸ਼ਬਦ ਵੀ ਹੋਰ ਥਾਵਾਂ ਗਿਣਾਉਂਦਾ ਹੈ।'],
      scene:['In your study notes you mark repeated openings in blue. A few lines in, you reach for another colour. What changed?','नोट्स में बार-बार आने वाली शुरुआत को नीला किया। कुछ पंक्तियों बाद दूसरा रंग उठाया। क्या बदला?','ਕਾਪੀ ਵਿਚ ਮੁੜਦੇ ਮੁੱਢਾਂ ਨੂੰ ਨੀਲਾ ਰੰਗਿਆ। ਕੁਝ ਤੁਕਾਂ ਮਗਰੋਂ ਦੂਜਾ ਰੰਗ ਚੁੱਕਿਆ। ਕੀ ਬਦਲਿਆ?'],
      explanation:['The first pattern points to what escapes counting. The second draws attention to language itself. Through letters and words we speak of Naam, express praise and share wisdom in song.','पहली लय गिनती से परे ले जाती है। दूसरी में ध्यान भाषा पर जाता है। अक्षरों और शब्दों से हम नाम का ज़िक्र, स्तुति और गीत में ज्ञान की बात करते हैं।','ਪਹਿਲੀ ਲੈ ਗਿਣਤੀ ਤੋਂ ਪਰੇ ਲੈ ਜਾਂਦੀ ਹੈ। ਦੂਜੀ ਵਿਚ ਧਿਆਨ ਬੋਲੀ ਵੱਲ ਜਾਂਦਾ ਹੈ। ਅੱਖਰਾਂ ਤੇ ਸ਼ਬਦਾਂ ਰਾਹੀਂ ਅਸੀਂ ਨਾਮ ਦਾ ਜ਼ਿਕਰ, ਸਿਫ਼ਤ ਤੇ ਗੀਤ ਵਿਚ ਗਿਆਨ ਦੀ ਗੱਲ ਕਰਦੇ ਹਾਂ।'],
      words:[['Which phrase opens the second pattern?','दूसरी लय कहाँ शुरू होती है?','ਦੂਜੀ ਲੈ ਕਿੱਥੋਂ ਤੁਰਦੀ ਹੈ?'],'name',
        ['song','ਅਖਰੀ ਗਿਆਨੁ',['The new pattern is already underway.','नई लय शुरू हो चुकी है।','ਨਵੀਂ ਲੈ ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੀ ਹੈ।']],
        ['name','ਅਖਰੀ ਨਾਮੁ',['Here the new opening first appears.','यहाँ पहली बार नया आरंभ है।','ਇੱਥੇ ਪਹਿਲੀ ਵਾਰ ਨਵਾਂ ਮੁੱਢ ਹੈ।']]],
      reading:[['Which heading fits the second colour?','दूसरे रंग पर कौन सा शीर्षक जँचेगा?','ਦੂਜੇ ਰੰਗ ਨੂੰ ਕਿਹੜਾ ਸਿਰਲੇਖ ਫੱਬੇਗਾ?'],'language',
        ['language',['What words make possible','शब्दों से क्या कर सकते हैं','ਸ਼ਬਦਾਂ ਨਾਲ ਕੀ ਕਰ ਸਕਦੇ ਹਾਂ'],['Writing and speaking extend the pattern.','लिखना और बोलना इसी क्रम में हैं।','ਲਿਖਣਾ ਤੇ ਬੋਲਣਾ ਇਸੇ ਲੜੀ ਵਿਚ ਹਨ।']],
        ['place',['Where we have yet to travel','जहाँ जाना अभी बाक़ी है','ਜਿੱਥੇ ਜਾਣਾ ਅਜੇ ਬਾਕੀ ਹੈ'],['That recalls the earlier worlds.','यह पहले आए लोकों की याद है।','ਇਹ ਪਹਿਲਾਂ ਆਏ ਜਹਾਨਾਂ ਦੀ ਯਾਦ ਹੈ।']]],
      recall:[['A singer pairs ਗਿਆਨੁ with ਗੀਤ. What connects them here?','गायक ने ਗਿਆਨੁ और ਗੀਤ साथ पढ़े। कड़ी क्या है?','ਗਾਇਕ ਨੇ ਗਿਆਨੁ ਤੇ ਗੀਤ ਇਕੱਠੇ ਪੜ੍ਹੇ। ਕੜੀ ਕੀ ਹੈ?'],'letters',
        ['count','ਅਸੰਖ',['This governs the earlier examples.','यह पहले की मिसालों में था।','ਇਹ ਪਹਿਲੀਆਂ ਮਿਸਾਲਾਂ ਵਿਚ ਸੀ।']],
        ['letters','ਅਖਰੀ',['It introduces both in one line.','एक पंक्ति में दोनों से पहले यही है।','ਇਕ ਤੁਕ ਵਿਚ ਦੋਵਾਂ ਤੋਂ ਪਹਿਲਾਂ ਇਹੋ ਹੈ।']]],
      reflection:['Where would a third colour help?','तीसरा रंग कहाँ काम आएगा?','ਤੀਜਾ ਰੰਗ ਕਿੱਥੇ ਕੰਮ ਆਵੇਗਾ?']
    }),
    ...study({
      stage:'adult',
      title:['Who writes the writer’s entry?','लिखने वाले का लेख कौन लिखे?','ਲਿਖਣ ਵਾਲੇ ਦਾ ਲੇਖ ਕੌਣ ਲਿਖੇ?'],
      goal:['Distinguish the divine Writer from those who receive.','लेख लिखने वाले करतार और पाने वालों में भेद देखें।','ਲੇਖ ਲਿਖਣ ਵਾਲੇ ਕਰਤਾਰ ਤੇ ਪਾਉਣ ਵਾਲਿਆਂ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।'],
      misconception:['The Writer is subject to another writer in the same way.','लिखने वाले पर भी किसी और का वैसा ही लेख है।','ਲਿਖਣ ਵਾਲੇ ਉੱਤੇ ਵੀ ਕਿਸੇ ਹੋਰ ਦਾ ਉਹੋ ਜਿਹਾ ਲੇਖ ਹੈ।'],
      scene:['You enter your own hours on the roster you prepared. A reader asks whether the Writer in the pauri also has an entry.','ड्यूटी सूची बनाकर आप अपना समय भी लिखते हैं। कोई पूछता है, पौड़ी में लेख लिखने वाले का भी ऐसा लेख है?','ਡਿਊਟੀ ਸੂਚੀ ਬਣਾ ਕੇ ਤੁਸੀਂ ਆਪਣਾ ਸਮਾਂ ਵੀ ਲਿਖਦੇ ਹੋ। ਕੋਈ ਪੁੱਛਦਾ ਹੈ, ਪਉੜੀ ਵਿਚ ਲੇਖ ਲਿਖਣ ਵਾਲੇ ਦਾ ਵੀ ਅਜਿਹਾ ਲੇਖ ਹੈ?'],
      explanation:['Guru Nanak Dev Ji moves from everyday words to the image of a written destiny. The One who writes has no such writing overhead. The next line speaks of receiving according to divine command.','गुरु नानक देव जी बोलने-लिखने से भाग्य के लेख की ओर आते हैं। लिखने वाले करतार के सिर पर ऐसा लेख नहीं। फिर उसके हुक्म के अनुसार पाने की बात है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਬੋਲਣ ਲਿਖਣ ਤੋਂ ਭਾਗਾਂ ਦੇ ਲੇਖ ਵੱਲ ਆਉਂਦੇ ਹਨ। ਲਿਖਣ ਵਾਲੇ ਕਰਤਾਰ ਦੇ ਸਿਰ ਉੱਤੇ ਅਜਿਹਾ ਲੇਖ ਨਹੀਂ। ਫਿਰ ਉਸ ਦੇ ਹੁਕਮ ਅਨੁਸਾਰ ਪਾਉਣ ਦੀ ਗੱਲ ਹੈ।'],
      words:[['Which words break the roster analogy?','ड्यूटी सूची की मिसाल कहाँ टूटती है?','ਡਿਊਟੀ ਸੂਚੀ ਦੀ ਮਿਸਾਲ ਕਿੱਥੇ ਟੁੱਟਦੀ ਹੈ?'],'none',
        ['none','ਤਿਸੁ ਸਿਰਿ ਨਾਹਿ',['ਨਾਹਿ sets the limit.','ਨਾਹਿ से फ़र्क़ दिखता है।','ਨਾਹਿ ਤੋਂ ਫ਼ਰਕ ਦਿਸਦਾ ਹੈ।']],
        ['write','ਜਿਨਿ ਏਹਿ ਲਿਖੇ',['This identifies the Writer. Keep reading.','यह लिखने वाले का ज़िक्र है। आगे पढ़ें।','ਇਹ ਲਿਖਣ ਵਾਲੇ ਦਾ ਜ਼ਿਕਰ ਹੈ। ਅੱਗੇ ਪੜ੍ਹੋ।']]],
      reading:[['What does the last line here add?','यहाँ आख़िरी पंक्ति क्या जोड़ती है?','ਇੱਥੇ ਅਖ਼ੀਰਲੀ ਤੁਕ ਕੀ ਜੋੜਦੀ ਹੈ?'],'receive',
        ['other',['Another writer above the One','करतार से ऊपर और कोई लेखक','ਕਰਤਾਰ ਤੋਂ ਉੱਪਰ ਹੋਰ ਕੋਈ ਲਿਖਾਰੀ'],['Return to ਨਾਹਿ.','ਨਾਹਿ फिर देखें।','ਨਾਹਿ ਮੁੜ ਵੇਖੋ।']],
        ['receive',['Receiving according to the One’s command','करतार के हुक्म से पाना','ਕਰਤਾਰ ਦੇ ਹੁਕਮ ਨਾਲ ਪਾਉਣਾ'],['Read ਫੁਰਮਾਏ alongside ਪਾਹਿ.','ਫੁਰਮਾਏ और ਪਾਹਿ को जोड़ें।','ਫੁਰਮਾਏ ਤੇ ਪਾਹਿ ਨੂੰ ਜੋੜੋ।']]],
      recall:[['Can a family record tell us someone’s future from this passage?','इन पंक्तियों से परिवार का रजिस्टर किसी का भविष्य बता सकता है?','ਇਨ੍ਹਾਂ ਤੁਕਾਂ ਮੁਤਾਬਕ ਕੀ ਪਰਿਵਾਰ ਦਾ ਰਜਿਸਟਰ ਕਿਸੇ ਦਾ ਭਵਿੱਖ ਦੱਸ ਸਕਦਾ ਹੈ?'],'limit',
        ['limit',['The image gives us no method for prediction.','मिसाल में भविष्य जानने का तरीक़ा नहीं दिया।','ਮਿਸਾਲ ਵਿਚ ਭਵਿੱਖ ਜਾਣਨ ਦਾ ਢੰਗ ਨਹੀਂ ਦਿੱਤਾ।'],['Keep the written record and the image distinct.','रजिस्टर और लेख की छवि अलग रखें।','ਰਜਿਸਟਰ ਤੇ ਲੇਖ ਦੀ ਮਿਸਾਲ ਵੱਖ ਰੱਖੋ।']],
        ['record',['Yes, if the record is complete.','हाँ, अगर रजिस्टर पूरा है।','ਹਾਂ, ਜੇ ਰਜਿਸਟਰ ਪੂਰਾ ਹੈ।'],['A fuller record still has a human writer.','पूरा रजिस्टर भी इंसान ने लिखा है।','ਪੂਰਾ ਰਜਿਸਟਰ ਵੀ ਮਨੁੱਖ ਨੇ ਲਿਖਿਆ ਹੈ।']]],
      reflection:['Which comparison helped until it reached a limit?','कौन सी मिसाल एक हद तक मददगार रही?','ਕਿਹੜੀ ਮਿਸਾਲ ਇਕ ਹੱਦ ਤੱਕ ਸਹਾਈ ਹੋਈ?']
    })
  ]
};
