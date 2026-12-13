import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const praise:Objective = {
  id:'japji.7', order:7, passageId:'japji.7',
  lineIds:['jp.054','jp.055','jp.056','jp.057','jp.058','jp.059','jp.060'],
  author:'Guru Nanak Dev Ji', ang:2, prerequisites:['japji.6'],
  quote:`ਜੇ ਜੁਗ ਚਾਰੇ ਆਰਜਾ ਹੋਰ ਦਸੂਣੀ ਹੋਇ ॥
ਨਵਾ ਖੰਡਾ ਵਿਚਿ ਜਾਣੀਐ ਨਾਲਿ ਚਲੈ ਸਭੁ ਕੋਇ ॥
ਚੰਗਾ ਨਾਉ ਰਖਾਇ ਕੈ ਜਸੁ ਕੀਰਤਿ ਜਗਿ ਲੇਇ ॥
ਜੇ ਤਿਸੁ ਨਦਰਿ ਨ ਆਵਈ ਤ ਵਾਤ ਨ ਪੁਛੈ ਕੇ ॥
ਕੀਟਾ ਅੰਦਰਿ ਕੀਟੁ ਕਰਿ ਦੋਸੀ ਦੋਸੁ ਧਰੇ ॥
ਨਾਨਕ ਨਿਰਗੁਣਿ ਗੁਣੁ ਕਰੇ ਗੁਣਵੰਤਿਆ ਗੁਣੁ ਦੇ ॥
ਤੇਹਾ ਕੋਇ ਨ ਸੁਝਈ ਜਿ ਤਿਸੁ ਗੁਣੁ ਕੋਇ ਕਰੇ ॥੭॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'Your name on every wall',
      goal:'Tell being famous apart from receiving good qualities.',
      misconception:'Only people whose names are known can grow in goodness.',
      scene:'Your picture is on the classroom wall. Imagine it on every wall at school. Now imagine everyone in the world knows your name! Would that make it easier to be patient?',
      explanation:'Guru Nanak Dev Ji imagines someone famous everywhere. The whole world could praise them. Praise is different from the kindness of the One, called grace. The One gives good qualities even where they seem to be missing.',
      exercises:[
        ask('words','Which words could go under a picture of someone with a good name?','name',
          option('name','ਚੰਗਾ ਨਾਉ','A good name. Listen for what happens even if the whole world knows it.'),
          option('age','ਜੁਗ ਚਾਰੇ','These words are about a very long time. Look for ਨਾਉ.')),
        ask('reading','Can someone whose picture is never on the wall grow in kindness?','yes',
          option('later','They need a turn on the wall first.','It’s nice to be noticed. Does the line about giving good qualities ask for a picture?'),
          option('yes','Yes. The One can give good qualities to them too.','Being known by everyone is different from growing in goodness.'))
      ],
      recall:ask('recall','A quiet helper tidies the paints. Nobody claps. What could applause tell you?','notice',
        option('notice','Whether anyone showed they noticed.','The help still mattered. Claps tell us about the people watching.'),
        option('kind','Exactly how kind the helper was.','Think of the help that nobody saw. Could claps count that?')),
      reflection:'What good thing did you notice someone doing quietly?'
    },
    {
      stage:'child',locale:'hi',
      title:'हर दीवार पर तुम्हारा नाम',
      goal:'मशहूर होने और अच्छे गुण मिलने का फ़र्क़ समझो।',
      misconception:'जिसका नाम सब जानते हैं बस वही अच्छाई सीख सकता है।',
      scene:'क्लास की दीवार पर तुम्हारी तस्वीर लगी है। सोचो, स्कूल की हर दीवार पर लग गई। अब पूरी दुनिया तुम्हारा नाम जानती है! क्या इससे धीरज रखना आसान हो जाएगा?',
      explanation:'गुरु नानक देव जी ऐसे व्यक्ति की बात करते हैं जो हर जगह मशहूर हो। पूरी दुनिया उसकी तारीफ़ कर सकती है। लोगों की तारीफ़ और करतार की मेहर यानी कृपा अलग बातें हैं। जहाँ अच्छे गुण कम हैं वहाँ भी वह गुण देता है।',
      exercises:[
        ask('words','जिसका नाम अच्छा हो उसकी तस्वीर के नीचे कौन से शब्द लिख सकते हो?','name',
          option('age','ਜੁਗ ਚਾਰੇ','ये बहुत लंबे समय की बात करते हैं। ਨਾਉ ढूँढ़ो।'),
          option('name','ਚੰਗਾ ਨਾਉ','अच्छा नाम। सुनो कि पूरी दुनिया उसे जाने तब भी आगे क्या होता है।')),
        ask('reading','जिसकी तस्वीर कभी दीवार पर नहीं लगी क्या उसमें भी दया बढ़ सकती है?','yes',
          option('yes','हाँ। करतार उसे भी अच्छे गुण दे सकता है।','सबको तुम्हारा नाम पता होना और अच्छाई बढ़ना अलग बातें हैं।'),
          option('later','पहले दीवार पर उसकी बारी आनी चाहिए।','किसी का ध्यान जाना अच्छा लगता है। गुण देने वाली पंक्ति में तस्वीर माँगी है क्या?'))
      ],
      recall:ask('recall','किसी ने चुपचाप रंग समेटे। किसी ने ताली नहीं बजाई। तालियों से क्या पता चलता है?','notice',
        option('kind','मदद करने वाले में कितनी दया थी।','जो मदद किसी ने देखी ही नहीं उसे तालियाँ कैसे गिनेंगी?'),
        option('notice','क्या किसी ने ध्यान देकर शाबाशी दी।','मदद फिर भी काम आई। ताली से देखने वालों का पता चलता है।')),
      reflection:'किसी को चुपचाप कौन सा अच्छा काम करते देखा?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਹਰ ਕੰਧ ਉੱਤੇ ਤੇਰਾ ਨਾਂ',
      goal:'ਮਸ਼ਹੂਰ ਹੋਣ ਤੇ ਚੰਗੇ ਗੁਣ ਮਿਲਣ ਦਾ ਫ਼ਰਕ ਸਮਝੋ।',
      misconception:'ਜਿਹਦਾ ਨਾਂ ਸਾਰੇ ਜਾਣਦੇ ਹਨ ਬਸ ਉਹੀ ਚੰਗਿਆਈ ਸਿੱਖ ਸਕਦਾ ਹੈ।',
      scene:'ਜਮਾਤ ਦੀ ਕੰਧ ਉੱਤੇ ਤੇਰੀ ਤਸਵੀਰ ਲੱਗੀ ਹੈ। ਸੋਚ ਸਕੂਲ ਦੀ ਹਰ ਕੰਧ ਉੱਤੇ ਲੱਗ ਗਈ। ਹੁਣ ਸਾਰੀ ਦੁਨੀਆ ਤੇਰਾ ਨਾਂ ਜਾਣਦੀ ਹੈ! ਕੀ ਇਸ ਨਾਲ ਧੀਰਜ ਰੱਖਣਾ ਸੌਖਾ ਹੋ ਜਾਵੇਗਾ?',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਅਜਿਹੇ ਬੰਦੇ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਹਰ ਥਾਂ ਮਸ਼ਹੂਰ ਹੋਵੇ। ਸਾਰੀ ਦੁਨੀਆ ਉਹਦੀ ਸਿਫ਼ਤ ਕਰ ਸਕਦੀ ਹੈ। ਲੋਕਾਂ ਦੀ ਵਡਿਆਈ ਤੇ ਕਰਤਾਰ ਦੀ ਮਿਹਰ ਵੱਖਰੀਆਂ ਗੱਲਾਂ ਹਨ। ਜਿੱਥੇ ਚੰਗੇ ਗੁਣ ਘੱਟ ਹਨ ਉੱਥੇ ਵੀ ਉਹ ਗੁਣ ਦਿੰਦਾ ਹੈ।',
      exercises:[
        ask('words','ਜਿਹਦਾ ਨਾਂ ਚੰਗਾ ਹੋਵੇ ਉਹਦੀ ਤਸਵੀਰ ਹੇਠ ਕਿਹੜੇ ਸ਼ਬਦ ਲਿਖ ਸਕਦਾ ਹੈਂ?','name',
          option('name','ਚੰਗਾ ਨਾਉ','ਚੰਗਾ ਨਾਂ। ਸੁਣ ਕਿ ਸਾਰੀ ਦੁਨੀਆ ਉਹਨੂੰ ਜਾਣੇ ਤਾਂ ਵੀ ਅੱਗੇ ਕੀ ਹੁੰਦਾ ਹੈ।'),
          option('age','ਜੁਗ ਚਾਰੇ','ਇਹ ਬੜੇ ਲੰਮੇ ਸਮੇਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਨਾਉ ਲੱਭ।')),
        ask('reading','ਜਿਹਦੀ ਤਸਵੀਰ ਕਦੇ ਕੰਧ ਉੱਤੇ ਨਹੀਂ ਲੱਗੀ ਕੀ ਉਹਦੇ ਵਿੱਚ ਵੀ ਦਇਆ ਵਧ ਸਕਦੀ ਹੈ?','yes',
          option('later','ਪਹਿਲਾਂ ਕੰਧ ਉੱਤੇ ਉਹਦੀ ਵਾਰੀ ਆਉਣੀ ਚਾਹੀਦੀ ਹੈ।','ਕਿਸੇ ਦਾ ਧਿਆਨ ਜਾਣਾ ਚੰਗਾ ਲੱਗਦਾ ਹੈ। ਗੁਣ ਦੇਣ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਤਸਵੀਰ ਮੰਗੀ ਹੈ?'),
          option('yes','ਹਾਂ। ਕਰਤਾਰ ਉਹਨੂੰ ਵੀ ਚੰਗੇ ਗੁਣ ਦੇ ਸਕਦਾ ਹੈ।','ਸਾਰਿਆਂ ਨੂੰ ਤੇਰਾ ਨਾਂ ਪਤਾ ਹੋਣਾ ਤੇ ਚੰਗਿਆਈ ਵਧਣੀ ਵੱਖਰੀਆਂ ਗੱਲਾਂ ਹਨ।'))
      ],
      recall:ask('recall','ਕਿਸੇ ਨੇ ਚੁੱਪ ਕਰ ਕੇ ਰੰਗ ਸਮੇਟੇ। ਕਿਸੇ ਤਾੜੀ ਨਹੀਂ ਮਾਰੀ। ਤਾੜੀਆਂ ਤੋਂ ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?','notice',
        option('notice','ਕੀ ਕਿਸੇ ਨੇ ਧਿਆਨ ਦੇ ਕੇ ਸ਼ਾਬਾਸ਼ ਦਿੱਤੀ।','ਮਦਦ ਫੇਰ ਵੀ ਕੰਮ ਆਈ। ਤਾੜੀ ਤੋਂ ਵੇਖਣ ਵਾਲਿਆਂ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।'),
        option('kind','ਮਦਦ ਕਰਨ ਵਾਲੇ ਵਿੱਚ ਕਿੰਨੀ ਦਇਆ ਸੀ।','ਜਿਹੜੀ ਮਦਦ ਕਿਸੇ ਵੇਖੀ ਹੀ ਨਹੀਂ ਉਹਨੂੰ ਤਾੜੀਆਂ ਕਿਵੇਂ ਗਿਣਨਗੀਆਂ?')),
      reflection:'ਤੂੰ ਕਿਸੇ ਨੂੰ ਚੁੱਪ ਕਰ ਕੇ ਕਿਹੜਾ ਚੰਗਾ ਕੰਮ ਕਰਦਿਆਂ ਵੇਖਿਆ?'
    },
    {
      stage:'teen',locale:'en',
      title:'A million views by lunchtime',
      goal:'Spot the turn from a worldwide reputation to the question of grace.',
      misconception:'If enough people approve of me, that proves my spiritual worth.',
      scene:'A video of your trick shot takes off overnight. A million views by lunch. A friend jokes, “You’ve made it. There’s nothing left to wish for.” You refresh the number once more.',
      explanation:'In pauri seven Guru Nanak Dev Ji imagines an immense lifespan and a name known around the world. A second ਜੇ changes the question. Can even that much admiration stand in for ਨਦਰਿ, the gracious glance of the One?',
      exercises:[
        ask('words','Find the second ਜੇ (“if”). What follows it?','grace',
          option('time','ਜੁਗ ਚਾਰੇ ਆਰਜਾ','That follows the first ਜੇ. Look beyond the lines about fame.'),
          option('grace','ਤਿਸੁ ਨਦਰਿ ਨ ਆਵਈ','The focus shifts from everyone looking at you to the question of grace.')),
        ask('application','What can the view count really tell you?','reach',
          option('reach','The clip reached a lot of people. I can enjoy that and still have growing to do.','A number can tell you how far a clip travelled. Grace and good qualities have a different place in the pauri.'),
          option('proof','The number proves that my choices deserve everyone’s trust.','A great shot takes practice. Trust in your choices takes more than views.'),
          option('delete','If fame is limited, I can only learn by deleting the clip.','Taking the clip down is your choice. The question is what you think its popularity proves.'))
      ],
      recall:ask('recall','A new student says they aren’t good at anything yet. What does ਗੁਣੁ ਕਰੇ invite you to consider?','grow',
        option('rank','First find out where they rank in the class.','A rank measures one kind of result. The ending looks beyond existing strengths.'),
        option('grow','Good qualities can grow where they are hard to see today.','The closing lines speak of the One giving qualities even where they are absent.')),
      reflection:'What would you still enjoy practising if the view counter disappeared?'
    },
    {
      stage:'teen',locale:'hi',
      title:'दोपहर तक दस लाख बार',
      goal:'दुनिया में नाम होने से कृपा के सवाल तक का मोड़ पहचानो।',
      misconception:'बहुत लोग पसंद करें तो मेरी आत्मिक योग्यता साबित हो गई।',
      scene:'तुम्हारे अनोखे शॉट का वीडियो रातोंरात फैल गया। दोपहर तक दस लाख बार देखा गया। दोस्त हँसा, “बस, अब क्या चाहिए!” तुमने एक बार फिर गिनती देखी।',
      explanation:'सातवीं पौड़ी में गुरु नानक देव जी बहुत लंबी उम्र और दुनिया भर में नाम होने की कल्पना कराते हैं। दूसरा ਜੇ सवाल बदलता है। क्या इतनी तारीफ़ भी ਨਦਰਿ यानी करतार की मेहर भरी नज़र की जगह ले सकती है?',
      exercises:[
        ask('words','दूसरा ਜੇ (“अगर”) ढूँढ़ो। उसके बाद क्या है?','grace',
          option('grace','ਤਿਸੁ ਨਦਰਿ ਨ ਆਵਈ','ध्यान सबकी नज़र से हटकर कृपा के सवाल पर आ गया।'),
          option('time','ਜੁਗ ਚਾਰੇ ਆਰਜਾ','यह पहले ਜੇ के बाद है। नाम वाली पंक्तियों के आगे देखो।')),
        ask('application','वीडियो की गिनती से असल में क्या पता चलता है?','reach',
          option('proof','अब साबित है कि मेरे फ़ैसलों पर सबको भरोसा करना चाहिए।','अच्छे शॉट में अभ्यास लगा। फ़ैसलों पर भरोसे के लिए गिनती से ज़्यादा चाहिए।'),
          option('reach','वीडियो बहुत लोगों तक गया। इसकी ख़ुशी और आगे सीखने की जगह दोनों हैं।','गिनती पहुँच बताती है। पौड़ी में कृपा और गुणों की जगह अलग है।'),
          option('delete','शोहरत की सीमा है तो वीडियो मिटाकर ही कुछ सीख पाऊँगा।','वीडियो हटाना तुम्हारी मर्ज़ी है। सवाल यह है कि उसकी लोकप्रियता क्या साबित करती है।'))
      ],
      recall:ask('recall','नया साथी कहता है कि उसे अभी कुछ भी अच्छा नहीं आता। ਗੁਣੁ ਕਰੇ से क्या याद आता है?','grow',
        option('grow','जहाँ आज गुण दिखना मुश्किल है, वहाँ भी गुण बढ़ सकते हैं।','अंत में उस करतार की बात है जो गुण न होने पर भी गुण देता है।'),
        option('rank','पहले देखें कि वह क्लास में किस नंबर पर है।','नंबर एक तरह का नतीजा है। अंत में नज़र आज के गुणों से आगे जाती है।')),
      reflection:'अगर गिनती दिखना बंद हो जाए तो भी किसका अभ्यास करने में मज़ा आएगा?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਦੁਪਹਿਰ ਤੱਕ ਦਸ ਲੱਖ ਵਾਰ',
      goal:'ਦੁਨੀਆ ਵਿੱਚ ਨਾਂ ਹੋਣ ਤੋਂ ਮਿਹਰ ਦੇ ਸਵਾਲ ਤੱਕ ਦਾ ਮੋੜ ਪਛਾਣੋ।',
      misconception:'ਬਹੁਤੇ ਲੋਕ ਪਸੰਦ ਕਰਨ ਤਾਂ ਮੇਰੀ ਆਤਮਕ ਯੋਗਤਾ ਸਾਬਤ ਹੋ ਗਈ।',
      scene:'ਤੇਰੇ ਅਨੋਖੇ ਸ਼ਾਟ ਦੀ ਵੀਡੀਓ ਰਾਤੋ-ਰਾਤ ਫੈਲ ਗਈ। ਦੁਪਹਿਰ ਤੱਕ ਦਸ ਲੱਖ ਵਾਰ ਵੇਖੀ ਗਈ। ਦੋਸਤ ਹੱਸਿਆ, “ਬਸ, ਹੁਣ ਕੀ ਚਾਹੀਦਾ!” ਤੂੰ ਇੱਕ ਵਾਰ ਫੇਰ ਗਿਣਤੀ ਵੇਖੀ।',
      explanation:'ਸੱਤਵੀਂ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਬੜੀ ਲੰਮੀ ਉਮਰ ਤੇ ਦੁਨੀਆ ਭਰ ਵਿੱਚ ਨਾਂ ਹੋਣ ਦੀ ਕਲਪਨਾ ਕਰਾਉਂਦੇ ਹਨ। ਦੂਜਾ ਜੇ ਸਵਾਲ ਬਦਲਦਾ ਹੈ। ਕੀ ਏਨੀ ਸਿਫ਼ਤ ਵੀ ਨਦਰਿ ਭਾਵ ਕਰਤਾਰ ਦੀ ਮਿਹਰ ਭਰੀ ਨਜ਼ਰ ਦੀ ਥਾਂ ਲੈ ਸਕਦੀ ਹੈ?',
      exercises:[
        ask('words','ਦੂਜਾ ਜੇ ਲੱਭ। ਉਸ ਤੋਂ ਅੱਗੇ ਕੀ ਹੈ?','grace',
          option('time','ਜੁਗ ਚਾਰੇ ਆਰਜਾ','ਇਹ ਪਹਿਲੇ ਜੇ ਤੋਂ ਅੱਗੇ ਹੈ। ਨਾਂ ਵਾਲੀਆਂ ਪੰਕਤੀਆਂ ਤੋਂ ਅੱਗੇ ਵੇਖ।'),
          option('grace','ਤਿਸੁ ਨਦਰਿ ਨ ਆਵਈ','ਧਿਆਨ ਸਾਰਿਆਂ ਦੀ ਨਜ਼ਰ ਤੋਂ ਹਟ ਕੇ ਮਿਹਰ ਦੇ ਸਵਾਲ ਉੱਤੇ ਆ ਗਿਆ।')),
        ask('application','ਵੀਡੀਓ ਦੀ ਗਿਣਤੀ ਤੋਂ ਅਸਲ ਵਿੱਚ ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?','reach',
          option('delete','ਮਸ਼ਹੂਰੀ ਦੀ ਹੱਦ ਹੈ ਤਾਂ ਵੀਡੀਓ ਮਿਟਾ ਕੇ ਹੀ ਕੁਝ ਸਿੱਖ ਸਕਾਂਗਾ।','ਵੀਡੀਓ ਹਟਾਉਣੀ ਤੇਰੀ ਮਰਜ਼ੀ ਹੈ। ਸਵਾਲ ਹੈ ਕਿ ਉਹਦੀ ਮਸ਼ਹੂਰੀ ਕੀ ਸਾਬਤ ਕਰਦੀ ਹੈ।'),
          option('proof','ਹੁਣ ਸਾਬਤ ਹੈ ਕਿ ਮੇਰੇ ਫ਼ੈਸਲਿਆਂ ਉੱਤੇ ਸਾਰਿਆਂ ਨੂੰ ਭਰੋਸਾ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ।','ਚੰਗੇ ਸ਼ਾਟ ਲਈ ਅਭਿਆਸ ਲੱਗਾ। ਫ਼ੈਸਲਿਆਂ ਉੱਤੇ ਭਰੋਸੇ ਲਈ ਗਿਣਤੀ ਤੋਂ ਵੱਧ ਚਾਹੀਦਾ ਹੈ।'),
          option('reach','ਵੀਡੀਓ ਬਹੁਤ ਲੋਕਾਂ ਤੱਕ ਗਈ। ਇਹਦੀ ਖ਼ੁਸ਼ੀ ਤੇ ਅੱਗੇ ਸਿੱਖਣ ਦੀ ਥਾਂ ਦੋਵੇਂ ਹਨ।','ਗਿਣਤੀ ਪਹੁੰਚ ਦੱਸਦੀ ਹੈ। ਪਉੜੀ ਵਿੱਚ ਮਿਹਰ ਤੇ ਗੁਣਾਂ ਦੀ ਥਾਂ ਵੱਖਰੀ ਹੈ।'))
      ],
      recall:ask('recall','ਨਵਾਂ ਸਾਥੀ ਆਖਦਾ ਹੈ ਕਿ ਉਹਨੂੰ ਅਜੇ ਕੁਝ ਵੀ ਚੰਗੀ ਤਰ੍ਹਾਂ ਨਹੀਂ ਆਉਂਦਾ। ਗੁਣੁ ਕਰੇ ਤੋਂ ਕੀ ਚੇਤੇ ਆਉਂਦਾ ਹੈ?','grow',
        option('rank','ਪਹਿਲਾਂ ਵੇਖੀਏ ਕਿ ਉਹ ਜਮਾਤ ਵਿੱਚ ਕਿੰਨਵੇਂ ਨੰਬਰ ਉੱਤੇ ਹੈ।','ਨੰਬਰ ਇੱਕ ਤਰ੍ਹਾਂ ਦਾ ਨਤੀਜਾ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ਨਜ਼ਰ ਅੱਜ ਦੇ ਗੁਣਾਂ ਤੋਂ ਅੱਗੇ ਜਾਂਦੀ ਹੈ।'),
        option('grow','ਜਿੱਥੇ ਅੱਜ ਗੁਣ ਦਿੱਸਣੇ ਔਖੇ ਹਨ ਉੱਥੇ ਵੀ ਗੁਣ ਵਧ ਸਕਦੇ ਹਨ।','ਅਖ਼ੀਰ ਵਿੱਚ ਉਸ ਕਰਤਾਰ ਦੀ ਗੱਲ ਹੈ ਜੋ ਗੁਣ ਨਾ ਹੋਣ ’ਤੇ ਵੀ ਗੁਣ ਦਿੰਦਾ ਹੈ।')),
      reflection:'ਜੇ ਗਿਣਤੀ ਦਿੱਸਣੀ ਬੰਦ ਹੋ ਜਾਵੇ ਤਾਂ ਵੀ ਕਿਹੜੇ ਕੰਮ ਦਾ ਅਭਿਆਸ ਕਰਨ ਵਿੱਚ ਸੁਆਦ ਆਵੇਗਾ?'
    },
    {
      stage:'young',locale:'en',
      title:'The shortest biography',
      goal:'Trace how the pauri builds up reputation, overturns it and returns to the source of virtue.',
      misconception:'The harsh image gives permission to dismiss someone as worthless.',
      scene:'A conference wants a fifty-word biography. You collect titles, prizes and the countries where you’ve worked. Reading pauri seven, you notice a stranger with a far more impressive biography.',
      explanation:'The opening imagines a life spanning ages and fame across the world. Then comes the question of grace and a startling image of being lowly even among worms. The reversal challenges pride. Guru Nanak Dev Ji closes with the One who can give virtue where it is lacking.',
      exercises:[
        ask('words','Which phrase marks the sharpest fall from a world-famous name?','low',
          option('low','ਕੀਟਾ ਅੰਦਰਿ ਕੀਟੁ','The image shrinks an immense reputation. Read on to see where the pauri turns next.'),
          option('name','ਜਸੁ ਕੀਰਤਿ','These words build up praise and reputation. Look after the question of grace.')),
        ask('reading','What is lost if we stop at that low point?','gift',
          option('achievement','The details of how long the person lived.','The opening has already stretched the lifespan beyond ordinary limits. Look at the last two lines.'),
          option('gift','The possibility that the One gives virtue even where it is lacking.','The turn towards generosity matters. The striking image gives us no licence to demean another person.'))
      ],
      recall:ask('recall','A friend is too embarrassed to write a short biography. Which ending could help you read with them?','both',
        option('both','The One gives both to those who lack good qualities and to those already gifted.','The ending holds both together. A short list of achievements puts no limit on growing.'),
        option('equal','The two opening lines promise everyone the same fame.','The opening imagines extraordinary recognition to ask what it can achieve.')),
      reflection:'What might a list of your achievements leave out about who helped you grow?'
    },
    {
      stage:'young',locale:'hi',
      title:'पचास शब्दों का परिचय',
      goal:'देखें कि पौड़ी कैसे शोहरत को ऊँचाई पर ले जाकर पलटती है और फिर गुणों के स्रोत तक आती है।',
      misconception:'तीखी तस्वीर किसी को बेकार कहने की छूट देती है।',
      scene:'सम्मेलन के लिए पचास शब्दों का परिचय देना है। आपने पद, पुरस्कार और जहाँ काम किया उन देशों के नाम जुटाए। सातवीं पौड़ी में एक ऐसे व्यक्ति का ज़िक्र मिला जिसका परिचय इससे कहीं बड़ा है।',
      explanation:'शुरू में युगों लंबी उम्र और दुनिया भर में नाम की कल्पना है। फिर कृपा का सवाल और कीड़ों में भी कीड़ा होने की चौंकाने वाली तस्वीर आती है। यह उलटफेर घमंड को चुनौती देता है। अंत में गुरु नानक देव जी उस करतार की बात करते हैं जो गुणों की कमी हो वहाँ भी गुण देता है।',
      exercises:[
        ask('words','दुनिया भर की शोहरत से सबसे बड़ी गिरावट कहाँ दिखती है?','low',
          option('name','ਜਸੁ ਕੀਰਤਿ','इन शब्दों में तो बड़ाई और नाम बढ़ रहे हैं। कृपा के सवाल के बाद देखें।'),
          option('low','ਕੀਟਾ ਅੰਦਰਿ ਕੀਟੁ','इस तस्वीर में इतना बड़ा नाम छोटा हो जाता है। आगे पढ़ें कि बात अब कहाँ मुड़ती है।')),
        ask('reading','इसी गिरावट पर रुक जाएँ तो क्या छूट जाएगा?','gift',
          option('gift','यह संभावना कि गुणों की कमी हो वहाँ भी करतार गुण देता है।','दात की ओर यह मोड़ अहम है। तीखी तस्वीर किसी को नीचा दिखाने की छूट नहीं देती।'),
          option('achievement','उस व्यक्ति की उम्र कितनी लंबी थी।','शुरू में उम्र आम हदों से बहुत आगे तक जा चुकी है। अंत की दो पंक्तियाँ देखें।'))
      ],
      recall:ask('recall','एक दोस्त को छोटा सा परिचय लिखने में झिझक होती है। अंत की कौन सी बात साथ पढ़ सकते हैं?','both',
        option('equal','शुरू में सबको बराबर शोहरत का वादा है।','शुरू में असाधारण शोहरत की कल्पना है ताकि पूछ सकें कि उससे क्या मिलता है।'),
        option('both','जहाँ गुण कम हैं और जहाँ पहले से हैं, करतार दोनों को देता है।','अंत में दोनों साथ आते हैं। उपलब्धियों की छोटी सूची सीखने की सीमा तय नहीं करती।')),
      reflection:'आपकी उपलब्धियों की सूची में किसकी मदद का ज़िक्र छूट सकता है?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਪੰਜਾਹ ਸ਼ਬਦਾਂ ਦੀ ਜਾਣ-ਪਛਾਣ',
      goal:'ਵੇਖੋ ਕਿ ਪਉੜੀ ਕਿਵੇਂ ਮਸ਼ਹੂਰੀ ਨੂੰ ਸਿਖਰ ਉੱਤੇ ਲਿਜਾ ਕੇ ਪਲਟਦੀ ਹੈ ਤੇ ਫੇਰ ਗੁਣਾਂ ਦੇ ਸੋਮੇ ਤੱਕ ਆਉਂਦੀ ਹੈ।',
      misconception:'ਤਿੱਖੀ ਤਸਵੀਰ ਕਿਸੇ ਨੂੰ ਨਿਕੰਮਾ ਆਖਣ ਦੀ ਖੁੱਲ੍ਹ ਦਿੰਦੀ ਹੈ।',
      scene:'ਸਮੇਲਨ ਲਈ ਪੰਜਾਹ ਸ਼ਬਦਾਂ ਵਿੱਚ ਜਾਣ-ਪਛਾਣ ਦੇਣੀ ਹੈ। ਤੁਸੀਂ ਅਹੁਦੇ, ਇਨਾਮ ਤੇ ਜਿੱਥੇ ਕੰਮ ਕੀਤਾ ਉਨ੍ਹਾਂ ਦੇਸ਼ਾਂ ਦੇ ਨਾਂ ਜੋੜੇ। ਸੱਤਵੀਂ ਪਉੜੀ ਵਿੱਚ ਅਜਿਹੇ ਬੰਦੇ ਦਾ ਜ਼ਿਕਰ ਮਿਲਿਆ ਜਿਹਦੀ ਜਾਣ-ਪਛਾਣ ਇਸ ਤੋਂ ਕਿਤੇ ਵੱਡੀ ਹੈ।',
      explanation:'ਮੁੱਢ ਵਿੱਚ ਜੁਗਾਂ ਜਿੰਨੀ ਉਮਰ ਤੇ ਦੁਨੀਆ ਭਰ ਵਿੱਚ ਨਾਂ ਦੀ ਕਲਪਨਾ ਹੈ। ਫੇਰ ਮਿਹਰ ਦਾ ਸਵਾਲ ਤੇ ਕੀੜਿਆਂ ਵਿੱਚ ਵੀ ਕੀੜਾ ਹੋਣ ਦੀ ਝੰਜੋੜਦੀ ਤਸਵੀਰ ਆਉਂਦੀ ਹੈ। ਇਹ ਉਲਟਫੇਰ ਹੰਕਾਰ ਨੂੰ ਵੰਗਾਰਦਾ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਉਸ ਕਰਤਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਗੁਣਾਂ ਦੀ ਘਾਟ ਹੋਵੇ ਉੱਥੇ ਵੀ ਗੁਣ ਦਿੰਦਾ ਹੈ।',
      exercises:[
        ask('words','ਦੁਨੀਆ ਭਰ ਦੀ ਮਸ਼ਹੂਰੀ ਤੋਂ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿਘਾਰ ਕਿੱਥੇ ਦਿਸਦਾ ਹੈ?','low',
          option('low','ਕੀਟਾ ਅੰਦਰਿ ਕੀਟੁ','ਇਸ ਤਸਵੀਰ ਵਿੱਚ ਏਨਾ ਵੱਡਾ ਨਾਂ ਨਿੱਕਾ ਹੋ ਜਾਂਦਾ ਹੈ। ਅੱਗੇ ਪੜ੍ਹੋ ਕਿ ਗੱਲ ਹੁਣ ਕਿੱਧਰ ਮੁੜਦੀ ਹੈ।'),
          option('name','ਜਸੁ ਕੀਰਤਿ','ਇਨ੍ਹਾਂ ਸ਼ਬਦਾਂ ਵਿੱਚ ਤਾਂ ਵਡਿਆਈ ਤੇ ਨਾਂ ਵਧ ਰਹੇ ਹਨ। ਮਿਹਰ ਦੇ ਸਵਾਲ ਤੋਂ ਅੱਗੇ ਵੇਖੋ।')),
        ask('reading','ਜੇ ਇੱਥੇ ਹੀ ਰੁਕ ਜਾਈਏ ਤਾਂ ਅੱਗੇ ਦੀ ਕਿਹੜੀ ਗੱਲ ਸਾਡੇ ਧਿਆਨ ਤੋਂ ਖੁੰਝ ਜਾਵੇਗੀ?','gift',
          option('achievement','ਉਸ ਬੰਦੇ ਦੀ ਉਮਰ ਕਿੰਨੀ ਲੰਮੀ ਸੀ।','ਮੁੱਢ ਵਿੱਚ ਉਮਰ ਆਮ ਹੱਦਾਂ ਤੋਂ ਬੜੀ ਅੱਗੇ ਜਾ ਚੁੱਕੀ ਹੈ। ਅਖ਼ੀਰਲੀਆਂ ਦੋ ਪੰਕਤੀਆਂ ਵੇਖੋ।'),
          option('gift','ਇਹ ਸੰਭਾਵਨਾ ਕਿ ਗੁਣਾਂ ਦੀ ਘਾਟ ਹੋਵੇ ਉੱਥੇ ਵੀ ਕਰਤਾਰ ਗੁਣ ਦਿੰਦਾ ਹੈ।','ਦਾਤ ਵੱਲ ਇਹ ਮੋੜ ਅਹਿਮ ਹੈ। ਤਿੱਖੀ ਤਸਵੀਰ ਕਿਸੇ ਨੂੰ ਨੀਵਾਂ ਵਿਖਾਉਣ ਦੀ ਖੁੱਲ੍ਹ ਨਹੀਂ ਦਿੰਦੀ।'))
      ],
      recall:ask('recall','ਇੱਕ ਦੋਸਤ ਆਪਣੀ ਨਿੱਕੀ ਜਿਹੀ ਜਾਣ-ਪਛਾਣ ਲਿਖਣ ਤੋਂ ਝਿਜਕਦਾ ਹੈ। ਅਖ਼ੀਰ ਦੀ ਕਿਹੜੀ ਗੱਲ ਰਲ ਕੇ ਪੜ੍ਹ ਸਕਦੇ ਹੋ?','both',
        option('both','ਜਿੱਥੇ ਗੁਣ ਘੱਟ ਹਨ ਤੇ ਜਿੱਥੇ ਪਹਿਲਾਂ ਹੀ ਹਨ, ਕਰਤਾਰ ਦੋਹਾਂ ਨੂੰ ਦਿੰਦਾ ਹੈ।','ਅਖ਼ੀਰ ਵਿੱਚ ਦੋਵੇਂ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ। ਪ੍ਰਾਪਤੀਆਂ ਦੀ ਨਿੱਕੀ ਸੂਚੀ ਸਿੱਖਣ ਦੀ ਹੱਦ ਨਹੀਂ ਮਿੱਥਦੀ।'),
        option('equal','ਮੁੱਢ ਵਿੱਚ ਸਾਰਿਆਂ ਨੂੰ ਬਰਾਬਰ ਮਸ਼ਹੂਰੀ ਦਾ ਵਾਅਦਾ ਹੈ।','ਮੁੱਢ ਵਿੱਚ ਬੇਹੱਦ ਮਸ਼ਹੂਰੀ ਦੀ ਕਲਪਨਾ ਹੈ ਤਾਂ ਜੋ ਪੁੱਛ ਸਕੀਏ ਕਿ ਉਹਤੋਂ ਕੀ ਮਿਲਦਾ ਹੈ।')),
      reflection:'ਤੁਹਾਡੀਆਂ ਪ੍ਰਾਪਤੀਆਂ ਦੀ ਸੂਚੀ ਵਿੱਚ ਕਿਹਦੀ ਮਦਦ ਦਾ ਜ਼ਿਕਰ ਰਹਿ ਸਕਦਾ ਹੈ?'
    },
    {
      stage:'adult',locale:'en',
      title:'The retirement speech',
      goal:'Distinguish honouring contributions from claiming to bestow virtue on the One.',
      misconception:'Praising the One supplies something the One lacks.',
      scene:'You’re writing a speech for a retiring colleague. Thirty years of service, an excellent reputation and a room full of people ready to applaud. Someone suggests reading the end of pauri seven first.',
      explanation:'Guru Nanak Dev Ji stretches the picture of a celebrated life across ages and asks about grace. At the close the One gives qualities to people with and without them. Who could give a quality back to the One? That question changes how we hear praise.',
      exercises:[
        ask('reading','What changes between the opening and the closing lines?','direction',
          option('bigger','Praise grows until it gives the One a new virtue.','A speech can add to a reputation. Look at the question about who could give the One a quality.'),
          option('direction','The focus moves from a person receiving praise to the One who gives virtues.','The last question probes the direction of giving. Our praise can recognise qualities we did not create.')),
        ask('application','Which closing thought can honour your colleague without making the applause proof of grace?','thanks',
          option('thanks','“I’m grateful for your patience. So many of us have learned from it.”','You name a quality and its effects. You leave the question of grace outside a vote by the audience.'),
          option('proof','“This full room proves how highly the One must rank you.”','The room shows people’s regard. The opening asks what even worldwide approval can establish.'))
      ],
      recall:ask('recall','Two people start a mentoring programme, one experienced and one uncertain. Who can receive good qualities in the final lines?','both',
        option('beginners','Only those starting without any strengths.','Look at ਗੁਣਵੰਤਿਆ too. That brings in those who have qualities already.'),
        option('both','Both can receive from the One.','The gift extends to those with qualities and those lacking them.')),
      reflection:'Which quality have you learned to recognise through someone else’s daily example?'
    },
    {
      stage:'adult',locale:'hi',
      title:'विदाई का भाषण',
      goal:'योगदान का सम्मान करने और करतार को कोई गुण देने के दावे में फ़र्क़ देखें।',
      misconception:'हमारी स्तुति से करतार में कोई ऐसा गुण आता है जो पहले नहीं था।',
      scene:'एक सहकर्मी की रिटायरमेंट पर आप भाषण लिख रहे हैं। तीस साल की सेवा, अच्छा नाम और तालियाँ बजाने को तैयार भरा हॉल। कोई कहता है कि पहले सातवीं पौड़ी का अंत पढ़ लें।',
      explanation:'गुरु नानक देव जी नाम वाले जीवन की तस्वीर युगों तक खींचकर कृपा का सवाल रखते हैं। अंत में करतार गुणों वाले और गुणों से ख़ाली दोनों को गुण देता है। कोई उस करतार को क्या गुण दे सकता है? इस सवाल से स्तुति सुनने का ढंग बदलता है।',
      exercises:[
        ask('reading','शुरू और अंत के बीच क्या बदला?','direction',
          option('direction','ध्यान तारीफ़ पाने वाले व्यक्ति से गुण देने वाले करतार की ओर गया।','आख़िरी सवाल में देने की दिशा पर ध्यान जाता है। स्तुति में हम उन गुणों को पहचान सकते हैं जो हमने नहीं बनाए।'),
          option('bigger','तारीफ़ इतनी बढ़ी कि करतार को एक नया गुण मिल गया।','भाषण किसी का नाम बढ़ा सकता है। करतार को कौन गुण दे सकता है, यह सवाल फिर देखें।')),
        ask('application','तालियों को कृपा का सबूत बनाए बिना सहकर्मी का सम्मान कैसे करें?','thanks',
          option('proof','“भरे हॉल से साबित है कि करतार की नज़र में आपका कितना ऊँचा दर्जा है।”','हॉल से लोगों के आदर का पता चलता है। शुरू में सवाल है कि दुनिया भर की तारीफ़ भी क्या साबित कर सकती है।'),
          option('thanks','“आपके धीरज के लिए आभारी हूँ। हममें से कितनों ने उससे सीखा है।”','आपने गुण और उसका असर बताया। कृपा का फ़ैसला दर्शकों के मत पर नहीं रखा।'))
      ],
      recall:ask('recall','दो लोग सीखने मिले। एक अनुभवी है, दूसरे को झिझक है। अंत की पंक्तियों में गुण किसे मिल सकते हैं?','both',
        option('both','करतार से दोनों को मिल सकते हैं।','दात उनके लिए भी है जिनमें गुण हैं और उनके लिए भी जिनमें कमी है।'),
        option('beginners','बस उसे जिसके पास शुरू में कोई गुण नहीं।','ਗੁਣਵੰਤਿਆ भी देखें। इसमें वे आते हैं जिनके पास पहले से गुण हैं।')),
      reflection:'किसी को रोज़ काम करते देखकर आपने कौन सा गुण पहचानना सीखा?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਵਿਦਾਇਗੀ ਦਾ ਭਾਸ਼ਣ',
      goal:'ਯੋਗਦਾਨ ਦਾ ਮਾਣ ਕਰਨ ਤੇ ਕਰਤਾਰ ਨੂੰ ਕੋਈ ਗੁਣ ਦੇਣ ਦੇ ਦਾਅਵੇ ਵਿੱਚ ਫ਼ਰਕ ਵੇਖੋ।',
      misconception:'ਸਾਡੀ ਸਿਫ਼ਤ ਨਾਲ ਕਰਤਾਰ ਵਿੱਚ ਕੋਈ ਅਜਿਹਾ ਗੁਣ ਆਉਂਦਾ ਹੈ ਜੋ ਪਹਿਲਾਂ ਨਹੀਂ ਸੀ।',
      scene:'ਇੱਕ ਸਾਥੀ ਦੀ ਸੇਵਾਮੁਕਤੀ ਉੱਤੇ ਤੁਸੀਂ ਭਾਸ਼ਣ ਲਿਖ ਰਹੇ ਹੋ। ਤੀਹ ਸਾਲਾਂ ਦੀ ਸੇਵਾ, ਚੰਗਾ ਨਾਂ ਤੇ ਤਾੜੀਆਂ ਮਾਰਨ ਨੂੰ ਤਿਆਰ ਭਰਿਆ ਹਾਲ। ਕੋਈ ਆਖਦਾ ਹੈ ਕਿ ਪਹਿਲਾਂ ਸੱਤਵੀਂ ਪਉੜੀ ਦਾ ਅਖ਼ੀਰ ਪੜ੍ਹ ਲਈਏ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਨਾਂ ਵਾਲੀ ਜ਼ਿੰਦਗੀ ਦੀ ਤਸਵੀਰ ਜੁਗਾਂ ਤੱਕ ਖਿੱਚ ਕੇ ਮਿਹਰ ਦਾ ਸਵਾਲ ਰੱਖਦੇ ਹਨ। ਅਖ਼ੀਰ ਵਿੱਚ ਕਰਤਾਰ ਗੁਣਾਂ ਵਾਲਿਆਂ ਤੇ ਗੁਣਾਂ ਤੋਂ ਸੱਖਣਿਆਂ ਦੋਹਾਂ ਨੂੰ ਗੁਣ ਦਿੰਦਾ ਹੈ। ਉਸ ਕਰਤਾਰ ਨੂੰ ਕੌਣ ਗੁਣ ਦੇ ਸਕਦਾ ਹੈ? ਇਸ ਸਵਾਲ ਨਾਲ ਸਿਫ਼ਤ ਸੁਣਨ ਦਾ ਢੰਗ ਬਦਲਦਾ ਹੈ।',
      exercises:[
        ask('reading','ਮੁੱਢ ਤੇ ਅਖ਼ੀਰ ਵਿਚਾਲੇ ਕੀ ਬਦਲਿਆ?','direction',
          option('bigger','ਸਿਫ਼ਤ ਏਨੀ ਵਧੀ ਕਿ ਕਰਤਾਰ ਨੂੰ ਇੱਕ ਨਵਾਂ ਗੁਣ ਮਿਲ ਗਿਆ।','ਭਾਸ਼ਣ ਕਿਸੇ ਦਾ ਨਾਂ ਵਧਾ ਸਕਦਾ ਹੈ। ਕਰਤਾਰ ਨੂੰ ਕੌਣ ਗੁਣ ਦੇ ਸਕਦਾ ਹੈ, ਇਹ ਸਵਾਲ ਫੇਰ ਵੇਖੋ।'),
          option('direction','ਧਿਆਨ ਵਡਿਆਈ ਲੈਣ ਵਾਲੇ ਬੰਦੇ ਤੋਂ ਗੁਣ ਦੇਣ ਵਾਲੇ ਕਰਤਾਰ ਵੱਲ ਗਿਆ।','ਅਖ਼ੀਰਲੇ ਸਵਾਲ ਵਿੱਚ ਦੇਣ ਦੀ ਦਿਸ਼ਾ ਵੱਲ ਧਿਆਨ ਜਾਂਦਾ ਹੈ। ਸਿਫ਼ਤ ਵਿੱਚ ਉਹ ਗੁਣ ਪਛਾਣ ਸਕਦੇ ਹਾਂ ਜੋ ਅਸੀਂ ਨਹੀਂ ਬਣਾਏ।')),
        ask('application','ਤਾੜੀਆਂ ਨੂੰ ਮਿਹਰ ਦਾ ਸਬੂਤ ਬਣਾਏ ਬਿਨਾਂ ਸਾਥੀ ਦਾ ਮਾਣ ਕਿਵੇਂ ਕਰੀਏ?','thanks',
          option('thanks','“ਤੁਹਾਡੇ ਧੀਰਜ ਲਈ ਸ਼ੁਕਰਗੁਜ਼ਾਰ ਹਾਂ। ਸਾਡੇ ਵਿੱਚੋਂ ਕਿੰਨਿਆਂ ਨੇ ਇਸ ਤੋਂ ਸਿੱਖਿਆ ਹੈ।”','ਤੁਸੀਂ ਗੁਣ ਤੇ ਉਹਦਾ ਅਸਰ ਦੱਸਿਆ। ਮਿਹਰ ਦਾ ਫ਼ੈਸਲਾ ਸਰੋਤਿਆਂ ਦੀ ਰਾਇ ਉੱਤੇ ਨਹੀਂ ਰੱਖਿਆ।'),
          option('proof','“ਭਰੇ ਹਾਲ ਤੋਂ ਸਾਬਤ ਹੈ ਕਿ ਕਰਤਾਰ ਦੀ ਨਜ਼ਰ ਵਿੱਚ ਤੁਹਾਡਾ ਕਿੰਨਾ ਉੱਚਾ ਦਰਜਾ ਹੈ।”','ਹਾਲ ਤੋਂ ਲੋਕਾਂ ਦੇ ਆਦਰ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਮੁੱਢ ਵਿੱਚ ਸਵਾਲ ਹੈ ਕਿ ਦੁਨੀਆ ਭਰ ਦੀ ਸਿਫ਼ਤ ਵੀ ਕੀ ਸਾਬਤ ਕਰ ਸਕਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਦੋ ਜਣੇ ਸਿੱਖਣ ਆਏ। ਇੱਕ ਤਜਰਬੇਕਾਰ ਹੈ, ਦੂਜਾ ਝਿਜਕਦਾ ਹੈ। ਅਖ਼ੀਰਲੀਆਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਗੁਣ ਕਿਹਨੂੰ ਮਿਲ ਸਕਦੇ ਹਨ?','both',
        option('beginners','ਬਸ ਉਹਨੂੰ ਜਿਹਦੇ ਕੋਲ ਮੁੱਢ ਵਿੱਚ ਕੋਈ ਗੁਣ ਨਹੀਂ।','ਗੁਣਵੰਤਿਆ ਵੀ ਵੇਖੋ। ਇਸ ਵਿੱਚ ਉਹ ਆਉਂਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਕੋਲ ਪਹਿਲਾਂ ਹੀ ਗੁਣ ਹਨ।'),
        option('both','ਕਰਤਾਰ ਤੋਂ ਦੋਹਾਂ ਨੂੰ ਮਿਲ ਸਕਦੇ ਹਨ।','ਦਾਤ ਉਨ੍ਹਾਂ ਲਈ ਵੀ ਹੈ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਗੁਣ ਹਨ ਤੇ ਉਨ੍ਹਾਂ ਲਈ ਵੀ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਘਾਟ ਹੈ।')),
      reflection:'ਕਿਸੇ ਨੂੰ ਰੋਜ਼ ਕੰਮ ਕਰਦਿਆਂ ਵੇਖ ਕੇ ਤੁਸੀਂ ਕਿਹੜਾ ਗੁਣ ਪਛਾਣਨਾ ਸਿੱਖਿਆ?'
    }
  ]
};
