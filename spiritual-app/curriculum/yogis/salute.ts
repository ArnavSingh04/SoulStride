import type { Objective } from '../../shared/v1';
import { study } from '../creation/study';

export const salute:Objective = {
  id:'japji.28.salute', order:28.1, passageId:'japji.28',
  lineIds:['jp.293','jp.294'],
  author:'Guru Nanak Dev Ji', ang:6, prerequisites:['japji.28.signs','japji.28'],
  quote:`ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥
ਆਦਿ ਅਨੀਲੁ ਅਨਾਦਿ ਅਨਾਹਤਿ ਜੁਗੁ ਜੁਗੁ ਏਕੋ ਵੇਸੁ ॥੨੮॥`,
  variants:[
    ...study({
      stage:'child',
      title:['A word on both sides','दोनों ओर एक शब्द','ਦੋਵੇਂ ਪਾਸੇ ਇਕ ਸ਼ਬਦ'],
      goal:['Hear the greeting repeated.','बार-बार आता प्रणाम सुनो।','ਮੁੜਦਾ ਪ੍ਰਣਾਮ ਸੁਣੋ।'],
      misconception:['Two greetings must be for two different people.','दो बार प्रणाम यानी दो अलग लोगों को।','ਦੋ ਵਾਰ ਪ੍ਰਣਾਮ ਭਾਵ ਦੋ ਵੱਖ ਜਣਿਆਂ ਨੂੰ।'],
      scene:['You write three word cards for the short line. Two cards look just alike. Did you make a spare?','छोटी पंक्ति के लिए तीन पर्चियाँ बनाईं। दो बिल्कुल एक जैसी हैं। क्या एक फ़ालतू बन गई?','ਨਿੱਕੀ ਤੁਕ ਲਈ ਤਿੰਨ ਪਰਚੀਆਂ ਬਣਾਈਆਂ। ਦੋ ਐਨ ਇਕੋ ਜਿਹੀਆਂ ਹਨ। ਕੀ ਇਕ ਵਾਧੂ ਬਣ ਗਈ?'],
      explanation:['Guru Nanak Dev Ji uses ਆਦੇਸੁ as a respectful greeting. It comes twice, with one word tucked between. Both greetings turn to the One.','गुरु नानक देव जी यहाँ ਆਦੇਸੁ से प्रणाम करते हैं। यह दो बार आता है। बीच में एक शब्द है। दोनों बार उसी एक करतार को प्रणाम है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇੱਥੇ ਆਦੇਸੁ ਨਾਲ ਪ੍ਰਣਾਮ ਕਰਦੇ ਹਨ। ਇਹ ਦੋ ਵਾਰ ਆਉਂਦਾ ਹੈ। ਵਿਚਾਲੇ ਇਕ ਸ਼ਬਦ ਹੈ। ਦੋਵੇਂ ਵਾਰ ਉਸੇ ਇਕ ਕਰਤਾਰ ਨੂੰ ਪ੍ਰਣਾਮ ਹੈ।'],
      words:[['Which word is on the matching cards?','एक जैसी पर्चियों पर क्या है?','ਇਕੋ ਜਿਹੀਆਂ ਪਰਚੀਆਂ ਉੱਤੇ ਕੀ ਹੈ?'],'bow',
        ['bow','ਆਦੇਸੁ',['Put one at each end.','एक शुरू में और एक अंत में रखो।','ਇਕ ਮੁੱਢ ਤੇ ਇਕ ਅੰਤ ਵਿਚ ਰੱਖ।']],
        ['one','ਤਿਸੈ',['This card sits in the middle.','यह बीच की पर्ची है।','ਇਹ ਵਿਚਾਲੇ ਵਾਲੀ ਪਰਚੀ ਹੈ।']]],
      reading:[['Why keep both matching cards?','दोनों एक जैसी पर्चियाँ क्यों रखें?','ਦੋਵੇਂ ਇਕੋ ਜਿਹੀਆਂ ਪਰਚੀਆਂ ਕਿਉਂ ਰੱਖੀਏ?'],'again',
        ['two',['There are two people to greet.','दो लोगों को प्रणाम है।','ਦੋ ਜਣਿਆਂ ਨੂੰ ਪ੍ਰਣਾਮ ਹੈ।'],['The middle card points to the same One.','बीच की पर्ची उसी एक की ओर इशारा करती है।','ਵਿਚਲੀ ਪਰਚੀ ਉਸੇ ਇਕ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੀ ਹੈ।']],
        ['again',['The greeting comes again.','प्रणाम फिर आता है।','ਪ੍ਰਣਾਮ ਫਿਰ ਆਉਂਦਾ ਹੈ।'],['Read it with both cards in place.','दोनों पर्चियाँ रखकर पढ़ो।','ਦੋਵੇਂ ਪਰਚੀਆਂ ਰੱਖ ਕੇ ਪੜ੍ਹ।']]],
      recall:[['Which word repeats side by side in the longer line?','लंबी पंक्ति में कौन सा शब्द लगातार दो बार है?','ਲੰਮੀ ਤੁਕ ਵਿਚ ਕਿਹੜਾ ਸ਼ਬਦ ਨਾਲੋ ਨਾਲ ਦੋ ਵਾਰ ਹੈ?'],'age',
        ['age','ਜੁਗੁ',['One age after another.','एक युग के बाद दूसरा युग।','ਇਕ ਜੁਗ ਪਿੱਛੋਂ ਦੂਜਾ ਜੁਗ।']],
        ['bow','ਆਦੇਸੁ',['That pair had a word between.','उस जोड़ी के बीच एक शब्द था।','ਉਸ ਜੋੜੀ ਵਿਚਾਲੇ ਇਕ ਸ਼ਬਦ ਸੀ।']]],
      reflection:['Which pair was easier to hear?','कौन सी जोड़ी सुनना आसान था?','ਕਿਹੜੀ ਜੋੜੀ ਸੁਣਨੀ ਸੌਖੀ ਸੀ?']
    }),
    ...study({
      stage:'teen',
      title:['After the win','जीत के बाद','ਜਿੱਤ ਮਗਰੋਂ'],
      goal:['Follow the shift from victory to a bow.','जीत से प्रणाम तक का मोड़ देखो।','ਜਿੱਤ ਤੋਂ ਪ੍ਰਣਾਮ ਤੱਕ ਦਾ ਮੋੜ ਵੇਖੋ।'],
      misconception:['The bow congratulates the person who won.','प्रणाम जीतने वाले के लिए है।','ਪ੍ਰਣਾਮ ਜਿੱਤਣ ਵਾਲੇ ਲਈ ਹੈ।'],
      scene:['Yesterday you read about winning over your mind. A friend wants to end the reading there and add applause. Read two lines further.','कल मन जीतने की बात पढ़ी थी। दोस्त वहीं पाठ रोककर तालियाँ जोड़ना चाहता है। दो पंक्तियाँ और पढ़ो।','ਕੱਲ੍ਹ ਮਨ ਜਿੱਤਣ ਦੀ ਗੱਲ ਪੜ੍ਹੀ ਸੀ। ਦੋਸਤ ਉੱਥੇ ਹੀ ਪਾਠ ਰੋਕ ਕੇ ਤਾੜੀਆਂ ਜੋੜਨਾ ਚਾਹੁੰਦਾ ਹੈ। ਦੋ ਤੁਕਾਂ ਹੋਰ ਪੜ੍ਹੋ।'],
      explanation:['After opening fellowship to everyone and turning victory inward, Guru Nanak Dev Ji offers a salutation. The last line describes the One who remains the same through the ages.','सबको साथी मानने और मन पर जीत की बात के बाद गुरु नानक देव जी प्रणाम करते हैं। अंतिम पंक्ति उस एक की बात करती है जो हर युग में एक सा रहता है।','ਸਭ ਨੂੰ ਸਾਥੀ ਮੰਨਣ ਤੇ ਮਨ ਜਿੱਤਣ ਦੀ ਗੱਲ ਪਿੱਛੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪ੍ਰਣਾਮ ਕਰਦੇ ਹਨ। ਅਖ਼ੀਰਲੀ ਤੁਕ ਉਸ ਇਕ ਦੀ ਗੱਲ ਕਰਦੀ ਹੈ ਜੋ ਹਰ ਜੁਗ ਵਿਚ ਇਕੋ ਜਿਹਾ ਰਹਿੰਦਾ ਹੈ।'],
      words:[['Which word points to the One being greeted?','किस शब्द से पता चलता है कि प्रणाम उसी को है?','ਕਿਹੜਾ ਸ਼ਬਦ ਦੱਸਦਾ ਹੈ ਕਿ ਪ੍ਰਣਾਮ ਉਸੇ ਨੂੰ ਹੈ?'],'one',
        ['ages','ਜੁਗੁ ਜੁਗੁ',['These words tell us about time.','ये समय की बात करते हैं।','ਇਹ ਸਮੇਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ।']],
        ['one','ਤਿਸੈ',['This points to that One.','यह उसी एक की ओर इशारा है।','ਇਹ ਉਸੇ ਇਕ ਵੱਲ ਇਸ਼ਾਰਾ ਹੈ।']]],
      reading:[['What would ending at victory leave out?','जीत पर रुकने से क्या छूटेगा?','ਜਿੱਤ ਉੱਤੇ ਰੁਕਣ ਨਾਲ ਕੀ ਰਹਿ ਜਾਵੇਗਾ?'],'salute',
        ['salute',['A bow to the One beyond any single age','हर युग में रहने वाले एक को प्रणाम','ਹਰ ਜੁਗ ਵਿਚ ਰਹਿਣ ਵਾਲੇ ਇਕ ਨੂੰ ਪ੍ਰਣਾਮ'],['The final words change where our attention rests.','अंतिम शब्द ध्यान की दिशा बदलते हैं।','ਅਖ਼ੀਰਲੇ ਸ਼ਬਦ ਧਿਆਨ ਦਾ ਰੁਖ ਬਦਲਦੇ ਹਨ।']],
        ['prize',['A tribute to the winner’s self-control','विजेता के संयम की तारीफ़','ਜੇਤੂ ਦੇ ਸੰਜਮ ਦੀ ਸਿਫ਼ਤ'],['Read the description after ਤਿਸੈ. Could it describe a contestant?','ਤਿਸੈ के बाद का वर्णन पढ़ो। क्या वह किसी खिलाड़ी का है?','ਤਿਸੈ ਪਿੱਛੋਂ ਵਰਣਨ ਪੜ੍ਹੋ। ਕੀ ਇਹ ਕਿਸੇ ਖਿਡਾਰੀ ਦਾ ਹੈ?']]],
      recall:[['A team changes captains each year. What part of the ending rules out a changing captain?','हर साल कप्तान बदलता है। कौन से शब्द बताते हैं कि यहाँ बदलता कप्तान नहीं है?','ਹਰ ਸਾਲ ਕਪਤਾਨ ਬਦਲਦਾ ਹੈ। ਕਿਹੜੇ ਸ਼ਬਦ ਦੱਸਦੇ ਹਨ ਕਿ ਇੱਥੇ ਬਦਲਦਾ ਕਪਤਾਨ ਨਹੀਂ ਹੈ?'],'same',
        ['salute','ਆਦੇਸੁ',['We might greet different people. Read further.','प्रणाम कई लोगों को कर सकते हैं। आगे पढ़ो।','ਪ੍ਰਣਾਮ ਕਈਆਂ ਨੂੰ ਕਰ ਸਕਦੇ ਹਾਂ। ਅੱਗੇ ਪੜ੍ਹੋ।']],
        ['same','ਜੁਗੁ ਜੁਗੁ ਏਕੋ ਵੇਸੁ',['The same through age after age.','हर युग में वही एक रूप।','ਹਰ ਜੁਗ ਵਿਚ ਉਹੀ ਇਕ ਰੂਪ।']]],
      reflection:['What changes when you read past the word “victory”?','“जीत” से आगे पढ़ने पर क्या बदलता है?','“ਜਿੱਤ” ਤੋਂ ਅੱਗੇ ਪੜ੍ਹ ਕੇ ਕੀ ਬਦਲਦਾ ਹੈ?']
    }),
    ...study({
      stage:'young',
      title:['Similar sounds, different clues','मिलती ध्वनियाँ, अलग संकेत','ਮਿਲਦੀਆਂ ਧੁਨੀਆਂ, ਵੱਖਰੇ ਇਸ਼ਾਰੇ'],
      goal:['Distinguish ਆਦਿ and ਅਨਾਦਿ in the closing line.','अंत में ਆਦਿ और ਅਨਾਦਿ का फ़र्क़ पहचानें।','ਅੰਤ ਵਿਚ ਆਦਿ ਤੇ ਅਨਾਦਿ ਦਾ ਫ਼ਰਕ ਪਛਾਣੋ।'],
      misconception:['Both words give a starting date.','दोनों शब्द शुरुआत का समय बताते हैं।','ਦੋਵੇਂ ਸ਼ਬਦ ਸ਼ੁਰੂਆਤ ਦਾ ਸਮਾਂ ਦੱਸਦੇ ਹਨ।'],
      scene:['In a reading circle you hear a familiar sound twice. Your notes say “beginning” twice too. Look at the extra letters before you move on.','पाठ में एक परिचित ध्वनि दो बार सुनी। नोट्स में दोनों जगह “आरंभ” लिखा है। आगे जाने से पहले अक्षरों का फ़र्क़ देखें।','ਪਾਠ ਵਿਚ ਜਾਣੀ ਪਛਾਣੀ ਧੁਨੀ ਦੋ ਵਾਰ ਸੁਣੀ। ਕਾਪੀ ਵਿਚ ਦੋਵੇਂ ਥਾਂ “ਮੁੱਢ” ਲਿਖਿਆ ਹੈ। ਅੱਗੇ ਤੁਰਨ ਤੋਂ ਪਹਿਲਾਂ ਅੱਖਰਾਂ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।'],
      explanation:['The salutation leads into praise of the One. Read ਆਦਿ as pointing to the very beginning and ਅਨਾਦਿ as without a beginning. The words can sit together when we distinguish the beginning of things from a beginning for the One.','प्रणाम से आगे करतार की स्तुति है। ਆਦਿ को आरंभ से और ਅਨਾਦਿ को बिना आरंभ के अर्थ में पढ़ें। जगत का आरंभ और ख़ुद करतार का आरंभ अलग सवाल हैं।','ਪ੍ਰਣਾਮ ਤੋਂ ਅੱਗੇ ਕਰਤਾਰ ਦੀ ਸਿਫ਼ਤ ਹੈ। ਆਦਿ ਨੂੰ ਮੁੱਢ ਤੋਂ ਅਤੇ ਅਨਾਦਿ ਨੂੰ ਮੁੱਢ ਤੋਂ ਰਹਿਤ ਦੇ ਭਾਵ ਵਿਚ ਪੜ੍ਹੋ। ਜਗਤ ਦਾ ਮੁੱਢ ਤੇ ਆਪ ਕਰਤਾਰ ਦਾ ਮੁੱਢ ਵੱਖਰੇ ਸਵਾਲ ਹਨ।'],
      words:[['Which word carries the sense of beginningless?','किस शब्द का भाव है जिसका कोई आरंभ नहीं?','ਕਿਹੜੇ ਸ਼ਬਦ ਦਾ ਭਾਵ ਹੈ ਜਿਸ ਦਾ ਕੋਈ ਮੁੱਢ ਨਹੀਂ?'],'without',
        ['without','ਅਨਾਦਿ',['Notice the opening ਅਨ.','शुरू का ਅਨ देखें।','ਮੁੱਢਲਾ ਅਨ ਵੇਖੋ।']],
        ['start','ਆਦਿ',['Compare the third word in this line.','इसी पंक्ति के तीसरे शब्द से मिलाएँ।','ਇਸੇ ਤੁਕ ਦੇ ਤੀਜੇ ਸ਼ਬਦ ਨਾਲ ਮਿਲਾਓ।']]],
      reading:[['Which note preserves both clues?','किस नोट में दोनों संकेत हैं?','ਕਿਹੜੀ ਲਿਖਤ ਵਿਚ ਦੋਵੇਂ ਇਸ਼ਾਰੇ ਹਨ?'],'both',
        ['date',['The One began at the start of the first age.','पहले युग के साथ करतार की शुरुआत हुई।','ਪਹਿਲੇ ਜੁਗ ਨਾਲ ਕਰਤਾਰ ਦੀ ਸ਼ੁਰੂਆਤ ਹੋਈ।'],['That assigns a beginning. Revisit ਅਨਾਦਿ.','इसमें आरंभ तय हो गया। ਅਨਾਦਿ फिर देखें।','ਇਸ ਵਿਚ ਮੁੱਢ ਮਿੱਥਿਆ ਗਿਆ। ਅਨਾਦਿ ਮੁੜ ਵੇਖੋ।']],
        ['both',['Present from the beginning, with no beginning of the One’s own.','आरंभ से मौजूद, ख़ुद आरंभ से परे।','ਮੁੱਢ ਤੋਂ ਮੌਜੂਦ, ਆਪ ਮੁੱਢ ਤੋਂ ਪਰੇ।'],['The two words answer different questions.','दोनों शब्द अलग सवालों का जवाब देते हैं।','ਦੋਵੇਂ ਸ਼ਬਦ ਵੱਖਰੇ ਸਵਾਲਾਂ ਦਾ ਜਵਾਬ ਦਿੰਦੇ ਹਨ।']]],
      recall:[['A timeline needs a start year for the One. What does ਅਨਾਦਿ suggest?','समयरेखा में करतार का आरंभ वर्ष चाहिए। ਅਨਾਦਿ क्या सुझाता है?','ਸਮਾਂ ਰੇਖਾ ਉੱਤੇ ਕਰਤਾਰ ਦਾ ਮੁੱਢਲਾ ਸਾਲ ਚਾਹੀਦਾ ਹੈ। ਅਨਾਦਿ ਕੀ ਸੁਝਾਉਂਦਾ ਹੈ?'],'category',
        ['category',['A start year does not apply.','आरंभ वर्ष लागू नहीं होता।','ਮੁੱਢਲਾ ਸਾਲ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦਾ।'],['There is no beginning to date.','जिसका आरंभ ही नहीं, उसकी तारीख़ कैसी?','ਜਿਸ ਦਾ ਮੁੱਢ ਹੀ ਨਹੀਂ, ਉਸ ਦੀ ਤਾਰੀਖ਼ ਕਾਹਦੀ?']],
        ['unknown',['The year is missing from our records.','साल हमारे रिकॉर्ड में नहीं मिला।','ਸਾਲ ਸਾਡੇ ਰਿਕਾਰਡ ਵਿਚ ਨਹੀਂ ਮਿਲਿਆ।'],['That still assumes a first year.','इसमें भी पहला साल मान लिया।','ਇਸ ਵਿਚ ਵੀ ਪਹਿਲਾ ਸਾਲ ਮੰਨ ਲਿਆ।']]],
      reflection:['Which similar-sounding words make you slow down?','कौन से मिलते-जुलते शब्द आपको रुककर पढ़ने पर मजबूर करते हैं?','ਕਿਹੜੇ ਮਿਲਦੇ ਜੁਲਦੇ ਸ਼ਬਦ ਤੁਸੀਂ ਰੁਕ ਕੇ ਪੜ੍ਹਦੇ ਹੋ?']
    }),
    ...study({
      stage:'adult',
      title:['The same family, different clothes','एक परिवार, बदलते कपड़े','ਇਕ ਪਰਿਵਾਰ, ਬਦਲਦੇ ਕੱਪੜੇ'],
      goal:['Read ਵੇਸੁ in the light of the whole refrain.','पूरी टेक में ਵੇਸੁ का भाव समझें।','ਸਾਂਝੀਆਂ ਤੁਕਾਂ ਵਿਚ ਵੇਸੁ ਦਾ ਭਾਵ ਸਮਝੋ।'],
      misconception:['The ending prescribes one form of dress for every generation.','अंत में हर पीढ़ी को एक ही पहनावा रखने को कहा है।','ਅਖ਼ੀਰ ਵਿਚ ਹਰ ਪੀੜ੍ਹੀ ਨੂੰ ਇਕੋ ਪਹਿਰਾਵਾ ਰੱਖਣ ਲਈ ਕਿਹਾ ਹੈ।'],
      scene:['Three generations in a wedding album wear different styles. Someone points to ਏਕੋ ਵੇਸੁ and asks if the pauri wants everyone dressed alike.','शादी की तस्वीरों में तीन पीढ़ियों के पहनावे अलग हैं। कोई ਏਕੋ ਵੇਸੁ दिखाकर पूछता है, “क्या पौड़ी सबको एक जैसे कपड़े पहनने को कहती है?”','ਵਿਆਹ ਦੀਆਂ ਤਸਵੀਰਾਂ ਵਿਚ ਤਿੰਨ ਪੀੜ੍ਹੀਆਂ ਦੇ ਪਹਿਰਾਵੇ ਵੱਖ ਹਨ। ਕੋਈ ਏਕੋ ਵੇਸੁ ਵਿਖਾ ਕੇ ਪੁੱਛਦਾ ਹੈ, “ਕੀ ਪਉੜੀ ਸਭ ਨੂੰ ਇਕੋ ਜਿਹੇ ਕੱਪੜੇ ਪਾਉਣ ਲਈ ਆਖਦੀ ਹੈ?”'],
      explanation:['The pauri opened with things worn by yogis. Now the words of reverence point to the One, unstained and enduring. Here the unchanging form belongs to the One across the ages.','पौड़ी के शुरू में योगियों की धारण की हुई चीज़ें थीं। अब प्रणाम उस एक निर्मल, अविनाशी करतार को है। युगों से एक जैसा रूप उसी का है।','ਪਉੜੀ ਦੇ ਮੁੱਢ ਵਿਚ ਜੋਗੀਆਂ ਦੀਆਂ ਪਹਿਨੀਆਂ ਚੀਜ਼ਾਂ ਸਨ। ਹੁਣ ਪ੍ਰਣਾਮ ਉਸ ਇਕ ਨਿਰਮਲ, ਅਬਿਨਾਸੀ ਕਰਤਾਰ ਨੂੰ ਹੈ। ਜੁਗਾਂ ਤੋਂ ਇਕੋ ਜਿਹਾ ਰੂਪ ਉਸੇ ਦਾ ਹੈ।'],
      words:[['Which phrase sets the time span?','कौन से शब्द समय का फैलाव बताते हैं?','ਕਿਹੜੇ ਸ਼ਬਦ ਸਮੇਂ ਦਾ ਪਸਾਰਾ ਦੱਸਦੇ ਹਨ?'],'ages',
        ['form','ਏਕੋ ਵੇਸੁ',['These words point to the same form.','यहाँ एक ही रूप का ज़िक्र है।','ਇੱਥੇ ਇਕੋ ਰੂਪ ਦੀ ਗੱਲ ਹੈ।']],
        ['ages','ਜੁਗੁ ਜੁਗੁ',['The repetition carries us across ages.','दोहराव से युगों तक की बात आती है।','ਦੁਹਰਾਓ ਨਾਲ ਜੁਗਾਂ ਤੱਕ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।']]],
      reading:[['Which question helps answer the family?','परिवार को जवाब देने में कौन सा सवाल काम आएगा?','ਪਰਿਵਾਰ ਨੂੰ ਜਵਾਬ ਦੇਣ ਲਈ ਕਿਹੜਾ ਸਵਾਲ ਕੰਮ ਆਵੇਗਾ?'],'who',
        ['who',['To whom is the bow offered?','प्रणाम किसको है?','ਪ੍ਰਣਾਮ ਕਿਸ ਨੂੰ ਹੈ?'],['ਤਿਸੈ helps identify whose form is described.','ਤਿਸੈ से पता चलता है किसके रूप की बात है।','ਤਿਸੈ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿਸ ਦੇ ਰੂਪ ਦੀ ਗੱਲ ਹੈ।']],
        ['old',['Which outfit is oldest?','सबसे पुराना पहनावा कौन सा है?','ਸਭ ਤੋਂ ਪੁਰਾਣਾ ਪਹਿਰਾਵਾ ਕਿਹੜਾ ਹੈ?'],['That dates a garment but misses the salutation.','इससे कपड़े की उम्र पता चलेगी। प्रणाम पर लौटें।','ਇਸ ਤੋਂ ਕੱਪੜੇ ਦੀ ਉਮਰ ਪਤਾ ਲੱਗੇਗੀ। ਪ੍ਰਣਾਮ ਵੱਲ ਮੁੜੋ।']]],
      recall:[['The same ending follows a meal image in pauri 29. What stays constant?','पौड़ी २९ में भोजन की छवि के बाद यही अंत है। क्या स्थिर है?','ਪਉੜੀ ੨੯ ਵਿਚ ਭੋਜਨ ਦੀ ਮਿਸਾਲ ਪਿੱਛੋਂ ਇਹੋ ਅੰਤ ਹੈ। ਕੀ ਅਟੱਲ ਹੈ?'],'one',
        ['objects',['The objects at the start','शुरुआत की चीज़ें','ਮੁੱਢਲੀਆਂ ਚੀਜ਼ਾਂ'],['The opening image has changed.','आरंभ की मिसाल बदली है।','ਮੁੱਢਲੀ ਮਿਸਾਲ ਬਦਲੀ ਹੈ।']],
        ['one',['The One being saluted','जिस एक को प्रणाम है','ਜਿਸ ਇਕ ਨੂੰ ਪ੍ਰਣਾਮ ਹੈ'],['The same words of reverence return.','वही आदर भरे बोल लौटे।','ਉਹੀ ਆਦਰ ਭਰੇ ਬੋਲ ਮੁੜੇ।']]],
      reflection:['What changes do you notice in an old photo?','पुरानी तस्वीर में आपको क्या बदलाव दिखते हैं?','ਪੁਰਾਣੀ ਤਸਵੀਰ ਵਿਚ ਤੁਹਾਨੂੰ ਕੀ ਬਦਲਾਅ ਦਿਸਦੇ ਹਨ?']
    })
  ]
};
