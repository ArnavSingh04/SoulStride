import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const hukam:Objective = {
  id:'japji.2', order:2, passageId:'japji.2', lineIds:['jp.011','jp.012','jp.013','jp.014','jp.015','jp.016'],
  author:'Guru Nanak Dev Ji', ang:1, prerequisites:['japji.1.walk'],
  quote:`ਹੁਕਮੀ ਹੋਵਨਿ ਆਕਾਰ ਹੁਕਮੁ ਨ ਕਹਿਆ ਜਾਈ ॥
ਹੁਕਮੀ ਹੋਵਨਿ ਜੀਅ ਹੁਕਮਿ ਮਿਲੈ ਵਡਿਆਈ ॥
ਹੁਕਮੀ ਉਤਮੁ ਨੀਚੁ ਹੁਕਮਿ ਲਿਖਿ ਦੁਖ ਸੁਖ ਪਾਈਅਹਿ ॥
ਇਕਨਾ ਹੁਕਮੀ ਬਖਸੀਸ ਇਕਿ ਹੁਕਮੀ ਸਦਾ ਭਵਾਈਅਹਿ ॥
ਹੁਕਮੈ ਅੰਦਰਿ ਸਭੁ ਕੋ ਬਾਹਰਿ ਹੁਕਮ ਨ ਕੋਇ ॥
ਨਾਨਕ ਹੁਕਮੈ ਜੇ ਬੁਝੈ ਤ ਹਉਮੈ ਕਹੈ ਨ ਕੋਇ ॥੨॥`,
  variants:[
    {
      locale:'en',stage:'child',
      title:'Did I make it grow?',
      goal:'Find who lives in Hukam and what that means for saying “all by myself”.',
      misconception:'If I did the work, everything that happened was down to me.',
      scene:'A green shoot curls out of your bean pot. “I made it grow all by myself!” you say. Your little cousin asks, “Did you make the bean too?”',
      explanation:'In pauri two, Guru Nanak Dev Ji speaks of living things coming to be in Hukam, the order of the One. Everyone lives in it. When I start to understand that, there is less “me, me, me” in my words. That big “me” is a clue to ਹਉਮੈ.',
      exercises:[
        ask('words','Which words include everyone?','all',
          option('all','ਸਭੁ ਕੋ','ਸਭੁ brings everyone in. Even your little cousin!'),
          option('some','ਇਕਨਾ','This points to some. Look for ਸਭੁ a line lower.')),
        ask('application','What could you tell your cousin now?','part',
          option('none','“I suppose I didn’t do anything.”','Remember the water you carried every day? You really helped.'),
          option('part','“I watered it. There was so much I didn’t make!”','You know your part. You can still wonder at the life in a bean.'))
      ],
      recall:ask('recall','Someone new joins your class. Who is outside Hukam?','nobody',
        option('new','Anyone who hasn’t heard that word yet.','Learning a new word takes time. Look at ਬਾਹਰਿ ਹੁਕਮ ਨ ਕੋਇ.'),
        option('nobody','Nobody, even if the word is new to them.','ਨ ਕੋਇ leaves nobody out. Understanding can grow later.')),
      reflection:'What helped your bean grow while you were asleep?'
    },
    {
      locale:'hi',stage:'child',
      title:'क्या मैंने इसे उगाया?',
      goal:'देखो कि हुकम में कौन आता है और “मैंने अकेले किया” कहने का क्या मतलब है।',
      misconception:'मैंने मेहनत की है तो सब कुछ मेरे ही कारण हुआ।',
      scene:'गमले में सेम का हरा अंकुर निकला। तुम बोले, “मैंने बिल्कुल अकेले इसे उगाया!” छोटी बहन ने पूछा, “बीज भी तुमने बनाया था?”',
      explanation:'दूसरी पौड़ी में गुरु नानक देव जी बताते हैं कि जीव हुकम में, यानी एक करतार की रज़ा में आते हैं। सब इसी में हैं। यह समझ आने पर हमारी बातों में “मैं, मैं” कम होने लगती है। इसी “मैं” से ਹਉਮੈ को समझना शुरू कर सकते हो।',
      exercises:[
        ask('words','किन शब्दों में सब आ जाते हैं?','all',
          option('some','ਇਕਨਾ','यहाँ कुछ लोगों की बात है। एक पंक्ति नीचे ਸਭੁ ढूँढ़ो।'),
          option('all','ਸਭੁ ਕੋ','ਸਭੁ में सब हैं। तुम्हारी छोटी बहन भी!')),
        ask('application','अब बहन को क्या बता सकते हो?','part',
          option('part','“मैंने पानी दिया। कितनी सारी चीज़ें हैं जो मैंने नहीं बनाईं!”','तुम्हें अपना काम याद है। बीज में छिपी जान पर हैरानी भी हो सकती है।'),
          option('none','“शायद मैंने कुछ भी नहीं किया।”','रोज़ पानी कौन लाया था? तुमने भी मदद की।'))
      ],
      recall:ask('recall','क्लास में कोई नया आया है। हुकम से बाहर कौन है?','nobody',
        option('nobody','कोई भी नहीं, चाहे उसके लिए यह शब्द नया हो।','ਨ ਕੋਇ में कोई बाहर नहीं रहा। समझ बाद में भी आ सकती है।'),
        option('new','जिसने अभी तक यह शब्द नहीं सुना।','नया शब्द सीखने में वक़्त लगता है। ਬਾਹਰਿ ਹੁਕਮ ਨ ਕੋਇ देखो।')),
      reflection:'जब तुम सो रहे थे तब पौधे को बढ़ने में किससे मदद मिली?'
    },
    {
      locale:'pa',stage:'child',
      title:'ਕੀ ਮੈਂ ਇਹ ਉਗਾਇਆ?',
      goal:'ਵੇਖੋ ਕਿ ਹੁਕਮ ਵਿੱਚ ਕੌਣ ਆਉਂਦਾ ਹੈ ਤੇ “ਮੈਂ ਇਕੱਲੇ ਕੀਤਾ” ਕਹਿਣ ਦਾ ਕੀ ਮਤਲਬ ਹੈ।',
      misconception:'ਮੈਂ ਮਿਹਨਤ ਕੀਤੀ ਤਾਂ ਸਾਰਾ ਕੁਝ ਮੇਰੇ ਕਰਕੇ ਹੋਇਆ।',
      scene:'ਗਮਲੇ ਵਿੱਚੋਂ ਸੇਮ ਦਾ ਹਰਾ ਪੁੰਗਾਰਾ ਨਿਕਲਿਆ। ਤੂੰ ਆਖਿਆ, “ਮੈਂ ਇਕੱਲੇ ਨੇ ਇਹ ਉਗਾਇਆ!” ਨਿੱਕੀ ਭੈਣ ਪੁੱਛਣ ਲੱਗੀ, “ਬੀਜ ਵੀ ਤੂੰ ਬਣਾਇਆ ਸੀ?”',
      explanation:'ਦੂਜੀ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਜੀਵ ਹੁਕਮ ਵਿੱਚ, ਇੱਕ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਵਿੱਚ ਹੋਂਦ ਵਿੱਚ ਆਉਂਦੇ ਹਨ। ਸਾਰੇ ਇਸੇ ਵਿੱਚ ਹਨ। ਇਹ ਸਮਝ ਆਉਣ ’ਤੇ ਸਾਡੀਆਂ ਗੱਲਾਂ ਵਿੱਚ “ਮੈਂ, ਮੈਂ” ਘਟਣ ਲੱਗਦੀ ਹੈ। ਇਸੇ “ਮੈਂ” ਤੋਂ ਹਉਮੈ ਨੂੰ ਸਮਝਣਾ ਸ਼ੁਰੂ ਕਰ ਸਕਦਾ ਹੈਂ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਸਾਰੇ ਆ ਜਾਂਦੇ ਹਨ?','all',
          option('all','ਸਭੁ ਕੋ','ਸਭੁ ਵਿੱਚ ਸਾਰੇ ਹਨ। ਤੇਰੀ ਨਿੱਕੀ ਭੈਣ ਵੀ!'),
          option('some','ਇਕਨਾ','ਇੱਥੇ ਕੁਝ ਜਣਿਆਂ ਦੀ ਗੱਲ ਹੈ। ਇੱਕ ਪੰਕਤੀ ਹੇਠਾਂ ਸਭੁ ਲੱਭ।')),
        ask('application','ਹੁਣ ਭੈਣ ਨੂੰ ਕੀ ਦੱਸ ਸਕਦਾ ਹੈਂ?','part',
          option('part','“ਮੈਂ ਪਾਣੀ ਦਿੱਤਾ। ਕਿੰਨੀਆਂ ਚੀਜ਼ਾਂ ਹਨ ਜੋ ਮੈਂ ਨਹੀਂ ਬਣਾਈਆਂ!”','ਤੈਨੂੰ ਆਪਣਾ ਕੰਮ ਚੇਤੇ ਹੈ। ਬੀਜ ਵਿੱਚ ਲੁਕੀ ਜਾਨ ਦਾ ਅਚੰਭਾ ਵੀ ਹੈ।'),
          option('none','“ਲੱਗਦਾ ਮੈਂ ਕੁਝ ਵੀ ਨਹੀਂ ਕੀਤਾ।”','ਰੋਜ਼ ਪਾਣੀ ਕੌਣ ਲਿਆਉਂਦਾ ਸੀ? ਤੂੰ ਵੀ ਮਦਦ ਕੀਤੀ।'))
      ],
      recall:ask('recall','ਜਮਾਤ ਵਿੱਚ ਕੋਈ ਨਵਾਂ ਆਇਆ ਹੈ। ਹੁਕਮ ਤੋਂ ਬਾਹਰ ਕੌਣ ਹੈ?','nobody',
        option('new','ਜਿਹਨੇ ਅਜੇ ਇਹ ਸ਼ਬਦ ਨਹੀਂ ਸੁਣਿਆ।','ਨਵਾਂ ਸ਼ਬਦ ਸਿੱਖਣ ਨੂੰ ਸਮਾਂ ਲੱਗਦਾ ਹੈ। ਬਾਹਰਿ ਹੁਕਮ ਨ ਕੋਇ ਵੇਖ।'),
        option('nobody','ਕੋਈ ਵੀ ਨਹੀਂ, ਭਾਵੇਂ ਉਹਦੇ ਲਈ ਇਹ ਸ਼ਬਦ ਨਵਾਂ ਹੈ।','ਨ ਕੋਇ ਵਿੱਚ ਕੋਈ ਬਾਹਰ ਨਹੀਂ ਰਿਹਾ। ਸਮਝ ਪਿੱਛੋਂ ਵੀ ਆ ਸਕਦੀ ਹੈ।')),
      reflection:'ਜਦੋਂ ਤੂੰ ਸੁੱਤਾ ਸੀ ਉਦੋਂ ਬੂਟੇ ਨੂੰ ਵਧਣ ਵਿੱਚ ਕਿਹਤੋਂ ਮਦਦ ਮਿਲੀ?'
    },
    {
      locale:'en',stage:'teen',
      title:'Two sides of the curtain',
      goal:'Read the contrasts in pauri two alongside its statement about everyone.',
      misconception:'Someone who receives praise is closer to Hukam than someone who struggles.',
      scene:'The curtain falls. You take a bow to loud applause. Backstage, a friend is on the floor in tears over a missed lighting cue. Both of you are still in costume.',
      explanation:'Guru Nanak Dev Ji names contrasts in Hukam, the divine order. Honour, high and low, pain and joy, blessing and wandering all appear. Then comes ਸਭੁ ਕੋ, everyone. Understanding Hukam loosens the hold of ਹਉਮੈ, the voice that makes everything about me.',
      exercises:[
        ask('words','Which pair echoes the different feelings on the two sides of the curtain?','pain',
          option('position','ਉਤਮੁ ਨੀਚੁ','These words suggest high and low. Look for the pair about suffering and ease.'),
          option('pain','ਦੁਖ ਸੁਖ','Pain and joy appear side by side. The next lines include everyone.')),
        ask('reading','What does the pauri let you say about your friend?','include',
          option('include','We are both within Hukam, even in such different moments.','ਸਭੁ ਕੋ includes both of you. Applause tells you very little about anyone’s spiritual life.'),
          option('rank','The applause is evidence that I understand Hukam better.','A bow recognises your performance. The last line asks you to listen for ego in the way you speak.')),
        ask('application','Your friend asks how opening night went. Which reply leaves room for both experiences?','room',
          option('hide','“It was nothing. I don’t deserve any applause.”','You may be trying to help. Dismissing your work still keeps the focus on you.'),
          option('room','“I loved that final bow. What happened backstage?”','You can enjoy the moment and make space to listen.'))
      ],
      recall:ask('recall','A loud cheer follows a school vote. Which words caution you against making victory all about yourself?','ego',
        option('ego','ਹਉਮੈ ਕਹੈ ਨ ਕੋਇ','The final line connects understanding with speech free from ego.'),
        option('honour','ਹੁਕਮਿ ਮਿਲੈ ਵਡਿਆਈ','Honour appears here. Look further for the words about how we speak.')),
      reflection:'What would you like someone to notice when you’re behind the curtain?'
    },
    {
      locale:'hi',stage:'teen',
      title:'परदे के दोनों तरफ़',
      goal:'दूसरी पौड़ी में आए फ़र्क़ों को सबके बारे में कही बात से जोड़ो।',
      misconception:'जिसे शाबाशी मिली वह मुश्किल में पड़े साथी से ज़्यादा हुकम में है।',
      scene:'नाटक ख़त्म हुआ। तुम झुककर तालियाँ ले रहे हो। परदे के पीछे एक साथी रो रहा है। उसे समय पर रोशनी बदलना याद नहीं रहा। तुम दोनों अभी भी नाटक के कपड़ों में हो।',
      explanation:'गुरु नानक देव जी हुकम, यानी करतार की रज़ा में, अलग-अलग हालात की बात करते हैं। मान, ऊँच-नीच, दुख-सुख, बख़्शिश और भटकना। फिर आता है ਸਭੁ ਕੋ, यानी सब। हुकम की समझ से ਹਉਮੈ की पकड़ छूटती है, वह “मैं” जो हर बात अपने पर ले आती है।',
      exercises:[
        ask('words','परदे के दोनों तरफ़ के एहसास किस जोड़ी में सुनाई देते हैं?','pain',
          option('pain','ਦੁਖ ਸੁਖ','दुख और सुख साथ आए हैं। आगे की पंक्तियों में सब शामिल हैं।'),
          option('position','ਉਤਮੁ ਨੀਚੁ','इनमें ऊँच और नीच की बात है। दुख और आराम वाली जोड़ी देखो।')),
        ask('reading','पौड़ी पढ़कर साथी के बारे में क्या कह सकते हो?','include',
          option('rank','तालियों से पता चलता है कि मुझे हुकम की समझ ज़्यादा है।','तालियाँ तुम्हारे अभिनय के लिए हैं। आख़िरी पंक्ति में देखो कि अपनी बातों में किस “मैं” को सुनना है।'),
          option('include','दोनों के पल इतने अलग हैं फिर भी दोनों हुकम में हैं।','ਸਭੁ ਕੋ में तुम दोनों हो। तालियों से किसी की आत्मिक समझ का पता लगाना मुश्किल है।')),
        ask('application','साथी पूछता है कि पहला शो कैसा गया। किस जवाब में दोनों के लिए जगह है?','room',
          option('room','“आख़िर में झुककर सलाम करने में बड़ा मज़ा आया। पीछे क्या हुआ?”','अपनी ख़ुशी भी बाँट सकते हो और साथी की बात भी सुन सकते हो।'),
          option('hide','“कुछ ख़ास नहीं। मैं तालियों के लायक कहाँ हूँ?”','तुम शायद उसकी मदद करना चाहते हो। अपना काम छोटा दिखाने पर भी बात अपने पर टिकी रहती है।'))
      ],
      recall:ask('recall','स्कूल के चुनाव में जीत का शोर है। कौन से शब्द जीत का सारा श्रेय ख़ुद लेने से सावधान करते हैं?','ego',
        option('honour','ਹੁਕਮਿ ਮਿਲੈ ਵਡਿਆਈ','यहाँ मान की बात है। बोलने वाले शब्द आगे देखो।'),
        option('ego','ਹਉਮੈ ਕਹੈ ਨ ਕੋਇ','अंत में समझ का रिश्ता अहंकार से मुक्त बोलने से जुड़ता है।')),
      reflection:'जब तुम परदे के पीछे हो, तब तुम चाहोगे कि कोई किस बात पर ध्यान दे?'
    },
    {
      locale:'pa',stage:'teen',
      title:'ਪਰਦੇ ਦੇ ਦੋਵੇਂ ਪਾਸੇ',
      goal:'ਦੂਜੀ ਪਉੜੀ ਦੇ ਵਖਰੇਵਿਆਂ ਨੂੰ ਸਾਰਿਆਂ ਬਾਰੇ ਕਹੀ ਗੱਲ ਨਾਲ ਜੋੜੋ।',
      misconception:'ਜਿਹਨੂੰ ਸ਼ਾਬਾਸ਼ ਮਿਲੀ ਉਹ ਔਖੇ ਵੇਲੇ ਵਿੱਚੋਂ ਲੰਘਦੇ ਸਾਥੀ ਨਾਲੋਂ ਵੱਧ ਹੁਕਮ ਵਿੱਚ ਹੈ।',
      scene:'ਨਾਟਕ ਮੁੱਕਿਆ। ਤੂੰ ਝੁਕ ਕੇ ਸਲਾਮ ਕੀਤਾ ਤੇ ਤਾੜੀਆਂ ਵੱਜੀਆਂ। ਪਰਦੇ ਪਿੱਛੇ ਇੱਕ ਸਾਥੀ ਰੋ ਰਿਹਾ ਹੈ। ਉਹਨੂੰ ਸਮੇਂ ਸਿਰ ਰੋਸ਼ਨੀ ਬਦਲਣੀ ਚੇਤੇ ਨਹੀਂ ਰਹੀ। ਤੁਸੀਂ ਦੋਵੇਂ ਅਜੇ ਨਾਟਕ ਵਾਲੇ ਕੱਪੜਿਆਂ ਵਿੱਚ ਹੋ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਹੁਕਮ ਵਿੱਚ, ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਵਿੱਚ, ਵੱਖੋ-ਵੱਖ ਹਾਲਤਾਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਮਾਣ, ਉੱਚਾ-ਨੀਵਾਂ, ਦੁੱਖ-ਸੁੱਖ, ਬਖ਼ਸ਼ਿਸ਼ ਤੇ ਭਟਕਣਾ। ਫੇਰ ਆਉਂਦਾ ਹੈ ਸਭੁ ਕੋ, ਭਾਵ ਸਾਰੇ। ਹੁਕਮ ਦੀ ਸਮਝ ਨਾਲ ਹਉਮੈ ਦੀ ਪਕੜ ਛੁੱਟਦੀ ਹੈ, ਉਹ “ਮੈਂ” ਜੋ ਹਰ ਗੱਲ ਆਪਣੇ ਉੱਤੇ ਲੈ ਆਉਂਦੀ ਹੈ।',
      exercises:[
        ask('words','ਪਰਦੇ ਦੇ ਦੋਵੇਂ ਪਾਸਿਆਂ ਦੇ ਅਹਿਸਾਸ ਕਿਹੜੀ ਜੋੜੀ ਵਿੱਚ ਸੁਣਦੇ ਹਨ?','pain',
          option('position','ਉਤਮੁ ਨੀਚੁ','ਇਨ੍ਹਾਂ ਵਿੱਚ ਉੱਚੇ ਤੇ ਨੀਵੇਂ ਦੀ ਗੱਲ ਹੈ। ਦੁੱਖ ਤੇ ਸੁੱਖ ਵਾਲੀ ਜੋੜੀ ਵੇਖ।'),
          option('pain','ਦੁਖ ਸੁਖ','ਦੁੱਖ ਤੇ ਸੁੱਖ ਇਕੱਠੇ ਆਏ ਹਨ। ਅੱਗੇ ਦੀਆਂ ਪੰਕਤੀਆਂ ਵਿੱਚ ਸਾਰੇ ਸ਼ਾਮਲ ਹਨ।')),
        ask('reading','ਪਉੜੀ ਪੜ੍ਹ ਕੇ ਸਾਥੀ ਬਾਰੇ ਕੀ ਕਹਿ ਸਕਦਾ ਹੈਂ?','include',
          option('include','ਏਨਾ ਵੱਖਰਾ ਵੇਲਾ ਹੁੰਦਿਆਂ ਵੀ ਅਸੀਂ ਦੋਵੇਂ ਹੁਕਮ ਵਿੱਚ ਹਾਂ।','ਸਭੁ ਕੋ ਵਿੱਚ ਤੁਸੀਂ ਦੋਵੇਂ ਹੋ। ਤਾੜੀਆਂ ਤੋਂ ਕਿਸੇ ਦੀ ਆਤਮਕ ਸਮਝ ਦਾ ਪਤਾ ਲਾਉਣਾ ਔਖਾ ਹੈ।'),
          option('rank','ਤਾੜੀਆਂ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਮੈਨੂੰ ਹੁਕਮ ਦੀ ਸਮਝ ਵੱਧ ਹੈ।','ਤਾੜੀਆਂ ਤੇਰੀ ਅਦਾਕਾਰੀ ਲਈ ਹਨ। ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਵਿੱਚ ਵੇਖ ਕਿ ਆਪਣੇ ਬੋਲਾਂ ਵਿੱਚ ਕਿਹੜੀ “ਮੈਂ” ਨੂੰ ਸੁਣਨਾ ਹੈ।')),
        ask('application','ਸਾਥੀ ਪੁੱਛਦਾ ਹੈ ਪਹਿਲਾ ਸ਼ੋਅ ਕਿਵੇਂ ਗਿਆ। ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਦੋਹਾਂ ਲਈ ਥਾਂ ਹੈ?','room',
          option('hide','“ਕੁਝ ਖ਼ਾਸ ਨਹੀਂ। ਮੈਂ ਕਿੱਥੇ ਤਾੜੀਆਂ ਦੇ ਲਾਇਕ ਹਾਂ?”','ਤੂੰ ਸ਼ਾਇਦ ਉਹਦੀ ਮਦਦ ਕਰਨੀ ਚਾਹੁੰਦਾ ਹੈਂ। ਆਪਣਾ ਕੰਮ ਛੋਟਾ ਵਿਖਾ ਕੇ ਵੀ ਗੱਲ ਆਪਣੇ ਉੱਤੇ ਟਿਕੀ ਰਹਿੰਦੀ ਹੈ।'),
          option('room','“ਅਖ਼ੀਰ ਵਿੱਚ ਝੁਕ ਕੇ ਸਲਾਮ ਕਰਨ ਦਾ ਬੜਾ ਸੁਆਦ ਆਇਆ। ਪਿੱਛੇ ਕੀ ਹੋਇਆ?”','ਆਪਣੀ ਖ਼ੁਸ਼ੀ ਵੀ ਵੰਡ ਸਕਦਾ ਹੈਂ ਤੇ ਸਾਥੀ ਦੀ ਗੱਲ ਵੀ ਸੁਣ ਸਕਦਾ ਹੈਂ।'))
      ],
      recall:ask('recall','ਸਕੂਲ ਦੀ ਚੋਣ ਵਿੱਚ ਜਿੱਤ ਦਾ ਰੌਲਾ ਹੈ। ਕਿਹੜੇ ਸ਼ਬਦ ਜਿੱਤ ਦਾ ਸਾਰਾ ਸਿਹਰਾ ਆਪਣੇ ਸਿਰ ਬੰਨ੍ਹਣ ਤੋਂ ਸੁਚੇਤ ਕਰਦੇ ਹਨ?','ego',
        option('ego','ਹਉਮੈ ਕਹੈ ਨ ਕੋਇ','ਅਖ਼ੀਰ ਵਿੱਚ ਸਮਝ ਦਾ ਸਬੰਧ ਹਉਮੈ ਤੋਂ ਰਹਿਤ ਬੋਲਾਂ ਨਾਲ ਜੁੜਦਾ ਹੈ।'),
        option('honour','ਹੁਕਮਿ ਮਿਲੈ ਵਡਿਆਈ','ਇੱਥੇ ਮਾਣ ਦੀ ਗੱਲ ਹੈ। ਬੋਲਣ ਵਾਲੇ ਸ਼ਬਦ ਅੱਗੇ ਵੇਖ।')),
      reflection:'ਜਦੋਂ ਤੂੰ ਪਰਦੇ ਪਿੱਛੇ ਹੋਵੇਂ ਉਦੋਂ ਤੂੰ ਚਾਹੇਂਗਾ ਕਿ ਕੋਈ ਕਿਹੜੀ ਗੱਲ ਵੱਲ ਧਿਆਨ ਦੇਵੇ?'
    },
    {
      locale:'en',stage:'young',
      title:'A map with no outside',
      goal:'Distinguish living within Hukam from claiming to explain it fully.',
      misconception:'If the pauri describes Hukam at all, it must offer a complete definition.',
      scene:'In your study notes a circle stands for Hukam. You’ve drawn a dot outside it for people who have yet to understand. Read the first and last lines again before you label the map.',
      explanation:'Guru Nanak Dev Ji says forms and living beings arise in Hukam, the divine order, yet words cannot capture it fully. The pauri includes everyone in Hukam. Understanding it changes how we speak, loosening ਹਉਮੈ, the insistence on “I”.',
      exercises:[
        ask('words','Which phrase warns you about the limits of the map itself?','unsaid',
          option('forms','ਹੁਕਮੀ ਹੋਵਨਿ ਆਕਾਰ','This names forms that come into being. What does the rest of that line say?'),
          option('unsaid','ਹੁਕਮੁ ਨ ਕਹਿਆ ਜਾਈ','A diagram can help us think. Even a detailed one cannot contain all of Hukam.')),
        ask('reading','Where does the dot belong?','inside',
          option('inside','Inside the circle, even before understanding dawns.','ਹੁਕਮੈ ਅੰਦਰਿ ਸਭੁ ਕੋ is inclusive. The next line considers what happens if someone understands.'),
          option('edge','On the edge, moving in with each new insight.','A gradient could show growing understanding. Read ਬਾਹਰਿ ਹੁਕਮ ਨ ਕੋਇ before using it to mark who belongs.'),
          option('outside','Outside until the person can give a definition.','That would make explanation an entrance requirement, despite the opening caution about words.'))
      ],
      recall:ask('recall','At a reading group, someone announces, “I’m the only one who has grasped it.” Which part would you ask to read again?','ego',
        option('ego','The link between understanding Hukam and speaking without ego.','The claim of exclusive insight is worth examining alongside ਹਉਮੈ.'),
        option('forms','The way forms arise.','That begins the pauri. The final line speaks directly to how we express understanding.')),
      reflection:'Where might the words “I don’t fully understand” make space for another person?'
    },
    {
      locale:'hi',stage:'young',
      title:'ऐसा नक़्शा जिसमें कोई बाहर नहीं',
      goal:'हुकम में रहने और उसे पूरी तरह समझा देने का फ़र्क़ देखें।',
      misconception:'पौड़ी में हुकम का ज़िक्र है तो उसकी पूरी परिभाषा भी होगी।',
      scene:'अपनी कॉपी में हुकम के लिए आपने एक गोला बनाया है। जो लोग अभी समझे नहीं, उनके लिए बाहर एक बिंदु लगाया है। नाम लिखने से पहले पहली और आख़िरी पंक्तियाँ फिर पढ़ें।',
      explanation:'गुरु नानक देव जी बताते हैं कि रूप और जीव हुकम में, यानी करतार की रज़ा में, जन्म लेते हैं। फिर भी शब्द इसे पूरा बयान नहीं कर सकते। सब हुकम में हैं। इसकी समझ बोलने का ढंग बदलती है। ਹਉਮੈ, यानी “मैं” की ज़िद, ढीली पड़ती है।',
      exercises:[
        ask('words','कौन से शब्द नक़्शे की अपनी सीमा याद दिलाते हैं?','unsaid',
          option('unsaid','ਹੁਕਮੁ ਨ ਕਹਿਆ ਜਾਈ','नक़्शा सोचने में मदद कर सकता है। कितनी भी बारीकी हो, हुकम पूरा उसमें नहीं समा सकता।'),
          option('forms','ਹੁਕਮੀ ਹੋਵਨਿ ਆਕਾਰ','यहाँ रूपों के जन्म की बात है। इसी पंक्ति में आगे क्या कहा है?')),
        ask('reading','बिंदु कहाँ रखें?','inside',
          option('edge','किनारे पर। समझ बढ़ने के साथ भीतर लाएँ।','समझ बढ़ना ऐसे दिखा सकते हैं। मगर कौन भीतर है, यह तय करने से पहले ਬਾਹਰਿ ਹੁਕਮ ਨ ਕੋਇ पढ़ें।'),
          option('inside','गोले के भीतर, समझ आने से पहले भी।','ਹੁਕਮੈ ਅੰਦਰਿ ਸਭੁ ਕੋ में सब आते हैं। अगली पंक्ति में बात है कि समझ आने पर क्या होता है।'),
          option('outside','बाहर, जब तक वह परिभाषा न बता सके।','इससे समझाना अंदर आने की शर्त बन जाएगी। शुरू में शब्दों की सीमा पर क्या कहा था?'))
      ],
      recall:ask('recall','संगत में कोई कहे, “सिर्फ़ मुझे ही समझ आया है।” किस बात को फिर पढ़ना चाहेंगे?','ego',
        option('forms','रूप कैसे जन्म लेते हैं।','इससे पौड़ी शुरू होती है। आख़िर में अपनी समझ ज़ाहिर करने का ढंग आता है।'),
        option('ego','हुकम समझने और अहंकार के बिना बोलने का रिश्ता।','केवल अपनी समझ का दावा ਹਉਮੈ के साथ रखकर देखने लायक है।')),
      reflection:'कहाँ “मुझे पूरी समझ नहीं है” कहने से किसी और को जगह मिल सकती है?'
    },
    {
      locale:'pa',stage:'young',
      title:'ਅਜਿਹਾ ਨਕਸ਼ਾ ਜਿਸ ਵਿੱਚ ਕੋਈ ਬਾਹਰ ਨਹੀਂ',
      goal:'ਹੁਕਮ ਵਿੱਚ ਰਹਿਣ ਤੇ ਉਸ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਮਝਾ ਦੇਣ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।',
      misconception:'ਪਉੜੀ ਵਿੱਚ ਹੁਕਮ ਦਾ ਜ਼ਿਕਰ ਹੈ ਤਾਂ ਉਸ ਦੀ ਪੂਰੀ ਪਰਿਭਾਸ਼ਾ ਵੀ ਹੋਵੇਗੀ।',
      scene:'ਕਾਪੀ ਵਿੱਚ ਹੁਕਮ ਲਈ ਤੁਸੀਂ ਇੱਕ ਗੋਲ ਦਾਇਰਾ ਵਾਹਿਆ ਹੈ। ਜਿਨ੍ਹਾਂ ਨੂੰ ਅਜੇ ਸਮਝ ਨਹੀਂ ਆਈ ਉਨ੍ਹਾਂ ਲਈ ਬਾਹਰ ਬਿੰਦੀ ਲਾਈ ਹੈ। ਨਾਂ ਲਿਖਣ ਤੋਂ ਪਹਿਲਾਂ ਪਹਿਲੀ ਤੇ ਅਖ਼ੀਰਲੀਆਂ ਪੰਕਤੀਆਂ ਫੇਰ ਪੜ੍ਹੋ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਆਕਾਰ ਤੇ ਜੀਵ ਹੁਕਮ ਵਿੱਚ, ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਵਿੱਚ, ਹੋਂਦ ਵਿੱਚ ਆਉਂਦੇ ਹਨ। ਫੇਰ ਵੀ ਸ਼ਬਦ ਹੁਕਮ ਨੂੰ ਪੂਰਾ ਬਿਆਨ ਨਹੀਂ ਕਰ ਸਕਦੇ। ਸਾਰੇ ਹੁਕਮ ਵਿੱਚ ਹਨ। ਇਸ ਦੀ ਸਮਝ ਬੋਲਣ ਦਾ ਢੰਗ ਬਦਲਦੀ ਹੈ। ਹਉਮੈ, ਭਾਵ “ਮੈਂ” ਦੀ ਜ਼ਿੱਦ, ਢਿੱਲੀ ਪੈਂਦੀ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਨਕਸ਼ੇ ਦੀ ਆਪਣੀ ਹੱਦ ਚੇਤੇ ਕਰਾਉਂਦੇ ਹਨ?','unsaid',
          option('unsaid','ਹੁਕਮੁ ਨ ਕਹਿਆ ਜਾਈ','ਨਕਸ਼ਾ ਸੋਚਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ। ਕਿੰਨੀ ਵੀ ਬਾਰੀਕੀ ਹੋਵੇ, ਹੁਕਮ ਪੂਰਾ ਉਸ ਵਿੱਚ ਨਹੀਂ ਸਮਾ ਸਕਦਾ।'),
          option('forms','ਹੁਕਮੀ ਹੋਵਨਿ ਆਕਾਰ','ਇੱਥੇ ਆਕਾਰਾਂ ਦੇ ਬਣਨ ਦੀ ਗੱਲ ਹੈ। ਇਸੇ ਪੰਕਤੀ ਵਿੱਚ ਅੱਗੇ ਕੀ ਆਖਿਆ ਹੈ?')),
        ask('reading','ਬਿੰਦੀ ਕਿੱਥੇ ਲਾਈਏ?','inside',
          option('outside','ਬਾਹਰ, ਜਦੋਂ ਤੱਕ ਉਹ ਪਰਿਭਾਸ਼ਾ ਨਾ ਦੱਸ ਸਕੇ।','ਇਸ ਨਾਲ ਸਮਝਾਉਣਾ ਅੰਦਰ ਆਉਣ ਦੀ ਸ਼ਰਤ ਬਣ ਜਾਵੇਗਾ। ਸ਼ੁਰੂ ਵਿੱਚ ਸ਼ਬਦਾਂ ਦੀ ਹੱਦ ਬਾਰੇ ਕੀ ਆਖਿਆ ਸੀ?'),
          option('edge','ਕੰਢੇ ਉੱਤੇ। ਸਮਝ ਵਧਣ ਨਾਲ ਅੰਦਰ ਲਿਆਈਏ।','ਸਮਝ ਵਧਣੀ ਇੰਜ ਵਿਖਾ ਸਕਦੇ ਹਾਂ। ਪਰ ਕੌਣ ਅੰਦਰ ਹੈ, ਇਹ ਮਿੱਥਣ ਤੋਂ ਪਹਿਲਾਂ ਬਾਹਰਿ ਹੁਕਮ ਨ ਕੋਇ ਪੜ੍ਹੋ।'),
          option('inside','ਦਾਇਰੇ ਅੰਦਰ, ਸਮਝ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਵੀ।','ਹੁਕਮੈ ਅੰਦਰਿ ਸਭੁ ਕੋ ਵਿੱਚ ਸਾਰੇ ਆਉਂਦੇ ਹਨ। ਅਗਲੀ ਪੰਕਤੀ ਦੱਸਦੀ ਹੈ ਕਿ ਸਮਝ ਆਉਣ ’ਤੇ ਕੀ ਹੁੰਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਸੰਗਤ ਵਿੱਚ ਕੋਈ ਆਖੇ, “ਇੱਕ ਮੈਨੂੰ ਹੀ ਸਮਝ ਆਈ ਹੈ।” ਕਿਹੜੀ ਗੱਲ ਮੁੜ ਪੜ੍ਹੋਗੇ?','ego',
        option('ego','ਹੁਕਮ ਸਮਝਣ ਤੇ ਹਉਮੈ ਤੋਂ ਰਹਿਤ ਬੋਲਾਂ ਦੀ ਸਾਂਝ।','ਇਕੱਲੀ ਆਪਣੀ ਸਮਝ ਦਾ ਦਾਅਵਾ ਹਉਮੈ ਨਾਲ ਰੱਖ ਕੇ ਵੇਖਣ ਵਾਲਾ ਹੈ।'),
        option('forms','ਆਕਾਰ ਕਿਵੇਂ ਬਣਦੇ ਹਨ।','ਇੱਥੋਂ ਪਉੜੀ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ। ਅਖ਼ੀਰ ਵਿੱਚ ਆਪਣੀ ਸਮਝ ਜ਼ਾਹਰ ਕਰਨ ਦਾ ਢੰਗ ਆਉਂਦਾ ਹੈ।')),
      reflection:'ਕਿੱਥੇ “ਮੈਨੂੰ ਪੂਰੀ ਸਮਝ ਨਹੀਂ” ਆਖਣ ਨਾਲ ਕਿਸੇ ਹੋਰ ਲਈ ਥਾਂ ਬਣ ਸਕਦੀ ਹੈ?'
    },
    {
      locale:'en',stage:'adult',
      title:'The urge to explain someone’s loss',
      goal:'Read about difference and suffering without claiming to know the reason for another person’s hardship.',
      misconception:'Knowing that all are in Hukam lets me explain why this happened to someone.',
      scene:'Your workplace closes a department. You keep your position. A colleague loses hers. Over tea she asks, “Why me?” You want an answer that will make sense of it for her.',
      explanation:'In pauri two, Guru Nanak Dev Ji places pain and joy, blessing and wandering within Hukam, the divine order that words cannot exhaust. No one is outside it. The ending turns the question of understanding back towards the ego in our own speech.',
      exercises:[
        ask('reading','What can the contrast between blessing and wandering establish here?','scope',
          option('scope','Different experiences fall within Hukam. I cannot assign a spiritual grade to my colleague.','Read ਇਕਨਾ and ਇਕਿ alongside ਸਭੁ ਕੋ. The pauri spans differences without giving you a verdict on this person.'),
          option('grade','Keeping my position shows that I am the one who received grace.','Relief is understandable. The text does not identify a staffing decision with a judgment of spiritual worth.')),
        ask('application','What reply best reflects the limits the pauri places on your own words?','listen',
          option('reason','“This had to happen to teach you something.”','Finding meaning may help her later. Claiming to know the purpose of her loss goes beyond what you know.'),
          option('listen','“I don’t know why. I’m here. Would it help to talk or to work out the next step together?”','You leave space for her experience and offer help without claiming to know the whole of Hukam.'),
          option('parallel','“I know exactly how it feels. Let me tell you what happened to me.”','A shared story can help. “Exactly” may close off the part of her experience that differs.'))
      ],
      recall:ask('recall','A project succeeds and you hear yourself saying, “It was all me.” What does the closing line invite you to notice?','ego',
        option('words','The number of times I used the pronoun “I”.','Counting pronouns can miss an attitude. It is possible to name your contribution honestly.'),
        option('ego','The claim that I alone brought about the result.','ਹਉਮੈ points to the self taking centre stage. Your effort can be real without explaining the whole outcome.')),
      reflection:'When might a question offer more comfort than an explanation?'
    },
    {
      locale:'hi',stage:'adult',
      title:'किसी और के दुख की वजह बताने की जल्दी',
      goal:'दुख और फ़र्क़ की बात को किसी के संकट की वजह जानने का दावा किए बिना पढ़ें।',
      misconception:'सब हुकम में हैं तो मैं बता सकता हूँ कि किसी के साथ ऐसा क्यों हुआ।',
      scene:'दफ़्तर में एक विभाग बंद हो गया। आपकी नौकरी बची रही। एक सहकर्मी की चली गई। चाय पर वह पूछती हैं, “मेरे साथ ही क्यों?” आपका मन है कि कोई ऐसा जवाब दें जिससे उन्हें बात समझ आए।',
      explanation:'दूसरी पौड़ी में गुरु नानक देव जी दुख-सुख, बख़्शिश और भटकने को हुकम में रखते हैं। करतार की इस रज़ा को शब्दों में पूरा नहीं बाँध सकते। कोई इससे बाहर नहीं है। आख़िरी पंक्ति अपनी समझ और अपने बोल में छिपे अहंकार की ओर ध्यान ले जाती है।',
      exercises:[
        ask('reading','बख़्शिश और भटकने की बात से यहाँ क्या समझ सकते हैं?','scope',
          option('grade','मेरी नौकरी बची है, इसलिए बख़्शिश मुझे मिली है।','राहत मिलना समझ आता है। पंक्ति नौकरी के फ़ैसले को किसी की आत्मिक योग्यता का फ़ैसला नहीं कहती।'),
          option('scope','अलग अनुभव हुकम में हैं। मैं सहकर्मी की आत्मिक दशा का फ़ैसला नहीं कर सकता।','ਇਕਨਾ और ਇਕਿ को ਸਭੁ ਕੋ के साथ पढ़ें। अलग हालात की बात है। इस व्यक्ति के बारे में फ़ैसला कहाँ है?')),
        ask('application','पौड़ी में शब्दों की सीमा को समझते हुए कौन सा जवाब देंगे?','listen',
          option('listen','“मुझे नहीं पता क्यों। मैं साथ हूँ। बात करना चाहेंगी या अगला कदम मिलकर सोचें?”','आपने उनकी बात के लिए जगह छोड़ी और पूरा हुकम जानने का दावा किए बिना मदद की पेशकश की।'),
          option('parallel','“मैं ठीक जानता हूँ कैसा लगता है। मेरी कहानी सुनिए।”','अपना अनुभव मदद कर सकता है। “ठीक जानता हूँ” से उनके अलग अनुभव की जगह कम पड़ सकती है।'),
          option('reason','“आपको कुछ सिखाने के लिए ऐसा होना ही था।”','उन्हें इस घटना में आगे कोई अर्थ मिल सकता है। अभी उसका मक़सद बताना आपकी जानकारी से बाहर है।'))
      ],
      recall:ask('recall','काम सफल हुआ। मुँह से निकला, “सब मैंने किया।” आख़िरी पंक्ति किस बात पर ध्यान दिलाती है?','ego',
        option('ego','यह दावा कि नतीजा अकेले मेरी वजह से निकला।','ਹਉਮੈ में अपना आप बीच में आ जाता है। आपकी मेहनत सच्ची हो सकती है, भले ही नतीजे की वह अकेली वजह न हो।'),
        option('words','कितनी बार “मैं” शब्द बोला।','शब्द गिनने से रवैया छूट सकता है। अपना योगदान ईमानदारी से भी बता सकते हैं।')),
      reflection:'कब किसी वजह से ज़्यादा एक सवाल सुकून दे सकता है?'
    },
    {
      locale:'pa',stage:'adult',
      title:'ਕਿਸੇ ਹੋਰ ਦੇ ਦੁੱਖ ਦਾ ਕਾਰਨ ਦੱਸਣ ਦੀ ਕਾਹਲ',
      goal:'ਦੁੱਖ ਤੇ ਵਖਰੇਵੇਂ ਦੀ ਗੱਲ ਕਿਸੇ ਦੀ ਔਖ ਦਾ ਕਾਰਨ ਜਾਣਨ ਦਾ ਦਾਅਵਾ ਕੀਤੇ ਬਿਨਾਂ ਪੜ੍ਹੋ।',
      misconception:'ਸਾਰੇ ਹੁਕਮ ਵਿੱਚ ਹਨ ਤਾਂ ਮੈਂ ਦੱਸ ਸਕਦਾ ਹਾਂ ਕਿ ਕਿਸੇ ਨਾਲ ਇੰਜ ਕਿਉਂ ਹੋਇਆ।',
      scene:'ਦਫ਼ਤਰ ਦਾ ਇੱਕ ਮਹਿਕਮਾ ਬੰਦ ਹੋ ਗਿਆ। ਤੁਹਾਡੀ ਨੌਕਰੀ ਬਚ ਗਈ। ਇੱਕ ਸਾਥਣ ਦੀ ਚਲੀ ਗਈ। ਚਾਹ ਪੀਂਦਿਆਂ ਉਹ ਪੁੱਛਦੀ ਹੈ, “ਮੇਰੇ ਨਾਲ ਹੀ ਕਿਉਂ?” ਤੁਹਾਡਾ ਜੀ ਕਰਦਾ ਹੈ ਕਿ ਕੋਈ ਅਜਿਹਾ ਜਵਾਬ ਦਿਓ ਜਿਸ ਨਾਲ ਉਹਨੂੰ ਗੱਲ ਸਮਝ ਆ ਜਾਵੇ।',
      explanation:'ਦੂਜੀ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੁੱਖ-ਸੁੱਖ, ਬਖ਼ਸ਼ਿਸ਼ ਤੇ ਭਟਕਣ ਨੂੰ ਹੁਕਮ ਵਿੱਚ ਰੱਖਦੇ ਹਨ। ਕਰਤਾਰ ਦੀ ਇਸ ਰਜ਼ਾ ਨੂੰ ਸ਼ਬਦਾਂ ਵਿੱਚ ਪੂਰਾ ਨਹੀਂ ਬੰਨ੍ਹ ਸਕਦੇ। ਕੋਈ ਇਸ ਤੋਂ ਬਾਹਰ ਨਹੀਂ। ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਧਿਆਨ ਆਪਣੀ ਸਮਝ ਤੇ ਆਪਣੇ ਬੋਲਾਂ ਵਿਚਲੀ ਹਉਮੈ ਵੱਲ ਲੈ ਜਾਂਦੀ ਹੈ।',
      exercises:[
        ask('reading','ਬਖ਼ਸ਼ਿਸ਼ ਤੇ ਭਟਕਣ ਦੀ ਗੱਲ ਤੋਂ ਇੱਥੇ ਕੀ ਸਮਝ ਸਕਦੇ ਹਾਂ?','scope',
          option('scope','ਵੱਖੋ-ਵੱਖ ਅਨੁਭਵ ਹੁਕਮ ਵਿੱਚ ਹਨ। ਮੈਂ ਸਾਥਣ ਦੀ ਆਤਮਕ ਹਾਲਤ ਦਾ ਫ਼ੈਸਲਾ ਨਹੀਂ ਕਰ ਸਕਦਾ।','ਇਕਨਾ ਤੇ ਇਕਿ ਨੂੰ ਸਭੁ ਕੋ ਨਾਲ ਪੜ੍ਹੋ। ਗੱਲ ਵੱਖਰੀਆਂ ਹਾਲਤਾਂ ਦੀ ਹੈ। ਤੁਹਾਡੀ ਸਾਥਣ ਬਾਰੇ ਫ਼ੈਸਲਾ ਕਿੱਥੇ ਹੈ?'),
          option('grade','ਮੇਰੀ ਨੌਕਰੀ ਬਚੀ ਹੈ, ਇਸ ਕਰਕੇ ਬਖ਼ਸ਼ਿਸ਼ ਮੈਨੂੰ ਮਿਲੀ ਹੈ।','ਸੁਖ ਦਾ ਸਾਹ ਆਉਣਾ ਸਮਝ ਪੈਂਦਾ ਹੈ। ਪੰਕਤੀ ਨੌਕਰੀ ਦੇ ਫ਼ੈਸਲੇ ਨੂੰ ਕਿਸੇ ਦੀ ਆਤਮਕ ਯੋਗਤਾ ਦਾ ਫ਼ੈਸਲਾ ਨਹੀਂ ਆਖਦੀ।')),
        ask('application','ਪਉੜੀ ਵਿੱਚ ਸ਼ਬਦਾਂ ਦੀ ਹੱਦ ਸਮਝਦਿਆਂ ਕਿਹੜਾ ਜਵਾਬ ਦਿਓਗੇ?','listen',
          option('parallel','“ਮੈਨੂੰ ਐਨ ਪਤਾ ਹੈ ਕਿਵੇਂ ਲੱਗਦਾ ਹੈ। ਮੇਰੀ ਗੱਲ ਸੁਣੋ।”','ਆਪਣੇ ਬਾਰੇ ਦੱਸਣਾ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ। “ਐਨ ਪਤਾ ਹੈ” ਨਾਲ ਉਹਦੇ ਵੱਖਰੇ ਅਨੁਭਵ ਲਈ ਥਾਂ ਘਟ ਸਕਦੀ ਹੈ।'),
          option('reason','“ਤੁਹਾਨੂੰ ਕੁਝ ਸਿਖਾਉਣ ਲਈ ਇੰਜ ਹੋਣਾ ਹੀ ਸੀ।”','ਉਹਨੂੰ ਅੱਗੇ ਜਾ ਕੇ ਇਸ ਘਟਨਾ ਦਾ ਕੋਈ ਅਰਥ ਲੱਭ ਸਕਦਾ ਹੈ। ਹੁਣੇ ਇਸ ਦਾ ਮਕਸਦ ਦੱਸਣਾ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਤੋਂ ਬਾਹਰ ਹੈ।'),
          option('listen','“ਮੈਨੂੰ ਪਤਾ ਨਹੀਂ ਕਿਉਂ। ਮੈਂ ਨਾਲ ਹਾਂ। ਗੱਲ ਕਰਨੀ ਹੈ ਜਾਂ ਅਗਲਾ ਕਦਮ ਰਲ ਕੇ ਸੋਚੀਏ?”','ਤੁਸੀਂ ਉਹਦੀ ਗੱਲ ਲਈ ਥਾਂ ਛੱਡੀ ਤੇ ਪੂਰਾ ਹੁਕਮ ਜਾਣਨ ਦਾ ਦਾਅਵਾ ਕੀਤੇ ਬਿਨਾਂ ਮਦਦ ਦੀ ਪੇਸ਼ਕਸ਼ ਕੀਤੀ।'))
      ],
      recall:ask('recall','ਕੰਮ ਨੇਪਰੇ ਚੜ੍ਹਿਆ। ਮੂੰਹੋਂ ਨਿਕਲਿਆ, “ਸਾਰਾ ਮੈਂ ਕੀਤਾ।” ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਕਿਹੜੀ ਗੱਲ ਵੱਲ ਧਿਆਨ ਦਿਵਾਉਂਦੀ ਹੈ?','ego',
        option('words','ਕਿੰਨੀ ਵਾਰ “ਮੈਂ” ਸ਼ਬਦ ਬੋਲਿਆ।','ਸ਼ਬਦ ਗਿਣਦਿਆਂ ਸੋਚ ਅਣਡਿੱਠੀ ਰਹਿ ਸਕਦੀ ਹੈ। ਆਪਣਾ ਹਿੱਸਾ ਇਮਾਨਦਾਰੀ ਨਾਲ ਵੀ ਦੱਸ ਸਕਦੇ ਹੋ।'),
        option('ego','ਇਹ ਦਾਅਵਾ ਕਿ ਨਤੀਜਾ ਇਕੱਲੇ ਮੇਰੇ ਕਰਕੇ ਨਿਕਲਿਆ।','ਹਉਮੈ ਵਿੱਚ ਆਪਣਾ ਆਪ ਮੂਹਰੇ ਆ ਜਾਂਦਾ ਹੈ। ਤੁਹਾਡੀ ਮਿਹਨਤ ਸੱਚੀ ਹੋ ਸਕਦੀ ਹੈ, ਭਾਵੇਂ ਨਤੀਜੇ ਦਾ ਇਕੱਲਾ ਕਾਰਨ ਨਾ ਹੋਵੇ।')),
      reflection:'ਕਦੋਂ ਕਿਸੇ ਕਾਰਨ ਨਾਲੋਂ ਵੱਧ ਇੱਕ ਸਵਾਲ ਧਰਵਾਸ ਦੇ ਸਕਦਾ ਹੈ?'
    }
  ]
};
