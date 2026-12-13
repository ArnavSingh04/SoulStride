import type { Objective } from '../../shared/v1';
import { study } from '../creation/study';

export const stores:Objective = {
  id:'japji.31', order:31, passageId:'japji.31',
  lineIds:['jp.306','jp.307','jp.308','jp.309','jp.310','jp.311'],
  author:'Guru Nanak Dev Ji', ang:7, prerequisites:['japji.30'],
  quote:`ਆਸਣੁ ਲੋਇ ਲੋਇ ਭੰਡਾਰ ॥
ਜੋ ਕਿਛੁ ਪਾਇਆ ਸੁ ਏਕਾ ਵਾਰ ॥
ਕਰਿ ਕਰਿ ਵੇਖੈ ਸਿਰਜਣਹਾਰੁ ॥
ਨਾਨਕ ਸਚੇ ਕੀ ਸਾਚੀ ਕਾਰ ॥
ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥
ਆਦਿ ਅਨੀਲੁ ਅਨਾਦਿ ਅਨਾਹਤਿ ਜੁਗੁ ਜੁਗੁ ਏਕੋ ਵੇਸੁ ॥੩੧॥`,
  variants:[
    ...study({
      stage:'child',
      title:['A basket in every world','हर दुनिया में टोकरी','ਹਰ ਜਹਾਨ ਵਿਚ ਟੋਕਰੀ'],
      goal:['Hear how far the storehouses reach.','सुनो, भंडार कहाँ-कहाँ हैं।','ਸੁਣੋ, ਭੰਡਾਰ ਕਿੱਥੇ ਕਿੱਥੇ ਹਨ।'],
      misconception:['The pauri pictures supplies in just one place.','पौड़ी में एक ही जगह सामान है।','ਪਉੜੀ ਵਿਚ ਇਕੋ ਥਾਂ ਸਾਮਾਨ ਹੈ।'],
      scene:['You draw three worlds. You have a little basket sticker for each one. Should they all go on the first world?','तुमने तीन दुनियाएँ बनाईं। हर एक के लिए टोकरी का एक स्टिकर है। क्या सारे पहली दुनिया पर लगाओगे?','ਤੂੰ ਤਿੰਨ ਜਹਾਨ ਬਣਾਏ। ਹਰੇਕ ਲਈ ਟੋਕਰੀ ਦਾ ਇਕ ਸਟਿੱਕਰ ਹੈ। ਕੀ ਸਾਰੇ ਪਹਿਲੇ ਜਹਾਨ ਉੱਤੇ ਲਾਵੇਂਗਾ?'],
      explanation:['Picture a storehouse where supplies are kept. Guru Nanak Dev Ji speaks of storehouses in world after world. A basket can stand for a storehouse in your drawing.','भंडार वह जगह है जहाँ सामान रखा है। गुरु नानक देव जी हर दुनिया में भंडार की बात करते हैं। चित्र में टोकरी भंडार का निशान बन सकती है।','ਭੰਡਾਰ ਉਹ ਥਾਂ ਹੈ ਜਿੱਥੇ ਸਾਮਾਨ ਰੱਖਿਆ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਹਰ ਜਹਾਨ ਵਿਚ ਭੰਡਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਤਸਵੀਰ ਵਿਚ ਟੋਕਰੀ ਭੰਡਾਰ ਦਾ ਨਿਸ਼ਾਨ ਬਣ ਸਕਦੀ ਹੈ।'],
      words:[['Which words mean world after world?','कौन से शब्द हर दुनिया की बात करते हैं?','ਕਿਹੜੇ ਸ਼ਬਦ ਹਰ ਜਹਾਨ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ?'],'worlds',
        ['ages','ਜੁਗੁ ਜੁਗੁ',['This pair is about time.','यह जोड़ी समय की बात करती है।','ਇਹ ਜੋੜਾ ਸਮੇਂ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ।']],
        ['worlds','ਲੋਇ ਲੋਇ',['You can point to each world as you read.','पढ़ते समय हर दुनिया पर उँगली रखो।','ਪੜ੍ਹਦਿਆਂ ਹਰ ਜਹਾਨ ਉੱਤੇ ਉਂਗਲ ਰੱਖ।']]],
      application:[['Where do the basket stickers go?','टोकरी के स्टिकर कहाँ लगेंगे?','ਟੋਕਰੀ ਦੇ ਸਟਿੱਕਰ ਕਿੱਥੇ ਲੱਗਣਗੇ?'],'each',
        ['each',['One on each world','हर दुनिया पर एक','ਹਰ ਜਹਾਨ ਉੱਤੇ ਇਕ'],['Every world gets a sign for the stores.','हर दुनिया में भंडार का निशान है।','ਹਰ ਜਹਾਨ ਵਿਚ ਭੰਡਾਰ ਦਾ ਨਿਸ਼ਾਨ ਹੈ।']],
        ['first',['All on the first world','सब पहली दुनिया पर','ਸਾਰੇ ਪਹਿਲੇ ਜਹਾਨ ਉੱਤੇ'],['That leaves two worlds out.','दो दुनियाएँ छूट गईं।','ਦੋ ਜਹਾਨ ਰਹਿ ਗਏ।']]],
      recall:[['You draw one more world. What does ਲੋਇ ਲੋਇ suggest?','एक और दुनिया बनाई। ਲੋਇ ਲੋਇ से क्या याद आया?','ਇਕ ਹੋਰ ਜਹਾਨ ਬਣਾਇਆ। ਲੋਇ ਲੋਇ ਤੋਂ ਕੀ ਚੇਤੇ ਆਇਆ?'],'more',
        ['three',['Stop at three.','तीन पर रुक जाओ।','ਤਿੰਨ ਉੱਤੇ ਰੁਕ ਜਾ।'],['Three was our drawing choice.','तीन तो हमने चुनी थीं।','ਤਿੰਨ ਤਾਂ ਅਸੀਂ ਚੁਣੇ ਸਨ।']],
        ['more',['Draw a basket there too.','वहाँ भी टोकरी बनाओ।','ਉੱਥੇ ਵੀ ਟੋਕਰੀ ਬਣਾ।'],['The words include that world too.','वह दुनिया भी शामिल है।','ਉਹ ਜਹਾਨ ਵੀ ਸ਼ਾਮਲ ਹੈ।']]],
      reflection:['What would you draw inside your basket?','अपनी टोकरी में क्या बनाओगे?','ਆਪਣੀ ਟੋਕਰੀ ਵਿਚ ਕੀ ਬਣਾਵੇਂਗਾ?']
    }),
    ...study({
      stage:'teen',
      title:['Two pairs of repeated words','दो जोड़ी दोहराए शब्द','ਦੁਹਰਾਏ ਸ਼ਬਦਾਂ ਦੀਆਂ ਦੋ ਜੋੜੀਆਂ'],
      goal:['Distinguish the reach across worlds from the reach across time.','जगह और समय का फैलाव अलग पहचानो।','ਥਾਂ ਤੇ ਸਮੇਂ ਦਾ ਪਸਾਰਾ ਵੱਖ ਪਛਾਣੋ।'],
      misconception:['The two pairs have exactly the same meaning.','दोनों जोड़ियों का एक ही मतलब है।','ਦੋਵਾਂ ਜੋੜੀਆਂ ਦਾ ਇਕੋ ਮਤਲਬ ਹੈ।'],
      scene:['Your notes have a tiny globe beside the first line and a clock beside the last. A friend thinks the symbols could be swapped.','तुमने पहली पंक्ति के पास धरती और आख़िरी के पास घड़ी बनाई। दोस्त को लगता है दोनों की जगह बदल सकते हैं।','ਤੂੰ ਪਹਿਲੀ ਤੁਕ ਕੋਲ ਧਰਤੀ ਤੇ ਅਖ਼ੀਰਲੀ ਕੋਲ ਘੜੀ ਬਣਾਈ। ਦੋਸਤ ਸੋਚਦਾ ਹੈ ਦੋਵਾਂ ਦੀ ਥਾਂ ਬਦਲ ਸਕਦੇ ਹਾਂ।'],
      explanation:['Guru Nanak Dev Ji opens with stores across worlds. The familiar ending speaks of the One unchanged through the ages. A pair of repeated words carries each idea.','गुरु नानक देव जी शुरू में हर लोक के भंडारों की बात करते हैं। अंत में वही एक है जो हर युग में एक सा रहता है। दोनों जगह शब्द दोहराए गए हैं।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਮੁੱਢ ਵਿਚ ਹਰ ਜਹਾਨ ਦੇ ਭੰਡਾਰਾਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਅੰਤ ਵਿਚ ਉਹੀ ਇਕ ਹੈ ਜੋ ਹਰ ਜੁਗ ਵਿਚ ਇਕੋ ਜਿਹਾ ਰਹਿੰਦਾ ਹੈ। ਦੋਵੇਂ ਥਾਂ ਸ਼ਬਦ ਦੁਹਰਾਏ ਹਨ।'],
      words:[['Which pair belongs beside the clock?','घड़ी के पास कौन सी जोड़ी होनी चाहिए?','ਘੜੀ ਕੋਲ ਕਿਹੜੀ ਜੋੜੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ?'],'time',
        ['time','ਜੁਗੁ ਜੁਗੁ',['A clock hints at time. The line reaches across ages.','घड़ी समय का संकेत है। पंक्ति युगों तक जाती है।','ਘੜੀ ਸਮੇਂ ਦਾ ਇਸ਼ਾਰਾ ਹੈ। ਤੁਕ ਜੁਗਾਂ ਤੱਕ ਜਾਂਦੀ ਹੈ।']],
        ['space','ਲੋਇ ਲੋਇ',['Keep this near the globe.','इसे धरती के पास रखो।','ਇਹ ਧਰਤੀ ਕੋਲ ਰੱਖ।']]],
      reading:[['What would swapping the symbols miss?','निशान बदलने से कौन सा फ़र्क़ छूटेगा?','ਨਿਸ਼ਾਨ ਬਦਲਣ ਨਾਲ ਕਿਹੜਾ ਫ਼ਰਕ ਖੁੰਝੇਗਾ?'],'where',
        ['sound',['One pair is repeated and the other is not.','एक में शब्द दोहराया है, दूसरे में नहीं।','ਇਕ ਵਿਚ ਸ਼ਬਦ ਦੁਹਰਾਇਆ ਹੈ, ਦੂਜੇ ਵਿਚ ਨਹੀਂ।'],['Read both pairs aloud.','दोनों जोड़ियाँ बोलकर पढ़ो।','ਦੋਵੇਂ ਜੋੜੀਆਂ ਬੋਲ ਕੇ ਪੜ੍ਹ।']],
        ['where',['One answers “where?” and one “through what time?”','एक का सवाल “कहाँ?” है, दूसरे का “कब तक?”','ਇਕ ਦਾ ਸਵਾਲ “ਕਿੱਥੇ?” ਹੈ ਤੇ ਦੂਜੇ ਦਾ “ਕਦੋਂ ਤੱਕ?”'],['The first locates the stores. The last crosses ages.','पहली से भंडारों की जगह और आख़िरी से युगों का पता लगा।','ਪਹਿਲੀ ਤੋਂ ਭੰਡਾਰਾਂ ਦੀ ਥਾਂ ਤੇ ਅਖ਼ੀਰਲੀ ਤੋਂ ਜੁਗਾਂ ਦਾ ਪਤਾ ਲੱਗਾ।']]],
      recall:[['Which phrase identifies this pauri among the four with the same ending?','एक जैसे अंत वाली चार पौड़ियों में इसे कैसे पहचानोगे?','ਇਕੋ ਜਿਹੇ ਅੰਤ ਵਾਲੀਆਂ ਚਾਰ ਪਉੜੀਆਂ ਵਿਚ ਇਹ ਕਿਵੇਂ ਪਛਾਣੋਗੇ?'],'store',
        ['store','ਲੋਇ ਲੋਇ ਭੰਡਾਰ',['The storehouses open pauri 31.','भंडारों से पौड़ी ३१ शुरू होती है।','ਭੰਡਾਰਾਂ ਤੋਂ ਪਉੜੀ ੩੧ ਤੁਰਦੀ ਹੈ।']],
        ['form','ਜੁਗੁ ਜੁਗੁ ਏਕੋ ਵੇਸੁ',['You hear this in all four.','यह चारों में सुनते हैं।','ਇਹ ਚਾਰਾਂ ਵਿਚ ਸੁਣਦੇ ਹਾਂ।']]],
      reflection:['Which symbol helps you remember a line?','कौन सा निशान तुम्हें पंक्ति याद दिलाता है?','ਕਿਹੜਾ ਨਿਸ਼ਾਨ ਤੈਨੂੰ ਤੁਕ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹੈ?']
    }),
    ...study({
      stage:'young',
      title:['A full stop too soon','थोड़ा जल्दी लगा विराम','ਥੋੜ੍ਹਾ ਪਹਿਲਾਂ ਲੱਗਿਆ ਵਿਰਾਮ'],
      goal:['Read the words about giving once alongside the Creator’s watching.','एक बार देने के साथ सृजनहार के देखने को पढ़ें।','ਇਕ ਵਾਰ ਦੇਣ ਦੇ ਨਾਲ ਸਿਰਜਣਹਾਰ ਦੇ ਵੇਖਣ ਨੂੰ ਪੜ੍ਹੋ।'],
      misconception:['ਏਕਾ ਵਾਰ means the Creator no longer watches over creation.','ਏਕਾ ਵਾਰ से लगता है कि रचयिता फिर रचना की सुध नहीं लेता।','ਏਕਾ ਵਾਰ ਤੋਂ ਲੱਗਦਾ ਹੈ ਕਿ ਸਿਰਜਣਹਾਰ ਫਿਰ ਰਚਨਾ ਦੀ ਸਾਰ ਨਹੀਂ ਲੈਂਦਾ।'],
      scene:['Your study partner stops after the line about stocking the stores. “All done, then?” Read one line further before answering.','साथी भंडार भरने की पंक्ति पर रुककर पूछता है, “फिर काम पूरा?” जवाब देने से पहले एक पंक्ति आगे पढ़ें।','ਸਾਥੀ ਭੰਡਾਰ ਭਰਨ ਵਾਲੀ ਤੁਕ ਤੇ ਰੁਕ ਕੇ ਪੁੱਛਦਾ ਹੈ, “ਫਿਰ ਕੰਮ ਮੁੱਕਿਆ?” ਜਵਾਬ ਤੋਂ ਪਹਿਲਾਂ ਇਕ ਤੁਕ ਅੱਗੇ ਪੜ੍ਹੋ।'],
      explanation:['Guru Nanak Dev Ji places the image of provision made at one time beside the Creator making and watching over creation. Keep the neighbouring lines in view when reading ਏਕਾ ਵਾਰ.','गुरु नानक देव जी एक ही बार में भंडार भरने के चित्र के साथ सृजनहार के रचने और सँभालने की बात रखते हैं। ਏਕਾ ਵਾਰ पढ़ते समय अगली पंक्ति साथ रखें।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇਕੋ ਵਾਰ ਭੰਡਾਰ ਭਰਨ ਦੀ ਮਿਸਾਲ ਨਾਲ ਸਿਰਜਣਹਾਰ ਦੇ ਰਚਣ ਤੇ ਸੰਭਾਲਣ ਦੀ ਗੱਲ ਰੱਖਦੇ ਹਨ। ਏਕਾ ਵਾਰ ਪੜ੍ਹਦਿਆਂ ਅਗਲੀ ਤੁਕ ਨਾਲ ਰੱਖੋ।'],
      words:[['Which word points to watching?','किस शब्द में देखने का भाव है?','ਕਿਹੜੇ ਸ਼ਬਦ ਵਿਚ ਵੇਖਣ ਦਾ ਭਾਵ ਹੈ?'],'watch',
        ['once','ਵਾਰ',['This completes the phrase about once.','यह एक बार वाले शब्दों का हिस्सा है।','ਇਹ ਇਕ ਵਾਰ ਵਾਲੇ ਸ਼ਬਦਾਂ ਦਾ ਹਿੱਸਾ ਹੈ।']],
        ['watch','ਵੇਖੈ',['Look for who watches immediately after it.','इसके ठीक बाद देखें कि कौन देखता है।','ਇਸ ਦੇ ਐਨ ਪਿੱਛੇ ਵੇਖੋ ਕਿ ਕੌਣ ਵੇਖਦਾ ਹੈ।']]],
      reading:[['What does stopping after ਏਕਾ ਵਾਰ leave out?','ਏਕਾ ਵਾਰ पर रुकने से क्या छूटेगा?','ਏਕਾ ਵਾਰ ਤੇ ਰੁਕਣ ਨਾਲ ਕੀ ਰਹਿ ਜਾਵੇਗਾ?'],'creator',
        ['creator',['The Creator watching over what is made','रचना की सुध लेता सृजनहार','ਰਚਨਾ ਦੀ ਸਾਰ ਲੈਂਦਾ ਸਿਰਜਣਹਾਰ'],['ਕਰਿ ਕਰਿ ਵੇਖੈ brings both actions together.','ਕਰਿ ਕਰਿ ਵੇਖੈ में दोनों काम साथ हैं।','ਕਰਿ ਕਰਿ ਵੇਖੈ ਵਿਚ ਦੋਵੇਂ ਕੰਮ ਇਕੱਠੇ ਹਨ।']],
        ['worlds',['The many worlds with storehouses','भंडारों वाले अनेक लोक','ਭੰਡਾਰਾਂ ਵਾਲੇ ਅਨੇਕ ਲੋਕ'],['That picture is already in the first line.','वह चित्र पहली पंक्ति में आ चुका है।','ਉਹ ਮਿਸਾਲ ਪਹਿਲੀ ਤੁਕ ਵਿਚ ਆ ਚੁੱਕੀ ਹੈ।']]],
      recall:[['A reader remembers ਵੇਖੈ from pauri 30. What word here names the one watching?','पौड़ी ३० से ਵੇਖੈ याद है। यहाँ देखने वाले के लिए कौन सा शब्द है?','ਪਉੜੀ ੩੦ ਤੋਂ ਵੇਖੈ ਚੇਤੇ ਹੈ। ਇੱਥੇ ਵੇਖਣ ਵਾਲੇ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਹੈ?'],'maker',
        ['work','ਕਾਰ',['This names the work.','यह काम का नाम है।','ਇਹ ਕੰਮ ਦਾ ਨਾਂ ਹੈ।']],
        ['maker','ਸਿਰਜਣਹਾਰੁ',['The Creator is the one who watches.','सृजनहार ही देखता है।','ਸਿਰਜਣਹਾਰ ਹੀ ਵੇਖਦਾ ਹੈ।']]],
      reflection:['Which nearby line changed your first impression?','पास की किस पंक्ति से पहली समझ बदली?','ਨੇੜਲੀ ਕਿਹੜੀ ਤੁਕ ਨਾਲ ਪਹਿਲੀ ਸਮਝ ਬਦਲੀ?']
    }),
    ...study({
      stage:'adult',
      title:['The pantry shelf is empty','राशन का ख़ाली शेल्फ़','ਰਾਸ਼ਨ ਵਾਲਾ ਖ਼ਾਲੀ ਖ਼ਾਨਾ'],
      goal:['Distinguish the Creator’s provision from claims about a particular cupboard.','करतार के भंडारों और एक अलमारी के सामान की बात अलग समझें।','ਕਰਤਾਰ ਦੇ ਭੰਡਾਰਾਂ ਤੇ ਇਕ ਅਲਮਾਰੀ ਦੇ ਸਾਮਾਨ ਦੀ ਗੱਲ ਵੱਖਰੀ ਸਮਝੋ।'],
      misconception:['Faith in provision makes a shortage impossible.','भरोसा हो तो सामान की कमी हो ही नहीं सकती।','ਭਰੋਸਾ ਹੋਵੇ ਤਾਂ ਸਾਮਾਨ ਦੀ ਘਾਟ ਹੋ ਹੀ ਨਹੀਂ ਸਕਦੀ।'],
      scene:['The last bag of rice has gone out from the community pantry. A family is still waiting. A volunteer mentions the storehouses in Japji Sahib.','साझा रसोई से चावल का आख़िरी थैला जा चुका है। एक परिवार अब भी इंतज़ार में है। एक सेवक जपुजी साहिब के भंडारों की बात करता है।','ਸਾਂਝੀ ਰਸੋਈ ਵਿਚੋਂ ਚੌਲਾਂ ਦਾ ਅਖ਼ੀਰਲਾ ਥੈਲਾ ਜਾ ਚੁੱਕਾ ਹੈ। ਇਕ ਪਰਿਵਾਰ ਅਜੇ ਵੀ ਉਡੀਕ ਰਿਹਾ ਹੈ। ਇਕ ਸੇਵਾਦਾਰ ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਭੰਡਾਰਾਂ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ।'],
      explanation:['The pauri looks across worlds and speaks of the Creator watching over creation. Guru Nanak Dev Ji joins the True One with true work. That assurance can sit alongside an honest count of what we have today.','पौड़ी में हर लोक और रचना को सँभालते करतार की बात है। गुरु नानक देव जी सच्चे करतार और उसके सच्चे काम को जोड़ते हैं। इस भरोसे के साथ आज के सामान का सही हिसाब भी रख सकते हैं।','ਪਉੜੀ ਵਿਚ ਹਰ ਜਹਾਨ ਤੇ ਰਚਨਾ ਨੂੰ ਸੰਭਾਲਦੇ ਕਰਤਾਰ ਦੀ ਗੱਲ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸੱਚੇ ਕਰਤਾਰ ਤੇ ਉਹਦੀ ਸੱਚੀ ਕਾਰ ਨੂੰ ਜੋੜਦੇ ਹਨ। ਇਸ ਭਰੋਸੇ ਨਾਲ ਅੱਜ ਦੇ ਸਾਮਾਨ ਦਾ ਸਹੀ ਲੇਖਾ ਵੀ ਰੱਖ ਸਕਦੇ ਹਾਂ।'],
      words:[['Which words join the True One and the work?','सच्चे करतार और काम को कौन से शब्द जोड़ते हैं?','ਸੱਚੇ ਕਰਤਾਰ ਤੇ ਕੰਮ ਨੂੰ ਕਿਹੜੇ ਸ਼ਬਦ ਜੋੜਦੇ ਹਨ?'],'work',
        ['work','ਸਚੇ ਕੀ ਸਾਚੀ ਕਾਰ',['Hear the connection between ਸਚੇ and ਸਾਚੀ.','ਸਚੇ और ਸਾਚੀ का मेल सुनें।','ਸਚੇ ਤੇ ਸਾਚੀ ਦਾ ਮੇਲ ਸੁਣੋ।']],
        ['supply','ਜੋ ਕਿਛੁ ਪਾਇਆ',['This looks at what was put in the stores.','यह भंडार में रखी चीज़ों की बात है।','ਇਹ ਭੰਡਾਰ ਵਿਚ ਪਾਈਆਂ ਚੀਜ਼ਾਂ ਦੀ ਗੱਲ ਹੈ।']]],
      application:[['What could you say without making a promise you cannot check?','बिना पक्का वादा किए आप क्या मदद दे सकते हैं?','ਪੱਕਾ ਵਾਅਦਾ ਕੀਤੇ ਬਿਨਾਂ ਤੁਸੀਂ ਕੀ ਮਦਦ ਕਰ ਸਕਦੇ ਹੋ?'],'call',
        ['promise',['“The pauri gives me confidence that more rice will arrive tonight.”','“पौड़ी से भरोसा है कि आज रात चावल ज़रूर आएँगे।”','“ਪਉੜੀ ਤੋਂ ਭਰੋਸਾ ਹੈ ਕਿ ਅੱਜ ਰਾਤ ਚੌਲ ਜ਼ਰੂਰ ਆਉਣਗੇ।”'],['A delivery time needs confirmation from a supplier.','समय की पुष्टि सामान भेजने वाला कर सकता है।','ਸਮੇਂ ਦੀ ਪੁਸ਼ਟੀ ਸਾਮਾਨ ਭੇਜਣ ਵਾਲਾ ਕਰ ਸਕਦਾ ਹੈ।']],
        ['call',['“We are out of rice. I can ring the next pantry while you wait.”','“चावल ख़त्म हैं। आप रुकें तो पास की रसोई में फ़ोन करूँ?”','“ਚੌਲ ਮੁੱਕ ਗਏ ਹਨ। ਤੁਸੀਂ ਰੁਕੋ ਤਾਂ ਨੇੜਲੀ ਰਸੋਈ ਨੂੰ ਫ਼ੋਨ ਕਰਾਂ?”'],['You name the shortage and offer a step you can take.','कमी बताकर अपने बस का काम सुझाया।','ਘਾਟ ਦੱਸ ਕੇ ਆਪਣੇ ਵੱਸ ਦਾ ਕੰਮ ਸੁਝਾਇਆ।']]],
      recall:[['A harvest is smaller this year. What can we infer about the people growing it?','इस साल फ़सल कम हुई। उससे किसानों के बारे में क्या जान सकते हैं?','ਇਸ ਸਾਲ ਫ਼ਸਲ ਘੱਟ ਹੋਈ। ਇਸ ਤੋਂ ਕਿਸਾਨਾਂ ਬਾਰੇ ਕੀ ਜਾਣ ਸਕਦੇ ਹਾਂ?'],'limit',
        ['limit',['The yield gives no measure of their faith.','उपज से उनकी श्रद्धा नहीं माप सकते।','ਝਾੜ ਤੋਂ ਉਨ੍ਹਾਂ ਦੀ ਸ਼ਰਧਾ ਨਹੀਂ ਮਾਪ ਸਕਦੇ।'],['The lines give no such test.','पंक्तियों में ऐसी कसौटी नहीं है।','ਤੁਕਾਂ ਵਿਚ ਅਜਿਹੀ ਕਸਵੱਟੀ ਨਹੀਂ ਹੈ।']],
        ['measure',['Their faith must have decreased too.','उनकी श्रद्धा भी कम हुई होगी।','ਉਨ੍ਹਾਂ ਦੀ ਸ਼ਰਧਾ ਵੀ ਘਟੀ ਹੋਵੇਗੀ।'],['That makes the harvest a judgement on people.','यह तो फ़सल से लोगों पर फ़ैसला हुआ।','ਇਹ ਤਾਂ ਫ਼ਸਲ ਤੋਂ ਲੋਕਾਂ ਬਾਰੇ ਫ਼ੈਸਲਾ ਹੋ ਗਿਆ।']]],
      reflection:['Which small offer of help could you keep today?','आज मदद का कौन सा छोटा वादा निभा सकते हैं?','ਅੱਜ ਮਦਦ ਦਾ ਕਿਹੜਾ ਨਿੱਕਾ ਵਾਅਦਾ ਨਿਭਾ ਸਕਦੇ ਹੋ?']
    })
  ]
};
