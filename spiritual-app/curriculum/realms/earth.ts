import type { Objective } from '../../shared/v1';
import { study } from '../creation/study';

export const earth:Objective = {
  id:'japji.34.earth', order:34, passageId:'japji.34',
  lineIds:['jp.325','jp.326','jp.327','jp.328','jp.329'],
  author:'Guru Nanak Dev Ji', ang:7, prerequisites:['japji.33'],
  quote:`ਰਾਤੀ ਰੁਤੀ ਥਿਤੀ ਵਾਰ ॥
ਪਵਣ ਪਾਣੀ ਅਗਨੀ ਪਾਤਾਲ ॥
ਤਿਸੁ ਵਿਚਿ ਧਰਤੀ ਥਾਪਿ ਰਖੀ ਧਰਮ ਸਾਲ ॥
ਤਿਸੁ ਵਿਚਿ ਜੀਅ ਜੁਗਤਿ ਕੇ ਰੰਗ ॥
ਤਿਨ ਕੇ ਨਾਮ ਅਨੇਕ ਅਨੰਤ ॥`,
  variants:[
    ...study({
      stage:'child',
      title:['Wind on the calendar','कैलेंडर पर हवा','ਕੈਲੰਡਰ ਉੱਤੇ ਹਵਾ'],
      goal:['Find time and nature around the earth.','धरती के साथ समय और कुदरत के शब्द खोजो।','ਧਰਤੀ ਨਾਲ ਸਮੇਂ ਤੇ ਕੁਦਰਤ ਦੇ ਸ਼ਬਦ ਲੱਭੋ।'],
      misconception:['The first two lines are both lists of days.','पहली दोनों पंक्तियों में बस दिन गिने हैं।','ਪਹਿਲੀਆਂ ਦੋਵੇਂ ਤੁਕਾਂ ਵਿਚ ਬਸ ਦਿਨ ਗਿਣੇ ਹਨ।'],
      scene:['You draw a moon for night on your calendar. Then the wind blows the page over. You hear a word for each in Japji Sahib.','कैलेंडर पर रात के लिए चाँद बनाया। हवा चली और पन्ना पलट गया। जपुजी साहिब में रात और हवा दोनों सुनो।','ਕੈਲੰਡਰ ਉੱਤੇ ਰਾਤ ਲਈ ਚੰਨ ਬਣਾਇਆ। ਹਵਾ ਵਗੀ ਤੇ ਵਰਕਾ ਪਰਤ ਗਿਆ। ਜਪੁਜੀ ਸਾਹਿਬ ਵਿਚ ਰਾਤ ਤੇ ਹਵਾ ਦੋਵੇਂ ਸੁਣ।'],
      explanation:['Guru Nanak Dev Ji names nights, seasons and days. Then come wind, water and fire. In the middle of all this is the earth where we live and learn to do what is right.','गुरु नानक देव जी रातों, ऋतुओं और दिनों का नाम लेते हैं। फिर हवा, पानी और आग आते हैं। इन सबके बीच धरती है जहाँ हम रहते हैं और सही काम करना सीखते हैं।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਰਾਤਾਂ, ਰੁੱਤਾਂ ਤੇ ਦਿਨਾਂ ਦਾ ਨਾਂ ਲੈਂਦੇ ਹਨ। ਫਿਰ ਹਵਾ, ਪਾਣੀ ਤੇ ਅੱਗ ਆਉਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਵਿਚ ਧਰਤੀ ਹੈ ਜਿੱਥੇ ਅਸੀਂ ਰਹਿੰਦੇ ਹਾਂ ਤੇ ਸਹੀ ਕੰਮ ਕਰਨਾ ਸਿੱਖਦੇ ਹਾਂ।'],
      words:[['Which word could blow your page over?','किससे तुम्हारा पन्ना पलटा?','ਕਾਹਦੇ ਨਾਲ ਤੇਰਾ ਵਰਕਾ ਪਰਤਿਆ?'],'wind',
        ['night','ਰਾਤੀ',['This goes with your moon picture.','यह चाँद की तस्वीर के साथ है।','ਇਹ ਚੰਨ ਦੀ ਤਸਵੀਰ ਨਾਲ ਹੈ।']],
        ['wind','ਪਵਣ',['Feel the wind on your cheek.','गाल पर हवा महसूस करो।','ਗੱਲ੍ਹ ਉੱਤੇ ਹਵਾ ਮਹਿਸੂਸ ਕਰ।']]],
      reading:[['Which drawing fits the next line after wind and water?','हवा और पानी के बाद अगली पंक्ति के लिए क्या बनाओगे?','ਹਵਾ ਤੇ ਪਾਣੀ ਮਗਰੋਂ ਅਗਲੀ ਤੁਕ ਲਈ ਕੀ ਬਣਾਵੇਂਗਾ?'],'earth',
        ['earth',['The earth','धरती','ਧਰਤੀ'],['Find ਧਰਤੀ in the middle of the line.','पंक्ति में ਧਰਤੀ ढूँढ़ो।','ਤੁਕ ਵਿਚ ਧਰਤੀ ਲੱਭ।']],
        ['season',['The changing seasons','बदलती ऋतुएँ','ਬਦਲਦੀਆਂ ਰੁੱਤਾਂ'],['Seasons came in the first line.','ऋतुएँ पहली पंक्ति में थीं।','ਰੁੱਤਾਂ ਪਹਿਲੀ ਤੁਕ ਵਿਚ ਸਨ।']]],
      recall:[['An artist needs a sign for the first line. What fits?','पहली पंक्ति के लिए चित्रकार को क्या दिखाओगे?','ਪਹਿਲੀ ਤੁਕ ਲਈ ਚਿੱਤਰਕਾਰ ਨੂੰ ਕੀ ਵਿਖਾਵੇਂਗਾ?'],'days',
        ['fire',['A flame','लौ','ਲਾਟ'],['Fire comes beside water.','आग पानी के साथ आती है।','ਅੱਗ ਪਾਣੀ ਨਾਲ ਆਉਂਦੀ ਹੈ।']],
        ['days',['A row of days','दिनों की क़तार','ਦਿਨਾਂ ਦੀ ਕਤਾਰ'],['That could go on the calendar.','इसे कैलेंडर पर लगा सकते हैं।','ਇਹ ਕੈਲੰਡਰ ਉੱਤੇ ਲਾ ਸਕਦੇ ਹਾਂ।']]],
      reflection:['What did you notice outside when the day began?','दिन शुरू होते ही बाहर क्या देखा?','ਦਿਨ ਚੜ੍ਹਦਿਆਂ ਬਾਹਰ ਕੀ ਵੇਖਿਆ?']
    }),
    ...study({
      stage:'teen',
      title:['On the bus home','घर लौटती बस में','ਘਰ ਮੁੜਦੀ ਬੱਸ ਵਿਚ'],
      goal:['Read the earth as a place to practise dharam.','धरती को धर्म निभाने की जगह समझो।','ਧਰਤੀ ਨੂੰ ਧਰਮ ਕਮਾਉਣ ਦੀ ਥਾਂ ਸਮਝੋ।'],
      misconception:['Dharam only matters in a place of worship.','धर्म की बात सिर्फ़ उपासना की जगह पर लागू होती है।','ਧਰਮ ਦੀ ਗੱਲ ਸਿਰਫ਼ ਭਗਤੀ ਵਾਲੀ ਥਾਂ ਉੱਤੇ ਲਾਗੂ ਹੁੰਦੀ ਹੈ।'],
      scene:['On the way home from the gurdwara the driver gives you too much change. Your stop is coming. A friend says, “We’ve left the lesson behind.”','गुरुद्वारे से लौटते समय बस वाले ने ज़्यादा पैसे लौटा दिए। तुम्हारा स्टॉप आने वाला है। दोस्त बोला, “क्लास तो वहीं ख़त्म हो गई।”','ਗੁਰਦੁਆਰੇ ਤੋਂ ਮੁੜਦਿਆਂ ਬੱਸ ਵਾਲੇ ਨੇ ਵੱਧ ਪੈਸੇ ਮੋੜ ਦਿੱਤੇ। ਤੇਰਾ ਅੱਡਾ ਆਉਣ ਵਾਲਾ ਹੈ। ਦੋਸਤ ਆਖਦਾ, “ਜਮਾਤ ਤਾਂ ਉੱਥੇ ਹੀ ਮੁੱਕ ਗਈ।”'],
      explanation:['Guru Nanak Dev Ji places the earth amid the elements and calls it ਧਰਮ ਸਾਲ. We can hear this as a place to live out dharam, the work of doing what is right. A bus ride can be part of that practice.','हवा, पानी और आग के बीच गुरु नानक देव जी धरती को ਧਰਮ ਸਾਲ कहते हैं। इसे धर्म निभाने की जगह समझ सकते हैं। सही काम करने का मौक़ा बस में भी मिलता है।','ਹਵਾ, ਪਾਣੀ ਤੇ ਅੱਗ ਵਿਚਕਾਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਧਰਤੀ ਨੂੰ ਧਰਮ ਸਾਲ ਆਖਦੇ ਹਨ। ਇਸ ਨੂੰ ਧਰਮ ਕਮਾਉਣ ਦੀ ਥਾਂ ਸਮਝ ਸਕਦੇ ਹਾਂ। ਸਹੀ ਕੰਮ ਕਰਨ ਦਾ ਮੌਕਾ ਬੱਸ ਵਿਚ ਵੀ ਮਿਲਦਾ ਹੈ।'],
      words:[['Which word names the place described as ਧਰਮ ਸਾਲ?','किसे ਧਰਮ ਸਾਲ कहा है?','ਕਿਸ ਨੂੰ ਧਰਮ ਸਾਲ ਆਖਿਆ ਹੈ?'],'earth',
        ['earth','ਧਰਤੀ',['The whole earth is in view.','यहाँ पूरी धरती की बात है।','ਇੱਥੇ ਸਾਰੀ ਧਰਤੀ ਦੀ ਗੱਲ ਹੈ।']],
        ['water','ਪਾਣੀ',['Water is part of the setting.','पानी आसपास की चीज़ों में है।','ਪਾਣੀ ਆਲੇ ਦੁਆਲੇ ਦੀਆਂ ਚੀਜ਼ਾਂ ਵਿਚ ਹੈ।']]],
      application:[['The bus has stopped. What deals directly with the extra change?','बस रुक गई। ज़्यादा पैसे लौटने की बात सीधे कैसे सुलझाओगे?','ਬੱਸ ਰੁਕ ਗਈ। ਵੱਧ ਪੈਸੇ ਮੁੜਨ ਦੀ ਗੱਲ ਸਿੱਧੀ ਕਿਵੇਂ ਨਜਿੱਠੇਂਗਾ?'],'check',
        ['donate',['Save it to give away at the next visit.','अगली बार दान करने के लिए रख लूँ।','ਅਗਲੀ ਵਾਰ ਦਾਨ ਕਰਨ ਲਈ ਰੱਖ ਲਵਾਂ।'],['Giving can be generous. Are these coins yours to give?','दान अच्छी बात है। पर क्या ये पैसे तुम्हारे हैं?','ਦਾਨ ਚੰਗੀ ਗੱਲ ਹੈ। ਪਰ ਕੀ ਇਹ ਪੈਸੇ ਤੇਰੇ ਹਨ?']],
        ['check',['“I think I got too much back. Could we check?”','“शायद आपने ज़्यादा लौटा दिए। फिर गिन लें?”','“ਸ਼ਾਇਦ ਤੁਸੀਂ ਵੱਧ ਮੋੜ ਦਿੱਤੇ। ਮੁੜ ਗਿਣ ਲਈਏ?”'],['The lesson travels with you into a small decision.','एक छोटे फ़ैसले में भी सीख साथ है।','ਨਿੱਕੇ ਜਿਹੇ ਫ਼ੈਸਲੇ ਵਿਚ ਵੀ ਸਿੱਖਿਆ ਨਾਲ ਹੈ।']]],
      recall:[['A refund appears twice in a game account. Where could the practice begin?','खेल के खाते में पैसे दो बार वापस आए। अभ्यास कहाँ शुरू हो सकता है?','ਖੇਡ ਦੇ ਖਾਤੇ ਵਿਚ ਪੈਸੇ ਦੋ ਵਾਰ ਮੁੜੇ। ਅਭਿਆਸ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਹੋ ਸਕਦਾ ਹੈ?'],'here',
        ['here',['In checking the refund here','यहीं हिसाब जाँचने में','ਇੱਥੇ ਹੀ ਹਿਸਾਬ ਪਰਖਣ ਵਿਚ'],['The screen is part of daily life too.','स्क्रीन भी रोज़ की ज़िंदगी का हिस्सा है।','ਸਕਰੀਨ ਵੀ ਨਿੱਤ ਦੀ ਜ਼ਿੰਦਗੀ ਦਾ ਹਿੱਸਾ ਹੈ।']],
        ['class',['Only in the next discussion at class','सिर्फ़ अगली क्लास की चर्चा में','ਸਿਰਫ਼ ਅਗਲੀ ਜਮਾਤ ਦੀ ਗੱਲਬਾਤ ਵਿਚ'],['The word ਧਰਤੀ gives us more room than a classroom.','ਧਰਤੀ तो कक्षा से बहुत बड़ी है।','ਧਰਤੀ ਤਾਂ ਜਮਾਤ ਦੇ ਕਮਰੇ ਤੋਂ ਬਹੁਤ ਵੱਡੀ ਹੈ।']]],
      reflection:['Which part of your journey home could become a place to practise?','घर के रास्ते में कहाँ अभ्यास का मौक़ा मिल सकता है?','ਘਰ ਦੇ ਰਾਹ ਵਿਚ ਕਿੱਥੇ ਅਭਿਆਸ ਦਾ ਮੌਕਾ ਮਿਲ ਸਕਦਾ ਹੈ?']
    }),
    ...study({
      stage:'young',
      title:['Two boxes inside a sketch','चित्र में दो घेरे','ਤਸਵੀਰ ਵਿਚ ਦੋ ਘੇਰੇ'],
      goal:['Track the repeated ਤਿਸੁ ਵਿਚਿ as the focus narrows.','दो बार आए ਤਿਸੁ ਵਿਚਿ से बदलता दृश्य पहचानें।','ਦੋ ਵਾਰ ਆਏ ਤਿਸੁ ਵਿਚਿ ਤੋਂ ਬਦਲਦਾ ਦ੍ਰਿਸ਼ ਪਛਾਣੋ।'],
      misconception:['The second ਤਿਸੁ ਵਿਚਿ simply starts the same list over.','दूसरे ਤਿਸੁ ਵਿਚਿ से वही सूची फिर शुरू होती है।','ਦੂਜੇ ਤਿਸੁ ਵਿਚਿ ਤੋਂ ਉਹੀ ਸੂਚੀ ਮੁੜ ਤੁਰਦੀ ਹੈ।'],
      scene:['You are sketching a guide to the passage. Your first box holds seasons, wind and water. Where should you put the box for living beings?','पंक्तियाँ समझने के लिए चित्र बनाया। पहले घेरे में ऋतुएँ, हवा और पानी रखे। जीवों का घेरा कहाँ रखें?','ਤੁਕਾਂ ਸਮਝਣ ਲਈ ਤਸਵੀਰ ਬਣਾਈ। ਪਹਿਲੇ ਘੇਰੇ ਵਿਚ ਰੁੱਤਾਂ, ਹਵਾ ਤੇ ਪਾਣੀ ਰੱਖੇ। ਜੀਆਂ ਦਾ ਘੇਰਾ ਕਿੱਥੇ ਰੱਖੀਏ?'],
      explanation:['Follow what comes after each ਤਿਸੁ ਵਿਚਿ. First the earth is set amid the wider scene. Then the focus moves to life upon that earth, with many ways of living and names beyond counting.','हर ਤਿਸੁ ਵਿਚਿ के बाद देखें। पहले विशाल दृश्य में धरती रखी गई। फिर उसी धरती पर जीवों के तरह-तरह के ढंग और अनगिनत नाम सामने आते हैं।','ਹਰ ਤਿਸੁ ਵਿਚਿ ਪਿੱਛੋਂ ਵੇਖੋ। ਪਹਿਲਾਂ ਵੱਡੇ ਦ੍ਰਿਸ਼ ਵਿਚ ਧਰਤੀ ਟਿਕਾਈ ਗਈ। ਫਿਰ ਉਸੇ ਧਰਤੀ ਉੱਤੇ ਜੀਆਂ ਦੇ ਭਾਂਤ ਭਾਂਤ ਦੇ ਢੰਗ ਤੇ ਅਣਗਿਣਤ ਨਾਂ ਸਾਹਮਣੇ ਆਉਂਦੇ ਹਨ।'],
      words:[['Which phrase starts the second of these two lines?','इन दोनों में दूसरी पंक्ति कैसे शुरू होती है?','ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਵਿਚੋਂ ਦੂਜੀ ਤੁਕ ਕਿਵੇਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ?'],'life',
        ['earth','ਤਿਸੁ ਵਿਚਿ ਧਰਤੀ',['This first brings the earth into view.','इससे पहले धरती सामने आती है।','ਇਸ ਨਾਲ ਪਹਿਲਾਂ ਧਰਤੀ ਸਾਹਮਣੇ ਆਉਂਦੀ ਹੈ।']],
        ['life','ਤਿਸੁ ਵਿਚਿ ਜੀਅ',['The next focus is living beings.','अब ध्यान जीवों पर है।','ਹੁਣ ਧਿਆਨ ਜੀਆਂ ਉੱਤੇ ਹੈ।']]],
      reading:[['Which sketch follows the movement?','कौन सा चित्र क्रम दिखाता है?','ਕਿਹੜੀ ਤਸਵੀਰ ਤਰਤੀਬ ਦਿਖਾਉਂਦੀ ਹੈ?'],'in',
        ['in',['Surroundings, then earth, then life on it','परिवेश, फिर धरती, फिर उस पर जीवन','ਆਲਾ ਦੁਆਲਾ, ਫਿਰ ਧਰਤੀ, ਫਿਰ ਉਸ ਉੱਤੇ ਜੀਵਨ'],['The repeated phrase draws you closer each time.','हर बार वही शब्द आपको और क़रीब लाते हैं।','ਹਰ ਵਾਰ ਉਹੀ ਸ਼ਬਦ ਤੁਹਾਨੂੰ ਹੋਰ ਨੇੜੇ ਲਿਆਉਂਦੇ ਹਨ।']],
        ['out',['Living beings, then earth, then the surrounding winds','जीव, फिर धरती, फिर चारों ओर हवा','ਜੀਅ, ਫਿਰ ਧਰਤੀ, ਫਿਰ ਚੁਫ਼ੇਰੇ ਹਵਾ'],['That traces the lines in reverse.','यह क्रम उलट गया।','ਇਹ ਤਰਤੀਬ ਪੁੱਠੀ ਹੋ ਗਈ।']]],
      recall:[['A margin note ends at ਜੀਅ. What detail would you add from the following line?','हाशिए पर बात ਜੀਅ तक है। अगली पंक्ति से क्या जोड़ेंगे?','ਹਾਸ਼ੀਏ ਉੱਤੇ ਗੱਲ ਜੀਅ ਤੱਕ ਹੈ। ਅਗਲੀ ਤੁਕ ਤੋਂ ਕੀ ਜੋੜੋਗੇ?'],'names',
        ['days',['The cycle of days','दिनों का क्रम','ਦਿਨਾਂ ਦੀ ਵਾਰੀ'],['That belongs at the start.','वह आरंभ में है।','ਇਹ ਮੁੱਢ ਵਿਚ ਹੈ।']],
        ['names',['The abundance of names','नामों की बहुलता','ਨਾਵਾਂ ਦੀ ਬਹੁਤਾਤ'],['ਅਨੇਕ ਅਨੰਤ expands the picture again.','ਅਨੇਕ ਅਨੰਤ से चित्र फिर फैलता है।','ਅਨੇਕ ਅਨੰਤ ਨਾਲ ਤਸਵੀਰ ਫਿਰ ਫੈਲਦੀ ਹੈ।']]],
      reflection:['Where did your eye move on the second reading?','दूसरी बार पढ़ते समय नज़र कहाँ गई?','ਦੂਜੀ ਵਾਰ ਪੜ੍ਹਦਿਆਂ ਨਜ਼ਰ ਕਿੱਥੇ ਗਈ?']
    }),
    ...study({
      stage:'adult',
      title:['The life beyond the fence','बाड़ के पार का जीवन','ਵਾੜ ਪਾਰ ਦੀ ਜ਼ਿੰਦਗੀ'],
      goal:['Connect the place of responsible living with its variety of life.','धर्म निभाने की जगह को जीवन की विविधता से जोड़ें।','ਧਰਮ ਕਮਾਉਣ ਦੀ ਥਾਂ ਨੂੰ ਜੀਆਂ ਦੀ ਭਿੰਨਤਾ ਨਾਲ ਜੋੜੋ।'],
      misconception:['Only people with names on our list matter in this picture.','इस चित्र में बस हमारी सूची के लोग आते हैं।','ਇਸ ਤਸਵੀਰ ਵਿਚ ਬਸ ਸਾਡੀ ਸੂਚੀ ਦੇ ਲੋਕ ਆਉਂਦੇ ਹਨ।'],
      scene:['A shared garden needs a new fence. Your notes list the plot holders. At dusk a neighbour shows you the small gap where lizards come and go.','साझे बगीचे की बाड़ बदलनी है। सूची में क्यारियों के मालिक हैं। शाम को पड़ोसी ने वह छोटी दरार दिखाई जहाँ से छिपकलियाँ आती-जाती हैं।','ਸਾਂਝੇ ਬਾਗ਼ ਦੀ ਵਾੜ ਬਦਲਣੀ ਹੈ। ਸੂਚੀ ਵਿਚ ਕਿਆਰੀਆਂ ਵਾਲਿਆਂ ਦੇ ਨਾਂ ਹਨ। ਸ਼ਾਮ ਨੂੰ ਗੁਆਂਢੀ ਨੇ ਨਿੱਕੀ ਜਿਹੀ ਵਿੱਥ ਵਿਖਾਈ ਜਿੱਥੋਂ ਕਿਰਲੀਆਂ ਆਉਂਦੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।'],
      explanation:['Guru Nanak Dev Ji places the earth as a setting for dharam. The very next lines draw attention to living beings in many forms and their countless names. That sequence can widen who comes to mind in an everyday decision.','गुरु नानक देव जी धरती को धर्म निभाने की जगह बताते हैं। ठीक आगे तरह-तरह के जीव और उनके अनगिनत नाम हैं। इस क्रम से रोज़ के फ़ैसले में हमारा ध्यान औरों तक जा सकता है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਧਰਤੀ ਨੂੰ ਧਰਮ ਕਮਾਉਣ ਦੀ ਥਾਂ ਦੱਸਦੇ ਹਨ। ਐਨ ਅੱਗੇ ਵੱਖ ਵੱਖ ਜੀਅ ਤੇ ਉਨ੍ਹਾਂ ਦੇ ਅਣਗਿਣਤ ਨਾਂ ਹਨ। ਇਸ ਤਰਤੀਬ ਨਾਲ ਨਿੱਤ ਦੇ ਫ਼ੈਸਲੇ ਵਿਚ ਸਾਡਾ ਧਿਆਨ ਹੋਰਨਾਂ ਵੱਲ ਵੀ ਜਾ ਸਕਦਾ ਹੈ।'],
      words:[['Which words widen the picture beyond a few names?','कौन से शब्द कुछ नामों से आगे ले जाते हैं?','ਕਿਹੜੇ ਸ਼ਬਦ ਕੁਝ ਨਾਵਾਂ ਤੋਂ ਅੱਗੇ ਲੈ ਜਾਂਦੇ ਹਨ?'],'names',
        ['names','ਨਾਮ ਅਨੇਕ ਅਨੰਤ',['The names reach beyond a short register.','नाम छोटी सूची से कहीं ज़्यादा हैं।','ਨਾਂ ਛੋਟੀ ਸੂਚੀ ਤੋਂ ਕਿਤੇ ਵੱਧ ਹਨ।']],
        ['time','ਥਿਤੀ ਵਾਰ',['These words concern the calendar.','ये कैलेंडर से जुड़े शब्द हैं।','ਇਹ ਕੈਲੰਡਰ ਨਾਲ ਜੁੜੇ ਸ਼ਬਦ ਹਨ।']]],
      application:[['Which question follows the shift towards many forms of life?','कौन सा सवाल तरह-तरह के जीवों की ओर ले जाता है?','ਕਿਹੜਾ ਸਵਾਲ ਭਾਂਤ ਭਾਂਤ ਦੇ ਜੀਆਂ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ?'],'affected',
        ['list',['Have all plot holders signed?','सभी मालिकों के हस्ताक्षर हैं?','ਸਾਰੀਆਂ ਕਿਆਰੀਆਂ ਵਾਲਿਆਂ ਨੇ ਦਸਤਖ਼ਤ ਕੀਤੇ ਹਨ?'],['Useful for consent. It still stays with the original list.','सहमति के लिए ज़रूरी है। दायरा वही सूची है।','ਸਹਿਮਤੀ ਲਈ ਜ਼ਰੂਰੀ ਹੈ। ਘੇਰਾ ਉਹੀ ਸੂਚੀ ਹੈ।']],
        ['affected',['What else uses this boundary?','इस बाड़ का इस्तेमाल और कौन करता है?','ਇਸ ਵਾੜ ਨੂੰ ਹੋਰ ਕੌਣ ਵਰਤਦਾ ਹੈ?'],['You can investigate before choosing a design.','बनावट तय करने से पहले देख सकते हैं।','ਬਣਤਰ ਚੁਣਨ ਤੋਂ ਪਹਿਲਾਂ ਵੇਖ ਸਕਦੇ ਹੋ।']]],
      recall:[['A park plan changes a pond. What does this passage contribute?','पार्क की योजना में तालाब बदलेगा। इस अंश से क्या मिलता है?','ਪਾਰਕ ਦੀ ਯੋਜਨਾ ਵਿਚ ਛੱਪੜ ਬਦਲੇਗਾ। ਇਸ ਬੰਦ ਤੋਂ ਕੀ ਮਿਲਦਾ ਹੈ?'],'care',
        ['care',['A reason to consider who lives there','वहाँ के जीवों का ख़याल रखने की वजह','ਉੱਥੋਂ ਦੇ ਜੀਆਂ ਦਾ ਖ਼ਿਆਲ ਰੱਖਣ ਦਾ ਕਾਰਨ'],['The variety of life becomes part of the question.','जीवन की विविधता भी सवाल का हिस्सा है।','ਜੀਆਂ ਦੀ ਭਿੰਨਤਾ ਵੀ ਸਵਾਲ ਦਾ ਹਿੱਸਾ ਹੈ।']],
        ['rule',['A ruling that any change is wrong','हर बदलाव ग़लत होने का फ़ैसला','ਹਰ ਬਦਲਾਅ ਗ਼ਲਤ ਹੋਣ ਦਾ ਫ਼ੈਸਲਾ'],['The lines supply no specific building rule.','इन पंक्तियों में निर्माण का नियम नहीं दिया।','ਤੁਕਾਂ ਵਿਚ ਉਸਾਰੀ ਦਾ ਨੇਮ ਨਹੀਂ ਦਿੱਤਾ।']]],
      reflection:['Which neighbour did you notice only after slowing down?','थोड़ा रुकने पर किस पड़ोसी पर नज़र गई?','ਜ਼ਰਾ ਰੁਕਣ ਤੇ ਕਿਹੜੇ ਗੁਆਂਢੀ ਵੱਲ ਧਿਆਨ ਗਿਆ?']
    })
  ]
};
