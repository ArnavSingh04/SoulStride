import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const mint:Objective = {
  id:'japji.38', order:38, passageId:'japji.38',
  lineIds:['jp.372','jp.373','jp.374','jp.375','jp.376','jp.377','jp.378'],
  author:'Guru Nanak Dev Ji', ang:8, prerequisites:['japji.37'],
  quote:`ਜਤੁ ਪਾਹਾਰਾ ਧੀਰਜੁ ਸੁਨਿਆਰੁ ॥
ਅਹਰਣਿ ਮਤਿ ਵੇਦੁ ਹਥੀਆਰੁ ॥
ਭਉ ਖਲਾ ਅਗਨਿ ਤਪ ਤਾਉ ॥
ਭਾਂਡਾ ਭਾਉ ਅੰਮ੍ਰਿਤੁ ਤਿਤੁ ਢਾਲਿ ॥
ਘੜੀਐ ਸਬਦੁ ਸਚੀ ਟਕਸਾਲ ॥
ਜਿਨ ਕਉ ਨਦਰਿ ਕਰਮੁ ਤਿਨ ਕਾਰ ॥
ਨਾਨਕ ਨਦਰੀ ਨਦਰਿ ਨਿਹਾਲ ॥੩੮॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'Patience has a job',
      goal:'Find the job given to patience.',
      misconception:'Patience means sitting still and doing nothing.',
      scene:'Your bead necklace has a knot. You want to tug it hard. Your cousin sits beside you and slowly loosens one loop at a time.',
      explanation:'Guru Nanak Dev Ji invites us into a workshop in words. Imagine patience as the goldsmith, the person doing careful work. In this picture patience has busy hands!',
      exercises:[
        ask('words','Which two words put patience beside the goldsmith?','patience',
          option('patience','ਧੀਰਜੁ ਸੁਨਿਆਰੁ','ਧੀਰਜੁ is patience. ਸੁਨਿਆਰੁ is the goldsmith.'),
          option('love','ਭਾਂਡਾ ਭਾਉ','These words give love a different job.')),
        ask('application','Where did you see patience at work?','loop',
          option('wait','Only when nobody touched the knot.','Look at what your cousin did.'),
          option('loop','When one loop was loosened at a time.','Careful work can be patient too.'))
      ],
      recall:ask('recall','Which worker stands for patience in the first line?','gold',
        option('gold','A goldsmith','Remember the first line of the workshop.'),
        option('gardener','A gardener','A gardener can be patient too. Which job appears here?')),
      reflection:'What would you like to try slowly and carefully?'
    },
    {
      stage:'child',locale:'hi',
      title:'धीरज को काम मिला',
      goal:'पहचानो कि धीरज को कौन सा काम मिला।',
      misconception:'धीरज का मतलब है चुप बैठना और कुछ न करना।',
      scene:'तुम्हारी माला में गाँठ पड़ गई। ज़ोर से खींचने का मन हुआ। दीदी पास बैठीं और धीरे से एक-एक फंदा खोलने लगीं।',
      explanation:'गुरु नानक देव जी शब्दों में एक कारख़ाना दिखाते हैं। सोचो धीरज ही सुनार है, बारीक काम करने वाला। इस चित्र में धीरज के हाथ काम में लगे हैं!',
      exercises:[
        ask('words','कौन से बोल धीरज को सुनार के पास रखते हैं?','patience',
          option('love','ਭਾਂਡਾ ਭਾਉ','इनमें प्यार को अलग काम मिला।'),
          option('patience','ਧੀਰਜੁ ਸੁਨਿਆਰੁ','ਧੀਰਜੁ धीरज है और ਸੁਨਿਆਰੁ सुनार।')),
        ask('application','धीरज काम करता कहाँ दिखा?','loop',
          option('loop','जब एक-एक फंदा खोला गया।','ध्यान से काम करने में भी धीरज है।'),
          option('wait','बस जब किसी ने गाँठ नहीं छुई।','दीदी का काम देखो।'))
      ],
      recall:ask('recall','पहली पंक्ति में धीरज को कौन सा कारीगर बताया है?','gold',
        option('gardener','माली','माली में भी धीरज हो सकता है। यहाँ कौन सा काम है?'),
        option('gold','सुनार','कारख़ाने की पहली पंक्ति याद करो।')),
      reflection:'तुम क्या धीरे और ध्यान से करना चाहोगे?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਧੀਰਜ ਨੂੰ ਕੰਮ ਮਿਲਿਆ',
      goal:'ਪਛਾਣ ਕਿ ਧੀਰਜ ਨੂੰ ਕਿਹੜਾ ਕੰਮ ਮਿਲਿਆ।',
      misconception:'ਧੀਰਜ ਦਾ ਮਤਲਬ ਹੈ ਚੁੱਪ ਬੈਠਣਾ ਤੇ ਕੁਝ ਨਾ ਕਰਨਾ।',
      scene:'ਤੇਰੀ ਮਾਲਾ ਵਿੱਚ ਗੰਢ ਪੈ ਗਈ। ਜ਼ੋਰ ਨਾਲ ਖਿੱਚਣ ਨੂੰ ਜੀਅ ਕੀਤਾ। ਦੀਦੀ ਕੋਲ ਬੈਠੀ ਤੇ ਹੌਲੀ ਜਿਹੀ ਇੱਕ-ਇੱਕ ਵਲ ਖੋਲ੍ਹਣ ਲੱਗੀ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸ਼ਬਦਾਂ ਵਿੱਚ ਇੱਕ ਕਾਰਖ਼ਾਨਾ ਵਿਖਾਉਂਦੇ ਹਨ। ਸੋਚ ਧੀਰਜ ਹੀ ਸੁਨਿਆਰਾ ਹੈ, ਬਾਰੀਕ ਕੰਮ ਕਰਨ ਵਾਲਾ। ਇਸ ਚਿੱਤਰ ਵਿੱਚ ਧੀਰਜ ਦੇ ਹੱਥ ਕੰਮ ਲੱਗੇ ਹਨ!',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਧੀਰਜ ਨੂੰ ਸੁਨਿਆਰੇ ਦੇ ਕੋਲ ਰੱਖਦੇ ਹਨ?','patience',
          option('patience','ਧੀਰਜੁ ਸੁਨਿਆਰੁ','ਧੀਰਜੁ ਧੀਰਜ ਹੈ ਤੇ ਸੁਨਿਆਰੁ ਸੁਨਿਆਰਾ।'),
          option('love','ਭਾਂਡਾ ਭਾਉ','ਇਨ੍ਹਾਂ ਵਿੱਚ ਪਿਆਰ ਨੂੰ ਵੱਖਰਾ ਕੰਮ ਮਿਲਿਆ।')),
        ask('application','ਧੀਰਜ ਕੰਮ ਕਰਦਾ ਕਿੱਥੇ ਦਿਸਿਆ?','loop',
          option('wait','ਬਸ ਜਦੋਂ ਕਿਸੇ ਨੇ ਗੰਢ ਨਹੀਂ ਛੋਹੀ।','ਦੀਦੀ ਦਾ ਕੰਮ ਵੇਖ।'),
          option('loop','ਜਦੋਂ ਇੱਕ-ਇੱਕ ਵਲ ਖੋਲ੍ਹਿਆ।','ਧਿਆਨ ਨਾਲ ਕੰਮ ਕਰਨ ਵਿੱਚ ਵੀ ਧੀਰਜ ਹੈ।'))
      ],
      recall:ask('recall','ਪਹਿਲੀ ਪੰਕਤੀ ਵਿੱਚ ਧੀਰਜ ਨੂੰ ਕਿਹੜਾ ਕਾਰੀਗਰ ਆਖਿਆ ਹੈ?','gold',
        option('gold','ਸੁਨਿਆਰਾ','ਕਾਰਖ਼ਾਨੇ ਦੀ ਪਹਿਲੀ ਪੰਕਤੀ ਚੇਤੇ ਕਰ।'),
        option('gardener','ਮਾਲੀ','ਮਾਲੀ ਵਿੱਚ ਵੀ ਧੀਰਜ ਹੋ ਸਕਦਾ ਹੈ। ਇੱਥੇ ਕਿਹੜਾ ਕੰਮ ਹੈ?')),
      reflection:'ਤੂੰ ਕੀ ਹੌਲੀ ਤੇ ਧਿਆਨ ਨਾਲ ਕਰਨਾ ਚਾਹੇਂਗਾ?'
    },
    {
      stage:'teen',locale:'en',
      title:'One small difference',
      goal:'Distinguish ਭਉ and ਭਾਉ in two neighbouring lines.',
      misconception:'The similar-looking words must have the same role.',
      scene:'You copy two labels for a display. Your friend thinks you have written the same word twice. One label is for the bellows, the other for a vessel.',
      explanation:'ਭਉ carries a sense of reverent awe here. It is paired with the bellows, alongside the heat of devoted effort. ਭਾਉ is love. Love is the vessel that receives the nectar, ਅੰਮ੍ਰਿਤੁ.',
      exercises:[
        ask('words','Which label goes on the vessel?','love',
          option('awe','ਭਉ','This is the word beside ਖਲਾ. Look for the extra vowel mark.'),
          option('love','ਭਾਉ','Find it right after ਭਾਂਡਾ.')),
        ask('reading','What would get lost if the labels were identical?','roles',
          option('roles','Awe and love have different roles in one picture.','Keep both the sound and the job of each word.'),
          option('none','Only the order of two identical objects.','The lines give us two different objects.'))
      ],
      recall:ask('recall','What is poured into the vessel of love?','nectar',
        option('heat','The heat of effort','Heat belongs to the preceding line.'),
        option('nectar','ਅੰਮ੍ਰਿਤੁ','The image of nectar comes just after ਭਾਉ.')),
      reflection:'Which small detail helped you tell the two words apart?'
    },
    {
      stage:'teen',locale:'hi',
      title:'एक छोटी सी मात्रा',
      goal:'पास की पंक्तियों में ਭਉ और ਭਾਉ का फ़र्क़ देखो।',
      misconception:'एक जैसे दिखने वाले शब्दों का काम एक होगा।',
      scene:'प्रदर्शनी के लिए दो पर्चियाँ लिखीं। दोस्त को लगा तुमने एक ही शब्द दो बार लिखा। एक धौंकनी पर लगनी है, दूसरी बर्तन पर।',
      explanation:'यहाँ ਭਉ में प्रभु के प्रति आदर भरे भय का भाव है। यह धौंकनी के साथ है और पास में तप की गर्मी है। ਭਾਉ प्रेम है। प्रेम वह पात्र है जिसमें अमृत आता है।',
      exercises:[
        ask('words','बर्तन पर कौन सी पर्ची लगेगी?','love',
          option('love','ਭਾਉ','ठीक ਭਾਂਡਾ के बाद देखो।'),
          option('awe','ਭਉ','यह ਖਲਾ के पास है। एक और मात्रा ढूँढ़ो।')),
        ask('reading','दोनों पर्चियाँ एक सी हों तो क्या छूटेगा?','roles',
          option('none','बस एक जैसी चीज़ों का क्रम।','दोनों पंक्तियों की चीज़ें अलग हैं।'),
          option('roles','एक चित्र में आदर भरे भय और प्रेम का काम अलग है।','हर शब्द की ध्वनि और काम दोनों बचाओ।'))
      ],
      recall:ask('recall','प्रेम के पात्र में क्या डाला जाता है?','nectar',
        option('nectar','ਅੰਮ੍ਰਿਤੁ','अमृत का चित्र ਭਾਉ के ठीक बाद आता है।'),
        option('heat','तप की गर्मी','गर्मी पहले की पंक्ति में है।')),
      reflection:'किस छोटे से फ़र्क़ ने दोनों शब्द पहचानने में मदद की?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਇੱਕ ਨਿੱਕੀ ਜਿਹੀ ਮਾਤਰਾ',
      goal:'ਨਾਲ ਦੀਆਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਭਉ ਤੇ ਭਾਉ ਦਾ ਫ਼ਰਕ ਵੇਖ।',
      misconception:'ਇੱਕੋ ਜਿਹੇ ਦਿਸਦੇ ਸ਼ਬਦਾਂ ਦਾ ਕੰਮ ਇੱਕ ਹੋਵੇਗਾ।',
      scene:'ਪ੍ਰਦਰਸ਼ਨੀ ਲਈ ਦੋ ਪਰਚੀਆਂ ਲਿਖੀਆਂ। ਮਿੱਤਰ ਨੂੰ ਲੱਗਿਆ ਤੂੰ ਇੱਕੋ ਸ਼ਬਦ ਦੋ ਵਾਰ ਲਿਖਿਆ। ਇੱਕ ਧੌਂਕਣੀ ਉੱਤੇ ਲਾਉਣੀ ਹੈ, ਦੂਜੀ ਭਾਂਡੇ ਉੱਤੇ।',
      explanation:'ਇੱਥੇ ਭਉ ਵਿੱਚ ਪ੍ਰਭੂ ਲਈ ਸਤਿਕਾਰ ਭਰੇ ਡਰ ਦਾ ਭਾਵ ਹੈ। ਇਹ ਧੌਂਕਣੀ ਨਾਲ ਹੈ ਤੇ ਨੇੜੇ ਹੀ ਤਪ ਦਾ ਸੇਕ ਹੈ। ਭਾਉ ਪਿਆਰ ਹੈ। ਪਿਆਰ ਉਹ ਭਾਂਡਾ ਹੈ ਜਿਹਦੇ ਵਿੱਚ ਅੰਮ੍ਰਿਤ ਆਉਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਭਾਂਡੇ ਉੱਤੇ ਕਿਹੜੀ ਪਰਚੀ ਲੱਗੇਗੀ?','love',
          option('awe','ਭਉ','ਇਹ ਖਲਾ ਦੇ ਕੋਲ ਹੈ। ਇੱਕ ਹੋਰ ਮਾਤਰਾ ਲੱਭ।'),
          option('love','ਭਾਉ','ਐਨ ਭਾਂਡਾ ਮਗਰੋਂ ਵੇਖ।')),
        ask('reading','ਦੋਵੇਂ ਪਰਚੀਆਂ ਇੱਕੋ ਜਿਹੀਆਂ ਹੋਣ ਤਾਂ ਕੀ ਰਹਿ ਜਾਏਗਾ?','roles',
          option('roles','ਇੱਕ ਚਿੱਤਰ ਵਿੱਚ ਸਤਿਕਾਰ ਭਰੇ ਡਰ ਤੇ ਪਿਆਰ ਦਾ ਕੰਮ ਵੱਖਰਾ ਹੈ।','ਹਰ ਸ਼ਬਦ ਦੀ ਧੁਨ ਤੇ ਕੰਮ ਦੋਵੇਂ ਸੰਭਾਲ।'),
          option('none','ਬਸ ਇੱਕੋ ਜਿਹੀਆਂ ਚੀਜ਼ਾਂ ਦੀ ਤਰਤੀਬ।','ਦੋਹਾਂ ਪੰਕਤੀਆਂ ਦੀਆਂ ਚੀਜ਼ਾਂ ਵੱਖਰੀਆਂ ਹਨ।'))
      ],
      recall:ask('recall','ਪਿਆਰ ਦੇ ਭਾਂਡੇ ਵਿੱਚ ਕੀ ਪਾਇਆ ਜਾਂਦਾ ਹੈ?','nectar',
        option('heat','ਤਪ ਦਾ ਸੇਕ','ਸੇਕ ਪਹਿਲਾਂ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਹੈ।'),
        option('nectar','ਅੰਮ੍ਰਿਤੁ','ਅੰਮ੍ਰਿਤ ਦਾ ਚਿੱਤਰ ਭਾਉ ਤੋਂ ਐਨ ਮਗਰੋਂ ਆਉਂਦਾ ਹੈ।')),
      reflection:'ਕਿਹੜੇ ਨਿੱਕੇ ਜਿਹੇ ਫ਼ਰਕ ਨੇ ਦੋਵੇਂ ਸ਼ਬਦ ਪਛਾਣਨ ਵਿੱਚ ਮਦਦ ਕੀਤੀ?'
    },
    {
      stage:'young',locale:'en',
      title:'What leaves this mint?',
      goal:'Read the workshop as an image of inner formation.',
      misconception:'The workshop is a lesson about earning wealth.',
      scene:'You are preparing a guide to a historic mint. One visitor asks whether this pauri describes a valuable coin. Which line would you show next?',
      explanation:'Self-restraint is the workshop and patience the goldsmith. Understanding is the anvil, wisdom a tool. Then the true mint appears. What takes shape here is Shabad, the Guru’s Word. Listen for the language of shaping from pauri thirty-six.',
      exercises:[
        ask('words','Which words identify what is shaped?','word',
          option('word','ਘੜੀਐ ਸਬਦੁ','The act of shaping is joined to Shabad.'),
          option('place','ਸਚੀ ਟਕਸਾਲ','This names the true mint.')),
        ask('reading','What clue is already present before the mint is named?','inner',
          option('metal','The cost of the metal is listed.','Read the opening pairs again. Where is a price?'),
          option('inner','The work already involves patience and understanding.','Inner qualities carry the workshop image.'))
      ],
      recall:ask('recall','Which earlier idea returns with ਘੜੀਐ?','shape',
        option('shape','The shaping of awareness in Saram Khand.','The same verb led into ਸੁਰਤਿ there.'),
        option('rank','The many ranks of singers.','That passage kept returning to singing.')),
      reflection:'Which part of this workshop would you most want to remember at work?'
    },
    {
      stage:'young',locale:'hi',
      title:'इस टकसाल में क्या बनेगा?',
      goal:'कारख़ाने में भीतर की गढ़ाई का चित्र पढ़ें।',
      misconception:'यह धन कमाने की सीख है।',
      scene:'पुरानी टकसाल दिखाते समय किसी ने पूछा कि क्या पउड़ी में किसी क़ीमती सिक्के का वर्णन है। आगे कौन सी पंक्ति दिखाएँगे?',
      explanation:'संयम कारख़ाना है और धीरज सुनार। मति निहाई है और ज्ञान औज़ार। फिर सच्ची टकसाल आती है। यहाँ शबद यानी गुरु की बाणी गढ़ी जाती है। छत्तीसवीं पउड़ी के गढ़ने वाले बोल याद करें।',
      exercises:[
        ask('words','किन शब्दों से पता चलता है कि क्या गढ़ा जाता है?','word',
          option('place','ਸਚੀ ਟਕਸਾਲ','यह सच्ची टकसाल का नाम है।'),
          option('word','ਘੜੀਐ ਸਬਦੁ','गढ़ने की बात शबद से जुड़ी है।')),
        ask('reading','टकसाल का नाम आने से पहले क्या संकेत मिला?','inner',
          option('inner','काम में पहले से धीरज और समझ हैं।','भीतर के गुणों से कारख़ाने का चित्र बना है।'),
          option('metal','धातु का दाम लिखा है।','पहली जोड़ियाँ फिर पढ़ें। दाम कहाँ है?'))
      ],
      recall:ask('recall','ਘੜੀਐ सुनकर कौन सी पुरानी बात याद आती है?','shape',
        option('rank','कई तरह के गायक।','वहाँ गाने की बात बार-बार आई।'),
        option('shape','सरम खंड में सुरति का गढ़ा जाना।','वहाँ इसी शब्द के बाद ਸੁਰਤਿ आया।')),
      reflection:'अपने काम में इस कारख़ाने का कौन सा हिस्सा याद रखना चाहेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਇਸ ਟਕਸਾਲ ਵਿੱਚ ਕੀ ਬਣੇਗਾ?',
      goal:'ਕਾਰਖ਼ਾਨੇ ਵਿੱਚ ਅੰਦਰਲੀ ਘਾੜਤ ਦਾ ਚਿੱਤਰ ਪੜ੍ਹੋ।',
      misconception:'ਇਹ ਧਨ ਕਮਾਉਣ ਦੀ ਸਿੱਖਿਆ ਹੈ।',
      scene:'ਪੁਰਾਣੀ ਟਕਸਾਲ ਵਿਖਾਉਂਦਿਆਂ ਕਿਸੇ ਪੁੱਛਿਆ ਕਿ ਕੀ ਪਉੜੀ ਵਿੱਚ ਕਿਸੇ ਕੀਮਤੀ ਸਿੱਕੇ ਦਾ ਵਰਣਨ ਹੈ। ਅੱਗੇ ਕਿਹੜੀ ਪੰਕਤੀ ਵਿਖਾਓਗੇ?',
      explanation:'ਸੰਜਮ ਕਾਰਖ਼ਾਨਾ ਹੈ ਤੇ ਧੀਰਜ ਸੁਨਿਆਰਾ। ਮੱਤ ਅਹਿਰਣ ਹੈ ਤੇ ਗਿਆਨ ਸੰਦ। ਫੇਰ ਸੱਚੀ ਟਕਸਾਲ ਆਉਂਦੀ ਹੈ। ਇੱਥੇ ਸ਼ਬਦ ਯਾਨੀ ਗੁਰੂ ਦੀ ਬਾਣੀ ਘੜੀ ਜਾਂਦੀ ਹੈ। ਛੱਤੀਵੀਂ ਪਉੜੀ ਦੇ ਘੜਨ ਵਾਲੇ ਬੋਲ ਚੇਤੇ ਕਰੋ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਕੀ ਘੜਿਆ ਜਾਂਦਾ ਹੈ?','word',
          option('word','ਘੜੀਐ ਸਬਦੁ','ਘੜਨ ਦੀ ਗੱਲ ਸ਼ਬਦ ਨਾਲ ਜੁੜੀ ਹੈ।'),
          option('place','ਸਚੀ ਟਕਸਾਲ','ਇਹ ਸੱਚੀ ਟਕਸਾਲ ਦਾ ਨਾਂ ਹੈ।')),
        ask('reading','ਟਕਸਾਲ ਦਾ ਨਾਂ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਸੰਕੇਤ ਮਿਲਿਆ?','inner',
          option('metal','ਧਾਤ ਦਾ ਮੁੱਲ ਲਿਖਿਆ ਹੈ।','ਪਹਿਲੀਆਂ ਜੋੜੀਆਂ ਫੇਰ ਪੜ੍ਹੋ। ਮੁੱਲ ਕਿੱਥੇ ਹੈ?'),
          option('inner','ਕੰਮ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ ਧੀਰਜ ਤੇ ਸਮਝ ਹਨ।','ਅੰਦਰਲੇ ਗੁਣਾਂ ਨਾਲ ਕਾਰਖ਼ਾਨੇ ਦਾ ਚਿੱਤਰ ਬਣਿਆ ਹੈ।'))
      ],
      recall:ask('recall','ਘੜੀਐ ਨਾਲ ਪਹਿਲਾਂ ਦੀ ਕਿਹੜੀ ਗੱਲ ਮੁੜਦੀ ਹੈ?','shape',
        option('shape','ਸਰਮ ਖੰਡ ਵਿੱਚ ਸੁਰਤ ਦਾ ਘੜਿਆ ਜਾਣਾ।','ਉੱਥੇ ਇਸੇ ਸ਼ਬਦ ਮਗਰੋਂ ਸੁਰਤਿ ਆਇਆ।'),
        option('rank','ਕਈ ਤਰ੍ਹਾਂ ਦੇ ਗਾਇਕ।','ਉੱਥੇ ਗਾਉਣ ਦੀ ਗੱਲ ਵਾਰ-ਵਾਰ ਆਈ।')),
      reflection:'ਆਪਣੇ ਕੰਮ ਵਿੱਚ ਇਸ ਕਾਰਖ਼ਾਨੇ ਦਾ ਕਿਹੜਾ ਹਿੱਸਾ ਚੇਤੇ ਰੱਖਣਾ ਚਾਹੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'After all the work',
      goal:'Hold the labour of the mint and the closing lines on grace together.',
      misconception:'Enough discipline makes grace a payment due to me.',
      scene:'Your calendar records months of steady practice. On a hard morning you find yourself asking what all those days should have earned you.',
      explanation:'The workshop gives patience, understanding and love real work to do. Read two lines beyond the true mint. Even the ability to do this work comes with the gracious glance. The pauri closes in the joy of grace.',
      exercises:[
        ask('words','Which phrase links grace to doing the work?','work',
          option('mint','ਘੜੀਐ ਸਬਦੁ ਸਚੀ ਟਕਸਾਲ','The mint has just come into focus. Read on.'),
          option('work','ਜਿਨ ਕਉ ਨਦਰਿ ਕਰਮੁ ਤਿਨ ਕਾਰ','Notice how ਨਦਰਿ and ਕਾਰ share a line.')),
        ask('reading','How does the ending change the calendar question?','grace',
          option('grace','The capacity to practise may itself be a gift.','The image of real labour remains. Grace also enters the work.'),
          option('days','A longer record obliges the Giver to pay.','The ending offers no exchange rate between days and grace.'))
      ],
      recall:ask('recall','What word returns in both final lines?','glance',
        option('love','ਭਾਉ','Love was the vessel earlier.'),
        option('glance','ਨਦਰਿ','The glance of grace carries into the close.')),
      reflection:'When have you felt grateful simply to be able to practise?'
    },
    {
      stage:'adult',locale:'hi',
      title:'इतनी मेहनत के बाद',
      goal:'टकसाल की मेहनत और अंत की कृपा को साथ पढ़ें।',
      misconception:'काफ़ी नेम निभाऊँ तो कृपा मेरी बकाया मज़दूरी है।',
      scene:'कैलेंडर पर महीनों के नेम का हिसाब है। एक कठिन सुबह मन में आता है कि इतने दिनों की कमाई में क्या मिलना चाहिए था।',
      explanation:'कारख़ाने में धीरज, समझ और प्रेम का अपना काम है। सच्ची टकसाल से दो पंक्तियाँ आगे पढ़ें। यह काम कर पाना भी मेहर की नज़र से जुड़ा है। अंत में कृपा से निहाल होने की बात है।',
      exercises:[
        ask('words','कौन से बोल कृपा को काम से जोड़ते हैं?','work',
          option('work','ਜਿਨ ਕਉ ਨਦਰਿ ਕਰਮੁ ਤਿਨ ਕਾਰ','ਨਦਰਿ और ਕਾਰ एक पंक्ति में देखें।'),
          option('mint','ਘੜੀਐ ਸਬਦੁ ਸਚੀ ਟਕਸਾਲ','अभी टकसाल सामने आई है। आगे पढ़ें।')),
        ask('reading','अंत से कैलेंडर वाला सवाल कैसे बदलता है?','grace',
          option('days','इतने दिन नेम निभाया तो दाता को फल देना ही होगा।','अंत में दिनों और कृपा का कोई भाव तय नहीं।'),
          option('grace','अभ्यास कर पाना ही एक दात हो सकती है।','मेहनत का चित्र बना है। कृपा भी काम में जुड़ती है।'))
      ],
      recall:ask('recall','अंतिम दोनों पंक्तियों में कौन सा शब्द लौटता है?','glance',
        option('glance','ਨਦਰਿ','मेहर की नज़र अंत तक आती है।'),
        option('love','ਭਾਉ','प्रेम पहले पात्र था।')),
      reflection:'कब केवल अभ्यास कर पाने का शुक्र महसूस हुआ?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਏਨੀ ਮਿਹਨਤ ਮਗਰੋਂ',
      goal:'ਟਕਸਾਲ ਦੀ ਮਿਹਨਤ ਤੇ ਅਖ਼ੀਰ ਦੀ ਮਿਹਰ ਇਕੱਠੀਆਂ ਪੜ੍ਹੋ।',
      misconception:'ਬਥੇਰਾ ਨੇਮ ਨਿਭਾਵਾਂ ਤਾਂ ਮਿਹਰ ਮੇਰੀ ਬਕਾਇਆ ਮਜ਼ਦੂਰੀ ਹੈ।',
      scene:'ਕੈਲੰਡਰ ਉੱਤੇ ਮਹੀਨਿਆਂ ਦੇ ਨੇਮ ਦਾ ਹਿਸਾਬ ਹੈ। ਇੱਕ ਔਖੀ ਸਵੇਰ ਮਨ ਵਿੱਚ ਆਉਂਦਾ ਹੈ ਕਿ ਇੰਨੇ ਦਿਨਾਂ ਦੀ ਕਮਾਈ ਵਿੱਚ ਕੀ ਮਿਲਣਾ ਚਾਹੀਦਾ ਸੀ।',
      explanation:'ਕਾਰਖ਼ਾਨੇ ਵਿੱਚ ਧੀਰਜ, ਸਮਝ ਤੇ ਪਿਆਰ ਦਾ ਆਪਣਾ ਕੰਮ ਹੈ। ਸੱਚੀ ਟਕਸਾਲ ਤੋਂ ਦੋ ਪੰਕਤੀਆਂ ਅੱਗੇ ਪੜ੍ਹੋ। ਇਹ ਕੰਮ ਕਰ ਸਕਣਾ ਵੀ ਮਿਹਰ ਦੀ ਨਜ਼ਰ ਨਾਲ ਜੁੜਿਆ ਹੈ। ਅਖ਼ੀਰ ਉੱਤੇ ਮਿਹਰ ਨਾਲ ਨਿਹਾਲ ਹੋਣ ਦੀ ਗੱਲ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਬੋਲ ਮਿਹਰ ਨੂੰ ਕੰਮ ਨਾਲ ਜੋੜਦੇ ਹਨ?','work',
          option('mint','ਘੜੀਐ ਸਬਦੁ ਸਚੀ ਟਕਸਾਲ','ਅਜੇ ਟਕਸਾਲ ਸਾਹਮਣੇ ਆਈ ਹੈ। ਅੱਗੇ ਪੜ੍ਹੋ।'),
          option('work','ਜਿਨ ਕਉ ਨਦਰਿ ਕਰਮੁ ਤਿਨ ਕਾਰ','ਨਦਰਿ ਤੇ ਕਾਰ ਇੱਕ ਪੰਕਤੀ ਵਿੱਚ ਵੇਖੋ।')),
        ask('reading','ਅਖ਼ੀਰ ਤੋਂ ਕੈਲੰਡਰ ਵਾਲਾ ਸਵਾਲ ਕਿਵੇਂ ਬਦਲਦਾ ਹੈ?','grace',
          option('grace','ਅਭਿਆਸ ਕਰ ਸਕਣਾ ਆਪ ਇੱਕ ਦਾਤ ਹੋ ਸਕਦੀ ਹੈ।','ਮਿਹਨਤ ਦਾ ਚਿੱਤਰ ਕਾਇਮ ਹੈ। ਮਿਹਰ ਵੀ ਕੰਮ ਵਿੱਚ ਜੁੜਦੀ ਹੈ।'),
          option('days','ਏਨੇ ਦਿਨ ਨੇਮ ਨਿਭਾਇਆ ਤਾਂ ਦਾਤੇ ਨੂੰ ਫਲ ਦੇਣਾ ਹੀ ਪਵੇਗਾ।','ਅਖ਼ੀਰ ਵਿੱਚ ਦਿਨਾਂ ਤੇ ਮਿਹਰ ਦਾ ਕੋਈ ਭਾਅ ਨਹੀਂ ਮਿੱਥਿਆ।'))
      ],
      recall:ask('recall','ਅਖ਼ੀਰਲੀਆਂ ਦੋਹਾਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਕਿਹੜਾ ਸ਼ਬਦ ਮੁੜਦਾ ਹੈ?','glance',
        option('love','ਭਾਉ','ਪਿਆਰ ਪਹਿਲਾਂ ਭਾਂਡਾ ਸੀ।'),
        option('glance','ਨਦਰਿ','ਮਿਹਰ ਦੀ ਨਜ਼ਰ ਅਖ਼ੀਰ ਤੱਕ ਆਉਂਦੀ ਹੈ।')),
      reflection:'ਕਦੋਂ ਸਿਰਫ਼ ਅਭਿਆਸ ਕਰ ਸਕਣ ਦਾ ਸ਼ੁਕਰ ਮਹਿਸੂਸ ਹੋਇਆ?'
    }
  ]
};
