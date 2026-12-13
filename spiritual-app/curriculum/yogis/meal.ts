import type { Objective } from '../../shared/v1';
import { study } from '../creation/study';

export const meal:Objective = {
  id:'japji.29', order:29, passageId:'japji.29',
  lineIds:['jp.295','jp.296','jp.297','jp.298','jp.299'],
  author:'Guru Nanak Dev Ji', ang:6, prerequisites:['japji.28.salute'],
  quote:`ਭੁਗਤਿ ਗਿਆਨੁ ਦਇਆ ਭੰਡਾਰਣਿ ਘਟਿ ਘਟਿ ਵਾਜਹਿ ਨਾਦ ॥
ਆਪਿ ਨਾਥੁ ਨਾਥੀ ਸਭ ਜਾ ਕੀ ਰਿਧਿ ਸਿਧਿ ਅਵਰਾ ਸਾਦ ॥
ਸੰਜੋਗੁ ਵਿਜੋਗੁ ਦੁਇ ਕਾਰ ਚਲਾਵਹਿ ਲੇਖੇ ਆਵਹਿ ਭਾਗ ॥
ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥
ਆਦਿ ਅਨੀਲੁ ਅਨਾਦਿ ਅਨਾਹਤਿ ਜੁਗੁ ਜੁਗੁ ਏਕੋ ਵੇਸੁ ॥੨੯॥`,
  variants:[
    ...study({
      stage:'child',
      title:['What goes in the bowl?','कटोरे में क्या डालूँ?','ਕੌਲੀ ਵਿਚ ਕੀ ਪਾਵਾਂ?'],
      goal:['Find the food in the picture made of words.','शब्दों की तस्वीर में भोजन ढूँढ़ो।','ਸ਼ਬਦਾਂ ਦੀ ਤਸਵੀਰ ਵਿਚ ਭੋਜਨ ਲੱਭੋ।'],
      misconception:['This line gives us a recipe.','यह पंक्ति खाना बनाने का तरीक़ा बताती है।','ਇਹ ਤੁਕ ਖਾਣਾ ਬਣਾਉਣ ਦਾ ਢੰਗ ਦੱਸਦੀ ਹੈ।'],
      scene:['You draw a bowl and someone serving food. You have two labels left, “wisdom” and “kindness”. Which one goes where?','तुमने कटोरा और खाना परोसता एक इंसान बनाया। दो पर्चियाँ बचीं, “ज्ञान” और “दया”। कहाँ लगाओगे?','ਤੂੰ ਇਕ ਕੌਲੀ ਤੇ ਭੋਜਨ ਵਰਤਾਉਂਦਾ ਇਕ ਜਣਾ ਬਣਾਇਆ। ਦੋ ਪਰਚੀਆਂ ਬਚੀਆਂ, “ਗਿਆਨ” ਤੇ “ਦਇਆ”। ਕਿੱਥੇ ਲਾਵੇਂਗਾ?'],
      explanation:['In the meal Guru Nanak Dev Ji pictures for the yogis, spiritual wisdom is the food. Compassion is the one who serves it. Think of someone helping you understand something hard.','गुरु नानक देव जी योगियों के लिए एक भोजन की तस्वीर बनाते हैं। आत्मज्ञान भोजन है। दया उसे परोसती है। याद करो किसने तुम्हें कोई मुश्किल बात समझाई थी।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਜੋਗੀਆਂ ਲਈ ਇਕ ਭੋਜਨ ਦੀ ਤਸਵੀਰ ਬਣਾਉਂਦੇ ਹਨ। ਆਤਮਕ ਗਿਆਨ ਭੋਜਨ ਹੈ। ਦਇਆ ਇਸ ਨੂੰ ਵਰਤਾਉਂਦੀ ਹੈ। ਚੇਤੇ ਕਰ ਕਿਸ ਨੇ ਤੈਨੂੰ ਕੋਈ ਔਖੀ ਗੱਲ ਸਮਝਾਈ ਸੀ।'],
      words:[['Which word for wisdom belongs on the bowl?','कटोरे पर ज्ञान के लिए क्या लगाओगे?','ਕੌਲੀ ਉੱਤੇ ਗਿਆਨ ਲਈ ਕੀ ਲਾਵੇਂਗਾ?'],'wisdom',
        ['wisdom','ਗਿਆਨੁ',['It comes right after ਭੁਗਤਿ, the food.','यह ਭੁਗਤਿ यानी भोजन के ठीक बाद है।','ਇਹ ਭੁਗਤਿ ਯਾਨੀ ਭੋਜਨ ਦੇ ਐਨ ਪਿੱਛੇ ਹੈ।']],
        ['kind','ਦਇਆ',['Save this for the one serving.','इसे परोसने वाले के लिए रखो।','ਇਹ ਵਰਤਾਉਣ ਵਾਲੇ ਲਈ ਰੱਖ।']]],
      reading:[['Who gets the other label?','दूसरी पर्ची किसे मिलेगी?','ਦੂਜੀ ਪਰਚੀ ਕਿਸ ਨੂੰ ਮਿਲੇਗੀ?'],'server',
        ['guest',['The person waiting to eat','खाने की राह देख रहे व्यक्ति को','ਖਾਣ ਦੀ ਉਡੀਕ ਕਰਦੇ ਜਣੇ ਨੂੰ'],['That person will receive the food.','उसे खाना मिलेगा।','ਉਹਨੂੰ ਖਾਣਾ ਮਿਲੇਗਾ।']],
        ['server',['The one serving','परोसने वाले को','ਵਰਤਾਉਣ ਵਾਲੇ ਨੂੰ'],['ਦਇਆ ਭੰਡਾਰਣਿ gives compassion that job.','ਦਇਆ ਭੰਡਾਰਣਿ में दया को यह काम मिला।','ਦਇਆ ਭੰਡਾਰਣਿ ਵਿਚ ਇਹ ਕੰਮ ਦਇਆ ਨੂੰ ਮਿਲਿਆ।']]],
      recall:[['Grandpa shows you a knot. Which part sounds like compassion serving?','दादा जी ने गाँठ लगाना सिखाया। दया कहाँ दिखी?','ਦਾਦਾ ਜੀ ਨੇ ਗੰਢ ਪਾਉਣੀ ਸਿਖਾਈ। ਦਇਆ ਕਿੱਥੇ ਦਿੱਸੀ?'],'slow',
        ['slow',['He saw me struggle and slowed down.','मेरी मुश्किल देखकर धीरे-धीरे दिखाया।','ਮੇਰੀ ਔਖ ਵੇਖ ਕੇ ਹੌਲੀ ਹੌਲੀ ਵਿਖਾਇਆ।'],['He noticed what you needed.','उन्होंने तुम्हारी ज़रूरत देखी।','ਉਨ੍ਹਾਂ ਤੇਰੀ ਲੋੜ ਪਛਾਣੀ।']],
        ['knot',['He knew three knots.','उन्हें तीन गाँठें आती थीं।','ਉਨ੍ਹਾਂ ਨੂੰ ਤਿੰਨ ਗੰਢਾਂ ਆਉਂਦੀਆਂ ਸਨ।'],['That tells us what he knew.','इससे उनके ज्ञान का पता चला।','ਇਸ ਤੋਂ ਉਨ੍ਹਾਂ ਦੇ ਗਿਆਨ ਦਾ ਪਤਾ ਲੱਗਾ।']]],
      reflection:['Who helped you learn at your own pace?','किसने तुम्हें आराम से सीखने का समय दिया?','ਕਿਸ ਨੇ ਤੈਨੂੰ ਆਰਾਮ ਨਾਲ ਸਿੱਖਣ ਦਾ ਸਮਾਂ ਦਿੱਤਾ?']
    }),
    ...study({
      stage:'teen',
      title:['A diagram in the group chat','ग्रुप में एक चित्र','ਗਰੁੱਪ ਵਿਚ ਇਕ ਚਿੱਤਰ'],
      goal:['Distinguish knowing something from sharing it with care.','जानने और ध्यान से समझाने का फ़र्क़ देखो।','ਜਾਣਨ ਤੇ ਖ਼ਿਆਲ ਨਾਲ ਸਮਝਾਉਣ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।'],
      misconception:['More information always means more help.','ज़्यादा जानकारी हमेशा ज़्यादा मदद है।','ਵੱਧ ਜਾਣਕਾਰੀ ਹਮੇਸ਼ਾ ਵੱਧ ਮਦਦ ਹੈ।'],
      scene:['A classmate asks how the water cycle works. You have six diagrams ready. Then a private message comes. “I still don’t get the first arrow.”','साथी ने पूछा, “जल चक्र कैसे चलता है?” तुम्हारे पास छह चित्र हैं। तभी अलग से संदेश आया, “पहला तीर ही समझ नहीं आया।”','ਸਾਥੀ ਨੇ ਪੁੱਛਿਆ, “ਪਾਣੀ ਦਾ ਚੱਕਰ ਕਿਵੇਂ ਚੱਲਦਾ ਹੈ?” ਤੇਰੇ ਕੋਲ ਛੇ ਚਿੱਤਰ ਹਨ। ਵੱਖਰਾ ਸੁਨੇਹਾ ਆਇਆ, “ਪਹਿਲਾ ਤੀਰ ਹੀ ਸਮਝ ਨਹੀਂ ਆਇਆ।”'],
      explanation:['Guru Nanak Dev Ji gives compassion an active part in the meal of wisdom. Notice how the food is served. The classroom is one way to explore that image.','गुरु नानक देव जी ज्ञान के भोजन में दया को परोसने का काम देते हैं। ध्यान दो कि भोजन कैसे मिलता है। कक्षा की बात इस छवि को समझने का एक तरीक़ा है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਗਿਆਨ ਦੇ ਭੋਜਨ ਵਿਚ ਦਇਆ ਨੂੰ ਵਰਤਾਉਣ ਦਾ ਕੰਮ ਦਿੰਦੇ ਹਨ। ਵੇਖੋ ਕਿ ਭੋਜਨ ਕਿਵੇਂ ਮਿਲਦਾ ਹੈ। ਜਮਾਤ ਦੀ ਗੱਲ ਇਹ ਮਿਸਾਲ ਸਮਝਣ ਦਾ ਇਕ ਢੰਗ ਹੈ।'],
      words:[['Which words give compassion a role?','किन शब्दों में दया को काम मिला?','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿਚ ਦਇਆ ਨੂੰ ਕੰਮ ਮਿਲਿਆ?'],'serve',
        ['meal','ਭੁਗਤਿ ਗਿਆਨੁ',['These tell us what is served.','ये बताते हैं कि परोसा क्या गया।','ਇਹ ਦੱਸਦੇ ਹਨ ਕਿ ਵਰਤਾਇਆ ਕੀ ਗਿਆ।']],
        ['serve','ਦਇਆ ਭੰਡਾਰਣਿ',['Now we know who serves.','अब पता चला कौन परोसता है।','ਹੁਣ ਪਤਾ ਲੱਗਾ ਕੌਣ ਵਰਤਾਉਂਦਾ ਹੈ।']]],
      application:[['You have a few minutes. Which reply fits the message most closely?','कुछ मिनट हैं। कौन सा जवाब उसकी बात पर सबसे ज़्यादा ध्यान देता है?','ਕੁਝ ਮਿੰਟ ਹਨ। ਕਿਹੜਾ ਜਵਾਬ ਉਹਦੀ ਗੱਲ ਵੱਲ ਵੱਧ ਧਿਆਨ ਦਿੰਦਾ ਹੈ?'],'arrow',
        ['arrow',['“That arrow starts at the puddle. Want to follow it together?”','“वह तीर पानी के गड्ढे से शुरू है। साथ में देखें कहाँ जाता है?”','“ਉਹ ਤੀਰ ਪਾਣੀ ਦੇ ਟੋਏ ਤੋਂ ਤੁਰਦਾ ਹੈ। ਰਲ ਕੇ ਵੇਖੀਏ ਕਿੱਧਰ ਜਾਂਦਾ ਹੈ?”'],['You start where your friend got stuck.','तुम वहीं से शुरू हुए जहाँ साथी अटका था।','ਤੂੰ ਉੱਥੋਂ ਸ਼ੁਰੂ ਕੀਤਾ ਜਿੱਥੇ ਸਾਥੀ ਅਟਕਿਆ ਸੀ।']],
        ['send',['“Here are all six diagrams. Pick the clearest one.”','“ये छह चित्र हैं। जो सबसे साफ़ लगे चुन लो।”','“ਇਹ ਛੇ ਚਿੱਤਰ ਹਨ। ਜਿਹੜਾ ਸਭ ਤੋਂ ਸਾਫ਼ ਲੱਗੇ ਚੁਣ ਲੈ।”'],['More choices can help later. The first arrow still needs explaining.','आगे विकल्प काम आएँगे। पहला तीर अभी समझाना बाक़ी है।','ਅੱਗੇ ਚੋਣ ਕੰਮ ਆਵੇਗੀ। ਪਹਿਲਾ ਤੀਰ ਅਜੇ ਸਮਝਾਉਣਾ ਬਾਕੀ ਹੈ।']]],
      recall:[['A new drummer loses the beat. What adds care to a demonstration?','नए ढोलिए की ताल छूटी। सिखाते समय ख़याल कैसे रखोगे?','ਨਵੇਂ ਢੋਲੀ ਦੀ ਤਾਲ ਖੁੰਝੀ। ਸਿਖਾਉਂਦਿਆਂ ਖ਼ਿਆਲ ਕਿਵੇਂ ਰੱਖੇਂਗਾ?'],'pace',
        ['solo',['Play your longest solo.','अपना सबसे लंबा टुकड़ा बजाऊँ।','ਆਪਣਾ ਸਭ ਤੋਂ ਲੰਮਾ ਟੁਕੜਾ ਵਜਾਵਾਂ।'],['That may show your skill.','इससे तुम्हारा हुनर दिखेगा।','ਇਸ ਤੋਂ ਤੇਰਾ ਹੁਨਰ ਦਿਸੇਗਾ।']],
        ['pace',['Ask which speed helps and play it again.','रफ़्तार पूछकर फिर बजाऊँ।','ਰਫ਼ਤਾਰ ਪੁੱਛ ਕੇ ਮੁੜ ਵਜਾਵਾਂ।'],['The learner shapes how you share.','सीखने वाले की ज़रूरत से तरीक़ा बदला।','ਸਿੱਖਣ ਵਾਲੇ ਦੀ ਲੋੜ ਨਾਲ ਢੰਗ ਬਦਲਿਆ।']]],
      reflection:['When did someone explain just enough?','किसी ने कब उतना ही समझाया जितना चाहिए था?','ਕਿਸੇ ਨੇ ਕਦੋਂ ਓਨਾ ਹੀ ਸਮਝਾਇਆ ਜਿੰਨਾ ਚਾਹੀਦਾ ਸੀ?']
    }),
    ...study({
      stage:'young',
      title:['Who gets to hear the sound?','धुन किसके भीतर है?','ਧੁਨ ਕਿਸ ਦੇ ਅੰਦਰ ਹੈ?'],
      goal:['Read the reach of the sound beside the mention of powers.','धुन का विस्तार और सिद्धियों का ज़िक्र साथ पढ़ें।','ਧੁਨ ਦਾ ਪਸਾਰਾ ਤੇ ਸਿੱਧੀਆਂ ਦਾ ਜ਼ਿਕਰ ਇਕੱਠੇ ਪੜ੍ਹੋ।'],
      misconception:['Special powers are a condition for the sound in this line.','यहाँ धुन के लिए विशेष सिद्धियाँ ज़रूरी हैं।','ਇੱਥੇ ਧੁਨ ਲਈ ਖ਼ਾਸ ਸਿੱਧੀਆਂ ਜ਼ਰੂਰੀ ਹਨ।'],
      scene:['A retreat flyer promises a badge for hearing a special sound. Your friend wonders whether the first two lines describe a test like that.','शिविर के पर्चे में ख़ास ध्वनि सुनने पर बिल्ला देने की बात है। दोस्त पूछता है, “क्या पहली दो पंक्तियों में ऐसी परीक्षा है?”','ਕੈਂਪ ਦੇ ਪਰਚੇ ਵਿਚ ਖ਼ਾਸ ਧੁਨ ਸੁਣਨ ਉੱਤੇ ਬਿੱਲਾ ਦੇਣ ਦੀ ਗੱਲ ਹੈ। ਦੋਸਤ ਪੁੱਛਦਾ ਹੈ, “ਕੀ ਪਹਿਲੀਆਂ ਦੋ ਤੁਕਾਂ ਵਿਚ ਅਜਿਹੀ ਪਰਖ ਹੈ?”'],
      explanation:['The meal image opens into sound resounding in every heart. Guru Nanak Dev Ji names the One as Master of all, then mentions extraordinary powers and other attractions. Listen for the words of scope.','भोजन की छवि से बात हर हृदय में गूँजते नाद तक पहुँचती है। गुरु नानक देव जी एक को सबका नाथ कहते हैं। फिर रिद्धि-सिद्धि और दूसरे आकर्षणों की बात आती है। देखें, कौन-कौन शामिल है।','ਭੋਜਨ ਦੀ ਮਿਸਾਲ ਤੋਂ ਗੱਲ ਹਰੇਕ ਹਿਰਦੇ ਵਿਚ ਗੂੰਜਦੇ ਨਾਦ ਤੱਕ ਪੁੱਜਦੀ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇਕ ਨੂੰ ਸਭ ਦਾ ਨਾਥ ਆਖਦੇ ਹਨ। ਫਿਰ ਰਿੱਧੀਆਂ ਸਿੱਧੀਆਂ ਤੇ ਹੋਰ ਚਸਕਿਆਂ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ। ਵੇਖੋ, ਕੌਣ ਕੌਣ ਸ਼ਾਮਲ ਹੈ।'],
      words:[['Which words extend the sound to each heart?','कौन से शब्द नाद को हर हृदय तक ले जाते हैं?','ਕਿਹੜੇ ਸ਼ਬਦ ਨਾਦ ਨੂੰ ਹਰੇਕ ਹਿਰਦੇ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ?'],'each',
        ['each','ਘਟਿ ਘਟਿ',['The repetition includes each one.','दोहराव से हर एक शामिल है।','ਦੁਹਰਾਓ ਨਾਲ ਹਰੇਕ ਸ਼ਾਮਲ ਹੈ।']],
        ['powers','ਰਿਧਿ ਸਿਧਿ',['These powers appear in the next line.','इन शक्तियों का ज़िक्र अगली पंक्ति में है।','ਇਨ੍ਹਾਂ ਤਾਕਤਾਂ ਦੀ ਗੱਲ ਅਗਲੀ ਤੁਕ ਵਿਚ ਹੈ।']]],
      reading:[['Which restriction would the flyer add that these lines never set?','पर्चे की कौन सी शर्त इन पंक्तियों में नहीं है?','ਪਰਚੇ ਦੀ ਕਿਹੜੀ ਸ਼ਰਤ ਇਨ੍ਹਾਂ ਤੁਕਾਂ ਵਿਚ ਨਹੀਂ ਹੈ?'],'rule',
        ['sound',['An image of sound','नाद की छवि','ਨਾਦ ਦੀ ਮਿਸਾਲ'],['That image is already here.','वह तो यहाँ पहले से है।','ਇਹ ਤਾਂ ਇੱਥੇ ਪਹਿਲਾਂ ਹੀ ਹੈ।']],
        ['rule',['A rule that only a few qualify','केवल कुछ लोग योग्य हैं, ऐसा नियम','ਕੇਵਲ ਕੁਝ ਜਣੇ ਯੋਗ ਹਨ, ਅਜਿਹਾ ਨੇਮ'],['The lines set no such entry test.','पंक्तियाँ ऐसी शर्त नहीं लगातीं।','ਤੁਕਾਂ ਅਜਿਹੀ ਸ਼ਰਤ ਨਹੀਂ ਲਾਉਂਦੀਆਂ।']]],
      recall:[['A friend reports no unusual experience. Can this pauri score their spiritual progress?','दोस्त को कोई अनोखा अनुभव नहीं हुआ। क्या इससे उसकी आध्यात्मिक प्रगति आँक सकते हैं?','ਦੋਸਤ ਨੂੰ ਕੋਈ ਅਨੋਖਾ ਅਨੁਭਵ ਨਹੀਂ ਹੋਇਆ। ਕੀ ਇਸ ਤੋਂ ਉਹਦੀ ਆਤਮਕ ਤਰੱਕੀ ਮਾਪ ਸਕਦੇ ਹੋ?'],'no',
        ['no',['It gives no score for reporting a sound.','ध्वनि सुनने की बात कहने पर कोई अंक नहीं हैं।','ਧੁਨ ਸੁਣਨ ਦੀ ਗੱਲ ਦੱਸਣ ਦੇ ਕੋਈ ਅੰਕ ਨਹੀਂ ਹਨ।'],['Remember ਘਟਿ ਘਟਿ.','ਘਟਿ ਘਟਿ याद रखें।','ਘਟਿ ਘਟਿ ਚੇਤੇ ਰੱਖੋ।']],
        ['yes',['The clearer the sound, the further along a person must be.','ध्वनि जितनी साफ़ हो, समझो उतनी तरक्की हुई।','ਧੁਨ ਜਿੰਨੀ ਸਾਫ਼ ਸੁਣੇ, ਓਨੀ ਤਰੱਕੀ ਸਮਝੋ।'],['The image describes where the sound resounds. It gives no levels of clarity.','यहाँ धुन कहाँ गूँजती है इसकी बात है, सुनाई कितनी साफ़ देती है इसकी नहीं।','ਇੱਥੇ ਧੁਨ ਕਿੱਥੇ ਗੂੰਜਦੀ ਹੈ ਉਸ ਦੀ ਗੱਲ ਹੈ, ਕਿੰਨੀ ਸਾਫ਼ ਸੁਣਦੀ ਹੈ ਉਸ ਦੀ ਨਹੀਂ।']]],
      reflection:['Which word would you underline on a second reading?','दूसरी बार किस शब्द के नीचे लकीर खींचेंगे?','ਦੂਜੀ ਵਾਰ ਕਿਹੜੇ ਸ਼ਬਦ ਹੇਠ ਲਕੀਰ ਵਾਹੋਗੇ?']
    }),
    ...study({
      stage:'adult',
      title:['One arrival, one departure','एक आया, एक चला','ਇਕ ਆਇਆ, ਇਕ ਤੁਰਿਆ'],
      goal:['Keep meeting and parting together across the Ang.','अंग बदलते समय मिलना और बिछुड़ना साथ रखें।','ਅੰਗ ਬਦਲਣ ਵੇਲੇ ਮਿਲਣਾ ਤੇ ਵਿਛੜਨਾ ਇਕੱਠੇ ਰੱਖੋ।'],
      misconception:['The closing words explain why a particular separation happened.','अंत के शब्द किसी ख़ास बिछोह का कारण बता देते हैं।','ਅਖ਼ੀਰਲੇ ਬੋਲ ਕਿਸੇ ਖ਼ਾਸ ਵਿਛੋੜੇ ਦਾ ਕਾਰਨ ਦੱਸ ਦਿੰਦੇ ਹਨ।'],
      scene:['Your sister arrives to help just as your son boards a train for his first job. That evening you read to the end of Ang 6 and pause.','मदद के लिए बहन पहुँचीं। उसी वक़्त बेटा पहली नौकरी के लिए ट्रेन में बैठा। शाम को अंग ६ के अंत पर आप ठहरे।','ਮਦਦ ਲਈ ਭੈਣ ਪੁੱਜੀ। ਉਸੇ ਵੇਲੇ ਪੁੱਤ ਪਹਿਲੀ ਨੌਕਰੀ ਲਈ ਗੱਡੀ ਚੜ੍ਹਿਆ। ਸ਼ਾਮ ਨੂੰ ਅੰਗ ੬ ਦੇ ਅੰਤ ਉੱਤੇ ਤੁਸੀਂ ਰੁਕੇ।'],
      explanation:['Guru Nanak Dev Ji pairs union with separation and speaks of what falls to our share. Turn to Ang 7. The familiar salutation to the enduring One belongs to this same pauri.','गुरु नानक देव जी मेल और बिछोह को साथ रखते हैं और हमारे हिस्से आने की बात करते हैं। अंग ७ पर जाएँ। सदा रहने वाले एक को प्रणाम इसी पौड़ी का हिस्सा है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਮੇਲ ਤੇ ਵਿਛੋੜੇ ਨੂੰ ਇਕੱਠੇ ਰੱਖਦੇ ਹਨ ਤੇ ਸਾਡੇ ਹਿੱਸੇ ਆਉਣ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਅੰਗ ੭ ਉੱਤੇ ਜਾਓ। ਸਦਾ ਰਹਿਣ ਵਾਲੇ ਇਕ ਨੂੰ ਪ੍ਰਣਾਮ ਇਸੇ ਪਉੜੀ ਦਾ ਹਿੱਸਾ ਹੈ।'],
      words:[['Which pair echoes the two journeys?','दोनों यात्राओं की झलक किस जोड़ी में है?','ਦੋਵੇਂ ਸਫ਼ਰਾਂ ਦੀ ਝਲਕ ਕਿਹੜੀ ਜੋੜੀ ਵਿਚ ਹੈ?'],'pair',
        ['ages','ਜੁਗੁ ਜੁਗੁ',['This spans the ages.','यह युगों की बात है।','ਇਹ ਜੁਗਾਂ ਦੀ ਗੱਲ ਹੈ।']],
        ['pair','ਸੰਜੋਗੁ ਵਿਜੋਗੁ',['Meeting and parting stand together.','मिलना और बिछुड़ना साथ हैं।','ਮਿਲਣਾ ਤੇ ਵਿਛੜਨਾ ਇਕੱਠੇ ਹਨ।']]],
      reading:[['What does reading past the Ang add?','अगले अंग पर पढ़ने से क्या जुड़ता है?','ਅਗਲੇ ਅੰਗ ਉੱਤੇ ਪੜ੍ਹਨ ਨਾਲ ਕੀ ਜੁੜਦਾ ਹੈ?'],'bow',
        ['bow',['A bow to the One through changing circumstances','बदलते हालात में उसी एक को प्रणाम','ਬਦਲਦੇ ਹਾਲਾਤ ਵਿਚ ਉਸੇ ਇਕ ਨੂੰ ਪ੍ਰਣਾਮ'],['ਆਦੇਸੁ returns before the pauri ends.','पौड़ी ख़त्म होने से पहले ਆਦੇਸੁ लौटता है।','ਪਉੜੀ ਮੁੱਕਣ ਤੋਂ ਪਹਿਲਾਂ ਆਦੇਸੁ ਮੁੜਦਾ ਹੈ।']],
        ['cause',['The reason this family had to part','इस परिवार के बिछुड़ने की वजह','ਇਸ ਪਰਿਵਾਰ ਦੇ ਵਿਛੜਨ ਦਾ ਕਾਰਨ'],['The family is our example. Its circumstances are never named.','परिवार हमारी मिसाल है। उसके हालात पंक्ति में नहीं हैं।','ਪਰਿਵਾਰ ਸਾਡੀ ਮਿਸਾਲ ਹੈ। ਉਹਦੇ ਹਾਲਾਤ ਤੁਕ ਵਿਚ ਨਹੀਂ ਹਨ।']]],
      recall:[['A friend misses a colleague who moved away. What can the pair help name?','दोस्त को दूर गए साथी की याद आती है। यह जोड़ी क्या पहचानने में मदद करती है?','ਦੋਸਤ ਨੂੰ ਦੂਰ ਗਏ ਸਾਥੀ ਦੀ ਯਾਦ ਆਉਂਦੀ ਹੈ। ਇਹ ਜੋੜੀ ਕੀ ਪਛਾਣਨ ਵਿਚ ਮਦਦ ਕਰਦੀ ਹੈ?'],'both',
        ['deadline',['When missing someone should end','कब तक याद आनी चाहिए','ਕਦੋਂ ਤੱਕ ਯਾਦ ਆਉਣੀ ਚਾਹੀਦੀ ਹੈ'],['The lines give no timetable for feelings.','भावनाओं की समय सीमा नहीं है।','ਭਾਵਨਾਵਾਂ ਦੀ ਸਮਾਂ ਹੱਦ ਨਹੀਂ ਹੈ।']],
        ['both',['Their time together and their parting','साथ बिताया समय और बिछोह','ਇਕੱਠੇ ਬਿਤਾਇਆ ਸਮਾਂ ਤੇ ਵਿਛੋੜਾ'],['Both belong in the story.','दोनों उनकी कहानी का हिस्सा हैं।','ਦੋਵੇਂ ਉਨ੍ਹਾਂ ਦੀ ਕਹਾਣੀ ਦਾ ਹਿੱਸਾ ਹਨ।']]],
      reflection:['What words might leave room for mixed feelings?','किन शब्दों से मिली-जुली भावनाओं को जगह मिलेगी?','ਕਿਹੜੇ ਬੋਲਾਂ ਨਾਲ ਰਲੀਆਂ ਮਿਲੀਆਂ ਭਾਵਨਾਵਾਂ ਨੂੰ ਥਾਂ ਮਿਲੇਗੀ?']
    })
  ]
};
