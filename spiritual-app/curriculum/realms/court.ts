import type { Objective } from '../../shared/v1';
import { study } from '../creation/study';

export const court:Objective = {
  id:'japji.34', order:34.5, passageId:'japji.34',
  lineIds:['jp.330','jp.331','jp.332','jp.333','jp.334','jp.335'],
  author:'Guru Nanak Dev Ji', ang:7, prerequisites:['japji.34.earth'],
  quote:`ਕਰਮੀ ਕਰਮੀ ਹੋਇ ਵੀਚਾਰੁ ॥
ਸਚਾ ਆਪਿ ਸਚਾ ਦਰਬਾਰੁ ॥
ਤਿਥੈ ਸੋਹਨਿ ਪੰਚ ਪਰਵਾਣੁ ॥
ਨਦਰੀ ਕਰਮਿ ਪਵੈ ਨੀਸਾਣੁ ॥
ਕਚ ਪਕਾਈ ਓਥੈ ਪਾਇ ॥
ਨਾਨਕ ਗਇਆ ਜਾਪੈ ਜਾਇ ॥੩੪॥`,
  variants:[
    ...study({
      stage:'child',
      title:['The badge and the job','बिल्ला और काम','ਬਿੱਲਾ ਤੇ ਕੰਮ'],
      goal:['Tell a title apart from an action.','नाम और काम का फ़र्क़ समझो।','ਨਾਂ ਤੇ ਕੰਮ ਦਾ ਫ਼ਰਕ ਸਮਝੋ।'],
      misconception:['A helper badge tells us everything a helper did.','मददगार का बिल्ला उसके सारे काम बताता है।','ਮਦਦਗਾਰ ਦਾ ਬਿੱਲਾ ਉਹਦੇ ਸਾਰੇ ਕੰਮ ਦੱਸਦਾ ਹੈ।'],
      scene:['Your badge says “plant helper”. Today you noticed a dry pot and gave it water. Which part of that story is something you did?','बिल्ले पर लिखा है “पौधों का साथी”। आज एक गमला सूखा देखा तो पानी दिया। इसमें तुम्हारा किया काम क्या है?','ਬਿੱਲੇ ਉੱਤੇ ਲਿਖਿਆ ਹੈ “ਬੂਟਿਆਂ ਦਾ ਸਾਥੀ”। ਅੱਜ ਇਕ ਗਮਲਾ ਸੁੱਕਾ ਵੇਖਿਆ ਤਾਂ ਪਾਣੀ ਦਿੱਤਾ। ਇਸ ਵਿਚ ਤੇਰਾ ਕੀਤਾ ਕੰਮ ਕੀ ਹੈ?'],
      explanation:['After telling us about so many living beings, Guru Nanak Dev Ji turns to what they do. Our actions matter in the true court of the One. Listen for a word that comes twice.','इतने जीवों की बात के बाद गुरु नानक देव जी उनके कामों पर आते हैं। करतार के सच्चे दरबार में हमारे काम देखे जाते हैं। जो शब्द दो बार आता है उसे सुनो।','ਏਨੇ ਜੀਆਂ ਦੀ ਗੱਲ ਪਿੱਛੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਉਨ੍ਹਾਂ ਦੇ ਕੰਮਾਂ ਵੱਲ ਆਉਂਦੇ ਹਨ। ਕਰਤਾਰ ਦੇ ਸੱਚੇ ਦਰਬਾਰ ਵਿਚ ਸਾਡੇ ਕੰਮ ਵੇਖੇ ਜਾਂਦੇ ਹਨ। ਜਿਹੜਾ ਸ਼ਬਦ ਦੋ ਵਾਰ ਆਉਂਦਾ ਹੈ ਉਹਨੂੰ ਸੁਣ।'],
      words:[['Which repeated word points to actions?','दो बार आया कौन सा शब्द कामों की ओर इशारा करता है?','ਦੋ ਵਾਰ ਆਇਆ ਕਿਹੜਾ ਸ਼ਬਦ ਕੰਮਾਂ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ?'],'actions',
        ['true','ਸਚਾ',['That word describes the One and the court.','यह करतार और दरबार की बात है।','ਇਹ ਕਰਤਾਰ ਤੇ ਦਰਬਾਰ ਦੀ ਗੱਲ ਹੈ।']],
        ['actions','ਕਰਮੀ ਕਰਮੀ',['Here we hear about deeds.','यहाँ किए हुए कामों की बात है।','ਇੱਥੇ ਕੀਤੇ ਹੋਏ ਕੰਮਾਂ ਦੀ ਗੱਲ ਹੈ।']]],
      application:[['What would you write under “What I did”?','“मैंने क्या किया” के नीचे क्या लिखोगे?','“ਮੈਂ ਕੀ ਕੀਤਾ” ਹੇਠ ਕੀ ਲਿਖੇਂਗਾ?'],'water',
        ['water',['I watered a dry pot.','सूखे गमले में पानी डाला।','ਸੁੱਕੇ ਗਮਲੇ ਵਿਚ ਪਾਣੀ ਪਾਇਆ।'],['That tells us your action.','इससे काम पता चला।','ਇਸ ਤੋਂ ਕੰਮ ਦਾ ਪਤਾ ਲੱਗਾ।']],
        ['title',['I am the plant helper.','मैं पौधों का साथी हूँ।','ਮੈਂ ਬੂਟਿਆਂ ਦਾ ਸਾਥੀ ਹਾਂ।'],['That tells us what the badge says.','यह बिल्ले पर लिखा है।','ਇਹ ਬਿੱਲੇ ਉੱਤੇ ਲਿਖਿਆ ਹੈ।']]],
      recall:[['A sign says “quiet corner”. What tells you what happened there?','तख़्ती पर लिखा है “शांत कोना”। वहाँ क्या हुआ, किससे पता चलेगा?','ਤਖ਼ਤੀ ਉੱਤੇ ਲਿਖਿਆ ਹੈ “ਸ਼ਾਂਤ ਖੂੰਜਾ”। ਉੱਥੇ ਕੀ ਹੋਇਆ, ਕਾਹਤੋਂ ਪਤਾ ਲੱਗੇਗਾ?'],'did',
        ['sign',['The name of the corner','कोने का नाम','ਖੂੰਜੇ ਦਾ ਨਾਂ'],['A sign tells us what to expect.','नाम से अंदाज़ा लगता है।','ਨਾਂ ਤੋਂ ਅੰਦਾਜ਼ਾ ਲੱਗਦਾ ਹੈ।']],
        ['did',['Someone read softly to a friend.','किसी ने दोस्त को धीमे से पढ़कर सुनाया।','ਕਿਸੇ ਨੇ ਦੋਸਤ ਨੂੰ ਹੌਲੀ ਜਿਹੀ ਪੜ੍ਹ ਕੇ ਸੁਣਾਇਆ।'],['Now we know a deed.','अब एक काम पता चला।','ਹੁਣ ਇਕ ਕੰਮ ਦਾ ਪਤਾ ਲੱਗਾ।']]],
      reflection:['What did you do today that a badge could never show?','आज ऐसा क्या किया जो बिल्ले पर नहीं दिखेगा?','ਅੱਜ ਅਜਿਹਾ ਕੀ ਕੀਤਾ ਜੋ ਬਿੱਲੇ ਉੱਤੇ ਨਹੀਂ ਦਿਸੇਗਾ?']
    }),
    ...study({
      stage:'teen',
      title:['A clip that ends too early','वीडियो जो जल्दी रुक गया','ਵੀਡੀਓ ਜੋ ਛੇਤੀ ਰੁਕ ਗਈ'],
      goal:['Distinguish noticing an action from passing a final judgement.','कोई काम देखने और आख़िरी फ़ैसला देने का फ़र्क़ समझो।','ਕੋਈ ਕੰਮ ਵੇਖਣ ਤੇ ਅਖ਼ੀਰਲਾ ਫ਼ੈਸਲਾ ਦੇਣ ਦਾ ਫ਼ਰਕ ਸਮਝੋ।'],
      misconception:['Seeing one deed lets me decide what someone is worth.','एक काम देखकर इंसान की क़ीमत तय कर सकते हैं।','ਇਕ ਕੰਮ ਵੇਖ ਕੇ ਬੰਦੇ ਦੀ ਕਦਰ ਮਿੱਥ ਸਕਦੇ ਹਾਂ।'],
      scene:['A clip shows your teammate leaving a messy table. It stops before she comes back with a cloth. The group chat is already calling her selfish.','वीडियो में साथी गंदी मेज़ छोड़कर चली गई। उसके कपड़ा लेकर लौटने से पहले वीडियो ख़त्म। ग्रुप में लोग उसे स्वार्थी बता रहे हैं।','ਵੀਡੀਓ ਵਿਚ ਸਾਥਣ ਗੰਦਾ ਮੇਜ਼ ਛੱਡ ਕੇ ਚਲੀ ਗਈ। ਉਹਦੇ ਕੱਪੜਾ ਲੈ ਕੇ ਮੁੜਨ ਤੋਂ ਪਹਿਲਾਂ ਵੀਡੀਓ ਮੁੱਕ ਗਈ। ਗਰੁੱਪ ਵਿਚ ਲੋਕ ਉਹਨੂੰ ਮਤਲਬੀ ਆਖ ਰਹੇ ਹਨ।'],
      explanation:['Guru Nanak Dev Ji speaks of actions considered in the true court. Near the end the image of raw and ripe points to what is known there. A class chat has only a piece of the story.','गुरु नानक देव जी सच्चे दरबार में कामों पर विचार की बात करते हैं। अंत में कच्चे और पक्के का फ़र्क़ वहाँ पता चलने की बात है। क्लास के ग्रुप के पास कहानी का एक हिस्सा है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸੱਚੇ ਦਰਬਾਰ ਵਿਚ ਕੰਮਾਂ ਦੀ ਵਿਚਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਅੰਤ ਵਿਚ ਕੱਚੇ ਤੇ ਪੱਕੇ ਦਾ ਫ਼ਰਕ ਉੱਥੇ ਪਤਾ ਲੱਗਣ ਦੀ ਗੱਲ ਹੈ। ਜਮਾਤ ਦੇ ਗਰੁੱਪ ਕੋਲ ਕਹਾਣੀ ਦਾ ਇਕ ਹਿੱਸਾ ਹੈ।'],
      words:[['Which word tells us “there”?','“वहाँ” के लिए कौन सा शब्द है?','“ਉੱਥੇ” ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਹੈ?'],'there',
        ['there','ਓਥੈ',['Look beside ਕਚ ਪਕਾਈ.','ਕਚ ਪਕਾਈ के पास देखो।','ਕਚ ਪਕਾਈ ਦੇ ਨਾਲ ਵੇਖੋ।']],
        ['mark','ਨੀਸਾਣੁ',['This names a mark.','यह निशान की बात है।','ਇਹ ਨਿਸ਼ਾਨ ਦੀ ਗੱਲ ਹੈ।']]],
      application:[['You saw her return. Which reply adds the missing fact?','तुमने उसे लौटते देखा। कौन सा जवाब छूटी बात जोड़ता है?','ਤੂੰ ਉਹਨੂੰ ਮੁੜਦਿਆਂ ਵੇਖਿਆ। ਕਿਹੜਾ ਜਵਾਬ ਖੁੰਝੀ ਗੱਲ ਜੋੜਦਾ ਹੈ?'],'return',
        ['praise',['“She’s the kindest person in school.”','“वह स्कूल में सबसे दयालु है।”','“ਉਹ ਸਕੂਲ ਵਿਚ ਸਭ ਤੋਂ ਦਿਆਲੂ ਹੈ।”'],['It defends her but makes another sweeping judgement.','बचाव तो किया पर फिर पूरे इंसान पर फ़ैसला दे दिया।','ਬਚਾਅ ਕੀਤਾ ਪਰ ਫਿਰ ਪੂਰੇ ਬੰਦੇ ਬਾਰੇ ਫ਼ੈਸਲਾ ਦੇ ਦਿੱਤਾ।']],
        ['return',['“She came straight back with a cloth. The clip stops early.”','“वह तुरंत कपड़ा लेकर लौटी। वीडियो पहले ख़त्म हो गया।”','“ਉਹ ਝੱਟ ਕੱਪੜਾ ਲੈ ਕੇ ਮੁੜੀ। ਵੀਡੀਓ ਪਹਿਲਾਂ ਮੁੱਕ ਗਈ।”'],['You can correct the record without ranking anyone.','बिना दर्जा दिए सही बात बताई।','ਦਰਜਾ ਦਿੱਤੇ ਬਿਨਾਂ ਸਹੀ ਗੱਲ ਦੱਸੀ।']]],
      recall:[['A teammate made a costly mistake. What can a replay establish?','साथी की एक ग़लती भारी पड़ी। दोबारा वीडियो से क्या पता चलेगा?','ਸਾਥੀ ਦੀ ਇਕ ਗ਼ਲਤੀ ਮਹਿੰਗੀ ਪਈ। ਮੁੜ ਵੀਡੀਓ ਤੋਂ ਕੀ ਪਤਾ ਲੱਗੇਗਾ?'],'move',
        ['move',['The move that was missed','कौन सी चाल छूटी','ਕਿਹੜੀ ਚਾਲ ਖੁੰਝੀ'],['We can examine a specific action.','एक काम की जाँच हो सकती है।','ਇਕ ਕੰਮ ਪਰਖ ਸਕਦੇ ਹਾਂ।']],
        ['worth',['Their whole worth as a person','इंसान के तौर पर उनकी पूरी क़ीमत','ਬੰਦੇ ਵਜੋਂ ਉਹਦੀ ਪੂਰੀ ਕਦਰ'],['Remember where the pauri locates the true court.','याद करो, सच्चा दरबार किसका है।','ਚੇਤੇ ਕਰੋ, ਸੱਚਾ ਦਰਬਾਰ ਕਿਹਦਾ ਹੈ।']]],
      reflection:['What would you want to know before commenting?','टिप्पणी से पहले क्या जानना चाहोगे?','ਟਿੱਪਣੀ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਜਾਣਨਾ ਚਾਹੋਗੇ?']
    }),
    ...study({
      stage:'young',
      title:['Similar words, different company','मिलते शब्द, अलग संगत','ਮਿਲਦੇ ਸ਼ਬਦ, ਵੱਖਰੀ ਸੰਗਤ'],
      goal:['Use neighbouring words to read ਕਰਮੀ and ਕਰਮਿ.','आसपास के शब्दों की मदद से ਕਰਮੀ और ਕਰਮਿ पढ़ें।','ਨਾਲ ਦੇ ਸ਼ਬਦਾਂ ਤੋਂ ਕਰਮੀ ਤੇ ਕਰਮਿ ਪੜ੍ਹੋ।'],
      misconception:['Similar spelling makes both expressions refer only to deeds.','मिलती वर्तनी से दोनों जगह केवल कर्म का अर्थ निकलता है।','ਮਿਲਦੇ ਜੋੜਾਂ ਕਰਕੇ ਦੋਵੇਂ ਥਾਂ ਸਿਰਫ਼ ਕੰਮਾਂ ਦਾ ਭਾਵ ਹੈ।'],
      scene:['Your study notes use one colour for every mention of deeds. Should you colour ਕਰਮਿ beside ਨਦਰੀ the same way?','नोट्स में हर जगह कर्मों के लिए एक रंग रखा। क्या ਨਦਰੀ के साथ ਕਰਮਿ को भी उसी रंग से भरें?','ਕਾਪੀ ਵਿਚ ਕੀਤੇ ਕੰਮਾਂ ਲਈ ਇਕ ਰੰਗ ਰੱਖਿਆ। ਕੀ ਨਦਰੀ ਨਾਲ ਕਰਮਿ ਨੂੰ ਵੀ ਉਹੀ ਰੰਗ ਦੇਈਏ?'],
      explanation:['In this reading ਕਰਮੀ ਕਰਮੀ points to deeds considered in the true court. Later ਨਦਰੀ ਕਰਮਿ links the mark to grace. The neighbouring words keep both responsibility and gift in view.','इस समझ में ਕਰਮੀ ਕਰਮੀ सच्चे दरबार में कर्मों के विचार की ओर ले जाता है। आगे ਨਦਰੀ ਕਰਮਿ से निशान मेहर से जुड़ता है। पास के शब्दों से ज़िम्मेदारी और बख़्शिश दोनों दिखती हैं।','ਇਸ ਸਮਝ ਅਨੁਸਾਰ ਕਰਮੀ ਕਰਮੀ ਸੱਚੇ ਦਰਬਾਰ ਵਿਚ ਕੀਤੇ ਕੰਮਾਂ ਦੀ ਵਿਚਾਰ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ। ਅੱਗੇ ਨਦਰੀ ਕਰਮਿ ਨਾਲ ਨਿਸ਼ਾਨ ਮਿਹਰ ਨਾਲ ਜੁੜਦਾ ਹੈ। ਨਾਲ ਦੇ ਸ਼ਬਦਾਂ ਤੋਂ ਜ਼ਿੰਮੇਵਾਰੀ ਤੇ ਬਖ਼ਸ਼ਸ਼ ਦੋਵੇਂ ਦਿਸਦੀਆਂ ਹਨ।'],
      words:[['Which phrase belongs beside a note about grace?','मेहर के बारे में किसके पास लिखेंगे?','ਮਿਹਰ ਬਾਰੇ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਕੋਲ ਲਿਖੋਗੇ?'],'grace',
        ['deeds','ਕਰਮੀ ਕਰਮੀ',['Read this pair with ਹੋਇ ਵੀਚਾਰੁ.','इसे ਹੋਇ ਵੀਚਾਰੁ से जोड़ें।','ਇਸ ਜੋੜੀ ਨੂੰ ਹੋਇ ਵੀਚਾਰੁ ਨਾਲ ਜੋੜੋ।']],
        ['grace','ਨਦਰੀ ਕਰਮਿ',['ਨਦਰੀ helps locate the gift.','ਨਦਰੀ से बख़्शिश का सुराग मिला।','ਨਦਰੀ ਤੋਂ ਬਖ਼ਸ਼ਸ਼ ਦਾ ਇਸ਼ਾਰਾ ਮਿਲਿਆ।']]],
      reading:[['Which note preserves both lines?','किस नोट में दोनों पंक्तियों की बात है?','ਕਿਹੜੀ ਲਿਖਤ ਵਿਚ ਦੋਵਾਂ ਤੁਕਾਂ ਦੀ ਗੱਲ ਹੈ?'],'both',
        ['both',['Deeds are considered. The mark comes through grace.','कर्मों का विचार होता है। निशान मेहर से मिलता है।','ਕਰਮਾਂ ਦੀ ਵਿਚਾਰ ਹੁੰਦੀ ਹੈ। ਨਿਸ਼ਾਨ ਮਿਹਰ ਨਾਲ ਮਿਲਦਾ ਹੈ।'],['The two contexts stay distinct.','दोनों संदर्भ साफ़ रहे।','ਦੋਵੇਂ ਪ੍ਰਸੰਗ ਸਾਫ਼ ਰਹੇ।']],
        ['score',['The mark equals a total of deeds.','निशान कर्मों का कुल जोड़ है।','ਨਿਸ਼ਾਨ ਕੰਮਾਂ ਦਾ ਕੁੱਲ ਜੋੜ ਹੈ।'],['A sum misses ਨਦਰੀ.','जोड़ में ਨਦਰੀ छूट गया।','ਜੋੜ ਵਿਚ ਨਦਰੀ ਰਹਿ ਗਿਆ।']],
        ['erase',['Grace means deeds are never considered.','मेहर है तो कर्मों का विचार ही नहीं होता।','ਮਿਹਰ ਹੈ ਤਾਂ ਕੰਮਾਂ ਦੀ ਵਿਚਾਰ ਹੀ ਨਹੀਂ ਹੁੰਦੀ।'],['Return to the opening pair.','शुरू की जोड़ी फिर पढ़ें।','ਮੁੱਢਲੀ ਜੋੜੀ ਮੁੜ ਪੜ੍ਹੋ।']]],
      recall:[['A glossary gives one definition per spelling. What else helps with this pair?','शब्दावली में हर शब्द का एक अर्थ है। इस जोड़ी में और क्या मदद करेगा?','ਸ਼ਬਦਾਵਲੀ ਵਿਚ ਹਰ ਸ਼ਬਦ ਦਾ ਇਕ ਅਰਥ ਹੈ। ਇਸ ਜੋੜੀ ਲਈ ਹੋਰ ਕੀ ਮਦਦ ਕਰੇਗਾ?'],'context',
        ['length',['Apply the first meaning to every similar word.','पहला अर्थ हर मिलते-जुलते शब्द पर लगा दें।','ਪਹਿਲਾ ਅਰਥ ਹਰ ਮਿਲਦੇ ਸ਼ਬਦ ਲਈ ਵਰਤੀਏ।'],['That would hide the role of grace.','इससे मेहर की बात छूट जाएगी।','ਇਸ ਤੋਂ ਮਿਹਰ ਦੀ ਗੱਲ ਖੁੰਝ ਜਾਵੇਗੀ।']],
        ['context',['Read each phrase with its neighbours.','दोनों के आगे-पीछे के शब्द पढ़ें।','ਦੋਵਾਂ ਦੇ ਅੱਗੇ ਪਿੱਛੇ ਦੇ ਸ਼ਬਦ ਪੜ੍ਹੀਏ।'],['Look for ਵੀਚਾਰੁ and ਨਦਰੀ.','ਵੀਚਾਰੁ और ਨਦਰੀ देखें।','ਵੀਚਾਰੁ ਤੇ ਨਦਰੀ ਵੇਖੋ।']]],
      reflection:['Which words would you keep together in your notes?','नोट्स में कौन से शब्द साथ रखेंगे?','ਕਾਪੀ ਵਿਚ ਕਿਹੜੇ ਸ਼ਬਦ ਇਕੱਠੇ ਰੱਖੋਗੇ?']
    }),
    ...study({
      stage:'adult',
      title:['The small mark at the end','अंत की छोटी सी मात्रा','ਅਖ਼ੀਰਲੀ ਨਿੱਕੀ ਜਿਹੀ ਮਾਤਰਾ'],
      goal:['Connect the returning ਪੰਚ with the true court and grace.','फिर आए ਪੰਚ को सच्चे दरबार और मेहर से जोड़ें।','ਮੁੜ ਆਏ ਪੰਚ ਨੂੰ ਸੱਚੇ ਦਰਬਾਰ ਤੇ ਮਿਹਰ ਨਾਲ ਜੋੜੋ।'],
      misconception:['A returning expression must look identical both times.','दोबारा आने वाले शब्द दोनों जगह बिल्कुल एक जैसे लिखे होंगे।','ਮੁੜ ਆਏ ਸ਼ਬਦ ਦੋਵੇਂ ਥਾਂ ਐਨ ਇਕੋ ਤਰ੍ਹਾਂ ਲਿਖੇ ਹੋਣਗੇ।'],
      scene:['You are checking large-print notes for a family reading. In pauri 16 the first line has ਪੰਚ ਪਰਵਾਣ. A relative asks why the familiar phrase looks slightly different here.','परिवार के लिए बड़े अक्षरों में लिखे नोट्स जाँच रहे हैं। पौड़ी १६ की पहली पंक्ति में ਪੰਚ ਪਰਵਾਣ है। कोई पूछता है कि यहाँ वही शब्द थोड़े अलग क्यों दिखते हैं।','ਪਰਿਵਾਰ ਲਈ ਮੋਟੇ ਅੱਖਰਾਂ ਵਿਚ ਲਿਖੇ ਨੋਟ ਪਰਖ ਰਹੇ ਹੋ। ਪਉੜੀ ੧੬ ਦੀ ਪਹਿਲੀ ਤੁਕ ਵਿਚ ਪੰਚ ਪਰਵਾਣ ਹੈ। ਕੋਈ ਪੁੱਛਦਾ ਹੈ ਕਿ ਇੱਥੇ ਉਹੀ ਸ਼ਬਦ ਰਤਾ ਵੱਖਰੇ ਕਿਉਂ ਦਿਸਦੇ ਹਨ।'],
      explanation:['The ਪੰਚ from pauri 16 appear again. Here they shine in the true court. The mark comes through grace, and the closing words locate the discernment of raw and ripe there.','पौड़ी १६ के ਪੰਚ फिर आते हैं। यहाँ वे सच्चे दरबार में शोभते हैं। निशान मेहर से मिलता है और अंत में कच्चे-पक्के की पहचान वहीं होती है।','ਪਉੜੀ ੧੬ ਦੇ ਪੰਚ ਮੁੜ ਆਉਂਦੇ ਹਨ। ਇੱਥੇ ਉਹ ਸੱਚੇ ਦਰਬਾਰ ਵਿਚ ਸੋਭਦੇ ਹਨ। ਨਿਸ਼ਾਨ ਮਿਹਰ ਨਾਲ ਮਿਲਦਾ ਹੈ ਤੇ ਅੰਤ ਵਿਚ ਕੱਚੇ ਪੱਕੇ ਦੀ ਪਛਾਣ ਉੱਥੇ ਹੁੰਦੀ ਹੈ।'],
      words:[['Where is the repeated group named?','पहले आए जनों का ज़िक्र कहाँ है?','ਪਹਿਲਾਂ ਆਏ ਜਣਿਆਂ ਦਾ ਜ਼ਿਕਰ ਕਿੱਥੇ ਹੈ?'],'group',
        ['group','ਪੰਚ ਪਰਵਾਣੁ',['Compare the opening of pauri 16.','पौड़ी १६ की शुरुआत से मिलाएँ।','ਪਉੜੀ ੧੬ ਦੇ ਮੁੱਢ ਨਾਲ ਮਿਲਾਓ।']],
        ['court','ਸਚਾ ਦਰਬਾਰੁ',['This identifies the court itself.','यह दरबार की पहचान है।','ਇਹ ਦਰਬਾਰ ਦੀ ਪਛਾਣ ਹੈ।']]],
      application:[['How can you preserve the wording of both passages?','दोनों जगह के मूल शब्द कैसे सँभालेंगे?','ਦੋਵੇਂ ਥਾਵਾਂ ਦੇ ਮੂਲ ਸ਼ਬਦ ਕਿਵੇਂ ਸਾਂਭੋਗੇ?'],'preserve',
        ['mark',['Use the spelling from pauri 16 in both places.','दोनों जगह पौड़ी १६ वाली वर्तनी रखें।','ਦੋਵੇਂ ਥਾਂ ਪਉੜੀ ੧੬ ਵਾਲੇ ਜੋੜ ਰੱਖੀਏ।'],['The group returns but the final vowel mark differs.','संदर्भ उन्हीं लोगों का है पर आख़िरी मात्रा अलग है।','ਗੱਲ ਉਨ੍ਹਾਂ ਹੀ ਜਣਿਆਂ ਦੀ ਹੈ ਪਰ ਅੰਤਲੀ ਮਾਤਰਾ ਵੱਖ ਹੈ।']],
        ['preserve',['Keep the final vowel mark of ਪਰਵਾਣੁ here and leave pauri 16 as it stands.','यहाँ ਪਰਵਾਣੁ की आख़िरी मात्रा रखें और पौड़ी १६ वैसी ही रहने दें।','ਇੱਥੇ ਪਰਵਾਣੁ ਦਾ ਅੰਤਲਾ ਔਂਕੜ ਰੱਖੀਏ ਤੇ ਪਉੜੀ ੧੬ ਜਿਵੇਂ ਹੈ ਰਹਿਣ ਦੇਈਏ।'],['Look closely at the end of ਪਰਵਾਣੁ in this line.','इस पंक्ति में ਪਰਵਾਣੁ का आख़िरी अक्षर देखें।','ਇਸ ਤੁਕ ਵਿਚ ਪਰਵਾਣੁ ਦਾ ਅਖ਼ੀਰਲਾ ਅੱਖਰ ਵੇਖੋ।']]],
      recall:[['At a reunion someone asks who has truly matured. Where do these lines place the final discernment?','पुनर्मिलन में किसी ने पूछा कि सचमुच कौन परिपक्व हुआ। पंक्तियों में अंतिम परख कहाँ है?','ਮਿਲਣੀ ਵਿਚ ਕਿਸੇ ਨੇ ਪੁੱਛਿਆ ਕਿ ਸੱਚਮੁੱਚ ਕੌਣ ਪੱਕਾ ਹੋਇਆ। ਤੁਕਾਂ ਵਿਚ ਅੰਤਲੀ ਪਰਖ ਕਿੱਥੇ ਹੈ?'],'there',
        ['there',['In the true court','सच्चे दरबार में','ਸੱਚੇ ਦਰਬਾਰ ਵਿਚ'],['Read ਓਥੈ with ਦਰਬਾਰੁ.','ਓਥੈ को ਦਰਬਾਰੁ से जोड़ें।','ਓਥੈ ਨੂੰ ਦਰਬਾਰੁ ਨਾਲ ਜੋੜੋ।']],
        ['peers',['Among those who have known us longest','सबसे पुराने परिचितों में','ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਜਾਣਕਾਰਾਂ ਵਿਚ'],['Long acquaintance still gives a partial view.','पुरानी जान-पहचान से भी पूरी बात नहीं दिखती।','ਪੁਰਾਣੀ ਜਾਣ ਪਛਾਣ ਤੋਂ ਵੀ ਪੂਰੀ ਗੱਲ ਨਹੀਂ ਦਿਸਦੀ।']]],
      reflection:['Which repeated phrase would you like to compare next?','अब किन दोहराए गए शब्दों को मिलाकर देखना चाहेंगे?','ਅੱਗੇ ਕਿਹੜੇ ਮੁੜਦੇ ਸ਼ਬਦ ਮਿਲਾ ਕੇ ਵੇਖਣਾ ਚਾਹੋਗੇ?']
    })
  ]
};
