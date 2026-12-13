import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const rivers:Objective = {
  id:'japji.23', order:23, passageId:'japji.23',
  lineIds:['jp.205','jp.206','jp.207','jp.208'],
  author:'Guru Nanak Dev Ji', ang:5, prerequisites:['japji.22'],
  quote:`ਸਾਲਾਹੀ ਸਾਲਾਹਿ ਏਤੀ ਸੁਰਤਿ ਨ ਪਾਈਆ ॥
ਨਦੀਆ ਅਤੈ ਵਾਹ ਪਵਹਿ ਸਮੁੰਦਿ ਨ ਜਾਣੀਅਹਿ ॥
ਸਮੁੰਦ ਸਾਹ ਸੁਲਤਾਨ ਗਿਰਹਾ ਸੇਤੀ ਮਾਲੁ ਧਨੁ ॥
ਕੀੜੀ ਤੁਲਿ ਨ ਹੋਵਨੀ ਜੇ ਤਿਸੁ ਮਨਹੁ ਨ ਵੀਸਰਹਿ ॥੨੩॥`,
  variants:[
    {
      stage:'child', locale:'en',
      title:'An ant near the crown',
      goal:'Find the little word that tells us why the ant matters.',
      misconception:'The ant matters only because it is small.',
      scene:'You are making a paper crown for a play. An ant walks across a shiny gold point. “Give it a part!” your friend says. What should the ant do?',
      explanation:'Guru Nanak Dev Ji pictures rulers with heaps of treasure. Even they cannot match a little ant if it keeps the One in mind. Listen for the tiny word ਜੇ, meaning “if”.',
      exercises:[
        ask('words','Who walks into the last line?','ant',
          option('king','ਸੁਲਤਾਨ','A ruler appears one line earlier. Look for the tiny visitor.'),
          option('ant','ਕੀੜੀ','The ant comes first in this line. Now find ਜੇ.')),
        ask('reading','What part could the ant play?','remember',
          option('remember','A tiny creature that remembers the One.','You heard what comes after “if”. That is why the ant matters.'),
          option('size','A creature trying to be the smallest of all.','Its size is a surprise. What does the line say about its mind?'))
      ],
      recall:ask('recall','A friend draws the ant beside a treasure chest. Which word reminds you to ask “if what?”','if',
        option('wealth','ਧਨੁ','That is wealth, like the treasure in the chest.'),
        option('if','ਜੇ','If the ant keeps the One in mind. A drawing can remind you of the whole line.')),
      reflection:'Where might you notice a tiny visitor today?'
    },
    {
      stage:'child', locale:'hi',
      title:'मुकुट पर चींटी',
      goal:'वह छोटा सा शब्द ढूँढ़ो जिससे चींटी की बात समझ आए।',
      misconception:'चींटी बस अपने छोटे आकार की वजह से ख़ास है।',
      scene:'नाटक के लिए तुम काग़ज़ का मुकुट बना रहे हो। सुनहरी नोक पर चींटी चलने लगी। दोस्त बोला, “इसे भी नाटक में लो!” चींटी क्या करेगी?',
      explanation:'गुरु नानक देव जी ढेर सारे ख़ज़ाने वाले राजाओं का चित्र दिखाते हैं। वे भी नन्ही चींटी की बराबरी नहीं कर पाते अगर वह करतार को याद रखे। छोटा सा ਜੇ सुनो, यानी “अगर”।',
      exercises:[
        ask('words','आख़िरी पंक्ति में कौन आ गया?','ant',
          option('ant','ਕੀੜੀ','चींटी पंक्ति में सबसे पहले आई। अब ਜੇ ढूँढ़ो।'),
          option('king','ਸੁਲਤਾਨ','सुलतान एक पंक्ति पहले आया। नन्हे मेहमान को ढूँढ़ो।')),
        ask('reading','चींटी को कौन सा काम दें?','remember',
          option('size','सबसे छोटी बनने की कोशिश करे।','उसका छोटा होना हैरान करता है। उसके मन की क्या बात है?'),
          option('remember','नन्ही सी जान करतार को याद रखे।','तुमने “अगर” के बाद की बात सुन ली। इसी से चींटी ख़ास है।'))
      ],
      recall:ask('recall','दोस्त ने ख़ज़ाने के पास चींटी बनाई। कौन सा शब्द सुनकर पूछोगे, “अगर क्या?”','if',
        option('if','ਜੇ','अगर चींटी करतार को याद रखे। चित्र से पूरी पंक्ति याद आ सकती है।'),
        option('wealth','ਧਨੁ','यह धन है, जैसे चित्र का ख़ज़ाना।')),
      reflection:'आज तुम्हें कोई नन्हा मेहमान कहाँ दिख सकता है?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਤਾਜ ਉੱਤੇ ਕੀੜੀ',
      goal:'ਉਹ ਨਿੱਕਾ ਜਿਹਾ ਸ਼ਬਦ ਲੱਭ ਜਿਹਦੇ ਨਾਲ ਕੀੜੀ ਦੀ ਗੱਲ ਸਮਝ ਆਵੇ।',
      misconception:'ਕੀੜੀ ਸਿਰਫ਼ ਨਿੱਕੀ ਹੋਣ ਕਰਕੇ ਖ਼ਾਸ ਹੈ।',
      scene:'ਨਾਟਕ ਲਈ ਤੂੰ ਕਾਗਜ਼ ਦਾ ਤਾਜ ਬਣਾ ਰਿਹਾ ਹੈਂ। ਸੁਨਹਿਰੀ ਨੋਕ ਉੱਤੇ ਕੀੜੀ ਤੁਰ ਪਈ। ਦੋਸਤ ਆਖਦਾ ਹੈ, “ਇਹਨੂੰ ਵੀ ਨਾਟਕ ਵਿਚ ਲੈ ਲਈਏ!” ਕੀੜੀ ਕੀ ਕਰੇਗੀ?',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਖ਼ਜ਼ਾਨਿਆਂ ਦੇ ਢੇਰਾਂ ਵਾਲੇ ਰਾਜਿਆਂ ਦਾ ਚਿੱਤਰ ਵਿਖਾਉਂਦੇ ਹਨ। ਉਹ ਵੀ ਨਿੱਕੀ ਕੀੜੀ ਦੀ ਬਰਾਬਰੀ ਨਹੀਂ ਕਰ ਸਕਦੇ ਜੇ ਉਹਨੂੰ ਕਰਤਾਰ ਚੇਤੇ ਰਹੇ। ਨਿੱਕਾ ਜਿਹਾ ਜੇ ਧਿਆਨ ਨਾਲ ਸੁਣ।',
      exercises:[
        ask('words','ਆਖ਼ਰੀ ਤੁਕ ਵਿਚ ਕੌਣ ਆ ਗਿਆ?','ant',
          option('king','ਸੁਲਤਾਨ','ਸੁਲਤਾਨ ਇਕ ਤੁਕ ਪਹਿਲਾਂ ਆਇਆ। ਨਿੱਕੇ ਮਹਿਮਾਨ ਨੂੰ ਲੱਭ।'),
          option('ant','ਕੀੜੀ','ਕੀੜੀ ਤੁਕ ਵਿਚ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਈ। ਹੁਣ ਜੇ ਲੱਭ।')),
        ask('reading','ਕੀੜੀ ਨੂੰ ਕਿਹੜਾ ਕੰਮ ਦੇਈਏ?','remember',
          option('remember','ਨਿੱਕੀ ਜਿਹੀ ਜਾਨ ਕਰਤਾਰ ਨੂੰ ਚੇਤੇ ਰੱਖੇ।','ਤੂੰ ਜੇ ਤੋਂ ਅੱਗੇ ਦੀ ਗੱਲ ਸੁਣ ਲਈ। ਇਸੇ ਕਰਕੇ ਕੀੜੀ ਖ਼ਾਸ ਹੈ।'),
          option('size','ਸਭ ਤੋਂ ਨਿੱਕੀ ਬਣਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੇ।','ਨਿੱਕਾ ਹੋਣਾ ਹੈਰਾਨ ਕਰਦਾ ਹੈ। ਉਹਦੇ ਮਨ ਦੀ ਕੀ ਗੱਲ ਹੈ?'))
      ],
      recall:ask('recall','ਦੋਸਤ ਨੇ ਖ਼ਜ਼ਾਨੇ ਕੋਲ ਕੀੜੀ ਵਾਹੀ। ਕਿਹੜਾ ਸ਼ਬਦ ਸੁਣ ਕੇ ਪੁੱਛੇਂਗਾ, “ਜੇ ਕੀ?”','if',
        option('wealth','ਧਨੁ','ਇਹ ਦੌਲਤ ਹੈ, ਜਿਵੇਂ ਚਿੱਤਰ ਦਾ ਖ਼ਜ਼ਾਨਾ।'),
        option('if','ਜੇ','ਜੇ ਕੀੜੀ ਨੂੰ ਕਰਤਾਰ ਚੇਤੇ ਰਹੇ। ਚਿੱਤਰ ਤੋਂ ਪੂਰੀ ਤੁਕ ਯਾਦ ਆ ਸਕਦੀ ਹੈ।')),
      reflection:'ਅੱਜ ਤੈਨੂੰ ਕੋਈ ਨਿੱਕਾ ਮਹਿਮਾਨ ਕਿੱਥੇ ਦਿਸ ਸਕਦਾ ਹੈ?'
    },
    {
      stage:'teen', locale:'en',
      title:'Follow the blue line',
      goal:'Connect the flow into the sea with the limits of praise.',
      misconception:'Enough songs will tell us exactly how great the One is.',
      scene:'You trace a river to the coast on a map. Your pen pauses where the blue line meets a whole page of blue. Your music group needs an image for a discussion about praise.',
      explanation:'Pauri twenty-three begins with praise that cannot take the full measure of the One. Rivers and streams flow into the sea. Imagine following your single blue line once it joins that expanse.',
      exercises:[
        ask('words','Where do the rivers flow?','sea',
          option('sea','ਸਮੁੰਦਿ','Into the sea. Look how the next line starts with a similar word.'),
          option('streams','ਨਦੀਆ ਅਤੈ ਵਾਹ','These are the rivers and streams on their way there.')),
        ask('reading','What link could you draw between the map and praise?','join',
          option('enough','Enough little lines would tell us the depth of the whole sea.','A map of rivers can leave the depth unknown.'),
          option('join','A song can join in praise as a river joins a sea too vast to measure.','You kept the act of praising and the limit in the first line together.'),
          option('stop','A song must stop as soon as the singer runs out of answers.','The verse opens with praise already happening.'))
      ],
      recall:ask('recall','Your group adds another verse. What would it be a mistake to promise?','full',
        option('full','“Now our song captures all the greatness of the One.”','Another stream joins the sea. Who has measured it all?'),
        option('more','“Now we have one more way to offer praise.”','Another way to praise leaves room for more. Look for the claim to know it all.')),
      reflection:'What image would you share with your music group?'
    },
    {
      stage:'teen', locale:'hi',
      title:'नीली लकीर के साथ',
      goal:'समुद्र में मिलती नदी को स्तुति की सीमा से जोड़ो।',
      misconception:'बहुत से गीत मिलकर करतार की बड़ाई पूरी बता देंगे।',
      scene:'नक़्शे पर नदी के साथ चलते हुए तुम्हारी कलम किनारे पर रुक गई। पतली नीली लकीर के आगे पूरा पन्ना नीला है। संगीत की टोली को स्तुति पर चर्चा के लिए चित्र चाहिए।',
      explanation:'तेईसवीं पौड़ी में स्तुति करते हुए भी करतार की बड़ाई की पूरी थाह नहीं मिलती। नदियाँ और धाराएँ समुद्र में मिलती हैं। सोचो उस फैलाव में अपनी नीली लकीर को कैसे ढूँढ़ोगे।',
      exercises:[
        ask('words','नदियाँ कहाँ जाती हैं?','sea',
          option('streams','ਨਦੀਆ ਅਤੈ ਵਾਹ','ये नदियाँ और धाराएँ हैं जो उस ओर जा रही हैं।'),
          option('sea','ਸਮੁੰਦਿ','समुद्र में। अगली पंक्ति की शुरुआत में भी मिलता जुलता शब्द है।')),
        ask('reading','नक़्शे और स्तुति में क्या रिश्ता दिखा सकते हो?','join',
          option('stop','जवाब ख़त्म होते ही गाना बंद कर देना चाहिए।','पौड़ी के शुरू में तो स्तुति हो रही है।'),
          option('enough','बहुत सी लकीरों से पूरे समुद्र की गहराई पता चल जाएगी।','नदियों के नक़्शे से भी गहराई अनजानी रह सकती है।'),
          option('join','गीत स्तुति में ऐसे मिल सकता है जैसे नदी अथाह समुद्र में।','तुमने स्तुति करना और उसकी सीमा दोनों साथ रखे।'))
      ],
      recall:ask('recall','टोली ने एक और अंतरा जोड़ा। कौन सा वादा करना ग़लत होगा?','full',
        option('more','“अब स्तुति का एक और तरीक़ा है।”','एक और तरीक़े के बाद और भी हो सकते हैं। सब जानने का दावा ढूँढ़ो।'),
        option('full','“अब गीत में करतार की पूरी बड़ाई समा गई।”','एक और धारा समुद्र में मिली। पूरा समुद्र किसने मापा?')),
      reflection:'तुम संगीत की टोली के साथ कौन सा चित्र बाँटोगे?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਨੀਲੀ ਲਕੀਰ ਦੇ ਨਾਲ',
      goal:'ਸਮੁੰਦਰ ਵਿਚ ਮਿਲਦੀ ਨਦੀ ਨੂੰ ਸਿਫ਼ਤ ਦੀ ਹੱਦ ਨਾਲ ਜੋੜੋ।',
      misconception:'ਬਹੁਤ ਸਾਰੇ ਗੀਤ ਰਲ ਕੇ ਕਰਤਾਰ ਦੀ ਵਡਿਆਈ ਪੂਰੀ ਦੱਸ ਦੇਣਗੇ।',
      scene:'ਨਕਸ਼ੇ ਉੱਤੇ ਨਦੀ ਦੇ ਨਾਲ ਤੁਰਦਿਆਂ ਤੇਰੀ ਕਲਮ ਕੰਢੇ ਉੱਤੇ ਰੁਕ ਗਈ। ਪਤਲੀ ਨੀਲੀ ਲਕੀਰ ਅੱਗੇ ਸਾਰਾ ਵਰਕਾ ਨੀਲਾ ਹੈ। ਸੰਗੀਤ ਦੀ ਟੋਲੀ ਨੂੰ ਸਿਫ਼ਤ ਬਾਰੇ ਵਿਚਾਰ ਲਈ ਚਿੱਤਰ ਚਾਹੀਦਾ ਹੈ।',
      explanation:'ਤੇਈਵੀਂ ਪਉੜੀ ਵਿਚ ਸਿਫ਼ਤ ਕਰਦਿਆਂ ਵੀ ਕਰਤਾਰ ਦੀ ਵਡਿਆਈ ਦੀ ਪੂਰੀ ਥਾਹ ਨਹੀਂ ਪੈਂਦੀ। ਨਦੀਆਂ ਤੇ ਨਾਲੇ ਸਮੁੰਦਰ ਵਿਚ ਮਿਲਦੇ ਹਨ। ਸੋਚ ਉਸ ਪਸਾਰੇ ਵਿਚ ਆਪਣੀ ਨੀਲੀ ਲਕੀਰ ਕਿਵੇਂ ਲੱਭੇਂਗਾ।',
      exercises:[
        ask('words','ਨਦੀਆਂ ਕਿੱਥੇ ਜਾਂਦੀਆਂ ਹਨ?','sea',
          option('sea','ਸਮੁੰਦਿ','ਸਮੁੰਦਰ ਵਿਚ। ਅਗਲੀ ਤੁਕ ਦੇ ਸ਼ੁਰੂ ਵਿਚ ਵੀ ਰਲਦਾ ਮਿਲਦਾ ਸ਼ਬਦ ਹੈ।'),
          option('streams','ਨਦੀਆ ਅਤੈ ਵਾਹ','ਇਹ ਨਦੀਆਂ ਤੇ ਨਾਲੇ ਹਨ ਜੋ ਉਸ ਪਾਸੇ ਜਾ ਰਹੇ ਹਨ।')),
        ask('reading','ਨਕਸ਼ੇ ਤੇ ਸਿਫ਼ਤ ਵਿਚ ਕੀ ਨਾਤਾ ਵਿਖਾ ਸਕਦਾ ਹੈਂ?','join',
          option('join','ਗੀਤ ਸਿਫ਼ਤ ਵਿਚ ਇਉਂ ਮਿਲ ਸਕਦਾ ਹੈ ਜਿਵੇਂ ਨਦੀ ਅਥਾਹ ਸਮੁੰਦਰ ਵਿਚ।','ਤੂੰ ਸਿਫ਼ਤ ਕਰਨੀ ਤੇ ਉਹਦੀ ਹੱਦ ਦੋਵੇਂ ਨਾਲ ਰੱਖੇ।'),
          option('stop','ਜਵਾਬ ਮੁੱਕਦਿਆਂ ਹੀ ਗਾਉਣਾ ਬੰਦ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ।','ਪਉੜੀ ਦੇ ਸ਼ੁਰੂ ਵਿਚ ਤਾਂ ਸਿਫ਼ਤ ਹੋ ਰਹੀ ਹੈ।'),
          option('enough','ਬਹੁਤ ਸਾਰੀਆਂ ਲਕੀਰਾਂ ਤੋਂ ਸਾਰੇ ਸਮੁੰਦਰ ਦੀ ਡੂੰਘਾਈ ਪਤਾ ਲੱਗ ਜਾਵੇਗੀ।','ਨਦੀਆਂ ਦੇ ਨਕਸ਼ੇ ਨਾਲ ਵੀ ਡੂੰਘਾਈ ਅਣਜਾਣ ਰਹਿ ਸਕਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਟੋਲੀ ਨੇ ਇਕ ਹੋਰ ਅੰਤਰਾ ਜੋੜਿਆ। ਕਿਹੜਾ ਵਾਅਦਾ ਕਰਨਾ ਗ਼ਲਤ ਹੋਵੇਗਾ?','full',
        option('full','“ਹੁਣ ਗੀਤ ਵਿਚ ਕਰਤਾਰ ਦੀ ਪੂਰੀ ਵਡਿਆਈ ਸਮਾ ਗਈ।”','ਇਕ ਹੋਰ ਧਾਰਾ ਸਮੁੰਦਰ ਵਿਚ ਮਿਲੀ। ਸਾਰਾ ਸਮੁੰਦਰ ਕਿਹਨੇ ਮਿਣਿਆ?'),
        option('more','“ਹੁਣ ਸਿਫ਼ਤ ਦਾ ਇਕ ਹੋਰ ਢੰਗ ਹੈ।”','ਇਕ ਹੋਰ ਢੰਗ ਮਗਰੋਂ ਹੋਰ ਵੀ ਹੋ ਸਕਦੇ ਹਨ। ਸਭ ਜਾਣਨ ਦਾ ਦਾਅਵਾ ਲੱਭ।')),
      reflection:'ਤੂੰ ਸੰਗੀਤ ਦੀ ਟੋਲੀ ਨੂੰ ਕਿਹੜਾ ਚਿੱਤਰ ਵਿਖਾਏਂਗਾ?'
    },
    {
      stage:'young', locale:'en',
      title:'Two shots and a cut',
      goal:'Trace the change in scale across the last two lines.',
      misconception:'The ending reverses the ranking by size alone.',
      scene:'You are editing a short film for the reading group. A wide shot shows a ruler’s store of riches. You cut to a close-up of an ant. The audience laughs. A line of text is missing.',
      explanation:'The sound of the sea carries over into the line about rulers and riches. Then the tiny ant changes the scale. The decisive turn comes at ਜੇ, when Guru Nanak Dev Ji speaks of keeping the One in mind.',
      exercises:[
        ask('words','What phrase must survive the cut to explain the comparison?','if',
          option('wealth','ਮਾਲੁ ਧਨੁ','The wide shot already shows these riches. Look beyond the ant.'),
          option('if','ਜੇ ਤਿਸੁ ਮਨਹੁ ਨ ਵੀਸਰਹਿ','The ant matters here if the One is never forgotten.')),
        ask('reading','Which caption would finish the sequence?','mind',
          option('mind','“Look at what stays in mind, even in a creature this small.”','The last words direct attention inward.'),
          option('small','“Smaller always means closer to the One.”','Size makes the contrast vivid. It cannot replace the condition.'))
      ],
      recall:ask('recall','A sketch shows only the ant and a palace. What question brings back the ending?','remember',
        option('rank','Which takes up more space?','That comparison is already visible.'),
        option('remember','Who remains in the ant’s mind?','Remembering the One gives the surprising comparison its force.')),
      reflection:'Where would you let the audience pause before the last words?'
    },
    {
      stage:'young', locale:'hi',
      title:'दो दृश्यों के बीच',
      goal:'अंत की दो पंक्तियों में बदलता पैमाना पहचानें।',
      misconception:'अंत में केवल आकार के कारण क्रम उलटता है।',
      scene:'पाठ की बैठक के लिए छोटी फ़िल्म बना रहे हैं। दूर से शासक का ख़ज़ाना दिखता है। फिर पास से एक चींटी। दर्शक हँस पड़ते हैं। पर्दे पर एक पंक्ति आना बाक़ी है।',
      explanation:'समुद्र की गूँज शासकों और धन वाली पंक्ति तक जाती है। फिर नन्ही चींटी से पैमाना बदलता है। असली मोड़ ਜੇ पर है जहाँ गुरु नानक देव जी करतार को मन में याद रखने की बात करते हैं।',
      exercises:[
        ask('words','तुलना समझाने के लिए कौन से शब्द फ़िल्म में रहने चाहिए?','if',
          option('if','ਜੇ ਤਿਸੁ ਮਨਹੁ ਨ ਵੀਸਰਹਿ','चींटी का महत्व यहाँ इस शर्त पर है कि उसे करतार न भूले।'),
          option('wealth','ਮਾਲੁ ਧਨੁ','धन पहले दृश्य में दिख चुका है। चींटी के ज़िक्र के आगे देखें।')),
        ask('reading','अंत में क्या लिखेंगे?','mind',
          option('small','“जितना छोटा जीव उतना करतार के क़रीब।”','आकार से फ़र्क़ उभरता है। वह शर्त की जगह नहीं ले सकता।'),
          option('mind','“देखें, इतने छोटे जीव के मन में भी किसकी याद है।”','आख़िरी शब्द ध्यान भीतर ले जाते हैं।'))
      ],
      recall:ask('recall','चित्र में बस चींटी और महल हैं। कौन सा सवाल अंत याद दिलाता है?','remember',
        option('remember','चींटी के मन में कौन बसा है?','करतार की याद से इस अनोखी तुलना का अर्थ खुलता है।'),
        option('rank','कौन ज़्यादा जगह घेरता है?','यह तुलना तो दिख रही है।')),
      reflection:'आख़िरी शब्दों से पहले दर्शकों को कहाँ ठहरने देंगे?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਦੋ ਦ੍ਰਿਸ਼ਾਂ ਵਿਚਕਾਰ',
      goal:'ਅੰਤਲੀਆਂ ਦੋ ਤੁਕਾਂ ਵਿਚ ਬਦਲਦਾ ਪੈਮਾਨਾ ਪਛਾਣੋ।',
      misconception:'ਅੰਤ ਵਿਚ ਸਿਰਫ਼ ਆਕਾਰ ਕਰਕੇ ਤਰਤੀਬ ਉਲਟਦੀ ਹੈ।',
      scene:'ਪਾਠ ਦੀ ਬੈਠਕ ਲਈ ਨਿੱਕੀ ਫ਼ਿਲਮ ਬਣਾ ਰਹੇ ਹੋ। ਦੂਰੋਂ ਹਾਕਮ ਦਾ ਖ਼ਜ਼ਾਨਾ ਦਿਸਦਾ ਹੈ। ਫੇਰ ਨੇੜਿਓਂ ਕੀੜੀ। ਦਰਸ਼ਕ ਹੱਸ ਪੈਂਦੇ ਹਨ। ਪਰਦੇ ਉੱਤੇ ਇਕ ਸਤਰ ਆਉਣੀ ਬਾਕੀ ਹੈ।',
      explanation:'ਸਮੁੰਦਰ ਦੀ ਗੂੰਜ ਹਾਕਮਾਂ ਤੇ ਧਨ ਵਾਲੀ ਤੁਕ ਤੱਕ ਜਾਂਦੀ ਹੈ। ਫੇਰ ਨਿੱਕੀ ਕੀੜੀ ਨਾਲ ਪੈਮਾਨਾ ਬਦਲਦਾ ਹੈ। ਅਸਲ ਮੋੜ ਜੇ ਉੱਤੇ ਹੈ ਜਿੱਥੇ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਰਤਾਰ ਨੂੰ ਮਨ ਵਿਚ ਚੇਤੇ ਰੱਖਣ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ।',
      exercises:[
        ask('words','ਤੁਲਨਾ ਸਮਝਾਉਣ ਲਈ ਕਿਹੜੇ ਸ਼ਬਦ ਫ਼ਿਲਮ ਵਿਚ ਰਹਿਣੇ ਚਾਹੀਦੇ ਹਨ?','if',
          option('wealth','ਮਾਲੁ ਧਨੁ','ਧਨ ਪਹਿਲੇ ਦ੍ਰਿਸ਼ ਵਿਚ ਦਿਸ ਚੁੱਕਾ ਹੈ। ਕੀੜੀ ਦੇ ਜ਼ਿਕਰ ਤੋਂ ਅੱਗੇ ਵੇਖੋ।'),
          option('if','ਜੇ ਤਿਸੁ ਮਨਹੁ ਨ ਵੀਸਰਹਿ','ਕੀੜੀ ਦੀ ਵਡਿਆਈ ਇੱਥੇ ਇਸ ਸ਼ਰਤ ਉੱਤੇ ਹੈ ਕਿ ਉਹਨੂੰ ਕਰਤਾਰ ਨਾ ਵਿਸਰੇ।')),
        ask('reading','ਅੰਤ ਵਿਚ ਕੀ ਲਿਖੋਗੇ?','mind',
          option('mind','“ਵੇਖੋ, ਏਨੇ ਨਿੱਕੇ ਜੀਅ ਦੇ ਮਨ ਵਿਚ ਵੀ ਕਿਹਦੀ ਯਾਦ ਹੈ।”','ਅੰਤਲੇ ਸ਼ਬਦ ਧਿਆਨ ਅੰਦਰ ਲੈ ਜਾਂਦੇ ਹਨ।'),
          option('small','“ਜਿੰਨਾ ਨਿੱਕਾ ਜੀਅ ਓਨਾ ਕਰਤਾਰ ਦੇ ਨੇੜੇ।”','ਆਕਾਰ ਨਾਲ ਫ਼ਰਕ ਉੱਘੜਦਾ ਹੈ। ਉਹ ਸ਼ਰਤ ਦੀ ਥਾਂ ਨਹੀਂ ਲੈ ਸਕਦਾ।'))
      ],
      recall:ask('recall','ਚਿੱਤਰ ਵਿਚ ਸਿਰਫ਼ ਕੀੜੀ ਤੇ ਮਹਿਲ ਹਨ। ਕਿਹੜਾ ਸਵਾਲ ਅੰਤ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹੈ?','remember',
        option('rank','ਕੌਣ ਵੱਧ ਥਾਂ ਮੱਲਦਾ ਹੈ?','ਇਹ ਤੁਲਨਾ ਤਾਂ ਦਿਸਦੀ ਹੈ।'),
        option('remember','ਕੀੜੀ ਦੇ ਮਨ ਵਿਚ ਕੌਣ ਵੱਸਦਾ ਹੈ?','ਕਰਤਾਰ ਦੀ ਯਾਦ ਨਾਲ ਇਸ ਅਨੋਖੀ ਤੁਲਨਾ ਦਾ ਭਾਵ ਖੁੱਲ੍ਹਦਾ ਹੈ।')),
      reflection:'ਅੰਤਲੇ ਸ਼ਬਦਾਂ ਤੋਂ ਪਹਿਲਾਂ ਦਰਸ਼ਕਾਂ ਨੂੰ ਕਿੱਥੇ ਠਹਿਰਨ ਦਿਓਗੇ?'
    },
    {
      stage:'adult', locale:'en',
      title:'The largest gift on the list',
      goal:'Separate the value of a gift from claims about a giver’s devotion.',
      misconception:'Donation amounts let us rank people by remembrance.',
      scene:'A neighbour’s large gift kept the community kitchen open. You are asked to introduce them as “the person who remembers the One most”. You want to do justice to their generosity.',
      explanation:'Rivers enter the sea, and praise cannot measure the One. Then the scale changes. Even rulers with vast wealth cannot match an ant that remembers the One. The comparison challenges the measure we reach for.',
      exercises:[
        ask('words','What do the rulers have in abundance?','riches',
          option('riches','ਮਾਲੁ ਧਨੁ','Possessions and wealth fill the picture before the ant appears.'),
          option('praise','ਸਾਲਾਹੀ ਸਾਲਾਹਿ','Praise opens the verse. The rulers come later.')),
        ask('application','What introduction could you give?','thanks',
          option('reverse','“Those who gave least must remember the One most.”','Reversing the list still treats money as the measure.'),
          option('thanks','“Thanks to this gift, the kitchen served meals all winter.”','You name the real help without claiming to know what is in anyone’s heart.'),
          option('rank','“The size of the gift shows the depth of their devotion.”','The amount tells you what the kitchen received. The ending asks about remembrance.'))
      ],
      recall:ask('recall','A modestly paid worker and a wealthy owner attend paath. What can income tell you about remembrance?','unknown',
        option('unknown','Neither income reveals what stays in the heart.','The condition in the ant image concerns remembering the One.'),
        option('lower','The lower income proves deeper remembrance.','The ant is small. Read on to see why it matters.')),
      reflection:'How might you thank someone in a way that names what their help made possible?'
    },
    {
      stage:'adult', locale:'hi',
      title:'सूची का सबसे बड़ा दान',
      goal:'दान का असर और दानी की भक्ति का दावा अलग रखें।',
      misconception:'दान की रकम से पता चलता है कि कौन करतार को कितना याद करता है।',
      scene:'पड़ोसी की बड़ी भेंट से सामुदायिक रसोई चलती रही। आपसे कहा गया कि उनका परिचय “सबसे ज़्यादा करतार को याद करने वाले” के रूप में दें। उनकी उदारता का मान भी रखना है।',
      explanation:'नदियाँ समुद्र में मिलती हैं। स्तुति से करतार की पूरी थाह नहीं मिलती। फिर पैमाना बदलता है। अपार धन वाले राजा भी उस चींटी की बराबरी नहीं कर पाते जिसे करतार याद है। हम किससे मापते हैं, इस पर सवाल उठता है।',
      exercises:[
        ask('words','राजाओं के पास किस चीज़ के ढेर हैं?','riches',
          option('praise','ਸਾਲਾਹੀ ਸਾਲਾਹਿ','स्तुति से पौड़ी शुरू होती है। राजा आगे आते हैं।'),
          option('riches','ਮਾਲੁ ਧਨੁ','चींटी के आने से पहले धन और संपत्ति दिखती है।')),
        ask('application','क्या परिचय दे सकते हैं?','thanks',
          option('rank','“इतनी बड़ी भेंट से इनकी भक्ति की गहराई दिखती है।”','रकम से रसोई को मिली मदद दिखती है। अंत में सवाल याद का है।'),
          option('reverse','“सबसे कम देने वालों को सबसे ज़्यादा करतार याद होगा।”','उलटी सूची में भी पैमाना पैसा ही रहा।'),
          option('thanks','“इस भेंट से पूरी सर्दी रसोई में खाना बन सका।”','आपने असली मदद बताई। किसी के मन को जानने का दावा भी नहीं किया।'))
      ],
      recall:ask('recall','कम वेतन वाला कर्मचारी और धनी मालिक पाठ में आए। आमदनी से किसकी याद का पता चलता है?','unknown',
        option('lower','कम आमदनी से गहरी याद साबित होती है।','चींटी छोटी है। आगे पढ़ें कि वह क्यों ख़ास है।'),
        option('unknown','दोनों की आमदनी से मन का हाल पता नहीं चलता।','चींटी के चित्र की शर्त करतार को याद रखने से जुड़ी है।')),
      reflection:'किसी को धन्यवाद देते हुए कैसे बताएँगे कि उनकी मदद से क्या हो सका?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਸੂਚੀ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਦਾਨ',
      goal:'ਦਾਨ ਦੇ ਅਸਰ ਤੇ ਦਾਨੀ ਦੀ ਭਗਤੀ ਦੇ ਦਾਅਵੇ ਨੂੰ ਵੱਖ ਰੱਖੋ।',
      misconception:'ਦਾਨ ਦੀ ਰਕਮ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਕੌਣ ਕਰਤਾਰ ਨੂੰ ਕਿੰਨਾ ਯਾਦ ਕਰਦਾ ਹੈ।',
      scene:'ਗੁਆਂਢੀ ਦੀ ਵੱਡੀ ਭੇਟਾ ਨਾਲ ਸਾਂਝੀ ਰਸੋਈ ਚੱਲਦੀ ਰਹੀ। ਤੁਹਾਨੂੰ ਉਹਨਾਂ ਦੀ ਜਾਣ-ਪਛਾਣ “ਸਭ ਤੋਂ ਵੱਧ ਕਰਤਾਰ ਨੂੰ ਚੇਤੇ ਰੱਖਣ ਵਾਲੇ” ਵਜੋਂ ਕਰਵਾਉਣ ਨੂੰ ਕਿਹਾ ਗਿਆ। ਉਹਨਾਂ ਦੀ ਖੁੱਲ੍ਹਦਿਲੀ ਦੀ ਕਦਰ ਵੀ ਕਰਨੀ ਹੈ।',
      explanation:'ਨਦੀਆਂ ਸਮੁੰਦਰ ਵਿਚ ਮਿਲਦੀਆਂ ਹਨ। ਸਿਫ਼ਤ ਨਾਲ ਕਰਤਾਰ ਦੀ ਪੂਰੀ ਥਾਹ ਨਹੀਂ ਪੈਂਦੀ। ਫੇਰ ਪੈਮਾਨਾ ਬਦਲਦਾ ਹੈ। ਬੇਅੰਤ ਧਨ ਵਾਲੇ ਰਾਜੇ ਵੀ ਉਸ ਕੀੜੀ ਦੀ ਬਰਾਬਰੀ ਨਹੀਂ ਕਰ ਸਕਦੇ ਜਿਹਨੂੰ ਕਰਤਾਰ ਚੇਤੇ ਹੈ। ਅਸੀਂ ਕਾਹਦੇ ਨਾਲ ਮਿਣਦੇ ਹਾਂ, ਇਸ ਉੱਤੇ ਸਵਾਲ ਉੱਠਦਾ ਹੈ।',
      exercises:[
        ask('words','ਰਾਜਿਆਂ ਕੋਲ ਕਾਹਦੇ ਢੇਰ ਹਨ?','riches',
          option('riches','ਮਾਲੁ ਧਨੁ','ਕੀੜੀ ਦੇ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਧਨ ਤੇ ਜਾਇਦਾਦ ਦਿਸਦੇ ਹਨ।'),
          option('praise','ਸਾਲਾਹੀ ਸਾਲਾਹਿ','ਸਿਫ਼ਤ ਨਾਲ ਪਉੜੀ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ। ਰਾਜੇ ਅੱਗੇ ਆਉਂਦੇ ਹਨ।')),
        ask('application','ਕੀ ਜਾਣ-ਪਛਾਣ ਦੇ ਸਕਦੇ ਹੋ?','thanks',
          option('thanks','“ਇਸ ਭੇਟਾ ਨਾਲ ਸਾਰਾ ਸਿਆਲ ਰਸੋਈ ਵਿਚ ਰੋਟੀ ਪੱਕ ਸਕੀ।”','ਤੁਸੀਂ ਅਸਲੀ ਮਦਦ ਦੱਸੀ। ਕਿਸੇ ਦਾ ਮਨ ਜਾਣਨ ਦਾ ਦਾਅਵਾ ਵੀ ਨਹੀਂ ਕੀਤਾ।'),
          option('rank','“ਏਨੀ ਵੱਡੀ ਭੇਟਾ ਤੋਂ ਇਹਨਾਂ ਦੀ ਭਗਤੀ ਦੀ ਡੂੰਘਾਈ ਦਿਸਦੀ ਹੈ।”','ਰਕਮ ਤੋਂ ਰਸੋਈ ਨੂੰ ਮਿਲੀ ਮਦਦ ਦਿਸਦੀ ਹੈ। ਅੰਤ ਵਿਚ ਸਵਾਲ ਯਾਦ ਦਾ ਹੈ।'),
          option('reverse','“ਸਭ ਤੋਂ ਘੱਟ ਦੇਣ ਵਾਲਿਆਂ ਨੂੰ ਕਰਤਾਰ ਸਭ ਤੋਂ ਵੱਧ ਯਾਦ ਹੋਵੇਗਾ।”','ਉਲਟੀ ਸੂਚੀ ਵਿਚ ਵੀ ਪੈਮਾਨਾ ਪੈਸਾ ਹੀ ਰਿਹਾ।'))
      ],
      recall:ask('recall','ਥੋੜ੍ਹੀ ਤਨਖ਼ਾਹ ਵਾਲਾ ਕਾਮਾ ਤੇ ਧਨਾਢ ਮਾਲਕ ਪਾਠ ਵਿਚ ਆਏ। ਆਮਦਨ ਤੋਂ ਕਿਹਦੀ ਯਾਦ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ?','unknown',
        option('unknown','ਦੋਹਾਂ ਦੀ ਆਮਦਨ ਤੋਂ ਮਨ ਦਾ ਹਾਲ ਨਹੀਂ ਪਤਾ ਲੱਗਦਾ।','ਕੀੜੀ ਦੇ ਚਿੱਤਰ ਦੀ ਸ਼ਰਤ ਕਰਤਾਰ ਨੂੰ ਚੇਤੇ ਰੱਖਣ ਨਾਲ ਜੁੜੀ ਹੈ।'),
        option('lower','ਘੱਟ ਆਮਦਨ ਤੋਂ ਡੂੰਘੀ ਯਾਦ ਸਾਬਤ ਹੁੰਦੀ ਹੈ।','ਕੀੜੀ ਨਿੱਕੀ ਹੈ। ਅੱਗੇ ਪੜ੍ਹੋ ਕਿ ਉਹ ਕਿਉਂ ਖ਼ਾਸ ਹੈ।')),
      reflection:'ਕਿਸੇ ਦਾ ਧੰਨਵਾਦ ਕਰਦਿਆਂ ਕਿਵੇਂ ਦੱਸੋਗੇ ਕਿ ਉਹਨਾਂ ਦੀ ਮਦਦ ਨਾਲ ਕੀ ਹੋ ਸਕਿਆ?'
    }
  ]
};
