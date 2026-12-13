import type { Objective } from '../shared/v1';

import { ask, option } from './choices';

export const time:Objective = {
  id:'japji.time', order:0.5, passageId:'japji.opening', lineIds:['jp.002','jp.003','jp.004'],
  author:'Guru Nanak Dev Ji', ang:1, prerequisites:['japji.mool'],
  quote:'॥ ਜਪੁ ॥\nਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ ॥\nਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ ॥੧॥',
  variants:[
    {
      locale:'en', stage:'child',
      title:'A word that keeps coming back',
      goal:'Find the word that stays with us from the beginning to the future.',
      misconception:'The line promises that the things I love will stay the same.',
      scene:'Lay out three drawings in your mind. A tiny seed. A small plant today. A tall tree one day. Now listen for a word that comes back as time goes by.',
      explanation:'॥ ਜਪੁ ॥ is the title. In the next two lines Guru Nanak Dev Ji speaks of the One. True from the very beginning, through the ages, true now and in the future too. Touch each ਸਚੁ with your finger as you read.',
      exercises:[
        ask('words','Which word did you find four times?','truth',
          option('also','ਭੀ','Try counting again. ਭੀ comes twice on the last line.'),
          option('truth','ਸਚੁ','Twice on each line. The word for truth comes back again and again.')),
        ask('reading','A friend points at the tree drawing. “What stays true?”','one',
          option('tree','The tree will keep all its leaves.','Leaves can fall and grow back. Think of the One at the start of Japji Sahib.'),
          option('one','The One is true as the tree changes.','The tree helps us picture time passing. ਸਚੁ tells us about the One.'))
      ],
      recall:ask('recall','It’s your birthday. Which words speak about right now?','now',
        option('now','ਹੈ ਭੀ','ਹੈ points to now. Even on a brand new day, ਸਚੁ is still there.'),
        option('later','ਹੋਸੀ ਭੀ','ਹੋਸੀ looks ahead. Find ਹੈ for now.')),
      reflection:'What would you draw for today?'
    },
    {
      locale:'hi', stage:'child',
      title:'बार-बार आने वाला शब्द',
      goal:'वह शब्द ढूँढ़ो जो शुरू से आगे तक साथ चलता है।',
      misconception:'इस पंक्ति में वादा है कि मेरी पसंद की चीज़ें कभी नहीं बदलेंगी।',
      scene:'मन में तीन तस्वीरें बनाओ। एक छोटा सा बीज। आज का नन्हा पौधा। आने वाले दिनों में एक ऊँचा पेड़। अब पढ़ते हुए सुनो कि कौन सा शब्द बार-बार आता है।',
      explanation:'॥ ਜਪੁ ॥ शीर्षक है। अगली दो पंक्तियों में गुरु नानक देव जी एक करतार की बात करते हैं। शुरू से सच, युगों से सच, अब भी सच और आगे भी सच। पढ़ते समय हर ਸਚੁ पर उँगली रखो।',
      exercises:[
        ask('words','कौन सा शब्द चार बार मिला?','truth',
          option('truth','ਸਚੁ','दो बार इस पंक्ति में, दो बार अगली में। सच का शब्द बार-बार आया।'),
          option('also','ਭੀ','एक बार फिर गिनो। आख़िरी पंक्ति में ਭੀ दो बार आया।')),
        ask('reading','दोस्त पेड़ की तस्वीर दिखाकर पूछता है, “क्या सदा सच है?”','one',
          option('one','पेड़ बदलता रहे, एक करतार सदा सच है।','पेड़ से समय बीतने का पता चलता है। ਸਚੁ एक करतार के लिए आया है।'),
          option('tree','पेड़ की सारी पत्तियाँ हमेशा रहेंगी।','पत्तियाँ झड़कर फिर उग सकती हैं। जपुजी साहिब के शुरू में किसकी बात है?'))
      ],
      recall:ask('recall','आज तुम्हारा जन्मदिन है। कौन से शब्द अभी की बात करते हैं?','now',
        option('later','ਹੋਸੀ ਭੀ','ਹੋਸੀ आगे की बात करता है। अभी के लिए ਹੈ ढूँढ़ो।'),
        option('now','ਹੈ ਭੀ','ਹੈ यानी अभी। आज के दिन भी ਸਚੁ साथ है।')),
      reflection:'आज की तस्वीर में तुम क्या बनाओगे?'
    },
    {
      locale:'pa', stage:'child',
      title:'ਮੁੜ-ਮੁੜ ਆਉਣ ਵਾਲਾ ਸ਼ਬਦ',
      goal:'ਉਹ ਸ਼ਬਦ ਲੱਭੋ ਜੋ ਮੁੱਢ ਤੋਂ ਲੈ ਕੇ ਅੱਗੇ ਤੱਕ ਨਾਲ ਰਹਿੰਦਾ ਹੈ।',
      misconception:'ਇਸ ਪੰਕਤੀ ਵਿੱਚ ਵਾਅਦਾ ਹੈ ਕਿ ਮੇਰੀਆਂ ਮਨਪਸੰਦ ਚੀਜ਼ਾਂ ਕਦੇ ਨਹੀਂ ਬਦਲਣਗੀਆਂ।',
      scene:'ਮਨ ਵਿੱਚ ਤਿੰਨ ਤਸਵੀਰਾਂ ਬਣਾਓ। ਨਿੱਕਾ ਜਿਹਾ ਬੀਜ। ਅੱਜ ਦਾ ਨੰਨ੍ਹਾ ਬੂਟਾ। ਆਉਣ ਵਾਲੇ ਦਿਨਾਂ ਵਿੱਚ ਉੱਚਾ ਰੁੱਖ। ਹੁਣ ਪੜ੍ਹਦਿਆਂ ਸੁਣੋ ਕਿ ਕਿਹੜਾ ਸ਼ਬਦ ਮੁੜ-ਮੁੜ ਆਉਂਦਾ ਹੈ।',
      explanation:'॥ ਜਪੁ ॥ ਸਿਰਲੇਖ ਹੈ। ਅਗਲੀਆਂ ਦੋ ਪੰਕਤੀਆਂ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇੱਕ ਕਰਤਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਮੁੱਢ ਤੋਂ ਸੱਚ, ਜੁਗਾਂ ਤੋਂ ਸੱਚ, ਹੁਣ ਵੀ ਸੱਚ ਤੇ ਅੱਗੇ ਵੀ ਸੱਚ। ਪੜ੍ਹਦਿਆਂ ਹਰ ਸਚੁ ਉੱਤੇ ਉਂਗਲ ਰੱਖੋ।',
      exercises:[
        ask('words','ਕਿਹੜਾ ਸ਼ਬਦ ਚਾਰ ਵਾਰ ਲੱਭਾ?','truth',
          option('also','ਭੀ','ਇੱਕ ਵਾਰ ਫੇਰ ਗਿਣੋ। ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਵਿੱਚ ਭੀ ਦੋ ਵਾਰ ਆਇਆ।'),
          option('truth','ਸਚੁ','ਦੋ ਵਾਰ ਇਸ ਪੰਕਤੀ ਵਿੱਚ ਤੇ ਦੋ ਵਾਰ ਅਗਲੀ ਵਿੱਚ। ਸਚੁ ਮੁੜ-ਮੁੜ ਆਇਆ।')),
        ask('reading','ਦੋਸਤ ਰੁੱਖ ਦੀ ਤਸਵੀਰ ਵਿਖਾ ਕੇ ਪੁੱਛਦਾ ਹੈ, “ਸਦਾ ਸੱਚ ਕੌਣ ਹੈ?”','one',
          option('one','ਰੁੱਖ ਬਦਲਦਾ ਰਹੇ, ਇੱਕ ਕਰਤਾਰ ਸਦਾ ਸੱਚ ਹੈ।','ਰੁੱਖ ਨੂੰ ਵੇਖ ਕੇ ਸਮਾਂ ਲੰਘਣ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਸਚੁ ਇੱਕ ਕਰਤਾਰ ਲਈ ਆਇਆ ਹੈ।'),
          option('tree','ਰੁੱਖ ਦੇ ਸਾਰੇ ਪੱਤੇ ਸਦਾ ਰਹਿਣਗੇ।','ਪੱਤੇ ਝੜ ਕੇ ਫੇਰ ਨਿਕਲ ਸਕਦੇ ਹਨ। ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਮੁੱਢ ਵਿੱਚ ਕਿਹਦੀ ਗੱਲ ਹੁੰਦੀ ਹੈ?'))
      ],
      recall:ask('recall','ਅੱਜ ਤੁਹਾਡਾ ਜਨਮ ਦਿਨ ਹੈ। ਕਿਹੜੇ ਸ਼ਬਦ ਹੁਣ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ?','now',
        option('now','ਹੈ ਭੀ','ਹੈ ਅੱਜ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ। ਅੱਜ ਵੀ ਸਚੁ ਨਾਲ ਹੈ।'),
        option('later','ਹੋਸੀ ਭੀ','ਹੋਸੀ ਅੱਗੇ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ। ਹੁਣ ਲਈ ਹੈ ਲੱਭੋ।')),
      reflection:'ਅੱਜ ਦੀ ਤਸਵੀਰ ਵਿੱਚ ਤੁਸੀਂ ਕੀ ਬਣਾਓਗੇ?'
    },
    {
      locale:'en', stage:'teen',
      title:'A message to your future self',
      goal:'Read how the opening salok moves from the beginning through the present to the future.',
      misconception:'What holds true in the salok is a prediction about my life.',
      scene:'Your class is sealing letters in a time capsule. Under “In five years I’ll be…” you’ve crossed out three answers. In the opening of Japji Sahib a different kind of statement reaches into the future.',
      explanation:'After the Mool Mantar comes the title ॥ ਜਪੁ ॥. In the short verse that follows, Guru Nanak Dev Ji returns to ਸਚੁ four times. The One is true from the beginning and through the ages. ਹੈ ਭੀ carries this into the present and ਹੋਸੀ ਭੀ into the future.',
      exercises:[
        ask('words','Which words would you put at the far end of a timeline?','future',
          option('future','ਹੋਸੀ ਭੀ','ਹੋਸੀ looks ahead. Notice how ਸਚੁ follows it.'),
          option('now','ਹੈ ਭੀ','ਹੈ brings you to the present. Read on past ਨਾਨਕ.'),
          option('ages','ਜੁਗਾਦਿ ਸਚੁ','This stretches far back through the ages. Find the words that look ahead.')),
        ask('reading','Which caption belongs under the verse in the capsule?','constant',
          option('plans','“What I believe about my future today will still hold in five years.”','It’s good to know what you value. The verse has a different subject from your letter.'),
          option('constant','“My answers may change. The verse speaks of the One as true across time.”','You’ve kept the future of your plans distinct from what the verse says about the One.'))
      ],
      recall:ask('recall','An old school photo turns up. A friend says this verse is all about long ago. What could you point out?','today',
        option('title','The title ਜਪੁ comes before the verse.','That locates the verse. Which words place it in your own day too?'),
        option('today','ਹੈ ਭੀ ਸਚੁ brings it into the present.','ਹੈ moves beyond memories to right now.')),
      reflection:'Which question would you rather leave open in a letter to your future self?'
    },
    {
      locale:'hi', stage:'teen',
      title:'पाँच साल बाद अपने नाम एक चिट्ठी',
      goal:'देखो कि आरंभ का सलोक बीते युगों से आज और आगे तक कैसे जाता है।',
      misconception:'सलोक में मेरे भविष्य की बात तय कर दी गई है।',
      scene:'क्लास में सब अपने नाम एक चिट्ठी लिख रहे हैं। लिफ़ाफ़े पाँच साल बाद खुलेंगे। “तब तक मैं…” के आगे तुम तीन जवाब काट चुके हो। जपुजी साहिब की शुरुआत में भी आने वाले समय की बात है। वहाँ बात किसकी हो रही है?',
      explanation:'मूल मंत्र के बाद शीर्षक ॥ ਜਪੁ ॥ आता है। फिर एक छोटे से सलोक में गुरु नानक देव जी चार बार ਸਚੁ कहते हैं। एक करतार शुरू से और युगों से सच है। ਹੈ ਭੀ बात को आज तक लाता है और ਹੋਸੀ ਭੀ आगे तक ले जाता है।',
      exercises:[
        ask('words','समय की लकीर खींचो। आने वाले समय के लिए कौन से शब्द रखोगे?','future',
          option('ages','ਜੁਗਾਦਿ ਸਚੁ','यहाँ बात बीते युगों की है। अब आगे का इशारा ढूँढ़ो।'),
          option('future','ਹੋਸੀ ਭੀ','ਹੋਸੀ आने वाले समय की ओर ले जाता है। उसके बाद भी ਸਚੁ है।'),
          option('now','ਹੈ ਭੀ','ਹੈ अभी की बात करता है। ਨਾਨਕ के आगे पढ़ो।')),
        ask('reading','चिट्ठी में सलोक के नीचे कौन सी बात लिखना ठीक बैठेगा?','constant',
          option('constant','“मेरे जवाब बदल सकते हैं। सलोक में एक करतार हर समय सच है।”','तुमने अपनी योजनाओं और एक करतार के बारे में कही बात का फ़र्क़ पहचाना।'),
          option('plans','“आज मैं अपने भविष्य के बारे में जो सोचता हूँ, पाँच साल बाद भी वही सच होगा।”','अपनी चाहत जानना अच्छी बात है। पर सलोक में किसका ज़िक्र है?'))
      ],
      recall:ask('recall','स्कूल की पुरानी तस्वीर देखकर दोस्त बोला, “यह सलोक तो बस पुराने वक़्त की बात करता है।” उसे क्या दिखाओगे?','today',
        option('today','ਹੈ ਭੀ ਸਚੁ में आज की बात है।','ਹੈ यादों से आगे इसी पल तक ले आता है।'),
        option('title','सलोक से पहले ਜਪੁ शीर्षक है।','इससे सलोक की जगह पता चली। आज की बात कहाँ आती है?')),
      reflection:'अपने नाम चिट्ठी में किस सवाल का जवाब अभी खुला छोड़ना चाहोगे?'
    },
    {
      locale:'pa', stage:'teen',
      title:'ਪੰਜ ਸਾਲਾਂ ਮਗਰੋਂ ਆਪਣੇ ਨਾਂ ਚਿੱਠੀ',
      goal:'ਵੇਖੋ ਕਿ ਮੁੱਢਲਾ ਸਲੋਕ ਬੀਤੇ ਜੁਗਾਂ ਤੋਂ ਅੱਜ ਤੇ ਅੱਗੇ ਤੱਕ ਕਿਵੇਂ ਪਹੁੰਚਦਾ ਹੈ।',
      misconception:'ਸਲੋਕ ਵਿੱਚ ਮੇਰਾ ਭਵਿੱਖ ਦੱਸ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
      scene:'ਜਮਾਤ ਵਿੱਚ ਸਾਰੇ ਆਪਣੇ ਨਾਂ ਚਿੱਠੀਆਂ ਲਿਖ ਰਹੇ ਹਨ। ਲਿਫ਼ਾਫ਼ੇ ਪੰਜ ਸਾਲਾਂ ਮਗਰੋਂ ਖੁੱਲ੍ਹਣਗੇ। “ਉਦੋਂ ਤੱਕ ਮੈਂ…” ਅੱਗੇ ਤੂੰ ਤਿੰਨ ਜਵਾਬ ਕੱਟ ਚੁੱਕਾ ਹੈਂ। ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਮੁੱਢ ਵਿੱਚ ਵੀ ਅੱਗੇ ਦੀ ਗੱਲ ਹੈ। ਉੱਥੇ ਗੱਲ ਕਿਹਦੀ ਹੈ?',
      explanation:'ਮੂਲ ਮੰਤਰ ਮਗਰੋਂ ॥ ਜਪੁ ॥ ਸਿਰਲੇਖ ਆਉਂਦਾ ਹੈ। ਫੇਰ ਨਿੱਕੇ ਜਿਹੇ ਸਲੋਕ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਚਾਰ ਵਾਰ ਸਚੁ ਆਖਦੇ ਹਨ। ਇੱਕ ਕਰਤਾਰ ਮੁੱਢ ਤੋਂ ਤੇ ਜੁਗਾਂ ਤੋਂ ਸੱਚ ਹੈ। ਹੈ ਭੀ ਗੱਲ ਅੱਜ ਤੱਕ ਲਿਆਉਂਦਾ ਹੈ ਤੇ ਹੋਸੀ ਭੀ ਅੱਗੇ ਤੱਕ ਲੈ ਜਾਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਸਮੇਂ ਦੀ ਲਕੀਰ ਵਾਹ ਕੇ ਆਉਣ ਵਾਲੇ ਸਮੇਂ ਲਈ ਕਿਹੜੇ ਸ਼ਬਦ ਰੱਖੇਂਗਾ?','future',
          option('now','ਹੈ ਭੀ','ਹੈ ਹੁਣ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ। ਨਾਨਕ ਤੋਂ ਅੱਗੇ ਪੜ੍ਹ।'),
          option('ages','ਜੁਗਾਦਿ ਸਚੁ','ਇੱਥੇ ਬੀਤੇ ਜੁਗਾਂ ਦੀ ਗੱਲ ਹੈ। ਅੱਗੇ ਦਾ ਇਸ਼ਾਰਾ ਲੱਭ।'),
          option('future','ਹੋਸੀ ਭੀ','ਹੋਸੀ ਆਉਣ ਵਾਲੇ ਸਮੇਂ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ। ਪਿੱਛੋਂ ਫੇਰ ਸਚੁ ਹੈ।')),
        ask('reading','ਚਿੱਠੀ ਵਿੱਚ ਸਲੋਕ ਹੇਠ ਕਿਹੜੀ ਗੱਲ ਲਿਖਣੀ ਢੁੱਕਵੀਂ ਹੈ?','constant',
          option('plans','“ਅੱਜ ਮੈਂ ਆਪਣੇ ਭਵਿੱਖ ਬਾਰੇ ਜੋ ਸੋਚਦਾ ਹਾਂ, ਪੰਜ ਸਾਲਾਂ ਮਗਰੋਂ ਵੀ ਉਹੀ ਸੱਚ ਹੋਵੇਗਾ।”','ਆਪਣੀ ਚਾਹਤ ਦੀ ਸਮਝ ਹੋਣੀ ਚੰਗੀ ਹੈ। ਪਰ ਸਲੋਕ ਵਿੱਚ ਕਿਹਦੀ ਗੱਲ ਹੈ?'),
          option('constant','“ਮੇਰੇ ਜਵਾਬ ਬਦਲ ਸਕਦੇ ਹਨ। ਸਲੋਕ ਵਿੱਚ ਇੱਕ ਕਰਤਾਰ ਸਦਾ ਸੱਚ ਹੈ।”','ਤੂੰ ਆਪਣੀਆਂ ਵਿਉਂਤਾਂ ਤੇ ਇੱਕ ਕਰਤਾਰ ਬਾਰੇ ਕਹੀ ਗੱਲ ਦਾ ਫ਼ਰਕ ਪਛਾਣ ਲਿਆ।'))
      ],
      recall:ask('recall','ਸਕੂਲ ਦੀ ਪੁਰਾਣੀ ਤਸਵੀਰ ਵੇਖ ਕੇ ਦੋਸਤ ਆਖਦਾ ਹੈ, “ਇਹ ਸਲੋਕ ਤਾਂ ਬਸ ਪੁਰਾਣੇ ਵੇਲੇ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ।” ਉਹਨੂੰ ਕੀ ਵਿਖਾਏਂਗਾ?','today',
        option('title','ਸਲੋਕ ਤੋਂ ਪਹਿਲਾਂ ਜਪੁ ਸਿਰਲੇਖ ਹੈ।','ਇਸ ਤੋਂ ਸਲੋਕ ਦੀ ਥਾਂ ਪਤਾ ਲੱਗੀ। ਅੱਜ ਦੀ ਗੱਲ ਕਿੱਥੇ ਆਉਂਦੀ ਹੈ?'),
        option('today','ਹੈ ਭੀ ਸਚੁ ਵਿੱਚ ਅੱਜ ਦੀ ਗੱਲ ਹੈ।','ਹੈ ਯਾਦਾਂ ਤੋਂ ਅੱਗੇ ਹੁਣ ਤੱਕ ਲੈ ਆਉਂਦਾ ਹੈ।')),
      reflection:'ਆਪਣੇ ਨਾਂ ਚਿੱਠੀ ਵਿੱਚ ਕਿਹੜੇ ਸਵਾਲ ਦਾ ਜਵਾਬ ਤੂੰ ਅਜੇ ਖੁੱਲ੍ਹਾ ਛੱਡਣਾ ਚਾਹੇਂਗਾ?'
    },
    {
      locale:'en', stage:'young',
      title:'Read it with the sound off',
      goal:'Notice how repetition carries the same claim across four references to time.',
      misconception:'A repeated word can be removed without changing how the passage teaches.',
      scene:'You’re making captions for a campus reading group. A friend suggests typing ਸਚੁ only once to save space. With the sound off, how much of the rhythm would someone still see?',
      explanation:'After the title ॥ ਜਪੁ ॥, Guru Nanak Dev Ji speaks of the One as true from the beginning, through the ages, now and in the future. Listen to where ਸਚੁ lands each time. The words around it change, and the repeated word lets you hear continuity.',
      exercises:[
        ask('reading','Which captioning choice preserves the structure of the opening salok?','full',
          option('summary','Write “always true” once and leave the rest to the voice.','That captures an idea, but someone reading silently would miss each return to ਸਚੁ.'),
          option('full','Keep each ਸਚੁ beside its own words about time.','Now a silent reader can follow both the movement in time and the word that stays.')),
        ask('words','Which pair of short phrases moves from now into the future?','move',
          option('move','ਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ','ਹੈ and ਹੋਸੀ carry you from the present to what is yet to come.'),
          option('past','ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ','Here the salok reaches back to the beginning and across the ages. Look for ਹੈ.'))
      ],
      recall:ask('recall','A friend marks the start of the salok at ਜਪੁ in a handout. How could you separate the heading from the verse?','heading',
        option('first','Count ਜਪੁ as the first word about time.','The first time reference comes after the title. Look for ਆਦਿ.'),
        option('heading','Keep ॥ ਜਪੁ ॥ on its own and begin the time references at ਆਦਿ.','The title sets up the composition. ਆਦਿ begins the sequence that carries through to ਹੋਸੀ.')),
      reflection:'Read the two lines slowly. Where did your attention settle on the second reading?'
    },
    {
      locale:'hi', stage:'young',
      title:'आवाज़ बंद करके पढ़ें',
      goal:'समझें कि एक शब्द की वापसी समय के चार संकेतों को कैसे जोड़ती है।',
      misconception:'दोहराए गए शब्द हटा देने से पढ़ने का अनुभव वैसा ही रहेगा।',
      scene:'कॉलेज में सामूहिक पाठ की वीडियो के लिए आप स्क्रीन पर पंक्तियाँ लिख रहे हैं। दोस्त कहता है कि जगह बचाने के लिए ਸਚੁ बस एक बार लिख दो। आवाज़ बंद करके देखें तो पंक्तियों की कितनी लय बचती है?',
      explanation:'॥ ਜਪੁ ॥ शीर्षक के बाद गुरु नानक देव जी एक करतार के बारे में कहते हैं कि वह शुरू से सच है, युगों से सच है, अब भी सच है और आगे भी सच रहेगा। ध्यान दें कि ਸਚੁ हर बार कहाँ आता है। आसपास के शब्द बदलते हैं। बार-बार लौटता ਸਚੁ सबको जोड़ता है।',
      exercises:[
        ask('reading','स्क्रीन पर आरंभ के सलोक की बनावट कैसे बची रहेगी?','full',
          option('full','हर ਸਚੁ को समय बताने वाले उसके शब्दों के साथ रखें।','अब बिना सुने पढ़ने वाला भी समय को आगे बढ़ते और एक शब्द को लौटते देख सकता है।'),
          option('summary','एक बार “सदा सच” लिख दें। बाक़ी आवाज़ से सुनाई देगा।','भाव की एक झलक मिलेगी। आवाज़ बंद हो तो हर बार लौटता ਸਚੁ कैसे दिखाई देगा?')),
        ask('words','किस पंक्ति में बात अभी से आगे तक जाती है?','move',
          option('past','ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ','यहाँ बात आरंभ और युगों की है। ਹੈ ढूँढ़कर देखें।'),
          option('move','ਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ','ਹੈ और ਹੋਸੀ आज से आने वाले समय तक ले जाते हैं।'))
      ],
      recall:ask('recall','दोस्त ने पर्चे में सलोक की शुरुआत ਜਪੁ से दिखाई है। शीर्षक और सलोक को अलग कैसे दिखाएँगे?','heading',
        option('heading','॥ ਜਪੁ ॥ को अलग रखें और समय की गिनती ਆਦਿ से शुरू करें।','शीर्षक रचना का परिचय देता है। ਆਦਿ से वह क्रम शुरू होता है जो ਹੋਸੀ तक जाता है।'),
        option('first','ਜਪੁ को समय बताने वाला पहला शब्द गिनें।','समय का पहला संकेत शीर्षक के बाद आता है। ਆਦਿ ढूँढ़ें।')),
      reflection:'दोनों पंक्तियाँ धीरे से पढ़ें। दूसरी बार पढ़ते हुए आपका ध्यान कहाँ ठहरा?'
    },
    {
      locale:'pa', stage:'young',
      title:'ਆਵਾਜ਼ ਬੰਦ ਕਰ ਕੇ ਪੜ੍ਹੋ',
      goal:'ਵੇਖੋ ਕਿ ਇੱਕ ਸ਼ਬਦ ਦੀ ਦੁਹਰਾਈ ਸਮੇਂ ਦੇ ਚਾਰ ਸੰਕੇਤਾਂ ਨੂੰ ਕਿਵੇਂ ਜੋੜਦੀ ਹੈ।',
      misconception:'ਦੁਹਰਾਏ ਸ਼ਬਦ ਹਟਾ ਦੇਣ ਨਾਲ ਪੜ੍ਹਨ ਦਾ ਅਨੁਭਵ ਉਹੋ ਜਿਹਾ ਹੀ ਰਹੇਗਾ।',
      scene:'ਕਾਲਜ ਵਿੱਚ ਰਲ ਕੇ ਕੀਤੇ ਪਾਠ ਦੀ ਵੀਡੀਓ ਲਈ ਤੁਸੀਂ ਸਕਰੀਨ ਉੱਤੇ ਪੰਕਤੀਆਂ ਲਿਖ ਰਹੇ ਹੋ। ਦੋਸਤ ਕਹਿੰਦਾ ਹੈ ਕਿ ਥਾਂ ਬਚਾਉਣ ਲਈ ਸਚੁ ਇੱਕ ਵਾਰ ਹੀ ਲਿਖ ਦਿਓ। ਆਵਾਜ਼ ਬੰਦ ਕਰ ਕੇ ਵੇਖੋ ਤਾਂ ਪੰਕਤੀਆਂ ਦੀ ਕਿੰਨੀ ਲੈਅ ਬਚਦੀ ਹੈ?',
      explanation:'॥ ਜਪੁ ॥ ਸਿਰਲੇਖ ਮਗਰੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇੱਕ ਕਰਤਾਰ ਬਾਰੇ ਦੱਸਦੇ ਹਨ ਕਿ ਉਹ ਮੁੱਢ ਤੋਂ ਸੱਚ ਹੈ, ਜੁਗਾਂ ਤੋਂ ਸੱਚ ਹੈ, ਹੁਣ ਵੀ ਸੱਚ ਹੈ ਤੇ ਅੱਗੇ ਵੀ ਸੱਚ ਰਹੇਗਾ। ਧਿਆਨ ਦਿਓ ਕਿ ਸਚੁ ਹਰ ਵਾਰ ਕਿੱਥੇ ਆਉਂਦਾ ਹੈ। ਆਲੇ-ਦੁਆਲੇ ਦੇ ਸ਼ਬਦ ਬਦਲਦੇ ਹਨ। ਮੁੜ-ਮੁੜ ਆਉਂਦਾ ਸਚੁ ਸਾਰਿਆਂ ਨੂੰ ਜੋੜਦਾ ਹੈ।',
      exercises:[
        ask('reading','ਸਕਰੀਨ ਉੱਤੇ ਮੁੱਢਲੇ ਸਲੋਕ ਦੀ ਬਣਤਰ ਕਿਵੇਂ ਕਾਇਮ ਰਹੇਗੀ?','full',
          option('summary','ਇੱਕ ਵਾਰ “ਸਦਾ ਸੱਚ” ਲਿਖ ਦੇਈਏ। ਬਾਕੀ ਆਵਾਜ਼ ਤੋਂ ਸੁਣ ਜਾਵੇਗਾ।','ਭਾਵ ਦੀ ਝਲਕ ਮਿਲੇਗੀ। ਆਵਾਜ਼ ਬੰਦ ਹੋਵੇ ਤਾਂ ਹਰ ਵਾਰ ਮੁੜਦਾ ਸਚੁ ਕਿਵੇਂ ਦਿੱਸੇਗਾ?'),
          option('full','ਹਰ ਸਚੁ ਨੂੰ ਸਮਾਂ ਦੱਸਣ ਵਾਲੇ ਉਹਦੇ ਸ਼ਬਦਾਂ ਨਾਲ ਰੱਖੀਏ।','ਹੁਣ ਬਿਨਾਂ ਸੁਣੇ ਪੜ੍ਹਨ ਵਾਲੇ ਨੂੰ ਵੀ ਸਮਾਂ ਅੱਗੇ ਤੁਰਦਾ ਤੇ ਇੱਕ ਸ਼ਬਦ ਮੁੜਦਾ ਦਿਸੇਗਾ।')),
        ask('words','ਕਿਹੜੀ ਪੰਕਤੀ ਵਿੱਚ ਗੱਲ ਹੁਣ ਤੋਂ ਅੱਗੇ ਤੱਕ ਜਾਂਦੀ ਹੈ?','move',
          option('move','ਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ','ਹੈ ਤੇ ਹੋਸੀ ਅੱਜ ਤੋਂ ਆਉਣ ਵਾਲੇ ਸਮੇਂ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ।'),
          option('past','ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ','ਇੱਥੇ ਮੁੱਢ ਤੇ ਜੁਗਾਂ ਦੀ ਗੱਲ ਹੈ। ਹੈ ਲੱਭ ਕੇ ਵੇਖੋ।'))
      ],
      recall:ask('recall','ਦੋਸਤ ਨੇ ਪਰਚੇ ਵਿੱਚ ਸਲੋਕ ਦਾ ਮੁੱਢ ਜਪੁ ਤੋਂ ਵਿਖਾਇਆ ਹੈ। ਸਿਰਲੇਖ ਤੇ ਸਲੋਕ ਵੱਖਰੇ ਕਿਵੇਂ ਵਿਖਾਓਗੇ?','heading',
        option('first','ਜਪੁ ਨੂੰ ਸਮਾਂ ਦੱਸਣ ਵਾਲਾ ਪਹਿਲਾ ਸ਼ਬਦ ਗਿਣੀਏ।','ਸਮੇਂ ਦਾ ਪਹਿਲਾ ਇਸ਼ਾਰਾ ਸਿਰਲੇਖ ਤੋਂ ਬਾਅਦ ਆਉਂਦਾ ਹੈ। ਆਦਿ ਲੱਭੋ।'),
        option('heading','॥ ਜਪੁ ॥ ਵੱਖਰਾ ਰੱਖ ਕੇ ਸਮੇਂ ਦੀ ਗੱਲ ਆਦਿ ਤੋਂ ਸ਼ੁਰੂ ਕਰੀਏ।','ਸਿਰਲੇਖ ਰਚਨਾ ਦੀ ਜਾਣ-ਪਛਾਣ ਕਰਾਉਂਦਾ ਹੈ। ਆਦਿ ਤੋਂ ਸ਼ੁਰੂ ਹੋਈ ਗੱਲ ਹੋਸੀ ਤੱਕ ਜਾਂਦੀ ਹੈ।')),
      reflection:'ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਹੌਲੀ ਪੜ੍ਹੋ। ਦੂਜੀ ਵਾਰ ਪੜ੍ਹਦਿਆਂ ਤੁਹਾਡਾ ਧਿਆਨ ਕਿੱਥੇ ਟਿਕਿਆ?'
    },
    {
      locale:'en', stage:'adult',
      title:'The last morning in the old house',
      goal:'Distinguish a claim about enduring divine truth from a hope that a familiar routine will last.',
      misconception:'The salok promises that a cherished way of life will continue unchanged.',
      scene:'You’re packing the last box in the house where your grandmother used to read Japji Sahib by a sunny window. Your cousin says, “It won’t be the same in the new place.” You know just what she means.',
      explanation:'In the salok after the title ॥ ਜਪੁ ॥, Guru Nanak Dev Ji speaks of the One as true from the beginning, through the ages, now and into the future. The time words change around ਸਚੁ. A familiar window can matter deeply even though the verse speaks of something more enduring.',
      exercises:[
        ask('words','Which words extend the claim into a future you cannot yet picture?','future',
          option('now','ਹੈ ਭੀ ਸਚੁ','This part brings truth into the present. There is another step after ਨਾਨਕ.'),
          option('future','ਹੋਸੀ ਭੀ ਸਚੁ','ਹੋਸੀ reaches beyond this morning. The same ਸਚੁ follows it.')),
        ask('application','Which reply makes room for the loss and stays close to the verse?','endure',
          option('endure','“I’ll miss this window too. What the salok says about the One still holds wherever we read.”','You can grieve a familiar place. The truth spoken of in the salok reaches beyond a room or a season of life.'),
          option('same','“Let’s set the chair at exactly the same angle. The salok tells us to keep things as they were.”','Recreating her corner may bring comfort. The verse makes a claim about the One and gives no rule for arranging a room.'))
      ],
      recall:ask('recall','A new work roster changes your reading time. Which part of the salok might you recall?','present',
        option('past','ਆਦਿ means the start, so I need to begin at the same hour every day.','A steady hour may help. Here ਆਦਿ takes us back to the beginning, beyond one day’s timetable.'),
        option('present','ਹੈ ਭੀ ਸਚੁ speaks of the One as true even now, in this changed day.','The present is included. You can consider how to make time on this day as it is.')),
      reflection:'What could travel with you from a place where you learned to read?'
    },
    {
      locale:'hi', stage:'adult',
      title:'पुराने घर की आख़िरी सुबह',
      goal:'एक करतार के सदा सच होने और पुरानी दिनचर्या बचाए रखने की चाह में फ़र्क़ समझें।',
      misconception:'सलोक वादा करता है कि हमारे जीने का पुराना ढंग वैसा ही बना रहेगा।',
      scene:'आप घर का आख़िरी डिब्बा बाँध रहे हैं। धूप वाली खिड़की के पास दादी जी जपुजी साहिब पढ़ा करती थीं। बहन कहती है, “नए घर में वो बात कहाँ होगी।” आप समझते हैं कि वह क्या कह रही है।',
      explanation:'॥ ਜਪੁ ॥ शीर्षक के बाद सलोक में गुरु नानक देव जी कहते हैं कि एक करतार आरंभ से, युगों से, आज भी और आगे भी सच है। ਸਚੁ के आसपास समय के शब्द बदलते जाते हैं। उस खिड़की से गहरा लगाव हो सकता है। सलोक में जिस सच की बात है, वह इससे भी आगे तक जाता है।',
      exercises:[
        ask('words','कौन से शब्द बात को उस आने वाले समय तक ले जाते हैं जिसकी तस्वीर अभी साफ़ नहीं है?','future',
          option('future','ਹੋਸੀ ਭੀ ਸਚੁ','ਹੋਸੀ इस सुबह से आगे ले जाता है। इसके बाद भी वही ਸਚੁ है।'),
          option('now','ਹੈ ਭੀ ਸਚੁ','यह हिस्सा आज तक लाता है। ਨਾਨਕ के बाद एक कदम और है।')),
        ask('application','किस जवाब में बिछुड़ने की उदासी और सलोक की बात दोनों के लिए जगह है?','endure',
          option('same','“कुर्सी को ठीक इसी तरह रखेंगे। सलोक कहता है कि जो जैसा था, वैसा ही रखें।”','दादी जी का कोना फिर सजाकर सुकून मिल सकता है। सलोक में करतार का ज़िक्र है। कमरे की सजावट का नियम कहाँ है?'),
          option('endure','“इस खिड़की की याद मुझे भी आएगी। हम जहाँ भी पढ़ें, एक करतार के बारे में सलोक की बात वहाँ भी सच है।”','पुरानी जगह छूटने का दुख अपनी जगह है। सलोक जिस सच की बात करता है, वह एक कमरे या उम्र के एक दौर से आगे तक जाता है।'))
      ],
      recall:ask('recall','काम के घंटे बदले तो पाठ का समय भी बदल गया। सलोक से क्या याद रखेंगे?','present',
        option('present','ਹੈ ਭੀ ਸਚੁ इस बदले हुए दिन में भी एक करतार के सच होने की बात करता है।','इसमें आज भी शामिल है। जैसा दिन है, उसी में पाठ की जगह ढूँढ़ सकते हैं।'),
        option('past','ਆਦਿ का मतलब शुरुआत है, इसलिए हर दिन उसी समय शुरू करना है।','निश्चित समय काम आ सकता है। यहाँ ਆਦਿ एक दिन की समय-सारणी से पीछे, आरंभ तक ले जाता है।')),
      reflection:'जिस जगह आपने पाठ करना सीखा, वहाँ से क्या अपने साथ ले जाना चाहेंगे?'
    },
    {
      locale:'pa', stage:'adult',
      title:'ਪੁਰਾਣੇ ਘਰ ਦੀ ਅਖ਼ੀਰਲੀ ਸਵੇਰ',
      goal:'ਇੱਕ ਕਰਤਾਰ ਦੇ ਸਦਾ ਸੱਚ ਹੋਣ ਤੇ ਪੁਰਾਣਾ ਨੇਮ ਕਾਇਮ ਰੱਖਣ ਦੀ ਚਾਹ ਵਿੱਚ ਫ਼ਰਕ ਸਮਝੋ।',
      misconception:'ਸਲੋਕ ਵਿੱਚ ਵਾਅਦਾ ਹੈ ਕਿ ਸਾਡਾ ਰਹਿਣ-ਸਹਿਣ ਪਹਿਲਾਂ ਵਰਗਾ ਹੀ ਰਹੇਗਾ।',
      scene:'ਤੁਸੀਂ ਘਰ ਦੇ ਸਾਮਾਨ ਦਾ ਅਖ਼ੀਰਲਾ ਡੱਬਾ ਬੰਨ੍ਹ ਰਹੇ ਹੋ। ਧੁੱਪ ਵਾਲੀ ਬਾਰੀ ਕੋਲ ਦਾਦੀ ਜੀ ਜਪੁਜੀ ਸਾਹਿਬ ਪੜ੍ਹਿਆ ਕਰਦੇ ਸਨ। ਭੈਣ ਆਖਦੀ ਹੈ, “ਨਵੇਂ ਘਰ ਉਹ ਗੱਲ ਕਿੱਥੋਂ ਬਣਨੀ ਏ।” ਤੁਸੀਂ ਉਹਦੇ ਦਿਲ ਦੀ ਗੱਲ ਸਮਝਦੇ ਹੋ।',
      explanation:'॥ ਜਪੁ ॥ ਸਿਰਲੇਖ ਤੋਂ ਅੱਗੇ ਸਲੋਕ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਇੱਕ ਕਰਤਾਰ ਮੁੱਢ ਤੋਂ, ਜੁਗਾਂ ਤੋਂ, ਹੁਣ ਵੀ ਤੇ ਅੱਗੇ ਵੀ ਸੱਚ ਹੈ। ਸਚੁ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਸਮੇਂ ਦੇ ਸ਼ਬਦ ਬਦਲਦੇ ਜਾਂਦੇ ਹਨ। ਉਸ ਬਾਰੀ ਨਾਲ ਡੂੰਘਾ ਮੋਹ ਹੋ ਸਕਦਾ ਹੈ। ਸਲੋਕ ਵਿੱਚ ਜਿਸ ਸੱਚ ਦੀ ਗੱਲ ਹੈ, ਉਹ ਇਸ ਤੋਂ ਵੀ ਅੱਗੇ ਤੱਕ ਜਾਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਗੱਲ ਨੂੰ ਉਸ ਆਉਣ ਵਾਲੇ ਸਮੇਂ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ ਜਿਸ ਦੀ ਤਸਵੀਰ ਅਜੇ ਸਾਫ਼ ਨਹੀਂ?','future',
          option('now','ਹੈ ਭੀ ਸਚੁ','ਇਹ ਹਿੱਸਾ ਅੱਜ ਤੱਕ ਲਿਆਉਂਦਾ ਹੈ। ਨਾਨਕ ਤੋਂ ਅੱਗੇ ਇੱਕ ਕਦਮ ਹੋਰ ਹੈ।'),
          option('future','ਹੋਸੀ ਭੀ ਸਚੁ','ਹੋਸੀ ਇਸ ਸਵੇਰ ਤੋਂ ਅੱਗੇ ਲੈ ਜਾਂਦਾ ਹੈ। ਪਿੱਛੋਂ ਫੇਰ ਉਹੀ ਸਚੁ ਹੈ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਵਿਛੋੜੇ ਦੀ ਉਦਾਸੀ ਤੇ ਸਲੋਕ ਦੀ ਗੱਲ ਦੋਹਾਂ ਲਈ ਥਾਂ ਹੈ?','endure',
          option('endure','“ਇਹ ਬਾਰੀ ਮੈਨੂੰ ਵੀ ਚੇਤੇ ਆਵੇਗੀ। ਆਪਾਂ ਜਿੱਥੇ ਵੀ ਪੜ੍ਹੀਏ, ਇੱਕ ਕਰਤਾਰ ਬਾਰੇ ਸਲੋਕ ਦੀ ਗੱਲ ਉੱਥੇ ਵੀ ਸੱਚ ਹੈ।”','ਪੁਰਾਣੀ ਥਾਂ ਛੱਡਣ ਦਾ ਦੁੱਖ ਆਪਣੀ ਥਾਂ ਹੈ। ਸਲੋਕ ਵਿੱਚ ਜਿਸ ਸੱਚ ਦੀ ਗੱਲ ਹੈ, ਉਹ ਇੱਕ ਕਮਰੇ ਜਾਂ ਉਮਰ ਦੇ ਇੱਕ ਪੜਾਅ ਤੋਂ ਅੱਗੇ ਤੱਕ ਜਾਂਦਾ ਹੈ।'),
          option('same','“ਕੁਰਸੀ ਹੂਬਹੂ ਇਵੇਂ ਹੀ ਰੱਖਾਂਗੇ। ਸਲੋਕ ਕਹਿੰਦਾ ਹੈ ਜੋ ਜਿਵੇਂ ਸੀ, ਉਵੇਂ ਹੀ ਰੱਖੀਏ।”','ਦਾਦੀ ਜੀ ਦਾ ਕੋਨਾ ਮੁੜ ਸਜਾ ਕੇ ਧਰਵਾਸ ਮਿਲ ਸਕਦਾ ਹੈ। ਸਲੋਕ ਵਿੱਚ ਗੱਲ ਕਰਤਾਰ ਦੀ ਹੈ। ਕਮਰਾ ਸਜਾਉਣ ਦਾ ਨੇਮ ਕਿੱਥੇ ਹੈ?'))
      ],
      recall:ask('recall','ਕੰਮ ਦੇ ਘੰਟੇ ਬਦਲੇ ਤਾਂ ਪਾਠ ਦਾ ਵੇਲਾ ਵੀ ਬਦਲ ਗਿਆ। ਸਲੋਕ ਤੋਂ ਕੀ ਚੇਤੇ ਰੱਖੋਗੇ?','present',
        option('present','ਹੈ ਭੀ ਸਚੁ ਇਸ ਬਦਲੇ ਹੋਏ ਦਿਨ ਵਿੱਚ ਵੀ ਇੱਕ ਕਰਤਾਰ ਦੇ ਸੱਚ ਹੋਣ ਦੀ ਗੱਲ ਕਰਦਾ ਹੈ।','ਇਸ ਵਿੱਚ ਅੱਜ ਵੀ ਸ਼ਾਮਲ ਹੈ। ਜਿਹੋ ਜਿਹਾ ਦਿਨ ਹੈ, ਉਸੇ ਵਿੱਚ ਪਾਠ ਲਈ ਥਾਂ ਲੱਭ ਸਕਦੇ ਹੋ।'),
        option('past','ਆਦਿ ਦਾ ਮਤਲਬ ਮੁੱਢ ਹੈ, ਸੋ ਹਰ ਰੋਜ਼ ਉਸੇ ਵੇਲੇ ਸ਼ੁਰੂ ਕਰਨਾ ਹੈ।','ਪੱਕਾ ਵੇਲਾ ਕੰਮ ਆ ਸਕਦਾ ਹੈ। ਇੱਥੇ ਆਦਿ ਇੱਕ ਦਿਨ ਦੇ ਹਿਸਾਬ ਤੋਂ ਪਿੱਛੇ, ਮੁੱਢ ਤੱਕ ਲੈ ਜਾਂਦਾ ਹੈ।')),
      reflection:'ਜਿੱਥੇ ਤੁਸੀਂ ਪਾਠ ਕਰਨਾ ਸਿੱਖਿਆ, ਉੱਥੋਂ ਕੀ ਆਪਣੇ ਨਾਲ ਲੈ ਜਾਣਾ ਚਾਹੋਗੇ?'
    }
  ]
};
