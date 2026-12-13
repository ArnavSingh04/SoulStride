import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const receive:Objective = {
  id:'japji.25', order:25, passageId:'japji.25',
  lineIds:['jp.225','jp.226','jp.227','jp.228','jp.229','jp.230','jp.231','jp.232','jp.233',
    'jp.234','jp.235','jp.236','jp.237','jp.238','jp.239','jp.240','jp.241'],
  author:'Guru Nanak Dev Ji', ang:5, prerequisites:['japji.24'],
  quote:`ਬਹੁਤਾ ਕਰਮੁ ਲਿਖਿਆ ਨਾ ਜਾਇ ॥
ਵਡਾ ਦਾਤਾ ਤਿਲੁ ਨ ਤਮਾਇ ॥
ਕੇਤੇ ਮੰਗਹਿ ਜੋਧ ਅਪਾਰ ॥
ਕੇਤਿਆ ਗਣਤ ਨਹੀ ਵੀਚਾਰੁ ॥
ਕੇਤੇ ਖਪਿ ਤੁਟਹਿ ਵੇਕਾਰ ॥
ਕੇਤੇ ਲੈ ਲੈ ਮੁਕਰੁ ਪਾਹਿ ॥
ਕੇਤੇ ਮੂਰਖ ਖਾਹੀ ਖਾਹਿ ॥
ਕੇਤਿਆ ਦੂਖ ਭੂਖ ਸਦ ਮਾਰ ॥
ਏਹਿ ਭਿ ਦਾਤਿ ਤੇਰੀ ਦਾਤਾਰ ॥
ਬੰਦਿ ਖਲਾਸੀ ਭਾਣੈ ਹੋਇ ॥
ਹੋਰੁ ਆਖਿ ਨ ਸਕੈ ਕੋਇ ॥
ਜੇ ਕੋ ਖਾਇਕੁ ਆਖਣਿ ਪਾਇ ॥
ਓਹੁ ਜਾਣੈ ਜੇਤੀਆ ਮੁਹਿ ਖਾਇ ॥
ਆਪੇ ਜਾਣੈ ਆਪੇ ਦੇਇ ॥
ਆਖਹਿ ਸਿ ਭਿ ਕੇਈ ਕੇਇ ॥
ਜਿਸ ਨੋ ਬਖਸੇ ਸਿਫਤਿ ਸਾਲਾਹ ॥
ਨਾਨਕ ਪਾਤਿਸਾਹੀ ਪਾਤਿਸਾਹੁ ॥੨੫॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'Who grew the beans?',
      goal:'Notice the difference between taking and remembering the giver.',
      misconception:'If I did some work, I received nothing.',
      scene:'“I grew these beans all by myself!” Then you spot the empty seed packet your neighbour brought.',
      explanation:'Guru Nanak Dev Ji speaks of the great Giver. Some keep receiving and forget they received anything. You can remember the seed and still be proud of watering it.',
      exercises:[
        ask('words','Which words name the great Giver?','giver',
          option('take','ਲੈ ਲੈ','This is receiving again and again.'),
          option('giver','ਵਡਾ ਦਾਤਾ','ਦਾਤਾ is the one who gives.')),
        ask('application','Which label tells the whole bean story?','both',
          option('both','“A seed from next door. Watered by me.”','Both the gift and your work have a place.'),
          option('mine','“Watered by me, so everything came from me.”','Remember the packet. Who brought it?'))
      ],
      recall:ask('recall','What can happen even after receiving many times?','forget',
        option('done','We always remember every gift.','Think of the packet you almost missed.'),
        option('forget','We can forget we were given anything.','The pauri even speaks of denying it.')),
      reflection:'Whose help went into something you made?'
    },
    {
      stage:'child',locale:'hi',
      title:'फलियाँ किसने उगाईं?',
      goal:'लेने और देने वाले को याद रखने का फ़र्क़ देखो।',
      misconception:'मैंने काम किया तो मुझे कुछ मिला ही नहीं।',
      scene:'“ये फलियाँ मैंने अकेले उगाईं!” तभी बीजों की ख़ाली पुड़िया दिखी जो पड़ोस से आई थी।',
      explanation:'गुरु नानक देव जी बड़े दाता की बात करते हैं। कुछ लोग बार-बार लेकर भी भूल जाते हैं कि कुछ मिला था। बीज याद रखकर भी पानी देने का गर्व कर सकते हो।',
      exercises:[
        ask('words','कौन से शब्द बड़े दाता का नाम लेते हैं?','giver',
          option('giver','ਵਡਾ ਦਾਤਾ','ਦਾਤਾ देने वाला है।'),
          option('take','ਲੈ ਲੈ','यह बार-बार लेना है।')),
        ask('application','कौन सी पर्ची पूरी कहानी बताती है?','both',
          option('mine','“पानी मैंने दिया तो सब मेरा ही था।”','पुड़िया याद करो। कौन लाया था?'),
          option('both','“बीज पड़ोस से आए। पानी मैंने दिया।”','देन और तुम्हारी मेहनत दोनों की जगह है।'))
      ],
      recall:ask('recall','बार-बार मिलने के बाद भी क्या हो सकता है?','forget',
        option('forget','भूल सकते हैं कि कुछ मिला था।','पउड़ी में तो मुकरने की भी बात है।'),
        option('done','हर देन हमेशा याद रहती है।','वह पुड़िया सोचो जिसे भूलने वाले थे।')),
      reflection:'तुम्हारी बनाई चीज़ में किसकी मदद लगी?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਫਲੀਆਂ ਕਿਹਨੇ ਉਗਾਈਆਂ?',
      goal:'ਲੈਣ ਤੇ ਦੇਣ ਵਾਲੇ ਨੂੰ ਚੇਤੇ ਰੱਖਣ ਦਾ ਫ਼ਰਕ ਵੇਖ।',
      misconception:'ਮੈਂ ਕੰਮ ਕੀਤਾ ਤਾਂ ਮੈਨੂੰ ਕੁਝ ਮਿਲਿਆ ਹੀ ਨਹੀਂ।',
      scene:'“ਇਹ ਫਲੀਆਂ ਮੈਂ ਇਕੱਲੇ ਨੇ ਉਗਾਈਆਂ!” ਉਦੋਂ ਹੀ ਬੀਜਾਂ ਦੀ ਖ਼ਾਲੀ ਪੁੜੀ ਦਿਸੀ ਜਿਹੜੀ ਗੁਆਂਢੋਂ ਆਈ ਸੀ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਵੱਡੇ ਦਾਤੇ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਕਈ ਵਾਰ-ਵਾਰ ਲੈ ਕੇ ਵੀ ਭੁੱਲ ਜਾਂਦੇ ਹਨ ਕਿ ਕੁਝ ਮਿਲਿਆ ਸੀ। ਬੀਜ ਚੇਤੇ ਰੱਖ ਕੇ ਵੀ ਪਾਣੀ ਦੇਣ ਦਾ ਮਾਣ ਕਰ ਸਕਦਾ ਹੈਂ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਵੱਡੇ ਦਾਤੇ ਦਾ ਨਾਂ ਲੈਂਦੇ ਹਨ?','giver',
          option('take','ਲੈ ਲੈ','ਇਹ ਵਾਰ-ਵਾਰ ਲੈਣਾ ਹੈ।'),
          option('giver','ਵਡਾ ਦਾਤਾ','ਦਾਤਾ ਦੇਣ ਵਾਲਾ ਹੈ।')),
        ask('application','ਕਿਹੜੀ ਪਰਚੀ ਪੂਰੀ ਕਹਾਣੀ ਦੱਸਦੀ ਹੈ?','both',
          option('both','“ਬੀਜ ਗੁਆਂਢੋਂ ਆਏ। ਪਾਣੀ ਮੈਂ ਦਿੱਤਾ।”','ਦਾਤ ਤੇ ਤੇਰੀ ਮਿਹਨਤ ਦੋਹਾਂ ਦੀ ਥਾਂ ਹੈ।'),
          option('mine','“ਪਾਣੀ ਮੈਂ ਦਿੱਤਾ ਤਾਂ ਸਭ ਮੇਰਾ ਹੀ ਸੀ।”','ਪੁੜੀ ਚੇਤੇ ਕਰ। ਕੌਣ ਲਿਆਇਆ ਸੀ?'))
      ],
      recall:ask('recall','ਵਾਰ-ਵਾਰ ਮਿਲਣ ਮਗਰੋਂ ਵੀ ਕੀ ਹੋ ਸਕਦਾ ਹੈ?','forget',
        option('done','ਹਰ ਦਾਤ ਹਮੇਸ਼ਾ ਚੇਤੇ ਰਹਿੰਦੀ ਹੈ।','ਉਹ ਪੁੜੀ ਸੋਚ ਜਿਹੜੀ ਭੁੱਲਣ ਲੱਗਾ ਸੈਂ।'),
        option('forget','ਭੁੱਲ ਸਕਦੇ ਹਾਂ ਕਿ ਕੁਝ ਮਿਲਿਆ ਸੀ।','ਪਉੜੀ ਵਿੱਚ ਤਾਂ ਮੁੱਕਰਨ ਦੀ ਵੀ ਗੱਲ ਹੈ।')),
      reflection:'ਤੇਰੀ ਬਣਾਈ ਚੀਜ਼ ਵਿੱਚ ਕਿਹਦੀ ਮਦਦ ਲੱਗੀ?'
    },
    {
      stage:'teen',locale:'en',
      title:'The captain asks for help',
      goal:'Follow the surprising range of people who ask and receive.',
      misconception:'Needing help means I am weak.',
      scene:'The team captain asks you to walk through the new routine with her. You had been hiding your own questions because she made it look easy.',
      explanation:'The Giver’s generosity exceeds any written account. Even great warriors ask. The repeated ਕੇਤੇ, so many, introduces different responses, from asking to wearing oneself out or taking without acknowledging.',
      exercises:[
        ask('words','Who turns up among those asking?','strong',
          option('strong','ਜੋਧ','Warriors appear right beside ਮੰਗਹਿ, asking.'),
          option('giver','ਦਾਤਾ','This names the Giver.')),
        ask('application','What can you reasonably conclude about the captain?','ask',
          option('weak','If she needs help, her earlier skill was an act.','Why would asking erase the skill you saw?'),
          option('ask','Someone skilled can still ask and receive.','Strength and asking appear side by side.'))
      ],
      recall:ask('recall','Why does ਕੇਤੇ keep returning?','many',
        option('many','It opens up the many ways people respond.','Notice asking, taking and denying.'),
        option('count','It gives the exact number who ask.','The opening already stretches beyond a written account.')),
      reflection:'What question might you have asked sooner if the captain had gone first?'
    },
    {
      stage:'teen',locale:'hi',
      title:'कप्तान ने मदद माँगी',
      goal:'माँगने और पाने वालों की विविधता पहचानो।',
      misconception:'मदद चाहिए तो मैं कमज़ोर हूँ।',
      scene:'टीम की कप्तान ने नए अभ्यास को साथ दोहराने को कहा। उसे इतनी आसानी से करते देख तुम अपने सवाल छिपा रहे थे।',
      explanation:'दाता की मेहर का पूरा हिसाब लिखा नहीं जा सकता। बड़े योद्धा भी माँगते हैं। बार-बार आता ਕੇਤੇ यानी कितने ही लोग। कोई माँगता है, कोई व्यर्थ में खपता है, कोई लेकर मुकर जाता है।',
      exercises:[
        ask('words','माँगने वालों में कौन आया?','strong',
          option('giver','ਦਾਤਾ','यह देने वाले का नाम है।'),
          option('strong','ਜੋਧ','योद्धा ठीक ਮੰਗਹਿ यानी माँगने के पास आए।')),
        ask('application','कप्तान के बारे में क्या समझना ठीक होगा?','ask',
          option('ask','हुनर वाला भी माँग और पा सकता है।','ताक़त और माँगना साथ दिखे।'),
          option('weak','मदद चाहिए तो पहले का हुनर दिखावा था।','माँगने से देखा हुआ हुनर कैसे मिटा?'))
      ],
      recall:ask('recall','ਕੇਤੇ क्यों लौटता रहता है?','many',
        option('count','माँगने वालों की सही गिनती देता है।','शुरुआत में ही बात लिखे हिसाब से आगे है।'),
        option('many','लोगों के कई ढंग सामने आते हैं।','माँगना, लेना और मुकरना देखो।')),
      reflection:'कप्तान पहले पूछ लेती तो तुम कौन सा सवाल जल्दी पूछ लेते?'
    },
    {
      stage:'teen',locale:'pa',
      title:'ਕਪਤਾਨ ਨੇ ਮਦਦ ਮੰਗੀ',
      goal:'ਮੰਗਣ ਤੇ ਲੈਣ ਵਾਲਿਆਂ ਦੇ ਵੱਖੋ-ਵੱਖਰੇ ਢੰਗ ਪਛਾਣ।',
      misconception:'ਮਦਦ ਚਾਹੀਦੀ ਹੈ ਤਾਂ ਮੈਂ ਕਮਜ਼ੋਰ ਹਾਂ।',
      scene:'ਟੀਮ ਦੀ ਕਪਤਾਨ ਨੇ ਨਵਾਂ ਅਭਿਆਸ ਨਾਲ ਦੁਹਰਾਉਣ ਲਈ ਕਿਹਾ। ਉਹਨੂੰ ਇੰਨੀ ਸੌਖ ਨਾਲ ਕਰਦਿਆਂ ਵੇਖ ਤੂੰ ਆਪਣੇ ਸਵਾਲ ਲੁਕਾਉਂਦਾ ਰਿਹਾ।',
      explanation:'ਦਾਤੇ ਦੀ ਮਿਹਰ ਦਾ ਸਾਰਾ ਹਿਸਾਬ ਲਿਖਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ। ਵੱਡੇ ਜੋਧੇ ਵੀ ਮੰਗਦੇ ਹਨ। ਵਾਰ-ਵਾਰ ਆਉਂਦਾ ਕੇਤੇ ਯਾਨੀ ਕਿੰਨੇ ਹੀ ਲੋਕ। ਕੋਈ ਮੰਗਦਾ ਹੈ, ਕੋਈ ਐਵੇਂ ਖਪਦਾ ਹੈ, ਕੋਈ ਲੈ ਕੇ ਮੁੱਕਰ ਜਾਂਦਾ ਹੈ।',
      exercises:[
        ask('words','ਮੰਗਣ ਵਾਲਿਆਂ ਵਿੱਚ ਕੌਣ ਆਇਆ?','strong',
          option('strong','ਜੋਧ','ਜੋਧੇ ਐਨ ਮੰਗਹਿ ਯਾਨੀ ਮੰਗਣ ਦੇ ਕੋਲ ਆਏ।'),
          option('giver','ਦਾਤਾ','ਇਹ ਦੇਣ ਵਾਲੇ ਦਾ ਨਾਂ ਹੈ।')),
        ask('application','ਕਪਤਾਨ ਬਾਰੇ ਕੀ ਸਮਝਣਾ ਠੀਕ ਹੋਵੇਗਾ?','ask',
          option('weak','ਮਦਦ ਚਾਹੀਦੀ ਹੈ ਤਾਂ ਪਹਿਲਾਂ ਦਾ ਹੁਨਰ ਵਿਖਾਵਾ ਸੀ।','ਮੰਗਣ ਨਾਲ ਵੇਖਿਆ ਹੋਇਆ ਹੁਨਰ ਕਿਵੇਂ ਮਿਟਿਆ?'),
          option('ask','ਹੁਨਰ ਵਾਲਾ ਵੀ ਮੰਗ ਤੇ ਲੈ ਸਕਦਾ ਹੈ।','ਤਾਕਤ ਤੇ ਮੰਗਣਾ ਇਕੱਠੇ ਦਿਸੇ।'))
      ],
      recall:ask('recall','ਕੇਤੇ ਕਿਉਂ ਮੁੜਦਾ ਰਹਿੰਦਾ ਹੈ?','many',
        option('many','ਲੋਕਾਂ ਦੇ ਕਈ ਢੰਗ ਸਾਹਮਣੇ ਆਉਂਦੇ ਹਨ।','ਮੰਗਣਾ, ਲੈਣਾ ਤੇ ਮੁੱਕਰਨਾ ਵੇਖ।'),
        option('count','ਮੰਗਣ ਵਾਲਿਆਂ ਦੀ ਸਹੀ ਗਿਣਤੀ ਦਿੰਦਾ ਹੈ।','ਸ਼ੁਰੂ ਵਿੱਚ ਹੀ ਗੱਲ ਲਿਖੇ ਹਿਸਾਬ ਤੋਂ ਅੱਗੇ ਹੈ।')),
      reflection:'ਕਪਤਾਨ ਪਹਿਲਾਂ ਪੁੱਛ ਲੈਂਦੀ ਤਾਂ ਤੂੰ ਕਿਹੜਾ ਸਵਾਲ ਛੇਤੀ ਪੁੱਛ ਲੈਂਦਾ?'
    },
    {
      stage:'young',locale:'en',
      title:'Who is being addressed?',
      goal:'Read the difficult turn from hunger to gift in its own voice.',
      misconception:'I can use this line to tell someone how to feel about hardship.',
      scene:'Your flatmate has been skipping meals to cover rent. That evening you reach the lines about suffering, hunger and gift. You pause before offering an explanation.',
      explanation:'The pauri names real suffering. Then it turns directly to the Giver, calling even these a gift. That is a demanding expression of trust. Pay attention to “Your”. The speaker has turned towards the Giver. We have no warrant to explain someone else’s hunger to them.',
      exercises:[
        ask('words','Which words make the direct address clear?','you',
          option('you','ਤੇਰੀ ਦਾਤਾਰ','“Your” and “Giver” show where the words are directed.'),
          option('pain','ਦੂਖ ਭੂਖ','These name suffering and hunger just before the turn.')),
        ask('application','What stays within what you actually know?','meal',
          option('lesson','“I know why this happened. There’s a lesson you’re meant to learn.”','The line never supplies that explanation for your flatmate.'),
          option('meal','“I can’t say what this means for you. Can we sort out dinner together?”','You can sit with the line and respond to a real need.'))
      ],
      recall:ask('recall','Who is addressed by the line about even these being a gift?','giver',
        option('giver','The Giver','ਦਾਤਾਰ is the direct address.'),
        option('hungry','Someone going hungry','Hunger was named. The voice then turns to the Giver.')),
      reflection:'Which words would you need time to sit with before discussing this passage?'
    },
    {
      stage:'young',locale:'hi',
      title:'किससे बात हो रही है?',
      goal:'भूख से देन तक के कठिन मोड़ में बोलने वाले की आवाज़ सुनें।',
      misconception:'मैं किसी को बता सकता हूँ कि अपने दुख में वह कैसा महसूस करे।',
      scene:'साथ रहने वाला दोस्त किराया जुटाने के लिए खाना छोड़ रहा है। शाम को पाठ में दुख, भूख और देन की पंक्तियाँ आती हैं। कुछ समझाने से पहले आप ठहरते हैं।',
      explanation:'पउड़ी सचमुच के दुख का नाम लेती है। फिर सीधे दाता से कहती है कि ये भी तेरी दात हैं। भरोसे की यह बात आसान नहीं। “तेरी” पर ध्यान दें। बात दाता से हो रही है। इससे हमें किसी दूसरे की भूख की वजह बताने का हक़ नहीं मिलता।',
      exercises:[
        ask('words','कौन से शब्द बताते हैं कि किससे बात हो रही है?','you',
          option('pain','ਦੂਖ ਭੂਖ','मोड़ से पहले दुख और भूख का नाम आया।'),
          option('you','ਤੇਰੀ ਦਾਤਾਰ','“तेरी” और “दाता” से बात की दिशा साफ़ है।')),
        ask('application','कौन सी बात उतनी ही है जितना आप जानते हैं?','meal',
          option('meal','“तुम्हारे लिए इसका क्या मतलब है, यह मैं तय नहीं कर सकता। आज साथ मिलकर खाने का इंतज़ाम करें?”','पंक्ति पर विचार करते हुए भी ज़रूरत का ध्यान रख सकते हैं।'),
          option('lesson','“मुझे पता है ऐसा क्यों हुआ। तुम्हें कुछ सीखना है।”','पंक्ति दोस्त के लिए ऐसी वजह नहीं बताती।'))
      ],
      recall:ask('recall','ये भी दात हैं, यह बात किससे कही गई है?','giver',
        option('hungry','भूखे व्यक्ति से।','भूख का ज़िक्र हुआ। फिर बात दाता की ओर मुड़ी।'),
        option('giver','दाता से।','ਦਾਤਾਰ कहकर सीधे पुकारा है।')),
      reflection:'चर्चा से पहले किन शब्दों के साथ कुछ समय बिताना चाहेंगे?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਗੱਲ ਕਿਹਦੇ ਨਾਲ ਹੋ ਰਹੀ ਹੈ?',
      goal:'ਭੁੱਖ ਤੋਂ ਦਾਤ ਤੱਕ ਦੇ ਔਖੇ ਮੋੜ ਵਿੱਚ ਬੋਲਣ ਵਾਲੇ ਦੀ ਆਵਾਜ਼ ਸੁਣੋ।',
      misconception:'ਮੈਂ ਕਿਸੇ ਨੂੰ ਦੱਸ ਸਕਦਾ ਹਾਂ ਕਿ ਆਪਣੇ ਦੁੱਖ ਵਿੱਚ ਉਹ ਕੀ ਮਹਿਸੂਸ ਕਰੇ।',
      scene:'ਨਾਲ ਰਹਿੰਦਾ ਮਿੱਤਰ ਕਿਰਾਇਆ ਭਰਨ ਲਈ ਕਈ ਡੰਗ ਭੁੱਖਾ ਰਹਿੰਦਾ ਹੈ। ਸ਼ਾਮ ਨੂੰ ਪਾਠ ਵਿੱਚ ਦੁੱਖ, ਭੁੱਖ ਤੇ ਦਾਤ ਦੀਆਂ ਪੰਕਤੀਆਂ ਆਉਂਦੀਆਂ ਹਨ। ਕੁਝ ਸਮਝਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਸੀਂ ਠਹਿਰਦੇ ਹੋ।',
      explanation:'ਪਉੜੀ ਸੱਚਮੁੱਚ ਦੇ ਦੁੱਖ ਦਾ ਨਾਂ ਲੈਂਦੀ ਹੈ। ਫੇਰ ਸਿੱਧਾ ਦਾਤੇ ਨੂੰ ਆਖਦੀ ਹੈ ਕਿ ਇਹ ਵੀ ਤੇਰੀ ਦਾਤ ਹਨ। ਭਰੋਸੇ ਦੀ ਇਹ ਗੱਲ ਸੌਖੀ ਨਹੀਂ। “ਤੇਰੀ” ਵੱਲ ਧਿਆਨ ਦਿਓ। ਗੱਲ ਦਾਤੇ ਨਾਲ ਹੋ ਰਹੀ ਹੈ। ਇਸ ਤੋਂ ਸਾਨੂੰ ਕਿਸੇ ਹੋਰ ਦੀ ਭੁੱਖ ਦਾ ਕਾਰਨ ਦੱਸਣ ਦਾ ਹੱਕ ਨਹੀਂ ਮਿਲਦਾ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਦੱਸਦੇ ਹਨ ਕਿ ਗੱਲ ਕਿਹਦੇ ਨਾਲ ਹੋ ਰਹੀ ਹੈ?','you',
          option('you','ਤੇਰੀ ਦਾਤਾਰ','“ਤੇਰੀ” ਤੇ “ਦਾਤਾਰ” ਤੋਂ ਗੱਲ ਦੀ ਦਿਸ਼ਾ ਸਾਫ਼ ਹੈ।'),
          option('pain','ਦੂਖ ਭੂਖ','ਮੋੜ ਤੋਂ ਪਹਿਲਾਂ ਦੁੱਖ ਤੇ ਭੁੱਖ ਦਾ ਨਾਂ ਆਇਆ।')),
        ask('application','ਕਿਹੜੀ ਗੱਲ ਓਨੀ ਹੀ ਹੈ ਜਿੰਨਾ ਤੁਸੀਂ ਜਾਣਦੇ ਹੋ?','meal',
          option('lesson','“ਮੈਨੂੰ ਪਤਾ ਹੈ ਇੰਜ ਕਿਉਂ ਹੋਇਆ। ਤੂੰ ਕੁਝ ਸਿੱਖਣਾ ਹੈ।”','ਪੰਕਤੀ ਮਿੱਤਰ ਲਈ ਅਜਿਹਾ ਕਾਰਨ ਨਹੀਂ ਦੱਸਦੀ।'),
          option('meal','“ਤੇਰੇ ਲਈ ਇਹਦਾ ਕੀ ਮਤਲਬ ਹੈ, ਇਹ ਮੈਂ ਨਹੀਂ ਕਹਿ ਸਕਦਾ। ਅੱਜ ਰੋਟੀ ਦਾ ਇੰਤਜ਼ਾਮ ਰਲ ਕੇ ਕਰੀਏ?”','ਪੰਕਤੀ ਉੱਤੇ ਵਿਚਾਰ ਕਰਦਿਆਂ ਵੀ ਲੋੜ ਦਾ ਧਿਆਨ ਰੱਖ ਸਕਦੇ ਹਾਂ।'))
      ],
      recall:ask('recall','ਇਹ ਵੀ ਦਾਤ ਹਨ, ਇਹ ਗੱਲ ਕਿਹਨੂੰ ਆਖੀ ਹੈ?','giver',
        option('giver','ਦਾਤੇ ਨੂੰ।','ਦਾਤਾਰ ਆਖ ਕੇ ਸਿੱਧਾ ਪੁਕਾਰਿਆ ਹੈ।'),
        option('hungry','ਭੁੱਖੇ ਬੰਦੇ ਨੂੰ।','ਭੁੱਖ ਦਾ ਜ਼ਿਕਰ ਹੋਇਆ। ਫੇਰ ਗੱਲ ਦਾਤੇ ਵੱਲ ਮੁੜੀ।')),
      reflection:'ਵਿਚਾਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਨਾਲ ਕੁਝ ਸਮਾਂ ਬਿਤਾਉਣਾ ਚਾਹੋਗੇ?'
    },
    {
      stage:'adult',locale:'en',
      title:'A promise beyond my power',
      goal:'Follow the turn from claiming authority to receiving praise as a gift.',
      misconception:'Helping someone puts their spiritual freedom in my hands.',
      scene:'Someone you have helped for years asks whether you can promise their spiritual freedom if they follow your advice. You want to reassure them. How far can you go?',
      explanation:'Release from bondage rests in divine will. A claim to such power meets a stern warning. The One knows and gives, a truth few voice. In a final reversal, the person granted the gift of praising the One is described in royal terms.',
      exercises:[
        ask('words','Which words connect release with the divine will?','will',
          option('give','ਆਪੇ ਜਾਣੈ ਆਪੇ ਦੇਇ','This brings knowing and giving together later.'),
          option('will','ਬੰਦਿ ਖਲਾਸੀ ਭਾਣੈ ਹੋਇ','ਭਾਣੈ locates release in the will of the One.')),
        ask('application','What can you offer without claiming that power?','company',
          option('company','“I can walk beside you. I cannot guarantee release.”','Companionship is within your reach.'),
          option('guarantee','“If you follow my exact routine I can promise the outcome.”','The warning challenges a claim to decide the outcome.'))
      ],
      recall:ask('recall','What gift comes immediately before the image of royalty?','praise',
        option('rule','Power over another person’s release','The earlier lines already limit that claim.'),
        option('praise','The gift of offering praise','ਸਿਫਤਿ ਸਾਲਾਹ changes what it means to be rich here.')),
      reflection:'Where do you feel the pull to promise more than you can give?'
    },
    {
      stage:'adult',locale:'hi',
      title:'मेरे बस से बड़ा वादा',
      goal:'अधिकार जताने से सिफ़त की दात तक का मोड़ देखें।',
      misconception:'जिसकी मदद करूँ उसकी मुक्ति मेरे हाथ है।',
      scene:'वर्षों से आप किसी का साथ देते आए हैं। वे पूछते हैं कि आपकी सलाह पर चलें तो क्या आप मुक्ति का वादा कर सकते हैं। दिलासा देना चाहते हैं। कहाँ तक जाएँगे?',
      explanation:'बंधन से मुक्ति प्रभु के भाणे में है। उस अधिकार का दावा करने वाले को कड़ी चेतावनी मिलती है। वही जानता और देता है। यह बात कहने वाले कम हैं। अंत में जिसे प्रभु की सिफ़त की दात मिले उसकी बात बादशाहों की भाषा में होती है।',
      exercises:[
        ask('words','मुक्ति को प्रभु की रज़ा से कौन से बोल जोड़ते हैं?','will',
          option('will','ਬੰਦਿ ਖਲਾਸੀ ਭਾਣੈ ਹੋਇ','ਭਾਣੈ से मुक्ति का नाता प्रभु की रज़ा से जुड़ता है।'),
          option('give','ਆਪੇ ਜਾਣੈ ਆਪੇ ਦੇਇ','यह आगे जानने और देने को जोड़ता है।')),
        ask('application','अधिकार जताए बिना क्या दे सकते हैं?','company',
          option('guarantee','“मेरा पूरा नियम अपनाएँ तो नतीजे का वादा है।”','चेतावनी नतीजा तय करने के दावे पर है।'),
          option('company','“साथ चल सकता हूँ। मुक्ति का वादा नहीं कर सकता।”','साथ देना आपके बस में है।'))
      ],
      recall:ask('recall','बादशाही के चित्र से ठीक पहले कौन सी दात है?','praise',
        option('praise','प्रभु की सिफ़त करने की।','ਸਿਫਤਿ ਸਾਲਾਹ से यहाँ अमीरी का अर्थ बदलता है।'),
        option('rule','दूसरे की मुक्ति का अधिकार।','पहली पंक्तियाँ ही इस दावे की हद दिखाती हैं।')),
      reflection:'कहाँ देने की क्षमता से ज़्यादा वादा करने का मन होता है?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਮੇਰੇ ਵੱਸ ਤੋਂ ਵੱਡਾ ਵਾਅਦਾ',
      goal:'ਅਧਿਕਾਰ ਜਤਾਉਣ ਤੋਂ ਸਿਫ਼ਤ ਦੀ ਦਾਤ ਤੱਕ ਦਾ ਮੋੜ ਵੇਖੋ।',
      misconception:'ਜਿਹਦੀ ਮਦਦ ਕਰਾਂ ਉਹਦੀ ਮੁਕਤੀ ਮੇਰੇ ਹੱਥ ਹੈ।',
      scene:'ਵਰ੍ਹਿਆਂ ਤੋਂ ਤੁਸੀਂ ਕਿਸੇ ਦਾ ਸਾਥ ਦਿੰਦੇ ਆਏ ਹੋ। ਉਹ ਪੁੱਛਦੇ ਹਨ ਕਿ ਤੁਹਾਡੀ ਸਲਾਹ ਉੱਤੇ ਚੱਲਣ ਤਾਂ ਕੀ ਤੁਸੀਂ ਮੁਕਤੀ ਦਾ ਵਾਅਦਾ ਕਰ ਸਕਦੇ ਹੋ। ਦਿਲਾਸਾ ਦੇਣਾ ਚਾਹੁੰਦੇ ਹੋ। ਕਿੱਥੋਂ ਤੱਕ ਜਾਓਗੇ?',
      explanation:'ਬੰਧਨ ਤੋਂ ਖ਼ਲਾਸੀ ਪ੍ਰਭੂ ਦੇ ਭਾਣੇ ਵਿੱਚ ਹੈ। ਉਸ ਅਧਿਕਾਰ ਦਾ ਦਾਅਵਾ ਕਰਨ ਵਾਲੇ ਨੂੰ ਸਖ਼ਤ ਚੇਤਾਵਨੀ ਮਿਲਦੀ ਹੈ। ਉਹੀ ਜਾਣਦਾ ਤੇ ਦਿੰਦਾ ਹੈ। ਇਹ ਗੱਲ ਆਖਣ ਵਾਲੇ ਥੋੜ੍ਹੇ ਹਨ। ਅਖ਼ੀਰ ਉੱਤੇ ਜਿਹਨੂੰ ਪ੍ਰਭੂ ਦੀ ਸਿਫ਼ਤ ਦੀ ਦਾਤ ਮਿਲੇ ਉਹਦੀ ਗੱਲ ਪਾਤਸ਼ਾਹਾਂ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਹੁੰਦੀ ਹੈ।',
      exercises:[
        ask('words','ਖ਼ਲਾਸੀ ਨੂੰ ਪ੍ਰਭੂ ਦੀ ਰਜ਼ਾ ਨਾਲ ਕਿਹੜੇ ਬੋਲ ਜੋੜਦੇ ਹਨ?','will',
          option('give','ਆਪੇ ਜਾਣੈ ਆਪੇ ਦੇਇ','ਇਹ ਅੱਗੇ ਜਾਣਨ ਤੇ ਦੇਣ ਨੂੰ ਜੋੜਦਾ ਹੈ।'),
          option('will','ਬੰਦਿ ਖਲਾਸੀ ਭਾਣੈ ਹੋਇ','ਭਾਣੈ ਨਾਲ ਖ਼ਲਾਸੀ ਦਾ ਨਾਤਾ ਪ੍ਰਭੂ ਦੀ ਰਜ਼ਾ ਨਾਲ ਜੁੜਦਾ ਹੈ।')),
        ask('application','ਅਧਿਕਾਰ ਜਤਾਏ ਬਿਨਾਂ ਕੀ ਦੇ ਸਕਦੇ ਹੋ?','company',
          option('company','“ਨਾਲ ਤੁਰ ਸਕਦਾ ਹਾਂ। ਮੁਕਤੀ ਦਾ ਵਾਅਦਾ ਨਹੀਂ ਕਰ ਸਕਦਾ।”','ਸਾਥ ਦੇਣਾ ਤੁਹਾਡੇ ਵੱਸ ਹੈ।'),
          option('guarantee','“ਮੇਰਾ ਪੂਰਾ ਨੇਮ ਅਪਣਾਓ ਤਾਂ ਨਤੀਜੇ ਦਾ ਵਾਅਦਾ ਹੈ।”','ਚੇਤਾਵਨੀ ਨਤੀਜਾ ਮਿੱਥਣ ਦੇ ਦਾਅਵੇ ਉੱਤੇ ਹੈ।'))
      ],
      recall:ask('recall','ਪਾਤਸ਼ਾਹੀ ਦੇ ਚਿੱਤਰ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਕਿਹੜੀ ਦਾਤ ਹੈ?','praise',
        option('rule','ਦੂਜੇ ਦੀ ਮੁਕਤੀ ਦਾ ਅਧਿਕਾਰ।','ਪਹਿਲੀਆਂ ਪੰਕਤੀਆਂ ਹੀ ਇਸ ਦਾਅਵੇ ਦੀ ਹੱਦ ਵਿਖਾਉਂਦੀਆਂ ਹਨ।'),
        option('praise','ਪ੍ਰਭੂ ਦੀ ਸਿਫ਼ਤ ਕਰਨ ਦੀ।','ਸਿਫਤਿ ਸਾਲਾਹ ਨਾਲ ਇੱਥੇ ਅਮੀਰੀ ਦਾ ਅਰਥ ਬਦਲਦਾ ਹੈ।')),
      reflection:'ਕਿੱਥੇ ਦੇਣ ਦੀ ਸਮਰੱਥਾ ਤੋਂ ਵੱਧ ਵਾਅਦਾ ਕਰਨ ਨੂੰ ਜੀਅ ਕਰਦਾ ਹੈ?'
    }
  ]
};
