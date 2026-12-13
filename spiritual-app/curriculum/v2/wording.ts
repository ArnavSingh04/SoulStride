import {locales,type Exercise,type Variant} from '../../shared/v1';
import type {T} from './author';

// Keep the same concept and targeted feedback across all three languages.
// These are hand-reviewed choices for the earlier scenes and later recall.
// The v1 archive is also the reference for completed learning identities.
export const wording:Record<string,T>={
  'japji.19.words.teen.application.detail':['A pale band, for a start.','एक हल्की धारी, और भी बहुत कुछ।','ਇਕ ਫਿੱਕੀ ਧਾਰੀ, ਹੋਰ ਵੀ ਬੜਾ ਕੁਝ।'],
  'japji.19.words.teen.application.enough':['“Countless” tells you exactly what I saw.','“अनगिनत” में जो देखा वह सब आ गया।','“ਅਣਗਿਣਤ” ਵਿਚ ਜੋ ਵੇਖਿਆ ਉਹ ਸਾਰਾ ਆ ਗਿਆ।'],
  'japji.18.child.application.seen':['My cap’s missing.','मेरी टोपी नहीं मिल रही।','ਮੇਰੀ ਟੋਪੀ ਨਹੀਂ ਲੱਭਦੀ।'],
  'japji.18.child.application.guess':['Aman took it off the hook.','अमन ने मेरी टोपी खूँटी से ले ली।','ਅਮਨ ਨੇ ਮੇਰੀ ਟੋਪੀ ਕਿੱਲੀ ਤੋਂ ਲਾਹ ਲਈ।'],
  'japji.11.teen.application.try':['Try the tricky step together.','मुश्किल क़दम साथ करके देखें।','ਔਖਾ ਕਦਮ ਰਲ ਕੇ ਕਰੀਏ।'],
  'japji.5.sing.adult.application.hear':['“I hear you. Stay with one line a while?”','“सुन रहा हूँ। एक पंक्ति पर थोड़ा रुकें?”','“ਸੁਣ ਰਿਹਾ ਹਾਂ। ਇਕ ਪੰਕਤੀ ਉੱਤੇ ਜ਼ਰਾ ਠਹਿਰੀਏ?”'],
  'japji.36.young.application.practice':['“I spot tiredness sooner. That’s part of it.”','“थकान जल्दी पहचानती हूँ। यह एक बात है।”','“ਥਕਾਵਟ ਛੇਤੀ ਪਛਾਣਦੀ ਹਾਂ। ਇਹ ਇਕ ਗੱਲ ਹੈ।”'],
  'japji.36.young.application.empty':['“Maybe I learnt nothing if I can’t put it into words.”','“अगर बात शब्दों में नहीं कह सकती तो शायद कुछ सीखा ही नहीं।”','“ਜੇ ਗੱਲ ਬੋਲਾਂ ਵਿਚ ਨਹੀਂ ਦੱਸ ਸਕਦੀ ਤਾਂ ਸ਼ਾਇਦ ਕੁਝ ਸਿੱਖਿਆ ਹੀ ਨਹੀਂ।”'],
  'japji.10.teen.application.say':['Read a line and retell it.','एक पंक्ति अपने शब्दों में कहूँ।','ਇਕ ਪੰਕਤੀ ਆਪਣੇ ਲਫ਼ਜ਼ਾਂ ਵਿਚ ਦੱਸਾਂ।'],
  'japji.25.young.application.meal':['“I don’t know why. Can we make dinner?”','“वजह नहीं जानती। साथ खाना बनाएँ?”','“ਕਾਰਨ ਨਹੀਂ ਪਤਾ। ਰਲ ਕੇ ਰੋਟੀ ਬਣਾਈਏ?”'],
  'japji.6.adult.application.insight':['One Giver, even when we disagree.','मतभेद के बीच भी दाता एक।','ਮਤਭੇਦ ਵਿਚ ਵੀ ਦਾਤਾ ਇਕ।'],
  'japji.13.adult.application.read':['“That’s hard. Read both images together?”','“यह कठिन है। दोनों चित्र साथ पढ़ें?”','“ਇਹ ਔਖਾ ਹੈ। ਦੋਵੇਂ ਚਿੱਤਰ ਰਲ ਕੇ ਪੜ੍ਹੀਏ?”'],
  'japji.13.adult.application.count':['“Let’s count how many mornings you missed this month.”','“गिनें कि इस महीने कितनी सुबह पाठ छूटा।”','“ਗਿਣੀਏ ਕਿ ਇਸ ਮਹੀਨੇ ਕਿੰਨੀਆਂ ਸਵੇਰਾਂ ਪਾਠ ਰਹਿ ਗਿਆ।”'],
  'japji.34.teen.application.return':['“She came back with a cloth.”','“वह कपड़ा लेकर लौटी थी।”','“ਉਹ ਕੱਪੜਾ ਲੈ ਕੇ ਮੁੜੀ ਸੀ।”'],
  'japji.salok.teen.application.truth':['Say I saw the ball cross the line.','बताऊँ कि गेंद लकीर के पार गई।','ਦੱਸਾਂ ਕਿ ਗੇਂਦ ਲਕੀਰੋਂ ਪਾਰ ਗਈ।'],
  'japji.13.child.application.shoe':['Is that their shoe?','क्या यह उसका जूता है?','ਕੀ ਇਹ ਉਹਦਾ ਜੁੱਤਾ ਹੈ?'],
  'japji.5.sing.teen.application.both':['I heard the words. I can practise that note.','बोल सुने। अब उस सुर को साधूँ।','ਬੋਲ ਸੁਣੇ। ਹੁਣ ਉਹ ਸੁਰ ਸਾਧਾਂ।'],
  'sodar.2.young.application.thanks':['“Thanks, Nanaji. By grace, all that practice bore fruit.”','“धन्यवाद नानाजी। कृपा से वह अभ्यास फल लाया।”','“ਧੰਨਵਾਦ ਨਾਨਾ ਜੀ। ਮਿਹਰ ਨਾਲ ਉਹ ਅਭਿਆਸ ਫਲਿਆ।”'],
  'japji.10.adult.application.return':['Return to the next word.','अगले शब्द पर लौटूँ।','ਅਗਲੇ ਲਫ਼ਜ਼ ਵੱਲ ਮੁੜਾਂ।'],
  'japji.18.adult.application.record':['Decision announced without a vote.','बिना मतदान के फ़ैसला सुनाया।','ਬਿਨਾਂ ਵੋਟਾਂ ਦੇ ਫ਼ੈਸਲਾ ਸੁਣਾਇਆ।'],
  'japji.29.teen.application.arrow':['“Start at the puddle. Trace it with me?”','“गड्ढे से चलें। साथ देखें तीर कहाँ गया?”','“ਟੋਏ ਤੋਂ ਤੁਰੀਏ। ਰਲ ਕੇ ਵੇਖੀਏ ਤੀਰ ਕਿੱਥੇ ਗਿਆ?”'],
  'sodar.2.opening.child.application.point':['Point to the pause. “Bigger than we can show!”','टेक दिखाकर कहें, “हाथों से दिखा भी न पाएँ!”','ਟੇਕ ਵਿਖਾ ਕੇ ਆਖੀਏ, “ਹੱਥਾਂ ਨਾਲ ਵਿਖਾ ਵੀ ਨਾ ਸਕੀਏ!”'],
  'japji.34.earth.teen.application.check':['“Is this too much change?”','“पैसे ज़्यादा लौट आए क्या?”','“ਪੈਸੇ ਵੱਧ ਮੁੜੇ ਨੇ ਕੀ?”'],
  'sodar.1.song.adult.application.shine':['“Could its sparkle be a kind of praise?”','“उसकी चमक भी एक सिफ़त हो सकती है?”','“ਉਹਦੀ ਚਮਕ ਵੀ ਇਕ ਸਿਫ਼ਤ ਹੋ ਸਕਦੀ ਹੈ?”'],
  'japji.34.earth.child.recall.days':['Days','दिन','ਦਿਨ'],
  'japji.34.earth.child.recall.fire':['A fire','अग्नि','ਅਗਨੀ'],
  'japji.11.teen.recall.deep':['Depth','गहराई','ਡੂੰਘਾਈ'],
  'japji.11.teen.recall.path':['A winding path','घूमता हुआ रास्ता','ਮੋੜਾਂ ਵਾਲਾ ਰਾਹ'],
  'japji.34.child.recall.did':['“We read softly.”','“हम धीमे पढ़े।”','“ਅਸੀਂ ਹੌਲੀ ਪੜ੍ਹਿਆ।”'],
  'japji.34.child.recall.sign':['“Quiet corner” on a sign','बोर्ड पर “शांत कोना”','ਬੋਰਡ ਤੇ “ਸ਼ਾਂਤ ਕੋਨਾ”'],
  'japji.3.voices.young.recall.gift':['To the voice naming gifts.','दात की बात करने वाले की तरफ़।','ਦਾਤ ਦੀ ਗੱਲ ਕਰਨ ਵਾਲੇ ਵੱਲ।'],
  'japji.3.voices.young.recall.repeat':['To the hard word vikham in that same line.','उसी पंक्ति के मुश्किल शब्द विखमु की तरफ़।','ਉਸੇ ਪੰਕਤੀ ਦੇ ਔਖੇ ਲਫ਼ਜ਼ ਵਿਖਮੁ ਵੱਲ।'],
  'japji.2.young.recall.ego':['The closing words about ego.','अहं की आख़िरी बात।','ਹਉਮੈ ਦੀ ਅਖ਼ੀਰਲੀ ਗੱਲ।'],
  'japji.2.young.recall.forms':['The opening account of how forms arise.','रूप बनने की आरंभ वाली बात।','ਰੂਪ ਬਣਨ ਦੀ ਸ਼ੁਰੂ ਵਾਲੀ ਗੱਲ।'],
  'japji.30.adult.recall.wonder':['The unseen One sees.','अनदेखा सब देखता है।','ਅਣਦਿਸਦਾ ਸਾਰਾ ਵੇਖਦਾ ਹੈ।'],
  'japji.30.adult.recall.parting':['Meeting and going separate ways.','मिलना और फिर अलग होना।','ਮਿਲਣਾ ਤੇ ਫਿਰ ਵੱਖ ਹੋਣਾ।'],
  'japji.3.voices.adult.recall.common':['One opening, gaavai ko.','एक आरंभ, गावै को।','ਇਕ ਸ਼ੁਰੂਆਤ, ਗਾਵੈ ਕੋ।'],
  'japji.salok.teen.recall.play':['A world at play.','खेलता जग।','ਖੇਡਦਾ ਜਗ।'],
  'japji.salok.teen.recall.light':['Faces shining with light.','प्रकाश से खिले चेहरे।','ਚਾਨਣ ਨਾਲ ਖਿੜੇ ਚਿਹਰੇ।'],
  'sodar.5.adult.recall.palm':['Treasures in a palm, then praise','हथेली में ख़ज़ाने, फिर सिफ़त','ਤਲੀ ਵਿਚ ਖ਼ਜ਼ਾਨੇ, ਫਿਰ ਸਿਫ਼ਤ'],
  'japji.8.child.recall.pause':['Find them, then follow a line.','मिलें तो एक पंक्ति सुनूँ।','ਲੱਭਣ ਤਾਂ ਇਕ ਪੰਕਤੀ ਸੁਣਾਂ।'],
  'japji.8.child.recall.loud':['Turn the sound up one more notch.','आवाज़ थोड़ी और बढ़ा दूँ।','ਆਵਾਜ਼ ਇਕ ਦਰਜਾ ਹੋਰ ਉੱਚੀ ਕਰਾਂ।'],
  'japji.35.young.recall.continue':['Now describe Giaan Khand.','अब ज्ञान खंड का वर्णन।','ਹੁਣ ਗਿਆਨ ਖੰਡ ਦਾ ਵਰਨਣ।'],
  'japji.35.young.recall.reset':['A look back at Dharam Khand.','धरम खंड पर फिर एक नज़र।','ਧਰਮ ਖੰਡ ਉੱਤੇ ਮੁੜ ਇਕ ਨਜ਼ਰ।'],
  'japji.13.adult.recall.limit':['Only they know how it feels.','मन की बात वही जानें।','ਮਨ ਦੀ ਗੱਲ ਉਹੀ ਜਾਣਨ।'],
  'japji.13.adult.recall.deadline':['How soon their grief should pass.','कितनी जल्दी दुख चला जाना चाहिए।','ਕਿੰਨੀ ਛੇਤੀ ਦੁੱਖ ਲੰਘ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ।'],
  'japji.16.support.teen.recall.bus':['Who can get there by bus?','बस से कौन पहुँच पाएगा?','ਬੱਸ ਰਾਹੀਂ ਕੌਣ ਪਹੁੰਚ ਸਕੇਗਾ?'],
  'japji.16.support.teen.recall.clock':['Is every slot exactly the same length?','सबके समय की लंबाई एक जैसी है?','ਸਭ ਨੂੰ ਇਕੋ ਜਿੰਨਾ ਸਮਾਂ ਮਿਲਿਆ ਹੈ?'],
  'japji.6.child.recall.giver':['One Giver for all.','सबका एक दाता।','ਸਭ ਦਾ ਇਕ ਦਾਤਾ।'],
  'japji.24.young.recall.higher':['Ever higher','और ऊँचा','ਹੋਰ ਉੱਚਾ'],
  'japji.24.young.recall.shore':['Two shores facing each other','आमने सामने के किनारे','ਆਹਮੋ ਸਾਹਮਣੇ ਦੇ ਕੰਢੇ'],
  'japji.20.teen.recall.habit':['Weekly listening time','हर हफ़्ते सुनने का समय','ਹਰ ਹਫ਼ਤੇ ਸੁਣਨ ਦਾ ਸਮਾਂ'],
  'japji.20.teen.recall.title':['The title printed on the certificate','प्रमाणपत्र पर छपा हुआ ख़िताब','ਸਰਟੀਫਿਕੇਟ ਉੱਤੇ ਛਪਿਆ ਹੋਇਆ ਖ਼ਿਤਾਬ'],
  'sodar.5.young.recall.mind':['A worried mind, a fearful mind','चिंता में मन, डर में मन','ਚਿੰਤਾ ਵਿਚ ਮਨ, ਡਰ ਵਿਚ ਮਨ'],
  'sodar.1.song.child.recall.world':['Yes, worlds sing too.','हाँ, जग भी गाते हैं।','ਹਾਂ, ਜਗ ਵੀ ਗਾਉਂਦੇ ਨੇ।'],
  'sodar.1.song.child.recall.mouth':['Draw a mouth on it first.','पहले उसका मुँह बनाओ।','ਪਹਿਲਾਂ ਉਹਦਾ ਮੂੰਹ ਬਣਾਓ।'],
  'japji.time.young.recall.heading':['Keep Jap separate. Start at Aad.','जप अलग रखें। आद से शुरू करें।','ਜਪ ਵੱਖ ਰੱਖੋ। ਆਦਿ ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ।'],
  'japji.14.adult.recall.care':['The promise to feed people.','खाना बाँटने का वादा।','ਰੋਟੀ ਵਰਤਾਉਣ ਦਾ ਵਾਅਦਾ।'],
  'japji.19.words.adult.recall.limit':['No prediction is offered.','ऐसी भविष्यवाणी नहीं है।','ਅਜਿਹੀ ਭਵਿੱਖਬਾਣੀ ਨਹੀਂ ਹੈ।'],
  'sodar.1.adult.recall.one':['No. You can ask for reasons.','नहीं। वजह पूछ सकते हैं।','ਨਹੀਂ। ਕਾਰਨ ਪੁੱਛ ਸਕਦੇ ਹੋ।'],
  'japji.19.words.teen.recall.use':['Speech and song.','बोल और गीत।','ਬੋਲ ਤੇ ਗੀਤ।'],
  'japji.8.adult.recall.joy':['I can honour joy without judging a listener.','श्रोता को परखे बिना आनंद का मान रखूँ।','ਸੁਣਨ ਵਾਲੇ ਨੂੰ ਪਰਖੇ ਬਿਨਾਂ ਅਨੰਦ ਦਾ ਮਾਣ ਰੱਖਾਂ।'],
  'japji.29.young.reading.rule':['A select few','कुछ चुने हुए','ਕੁਝ ਚੁਣੇ ਹੋਏ'],
  'japji.29.young.reading.sound':['The image of a sound','एक नाद का चित्र','ਇਕ ਨਾਦ ਦੀ ਤਸਵੀਰ'],
  'japji.24.young.reading.keep':['Praise rises higher.','सिफ़त और ऊँची।','ਸਿਫ਼ਤ ਹੋਰ ਉੱਚੀ।'],
  'japji.7.young.reading.gift':['A gift of virtue to those lacking it.','जिसमें गुण नहीं, उसे गुण की दात।','ਜਿਸ ਵਿਚ ਗੁਣ ਨਹੀਂ, ਉਸ ਨੂੰ ਗੁਣਾਂ ਦੀ ਦਾਤ।'],
  'japji.12.young.reading.knower':['Writing gives way to knowing within.','लिखने से भीतर जानने की ओर।','ਲਿਖਣ ਤੋਂ ਅੰਦਰ ਜਾਣਨ ਵੱਲ।'],
  'japji.22.child.reading.pencil':['My blue pencil.','मेरी नीली पेंसिल।','ਮੇਰੀ ਨੀਲੀ ਪੈਨਸਿਲ।'],
  'japji.5.sing.young.reading.serve':['Mark the turn to serving, singing and listening.','सेवा, गाने और सुनने का मोड़ दिखाएँ।','ਸੇਵਾ, ਗਾਉਣ ਤੇ ਸੁਣਨ ਦਾ ਮੋੜ ਵਿਖਾਈਏ।'],
  'sodar.1.song.young.reading.direction':['Praise keeps returning to You.','सिफ़त में तेरी पुकार लौटती है।','ਸਿਫ਼ਤ ਵਿਚ ਤੇਰੀ ਪੁਕਾਰ ਮੁੜਦੀ ਹੈ।'],
  'japji.38.young.reading.inner':['Patience and understanding.','धीरज और समझ।','ਧੀਰਜ ਤੇ ਸਮਝ।'],
  'japji.23.young.reading.mind':['“What does the little one remember?”','“इतने छोटे को क्या याद है?”','“ਇੰਨੇ ਨਿੱਕੇ ਨੂੰ ਕੀ ਚੇਤੇ ਹੈ?”'],
  'japji.15.child.reading.include':['“A door to freedom for us too.”','“हमारे लिए भी मुक्ति का द्वार।”','“ਸਾਡੇ ਲਈ ਵੀ ਮੁਕਤੀ ਦਾ ਬੂਹਾ।”'],
};

export function editWording(id:string,v:Variant):Variant{
  const prefix=id+'.'+v.stage+'.';
  const i=locales.indexOf(v.locale);
  const edit=(q:Exercise):Exercise=>({...q,options:q.options.map(option=>{
    const copy=wording[prefix+q.id+'.'+option.id];
    return copy?{...option,text:copy[i]}:option;
  })});
  return {...v,exercises:v.exercises.map(edit),recall:edit(v.recall)};
}
