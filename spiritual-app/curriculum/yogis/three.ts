import type { Objective } from '../../shared/v1';
import { study } from '../creation/study';

export const three:Objective = {
  id:'japji.30', order:30, passageId:'japji.30',
  lineIds:['jp.300','jp.301','jp.302','jp.303','jp.304','jp.305'],
  author:'Guru Nanak Dev Ji', ang:7, prerequisites:['japji.29'],
  quote:`ਏਕਾ ਮਾਈ ਜੁਗਤਿ ਵਿਆਈ ਤਿਨਿ ਚੇਲੇ ਪਰਵਾਣੁ ॥
ਇਕੁ ਸੰਸਾਰੀ ਇਕੁ ਭੰਡਾਰੀ ਇਕੁ ਲਾਏ ਦੀਬਾਣੁ ॥
ਜਿਵ ਤਿਸੁ ਭਾਵੈ ਤਿਵੈ ਚਲਾਵੈ ਜਿਵ ਹੋਵੈ ਫੁਰਮਾਣੁ ॥
ਓਹੁ ਵੇਖੈ ਓਨਾ ਨਦਰਿ ਨ ਆਵੈ ਬਹੁਤਾ ਏਹੁ ਵਿਡਾਣੁ ॥
ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥
ਆਦਿ ਅਨੀਲੁ ਅਨਾਦਿ ਅਨਾਹਤਿ ਜੁਗੁ ਜੁਗੁ ਏਕੋ ਵੇਸੁ ॥੩੦॥`,
  variants:[
    ...study({
      stage:'child',
      title:['Three little flags','तीन छोटी झंडियाँ','ਤਿੰਨ ਨਿੱਕੀਆਂ ਝੰਡੀਆਂ'],
      goal:['Hear how three jobs are introduced.','सुनो, तीन काम कैसे बताए हैं।','ਸੁਣੋ, ਤਿੰਨ ਕੰਮ ਕਿਵੇਂ ਦੱਸੇ ਹਨ।'],
      misconception:['Three jobs mean three different bows at the end.','तीन काम हैं तो अंत में तीन अलग प्रणाम होंगे।','ਤਿੰਨ ਕੰਮ ਹਨ ਤਾਂ ਅੰਤ ਵਿਚ ਤਿੰਨ ਵੱਖਰੇ ਪ੍ਰਣਾਮ ਹੋਣਗੇ।'],
      scene:['Put a little paper flag beside each ਇਕੁ in the second line. How many flags did you need?','दूसरी पंक्ति में हर ਇਕੁ के पास काग़ज़ की झंडी रखो। कितनी लगीं?','ਦੂਜੀ ਤੁਕ ਵਿਚ ਹਰ ਇਕੁ ਕੋਲ ਕਾਗਜ਼ ਦੀ ਝੰਡੀ ਰੱਖ। ਕਿੰਨੀਆਂ ਲੱਗੀਆਂ?'],
      explanation:['Guru Nanak Dev Ji tells of one mother and three figures with different jobs. One looks after the stores. Follow the words to the end. The greeting still goes to the One.','गुरु नानक देव जी एक माँ और तीन जनों की बात करते हैं। तीनों के काम अलग हैं। एक भंडार सँभालता है। अंत तक पढ़ो। प्रणाम फिर उसी एक करतार को है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇਕ ਮਾਂ ਤੇ ਤਿੰਨ ਜਣਿਆਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਤਿੰਨਾਂ ਦੇ ਕੰਮ ਵੱਖ ਹਨ। ਇਕ ਭੰਡਾਰ ਸੰਭਾਲਦਾ ਹੈ। ਅੰਤ ਤੱਕ ਪੜ੍ਹ। ਪ੍ਰਣਾਮ ਫਿਰ ਉਸੇ ਇਕ ਕਰਤਾਰ ਨੂੰ ਹੈ।'],
      words:[['Which word goes with the storekeeper?','भंडार सँभालने वाला शब्द कौन सा है?','ਭੰਡਾਰ ਸੰਭਾਲਣ ਵਾਲਾ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?'],'keeper',
        ['keeper','ਭੰਡਾਰੀ',['Find your middle flag.','बीच की झंडी देखो।','ਵਿਚਾਲੇ ਵਾਲੀ ਝੰਡੀ ਵੇਖ।']],
        ['mother','ਮਾਈ',['This is the mother in the opening.','यह शुरू में आई माँ है।','ਇਹ ਮੁੱਢ ਵਿਚ ਆਈ ਮਾਂ ਹੈ।']]],
      reading:[['What do the three flags mark?','तीन झंडियाँ क्या दिखाती हैं?','ਤਿੰਨ ਝੰਡੀਆਂ ਕੀ ਦੱਸਦੀਆਂ ਹਨ?'],'jobs',
        ['bows',['Three greetings','तीन प्रणाम','ਤਿੰਨ ਪ੍ਰਣਾਮ'],['Look further down for ਆਦੇਸੁ.','ਆਦੇਸੁ नीचे ढूँढ़ो।','ਆਦੇਸੁ ਹੇਠਾਂ ਲੱਭ।']],
        ['jobs',['Three different jobs','तीन अलग काम','ਤਿੰਨ ਵੱਖਰੇ ਕੰਮ'],['Each ਇਕੁ starts another part.','हर ਇਕੁ से नया हिस्सा खुलता है।','ਹਰ ਇਕੁ ਤੋਂ ਨਵਾਂ ਹਿੱਸਾ ਤੁਰਦਾ ਹੈ।']]],
      recall:[['At the end, what sits between the two greetings?','अंत में दोनों प्रणाम के बीच क्या है?','ਅੰਤ ਵਿਚ ਦੋਵੇਂ ਪ੍ਰਣਾਮਾਂ ਵਿਚਾਲੇ ਕੀ ਹੈ?'],'one',
        ['one','ਤਿਸੈ',['They point to the same One.','दोनों उसी एक के लिए हैं।','ਦੋਵੇਂ ਉਸੇ ਇਕ ਲਈ ਹਨ।']],
        ['three','ਤਿਨਿ',['That belongs to the earlier picture.','यह पहले की तस्वीर में आता है।','ਇਹ ਪਹਿਲੀ ਤਸਵੀਰ ਵਿਚ ਆਉਂਦਾ ਹੈ।']]],
      reflection:['Where would you put a flag for a new sound?','नई आवाज़ के लिए झंडी कहाँ रखोगे?','ਨਵੀਂ ਆਵਾਜ਼ ਲਈ ਝੰਡੀ ਕਿੱਥੇ ਰੱਖੇਂਗਾ?']
    }),
    ...study({
      stage:'teen',
      title:['Who gives the cue?','इशारा किसका है?','ਇਸ਼ਾਰਾ ਕਿਹਦਾ ਹੈ?'],
      goal:['Notice the turn from three roles to one command.','तीन भूमिकाओं से एक हुक्म तक का मोड़ देखो।','ਤਿੰਨ ਭੂਮਿਕਾਵਾਂ ਤੋਂ ਇਕ ਹੁਕਮ ਤੱਕ ਦਾ ਮੋੜ ਵੇਖੋ।'],
      misconception:['Separate roles mean each acts independently.','अलग काम यानी हर कोई अपनी मर्ज़ी से चलता है।','ਵੱਖਰੇ ਕੰਮ ਭਾਵ ਹਰ ਕੋਈ ਆਪਣੀ ਮਰਜ਼ੀ ਨਾਲ ਚੱਲਦਾ ਹੈ।'],
      scene:['At a school play one student runs lights, another sound and a third the curtain. They all watch the same cue. Could that help explain a change in the pauri?','स्कूल के नाटक में एक बच्चा बत्तियाँ, दूसरा आवाज़ और तीसरा परदा सँभालता है। तीनों एक इशारा देखते हैं। क्या इससे पौड़ी का मोड़ समझ सकते हो?','ਸਕੂਲ ਦੇ ਨਾਟਕ ਵਿਚ ਇਕ ਬੱਚਾ ਬੱਤੀਆਂ, ਦੂਜਾ ਆਵਾਜ਼ ਤੇ ਤੀਜਾ ਪਰਦਾ ਸੰਭਾਲਦਾ ਹੈ। ਤਿੰਨੇ ਇਕ ਇਸ਼ਾਰਾ ਵੇਖਦੇ ਹਨ। ਕੀ ਇਸ ਤੋਂ ਪਉੜੀ ਦਾ ਮੋੜ ਸਮਝ ਸਕਦੇ ਹੋ?'],
      explanation:['A familiar picture of three roles comes first. Guru Nanak Dev Ji then speaks of how things move by the will and command of the One. Listen for the change after the three uses of ਇਕੁ.','पहले तीन भूमिकाओं की जानी-पहचानी तस्वीर आती है। फिर गुरु नानक देव जी एक करतार की रज़ा और हुक्म से सब चलने की बात करते हैं। तीन बार ਇਕੁ के बाद बदलाव सुनो।','ਪਹਿਲਾਂ ਤਿੰਨ ਭੂਮਿਕਾਵਾਂ ਦੀ ਜਾਣੀ ਪਛਾਣੀ ਤਸਵੀਰ ਆਉਂਦੀ ਹੈ। ਫਿਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇਕ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਤੇ ਹੁਕਮ ਨਾਲ ਸਭ ਚੱਲਣ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਤਿੰਨ ਵਾਰ ਇਕੁ ਪਿੱਛੋਂ ਬਦਲਾਅ ਸੁਣੋ।'],
      words:[['Which word points to command?','हुक्म की ओर इशारा कौन सा शब्द करता है?','ਹੁਕਮ ਵੱਲ ਇਸ਼ਾਰਾ ਕਿਹੜਾ ਸ਼ਬਦ ਕਰਦਾ ਹੈ?'],'order',
        ['court','ਦੀਬਾਣੁ',['The court belongs to one of the three roles.','दरबार का ज़िक्र तीन कामों में है।','ਦਰਬਾਰ ਦਾ ਜ਼ਿਕਰ ਤਿੰਨ ਕੰਮਾਂ ਵਿਚ ਹੈ।']],
        ['order','ਫੁਰਮਾਣੁ',['This closes the next line.','यह अगली पंक्ति का आख़िरी शब्द है।','ਇਹ ਅਗਲੀ ਤੁਕ ਦਾ ਅਖ਼ੀਰਲਾ ਸ਼ਬਦ ਹੈ।']]],
      reading:[['What does the stage example help you see?','मंच की मिसाल से क्या समझ आता है?','ਸਟੇਜ ਦੀ ਮਿਸਾਲ ਤੋਂ ਕੀ ਸਮਝ ਆਉਂਦੀ ਹੈ?'],'link',
        ['link',['Different tasks can follow one direction.','अलग काम एक ही इशारे से चल सकते हैं।','ਵੱਖਰੇ ਕੰਮ ਇਕੋ ਇਸ਼ਾਰੇ ਨਾਲ ਚੱਲ ਸਕਦੇ ਹਨ।'],['That helps explain the turn towards ਫੁਰਮਾਣੁ.','इससे ਫੁਰਮਾਣੁ तक का मोड़ समझ आता है।','ਇਸ ਤੋਂ ਫੁਰਮਾਣੁ ਤੱਕ ਦਾ ਮੋੜ ਸਮਝ ਆਉਂਦਾ ਹੈ।']],
        ['boss',['The student with the curtain must direct the others.','परदे वाला ही बाक़ी दोनों को चलाता होगा।','ਪਰਦੇ ਵਾਲਾ ਹੀ ਬਾਕੀ ਦੋਵਾਂ ਨੂੰ ਚਲਾਉਂਦਾ ਹੋਵੇਗਾ।'],['Coming last in a list gives no extra authority.','अंत में नाम आने से अधिकार नहीं बढ़ता।','ਅਖ਼ੀਰ ਵਿਚ ਨਾਂ ਆਉਣ ਨਾਲ ਅਧਿਕਾਰ ਨਹੀਂ ਵਧਦਾ।']]],
      recall:[['A captain calls every instruction “divine command”. Where does the comparison stop?','कप्तान हर बात को “करतार का हुक्म” कहता है। मिसाल कहाँ रुकती है?','ਕਪਤਾਨ ਹਰ ਗੱਲ ਨੂੰ “ਕਰਤਾਰ ਦਾ ਹੁਕਮ” ਆਖਦਾ ਹੈ। ਮਿਸਾਲ ਕਿੱਥੇ ਰੁਕਦੀ ਹੈ?'],'human',
        ['team',['A captain speaks for the One if the team agrees.','टीम मान ले तो कप्तान करतार की ओर से बोलता है।','ਟੀਮ ਮੰਨ ਲਵੇ ਤਾਂ ਕਪਤਾਨ ਕਰਤਾਰ ਵੱਲੋਂ ਬੋਲਦਾ ਹੈ।'],['Agreement tells us about the team.','सहमति से टीम की राय पता लगी।','ਸਹਿਮਤੀ ਤੋਂ ਟੀਮ ਦੀ ਰਾਇ ਪਤਾ ਲੱਗੀ।']],
        ['human',['A team instruction is still a human decision.','टीम का निर्देश इंसान का फ़ैसला ही है।','ਟੀਮ ਦੀ ਹਦਾਇਤ ਮਨੁੱਖ ਦਾ ਫ਼ੈਸਲਾ ਹੀ ਹੈ।'],['The pauri speaks of the will of the One.','पौड़ी में करतार की रज़ा की बात है।','ਪਉੜੀ ਵਿਚ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਦੀ ਗੱਲ ਹੈ।']]],
      reflection:['Where else do separate tasks fit together?','कहाँ और अलग काम मिलकर चलते हैं?','ਹੋਰ ਕਿੱਥੇ ਵੱਖਰੇ ਕੰਮ ਰਲ ਕੇ ਚੱਲਦੇ ਹਨ?']
    }),
    ...study({
      stage:'young',
      title:['An arrow with one head','एक तरफ़ जाता तीर','ਇਕ ਪਾਸੇ ਜਾਂਦਾ ਤੀਰ'],
      goal:['Follow who sees whom and why this evokes wonder.','कौन किसे देखता है और आश्चर्य कहाँ है, समझें।','ਕੌਣ ਕਿਸ ਨੂੰ ਵੇਖਦਾ ਹੈ ਤੇ ਅਚੰਭਾ ਕਿੱਥੇ ਹੈ, ਸਮਝੋ।'],
      misconception:['Seeing always runs both ways.','देखना हमेशा दोनों ओर से होता है।','ਵੇਖਣਾ ਹਮੇਸ਼ਾ ਦੋਵਾਂ ਪਾਸਿਆਂ ਤੋਂ ਹੁੰਦਾ ਹੈ।'],
      scene:['A friend diagrams the fourth line with a double arrow. “If one sees the other, surely they see each other?” Check the verbs before you agree.','दोस्त ने चौथी पंक्ति के लिए दोनों तरफ़ जाता तीर बनाया। “एक देखेगा तो दूसरा भी देखेगा न?” हाँ कहने से पहले क्रियाएँ देखें।','ਦੋਸਤ ਨੇ ਚੌਥੀ ਤੁਕ ਲਈ ਦੋਵੇਂ ਪਾਸੇ ਜਾਂਦਾ ਤੀਰ ਬਣਾਇਆ। “ਇਕ ਵੇਖੇਗਾ ਤਾਂ ਦੂਜਾ ਵੀ ਵੇਖੇਗਾ ਨਾ?” ਹਾਂ ਆਖਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਿਆਵਾਂ ਵੇਖੋ।'],
      explanation:['After the three figures and the divine command, Guru Nanak Dev Ji speaks of the One who sees while remaining unseen by them. The line voices wonder at that difference.','तीन जनों और हुक्म के बाद गुरु नानक देव जी उस एक की बात करते हैं जो देखता है, पर उन्हें दिखाई नहीं देता। इसी अंतर पर विस्मय है।','ਤਿੰਨ ਜਣਿਆਂ ਤੇ ਹੁਕਮ ਪਿੱਛੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਉਸ ਇਕ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਵੇਖਦਾ ਹੈ ਪਰ ਉਨ੍ਹਾਂ ਨੂੰ ਦਿਸਦਾ ਨਹੀਂ। ਇਸੇ ਫ਼ਰਕ ਉੱਤੇ ਅਚੰਭਾ ਹੈ।'],
      words:[['Which part challenges the return arrow?','वापसी के तीर पर कौन से शब्द सवाल उठाते हैं?','ਮੁੜਵੇਂ ਤੀਰ ਉੱਤੇ ਕਿਹੜੇ ਸ਼ਬਦ ਸਵਾਲ ਚੁੱਕਦੇ ਹਨ?'],'unseen',
        ['unseen','ਨਦਰਿ ਨ ਆਵੈ',['The ਨ matters here.','यहाँ ਨ पर ध्यान दें।','ਇੱਥੇ ਨ ਵੱਲ ਧਿਆਨ ਦਿਓ।']],
        ['sees','ਓਹੁ ਵੇਖੈ',['This gives the first arrow.','इससे पहला तीर बनता है।','ਇਸ ਤੋਂ ਪਹਿਲਾ ਤੀਰ ਬਣਦਾ ਹੈ।']]],
      reading:[['What would disappear with a double arrow?','दोनों ओर तीर बनाने से क्या खो जाएगा?','ਦੋਵੇਂ ਪਾਸੇ ਤੀਰ ਬਣਾਉਣ ਨਾਲ ਕੀ ਗੁਆਚੇਗਾ?'],'wonder',
        ['roles',['The difference between the three roles','तीनों भूमिकाओं का फ़र्क़','ਤਿੰਨ ਭੂਮਿਕਾਵਾਂ ਦਾ ਫ਼ਰਕ'],['Those roles are listed separately earlier.','तीनों काम पहले अलग-अलग आए हैं।','ਤਿੰਨੇ ਕੰਮ ਪਹਿਲਾਂ ਵੱਖੋ ਵੱਖ ਆਏ ਹਨ।']],
        ['wonder',['The contrast that leads to wonder','वह अंतर जिस पर अचंभा है','ਉਹ ਫ਼ਰਕ ਜਿਸ ਉੱਤੇ ਅਚੰਭਾ ਹੈ'],['ਵਿਡਾਣੁ follows the two directions of sight.','दोनों ओर की बात के बाद ਵਿਡਾਣੁ है।','ਦੋਵੇਂ ਪਾਸਿਆਂ ਦੀ ਗੱਲ ਮਗਰੋਂ ਵਿਡਾਣੁ ਹੈ।']]],
      recall:[['A reader paraphrases the line as “Nobody sees.” Which words restore the missing half?','किसी ने सार लिखा “कोई नहीं देखता।” अधूरी बात कौन से शब्द पूरी करते हैं?','ਕਿਸੇ ਨੇ ਸਾਰ ਲਿਖਿਆ “ਕੋਈ ਨਹੀਂ ਵੇਖਦਾ।” ਅਧੂਰੀ ਗੱਲ ਕਿਹੜੇ ਸ਼ਬਦ ਪੂਰੀ ਕਰਦੇ ਹਨ?'],'sees',
        ['sees','ਓਹੁ ਵੇਖੈ',['The One sees.','वह एक देखता है।','ਉਹ ਇਕ ਵੇਖਦਾ ਹੈ।']],
        ['wonder','ਬਹੁਤਾ ਏਹੁ ਵਿਡਾਣੁ',['This names the wonder that follows.','यह उसके बाद का विस्मय है।','ਇਹ ਉਸ ਪਿੱਛੋਂ ਆਇਆ ਅਚੰਭਾ ਹੈ।']]],
      reflection:['Which small word changed your drawing most?','किस छोटे शब्द से आपके चित्र में सबसे ज़्यादा फ़र्क़ पड़ा?','ਕਿਹੜੇ ਨਿੱਕੇ ਸ਼ਬਦ ਨੇ ਤੁਹਾਡੀ ਤਸਵੀਰ ਸਭ ਤੋਂ ਵੱਧ ਬਦਲੀ?']
    }),
    ...study({
      stage:'adult',
      title:['Where a retelling ends','कहानी कहाँ रोकें?','ਕਹਾਣੀ ਕਿੱਥੇ ਰੋਕੀਏ?'],
      goal:['Distinguish a familiar creation story from the direction of the full pauri.','जानी-पहचानी सृष्टि कथा और पूरी पौड़ी का रुख समझें।','ਜਾਣੀ ਪਛਾਣੀ ਸ੍ਰਿਸ਼ਟੀ ਦੀ ਕਥਾ ਤੇ ਪੂਰੀ ਪਉੜੀ ਦਾ ਰੁਖ ਸਮਝੋ।'],
      misconception:['The three figures are the final recipients of the salutation.','अंत में तीनों को प्रणाम है।','ਅੰਤ ਵਿਚ ਤਿੰਨਾਂ ਨੂੰ ਪ੍ਰਣਾਮ ਹੈ।'],
      scene:['An elder tells the family about creating, sustaining and bringing things to an end. A child asks, “Does this pauri stop with those three?”','घर के बड़े सृष्टि बनाने, सँभालने और समेटने की कथा सुनाते हैं। बच्चा पूछता है, “क्या पौड़ी उन तीनों पर ख़त्म हो जाती है?”','ਘਰ ਦੇ ਵੱਡੇ ਸ੍ਰਿਸ਼ਟੀ ਬਣਾਉਣ, ਸੰਭਾਲਣ ਤੇ ਸਮੇਟਣ ਦੀ ਕਥਾ ਸੁਣਾਉਂਦੇ ਹਨ। ਬੱਚਾ ਪੁੱਛਦਾ ਹੈ, “ਕੀ ਪਉੜੀ ਉਨ੍ਹਾਂ ਤਿੰਨਾਂ ਉੱਤੇ ਮੁੱਕ ਜਾਂਦੀ ਹੈ?”'],
      explanation:['One traditional reading recognises these roles in the opening image of one mother and three figures. Guru Nanak Dev Ji goes on to divine command, the wonder of the unseen One and a salutation.','एक पारंपरिक व्याख्या में एक माँ और तीन जनों की छवि में ये काम पहचाने जाते हैं। गुरु नानक देव जी आगे हुक्म, अदृश्य करतार के अचरज और प्रणाम तक ले जाते हैं।','ਇਕ ਰਵਾਇਤੀ ਵਿਆਖਿਆ ਵਿਚ ਇਕ ਮਾਂ ਤੇ ਤਿੰਨ ਜਣਿਆਂ ਦੀ ਮਿਸਾਲ ਵਿਚ ਇਹ ਕੰਮ ਪਛਾਣੇ ਜਾਂਦੇ ਹਨ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਅੱਗੇ ਹੁਕਮ, ਅਣਦਿੱਸਦੇ ਕਰਤਾਰ ਦੇ ਅਚੰਭੇ ਤੇ ਪ੍ਰਣਾਮ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ।'],
      words:[['Which words introduce the mother?','माँ का ज़िक्र कहाँ शुरू होता है?','ਮਾਂ ਦੀ ਗੱਲ ਕਿੱਥੋਂ ਤੁਰਦੀ ਹੈ?'],'mother',
        ['three','ਤਿਨਿ ਚੇਲੇ',['This is the group of three.','यह तीनों का ज़िक्र है।','ਇਹ ਤਿੰਨਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ।']],
        ['mother','ਏਕਾ ਮਾਈ',['The opening begins with one mother.','आरंभ एक माँ से होता है।','ਮੁੱਢ ਇਕ ਮਾਂ ਤੋਂ ਬੱਝਦਾ ਹੈ।']]],
      reading:[['Which reply keeps the whole movement?','कौन सा जवाब पूरी पौड़ी का रुख रखता है?','ਕਿਹੜੇ ਜਵਾਬ ਵਿਚ ਪੂਰੀ ਪਉੜੀ ਦਾ ਰੁਖ ਹੈ?'],'turn',
        ['turn',['We hear of three, then of the One whose command guides things.','तीन की बात के बाद उस एक की बात है जिसके हुक्म से सब चलता है।','ਤਿੰਨਾਂ ਪਿੱਛੋਂ ਉਸ ਇਕ ਦੀ ਗੱਲ ਹੈ ਜਿਸ ਦੇ ਹੁਕਮ ਨਾਲ ਸਭ ਚੱਲਦਾ ਹੈ।'],['The closing ਤਿਸੈ helps the child follow that turn.','अंत का ਤਿਸੈ बच्चे को यह मोड़ दिखाता है।','ਅੰਤ ਦਾ ਤਿਸੈ ਬੱਚੇ ਨੂੰ ਇਹ ਮੋੜ ਵਿਖਾਉਂਦਾ ਹੈ।']],
        ['equal',['We hear of three and the greeting goes to each in turn.','तीन की बात है और बारी-बारी से तीनों को प्रणाम है।','ਤਿੰਨਾਂ ਦੀ ਗੱਲ ਹੈ ਤੇ ਵਾਰੋ ਵਾਰੀ ਤਿੰਨਾਂ ਨੂੰ ਪ੍ਰਣਾਮ ਹੈ।'],['The three uses of ਇਕੁ occur before the salutation.','तीन बार ਇਕੁ प्रणाम से पहले है।','ਤਿੰਨ ਵਾਰ ਇਕੁ ਪ੍ਰਣਾਮ ਤੋਂ ਪਹਿਲਾਂ ਹੈ।']]],
      recall:[['A recording starts just before the shared closing lines. Which cue identifies pauri 30?','रिकॉर्डिंग साझा अंत से ठीक पहले चलती है। पौड़ी ३० कैसे पहचानेंगे?','ਰਿਕਾਰਡਿੰਗ ਸਾਂਝੇ ਅੰਤ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਤੁਰਦੀ ਹੈ। ਪਉੜੀ ੩੦ ਕਿਵੇਂ ਪਛਾਣੋਗੇ?'],'wonder',
        ['parting',['Meeting and parting','मिलना और बिछुड़ना','ਮੇਲ ਤੇ ਵਿਛੋੜਾ'],['That leads into the ending of 29.','यह २९ के अंत से पहले है।','ਇਹ ੨੯ ਦੇ ਅੰਤ ਤੋਂ ਪਹਿਲਾਂ ਹੈ।']],
        ['wonder',['Wonder at the One who sees unseen','देखकर भी दिखाई न देने वाले का अचरज','ਵੇਖ ਕੇ ਵੀ ਨਾ ਦਿਸਣ ਵਾਲੇ ਦਾ ਅਚੰਭਾ'],['ਵਿਡਾਣੁ leads into this occurrence.','यहाँ पहले ਵਿਡਾਣੁ है।','ਇੱਥੇ ਪਹਿਲਾਂ ਵਿਡਾਣੁ ਹੈ।']]],
      reflection:['Which part of a familiar story do you tend to leave out?','सुनी हुई कहानी का कौन सा हिस्सा आप अक्सर छोड़ देते हैं?','ਸੁਣੀ ਕਹਾਣੀ ਦਾ ਕਿਹੜਾ ਹਿੱਸਾ ਤੁਸੀਂ ਅਕਸਰ ਛੱਡ ਦਿੰਦੇ ਹੋ?']
    })
  ]
};
