import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const shape:Objective = {
  id:'japji.36', order:36, passageId:'japji.36',
  lineIds:['jp.346','jp.347','jp.348','jp.349','jp.350','jp.351','jp.352','jp.353'],
  author:'Guru Nanak Dev Ji', ang:7, prerequisites:['japji.35'],
  quote:`ਗਿਆਨ ਖੰਡ ਮਹਿ ਗਿਆਨੁ ਪਰਚੰਡੁ ॥
ਤਿਥੈ ਨਾਦ ਬਿਨੋਦ ਕੋਡ ਅਨੰਦੁ ॥
ਸਰਮ ਖੰਡ ਕੀ ਬਾਣੀ ਰੂਪੁ ॥
ਤਿਥੈ ਘਾੜਤਿ ਘੜੀਐ ਬਹੁਤੁ ਅਨੂਪੁ ॥
ਤਾ ਕੀਆ ਗਲਾ ਕਥੀਆ ਨਾ ਜਾਹਿ ॥
ਜੇ ਕੋ ਕਹੈ ਪਿਛੈ ਪਛੁਤਾਇ ॥
ਤਿਥੈ ਘੜੀਐ ਸੁਰਤਿ ਮਤਿ ਮਨਿ ਬੁਧਿ ॥
ਤਿਥੈ ਘੜੀਐ ਸੁਰਾ ਸਿਧਾ ਕੀ ਸੁਧਿ ॥੩੬॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'What else took shape?',
      goal:'Find the picture of attention taking shape.',
      misconception:'Only things I can touch can change shape.',
      scene:'Your first clay bowl leans sideways. By the third try you notice right away when one side gets too thin. Has only the bowl changed?',
      explanation:'Guru Nanak Dev Ji uses the picture of shaping something beautiful. What takes shape here is inside us. ਸੁਰਤਿ points to the way we pay attention.',
      exercises:[
        ask('words','Which word for being shaped comes back in both last lines?','shape',
          option('shape','ਘੜੀਐ','Look just after ਤਿਥੈ each time.'),
          option('joy','ਅਨੰਦੁ','This is joy, near the beginning.')),
        ask('application','What changed inside you as you tried again?','mind',
          option('bowl','The sides of the bowl got smoother.','That changed outside you.'),
          option('mind','I noticed thin spots sooner.','Your attention was changing too.'))
      ],
      recall:ask('recall','Which word helps us remember attention?','attention',
        option('attention','ਸੁਰਤਿ','Find it beside ਮਤਿ.'),
        option('sound','ਨਾਦ','That brings sound to mind.')),
      reflection:'What do you notice now that you once missed?'
    },
    {
      stage:'child',locale:'hi',
      title:'और क्या बन रहा था?',
      goal:'ध्यान के सँवरने का चित्र पहचानो।',
      misconception:'बस छूने वाली चीज़ों का आकार बदल सकता है।',
      scene:'मिट्टी की पहली कटोरी टेढ़ी बनी। तीसरी बार तक तुम फ़ौरन देख लेते हो कि एक तरफ़ मिट्टी पतली हो गई। क्या बस कटोरी बदली?',
      explanation:'गुरु नानक देव जी कुछ सुंदर गढ़ने का चित्र देते हैं। यहाँ जो सँवरता है वह हमारे भीतर है। ਸੁਰਤਿ से ध्यान देने का ढंग याद आता है।',
      exercises:[
        ask('words','गढ़ने वाला कौन सा शब्द आख़िरी दोनों पंक्तियों में आया?','shape',
          option('joy','ਅਨੰਦੁ','यह आनंद है, शुरुआत के पास।'),
          option('shape','ਘੜੀਐ','हर बार ਤਿਥੈ के ठीक बाद देखो।')),
        ask('application','फिर से कोशिश करने पर भीतर क्या बदला?','mind',
          option('mind','मुझे पतली जगह जल्दी दिखने लगी।','तुम्हारा ध्यान भी बदल रहा था।'),
          option('bowl','कटोरी की सतह चिकनी हो गई।','वह तो तुम्हारे बाहर बदली।'))
      ],
      recall:ask('recall','किस शब्द से ध्यान याद आता है?','attention',
        option('sound','ਨਾਦ','इससे ध्वनि याद आती है।'),
        option('attention','ਸੁਰਤਿ','मति वाले शब्द ਮਤਿ के पास देखो।')),
      reflection:'अब क्या देख लेते हो जो पहले छूट जाता था?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਹੋਰ ਕੀ ਬਣ ਰਿਹਾ ਸੀ?',
      goal:'ਧਿਆਨ ਦੇ ਸੰਵਰਨ ਦਾ ਚਿੱਤਰ ਪਛਾਣ।',
      misconception:'ਬਸ ਛੂਹਣ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ ਦਾ ਆਕਾਰ ਬਦਲ ਸਕਦਾ ਹੈ।',
      scene:'ਮਿੱਟੀ ਦੀ ਪਹਿਲੀ ਕੌਲੀ ਵਿੰਗੀ ਬਣੀ। ਤੀਜੀ ਵਾਰੀ ਤੱਕ ਤੂੰ ਝੱਟ ਵੇਖ ਲੈਂਦਾ ਹੈਂ ਕਿ ਇੱਕ ਪਾਸੇ ਮਿੱਟੀ ਪਤਲੀ ਹੋ ਗਈ। ਕੀ ਬਸ ਕੌਲੀ ਬਦਲੀ?',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕੁਝ ਸੋਹਣਾ ਘੜਨ ਦਾ ਚਿੱਤਰ ਦਿੰਦੇ ਹਨ। ਇੱਥੇ ਜੋ ਸੰਵਰਦਾ ਹੈ ਉਹ ਸਾਡੇ ਅੰਦਰ ਹੈ। ਸੁਰਤਿ ਤੋਂ ਧਿਆਨ ਦੇਣ ਦਾ ਢੰਗ ਚੇਤੇ ਆਉਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਘੜਨ ਵਾਲਾ ਕਿਹੜਾ ਸ਼ਬਦ ਅਖ਼ੀਰਲੀਆਂ ਦੋਹਾਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਆਇਆ?','shape',
          option('shape','ਘੜੀਐ','ਹਰ ਵਾਰ ਤਿਥੈ ਤੋਂ ਐਨ ਮਗਰੋਂ ਵੇਖ।'),
          option('joy','ਅਨੰਦੁ','ਇਹ ਅਨੰਦ ਹੈ, ਸ਼ੁਰੂ ਦੇ ਨੇੜੇ।')),
        ask('application','ਫੇਰ ਜਤਨ ਕਰਨ ਨਾਲ ਅੰਦਰ ਕੀ ਬਦਲਿਆ?','mind',
          option('bowl','ਕੌਲੀ ਦੀ ਸਤ੍ਹਾ ਮੁਲਾਇਮ ਹੋ ਗਈ।','ਉਹ ਤਾਂ ਤੇਰੇ ਬਾਹਰ ਬਦਲੀ।'),
          option('mind','ਮੈਨੂੰ ਪਤਲੀ ਥਾਂ ਛੇਤੀ ਦਿਸਣ ਲੱਗੀ।','ਤੇਰਾ ਧਿਆਨ ਵੀ ਬਦਲ ਰਿਹਾ ਸੀ।'))
      ],
      recall:ask('recall','ਕਿਹੜੇ ਸ਼ਬਦ ਤੋਂ ਧਿਆਨ ਚੇਤੇ ਆਉਂਦਾ ਹੈ?','attention',
        option('attention','ਸੁਰਤਿ','ਮਤਿ ਦੇ ਕੋਲ ਵੇਖ।'),
        option('sound','ਨਾਦ','ਇਸ ਤੋਂ ਆਵਾਜ਼ ਚੇਤੇ ਆਉਂਦੀ ਹੈ।')),
      reflection:'ਹੁਣ ਕੀ ਵੇਖ ਲੈਂਦਾ ਹੈਂ ਜੋ ਪਹਿਲਾਂ ਰਹਿ ਜਾਂਦਾ ਸੀ?'
    },
    {
      stage:'teen',locale:'en',
      title:'When the raag clicks',
      goal:'Follow the change from the joy of knowing to inner formation.',
      misconception:'Once something makes sense, nothing remains to be shaped.',
      scene:'You finally recognise a raag in a recording. The next day you try singing along with the group. Listening for where to come in takes a whole new kind of care.',
      explanation:'Giaan Khand, the realm of knowledge, shines with sound and delight. Then comes Saram Khand, read here as the realm of effort. The image changes to something of rare beauty taking shape.',
      exercises:[
        ask('words','Which word belongs to the joy in the first two lines?','joy',
          option('shape','ਘਾੜਤਿ','This belongs to the shaping image that follows.'),
          option('joy','ਅਨੰਦੁ','Sound and delight accompany knowledge here.')),
        ask('reading','What changes in the picture as we cross to Ang 8?','change',
          option('change','From hearing of joy to seeing something being shaped.','Notice ਰੂਪੁ followed by ਘਾੜਤਿ.'),
          option('list','The list of many suns and moons begins again.','Those images came in the previous pauri.'))
      ],
      recall:ask('recall','Where does the image of beautiful shaping appear?','effort',
        option('first','In the opening pair on knowledge.','Read just beyond that pair.'),
        option('effort','With ਸਰਮ ਖੰਡ.','The focus shifts to how we are formed.')),
      reflection:'When did understanding something make you want to practise it?'
    },
    {
      stage:'teen',locale:'hi',
      title:'जब राग पहचान में आया',
      goal:'जानने के आनंद से भीतर के सँवरने तक का मोड़ देखो।',
      misconception:'एक बार समझ गया तो अब कुछ सँवरना बाक़ी नहीं।',
      scene:'रिकॉर्डिंग सुनते ही राग पहचान लिया। अगले दिन टोली के साथ गाया। अपनी आवाज़ कहाँ मिलानी है यह सुनने में अलग ही ध्यान लगा।',
      explanation:'ज्ञान खंड में ज्ञान का प्रकाश है, साथ में नाद और आनंद। फिर सरम खंड आता है, जिसे यहाँ मेहनत के क्षेत्र की तरह समझते हैं। अब बहुत सुंदर रूप गढ़ने का चित्र है।',
      exercises:[
        ask('words','शुरू की दो पंक्तियों में ख़ुशी वाला शब्द कौन सा है?','joy',
          option('joy','ਅਨੰਦੁ','ज्ञान के साथ नाद और आनंद हैं।'),
          option('shape','ਘਾੜਤਿ','यह आगे के गढ़ने वाले चित्र में है।')),
        ask('reading','अंग ८ पर आते ही चित्र कैसे बदला?','change',
          option('list','कई सूरज और चाँद की सूची फिर शुरू हुई।','वे पिछली पउड़ी में थे।'),
          option('change','आनंद की बात से कुछ गढ़ने का दृश्य आया।','ਰੂਪੁ के बाद ਘਾੜਤਿ देखो।'))
      ],
      recall:ask('recall','सुंदर रूप गढ़ने का चित्र कहाँ आया?','effort',
        option('effort','ਸਰਮ ਖੰਡ के साथ।','अब ध्यान हमारे गढ़े जाने पर है।'),
        option('first','ज्ञान वाली पहली जोड़ी में।','उस जोड़ी से थोड़ा आगे पढ़ो।')),
      reflection:'कब कुछ समझने के बाद उसका अभ्यास करने का मन हुआ?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਜਦੋਂ ਰਾਗ ਪਛਾਣ ਲਿਆ',
      goal:'ਜਾਣਨ ਦੇ ਅਨੰਦ ਤੋਂ ਅੰਦਰ ਦੇ ਸੰਵਰਨ ਤੱਕ ਦਾ ਮੋੜ ਵੇਖ।',
      misconception:'ਇੱਕ ਵਾਰ ਸਮਝ ਗਿਆ ਤਾਂ ਹੁਣ ਕੁਝ ਸੰਵਰਨਾ ਬਾਕੀ ਨਹੀਂ।',
      scene:'ਰਿਕਾਰਡਿੰਗ ਸੁਣਦੇ ਸਾਰ ਰਾਗ ਪਛਾਣ ਲਿਆ। ਅਗਲੇ ਦਿਨ ਟੋਲੀ ਨਾਲ ਗਾਇਆ। ਆਪਣੀ ਆਵਾਜ਼ ਕਿੱਥੇ ਮਿਲਾਉਣੀ ਹੈ ਇਹ ਸੁਣਨ ਲਈ ਵੱਖਰਾ ਹੀ ਧਿਆਨ ਲੱਗਾ।',
      explanation:'ਗਿਆਨ ਖੰਡ ਵਿੱਚ ਪ੍ਰਚੰਡ ਗਿਆਨ ਨਾਲ ਨਾਦ ਤੇ ਅਨੰਦ ਹਨ। ਫੇਰ ਸਰਮ ਖੰਡ ਆਉਂਦਾ ਹੈ, ਜਿਹਨੂੰ ਇੱਥੇ ਉੱਦਮ ਦੇ ਖੇਤਰ ਵਜੋਂ ਸਮਝਦੇ ਹਾਂ। ਹੁਣ ਬੜਾ ਸੋਹਣਾ ਰੂਪ ਘੜਨ ਦਾ ਚਿੱਤਰ ਹੈ।',
      exercises:[
        ask('words','ਸ਼ੁਰੂ ਦੀਆਂ ਦੋ ਪੰਕਤੀਆਂ ਵਿੱਚ ਖ਼ੁਸ਼ੀ ਵਾਲਾ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?','joy',
          option('shape','ਘਾੜਤਿ','ਇਹ ਅਗਲੇ ਘੜਨ ਵਾਲੇ ਚਿੱਤਰ ਵਿੱਚ ਹੈ।'),
          option('joy','ਅਨੰਦੁ','ਗਿਆਨ ਨਾਲ ਨਾਦ ਤੇ ਅਨੰਦ ਹਨ।')),
        ask('reading','ਅੰਗ ੮ ਉੱਤੇ ਆਉਂਦਿਆਂ ਹੀ ਚਿੱਤਰ ਕਿਵੇਂ ਬਦਲਿਆ?','change',
          option('change','ਅਨੰਦ ਦੀ ਗੱਲ ਤੋਂ ਕੁਝ ਘੜਨ ਦਾ ਦ੍ਰਿਸ਼ ਆਇਆ।','ਰੂਪੁ ਮਗਰੋਂ ਘਾੜਤਿ ਵੇਖ।'),
          option('list','ਕਈ ਸੂਰਜ ਤੇ ਚੰਦ ਦੀ ਸੂਚੀ ਫੇਰ ਸ਼ੁਰੂ ਹੋਈ।','ਉਹ ਪਿਛਲੀ ਪਉੜੀ ਵਿੱਚ ਸਨ।'))
      ],
      recall:ask('recall','ਸੋਹਣਾ ਰੂਪ ਘੜਨ ਦਾ ਚਿੱਤਰ ਕਿੱਥੇ ਆਇਆ?','effort',
        option('first','ਗਿਆਨ ਵਾਲੀ ਪਹਿਲੀ ਜੋੜੀ ਵਿੱਚ।','ਉਸ ਜੋੜੀ ਤੋਂ ਰਤਾ ਅੱਗੇ ਪੜ੍ਹ।'),
        option('effort','ਸਰਮ ਖੰਡ ਨਾਲ।','ਹੁਣ ਧਿਆਨ ਸਾਡੇ ਘੜੇ ਜਾਣ ਵੱਲ ਹੈ।')),
      reflection:'ਕਦੋਂ ਕੁਝ ਸਮਝ ਕੇ ਉਹਦਾ ਅਭਿਆਸ ਕਰਨ ਨੂੰ ਜੀਅ ਕੀਤਾ?'
    },
    {
      stage:'young',locale:'en',
      title:'A sentence that falls short',
      goal:'Read the pause about what words cannot convey.',
      misconception:'If a description falls short, the experience is empty.',
      scene:'A friend asks what changed during your first long stretch of seva. You write “I learnt patience” and delete it. The words sound much smaller than what happened.',
      explanation:'Between two images of shaping, the pauri pauses. What happens in Saram Khand exceeds speech. Someone trying to tell it may later regret the attempt. Then the words return to attention, thought and understanding being formed.',
      exercises:[
        ask('words','Where is the limit of description named?','limits',
          option('limits','ਕਥੀਆ ਨਾ ਜਾਹਿ','This comes before the line about regret.'),
          option('beautiful','ਬਹੁਤੁ ਅਨੂਪੁ','This points to the extraordinary beauty of the shaping.')),
        ask('application','Which draft leaves room for what you cannot capture?','practice',
          option('empty','“If I can’t explain it, I probably learnt nothing.”','A limit in words tells you little about what changed.'),
          option('practice','“I notice sooner when someone needs a break. There’s more I can’t explain yet.”','One change can be named without claiming the whole experience.'))
      ],
      recall:ask('recall','After describing the limits of words, what does the pauri return to?','mind',
        option('mind','To the shaping of attention and understanding.','Find ਸੁਰਤਿ and ਬੁਧਿ in one line.'),
        option('joy','To the opening sounds of delight.','They come before Saram Khand.')),
      reflection:'What small change could you describe more easily than a whole experience?'
    },
    {
      stage:'young',locale:'hi',
      title:'एक छोटा पड़ता वाक्य',
      goal:'वह ठहराव पढ़ें जहाँ बोल कम पड़ते हैं।',
      misconception:'वर्णन अधूरा हो तो अनुभव ख़ाली था।',
      scene:'दोस्त ने पूछा कि लंबे समय तक सेवा करने से क्या बदला। “धीरज सीखा” लिखकर मिटा दिया। जो हुआ उसके सामने शब्द छोटे लगे।',
      explanation:'गढ़ने के दो चित्रों के बीच पउड़ी रुकती है। सरम खंड की बात पूरी कही नहीं जाती। कहने वाला बाद में पछता सकता है। फिर ध्यान, विचार और समझ के गढ़े जाने पर बात लौटती है।',
      exercises:[
        ask('words','वर्णन की सीमा कहाँ बताई है?','limits',
          option('beautiful','ਬਹੁਤੁ ਅਨੂਪੁ','यह गढ़े जा रहे अनोखे सौंदर्य का संकेत है।'),
          option('limits','ਕਥੀਆ ਨਾ ਜਾਹਿ','यह पछतावे की पंक्ति से पहले है।')),
        ask('application','किस जवाब में अनकही बात की जगह है?','practice',
          option('practice','“अब जल्दी दिखता है कि किसे आराम चाहिए। और भी है जो अभी कह नहीं सकता।”','एक बदलाव कहने से पूरे अनुभव का दावा नहीं होता।'),
          option('empty','“बता नहीं सकता तो कुछ सीखा ही नहीं होगा।”','शब्दों की सीमा से क्या बदला इसका पता कहाँ चलता है?'))
      ],
      recall:ask('recall','शब्दों की सीमा बताने के बाद पौड़ी किस बात पर लौटती है?','mind',
        option('joy','शुरू के आनंद भरे नाद पर।','वे सरम खंड से पहले आए।'),
        option('mind','ध्यान और समझ के गढ़े जाने पर।','एक पंक्ति में ਸੁਰਤਿ और ਬੁਧਿ देखें।')),
      reflection:'किस छोटे बदलाव का वर्णन पूरे अनुभव से आसान होगा?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਇੱਕ ਛੋਟਾ ਪੈਂਦਾ ਵਾਕ',
      goal:'ਉਹ ਠਹਿਰਾਅ ਪੜ੍ਹੋ ਜਿੱਥੇ ਬੋਲ ਘੱਟ ਪੈਂਦੇ ਹਨ।',
      misconception:'ਵਰਣਨ ਅਧੂਰਾ ਹੋਵੇ ਤਾਂ ਅਨੁਭਵ ਖ਼ਾਲੀ ਸੀ।',
      scene:'ਸਾਥੀ ਨੇ ਪੁੱਛਿਆ ਕਿ ਲੰਮਾ ਸਮਾਂ ਸੇਵਾ ਕਰਨ ਨਾਲ ਕੀ ਬਦਲਿਆ। “ਧੀਰਜ ਸਿੱਖਿਆ” ਲਿਖ ਕੇ ਮਿਟਾ ਦਿੱਤਾ। ਜੋ ਹੋਇਆ ਉਹਦੇ ਸਾਹਮਣੇ ਸ਼ਬਦ ਛੋਟੇ ਲੱਗੇ।',
      explanation:'ਘੜਨ ਦੇ ਦੋ ਚਿੱਤਰਾਂ ਵਿਚਾਲੇ ਪਉੜੀ ਰੁਕਦੀ ਹੈ। ਸਰਮ ਖੰਡ ਦੀ ਗੱਲ ਪੂਰੀ ਆਖੀ ਨਹੀਂ ਜਾਂਦੀ। ਆਖਣ ਵਾਲਾ ਮਗਰੋਂ ਪਛਤਾ ਸਕਦਾ ਹੈ। ਫੇਰ ਧਿਆਨ, ਵਿਚਾਰ ਤੇ ਸਮਝ ਦੇ ਘੜੇ ਜਾਣ ਵੱਲ ਗੱਲ ਪਰਤਦੀ ਹੈ।',
      exercises:[
        ask('words','ਵਰਣਨ ਦੀ ਹੱਦ ਕਿੱਥੇ ਦੱਸੀ ਹੈ?','limits',
          option('limits','ਕਥੀਆ ਨਾ ਜਾਹਿ','ਇਹ ਪਛਤਾਵੇ ਦੀ ਪੰਕਤੀ ਤੋਂ ਪਹਿਲਾਂ ਹੈ।'),
          option('beautiful','ਬਹੁਤੁ ਅਨੂਪੁ','ਇਹ ਘੜੀ ਜਾ ਰਹੀ ਅਨੋਖੀ ਸੁੰਦਰਤਾ ਦਾ ਸੰਕੇਤ ਹੈ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਅਣਕਹੀ ਗੱਲ ਦੀ ਥਾਂ ਹੈ?','practice',
          option('empty','“ਦੱਸ ਨਹੀਂ ਸਕਦਾ ਤਾਂ ਕੁਝ ਸਿੱਖਿਆ ਹੀ ਨਹੀਂ ਹੋਣਾ।”','ਸ਼ਬਦਾਂ ਦੀ ਹੱਦ ਤੋਂ ਕੀ ਬਦਲਿਆ ਇਹ ਕਿੱਥੇ ਪਤਾ ਲੱਗਦਾ ਹੈ?'),
          option('practice','“ਹੁਣ ਛੇਤੀ ਦਿਸਦਾ ਹੈ ਕਿ ਕਿਹਨੂੰ ਆਰਾਮ ਚਾਹੀਦਾ ਹੈ। ਹੋਰ ਵੀ ਹੈ ਜੋ ਅਜੇ ਆਖ ਨਹੀਂ ਸਕਦਾ।”','ਇੱਕ ਬਦਲਾਅ ਦੱਸਣ ਨਾਲ ਸਾਰੇ ਅਨੁਭਵ ਦਾ ਦਾਅਵਾ ਨਹੀਂ ਹੁੰਦਾ।'))
      ],
      recall:ask('recall','ਸ਼ਬਦਾਂ ਦੀ ਹੱਦ ਦੱਸਣ ਮਗਰੋਂ ਪਉੜੀ ਕਿਹੜੀ ਗੱਲ ਵੱਲ ਪਰਤਦੀ ਹੈ?','mind',
        option('mind','ਧਿਆਨ ਤੇ ਸਮਝ ਦੇ ਘੜੇ ਜਾਣ ਵੱਲ।','ਇੱਕ ਪੰਕਤੀ ਵਿੱਚ ਸੁਰਤਿ ਤੇ ਬੁਧਿ ਵੇਖੋ।'),
        option('joy','ਸ਼ੁਰੂ ਦੇ ਅਨੰਦ ਭਰੇ ਨਾਦ ਵੱਲ।','ਉਹ ਸਰਮ ਖੰਡ ਤੋਂ ਪਹਿਲਾਂ ਆਏ।')),
      reflection:'ਕਿਹੜੇ ਨਿੱਕੇ ਬਦਲਾਅ ਦਾ ਵਰਣਨ ਸਾਰੇ ਅਨੁਭਵ ਤੋਂ ਸੌਖਾ ਹੋਵੇਗਾ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The apprentice’s eye',
      goal:'Trace what takes shape each time ਤਿਥੈ returns.',
      misconception:'The beauty described here is only outward appearance.',
      scene:'An apprentice can copy your stitch exactly. Years later she sees a pull in the fabric before you point it out. What has formed in her besides skill?',
      explanation:'Follow ਤਿਥੈ, “there”, from joy into the shaping of inner life. Attention, discernment and understanding are formed. The last line reaches for the awareness of celestial beings and siddhs. Beauty has become a matter of perception.',
      exercises:[
        ask('words','Which word opens both final lines?','there',
          option('craft','ਘੜੀਐ','It follows the word we are looking for.'),
          option('there','ਤਿਥੈ','It also introduced sound and joy.')),
        ask('reading','What makes an outward reading too narrow?','shape',
          option('shape','The pauri names faculties of attention and thought.','Look at what follows ਘੜੀਐ in the next-to-last line.'),
          option('place','The word “there” supplies a physical address.','The repeated word directs us to what happens there.'))
      ],
      recall:ask('recall','What closes this description of shaping?','insight',
        option('tool','A finished object on a workbench.','That belongs to our apprentice example.'),
        option('insight','An image of heightened awareness.','The line ends with ਸੁਧਿ.')),
      reflection:'What do you now see in a familiar task that was once invisible to you?'
    },
    {
      stage:'adult',locale:'hi',
      title:'शागिर्द की नज़र',
      goal:'हर बार ਤਿਥੈ लौटने पर देखें कि क्या गढ़ा जाता है।',
      misconception:'यहाँ सुंदरता केवल बाहरी रूप की है।',
      scene:'शागिर्द आपका टाँका हूबहू बना लेती है। बरसों बाद आपके बताने से पहले कपड़े का खिंचाव देख लेती है। हुनर के अलावा क्या सँवरा?',
      explanation:'ਤਿਥੈ यानी “वहाँ” के साथ आनंद से भीतर की गढ़ाई तक आएँ। ध्यान, विवेक और समझ सँवरते हैं। आख़िरी पंक्ति में देवताओं और सिद्धों की सूझ का ज़िक्र है। सुंदरता अब नज़र की भी बात है।',
      exercises:[
        ask('words','आख़िरी दोनों पंक्तियाँ किस शब्द से खुलती हैं?','there',
          option('there','ਤਿਥੈ','इसी से पहले नाद और आनंद वाली पंक्ति भी खुली।'),
          option('craft','ਘੜੀਐ','यह अगले स्थान पर है।')),
        ask('reading','सिर्फ़ बाहरी रूप पर ध्यान देना अधूरा क्यों है?','shape',
          option('place','“वहाँ” से भौतिक पता मिल गया।','लौटता शब्द वहाँ क्या होता है यह दिखाता है।'),
          option('shape','पउड़ी ध्यान और सोचने की क्षमता का नाम लेती है।','अंत से दूसरी पंक्ति में ਘੜੀਐ के बाद देखें।'))
      ],
      recall:ask('recall','गढ़ाई का वर्णन कैसे पूरा होता है?','insight',
        option('insight','ऊँची सूझ के चित्र से।','अंत में ਸੁਧਿ आता है।'),
        option('tool','मेज़ पर रखी तैयार चीज़ से।','वह शागिर्द की हमारी मिसाल थी।')),
      reflection:'किस पुराने काम में अब वह दिखता है जो पहले नहीं दिखता था?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਸ਼ਾਗਿਰਦ ਦੀ ਨਜ਼ਰ',
      goal:'ਹਰ ਵਾਰ ਤਿਥੈ ਮੁੜਨ ਉੱਤੇ ਵੇਖੋ ਕਿ ਕੀ ਘੜਿਆ ਜਾਂਦਾ ਹੈ।',
      misconception:'ਇੱਥੇ ਸੁੰਦਰਤਾ ਸਿਰਫ਼ ਬਾਹਰਲੇ ਰੂਪ ਦੀ ਹੈ।',
      scene:'ਸ਼ਾਗਿਰਦ ਤੁਹਾਡੇ ਵਰਗਾ ਟਾਂਕਾ ਲਾ ਲੈਂਦੀ ਹੈ। ਵਰ੍ਹਿਆਂ ਮਗਰੋਂ ਤੁਹਾਡੇ ਦੱਸਣ ਤੋਂ ਪਹਿਲਾਂ ਕੱਪੜੇ ਦਾ ਖਿਚਾਅ ਵੇਖ ਲੈਂਦੀ ਹੈ। ਹੁਨਰ ਤੋਂ ਬਿਨਾਂ ਹੋਰ ਕੀ ਸੰਵਰਿਆ?',
      explanation:'ਤਿਥੈ ਯਾਨੀ “ਉੱਥੇ” ਨਾਲ ਅਨੰਦ ਤੋਂ ਅੰਦਰ ਦੀ ਘਾੜਤ ਤੱਕ ਆਓ। ਧਿਆਨ, ਪਰਖ ਤੇ ਸਮਝ ਸੰਵਰਦੇ ਹਨ। ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਵਿੱਚ ਦੇਵਤਿਆਂ ਤੇ ਸਿੱਧਾਂ ਦੀ ਸੂਝ ਦਾ ਜ਼ਿਕਰ ਹੈ। ਸੁੰਦਰਤਾ ਹੁਣ ਨਜ਼ਰ ਦੀ ਵੀ ਗੱਲ ਹੈ।',
      exercises:[
        ask('words','ਅਖ਼ੀਰਲੀਆਂ ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਕਿਹੜੇ ਸ਼ਬਦ ਨਾਲ ਖੁੱਲ੍ਹਦੀਆਂ ਹਨ?','there',
          option('craft','ਘੜੀਐ','ਇਹ ਅਗਲੀ ਥਾਂ ਉੱਤੇ ਹੈ।'),
          option('there','ਤਿਥੈ','ਇਸੇ ਨਾਲ ਪਹਿਲਾਂ ਨਾਦ ਤੇ ਅਨੰਦ ਵੀ ਆਏ।')),
        ask('reading','ਸਿਰਫ਼ ਬਾਹਰਲੇ ਰੂਪ ਵੱਲ ਧਿਆਨ ਦੇਣਾ ਅਧੂਰਾ ਕਿਉਂ ਹੈ?','shape',
          option('shape','ਪਉੜੀ ਧਿਆਨ ਤੇ ਸੋਚਣ ਦੀ ਸਮਰੱਥਾ ਦਾ ਨਾਂ ਲੈਂਦੀ ਹੈ।','ਅਖ਼ੀਰ ਤੋਂ ਦੂਜੀ ਪੰਕਤੀ ਵਿੱਚ ਘੜੀਐ ਮਗਰੋਂ ਵੇਖੋ।'),
          option('place','“ਉੱਥੇ” ਤੋਂ ਥਾਂ ਦਾ ਪਤਾ ਮਿਲ ਗਿਆ।','ਮੁੜਦਾ ਸ਼ਬਦ ਉੱਥੇ ਕੀ ਹੁੰਦਾ ਹੈ ਇਹ ਵਿਖਾਉਂਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਘਾੜਤ ਦਾ ਵਰਣਨ ਕਿਵੇਂ ਮੁੱਕਦਾ ਹੈ?','insight',
        option('tool','ਮੇਜ਼ ਉੱਤੇ ਪਈ ਤਿਆਰ ਚੀਜ਼ ਨਾਲ।','ਉਹ ਸ਼ਾਗਿਰਦ ਦੀ ਸਾਡੀ ਮਿਸਾਲ ਸੀ।'),
        option('insight','ਉੱਚੀ ਸੂਝ ਦੇ ਚਿੱਤਰ ਨਾਲ।','ਅਖ਼ੀਰ ਉੱਤੇ ਸੁਧਿ ਆਉਂਦਾ ਹੈ।')),
      reflection:'ਕਿਹੜੇ ਪੁਰਾਣੇ ਕੰਮ ਵਿੱਚ ਹੁਣ ਉਹ ਦਿਸਦਾ ਹੈ ਜੋ ਪਹਿਲਾਂ ਨਹੀਂ ਦਿਸਦਾ ਸੀ?'
    }
  ]
};
