import type { Objective } from '../../shared/v1';
import { study } from './study';

export const honour:Objective = {
  id:'japji.16.honour', order:16, passageId:'japji.16',
  lineIds:['jp.109','jp.110','jp.111','jp.112','jp.113','jp.114'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.15'],
  quote:`ਪੰਚ ਪਰਵਾਣ ਪੰਚ ਪਰਧਾਨੁ ॥
ਪੰਚੇ ਪਾਵਹਿ ਦਰਗਹਿ ਮਾਨੁ ॥
ਪੰਚੇ ਸੋਹਹਿ ਦਰਿ ਰਾਜਾਨੁ ॥
ਪੰਚਾ ਕਾ ਗੁਰੁ ਏਕੁ ਧਿਆਨੁ ॥
ਜੇ ਕੋ ਕਹੈ ਕਰੈ ਵੀਚਾਰੁ ॥
ਕਰਤੇ ਕੈ ਕਰਣੈ ਨਾਹੀ ਸੁਮਾਰੁ ॥`,
  variants:[
    ...study({
      stage:'child',
      title:['Where did my mind go?','मन कहाँ गया?','ਮਨ ਕਿੱਧਰ ਚਲਾ ਗਿਆ?'],
      goal:['Find what holds the attention of the ਪੰਚ.','देखो, ਪੰਚ का ध्यान कहाँ है।','ਵੇਖੋ, ਪੰਚ ਦਾ ਧਿਆਨ ਕਿੱਥੇ ਹੈ।'],
      misconception:['They keep thinking about their honour.','उन्हें अपने मान की फ़िक्र है।','ਉਨ੍ਹਾਂ ਨੂੰ ਆਪਣੇ ਮਾਣ ਦਾ ਖ਼ਿਆਲ ਹੈ।'],
      scene:['You get a star for listening. While the teacher reads on, you wonder where to stick it. What did the bear say? You missed it!','ध्यान से सुनने पर तारा मिला। कहानी चल रही है। तुम सोच रहे हो, तारा कहाँ चिपकाऊँ? अरे, भालू ने क्या कहा?','ਧਿਆਨ ਨਾਲ ਸੁਣਨ ਬਦਲੇ ਤਾਰਾ ਮਿਲਿਆ। ਕਹਾਣੀ ਚੱਲ ਰਹੀ ਹੈ। ਤੂੰ ਸੋਚ ਰਿਹਾ ਏਂ, ਤਾਰਾ ਕਿੱਥੇ ਲਾਵਾਂ? ਲੈ, ਰਿੱਛ ਨੇ ਕੀ ਕਿਹਾ?'],
      explanation:['Guru Nanak Dev Ji speaks of people called ਪੰਚ. They receive honour in the court of the One. Now look for where their minds stay.','गुरु नानक देव जी जिनको ਪੰਚ कहते हैं, उन्हें करतार के दरबार में मान मिलता है। अब देखो उनका मन कहाँ टिका है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਜਿਨ੍ਹਾਂ ਨੂੰ ਪੰਚ ਕਹਿੰਦੇ ਹਨ, ਉਨ੍ਹਾਂ ਨੂੰ ਕਰਤਾਰ ਦੇ ਦਰਬਾਰ ਵਿਚ ਮਾਣ ਮਿਲਦਾ ਹੈ। ਹੁਣ ਵੇਖ ਉਨ੍ਹਾਂ ਦਾ ਮਨ ਕਿੱਥੇ ਟਿਕਿਆ ਹੈ।'],
      words:[['Which word means attention?','किस शब्द का मतलब है ध्यान?','ਸੁਰਤ ਟਿਕਾਉਣ ਦੀ ਗੱਲ ਕਿਹੜੇ ਸ਼ਬਦ ਵਿਚ ਹੈ?'],'focus',
        ['honour','ਮਾਨੁ',['They receive this honour.','यह उन्हें मिला हुआ मान है।','ਇਹ ਉਨ੍ਹਾਂ ਨੂੰ ਮਿਲਿਆ ਮਾਣ ਹੈ।']],
        ['focus','ਧਿਆਨੁ',['Look two words back for ਗੁਰੁ.','दो शब्द पीछे ਗੁਰੁ ढूँढ़ो।','ਦੋ ਸ਼ਬਦ ਪਿੱਛੇ ਗੁਰੁ ਲੱਭ।']]],
      reading:[['What holds their attention?','उनका ध्यान किस ओर है?','ਉਨ੍ਹਾਂ ਦਾ ਧਿਆਨ ਕਿੱਧਰ ਹੈ?'],'guru',
        ['guru',['The Guru','गुरु की ओर','ਗੁਰੂ ਵੱਲ'],['ਗੁਰੁ and ਧਿਆਨੁ go together here.','यहाँ ਗੁਰੁ और ਧਿਆਨੁ साथ आए हैं।','ਇੱਥੇ ਗੁਰੁ ਤੇ ਧਿਆਨੁ ਇਕੱਠੇ ਆਏ ਹਨ।']],
        ['reward',['The honour','मान की ओर','ਮਾਣ ਵੱਲ'],['Think of looking at the star and missing the story.','तारा देखते हुए कहानी छूट गई थी, याद है?','ਤਾਰਾ ਵੇਖਦਿਆਂ ਕਹਾਣੀ ਖੁੰਝ ਗਈ ਸੀ, ਯਾਦ ਹੈ?']]],
      recall:[['A singer bows. Which question is about attention?','गायक ने सिर झुकाया। कौन सा सवाल ध्यान का है?','ਗਾਇਕ ਨੇ ਸਿਰ ਝੁਕਾਇਆ। ਕਿਹੜਾ ਸਵਾਲ ਧਿਆਨ ਬਾਰੇ ਹੈ?'],'mind',
        ['crowd',['Who clapped?','किसने ताली बजाई?','ਤਾਲੀ ਕਿਸ ਨੇ ਵਜਾਈ?'],['That tells us about the crowd.','इससे सुनने वालों का पता चलेगा।','ਇਸ ਤੋਂ ਸਰੋਤਿਆਂ ਦਾ ਪਤਾ ਲੱਗੇਗਾ।']],
        ['mind',['What was on his mind?','मन में क्या था?','ਮਨ ਵਿਚ ਕੀ ਸੀ?'],['The singer could tell us.','यह गायक बता सकता है।','ਇਹ ਗਾਇਕ ਦੱਸ ਸਕਦਾ ਹੈ।']]],
      reflection:['What helps you find the story again?','कहानी पर फिर ध्यान कैसे लगाते हो?','ਕਹਾਣੀ ਵੱਲ ਮੁੜ ਧਿਆਨ ਕਿਵੇਂ ਲਾਉਂਦਾ ਏਂ?']
    }),
    ...study({
      stage:'teen',
      title:['Five seats on the council','समिति की पाँच सीटें','ਕਮੇਟੀ ਦੀਆਂ ਪੰਜ ਸੀਟਾਂ'],
      goal:['Test a familiar meaning against nearby words.','आसपास के शब्दों से अर्थ परखो।','ਆਲੇ ਦੁਆਲੇ ਦੇ ਸ਼ਬਦਾਂ ਤੋਂ ਅਰਥ ਪਰਖੋ।'],
      misconception:['ਪੰਚ tells us how many places are available.','ਪੰਚ बताता है कि कितनी जगहें हैं।','ਪੰਚ ਦੱਸਦਾ ਹੈ ਕਿ ਕਿੰਨੀਆਂ ਥਾਵਾਂ ਹਨ।'],
      scene:['Five students make the council. Your cousin circles ਪੰਚ in Japji Sahib. “Five here too?” What would you read next?','छात्र समिति में पाँच बच्चे चुने गए। भाई जपुजी साहिब में ਪੰਚ पर उँगली रखकर पूछता है, “यहाँ भी पाँच?” आगे क्या पढ़ोगे?','ਵਿਦਿਆਰਥੀ ਕਮੇਟੀ ਲਈ ਪੰਜ ਜਣੇ ਚੁਣੇ ਗਏ। ਵੀਰ ਜਪੁਜੀ ਸਾਹਿਬ ਵਿਚ ਪੰਚ ਉੱਤੇ ਉਂਗਲ ਰੱਖ ਕੇ ਪੁੱਛਦਾ ਹੈ, “ਇੱਥੇ ਵੀ ਪੰਜ?” ਅੱਗੇ ਕੀ ਪੜ੍ਹੋਗੇ?'],
      explanation:['After listening and taking the teaching to heart, Guru Nanak Dev Ji describes the ਪੰਚ as accepted and honoured. Following the repeated word takes us to their focus on the Guru.','सुनने और मन में बसाने की पौड़ियों के बाद गुरु नानक देव जी ਪੰਚ की बात करते हैं। उन्हें स्वीकृति और मान मिलता है। यही शब्द आगे हमें गुरु में लगे उनके ध्यान तक ले जाता है।','ਸੁਣਨ ਤੇ ਮੰਨਣ ਦੀਆਂ ਪਉੜੀਆਂ ਪਿੱਛੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪੰਚ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਉਹ ਕਬੂਲ ਹੁੰਦੇ ਹਨ ਤੇ ਮਾਣ ਪਾਉਂਦੇ ਹਨ। ਇਹੀ ਸ਼ਬਦ ਅੱਗੇ ਸਾਨੂੰ ਗੁਰੂ ਵਿਚ ਜੁੜੇ ਉਨ੍ਹਾਂ ਦੇ ਧਿਆਨ ਤੱਕ ਲੈ ਜਾਂਦਾ ਹੈ।'],
      words:[['Which phrase suggests acceptance?','किसमें स्वीकार होने की बात है?','ਕਿਹੜੇ ਸ਼ਬਦ ਕਬੂਲ ਹੋਣ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੇ ਹਨ?'],'accepted',
        ['accepted','ਪੰਚ ਪਰਵਾਣ',['ਪਰਵਾਣ gives the clue.','सुराग है ਪਰਵਾਣ।','ਪਰਵਾਣ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ।']],
        ['focus','ਏਕੁ ਧਿਆਨੁ',['This points to undivided attention.','यह ध्यान एक जगह टिकने की बात है।','ਇੱਥੇ ਧਿਆਨ ਇਕ ਥਾਂ ਟਿਕਿਆ ਹੈ।']]],
      reading:[['What can you show your cousin from these lines?','इन पंक्तियों से भाई को क्या दिखा सकते हो?','ਇਨ੍ਹਾਂ ਤੁਕਾਂ ਤੋਂ ਵੀਰ ਨੂੰ ਕੀ ਦਿਖਾ ਸਕਦੇ ਹੋ?'],'quality',
        ['number',['A limit on how many get in','कितनों को जगह मिलेगी','ਕਿੰਨਿਆਂ ਨੂੰ ਥਾਂ ਮਿਲੇਗੀ'],['The council has a limit. Where is one set here?','समिति की सीटें तय हैं। यहाँ गिनती कहाँ तय हुई?','ਕਮੇਟੀ ਦੀਆਂ ਸੀਟਾਂ ਮਿੱਥੀਆਂ ਹਨ। ਇੱਥੇ ਗਿਣਤੀ ਕਿੱਥੇ ਮਿੱਥੀ ਹੈ?']],
        ['quality',['What distinguishes those honoured','मान पाने वालों की ख़ासियत','ਮਾਣ ਪਾਉਣ ਵਾਲਿਆਂ ਦੀ ਖ਼ਾਸੀਅਤ'],['The fourth line gives you evidence about attention.','चौथी पंक्ति में उनके ध्यान की बात है।','ਚੌਥੀ ਤੁਕ ਉਨ੍ਹਾਂ ਦੇ ਧਿਆਨ ਬਾਰੇ ਦੱਸਦੀ ਹੈ।']]],
      recall:[['Someone reads ਏਕੁ as “one seat”. Check which neighbour?','कोई ਏਕੁ को एक सीट समझता है। पास में क्या देखोगे?','ਕੋਈ ਏਕੁ ਨੂੰ ਇਕ ਸੀਟ ਸਮਝਦਾ ਹੈ। ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਵੇਖੋਗੇ?'],'attention',
        ['attention','ਧਿਆਨੁ',['It follows ਏਕੁ directly.','यह ਏਕੁ के ठीक बाद है।','ਇਹ ਏਕੁ ਦੇ ਐਨ ਪਿੱਛੇ ਹੈ।']],
        ['court','ਦਰਗਹਿ',['A court suggests a place, but look in the same line as ਏਕੁ.','दरबार एक जगह है। ਏਕੁ वाली पंक्ति में देखो।','ਦਰਬਾਰ ਇਕ ਥਾਂ ਹੈ। ਏਕੁ ਵਾਲੀ ਤੁਕ ਵਿਚ ਵੇਖੋ।']]],
      reflection:['Which familiar word made you pause today?','आज किस जाने-पहचाने शब्द पर रुके?','ਅੱਜ ਕਿਹੜੇ ਜਾਣੇ ਪਛਾਣੇ ਸ਼ਬਦ ਉੱਤੇ ਰੁਕੇ?']
    }),
    ...study({
      stage:'young',
      title:['A cut in the recording','रिकॉर्डिंग में एक कट','ਰਿਕਾਰਡਿੰਗ ਵਿਚ ਕੱਟ'],
      goal:['Hear where the subject changes to the Creator’s works.','पहचानें कि बात करतार के कामों पर कहाँ आती है।','ਸੁਣੋ ਕਿ ਗੱਲ ਕਰਤਾਰ ਦੇ ਕੰਮਾਂ ਵੱਲ ਕਿੱਥੇ ਮੁੜਦੀ ਹੈ।'],
      misconception:['The closing line counts the honoured people.','अंत में मान पाने वालों की गिनती है।','ਅਖ਼ੀਰ ਵਿਚ ਮਾਣ ਪਾਉਣ ਵਾਲਿਆਂ ਦੀ ਗਿਣਤੀ ਹੈ।'],
      scene:['You are editing a reading for your study group. The file skips straight from honour to “beyond counting”. A friend thinks the group of people must be huge.','आप पाठ की रिकॉर्डिंग ठीक कर रहे हैं। फ़ाइल में मान की बात से सीधे “गिनती से परे” सुनाई देता है। दोस्त को लगता है, बहुत लोगों को मान मिला होगा।','ਤੁਸੀਂ ਪਾਠ ਦੀ ਰਿਕਾਰਡਿੰਗ ਸੁਣ ਰਹੇ ਹੋ। ਮਾਣ ਦੀ ਗੱਲ ਤੋਂ ਸਿੱਧਾ “ਗਿਣਤੀ ਤੋਂ ਪਰੇ” ਸੁਣਦਾ ਹੈ। ਦੋਸਤ ਸੋਚਦਾ ਹੈ, ਬਹੁਤ ਜਣਿਆਂ ਨੂੰ ਮਾਣ ਮਿਲਿਆ ਹੋਵੇਗਾ।'],
      explanation:['Restore the missing lines. The repeated ਪੰਚ changes form as Guru Nanak Dev Ji speaks of honour and attention to the Guru. Then even careful reflection meets a limit. What the Creator does is beyond tally.','छूटी पंक्तियाँ फिर सुनें। गुरु नानक देव जी मान और गुरु में लगे ध्यान की बात करते हैं। ਪੰਚ अलग रूपों में लौटता है। फिर विचार की भी सीमा दिखती है। करतार के काम गिनती में नहीं समाते।','ਛੁੱਟੀਆਂ ਤੁਕਾਂ ਮੁੜ ਸੁਣੋ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਮਾਣ ਤੇ ਗੁਰੂ ਵਿਚ ਜੁੜੇ ਧਿਆਨ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਪੰਚ ਵੱਖ ਵੱਖ ਰੂਪਾਂ ਵਿਚ ਆਉਂਦਾ ਹੈ। ਅੱਗੇ ਵਿਚਾਰ ਦੀ ਵੀ ਹੱਦ ਦਿਸਦੀ ਹੈ। ਕਰਤਾਰ ਦੇ ਕੰਮ ਗਿਣਤੀ ਵਿਚ ਨਹੀਂ ਆਉਂਦੇ।'],
      words:[['What names the subject of the final line here?','यहाँ आख़िरी पंक्ति किसकी बात करती है?','ਇੱਥੇ ਅਖ਼ੀਰਲੀ ਤੁਕ ਵਿਚ ਕਿਸ ਦੀ ਗੱਲ ਹੈ?'],'works',
        ['people','ਪੰਚੇ',['That thread runs through the opening.','यह शुरू की पंक्तियों में है।','ਇਹ ਗੱਲ ਮੁੱਢਲੀਆਂ ਤੁਕਾਂ ਵਿਚ ਹੈ।']],
        ['works','ਕਰਤੇ ਕੈ ਕਰਣੈ',['The Creator and the doing belong together.','यहाँ करने वाला और उसके काम साथ हैं।','ਇੱਥੇ ਕਰਨ ਵਾਲਾ ਤੇ ਉਸ ਦੇ ਕੰਮ ਇਕੱਠੇ ਹਨ।']]],
      reading:[['Where would you mark a change in your notes?','नोट्स में बदलाव कहाँ दिखाएँगे?','ਆਪਣੀ ਕਾਪੀ ਵਿਚ ਮੋੜ ਕਿੱਥੇ ਦਿਖਾਓਗੇ?'],'turn',
        ['turn',['After ਧਿਆਨੁ','ਧਿਆਨੁ के बाद','ਧਿਆਨੁ ਪਿੱਛੋਂ'],['ਜੇ ਕੋ opens the thought about speaking and reflecting.','ਜੇ ਕੋ से कहने और विचारने की बात शुरू होती है।','ਜੇ ਕੋ ਤੋਂ ਕਹਿਣ ਤੇ ਵਿਚਾਰਨ ਦੀ ਗੱਲ ਤੁਰਦੀ ਹੈ।']],
        ['ending',['After ਨਾਹੀ ਸੁਮਾਰੁ','ਨਾਹੀ ਸੁਮਾਰੁ के बाद','ਨਾਹੀ ਸੁਮਾਰੁ ਪਿੱਛੋਂ'],['By then the subject has already changed.','तब तक बात बदल चुकी है।','ਉਦੋਂ ਤੱਕ ਗੱਲ ਬਦਲ ਚੁੱਕੀ ਹੈ।']]],
      recall:[['Your notes say “Reflection has a limit.” What could you add?','आपने लिखा “विचार की एक सीमा है।” आगे क्या जोड़ेंगे?','ਤੁਸੀਂ ਲਿਖਿਆ “ਵਿਚਾਰ ਦੀ ਇਕ ਹੱਦ ਹੈ।” ਅੱਗੇ ਕੀ ਜੋੜੋਗੇ?'],'extent',
        ['stop',['So the passage asks us to stop reflecting.','इसलिए विचार छोड़ देने को कहा है।','ਇਸ ਲਈ ਵਿਚਾਰ ਛੱਡਣ ਲਈ ਕਿਹਾ ਹੈ।'],['The next lines themselves ask us to think.','आगे तो कई सवाल हैं जिन पर सोचना है।','ਅੱਗੇ ਤਾਂ ਕਈ ਸਵਾਲ ਹਨ ਜਿਨ੍ਹਾਂ ਬਾਰੇ ਸੋਚਣਾ ਹੈ।']],
        ['extent',['A complete tally still eludes us.','पूरा हिसाब फिर भी नहीं लगा पाते।','ਪੂਰਾ ਲੇਖਾ ਫਿਰ ਵੀ ਨਹੀਂ ਲਾ ਸਕਦੇ।'],['ਨਾਹੀ ਸੁਮਾਰੁ sets that limit.','ਨਾਹੀ ਸੁਮਾਰੁ यही सीमा बताता है।','ਨਾਹੀ ਸੁਮਾਰੁ ਇਹੋ ਹੱਦ ਦੱਸਦਾ ਹੈ।']]],
      reflection:['What would a listener miss if you clipped the first four lines?','पहली चार पंक्तियाँ काटने से सुनने वाला क्या खो देगा?','ਪਹਿਲੀਆਂ ਚਾਰ ਤੁਕਾਂ ਕੱਟਣ ਨਾਲ ਸੁਣਨ ਵਾਲੇ ਕੋਲੋਂ ਕੀ ਖੁੰਝੇਗਾ?']
    }),
    ...study({
      stage:'adult',
      title:['A seat at the front','आगे की कुर्सी','ਮੂਹਰਲੀ ਕੁਰਸੀ'],
      goal:['Distinguish an honour from the attention described here.','सम्मान और यहाँ बताए गए ध्यान में फ़र्क़ देखें।','ਮਾਣ ਤੇ ਇੱਥੇ ਦੱਸੇ ਧਿਆਨ ਵਿਚ ਫ਼ਰਕ ਵੇਖੋ।'],
      misconception:['A public honour reveals someone’s inner focus.','सार्वजनिक सम्मान से मन की लगन पता चलती है।','ਜਨਤਕ ਸਨਮਾਨ ਤੋਂ ਮਨ ਦੀ ਲਗਨ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।'],
      scene:['Mum has spent years organising lifts for elders. Tonight she gets a front seat. She is pleased, then asks you to check who is taking everyone home. You are writing her introduction.','माँ बरसों से बुज़ुर्गों के आने-जाने का इंतज़ाम करती हैं। आज आगे की कुर्सी पाकर ख़ुश हैं। फिर पूछती हैं, “सबको घर कौन छोड़ेगा?” आपको उनका परिचय देना है।','ਬੇਬੇ ਸਾਲਾਂ ਤੋਂ ਬਜ਼ੁਰਗਾਂ ਨੂੰ ਲਿਆਉਣ ਤੇ ਛੱਡਣ ਦਾ ਪ੍ਰਬੰਧ ਕਰਦੇ ਹਨ। ਅੱਜ ਮੂਹਰਲੀ ਕੁਰਸੀ ਮਿਲੀ ਤਾਂ ਖ਼ੁਸ਼ ਹੋਏ। ਫਿਰ ਪੁੱਛਣ ਲੱਗੇ, “ਸਭ ਨੂੰ ਘਰ ਕੌਣ ਛੱਡੂ?” ਤੁਸੀਂ ਉਨ੍ਹਾਂ ਦੀ ਜਾਣ ਪਛਾਣ ਕਰਾਉਣੀ ਹੈ।'],
      explanation:['The ਪੰਚ receive honour at the divine court. Guru Nanak Dev Ji also speaks of how they shine and where their attention rests. We can honour someone warmly without claiming to see that inward attention.','ਪੰਚ को करतार के दरबार में मान मिलता है। गुरु नानक देव जी उनकी शोभा और गुरु में लगे ध्यान की भी बात करते हैं। हम किसी के मन का हाल जाने बिना भी दिल से उसका सम्मान कर सकते हैं।','ਪੰਚ ਨੂੰ ਕਰਤਾਰ ਦੇ ਦਰਬਾਰ ਵਿਚ ਮਾਣ ਮਿਲਦਾ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਉਨ੍ਹਾਂ ਦੀ ਸੋਭਾ ਤੇ ਗੁਰੂ ਵਿਚ ਜੁੜੇ ਧਿਆਨ ਦੀ ਵੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਕਿਸੇ ਦੇ ਮਨ ਦੀ ਥਾਹ ਲਏ ਬਿਨਾਂ ਵੀ ਦਿਲੋਂ ਉਹਦਾ ਮਾਣ ਕਰ ਸਕਦੇ ਹਾਂ।'],
      words:[['Which words locate the honour in the divine court?','करतार के दरबार में मान की बात कहाँ है?','ਕਰਤਾਰ ਦੇ ਦਰਬਾਰ ਵਿਚ ਮਾਣ ਦਾ ਜ਼ਿਕਰ ਕਿੱਥੇ ਹੈ?'],'court',
        ['court','ਦਰਗਹਿ ਮਾਨੁ',['ਦਰਗਹਿ locates it.','ਦਰਗਹਿ जगह बताता है।','ਦਰਗਹਿ ਥਾਂ ਦੱਸਦਾ ਹੈ।']],
        ['shine','ਸੋਹਹਿ',['This describes how they shine there.','यह उनकी शोभा का वर्णन है।','ਇਹ ਉਨ੍ਹਾਂ ਦੀ ਸੋਭਾ ਦਾ ਵਰਣਨ ਹੈ।']]],
      application:[['Which introduction stays with what you know?','किस परिचय में उतना ही कहेंगे जितना जानते हैं?','ਕਿਹੜੀ ਜਾਣ ਪਛਾਣ ਵਿਚ ਓਨਾ ਹੀ ਕਹੋਗੇ ਜਿੰਨਾ ਜਾਣਦੇ ਹੋ?'],'rides',
        ['seat',['This seat shows how completely she keeps the Guru in mind.','यह आसन बताता है कि उनका ध्यान पूरी तरह गुरु में है।','ਇਹ ਕੁਰਸੀ ਦੱਸਦੀ ਹੈ ਕਿ ਉਨ੍ਹਾਂ ਦਾ ਧਿਆਨ ਪੂਰੀ ਤਰ੍ਹਾਂ ਗੁਰੂ ਵਿਚ ਹੈ।'],['A moving tribute can still claim too much about her mind.','प्यार में हम कभी-कभी मन की बात भी तय कर देते हैं।','ਪਿਆਰ ਵਿਚ ਅਸੀਂ ਕਦੇ ਕਦੇ ਮਨ ਦੀ ਗੱਲ ਵੀ ਮਿੱਥ ਦਿੰਦੇ ਹਾਂ।']],
        ['rides',['Even tonight she asked who was taking everyone home.','आज भी उन्होंने सबके घर लौटने की सुध ली।','ਅੱਜ ਵੀ ਉਨ੍ਹਾਂ ਸਭ ਦੇ ਘਰ ਮੁੜਨ ਦੀ ਸਾਰ ਲਈ।'],['One small detail lets people see her care.','एक छोटी सी बात से उनकी परवाह झलकती है।','ਇਕ ਨਿੱਕੀ ਜਿਹੀ ਗੱਲ ਤੋਂ ਉਨ੍ਹਾਂ ਦਾ ਖ਼ਿਆਲ ਦਿਸਦਾ ਹੈ।']]],
      recall:[['The award list leaves out a volunteer. What can it tell us?','सम्मान सूची में एक सेवक का नाम छूट गया। क्या पता चलता है?','ਸਨਮਾਨ ਸੂਚੀ ਵਿਚ ਇਕ ਸੇਵਾਦਾਰ ਦਾ ਨਾਂ ਰਹਿ ਗਿਆ। ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?'],'list',
        ['list',['Whom the organisers named','आयोजकों ने किसका नाम लिखा','ਪ੍ਰਬੰਧਕਾਂ ਨੇ ਕਿਸ ਦਾ ਨਾਂ ਲਿਖਿਆ'],['A human list has a human scope.','सूची आयोजकों ने बनाई है।','ਸੂਚੀ ਪ੍ਰਬੰਧਕਾਂ ਨੇ ਬਣਾਈ ਹੈ।']],
        ['divine',['Who receives honour in ਦਰਗਹਿ','ਦਰਗਹਿ में किसे मान मिला','ਦਰਗਹਿ ਵਿਚ ਕਿਸ ਨੂੰ ਮਾਣ ਮਿਲਿਆ'],['Look again at whose court this is.','फिर देखें, यह दरबार किसका है।','ਮੁੜ ਵੇਖੋ, ਇਹ ਦਰਬਾਰ ਕਿਸ ਦਾ ਹੈ।']]],
      reflection:['Which detail would you include in a thank-you?','धन्यवाद देते समय आप कौन सी छोटी बात याद करेंगे?','ਧੰਨਵਾਦ ਕਰਦਿਆਂ ਤੁਸੀਂ ਕਿਹੜੀ ਨਿੱਕੀ ਗੱਲ ਚੇਤੇ ਕਰੋਗੇ?']
    })
  ]
};
