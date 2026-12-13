import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const awareness:Objective = {
  id:'japji.13', order:13, passageId:'japji.13',
  lineIds:['jp.091','jp.092','jp.093','jp.094','jp.095','jp.096'],
  author:'Guru Nanak Dev Ji', ang:3, prerequisites:['japji.12'],
  quote:`ਮੰਨੈ ਸੁਰਤਿ ਹੋਵੈ ਮਨਿ ਬੁਧਿ ॥
ਮੰਨੈ ਸਗਲ ਭਵਣ ਕੀ ਸੁਧਿ ॥
ਮੰਨੈ ਮੁਹਿ ਚੋਟਾ ਨਾ ਖਾਇ ॥
ਮੰਨੈ ਜਮ ਕੈ ਸਾਥਿ ਨ ਜਾਇ ॥
ਐਸਾ ਨਾਮੁ ਨਿਰੰਜਨੁ ਹੋਇ ॥
ਜੇ ਕੋ ਮੰਨਿ ਜਾਣੈ ਮਨਿ ਕੋਇ ॥੧੩॥`,
  variants:[
    {
      stage:'child', locale:'en',
      title:'Beyond the red swing',
      goal:'Follow attention from one mind to a much bigger world.',
      misconception:'Paying attention means seeing only what I want.',
      scene:'All you can see is the red swing. Then you notice a tiny shoe on the ground and a child hopping along in one sock.',
      explanation:'Guru Nanak Dev Ji tells how taking Naam, the Name of the One, to heart wakes up our understanding. First we hear about the mind. Then the picture grows to take in all the worlds!',
      exercises:[
        ask('words','Which words make the picture big enough for all the worlds?','worlds',
          option('worlds','ਸਗਲ ਭਵਣ','ਸਗਲ means all. The picture has grown much bigger.'),
          option('mind','ਮਨਿ ਬੁਧਿ','Here we are still in the mind. Try the next line.')),
        ask('application','Which question shows your attention growing?','shoe',
          option('turn','How many turns can I fit in?','You are thinking ahead, still about the swing.'),
          option('shoe','Could that shoe belong to the hopping child?','You want a turn and now you see someone else’s need too.'))
      ],
      recall:ask('recall','You look up from your plate. What would show a wider view?','table',
        option('table','I see who is still waiting for a plate.','You took in more of the table. Think of how the second line opens out.'),
        option('count','I count the peas on my plate.','That takes care, but your eyes are still on one plate.')),
      reflection:'What did you spot today just by looking up?'
    },
    {
      stage:'child', locale:'hi',
      title:'लाल झूले के आगे',
      goal:'देखो ध्यान एक मन से कितनी दूर तक जाता है।',
      misconception:'ध्यान देने का मतलब बस अपनी पसंद की चीज़ देखना है।',
      scene:'तुम्हें बस लाल झूला दिख रहा है। फिर नीचे एक छोटा सा जूता दिखा। पास में एक बच्चा एक पैर में सिर्फ़ मोज़ा पहने फुदक रहा है।',
      explanation:'गुरु नानक देव जी बताते हैं कि करतार के नाम में मन लगे तो समझ जागती है। पहले मन की बात आती है। फिर देखो, कितनी बड़ी तस्वीर है। सारे लोक उसमें आ गए!',
      exercises:[
        ask('words','किन शब्दों में सारे लोक आ गए?','worlds',
          option('mind','ਮਨਿ ਬੁਧਿ','अभी मन की बात चल रही है। अगली पंक्ति देखो।'),
          option('worlds','ਸਗਲ ਭਵਣ','ਸਗਲ यानी सारे। तस्वीर कितनी बड़ी हो गई!')),
        ask('application','किस सवाल से लगता है कि ध्यान झूले से आगे गया?','shoe',
          option('shoe','यह जूता उस फुदकते बच्चे का तो नहीं?','तुम्हें झूलना भी है और अब किसी और की ज़रूरत भी दिखी।'),
          option('turn','मुझे कितनी बार झूलने को मिलेगा?','आगे की सोच रहे हो, मगर अभी ध्यान झूले पर है।'))
      ],
      recall:ask('recall','खाते वक़्त नज़र उठी। किस बात से पता चलेगा कि ध्यान का दायरा बढ़ा?','table',
        option('count','मैंने अपनी थाली में मटर गिने।','ध्यान तो दिया, पर एक ही थाली पर।'),
        option('table','मैंने देखा कि किसे अभी थाली नहीं मिली।','अब आसपास बैठे लोग भी दिखे। दूसरी पंक्ति में भी तस्वीर बड़ी हुई थी।')),
      reflection:'आज नज़र उठाई तो क्या नया दिखा?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਲਾਲ ਪੀਂਘ ਤੋਂ ਅੱਗੇ',
      goal:'ਵੇਖ ਧਿਆਨ ਇਕ ਮਨ ਤੋਂ ਕਿੰਨੀ ਦੂਰ ਜਾਂਦਾ ਹੈ।',
      misconception:'ਧਿਆਨ ਦੇਣ ਦਾ ਮਤਲਬ ਹੈ ਬੱਸ ਆਪਣੀ ਪਸੰਦ ਦੀ ਚੀਜ਼ ਵੇਖਣੀ।',
      scene:'ਤੈਨੂੰ ਬੱਸ ਲਾਲ ਪੀਂਘ ਦਿਸਦੀ ਹੈ। ਫੇਰ ਭੁੰਜੇ ਇਕ ਨਿੱਕੀ ਜਿਹੀ ਜੁੱਤੀ ਦਿਸੀ। ਕੋਲ ਇਕ ਬੱਚਾ ਇਕ ਪੈਰ ਵਿਚ ਕੱਲੀ ਜੁਰਾਬ ਪਾਈ ਟੱਪ ਰਿਹਾ ਹੈ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਕਰਤਾਰ ਦੇ ਨਾਮ ਵਿਚ ਮਨ ਲੱਗੇ ਤਾਂ ਸੂਝ ਜਾਗਦੀ ਹੈ। ਪਹਿਲਾਂ ਮਨ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ। ਫੇਰ ਵੇਖ ਤਸਵੀਰ ਕਿੰਨੀ ਵੱਡੀ ਹੋ ਗਈ। ਸਾਰੇ ਜਹਾਨ ਉਸ ਵਿਚ ਆ ਗਏ!',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿਚ ਸਾਰੇ ਜਹਾਨ ਆ ਗਏ?','worlds',
          option('worlds','ਸਗਲ ਭਵਣ','ਸਗਲ ਮਤਲਬ ਸਾਰੇ। ਕਿੱਡੀ ਵੱਡੀ ਤਸਵੀਰ ਬਣ ਗਈ!'),
          option('mind','ਮਨਿ ਬੁਧਿ','ਅਜੇ ਮਨ ਦੀ ਗੱਲ ਹੋ ਰਹੀ ਹੈ। ਅਗਲੀ ਤੁਕ ਵੇਖ।')),
        ask('application','ਕਿਹੜੇ ਸਵਾਲ ਤੋਂ ਲੱਗਦਾ ਹੈ ਕਿ ਧਿਆਨ ਪੀਂਘ ਤੋਂ ਅੱਗੇ ਗਿਆ?','shoe',
          option('turn','ਮੈਨੂੰ ਕਿੰਨੇ ਝੂਟੇ ਮਿਲਣਗੇ?','ਸੋਚ ਤਾਂ ਅੱਗੇ ਦੀ ਹੈ ਪਰ ਧਿਆਨ ਅਜੇ ਪੀਂਘ ਉੱਤੇ ਹੈ।'),
          option('shoe','ਇਹ ਜੁੱਤੀ ਉਸ ਟੱਪਦੇ ਬੱਚੇ ਦੀ ਤਾਂ ਨਹੀਂ?','ਤੈਨੂੰ ਝੂਟੇ ਵੀ ਲੈਣੇ ਹਨ ਤੇ ਹੁਣ ਕਿਸੇ ਹੋਰ ਦੀ ਲੋੜ ਵੀ ਦਿਸੀ।'))
      ],
      recall:ask('recall','ਰੋਟੀ ਖਾਂਦਿਆਂ ਸਿਰ ਚੁੱਕਿਆ। ਕਿਹੜੀ ਗੱਲ ਤੋਂ ਪਤਾ ਲੱਗੇਗਾ ਕਿ ਧਿਆਨ ਹੋਰ ਪਾਸੇ ਵੀ ਗਿਆ?','table',
        option('table','ਮੈਂ ਵੇਖਿਆ ਕਿ ਅਜੇ ਕਿਹਨੂੰ ਥਾਲੀ ਨਹੀਂ ਮਿਲੀ।','ਹੁਣ ਕੋਲ ਬੈਠੇ ਜੀਅ ਵੀ ਦਿਸੇ। ਦੂਜੀ ਤੁਕ ਵਿਚ ਵੀ ਤਸਵੀਰ ਵੱਡੀ ਹੋਈ ਸੀ।'),
        option('count','ਮੈਂ ਆਪਣੀ ਥਾਲੀ ਦੇ ਮਟਰ ਗਿਣੇ।','ਧਿਆਨ ਤਾਂ ਦਿੱਤਾ ਪਰ ਇੱਕੋ ਥਾਲੀ ਵੱਲ।')),
      reflection:'ਅੱਜ ਸਿਰ ਚੁੱਕ ਕੇ ਕੀ ਨਵਾਂ ਵੇਖਿਆ?'
    },
    {
      stage:'teen', locale:'en',
      title:'The missing half of the photo',
      goal:'Connect awareness with using your judgement.',
      misconception:'Trust means accepting the first story I hear.',
      scene:'A photo in the team chat shows a player walking off with the trophy. “He kept it!” Someone else says the coach is just outside the frame.',
      explanation:'Four lines start with ਮੰਨੈ. Taking Naam to heart goes with alertness and understanding in the very first line. Think how trust in the One might sharpen the questions you ask about a photo.',
      exercises:[
        ask('words','Which word for understanding closes the first line?','wisdom',
          option('scope','ਸੁਧਿ','This ends the next line about awareness of all worlds.'),
          option('wisdom','ਬੁਧਿ','Look back along the line to ਸੁਰਤਿ. Awareness and understanding go together.')),
        ask('application','Which reply uses both attention and judgement?','frame',
          option('coach','“The coach must have it. That sounds fairer.”','A kinder guess still fills in the missing part.'),
          option('frame','“I see him carrying it. Did anyone see what happened next?”','You separate what is visible from the claim about keeping it.'),
          option('votes','“Let’s ask which story most of us believe.”','People can share a hunch without seeing the next moment.'))
      ],
      recall:ask('recall','A classmate says ਮੰਨੈ means switching off questions. Which detail challenges that?','mind',
        option('mind','The opening joins trust to understanding.','ਬੁਧਿ gives judgement a place in the very first line.'),
        option('four','The word appears four times.','The count gives you a pattern. What comes after the first one?')),
      reflection:'When did a second look change your first impression?'
    },
    {
      stage:'teen', locale:'hi',
      title:'तस्वीर के बाहर',
      goal:'ध्यान देने और अपनी समझ से काम लेने को जोड़ो।',
      misconception:'भरोसा करने का मतलब पहली बात सच मान लेना है।',
      scene:'टीम की चैट में फ़ोटो आया। एक खिलाड़ी ट्रॉफ़ी ले जा रहा है। “उसने रख ली!” कोई बोला। दूसरे ने कहा कि बस तस्वीर से बाहर कोच खड़े हैं।',
      explanation:'चार पंक्तियाँ ਮੰਨੈ से शुरू होती हैं। पहली में ही करतार के नाम में विश्वास के साथ ध्यान और समझ आते हैं। सोचो, यह समझ फ़ोटो देखकर सवाल पूछने में कैसे काम आ सकती है।',
      exercises:[
        ask('words','पहली पंक्ति के अंत में समझ के लिए कौन सा शब्द है?','wisdom',
          option('wisdom','ਬੁਧਿ','इसी पंक्ति में पीछे ਸੁਰਤਿ देखो। ध्यान और समझ साथ हैं।'),
          option('scope','ਸੁਧਿ','इससे अगली पंक्ति ख़त्म होती है, जहाँ सारे लोकों की सुध है।')),
        ask('application','किस जवाब में ध्यान और समझ दोनों दिखते हैं?','frame',
          option('frame','“वह ले जा रहा है। आगे क्या हुआ, किसी ने देखा?”','तुमने जो दिखा उसे ट्रॉफ़ी रख लेने के दावे से अलग रखा।'),
          option('votes','“देखें ज़्यादा लोग किसकी बात मानते हैं।”','बिना आगे का हाल देखे कई लोगों का अंदाज़ा एक हो सकता है।'),
          option('coach','“कोच के पास ही होगी। यही ठीक लगता है।”','अच्छा सोचने पर भी तस्वीर के बाहर की बात अभी अंदाज़ा है।'))
      ],
      recall:ask('recall','साथी ने कहा ਕਿ ਮੰਨੈ का मतलब है सवाल करना छोड़ देना। कौन सी बात फिर सोचने पर मजबूर करती है?','mind',
        option('four','शब्द चार बार आया है।','गिनती से ढंग दिखता है। पहली बार के बाद क्या आता है?'),
        option('mind','शुरू में विश्वास के साथ समझ है।','ਬੁਧਿ पहली ही पंक्ति में समझ को जगह देता है।')),
      reflection:'दोबारा देखने पर तुम्हारी पहली राय कब बदली?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਤਸਵੀਰ ਤੋਂ ਬਾਹਰ',
      goal:'ਧਿਆਨ ਦੇਣ ਤੇ ਆਪਣੀ ਸਮਝ ਵਰਤਣ ਨੂੰ ਜੋੜੋ।',
      misconception:'ਭਰੋਸਾ ਕਰਨ ਦਾ ਮਤਲਬ ਹੈ ਪਹਿਲੀ ਸੁਣੀ ਗੱਲ ਮੰਨ ਲੈਣੀ।',
      scene:'ਟੀਮ ਦੀ ਗੱਲਬਾਤ ਵਿਚ ਫ਼ੋਟੋ ਆਈ। ਇਕ ਖਿਡਾਰੀ ਟਰਾਫ਼ੀ ਲੈ ਕੇ ਜਾ ਰਿਹਾ ਹੈ। “ਉਹਨੇ ਰੱਖ ਲਈ!” ਕਿਸੇ ਨੇ ਕਿਹਾ। ਦੂਜਾ ਕਹਿੰਦਾ ਕੋਚ ਕੋਲ ਹੀ ਖੜ੍ਹਾ ਹੈ, ਬੱਸ ਫ਼ੋਟੋ ਵਿਚ ਨਹੀਂ ਆਇਆ।',
      explanation:'ਚਾਰ ਤੁਕਾਂ ਮੰਨੈ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ। ਪਹਿਲੀ ਵਿਚ ਹੀ ਕਰਤਾਰ ਦੇ ਨਾਮ ਉੱਤੇ ਪਰਤੀਤ ਨਾਲ ਸੁਰਤ ਤੇ ਬੁੱਧ ਦਾ ਜ਼ਿਕਰ ਹੈ। ਸੋਚ ਕਿ ਫ਼ੋਟੋ ਵੇਖ ਕੇ ਸਵਾਲ ਪੁੱਛਣ ਵੇਲੇ ਇਹ ਸੂਝ ਕਿਵੇਂ ਕੰਮ ਆ ਸਕਦੀ ਹੈ।',
      exercises:[
        ask('words','ਪਹਿਲੀ ਤੁਕ ਦੇ ਅੰਤ ਵਿਚ ਸਮਝ ਲਈ ਕਿਹੜਾ ਸ਼ਬਦ ਹੈ?','wisdom',
          option('scope','ਸੁਧਿ','ਇਹ ਅਗਲੀ ਤੁਕ ਦੇ ਅੰਤ ਵਿਚ ਹੈ ਜਿੱਥੇ ਸਾਰੇ ਭਵਨਾਂ ਦੀ ਸੋਝੀ ਦੀ ਗੱਲ ਹੈ।'),
          option('wisdom','ਬੁਧਿ','ਇਸੇ ਤੁਕ ਵਿਚ ਪਿੱਛੇ ਸੁਰਤਿ ਵੇਖ। ਧਿਆਨ ਤੇ ਸਮਝ ਇਕੱਠੇ ਹਨ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿਚ ਧਿਆਨ ਤੇ ਸਮਝ ਦੋਵੇਂ ਦਿਸਦੇ ਹਨ?','frame',
          option('coach','“ਕੋਚ ਕੋਲ ਹੀ ਹੋਣੀ ਹੈ। ਇਹੋ ਗੱਲ ਠੀਕ ਲੱਗਦੀ ਹੈ।”','ਚੰਗਾ ਸੋਚਿਆਂ ਵੀ ਫ਼ੋਟੋ ਤੋਂ ਬਾਹਰਲੀ ਗੱਲ ਅਜੇ ਅੰਦਾਜ਼ਾ ਹੈ।'),
          option('votes','“ਵੇਖੀਏ ਬਹੁਤੇ ਜਣੇ ਕਿਹਦੀ ਗੱਲ ਮੰਨਦੇ ਹਨ।”','ਅੱਗੇ ਜੋ ਹੋਇਆ ਬਿਨਾਂ ਵੇਖੇ ਵੀ ਕਈਆਂ ਦਾ ਅੰਦਾਜ਼ਾ ਇੱਕੋ ਹੋ ਸਕਦਾ ਹੈ।'),
          option('frame','“ਲੈ ਕੇ ਤਾਂ ਜਾ ਰਿਹਾ ਹੈ। ਅੱਗੇ ਕੀ ਹੋਇਆ, ਕਿਸੇ ਵੇਖਿਆ?”','ਜੋ ਦਿਸਿਆ ਉਹਨੂੰ ਤੂੰ ਟਰਾਫ਼ੀ ਰੱਖ ਲੈਣ ਦੇ ਦਾਅਵੇ ਤੋਂ ਵੱਖ ਰੱਖਿਆ।'))
      ],
      recall:ask('recall','ਸਾਥੀ ਨੇ ਕਿਹਾ ਮੰਨੈ ਦਾ ਮਤਲਬ ਹੈ ਸਵਾਲ ਕਰਨੇ ਛੱਡ ਦੇਣੇ। ਕਿਹੜੀ ਗੱਲ ਮੁੜ ਸੋਚਣ ਲਾਉਂਦੀ ਹੈ?','mind',
        option('mind','ਸ਼ੁਰੂ ਵਿਚ ਪਰਤੀਤ ਨਾਲ ਸਮਝ ਵੀ ਹੈ।','ਬੁਧਿ ਪਹਿਲੀ ਤੁਕ ਵਿਚ ਹੀ ਸਮਝ ਨੂੰ ਥਾਂ ਦਿੰਦਾ ਹੈ।'),
        option('four','ਸ਼ਬਦ ਚਾਰ ਵਾਰ ਆਇਆ।','ਗਿਣਤੀ ਤੋਂ ਬਣਤਰ ਦਿਸਦੀ ਹੈ। ਪਹਿਲੀ ਵਾਰ ਮਗਰੋਂ ਕੀ ਆਇਆ?')),
      reflection:'ਦੂਜੀ ਵਾਰ ਵੇਖਣ ਉੱਤੇ ਤੇਰੀ ਪਹਿਲੀ ਰਾਇ ਕਦੋਂ ਬਦਲੀ?'
    },
    {
      stage:'young', locale:'en',
      title:'Two lines for a planetarium',
      goal:'Trace the shift in scale without claiming every fact.',
      misconception:'Insight into creation gives me every scientific answer.',
      scene:'Under a dome of stars, you are choosing a title for a discussion of the first two lines. A friend suggests “The secret of every planet”.',
      explanation:'The previous pauri asks what words can capture. Here Guru Nanak Dev Ji traces what opens up through trust in Naam. Awareness reaches from within the mind to all realms of creation.',
      exercises:[
        ask('reading','Which pair follows that movement in order?','scale',
          option('scale','ਮਨਿ ਬੁਧਿ → ਸਗਲ ਭਵਣ','The view expands from the mind to all worlds.'),
          option('reverse','ਸਗਲ ਭਵਣ → ਮਨਿ ਬੁਧਿ','This would take you from the stars back inside. Read the openings again.')),
        ask('application','Which title stays closest to both lines?','wider',
          option('planets','“How to know every planet’s orbit”','A precise orbit needs measurements. The lines describe spiritual insight.'),
          option('wider','“A mind awake to all creation”','This keeps the inner change and the breadth of what comes into view.'))
      ],
      recall:ask('recall','Someone claims faith settles an argument about the age of a rock. What does the pauri support?','insight',
        option('insight','Awareness of creation through trust in Naam.','The verse gives no date or test for a rock.'),
        option('date','An exact age known through faith.','All realms signals breadth. Look for what the first line says about the mind.')),
      reflection:'Where do you feel the shift in scale most strongly?'
    },
    {
      stage:'young', locale:'hi',
      title:'तारामंडल में दो पंक्तियाँ',
      goal:'समझ का दायरा बढ़ने और हर तथ्य जान लेने का फ़र्क़ पहचानें।',
      misconception:'सृष्टि की सूझ से विज्ञान का हर जवाब मिलता है।',
      scene:'तारों भरे गुम्बद तले पहली दो पंक्तियों पर चर्चा होनी है। साथी ने शीर्षक सुझाया, “हर ग्रह का रहस्य”।',
      explanation:'पिछली पौड़ी में सवाल था कि शब्द कितना समेट पाते हैं। यहाँ गुरु नानक देव जी बताते हैं कि नाम में मन लगने पर क्या खुलता है। मन के भीतर से नज़र सृष्टि के सारे लोकों तक जाती है।',
      exercises:[
        ask('reading','किस जोड़ी में यही क्रम है?','scale',
          option('reverse','ਸਗਲ ਭਵਣ → ਮਨਿ ਬੁਧਿ','यह क्रम तारों से मन में लौटता है। आरंभ फिर पढ़ें।'),
          option('scale','ਮਨਿ ਬੁਧਿ → ਸਗਲ ਭਵਣ','मन की समझ से सारे लोकों तक नज़र जाती है।')),
        ask('application','किस शीर्षक में दोनों पंक्तियों का भाव आता है?','wider',
          option('wider','“सारी सृष्टि के प्रति जागा मन”','मन में बदलाव और नज़र की पहुँच दोनों आए।'),
          option('planets','“हर ग्रह की कक्षा कैसे जानें”','कक्षा की गणना के लिए माप चाहिए। यहाँ आत्मिक सूझ की बात है।'))
      ],
      recall:ask('recall','कोई कहता है कि श्रद्धा से चट्टान की उम्र का विवाद सुलझ जाएगा। पौड़ी किस बात का आधार देती है?','insight',
        option('date','श्रद्धा से सही उम्र जानने का।','सारे लोक विस्तार बताते हैं। पहली पंक्ति में मन की बात देखें।'),
        option('insight','नाम में मन लगने से सृष्टि की सूझ मिलने का।','पौड़ी चट्टान की तारीख़ या जाँच की विधि नहीं बताती।')),
      reflection:'नज़र का दायरा बढ़ता हुआ सबसे साफ़ कहाँ दिखा?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਤਾਰਾ ਘਰ ਵਿਚ ਦੋ ਤੁਕਾਂ',
      goal:'ਸੂਝ ਦਾ ਘੇਰਾ ਵਧਣ ਤੇ ਹਰ ਤੱਥ ਜਾਣ ਲੈਣ ਦਾ ਫ਼ਰਕ ਪਛਾਣੋ।',
      misconception:'ਸ੍ਰਿਸ਼ਟੀ ਦੀ ਸੋਝੀ ਪਿਆਂ ਵਿਗਿਆਨ ਦਾ ਹਰ ਜਵਾਬ ਮਿਲ ਜਾਂਦਾ ਹੈ।',
      scene:'ਤਾਰਿਆਂ ਭਰੇ ਗੁੰਬਦ ਹੇਠ ਪਹਿਲੀਆਂ ਦੋ ਤੁਕਾਂ ਬਾਰੇ ਗੱਲਬਾਤ ਹੋਣੀ ਹੈ। ਸਾਥੀ ਨੇ ਸਿਰਲੇਖ ਸੁਝਾਇਆ, “ਹਰ ਗ੍ਰਹਿ ਦਾ ਭੇਤ”।',
      explanation:'ਪਿਛਲੀ ਪਉੜੀ ਵਿਚ ਸਵਾਲ ਸੀ ਕਿ ਲਫ਼ਜ਼ ਕਿੰਨਾ ਕੁ ਸਮੇਟ ਸਕਦੇ ਹਨ। ਇੱਥੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਨਾਮ ਵਿਚ ਮਨ ਲੱਗਣ ਨਾਲ ਕੀ ਖੁੱਲ੍ਹਦਾ ਹੈ। ਮਨ ਦੇ ਅੰਦਰੋਂ ਨਜ਼ਰ ਸਾਰੇ ਭਵਨਾਂ ਤੱਕ ਜਾਂਦੀ ਹੈ।',
      exercises:[
        ask('reading','ਕਿਹੜੀ ਜੋੜੀ ਵਿਚ ਇਹੋ ਤਰਤੀਬ ਹੈ?','scale',
          option('scale','ਮਨਿ ਬੁਧਿ → ਸਗਲ ਭਵਣ','ਮਨ ਦੀ ਸੂਝ ਤੋਂ ਨਜ਼ਰ ਸਾਰੇ ਭਵਨਾਂ ਤੱਕ ਜਾਂਦੀ ਹੈ।'),
          option('reverse','ਸਗਲ ਭਵਣ → ਮਨਿ ਬੁਧਿ','ਇਹ ਤਰਤੀਬ ਤਾਰਿਆਂ ਤੋਂ ਮਨ ਵੱਲ ਮੁੜਦੀ ਹੈ। ਸ਼ੁਰੂਆਤ ਮੁੜ ਪੜ੍ਹੋ।')),
        ask('application','ਕਿਹੜੇ ਸਿਰਲੇਖ ਵਿਚ ਦੋਹਾਂ ਤੁਕਾਂ ਦਾ ਭਾਵ ਹੈ?','wider',
          option('planets','“ਹਰ ਗ੍ਰਹਿ ਦਾ ਪੰਧ ਕਿਵੇਂ ਪਤਾ ਕਰੀਏ”','ਪੰਧ ਦਾ ਹਿਸਾਬ ਲਾਉਣ ਲਈ ਮਾਪ ਚਾਹੀਦੇ ਹਨ। ਇੱਥੇ ਆਤਮਕ ਸੂਝ ਦੀ ਗੱਲ ਹੈ।'),
          option('wider','“ਜਾਗਿਆ ਮਨ ਤੇ ਸਾਰੀ ਸ੍ਰਿਸ਼ਟੀ ਦੀ ਸੋਝੀ”','ਮਨ ਦੀ ਤਬਦੀਲੀ ਤੇ ਨਜ਼ਰ ਦੀ ਪਹੁੰਚ ਦੋਵੇਂ ਆ ਗਈਆਂ।'))
      ],
      recall:ask('recall','ਕੋਈ ਕਹਿੰਦਾ ਹੈ ਕਿ ਸ਼ਰਧਾ ਨਾਲ ਚਟਾਨ ਦੀ ਉਮਰ ਬਾਰੇ ਬਹਿਸ ਮੁੱਕ ਜਾਵੇਗੀ। ਪਉੜੀ ਕਿਹੜੀ ਗੱਲ ਦਾ ਆਧਾਰ ਦਿੰਦੀ ਹੈ?','insight',
        option('insight','ਨਾਮ ਵਿਚ ਲਗਨ ਨਾਲ ਸ੍ਰਿਸ਼ਟੀ ਦੀ ਸੋਝੀ ਪੈਣ ਦਾ।','ਪਉੜੀ ਵਿਚ ਚਟਾਨ ਦੀ ਉਮਰ ਜਾਂ ਜਾਂਚ ਦਾ ਢੰਗ ਨਹੀਂ ਦਿੱਤਾ।'),
        option('date','ਸ਼ਰਧਾ ਨਾਲ ਠੀਕ ਉਮਰ ਜਾਣਨ ਦਾ।','ਸਾਰੇ ਭਵਨਾਂ ਤੋਂ ਪਸਾਰ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਪਹਿਲੀ ਤੁਕ ਵਿਚ ਮਨ ਦੀ ਗੱਲ ਵੇਖੋ।')),
      reflection:'ਨਜ਼ਰ ਦਾ ਘੇਰਾ ਵਧਦਾ ਸਭ ਤੋਂ ਸਾਫ਼ ਕਿੱਥੇ ਦਿਸਿਆ?'
    },
    {
      stage:'adult', locale:'en',
      title:'A question after a fall',
      goal:'Read the two images of danger in their spiritual setting.',
      misconception:'A physical injury measures someone’s faith.',
      scene:'Your aunt has fallen in the garden. Later she asks, “I remember the One each morning. How do I read that line about blows now?”',
      explanation:'Read the blows beside Jam, the messenger of death. One reading hears freedom from the grip of harmful impulses and death’s hold. The closing lines return to trust in Naam. A fall tells us nothing about your aunt’s devotion.',
      exercises:[
        ask('words','Which phrase brings Jam into the next line?','jam',
          option('blows','ਮੁਹਿ ਚੋਟਾ','This is the first image, blows to the face. Read on.'),
          option('jam','ਜਮ ਕੈ ਸਾਥਿ','The next image is going with Jam. Notice the ਨ that follows.')),
        ask('application','Which reply takes her question seriously?','read',
          option('read','“That sounds hard to hear today. Can we read the two images together?”','You acknowledge the hurt and invite a reading in context.'),
          option('count','“Let’s check how often you missed a morning.”','A routine can matter to her. Counting days cannot explain a fall.'))
      ],
      recall:ask('recall','A neighbour is grieving. What can the words about Jam tell you about their grief?','limit',
        option('deadline','When their grief should end.','There is no timetable for grief in these lines.'),
        option('limit','They offer a spiritual image and leave the person’s feelings open.','You can listen without judging how grief should look.')),
      reflection:'Which two lines would you want to read together again?'
    },
    {
      stage:'adult', locale:'hi',
      title:'गिरने के बाद एक सवाल',
      goal:'चोट और जम के चित्रों को आत्मिक संदर्भ में पढ़ें।',
      misconception:'चोट लगने से किसी की श्रद्धा का पता चलता है।',
      scene:'मौसी बगीचे में गिर गईं। बाद में पूछती हैं, “हर सुबह करतार को याद करती हूँ। अब चोट वाली पंक्ति कैसे पढ़ूँ?”',
      explanation:'चोट के साथ अगली पंक्ति में जम, यानी मृत्यु के दूत को देखें। एक अर्थ है विकारों की मार और मृत्यु के बंधन से मुक्ति। अंत में फिर नाम में विश्वास की बात है। गिरने से मौसी की श्रद्धा का अंदाज़ा नहीं लगता।',
      exercises:[
        ask('words','अगली पंक्ति में किन शब्दों में जम का ज़िक्र है?','jam',
          option('jam','ਜਮ ਕੈ ਸਾਥਿ','जम के साथ जाने का चित्र है। आगे ਨ देखें।'),
          option('blows','ਮੁਹਿ ਚੋਟਾ','यह पहला चित्र है, मुँह पर चोटें। आगे पढ़ें।')),
        ask('application','किस जवाब में उनके सवाल को जगह मिली?','read',
          option('count','“देखें कितनी सुबह आपका पाठ छूटा।”','दिनचर्या उनके लिए अहम हो सकती है। दिन गिनने से गिरने की वजह नहीं मिलेगी।'),
          option('read','“आज यह सुनना कठिन होगा। दोनों पंक्तियाँ साथ पढ़ें?”','आपने तकलीफ़ समझी और संदर्भ में पढ़ने की बात की।'))
      ],
      recall:ask('recall','पड़ोस में किसी का शोक चल रहा है। जम के ज़िक्र से उनके दुख के बारे में क्या कह सकते हैं?','limit',
        option('limit','यह आत्मिक चित्र है। उनके मन की बात खुली रहती है।','दुख कैसा दिखना चाहिए, यह तय किए बिना सुन सकते हैं।'),
        option('deadline','कब उनका दुख दूर हो जाना चाहिए।','इन पंक्तियों में शोक की समय सीमा नहीं है।')),
      reflection:'कौन सी दो पंक्तियाँ फिर साथ पढ़ना चाहेंगे?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਡਿੱਗਣ ਮਗਰੋਂ ਇਕ ਸਵਾਲ',
      goal:'ਚੋਟਾਂ ਤੇ ਜਮ ਦੇ ਚਿੱਤਰ ਆਤਮਕ ਪ੍ਰਸੰਗ ਵਿਚ ਪੜ੍ਹੋ।',
      misconception:'ਸੱਟ ਲੱਗਣ ਤੋਂ ਕਿਸੇ ਦੀ ਸ਼ਰਧਾ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ।',
      scene:'ਮਾਸੀ ਬਗ਼ੀਚੇ ਵਿਚ ਡਿੱਗ ਪਏ। ਮਗਰੋਂ ਪੁੱਛਦੇ ਹਨ, “ਹਰ ਸਵੇਰ ਕਰਤਾਰ ਨੂੰ ਯਾਦ ਕਰਦੀ ਹਾਂ। ਹੁਣ ਚੋਟਾਂ ਵਾਲੀ ਤੁਕ ਕਿਵੇਂ ਪੜ੍ਹਾਂ?”',
      explanation:'ਚੋਟਾਂ ਦੇ ਨਾਲ ਅਗਲੀ ਤੁਕ ਵਿਚ ਜਮ, ਭਾਵ ਮੌਤ ਦੇ ਦੂਤ ਨੂੰ ਵੇਖੋ। ਇਕ ਭਾਵ ਹੈ ਵਿਕਾਰਾਂ ਦੀ ਮਾਰ ਤੇ ਮੌਤ ਦੇ ਬੰਧਨ ਤੋਂ ਖ਼ਲਾਸੀ। ਅਖ਼ੀਰ ਵਿਚ ਮੁੜ ਨਾਮ ਉੱਤੇ ਪਰਤੀਤ ਦੀ ਗੱਲ ਹੈ। ਡਿੱਗਣ ਤੋਂ ਮਾਸੀ ਦੀ ਸ਼ਰਧਾ ਦਾ ਅੰਦਾਜ਼ਾ ਨਹੀਂ ਲੱਗਦਾ।',
      exercises:[
        ask('words','ਅਗਲੀ ਤੁਕ ਵਿਚ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿਚ ਜਮ ਦਾ ਜ਼ਿਕਰ ਹੈ?','jam',
          option('blows','ਮੁਹਿ ਚੋਟਾ','ਇਹ ਪਹਿਲਾ ਚਿੱਤਰ ਹੈ, ਮੂੰਹ ਉੱਤੇ ਸੱਟਾਂ। ਅੱਗੇ ਪੜ੍ਹੋ।'),
          option('jam','ਜਮ ਕੈ ਸਾਥਿ','ਜਮ ਨਾਲ ਜਾਣ ਦਾ ਚਿੱਤਰ ਹੈ। ਅੱਗੇ ਨ ਵੇਖੋ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿਚ ਮਾਸੀ ਦੇ ਸਵਾਲ ਨੂੰ ਥਾਂ ਮਿਲੀ?','read',
          option('read','“ਅੱਜ ਇਹ ਸੁਣਨਾ ਔਖਾ ਹੋਵੇਗਾ। ਦੋਵੇਂ ਤੁਕਾਂ ਰਲ ਕੇ ਪੜ੍ਹੀਏ?”','ਤੁਸੀਂ ਤਕਲੀਫ਼ ਸਮਝੀ ਤੇ ਪ੍ਰਸੰਗ ਵਿਚ ਪੜ੍ਹਨ ਦੀ ਗੱਲ ਕੀਤੀ।'),
          option('count','“ਵੇਖੀਏ ਕਿੰਨੀਆਂ ਸਵੇਰਾਂ ਤੁਹਾਡਾ ਪਾਠ ਖੁੰਝਿਆ।”','ਨੇਮ ਉਹਨਾਂ ਲਈ ਅਹਿਮ ਹੋ ਸਕਦਾ ਹੈ। ਦਿਨ ਗਿਣਿਆਂ ਡਿੱਗਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਲੱਭਣਾ।'))
      ],
      recall:ask('recall','ਗੁਆਂਢ ਵਿਚ ਕਿਸੇ ਨੂੰ ਵਿਛੋੜੇ ਦਾ ਦੁੱਖ ਹੈ। ਜਮ ਦੇ ਜ਼ਿਕਰ ਤੋਂ ਉਹਨਾਂ ਦੇ ਦੁੱਖ ਬਾਰੇ ਕੀ ਕਹਿ ਸਕਦੇ ਹਾਂ?','limit',
        option('deadline','ਕਦੋਂ ਉਹਨਾਂ ਦਾ ਦੁੱਖ ਮੁੱਕ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ।','ਇਹਨਾਂ ਤੁਕਾਂ ਵਿਚ ਸੋਗ ਦੀ ਕੋਈ ਮਿਆਦ ਨਹੀਂ।'),
        option('limit','ਇਹ ਆਤਮਕ ਚਿੱਤਰ ਹੈ। ਉਹਨਾਂ ਦੇ ਮਨ ਦੀ ਗੱਲ ਅਜੇ ਖੁੱਲ੍ਹੀ ਹੈ।','ਦੁੱਖ ਕਿਵੇਂ ਦਿਸਣਾ ਚਾਹੀਦਾ ਹੈ ਇਹ ਮਿਥਣ ਤੋਂ ਬਿਨਾਂ ਸੁਣ ਸਕਦੇ ਹਾਂ।')),
      reflection:'ਕਿਹੜੀਆਂ ਦੋ ਤੁਕਾਂ ਮੁੜ ਇਕੱਠੀਆਂ ਪੜ੍ਹਨੀਆਂ ਚਾਹੋਗੇ?'
    }
  ]
};
