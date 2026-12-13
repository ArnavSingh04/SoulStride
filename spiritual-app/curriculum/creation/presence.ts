import type { Objective } from '../../shared/v1';
import { study } from './study';

export const presence:Objective = {
  id:'japji.19', order:19.5, passageId:'japji.19',
  lineIds:['jp.166','jp.167','jp.168','jp.169','jp.170','jp.171'],
  author:'Guru Nanak Dev Ji', ang:4, prerequisites:['japji.19.words'],
  quote:`ਜੇਤਾ ਕੀਤਾ ਤੇਤਾ ਨਾਉ ॥
ਵਿਣੁ ਨਾਵੈ ਨਾਹੀ ਕੋ ਥਾਉ ॥
ਕੁਦਰਤਿ ਕਵਣ ਕਹਾ ਵੀਚਾਰੁ ॥
ਵਾਰਿਆ ਨ ਜਾਵਾ ਏਕ ਵਾਰ ॥
ਜੋ ਤੁਧੁ ਭਾਵੈ ਸਾਈ ਭਲੀ ਕਾਰ ॥
ਤੂ ਸਦਾ ਸਲਾਮਤਿ ਨਿਰੰਕਾਰ ॥੧੯॥`,
  variants:[
    ...study({
      stage:'child',
      title:['The place without a sign','बिना तख़्ती की जगह','ਬਿਨਾਂ ਤਖ਼ਤੀ ਵਾਲੀ ਥਾਂ'],
      goal:['Find out whether any place is outside Naam.','देखो, क्या कोई जगह नाम से ख़ाली है।','ਵੇਖੋ, ਕੀ ਕੋਈ ਥਾਂ ਨਾਮ ਤੋਂ ਖ਼ਾਲੀ ਹੈ।'],
      misconception:['A place needs a sign to have Naam.','जहाँ नाम लिखा हो वहीं नाम है।','ਜਿੱਥੇ ਨਾਂ ਲਿਖਿਆ ਹੋਵੇ ਉੱਥੇ ਹੀ ਨਾਮ ਹੈ।'],
      scene:['Every garden bed has a little sign except a patch of moss behind the tap. Did that patch get left out?','बगीचे की हर क्यारी पर नाम लिखा है। बस नल के पीछे काई पर नहीं। क्या वह जगह छूट गई?','ਬਾਗ਼ ਦੀ ਹਰ ਕਿਆਰੀ ਉੱਤੇ ਨਾਂ ਲਿਖਿਆ ਹੈ। ਬਸ ਟੂਟੀ ਪਿੱਛੇ ਕਾਈ ਉੱਤੇ ਨਹੀਂ। ਕੀ ਉਹ ਥਾਂ ਰਹਿ ਗਈ?'],
      explanation:['A sign tells us what we call a plant. Here Guru Nanak Dev Ji speaks of Naam, the Name of the One. No place in creation is empty of Naam.','तख़्ती पर पौधे का नाम होता है। यहाँ गुरु नानक देव जी करतार के नाम की बात करते हैं। उसकी रचना में कोई जगह नाम से ख़ाली नहीं।','ਤਖ਼ਤੀ ਉੱਤੇ ਬੂਟੇ ਦਾ ਨਾਂ ਹੁੰਦਾ ਹੈ। ਇੱਥੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਰਤਾਰ ਦੇ ਨਾਮ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਉਹਦੀ ਰਚਨਾ ਵਿਚ ਕੋਈ ਥਾਂ ਨਾਮ ਤੋਂ ਖ਼ਾਲੀ ਨਹੀਂ।'],
      words:[['Which word means a place?','कौन सा शब्द जगह के लिए है?','ਜਗ੍ਹਾ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਹੈ?'],'place',
        ['place','ਥਾਉ',['Even a tiny patch is a place.','छोटा सा कोना भी जगह है।','ਨਿੱਕਾ ਜਿਹਾ ਖੂੰਜਾ ਵੀ ਥਾਂ ਹੈ।']],
        ['work','ਕਾਰ',['Look for this near the good deed.','यह भले काम के साथ है।','ਇਹ ਭਲੇ ਕੰਮ ਨਾਲ ਹੈ।']]],
      reading:[['What about the moss?','काई वाली जगह का क्या?','ਕਾਈ ਵਾਲੀ ਥਾਂ ਦਾ ਕੀ?'],'included',
        ['wait',['It needs a sign first.','पहले तख़्ती लगेगी।','ਪਹਿਲਾਂ ਤਖ਼ਤੀ ਲੱਗੇਗੀ।'],['A sign helps us read a plant’s name.','तख़्ती से हम पौधे का नाम पढ़ेंगे।','ਤਖ਼ਤੀ ਤੋਂ ਅਸੀਂ ਬੂਟੇ ਦਾ ਨਾਂ ਪੜ੍ਹਾਂਗੇ।']],
        ['included',['That place is included too.','वह जगह भी शामिल है।','ਉਹ ਥਾਂ ਵੀ ਵਿਚੇ ਹੈ।'],['ਨਾਹੀ ਕੋ ਥਾਉ leaves no place out.','ਨਾਹੀ ਕੋ ਥਾਉ में कोई जगह नहीं छूटी।','ਨਾਹੀ ਕੋ ਥਾਉ ਵਿਚ ਕੋਈ ਥਾਂ ਨਹੀਂ ਛੁੱਟੀ।']]],
      recall:[['A street sign falls down. What is missing?','गली की तख़्ती गिर गई। क्या नहीं दिखता?','ਗਲੀ ਦੀ ਤਖ਼ਤੀ ਡਿੱਗ ਪਈ। ਕੀ ਨਹੀਂ ਦਿਸਦਾ?'],'sign',
        ['sign',['The written street name','गली का लिखा नाम','ਗਲੀ ਦਾ ਲਿਖਿਆ ਨਾਂ'],['The street is still part of creation.','गली अब भी रचना का हिस्सा है।','ਗਲੀ ਅਜੇ ਵੀ ਰਚਨਾ ਦਾ ਹਿੱਸਾ ਹੈ।']],
        ['naam',['Naam from that street','उस गली से करतार का नाम','ਉਸ ਗਲੀ ਤੋਂ ਕਰਤਾਰ ਦਾ ਨਾਮ'],['Think of the moss without a sign.','बिना तख़्ती की काई याद करो।','ਬਿਨਾਂ ਤਖ਼ਤੀ ਵਾਲੀ ਕਾਈ ਚੇਤੇ ਕਰ।']]],
      reflection:['What tiny place did you notice today?','आज कौन सी छोटी जगह देखी?','ਅੱਜ ਕਿਹੜੀ ਨਿੱਕੀ ਥਾਂ ਵੇਖੀ?']
    }),
    ...study({
      stage:'teen',
      title:['Outside the frame','फ़्रेम के बाहर','ਫਰੇਮ ਤੋਂ ਬਾਹਰ'],
      goal:['Read the two opening lines as a pair.','पहली दोनों पंक्तियाँ जोड़कर पढ़ो।','ਪਹਿਲੀਆਂ ਦੋਵੇਂ ਤੁਕਾਂ ਜੋੜ ਕੇ ਪੜ੍ਹੋ।'],
      misconception:['Only beautiful places show Naam.','सिर्फ़ सुंदर जगहों में नाम है।','ਸਿਰਫ਼ ਸੋਹਣੀਆਂ ਥਾਵਾਂ ਵਿਚ ਨਾਮ ਹੈ।'],
      scene:['You crop the bins out of a sunset photo. Someone suggests “Where Naam is” as the title. What might the crop suggest?','सूरज ढलने की तस्वीर से कूड़ेदान काट दिए। दोस्त ने नाम सुझाया “जहाँ नाम है”। तस्वीर देखकर क्या लग सकता है?','ਢਲਦੇ ਸੂਰਜ ਦੀ ਤਸਵੀਰ ਵਿਚੋਂ ਕੂੜੇਦਾਨ ਕੱਟ ਦਿੱਤੇ। ਦੋਸਤ ਨੇ ਸਿਰਲੇਖ ਸੁਝਾਇਆ “ਜਿੱਥੇ ਨਾਮ ਹੈ”। ਤਸਵੀਰ ਵੇਖ ਕੇ ਕੀ ਲੱਗ ਸਕਦਾ ਹੈ?'],
      explanation:['Guru Nanak Dev Ji links the whole of creation to Naam, the divine Name. The next line makes the same reach clear from the other direction. It leaves no place outside.','गुरु नानक देव जी सारी रचना को करतार के नाम से जोड़ते हैं। अगली पंक्ति यही बात दूसरे ढंग से कहती है। कोई जगह बाहर नहीं रहती।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਾਰੀ ਰਚਨਾ ਨੂੰ ਕਰਤਾਰ ਦੇ ਨਾਮ ਨਾਲ ਜੋੜਦੇ ਹਨ। ਅਗਲੀ ਤੁਕ ਇਹੋ ਗੱਲ ਦੂਜੇ ਪਾਸਿਓਂ ਆਖਦੀ ਹੈ। ਕੋਈ ਥਾਂ ਬਾਹਰ ਨਹੀਂ ਰਹਿੰਦੀ।'],
      words:[['Which words rule out an exception?','किन शब्दों से कोई जगह बाहर नहीं बचती?','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਨਾਲ ਕੋਈ ਥਾਂ ਬਾਹਰ ਨਹੀਂ ਰਹਿੰਦੀ?'],'none',
        ['deed','ਭਲੀ ਕਾਰ',['That phrase concerns good action.','यह भले काम की बात है।','ਇਹ ਭਲੇ ਕੰਮ ਦੀ ਗੱਲ ਹੈ।']],
        ['none','ਨਾਹੀ ਕੋ ਥਾਉ',['No place is left out.','कोई जगह नहीं छूटी।','ਕੋਈ ਥਾਂ ਨਹੀਂ ਰਹਿ ਗਈ।']]],
      application:[['Which caption keeps the crop honest?','कौन सा शीर्षक तस्वीर की सीमा भी दिखाता है?','ਕਿਹੜਾ ਸਿਰਲੇਖ ਤਸਵੀਰ ਦੀ ਹੱਦ ਵੀ ਦਿਖਾਉਂਦਾ ਹੈ?'],'frame',
        ['frame',['My photo ends here. Naam reaches beyond it.','मेरी तस्वीर यहाँ तक है। नाम इसके पार भी है।','ਮੇਰੀ ਤਸਵੀਰ ਇੱਥੇ ਤੱਕ ਹੈ। ਨਾਮ ਇਸ ਤੋਂ ਪਾਰ ਵੀ ਹੈ।'],['The frame limits your view.','फ़्रेम तुम्हारी नज़र की हद है।','ਫਰੇਮ ਤੇਰੀ ਨਜ਼ਰ ਦੀ ਹੱਦ ਹੈ।']],
        ['clean',['Once the street is clean, Naam will reach it too.','गली साफ़ होगी तो वहाँ भी नाम पहुँचेगा।','ਗਲੀ ਸਾਫ਼ ਹੋਈ ਤਾਂ ਉੱਥੇ ਵੀ ਨਾਮ ਪਹੁੰਚੇਗਾ।'],['Cleaning matters. Where does the line set that condition?','सफ़ाई ज़रूरी है। यह शर्त पंक्ति में कहाँ है?','ਸਫ਼ਾਈ ਜ਼ਰੂਰੀ ਹੈ। ਇਹ ਸ਼ਰਤ ਤੁਕ ਵਿਚ ਕਿੱਥੇ ਹੈ?']]],
      recall:[['A friend only notices wonder at the beach. What is limited?','दोस्त को सिर्फ़ समंदर पर अचंभा होता है। सीमा किसकी है?','ਦੋਸਤ ਨੂੰ ਸਿਰਫ਼ ਸਮੁੰਦਰ ਕੋਲ ਅਚੰਭਾ ਹੁੰਦਾ ਹੈ। ਹੱਦ ਕਿਹਦੀ ਹੈ?'],'notice',
        ['naam',['Where Naam is present','जहाँ नाम मौजूद है','ਜਿੱਥੇ ਨਾਮ ਮੌਜੂਦ ਹੈ'],['Read the line with ਥਾਉ again.','ਥਾਉ वाली पंक्ति फिर पढ़ो।','ਥਾਉ ਵਾਲੀ ਤੁਕ ਮੁੜ ਪੜ੍ਹੋ।']],
        ['notice',['Where the friend notices wonder','जहाँ दोस्त अचंभा महसूस करता है','ਜਿੱਥੇ ਦੋਸਤ ਅਚੰਭਾ ਮਹਿਸੂਸ ਕਰਦਾ ਹੈ'],['Experience can vary from place to place.','हर जगह एक जैसा महसूस करना ज़रूरी नहीं।','ਹਰ ਥਾਂ ਇਕੋ ਜਿਹਾ ਮਹਿਸੂਸ ਕਰਨਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।']]],
      reflection:['What was just outside your last photo?','पिछली तस्वीर के ठीक बाहर क्या था?','ਪਿਛਲੀ ਤਸਵੀਰ ਦੇ ਐਨ ਬਾਹਰ ਕੀ ਸੀ?']
    }),
    ...study({
      stage:'young',
      title:['The last edit','आख़िरी संपादन','ਅਖ਼ੀਰਲੀ ਸੋਧ'],
      goal:['Connect the reach of Naam with a limit on speech.','नाम के विस्तार और कहने की सीमा को जोड़ें।','ਨਾਮ ਦੇ ਪਸਾਰੇ ਤੇ ਕਹਿਣ ਦੀ ਹੱਦ ਨੂੰ ਜੋੜੋ।'],
      misconception:['A universal statement is a complete description.','सबकी बात कर ली तो पूरा वर्णन हो गया।','ਸਭ ਦੀ ਗੱਲ ਕੀਤੀ ਤਾਂ ਪੂਰਾ ਵਰਣਨ ਹੋ ਗਿਆ।'],
      scene:['Your podcast draft ends with “No place is without Naam.” A co-host asks why the pauri still needs a question.','पॉडकास्ट का मसौदा “कोई जगह नाम से ख़ाली नहीं” पर ख़त्म है। साथी पूछता है, “फिर पौड़ी में सवाल क्यों?”','ਪੌਡਕਾਸਟ ਦਾ ਖਰੜਾ “ਕੋਈ ਥਾਂ ਨਾਮ ਤੋਂ ਖ਼ਾਲੀ ਨਹੀਂ” ਉੱਤੇ ਮੁੱਕਦਾ ਹੈ। ਸਾਥੀ ਪੁੱਛਦਾ ਹੈ, “ਫਿਰ ਪਉੜੀ ਵਿਚ ਸਵਾਲ ਕਿਉਂ?”'],
      explanation:['After naming the reach of Naam, Guru Nanak Dev Ji returns to a question familiar from pauris 16 and 17. The speaker can affirm that reach and still wonder how much can be said.','नाम का विस्तार बताकर गुरु नानक देव जी पौड़ी १६ और १७ के परिचित सवाल पर लौटते हैं। इतना कहना और यह सोचना कि कितना कह सकूँगा, दोनों साथ चल सकते हैं।','ਨਾਮ ਦਾ ਪਸਾਰਾ ਦੱਸ ਕੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪਉੜੀ ੧੬ ਤੇ ੧੭ ਦੇ ਜਾਣੇ ਸਵਾਲ ਵੱਲ ਮੁੜਦੇ ਹਨ। ਏਨਾ ਆਖਣਾ ਤੇ ਇਹ ਸੋਚਣਾ ਕਿ ਕਿੰਨਾ ਕਹਿ ਸਕਾਂਗਾ, ਦੋਵੇਂ ਨਾਲ ਤੁਰ ਸਕਦੇ ਹਨ।'],
      words:[['Which opening returns after changing in pauri 18?','पौड़ी १८ में बदली कौन सी शुरुआत लौटती है?','ਪਉੜੀ ੧੮ ਵਿਚ ਬਦਲਿਆ ਕਿਹੜਾ ਮੁੱਢ ਮੁੜਦਾ ਹੈ?'],'question',
        ['question','ਕੁਦਰਤਿ ਕਵਣ',['The question returns here.','यहाँ सवाल लौटता है।','ਇੱਥੇ ਸਵਾਲ ਮੁੜਦਾ ਹੈ।']],
        ['offering','ਵਾਰਿਆ ਨ ਜਾਵਾ',['This also appeared in pauri 18.','यह पौड़ी १८ में भी था।','ਇਹ ਪਉੜੀ ੧੮ ਵਿਚ ਵੀ ਸੀ।']]],
      reading:[['What does keeping the question add?','सवाल रखने से क्या जुड़ता है?','ਸਵਾਲ ਰੱਖਣ ਨਾਲ ਕੀ ਜੁੜਦਾ ਹੈ?'],'limit',
        ['doubt',['Doubt about a place left out','किसी जगह के छूटने का शक','ਕਿਸੇ ਥਾਂ ਦੇ ਰਹਿ ਜਾਣ ਦਾ ਸ਼ੱਕ'],['The preceding line rules out that exception.','पहले की पंक्ति में कोई जगह नहीं छूटी।','ਪਹਿਲੀ ਤੁਕ ਵਿਚ ਕੋਈ ਥਾਂ ਨਹੀਂ ਛੁੱਟੀ।']],
        ['limit',['Humility about describing it all','सब बयान कर पाने को लेकर विनम्रता','ਸਭ ਕੁਝ ਬਿਆਨ ਕਰਨ ਬਾਰੇ ਨਿਮਰਤਾ'],['The question turns towards the speaker’s capacity.','सवाल बोलने वाले की सामर्थ्य पर आता है।','ਸਵਾਲ ਬੋਲਣ ਵਾਲੇ ਦੀ ਸਮਰੱਥਾ ਵੱਲ ਮੁੜਦਾ ਹੈ।']]],
      recall:[['You hear only the familiar question. Which clue locates pauri 19?','सिर्फ़ परिचित सवाल सुना। पौड़ी १९ का सुराग क्या है?','ਸਿਰਫ਼ ਜਾਣਿਆ ਸਵਾਲ ਸੁਣਿਆ। ਪਉੜੀ ੧੯ ਦਾ ਸੁਰਾਗ ਕੀ ਹੈ?'],'place',
        ['place',['The preceding line about no place','पहले कोई जगह ख़ाली न होने की बात','ਪਹਿਲਾਂ ਕੋਈ ਥਾਂ ਖ਼ਾਲੀ ਨਾ ਹੋਣ ਦੀ ਗੱਲ'],['ਥਾਉ leads into this occurrence.','यहाँ पहले ਥਾਉ है।','ਇੱਥੇ ਪਹਿਲਾਂ ਥਾਉ ਹੈ।']],
        ['one',['The closing address to the Formless One','अंत में निरंकार को पुकारना','ਅੰਤ ਵਿਚ ਨਿਰੰਕਾਰ ਨੂੰ ਸੰਬੋਧਨ'],['Several pauris close this way.','ऐसा अंत कई पौड़ियों में है।','ਕਈ ਪਉੜੀਆਂ ਇੰਜ ਮੁੱਕਦੀਆਂ ਹਨ।']]],
      reflection:['What would you keep in a ten-second ending?','दस सेकंड के अंत में क्या रखेंगे?','ਦਸ ਸਕਿੰਟਾਂ ਦੇ ਅੰਤ ਵਿਚ ਕੀ ਰੱਖੋਗੇ?']
    }),
    ...study({
      stage:'adult',
      title:['On the night shift','रात की ड्यूटी में','ਰਾਤ ਦੀ ਡਿਊਟੀ ਵੇਲੇ'],
      goal:['Distinguish the presence of Naam from approval of an action.','नाम की मौजूदगी और काम की स्वीकृति में भेद देखें।','ਨਾਮ ਦੀ ਹਾਜ਼ਰੀ ਤੇ ਕੰਮ ਦੀ ਪ੍ਰਵਾਨਗੀ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।'],
      misconception:['If Naam is everywhere, every action must be good.','नाम हर जगह है तो हर काम भला होगा।','ਨਾਮ ਹਰ ਥਾਂ ਹੈ ਤਾਂ ਹਰ ਕੰਮ ਭਲਾ ਹੋਵੇਗਾ।'],
      scene:['The night crew always gets the same broken trolley. A colleague says, “If the One is here too, why make a fuss?” You have the repair form open.','रात की टीम को हर बार वही टूटी ट्रॉली मिलती है। साथी कहते हैं, “करतार यहाँ भी है तो शिकायत क्यों?” मरम्मत का फ़ॉर्म आपके सामने है।','ਰਾਤ ਵਾਲੀ ਟੀਮ ਨੂੰ ਹਰ ਵਾਰ ਉਹੀ ਟੁੱਟੀ ਟਰਾਲੀ ਮਿਲਦੀ ਹੈ। ਸਾਥੀ ਆਖਦੇ ਹਨ, “ਕਰਤਾਰ ਇੱਥੇ ਵੀ ਹੈ ਤਾਂ ਸ਼ਿਕਾਇਤ ਕਿਉਂ?” ਮੁਰੰਮਤ ਦਾ ਫਾਰਮ ਤੁਹਾਡੇ ਸਾਹਮਣੇ ਹੈ।'],
      explanation:['Guru Nanak Dev Ji leaves no place outside Naam. In the refrain, good action is tied to what pleases the Formless One. Where Naam is and what counts as good are different questions.','गुरु नानक देव जी कोई जगह नाम से ख़ाली नहीं बताते। लौटती पंक्तियों में भला काम वह है जो निरंकार को भाए। नाम कहाँ है और काम कैसा है, ये अलग सवाल हैं।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕੋਈ ਥਾਂ ਨਾਮ ਤੋਂ ਖ਼ਾਲੀ ਨਹੀਂ ਦੱਸਦੇ। ਮੁੜਦੀਆਂ ਤੁਕਾਂ ਵਿਚ ਭਲਾ ਕੰਮ ਉਹ ਹੈ ਜੋ ਨਿਰੰਕਾਰ ਨੂੰ ਭਾਵੇ। ਨਾਮ ਕਿੱਥੇ ਹੈ ਤੇ ਕੰਮ ਕਿਹੋ ਜਿਹਾ ਹੈ, ਇਹ ਵੱਖਰੇ ਸਵਾਲ ਹਨ।'],
      words:[['Which phrase concerns the quality of action?','काम की भलाई का ज़िक्र कहाँ है?','ਕੰਮ ਦੀ ਭਲਾਈ ਦਾ ਜ਼ਿਕਰ ਕਿੱਥੇ ਹੈ?'],'good',
        ['extent','ਜੇਤਾ ਕੀਤਾ',['This opens the thought about all creation.','यहाँ पूरी रचना की बात शुरू होती है।','ਇੱਥੇ ਸਾਰੀ ਰਚਨਾ ਦੀ ਗੱਲ ਤੁਰਦੀ ਹੈ।']],
        ['good','ਭਲੀ ਕਾਰ',['Read it with ਜੋ ਤੁਧੁ ਭਾਵੈ.','इसे ਜੋ ਤੁਧੁ ਭਾਵੈ के साथ पढ़ें।','ਇਸ ਨੂੰ ਜੋ ਤੁਧੁ ਭਾਵੈ ਨਾਲ ਪੜ੍ਹੋ।']]],
      application:[['Which thought leaves room for responsible action?','किस सोच में ज़िम्मेदारी निभाने की जगह है?','ਕਿਹੜੀ ਸੋਚ ਵਿਚ ਜ਼ਿੰਮੇਵਾਰੀ ਨਿਭਾਉਣ ਦੀ ਥਾਂ ਹੈ?'],'repair',
        ['repair',['This place matters too. I can report the fault.','यह जगह भी मायने रखती है। ख़राबी दर्ज कर सकता हूँ।','ਇਸ ਥਾਂ ਦੀ ਵੀ ਕਦਰ ਹੈ। ਨੁਕਸ ਦੱਸ ਸਕਦਾ ਹਾਂ।'],['You can seek a repair without claiming to know divine will.','करतार की रज़ा जानने का दावा किए बिना मरम्मत माँग सकते हैं।','ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਜਾਣਨ ਦਾ ਦਾਅਵਾ ਕੀਤੇ ਬਿਨਾਂ ਮੁਰੰਮਤ ਮੰਗ ਸਕਦੇ ਹੋ।']],
        ['leave',['Naam is here, so our arrangement has approval.','नाम यहाँ है तो हमारा इंतज़ाम मंज़ूर है।','ਨਾਮ ਇੱਥੇ ਹੈ ਤਾਂ ਸਾਡਾ ਇੰਤਜ਼ਾਮ ਕਬੂਲ ਹੈ।'],['That moves from presence to approval without evidence.','मौजूदगी से मंज़ूरी कैसे तय हुई?','ਹਾਜ਼ਰੀ ਤੋਂ ਪ੍ਰਵਾਨਗੀ ਕਿਵੇਂ ਮਿੱਥ ਲਈ?']]],
      recall:[['A committee asks whom ਤੁਧੁ addresses. Where is the clearest clue?','समिति पूछती है, ਤੁਧੁ किसके लिए है? सबसे साफ़ संकेत कहाँ है?','ਕਮੇਟੀ ਪੁੱਛਦੀ ਹੈ, ਤੁਧੁ ਕਿਸ ਲਈ ਹੈ? ਸਭ ਤੋਂ ਸਾਫ਼ ਇਸ਼ਾਰਾ ਕਿੱਥੇ ਹੈ?'],'formless',
        ['speaker','ਵਾਰਿਆ ਨ ਜਾਵਾ',['That line speaks of the speaker’s own limits.','यह बोलने वाले की अपनी सीमा है।','ਇਹ ਬੋਲਣ ਵਾਲੇ ਦੀ ਆਪਣੀ ਹੱਦ ਹੈ।']],
        ['formless','ਨਿਰੰਕਾਰ',['The closing address names the Formless One.','अंत में निरंकार को पुकारा है।','ਅੰਤ ਵਿਚ ਨਿਰੰਕਾਰ ਨੂੰ ਸੰਬੋਧਨ ਕੀਤਾ ਹੈ।']]],
      reflection:['Which overlooked place comes to mind?','कौन सी अनदेखी जगह याद आती है?','ਕਿਹੜੀ ਅਣਗੌਲੀ ਥਾਂ ਚੇਤੇ ਆਉਂਦੀ ਹੈ?']
    })
  ]
};
