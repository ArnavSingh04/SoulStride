import type { Objective } from '../../shared/v1';
import { study } from './study';

export const account:Objective = {
  id:'japji.16', order:16.5, passageId:'japji.16',
  lineIds:['jp.121','jp.122','jp.123','jp.124','jp.125','jp.126','jp.127','jp.128','jp.129','jp.130','jp.131','jp.132'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.16.support'],
  quote:`ਜੀਅ ਜਾਤਿ ਰੰਗਾ ਕੇ ਨਾਵ ॥
ਸਭਨਾ ਲਿਖਿਆ ਵੁੜੀ ਕਲਾਮ ॥
ਏਹੁ ਲੇਖਾ ਲਿਖਿ ਜਾਣੈ ਕੋਇ ॥
ਲੇਖਾ ਲਿਖਿਆ ਕੇਤਾ ਹੋਇ ॥
ਕੇਤਾ ਤਾਣੁ ਸੁਆਲਿਹੁ ਰੂਪੁ ॥
ਕੇਤੀ ਦਾਤਿ ਜਾਣੈ ਕੌਣੁ ਕੂਤੁ ॥
ਕੀਤਾ ਪਸਾਉ ਏਕੋ ਕਵਾਉ ॥
ਤਿਸ ਤੇ ਹੋਏ ਲਖ ਦਰੀਆਉ ॥
ਕੁਦਰਤਿ ਕਵਣ ਕਹਾ ਵੀਚਾਰੁ ॥
ਵਾਰਿਆ ਨ ਜਾਵਾ ਏਕ ਵਾਰ ॥
ਜੋ ਤੁਧੁ ਭਾਵੈ ਸਾਈ ਭਲੀ ਕਾਰ ॥
ਤੂ ਸਦਾ ਸਲਾਮਤਿ ਨਿਰੰਕਾਰ ॥੧੬॥`,
  variants:[
    ...study({
      stage:'child',
      title:['A page full of wings','पंखों से भरा पन्ना','ਖੰਭਾਂ ਨਾਲ ਭਰਿਆ ਸਫ਼ਾ'],
      goal:['Hear how a list grows into a question.','सुनो, सूची से सवाल कैसे बना।','ਸੁਣੋ, ਸੂਚੀ ਤੋਂ ਸਵਾਲ ਕਿਵੇਂ ਬਣਿਆ।'],
      misconception:['A full page means a complete list.','पन्ना भर गया तो सूची पूरी।','ਸਫ਼ਾ ਭਰਿਆ ਤਾਂ ਸੂਚੀ ਪੂਰੀ।'],
      scene:['You think you’ve drawn every bird at the pond. The page is full. A blue wing flashes through the reeds.','तुम्हें लगा, तालाब के सारे पक्षी बना लिए। पन्ना भर गया। तभी झाड़ियों में नीला पंख चमका।','ਤੈਨੂੰ ਲੱਗਾ, ਛੱਪੜ ਦੇ ਸਾਰੇ ਪੰਛੀ ਬਣਾ ਲਏ। ਸਫ਼ਾ ਭਰ ਗਿਆ। ਅਚਾਨਕ ਕਾਹੀ ਵਿਚ ਨੀਲਾ ਖੰਭ ਲਿਸ਼ਕਿਆ।'],
      explanation:['Guru Nanak Dev Ji speaks of living things, their colours and names. Imagine trying to write them all down! How big would that account be?','गुरु नानक देव जी जीवों, उनके रंगों और नामों की बात करते हैं। सोचो, सब लिखने बैठें तो कितना बड़ा हिसाब बनेगा!','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਜੀਆਂ, ਉਨ੍ਹਾਂ ਦੇ ਰੰਗਾਂ ਤੇ ਨਾਵਾਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਸੋਚ, ਸਾਰਾ ਕੁਝ ਲਿਖਣ ਬੈਠੀਏ ਤਾਂ ਕਿੰਨਾ ਵੱਡਾ ਲੇਖਾ ਬਣੇਗਾ!'],
      words:[['Which word goes with your blue pencil?','नीली पेंसिल से कौन सा शब्द मेल खाता है?','ਨੀਲੀ ਪੈਨਸਿਲ ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਮੇਲ ਖਾਂਦਾ ਹੈ?'],'colours',
        ['colours','ਰੰਗਾ',['Blue is one colour.','नीला एक रंग है।','ਨੀਲਾ ਇਕ ਰੰਗ ਹੈ।']],
        ['names','ਨਾਵ',['This goes with the names of the birds.','यह पक्षियों के नामों से जुड़ता है।','ਇਹ ਪੰਛੀਆਂ ਦੇ ਨਾਵਾਂ ਨਾਲ ਜੁੜਦਾ ਹੈ।']]],
      reading:[['Which title leaves room for the new wing?','नए पंख की जगह किस नाम में है?','ਨਵੇਂ ਖੰਭ ਦੀ ਥਾਂ ਕਿਹੜੇ ਸਿਰਲੇਖ ਵਿਚ ਹੈ?'],'seen',
        ['all',['Every bird here','यहाँ के सारे पक्षी','ਇੱਥੋਂ ਦੇ ਸਾਰੇ ਪੰਛੀ'],['One just surprised you!','एक ने तो अभी चौंका दिया!','ਇਕ ਨੇ ਹੁਣੇ ਹੈਰਾਨ ਕਰ ਦਿੱਤਾ!']],
        ['seen',['Some birds I saw this morning','सुबह दिखे कुछ पक्षी','ਸਵੇਰੇ ਦਿੱਸੇ ਕੁਝ ਪੰਛੀ'],['You can keep looking.','अभी और भी दिख सकते हैं।','ਅਜੇ ਹੋਰ ਵੀ ਦਿੱਸ ਸਕਦੇ ਹਨ।']]],
      recall:[['You list gifts from a tree. Which question sounds like the pauri?','पेड़ की देन लिखी। कौन सा सवाल पौड़ी जैसा है?','ਰੁੱਖ ਦੀਆਂ ਦਾਤਾਂ ਲਿਖੀਆਂ। ਕਿਹੜਾ ਸਵਾਲ ਪਉੜੀ ਵਾਂਗ ਹੈ?'],'gifts',
        ['gifts',['Who could count all its gifts?','सारी देन कौन गिन पाएगा?','ਸਾਰੀਆਂ ਦਾਤਾਂ ਕੌਣ ਗਿਣ ਸਕੇਗਾ?'],['Think of the shade and every nest.','छाँव और हर घोंसले को सोचो।','ਛਾਂ ਤੇ ਹਰ ਆਲ੍ਹਣੇ ਬਾਰੇ ਸੋਚ।']],
        ['page',['Who filled a page first?','पहले किसका पन्ना भरा?','ਪਹਿਲਾਂ ਕਿਹਦਾ ਸਫ਼ਾ ਭਰਿਆ?'],['That measures speed.','यह तो रफ़्तार की बात है।','ਇਹ ਤਾਂ ਰਫ਼ਤਾਰ ਦੀ ਗੱਲ ਹੈ।']]],
      reflection:['What colour surprised you today?','आज कौन सा रंग देखकर हैरानी हुई?','ਅੱਜ ਕਿਹੜਾ ਰੰਗ ਵੇਖ ਕੇ ਹੈਰਾਨੀ ਹੋਈ?']
    }),
    ...study({
      stage:'teen',
      title:['One cue, many rivers','एक संकेत, कई नदियाँ','ਇਕ ਇਸ਼ਾਰਾ, ਕਈ ਦਰਿਆ'],
      goal:['Follow the change in scale.','छोटे से बड़े तक का बदलाव देखो।','ਇਕ ਤੋਂ ਅਨੇਕ ਤੱਕ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।'],
      misconception:['The rivers come first in the image.','तस्वीर में नदियाँ पहले आती हैं।','ਤਸਵੀਰ ਵਿਚ ਦਰਿਆ ਪਹਿਲਾਂ ਆਉਂਦੇ ਹਨ।'],
      scene:['For a school performance you have one voice and a pile of blue ribbons. When should the ribbons unroll?','स्कूल के मंच पर एक आवाज़ है और ढेर सारे नीले फ़ीते। फ़ीते कब खुलें?','ਸਕੂਲ ਦੀ ਸਟੇਜ ਉੱਤੇ ਇਕ ਆਵਾਜ਼ ਹੈ ਤੇ ਢੇਰ ਸਾਰੇ ਨੀਲੇ ਫੀਤੇ। ਫੀਤੇ ਕਦੋਂ ਖੁੱਲ੍ਹਣ?'],
      explanation:['Questions about power, beauty and gifts lead to a striking pair. Guru Nanak Dev Ji sets a single creative utterance beside a vast spread of rivers. The voice then turns to the Formless One.','शक्ति, सुंदरता और करतार की देन की बात के बाद गुरु नानक देव जी रचना के एक वचन से असंख्य नदियों तक ले जाते हैं। फिर सीधे निरंकार को पुकारते हैं।','ਤਾਕਤ, ਸੁੰਦਰਤਾ ਤੇ ਦਾਤਾਂ ਦੀ ਗੱਲ ਮਗਰੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਰਚਨਾ ਦੇ ਇਕ ਬੋਲ ਤੋਂ ਅਨੇਕਾਂ ਦਰਿਆਵਾਂ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ। ਫਿਰ ਸਿੱਧਾ ਨਿਰੰਕਾਰ ਨੂੰ ਸੰਬੋਧਨ ਕਰਦੇ ਹਨ।'],
      words:[['Which phrase names the rivers the ribbons represent?','फ़ीतों से दिखने वाली नदियों का ज़िक्र कहाँ है?','ਫੀਤਿਆਂ ਨਾਲ ਦਿਖਾਏ ਦਰਿਆਵਾਂ ਦਾ ਜ਼ਿਕਰ ਕਿੱਥੇ ਹੈ?'],'rivers',
        ['voice','ਏਕੋ ਕਵਾਉ',['Hold the single voice here.','यहाँ एक ही आवाज़ रहने दो।','ਇੱਥੇ ਇਕੋ ਆਵਾਜ਼ ਰਹਿਣ ਦਿਓ।']],
        ['rivers','ਲਖ ਦਰੀਆਉ',['Now let the many rivers flow.','अब नदियों को बहने दो।','ਹੁਣ ਦਰਿਆ ਵਗਣ ਦਿਓ।']]],
      application:[['A friend wants one ribbon per river. What matters for this scene?','दोस्त हर नदी का अलग फ़ीता चाहता है। दृश्य में क्या उभारोगे?','ਦੋਸਤ ਹਰ ਦਰਿਆ ਦਾ ਵੱਖਰਾ ਫੀਤਾ ਚਾਹੁੰਦਾ ਹੈ। ਦ੍ਰਿਸ਼ ਵਿਚ ਕੀ ਉਭਾਰੋਗੇ?'],'contrast',
        ['contrast',['One utterance opening into many streams','एक बोल से ढेरों धाराएँ','ਇਕ ਬੋਲ ਤੋਂ ਅਨੇਕਾਂ ਧਾਰਾਂ'],['The shift carries the wonder.','यही बदलाव हैरान करता है।','ਇਹੋ ਮੋੜ ਹੈਰਾਨ ਕਰਦਾ ਹੈ।']],
        ['tally',['A final total the audience can check','दर्शकों के लिए पक्की गिनती','ਦਰਸ਼ਕਾਂ ਲਈ ਪੱਕੀ ਗਿਣਤੀ'],['Remember the earlier questions about counting.','पहले आए हिसाब के सवाल याद करो।','ਪਹਿਲਾਂ ਆਏ ਲੇਖੇ ਦੇ ਸਵਾਲ ਚੇਤੇ ਕਰੋ।']]],
      recall:[['A mural ends at the rivers. What follows in the pauri?','चित्र नदियों पर रुका। पौड़ी में आगे क्या है?','ਤਸਵੀਰ ਦਰਿਆਵਾਂ ਉੱਤੇ ਰੁਕੀ। ਪਉੜੀ ਵਿਚ ਅੱਗੇ ਕੀ ਹੈ?'],'address',
        ['names',['A list of names','नामों की सूची','ਨਾਵਾਂ ਦੀ ਸੂਚੀ'],['Names occur earlier.','नाम पहले आए थे।','ਨਾਂ ਪਹਿਲਾਂ ਆਏ ਸਨ।']],
        ['address',['A turn towards “You”','सीधे “तू” से बात','ਸਿੱਧੀ “ਤੂੰ” ਨਾਲ ਗੱਲ'],['Listen for ਤੁਧੁ and ਤੂ.','ਤੁਧੁ और ਤੂ सुनो।','ਤੁਧੁ ਤੇ ਤੂ ਸੁਣੋ।']]],
      reflection:['Where would you let the stage go quiet?','मंच पर कहाँ ठहरना चाहोगे?','ਸਟੇਜ ਉੱਤੇ ਕਿੱਥੇ ਠਹਿਰਨਾ ਚਾਹੋਗੇ?']
    }),
    ...study({
      stage:'young',
      title:['The margin of a field book','मैदानी डायरी का हाशिया','ਡਾਇਰੀ ਦਾ ਹਾਸ਼ੀਆ'],
      goal:['Distinguish the Pen from the person attempting an account.','रचने वाली क़लम और हिसाब लिखने वाले में भेद देखें।','ਰਚਣ ਵਾਲੀ ਕਲਮ ਤੇ ਲੇਖਾ ਲਿਖਣ ਵਾਲੇ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।'],
      misconception:['The recorder is the writer in both images.','दोनों जगह लिखने वाला एक ही है।','ਦੋਵਾਂ ਥਾਵਾਂ ਤੇ ਲਿਖਣ ਵਾਲਾ ਇਕੋ ਹੈ।'],
      scene:['After a coastal survey you write “all species” in the margin. Your teammate quietly adds “seen at low tide”.','समुद्री किनारे का सर्वे पूरा हुआ। आपने लिखा “सभी प्रजातियाँ”। साथी ने आगे जोड़ दिया “जो पानी उतरने पर दिखीं”।','ਸਮੁੰਦਰੀ ਕੰਢੇ ਦਾ ਸਰਵੇਖਣ ਮੁੱਕਿਆ। ਤੁਸੀਂ ਲਿਖਿਆ “ਸਾਰੀਆਂ ਕਿਸਮਾਂ”। ਸਾਥੀ ਨੇ ਅੱਗੇ ਜੋੜ ਦਿੱਤਾ “ਜੋ ਪਾਣੀ ਲਹਿਣ ਤੇ ਦਿੱਸੀਆਂ”।'],
      explanation:['An image of the Creator’s flowing Pen encompasses diverse lives. Guru Nanak Dev Ji then asks who could write that account. Even a good record has a vantage point.','करतार की चलती क़लम के चित्र में तरह-तरह के जीव समाते हैं। फिर गुरु नानक देव जी पूछते हैं, यह लेखा कौन लिख पाएगा? अच्छा रिकॉर्ड भी किसी एक नज़र से बनता है।','ਕਰਤਾਰ ਦੀ ਚੱਲਦੀ ਕਲਮ ਦੀ ਤਸਵੀਰ ਵਿਚ ਭਾਂਤ ਭਾਂਤ ਦੇ ਜੀਅ ਸਮਾਉਂਦੇ ਹਨ। ਫਿਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪੁੱਛਦੇ ਹਨ, ਇਹ ਲੇਖਾ ਕੌਣ ਲਿਖ ਸਕੇਗਾ? ਚੰਗੇ ਰਿਕਾਰਡ ਦੀ ਵੀ ਇਕ ਹੱਦ ਹੁੰਦੀ ਹੈ।'],
      words:[['Which word names the instrument?','लिखने का साधन कौन सा है?','ਲਿਖਣ ਦਾ ਸਾਧਨ ਕਿਹੜਾ ਹੈ?'],'pen',
        ['account','ਲੇਖਾ',['This is the account itself.','यह ख़ुद हिसाब है।','ਇਹ ਆਪ ਲੇਖਾ ਹੈ।']],
        ['pen','ਕਲਾਮ',['Here the image is a pen.','यहाँ क़लम का चित्र है।','ਇੱਥੇ ਕਲਮ ਦੀ ਤਸਵੀਰ ਹੈ।']]],
      reading:[['Why keep your teammate’s addition?','साथी के शब्द क्यों रहने दें?','ਸਾਥੀ ਦੇ ਸ਼ਬਦ ਕਿਉਂ ਰਹਿਣ ਦਿਓਗੇ?'],'scope',
        ['scope',['It marks what we could observe.','इससे पता चलता है हम क्या देख पाए।','ਇਸ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਅਸੀਂ ਕੀ ਵੇਖ ਸਕੇ।'],['A precise limit makes the record useful.','हद साफ़ होने से रिकॉर्ड काम आता है।','ਹੱਦ ਸਾਫ਼ ਹੋਣ ਨਾਲ ਰਿਕਾਰਡ ਕੰਮ ਆਉਂਦਾ ਹੈ।']],
        ['erase',['It shows we cannot record anything reliably.','इससे दिखता है कि किसी भी दर्ज बात का भरोसा नहीं।','ਇਸ ਤੋਂ ਦਿਸਦਾ ਹੈ ਕਿ ਕਿਸੇ ਵੀ ਦਰਜ ਗੱਲ ਦਾ ਭਰੋਸਾ ਨਹੀਂ।'],['A partial survey can still be accurate.','अधूरा सर्वे भी सही हो सकता है।','ਅਧੂਰਾ ਸਰਵੇਖਣ ਵੀ ਸਹੀ ਹੋ ਸਕਦਾ ਹੈ।']]],
      recall:[['A map labels every street. Which question echoes ਲੇਖਾ?','नक़्शे में हर गली का नाम है। कौन सा सवाल ਲੇਖਾ की याद दिलाता है?','ਨਕਸ਼ੇ ਵਿਚ ਹਰ ਗਲੀ ਦਾ ਨਾਂ ਹੈ। ਕਿਹੜਾ ਸਵਾਲ ਲੇਖਾ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹੈ?'],'lives',
        ['ink',['What ink did they use?','कौन सी स्याही लगी?','ਕਿਹੜੀ ਸਿਆਹੀ ਲੱਗੀ?'],['The Pen is an image here.','क़लम यहाँ एक बिंब है।','ਕਲਮ ਇੱਥੇ ਇਕ ਮਿਸਾਲ ਹੈ।']],
        ['lives',['Could it capture every life here?','क्या इसमें हर जीवन समा सकेगा?','ਕੀ ਇਸ ਵਿਚ ਹਰ ਜੀਵਨ ਸਮਾ ਸਕੇਗਾ?'],['The scale of the task comes back.','काम की विशालता फिर दिखती है।','ਕੰਮ ਦਾ ਪਸਾਰਾ ਮੁੜ ਦਿਸਦਾ ਹੈ।']]],
      reflection:['Where would you add a careful qualifier?','आप कहाँ थोड़ी और सफ़ाई देना चाहेंगे?','ਤੁਸੀਂ ਕਿੱਥੇ ਥੋੜ੍ਹਾ ਹੋਰ ਸਪਸ਼ਟ ਕਰਨਾ ਚਾਹੋਗੇ?']
    }),
    ...study({
      stage:'adult',
      title:['After the thank-you list','धन्यवाद की सूची के बाद','ਧੰਨਵਾਦ ਦੀ ਸੂਚੀ ਪਿੱਛੋਂ'],
      goal:['Hear a question about gifts turn into prayer.','करतार की देन के सवाल से अरदास तक का मोड़ सुनें।','ਦਾਤਾਂ ਦੇ ਸਵਾਲ ਤੋਂ ਅਰਦਾਸ ਤੱਕ ਦਾ ਮੋੜ ਸੁਣੋ।'],
      misconception:['The ending completes the account.','अंत में पूरा हिसाब मिल गया।','ਅਖ਼ੀਰ ਵਿਚ ਸਾਰਾ ਹਿਸਾਬ ਮਿਲ ਗਿਆ।'],
      scene:['After a family wedding you find another borrowed pot. Nobody remembers who brought it. Your thank-you list keeps growing.','शादी के बाद एक और उधार का पतीला मिला। कौन लाया था, याद नहीं। धन्यवाद की सूची बढ़ती जा रही है।','ਵਿਆਹ ਮਗਰੋਂ ਇਕ ਹੋਰ ਮੰਗਵੀਂ ਦੇਗ ਮਿਲੀ। ਕੌਣ ਲਿਆਇਆ ਸੀ, ਯਾਦ ਨਹੀਂ। ਧੰਨਵਾਦ ਵਾਲੀ ਸੂਚੀ ਵਧਦੀ ਜਾਂਦੀ ਹੈ।'],
      explanation:['After the gifts and the rivers, Guru Nanak Dev Ji speaks directly to the Formless One. Even offering oneself once feels beyond reach. What pleases the One becomes the measure of good action.','उपहारों और नदियों के ज़िक्र के बाद गुरु नानक देव जी सीधे निरंकार से बात करते हैं। एक बार भी वार जाने की सामर्थ्य कहाँ! भले काम की कसौटी है जो उसे भाए।','ਦਾਤਾਂ ਤੇ ਦਰਿਆਵਾਂ ਮਗਰੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਿੱਧਾ ਨਿਰੰਕਾਰ ਨਾਲ ਗੱਲ ਕਰਦੇ ਹਨ। ਇਕ ਵਾਰ ਵੀ ਵਾਰ ਜਾਣ ਦੀ ਸਮਰੱਥਾ ਕਿੱਥੇ! ਭਲੇ ਕੰਮ ਦੀ ਕਸਵੱਟੀ ਹੈ ਜੋ ਉਸ ਨੂੰ ਭਾਵੇ।'],
      words:[['Which word addresses the Formless One?','निराकार को किस शब्द से पुकारा है?','ਰੂਪ ਰਹਿਤ ਨੂੰ ਕਿਹੜੇ ਸ਼ਬਦ ਨਾਲ ਸੰਬੋਧਨ ਕੀਤਾ ਹੈ?'],'formless',
        ['formless','ਨਿਰੰਕਾਰ',['The final line names the One addressed.','आख़िरी पंक्ति से पता चलता है किससे बात है।','ਅਖ਼ੀਰਲੀ ਤੁਕ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿਸ ਨਾਲ ਗੱਲ ਹੈ।']],
        ['gift','ਦਾਤਿ',['A gift prompts the question earlier.','पहले करतार की देन का सवाल था।','ਪਹਿਲਾਂ ਦਾਤ ਦਾ ਸਵਾਲ ਸੀ।']]],
      reading:[['What changes with ਤੁਧੁ?','ਤੁਧੁ के साथ क्या बदला?','ਤੁਧੁ ਨਾਲ ਕੀ ਬਦਲਿਆ?'],'you',
        ['total',['The last gift is counted.','आख़िरी उपहार गिन लिया।','ਅਖ਼ੀਰਲੀ ਦਾਤ ਗਿਣ ਲਈ।'],['The earlier question about measuring gifts remains open.','करतार की देन कितनी है, यह सवाल अभी खुला है।','ਦਾਤਾਂ ਦੇ ਮਾਪ ਦਾ ਸਵਾਲ ਅਜੇ ਖੁੱਲ੍ਹਾ ਹੈ।']],
        ['you',['The speaker turns to what pleases You.','बात इस पर आई कि तुझे क्या भाता है।','ਗੱਲ ਇਸ ਤੇ ਆਈ ਕਿ ਤੈਨੂੰ ਕੀ ਭਾਉਂਦਾ ਹੈ।'],['ਭਲੀ ਕਾਰ now has a reference beyond my own preference.','भलाई की कसौटी मेरी अपनी पसंद से आगे जाती है।','ਭਲਾਈ ਦੀ ਕਸਵੱਟੀ ਮੇਰੀ ਆਪਣੀ ਪਸੰਦ ਤੋਂ ਅੱਗੇ ਜਾਂਦੀ ਹੈ।']]],
      recall:[['A trustee says, “The vote settled what pleases the One.” What did it establish?','कोई कहे, “वोट से पता चला करतार को क्या भाता है।” वोट क्या बताता है?','ਕੋਈ ਆਖੇ, “ਵੋਟ ਤੋਂ ਪਤਾ ਲੱਗਾ ਕਰਤਾਰ ਨੂੰ ਕੀ ਭਾਉਂਦਾ ਹੈ।” ਵੋਟ ਕੀ ਦੱਸਦੀ ਹੈ?'],'vote',
        ['vote',['The voters’ preference','मतदाताओं की पसंद','ਵੋਟਰਾਂ ਦੀ ਪਸੰਦ'],['ਤੁਧੁ addresses the One.','ਤੁਧੁ यहाँ करतार के लिए है।','ਤੁਧੁ ਇੱਥੇ ਕਰਤਾਰ ਲਈ ਹੈ।']],
        ['will',['Divine approval','करतार की मंज़ूरी','ਕਰਤਾਰ ਦੀ ਮਨਜ਼ੂਰੀ'],['A vote can settle a plan without settling that.','मतदान से योजना तय हो सकती है। इतना ही।','ਵੋਟਾਂ ਨਾਲ ਯੋਜਨਾ ਦਾ ਫ਼ੈਸਲਾ ਹੋ ਸਕਦਾ ਹੈ। ਬੱਸ।']]],
      reflection:['Whose small gift came to mind?','किसकी छोटी सी भेंट याद आई?','ਕਿਹਦੀ ਨਿੱਕੀ ਜਿਹੀ ਭੇਟ ਚੇਤੇ ਆਈ?']
    })
  ]
};
