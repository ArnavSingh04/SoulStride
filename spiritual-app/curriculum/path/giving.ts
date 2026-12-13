import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const giving:Objective = {
  id:'japji.3.giving', order:3.5, passageId:'japji.3',
  lineIds:['jp.025','jp.026','jp.027','jp.028','jp.029','jp.030'],
  author:'Guru Nanak Dev Ji', ang:2, prerequisites:['japji.3.voices'],
  quote:`ਕਥਨਾ ਕਥੀ ਨ ਆਵੈ ਤੋਟਿ ॥
ਕਥਿ ਕਥਿ ਕਥੀ ਕੋਟੀ ਕੋਟਿ ਕੋਟਿ ॥
ਦੇਦਾ ਦੇ ਲੈਦੇ ਥਕਿ ਪਾਹਿ ॥
ਜੁਗਾ ਜੁਗੰਤਰਿ ਖਾਹੀ ਖਾਹਿ ॥
ਹੁਕਮੀ ਹੁਕਮੁ ਚਲਾਏ ਰਾਹੁ ॥
ਨਾਨਕ ਵਿਗਸੈ ਵੇਪਰਵਾਹੁ ॥੩॥`,
  variants:[
    {
      locale:'en',stage:'child',
      title:'Who gets tired?',
      goal:'Hear the difference between giving and receiving.',
      misconception:'The line says the One gets tired of giving.',
      scene:'Nan is handing you oranges from a basket. “Wait!” you call. “My arms are full!” Remember the arms that filled up as you read.',
      explanation:'After many voices of praise, Guru Nanak Dev Ji sings of the One who keeps giving. The ones receiving grow tired. Think of your full arms. This song stretches much further than one basket, across ages.',
      exercises:[
        ask('words','Which words go with your full arms?','receive',
          option('receive','ਲੈਦੇ ਥਕਿ ਪਾਹਿ','ਲੈਦੇ points to those who receive. They are the ones getting tired.'),
          option('give','ਦੇਦਾ ਦੇ','These words go with the giving. Look at the other end of the line.')),
        ask('reading','Nan asks, “Did the line say I have to pass oranges all day?”','one',
          option('nan','Yes, because the giving keeps going.','The basket helped us imagine the line. Who is the Giver in Japji Sahib?'),
          option('one','No. The song is about the One who gives.','Nan can rest her arms too. The song speaks of the One.'))
      ],
      recall:ask('recall','Grandpa says people received gifts long before his day. Which words stretch across ages?','ages',
        option('ages','ਜੁਗਾ ਜੁਗੰਤਰਿ','That takes us back through age after age.'),
        option('give','ਦੇਦਾ ਦੇ','You found giving. Look one line lower for time.')),
      reflection:'What did you receive before breakfast today?'
    },
    {
      locale:'hi',stage:'child',
      title:'कौन थकता है?',
      goal:'देने और लेने की बात अलग-अलग सुनो।',
      misconception:'पंक्ति में कहा है कि करतार देते हुए थक जाता है।',
      scene:'नानी टोकरी से संतरे निकालकर तुम्हें दे रही हैं। “बस, नानी! मेरे हाथ भर गए!” पढ़ते वक़्त अपने भरे हुए हाथ याद रखना।',
      explanation:'गुण गाने वाली कई आवाज़ों के बाद गुरु नानक देव जी एक करतार की बात करते हैं जो देता जाता है। लेने वाले थक जाते हैं। अपने भरे हुए हाथ सोचो। बात एक टोकरी से बहुत आगे, युगों तक जाती है।',
      exercises:[
        ask('words','भरे हुए हाथों से कौन से शब्द मेल खाते हैं?','receive',
          option('give','ਦੇਦਾ ਦੇ','इनमें देने की बात है। पंक्ति का दूसरा सिरा देखो।'),
          option('receive','ਲੈਦੇ ਥਕਿ ਪਾਹਿ','ਲੈਦੇ यानी लेने वाले। थकते वे हैं।')),
        ask('reading','नानी पूछती हैं, “क्या मुझे दिन भर संतरे देते रहना होगा?”','one',
          option('one','नहीं। गीत में देने वाला एक करतार है।','नानी भी हाथों को आराम दे सकती हैं। गीत एक करतार के बारे में है।'),
          option('nan','हाँ, क्योंकि देने का सिलसिला चलता रहता है।','टोकरी से पंक्ति समझने में मदद मिली। जपुजी साहिब में दाता कौन है?'))
      ],
      recall:ask('recall','नाना कहते हैं कि उनके समय से बहुत पहले भी लोगों को दात मिलती थी। किन शब्दों में युगों की बात है?','ages',
        option('give','ਦੇਦਾ ਦੇ','तुमने देने की बात पहचान ली। समय के लिए अगली पंक्ति देखो।'),
        option('ages','ਜੁਗਾ ਜੁਗੰਤਰਿ','ये शब्द युगों-युगों तक ले जाते हैं।')),
      reflection:'आज नाश्ते से पहले तुम्हें क्या मिला?'
    },
    {
      locale:'pa',stage:'child',
      title:'ਕੌਣ ਥੱਕਦਾ ਹੈ?',
      goal:'ਦੇਣ ਤੇ ਲੈਣ ਦੀ ਗੱਲ ਵੱਖੋ-ਵੱਖ ਸੁਣੋ।',
      misconception:'ਪੰਕਤੀ ਵਿੱਚ ਕਿਹਾ ਹੈ ਕਿ ਕਰਤਾਰ ਦਿੰਦਿਆਂ ਥੱਕ ਜਾਂਦਾ ਹੈ।',
      scene:'ਨਾਨੀ ਟੋਕਰੀ ਵਿੱਚੋਂ ਸੰਤਰੇ ਕੱਢ ਕੇ ਤੈਨੂੰ ਫੜਾ ਰਹੇ ਹਨ। “ਬਸ ਨਾਨੀ ਜੀ! ਮੇਰੇ ਹੱਥ ਭਰ ਗਏ!” ਪੜ੍ਹਦਿਆਂ ਆਪਣੇ ਭਰੇ ਹੋਏ ਹੱਥ ਚੇਤੇ ਰੱਖੀਂ।',
      explanation:'ਗੁਣ ਗਾਉਣ ਵਾਲੀਆਂ ਕਈ ਆਵਾਜ਼ਾਂ ਪਿੱਛੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇੱਕ ਕਰਤਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਦਿੰਦਾ ਜਾਂਦਾ ਹੈ। ਲੈਣ ਵਾਲੇ ਥੱਕ ਜਾਂਦੇ ਹਨ। ਆਪਣੇ ਭਰੇ ਹੋਏ ਹੱਥ ਸੋਚ। ਗੱਲ ਇੱਕ ਟੋਕਰੀ ਤੋਂ ਬੜੀ ਅੱਗੇ, ਜੁਗਾਂ ਤੱਕ ਜਾਂਦੀ ਹੈ।',
      exercises:[
        ask('words','ਭਰੇ ਹੋਏ ਹੱਥਾਂ ਨਾਲ ਕਿਹੜੇ ਸ਼ਬਦ ਮੇਲ ਖਾਂਦੇ ਹਨ?','receive',
          option('receive','ਲੈਦੇ ਥਕਿ ਪਾਹਿ','ਲੈਦੇ ਭਾਵ ਲੈਣ ਵਾਲੇ। ਥੱਕਦੇ ਉਹ ਹਨ।'),
          option('give','ਦੇਦਾ ਦੇ','ਇਨ੍ਹਾਂ ਵਿੱਚ ਦੇਣ ਦੀ ਗੱਲ ਹੈ। ਪੰਕਤੀ ਦਾ ਦੂਜਾ ਪਾਸਾ ਵੇਖ।')),
        ask('reading','ਨਾਨੀ ਜੀ ਪੁੱਛਦੇ ਹਨ, “ਕੀ ਮੈਨੂੰ ਸਾਰਾ ਦਿਨ ਸੰਤਰੇ ਦਿੰਦੇ ਰਹਿਣਾ ਪਵੇਗਾ?”','one',
          option('nan','ਹਾਂ, ਕਿਉਂਕਿ ਦੇਣ ਦਾ ਸਿਲਸਿਲਾ ਚੱਲਦਾ ਰਹਿੰਦਾ ਹੈ।','ਟੋਕਰੀ ਤੋਂ ਪੰਕਤੀ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਮਿਲੀ। ਜਪੁਜੀ ਸਾਹਿਬ ਵਿੱਚ ਦਾਤਾ ਕੌਣ ਹੈ?'),
          option('one','ਨਹੀਂ। ਗੀਤ ਵਿੱਚ ਦੇਣ ਵਾਲਾ ਇੱਕ ਕਰਤਾਰ ਹੈ।','ਨਾਨੀ ਜੀ ਵੀ ਹੱਥਾਂ ਨੂੰ ਆਰਾਮ ਦੇ ਸਕਦੇ ਹਨ। ਗੀਤ ਇੱਕ ਕਰਤਾਰ ਬਾਰੇ ਹੈ।'))
      ],
      recall:ask('recall','ਨਾਨਾ ਜੀ ਆਖਦੇ ਹਨ ਕਿ ਉਨ੍ਹਾਂ ਦੇ ਵੇਲੇ ਤੋਂ ਬੜਾ ਪਹਿਲਾਂ ਵੀ ਲੋਕਾਂ ਨੂੰ ਦਾਤ ਮਿਲਦੀ ਸੀ। ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਜੁਗਾਂ ਦੀ ਗੱਲ ਹੈ?','ages',
        option('ages','ਜੁਗਾ ਜੁਗੰਤਰਿ','ਇਹ ਸ਼ਬਦ ਜੁਗਾਂ-ਜੁਗਾਂ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ।'),
        option('give','ਦੇਦਾ ਦੇ','ਤੂੰ ਦੇਣ ਦੀ ਗੱਲ ਪਛਾਣ ਲਈ। ਸਮੇਂ ਲਈ ਅਗਲੀ ਪੰਕਤੀ ਵੇਖ।')),
      reflection:'ਅੱਜ ਨਾਸ਼ਤੇ ਤੋਂ ਪਹਿਲਾਂ ਤੈਨੂੰ ਕੀ ਮਿਲਿਆ?'
    },
    {
      locale:'en',stage:'teen',
      title:'Does the last track finish the story?',
      goal:'Trace the move from countless tellings to the Giver.',
      misconception:'Enough voices together can finish saying all there is to say.',
      scene:'You collect short recordings of friends describing what they’re grateful for. At the end of the playlist somebody asks, “Did we cover everything?” You replay the final few seconds.',
      explanation:'After eight openings of ਗਾਵੈ ਕੋ, the sound changes to ਕਥਿ ਕਥਿ. Guru Nanak Dev Ji evokes people telling and retelling beyond counting. Then we hear of the One who keeps giving through the ages, even as receivers tire.',
      exercises:[
        ask('words','Which words make a huge number sound as if it keeps growing?','count',
          option('time','ਜੁਗਾ ਜੁਗੰਤਰਿ','That stretches time. Find the word for a vast number that you hear again and again.'),
          option('count','ਕੋਟੀ ਕੋਟਿ ਕੋਟਿ','Hear how ਕੋਟਿ returns. The telling keeps expanding.')),
        ask('reading','Which plan for the playlist ending follows the movement of the pauri?','giver',
          option('giver','Let the voices fade and ask what they have been receiving.','The focus moves from many accounts to the continuing act of giving.'),
          option('complete','Keep adding clips until there is nothing left to say.','The repeated count suggests just how far that finish line recedes.'),
          option('stop','Cut all the voices because nobody can say everything.','The pauri gives room to many voices before it speaks of their limits.'))
      ],
      recall:ask('recall','You’ve filled a page with things people receive. Where does the pauri put the tiredness?','takers',
        option('giver','With the Giver who has supplied so much.','Read the word just before ਥਕਿ. The subject has changed.'),
        option('takers','With those receiving.','ਲੈਦੇ places the weariness on the receiving side.')),
      reflection:'Who might name a gift you would never think to put on your list?'
    },
    {
      locale:'hi',stage:'teen',
      title:'आख़िरी रिकॉर्डिंग के बाद',
      goal:'अनगिनत बार कही बात से दाता तक का मोड़ पहचानो।',
      misconception:'बहुत सारी आवाज़ें मिलकर कहने लायक हर बात पूरी कर सकती हैं।',
      scene:'तुमने दोस्तों की छोटी-छोटी रिकॉर्डिंग जोड़ी हैं। सब बता रहे हैं कि वे किस बात के लिए शुक्रगुज़ार हैं। आख़िर में किसी ने पूछा, “सब आ गया?” तुमने आख़िरी कुछ पल फिर सुने।',
      explanation:'आठ बार ਗਾਵੈ ਕੋ से शुरू होने के बाद अब ਕਥਿ ਕਥਿ की आवाज़ आती है। गुरु नानक देव जी गिनती से परे लोगों के बार-बार कहने की तस्वीर खींचते हैं। फिर दाता की बात आती है जो युगों से देता जाता है। लेने वाले थक जाते हैं।',
      exercises:[
        ask('words','किन शब्दों से लगता है कि बहुत बड़ी गिनती और बढ़ती जा रही है?','count',
          option('count','ਕੋਟੀ ਕੋਟਿ ਕੋਟਿ','सुनो कोटि की आवाज़ कैसे लौटती है। कहने का सिलसिला बढ़ता जाता है।'),
          option('time','ਜੁਗਾ ਜੁਗੰਤਰਿ','इसमें समय फैलता है। बड़ी गिनती वाला बार-बार आया शब्द ढूँढ़ो।')),
        ask('reading','रिकॉर्डिंग का कौन सा अंत पौड़ी के मोड़ से मेल खाएगा?','giver',
          option('complete','और आवाज़ें जोड़ूँ जब तक कहने को कुछ न बचे।','बार-बार आती गिनती से पता चलता है कि यह मंज़िल कितनी दूर है।'),
          option('giver','आवाज़ें धीमी करके पूछूँ कि इन सबको क्या मिलता रहा है।','ध्यान कई लोगों की बातों से लगातार देने की ओर जाता है।'),
          option('stop','कोई सब कुछ नहीं कह सकता तो सारी आवाज़ें हटा दूँ।','पौड़ी में हद की बात से पहले कई आवाज़ों के लिए जगह है।'))
      ],
      recall:ask('recall','लोगों को क्या मिलता है यह लिखकर पन्ना भर गया। पौड़ी में थकान किसे होती है?','takers',
        option('takers','लेने वालों को।','ਲੈਦੇ से पता चलता है कि थकान लेने वालों की है।'),
        option('giver','दाता को, जिसने इतना दिया।','ਥਕਿ से ठीक पहले वाला शब्द देखो। अब बात किसकी हो रही है?')),
      reflection:'किसे कोई ऐसी दात याद आएगी जिसका नाम तुम्हारी सूची में कभी न आता?'
    },
    {
      locale:'pa',stage:'teen',
      title:'ਅਖ਼ੀਰਲੀ ਰਿਕਾਰਡਿੰਗ ਮਗਰੋਂ',
      goal:'ਅਣਗਿਣਤ ਵਾਰ ਕਹੀ ਗੱਲ ਤੋਂ ਦਾਤੇ ਵੱਲ ਮੋੜ ਪਛਾਣੋ।',
      misconception:'ਬਥੇਰੀਆਂ ਆਵਾਜ਼ਾਂ ਰਲ ਕੇ ਕਹਿਣ ਵਾਲੀ ਹਰ ਗੱਲ ਮੁਕਾ ਸਕਦੀਆਂ ਹਨ।',
      scene:'ਤੂੰ ਦੋਸਤਾਂ ਦੀਆਂ ਨਿੱਕੀਆਂ-ਨਿੱਕੀਆਂ ਰਿਕਾਰਡਿੰਗਾਂ ਜੋੜੀਆਂ ਹਨ। ਸਾਰੇ ਦੱਸਦੇ ਹਨ ਕਿ ਉਹ ਕਿਸ ਗੱਲ ਲਈ ਸ਼ੁਕਰਗੁਜ਼ਾਰ ਹਨ। ਅਖ਼ੀਰ ਵਿੱਚ ਕਿਸੇ ਪੁੱਛਿਆ, “ਸਭ ਆ ਗਿਆ?” ਤੂੰ ਅਖ਼ੀਰਲੇ ਪਲ ਫੇਰ ਸੁਣੇ।',
      explanation:'ਅੱਠ ਵਾਰ ਗਾਵੈ ਕੋ ਨਾਲ ਸ਼ੁਰੂ ਹੋਣ ਮਗਰੋਂ ਹੁਣ ਕਥਿ ਕਥਿ ਦੀ ਆਵਾਜ਼ ਆਉਂਦੀ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਗਿਣਤੀ ਤੋਂ ਪਰੇ ਲੋਕਾਂ ਦੇ ਮੁੜ-ਮੁੜ ਕਹਿਣ ਦੀ ਤਸਵੀਰ ਖਿੱਚਦੇ ਹਨ। ਫੇਰ ਦਾਤੇ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ ਜੋ ਜੁਗਾਂ ਤੋਂ ਦਿੰਦਾ ਜਾਂਦਾ ਹੈ। ਲੈਣ ਵਾਲੇ ਥੱਕ ਜਾਂਦੇ ਹਨ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਤੋਂ ਲੱਗਦਾ ਹੈ ਕਿ ਬੜੀ ਵੱਡੀ ਗਿਣਤੀ ਹੋਰ ਵਧਦੀ ਜਾਂਦੀ ਹੈ?','count',
          option('time','ਜੁਗਾ ਜੁਗੰਤਰਿ','ਇਸ ਵਿੱਚ ਸਮਾਂ ਫੈਲਦਾ ਹੈ। ਵੱਡੀ ਗਿਣਤੀ ਵਾਲਾ ਮੁੜ-ਮੁੜ ਆਇਆ ਸ਼ਬਦ ਲੱਭ।'),
          option('count','ਕੋਟੀ ਕੋਟਿ ਕੋਟਿ','ਸੁਣ ਕੋਟਿ ਦੀ ਆਵਾਜ਼ ਕਿਵੇਂ ਮੁੜਦੀ ਹੈ। ਕਹਿਣ ਦਾ ਸਿਲਸਿਲਾ ਵਧਦਾ ਜਾਂਦਾ ਹੈ।')),
        ask('reading','ਰਿਕਾਰਡਿੰਗ ਦਾ ਕਿਹੜਾ ਅੰਤ ਪਉੜੀ ਦੇ ਮੋੜ ਨਾਲ ਮੇਲ ਖਾਏਗਾ?','giver',
          option('stop','ਕੋਈ ਸਭ ਕੁਝ ਨਹੀਂ ਕਹਿ ਸਕਦਾ ਤਾਂ ਸਾਰੀਆਂ ਆਵਾਜ਼ਾਂ ਹਟਾ ਦਿਆਂ।','ਪਉੜੀ ਵਿੱਚ ਹੱਦ ਦੀ ਗੱਲ ਤੋਂ ਪਹਿਲਾਂ ਕਈ ਆਵਾਜ਼ਾਂ ਲਈ ਥਾਂ ਹੈ।'),
          option('complete','ਹੋਰ ਆਵਾਜ਼ਾਂ ਜੋੜਾਂ ਜਦੋਂ ਤੱਕ ਕਹਿਣ ਨੂੰ ਕੁਝ ਨਾ ਬਚੇ।','ਮੁੜ-ਮੁੜ ਆਉਂਦੀ ਗਿਣਤੀ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਇਹ ਮੰਜ਼ਿਲ ਕਿੰਨੀ ਦੂਰ ਹੈ।'),
          option('giver','ਆਵਾਜ਼ਾਂ ਹੌਲੀਆਂ ਕਰ ਕੇ ਪੁੱਛਾਂ ਕਿ ਇਨ੍ਹਾਂ ਸਾਰਿਆਂ ਨੂੰ ਕੀ ਮਿਲਦਾ ਰਿਹਾ ਹੈ।','ਧਿਆਨ ਕਈਆਂ ਦੀਆਂ ਗੱਲਾਂ ਤੋਂ ਲਗਾਤਾਰ ਦੇਣ ਵੱਲ ਜਾਂਦਾ ਹੈ।'))
      ],
      recall:ask('recall','ਲੋਕਾਂ ਨੂੰ ਕੀ ਮਿਲਦਾ ਹੈ ਇਹ ਲਿਖ ਕੇ ਵਰਕਾ ਭਰ ਗਿਆ। ਪਉੜੀ ਵਿੱਚ ਥਕਾਵਟ ਕਿਹਨੂੰ ਹੁੰਦੀ ਹੈ?','takers',
        option('giver','ਦਾਤੇ ਨੂੰ, ਜਿਹਨੇ ਏਨਾ ਦਿੱਤਾ।','ਥਕਿ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਵਾਲਾ ਸ਼ਬਦ ਵੇਖ। ਹੁਣ ਗੱਲ ਕਿਹਦੀ ਹੋ ਰਹੀ ਹੈ?'),
        option('takers','ਲੈਣ ਵਾਲਿਆਂ ਨੂੰ।','ਲੈਦੇ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਥਕਾਵਟ ਲੈਣ ਵਾਲਿਆਂ ਦੀ ਹੈ।')),
      reflection:'ਕਿਹਨੂੰ ਕੋਈ ਅਜਿਹੀ ਦਾਤ ਚੇਤੇ ਆਵੇਗੀ ਜਿਹਦਾ ਨਾਂ ਤੇਰੀ ਸੂਚੀ ਵਿੱਚ ਕਦੇ ਨਾ ਆਉਂਦਾ?'
    },
    {
      locale:'en',stage:'young',
      title:'A change of subject',
      goal:'Find the shift from the Giver to those receiving and back to Hukam.',
      misconception:'The same subject performs every action in ਦੇਦਾ ਦੇ ਲੈਦੇ ਥਕਿ ਪਾਹਿ.',
      scene:'A friend sends you a rough note for a reading group. “The One gives and gives and grows tired.” It flows beautifully. You reach for a pencil.',
      explanation:'Listen for the change in ਦੇਦਾ ਦੇ ਲੈਦੇ ਥਕਿ ਪਾਹਿ. Guru Nanak Dev Ji moves from the Giver to the ones who receive. Giving continues as receivers tire. Near the close, Hukam returns from the previous pauri, guiding the way across these many lives.',
      exercises:[
        ask('words','Where would you mark the change of subject?','take',
          option('give','ਦੇਦਾ ਦੇ','The repeated sound still points to giving. Which word introduces taking?'),
          option('take','ਲੈਦੇ','Here the recipients enter. Keep them in mind as you read ਥਕਿ ਪਾਹਿ.')),
        ask('reading','Which revision gives each action to the right subject?','shift',
          option('shift','“The One keeps giving. Those who receive grow tired.”','The shift keeps the contrast intact and prepares us for the image of receiving across ages.'),
          option('swap','“People keep receiving until the Giver needs a rest.”','This sounds plausible in an ordinary exchange. Check who stands beside ਥਕਿ in the line.'))
      ],
      recall:ask('recall','You’re linking the end of pauri three to pauri two. Which words carry that thread forward?','order',
        option('count','ਕੋਟੀ ਕੋਟਿ ਕੋਟਿ','That recalls the many tellings. Find the word for divine order near the close.'),
        option('order','ਹੁਕਮੀ ਹੁਕਮੁ ਚਲਾਏ ਰਾਹੁ','Hukam returns as the way is guided. It connects the two pauris.')),
      reflection:'Which small word has ever made you rethink a whole sentence?'
    },
    {
      locale:'hi',stage:'young',
      title:'बीच में कौन बदल गया?',
      goal:'दाता से लेने वालों तक और फिर हुकम की ओर ध्यान का मोड़ पकड़ें।',
      misconception:'ਦੇਦਾ ਦੇ ਲੈਦੇ ਥਕਿ ਪਾਹਿ में सब काम एक ही कर रहा है।',
      scene:'दोस्त ने पाठ की बैठक के लिए एक पर्चा भेजा। “करतार देता जाता है और थक जाता है।” वाक्य पढ़ने में सहज है। फिर भी आप पेंसिल उठाते हैं।',
      explanation:'ਦੇਦਾ ਦੇ ਲੈਦੇ ਥਕਿ ਪਾਹਿ में बदलाव सुनें। गुरु नानक देव जी दाता से लेने वालों की ओर आते हैं। देना जारी है, लेने वाले थकते हैं। अंत के पास पिछली पौड़ी से हुकम की बात फिर आती है। इतनी सारी ज़िंदगियों की राह उसी रज़ा में चलती है।',
      exercises:[
        ask('words','किस शब्द पर आप निशान लगाएँगे कि अब बात किसी और की है?','take',
          option('take','ਲੈਦੇ','यहाँ लेने वाले आते हैं। ਥਕਿ ਪਾਹਿ पढ़ते समय उन्हें ध्यान में रखें।'),
          option('give','ਦੇਦਾ ਦੇ','यहाँ दोहराई आवाज़ अभी देने की है। लेने की बात किस शब्द में आई?')),
        ask('reading','किस सुधार से साफ़ है कि कौन क्या कर रहा है?','shift',
          option('swap','“लोग लेते जाते हैं जब तक दाता को आराम की ज़रूरत न पड़े।”','रोज़मर्रा के लेन-देन में ऐसा लग सकता है। पंक्ति में ਥਕਿ के बगल में कौन है?'),
          option('shift','“करतार देता जाता है। लेने वाले थक जाते हैं।”','बदलाव से दोनों का फ़र्क़ साफ़ होता है। आगे युगों से लेते रहने की बात आती है।'))
      ],
      recall:ask('recall','तीसरी पौड़ी के अंत को दूसरी पौड़ी से जोड़ना है। किन शब्दों में वह कड़ी है?','order',
        option('order','ਹੁਕਮੀ ਹੁਕਮੁ ਚਲਾਏ ਰਾਹੁ','राह चलाने की बात में हुकम लौटता है। दोनों पौड़ियाँ जुड़ती हैं।'),
        option('count','ਕੋਟੀ ਕੋਟਿ ਕੋਟਿ','इसमें अनगिनत बार कहने की बात है। अंत के पास करतार की रज़ा वाला शब्द देखें।')),
      reflection:'कौन सा छोटा सा शब्द पढ़कर कभी आपको पूरे वाक्य पर फिर विचार करना पड़ा?'
    },
    {
      locale:'pa',stage:'young',
      title:'ਵਿਚਾਲੇ ਗੱਲ ਕਿਹਦੀ ਹੋਣ ਲੱਗੀ?',
      goal:'ਦਾਤੇ ਤੋਂ ਲੈਣ ਵਾਲਿਆਂ ਤੱਕ ਤੇ ਫੇਰ ਹੁਕਮ ਵੱਲ ਧਿਆਨ ਦਾ ਮੋੜ ਫੜੋ।',
      misconception:'ਦੇਦਾ ਦੇ ਲੈਦੇ ਥਕਿ ਪਾਹਿ ਵਿੱਚ ਸਾਰੇ ਕੰਮ ਇੱਕੋ ਜਣਾ ਕਰ ਰਿਹਾ ਹੈ।',
      scene:'ਦੋਸਤ ਨੇ ਪਾਠ ਦੀ ਬੈਠਕ ਲਈ ਇੱਕ ਪਰਚਾ ਭੇਜਿਆ। “ਕਰਤਾਰ ਦਿੰਦਾ ਜਾਂਦਾ ਹੈ ਤੇ ਥੱਕ ਜਾਂਦਾ ਹੈ।” ਵਾਕ ਪੜ੍ਹਨ ਨੂੰ ਸੌਖਾ ਹੈ। ਫੇਰ ਵੀ ਤੁਸੀਂ ਪੈਨਸਿਲ ਚੁੱਕਦੇ ਹੋ।',
      explanation:'ਦੇਦਾ ਦੇ ਲੈਦੇ ਥਕਿ ਪਾਹਿ ਵਿੱਚ ਤਬਦੀਲੀ ਸੁਣੋ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦਾਤੇ ਤੋਂ ਲੈਣ ਵਾਲਿਆਂ ਵੱਲ ਆਉਂਦੇ ਹਨ। ਦੇਣਾ ਜਾਰੀ ਹੈ, ਲੈਣ ਵਾਲੇ ਥੱਕਦੇ ਹਨ। ਅਖ਼ੀਰ ਨੇੜੇ ਪਿਛਲੀ ਪਉੜੀ ਤੋਂ ਹੁਕਮ ਦੀ ਗੱਲ ਫੇਰ ਆਉਂਦੀ ਹੈ। ਏਨੀਆਂ ਜਿੰਦਾਂ ਦਾ ਰਾਹ ਉਸੇ ਰਜ਼ਾ ਵਿੱਚ ਚੱਲਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਉੱਤੇ ਨਿਸ਼ਾਨ ਲਾਓਗੇ ਕਿ ਹੁਣ ਗੱਲ ਕਿਸੇ ਹੋਰ ਦੀ ਹੈ?','take',
          option('give','ਦੇਦਾ ਦੇ','ਇੱਥੇ ਦੁਹਰਾਈ ਆਵਾਜ਼ ਅਜੇ ਦੇਣ ਦੀ ਹੈ। ਲੈਣ ਦੀ ਗੱਲ ਕਿਹੜੇ ਸ਼ਬਦ ਵਿੱਚ ਆਈ?'),
          option('take','ਲੈਦੇ','ਇੱਥੇ ਲੈਣ ਵਾਲੇ ਆਉਂਦੇ ਹਨ। ਥਕਿ ਪਾਹਿ ਪੜ੍ਹਦਿਆਂ ਉਨ੍ਹਾਂ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖੋ।')),
        ask('reading','ਕਿਹੜੀ ਸੋਧ ਨਾਲ ਸਾਫ਼ ਹੈ ਕਿ ਕੌਣ ਕੀ ਕਰ ਰਿਹਾ ਹੈ?','shift',
          option('shift','“ਕਰਤਾਰ ਦਿੰਦਾ ਜਾਂਦਾ ਹੈ। ਲੈਣ ਵਾਲੇ ਥੱਕ ਜਾਂਦੇ ਹਨ।”','ਤਬਦੀਲੀ ਨਾਲ ਦੋਹਾਂ ਦਾ ਫ਼ਰਕ ਸਾਫ਼ ਹੁੰਦਾ ਹੈ। ਅੱਗੇ ਜੁਗਾਂ ਤੋਂ ਲੈਂਦੇ ਰਹਿਣ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।'),
          option('swap','“ਲੋਕ ਲੈਂਦੇ ਜਾਂਦੇ ਹਨ ਜਦੋਂ ਤੱਕ ਦਾਤੇ ਨੂੰ ਆਰਾਮ ਦੀ ਲੋੜ ਨਾ ਪਵੇ।”','ਰੋਜ਼ ਦੇ ਲੈਣ-ਦੇਣ ਵਿੱਚ ਅਜਿਹਾ ਲੱਗ ਸਕਦਾ ਹੈ। ਪੰਕਤੀ ਵਿੱਚ ਥਕਿ ਦੇ ਨਾਲ ਕੌਣ ਹੈ?'))
      ],
      recall:ask('recall','ਤੀਜੀ ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਨੂੰ ਦੂਜੀ ਪਉੜੀ ਨਾਲ ਜੋੜਨਾ ਹੈ। ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਉਹ ਕੜੀ ਹੈ?','order',
        option('order','ਹੁਕਮੀ ਹੁਕਮੁ ਚਲਾਏ ਰਾਹੁ','ਰਾਹ ਚਲਾਉਣ ਦੀ ਗੱਲ ਵਿੱਚ ਹੁਕਮ ਮੁੜਦਾ ਹੈ। ਦੋਵੇਂ ਪਉੜੀਆਂ ਜੁੜਦੀਆਂ ਹਨ।'),
        option('count','ਕੋਟੀ ਕੋਟਿ ਕੋਟਿ','ਇੱਥੇ ਅਣਗਿਣਤ ਵਾਰ ਕਹਿਣ ਦੀ ਗੱਲ ਹੈ। ਅਖ਼ੀਰ ਨੇੜੇ ਕਰਤਾਰ ਦੀ ਰਜ਼ਾ ਵਾਲਾ ਸ਼ਬਦ ਵੇਖੋ।')),
      reflection:'ਕਿਹੜਾ ਨਿੱਕਾ ਜਿਹਾ ਸ਼ਬਦ ਪੜ੍ਹ ਕੇ ਕਦੇ ਤੁਹਾਨੂੰ ਪੂਰੇ ਵਾਕ ਬਾਰੇ ਮੁੜ ਸੋਚਣਾ ਪਿਆ?'
    },
    {
      locale:'en',stage:'adult',
      title:'The key to the hall',
      goal:'Read the close of the pauri in light of the continuing Giver.',
      misconception:'A human volunteer who needs rest has fallen short of this verse.',
      scene:'For years you’ve unlocked the community hall every Saturday. You need a month off. As you hand over the key, someone quotes the words about giving and asks if you could keep going.',
      explanation:'In pauri three the One keeps giving, while generations receive and grow weary. Guru Nanak Dev Ji returns to Hukam guiding the way. The closing words picture the One rejoicing, free of anxiety. Whose capacity is being described?',
      exercises:[
        ask('words','Which words describe the One at the close?','free',
          option('free','ਵਿਗਸੈ ਵੇਪਰਵਾਹੁ','The ending evokes joy and freedom from care. Read it alongside the One who keeps giving.'),
          option('weary','ਲੈਦੇ ਥਕਿ ਪਾਹਿ','Here we hear about weariness among those receiving. Read the final line again.')),
        ask('application','Which reply respects the passage and the handover?','share',
          option('longer','“I’ll postpone my break until I can give without ever feeling tired.”','Commitment matters. This makes a description of the One into an impossible measure for a volunteer.'),
          option('share','“I’ve received a lot here too. I need a rest. Let me show you how the lock works.”','You can recognise yourself among those receiving and make a responsible handover.'),
          option('stop','“Being free of care means the hall can stay locked.”','Freedom from anxiety in this line describes the One. It gives no instruction to abandon an agreement.'))
      ],
      recall:ask('recall','Another organiser calls a rota a failure of generosity. What distinction could you bring back?','human',
        option('human','The Giver in this pauri and the people sharing duties play different roles.','An ongoing gift can inspire service without making a human commitment limitless.'),
        option('time','The phrase about ages specifies how long each person must serve.','That broad span concerns generations receiving. It gives no length for a shift.')),
      reflection:'What have you received from a place where you usually think of yourself as a giver?'
    },
    {
      locale:'hi',stage:'adult',
      title:'हॉल की चाबी',
      goal:'पौड़ी के अंत को लगातार देने वाले दाता की बात से जोड़ें।',
      misconception:'जिस सेवादार को आराम चाहिए, उससे इस पंक्ति पर चलने में कमी रह गई।',
      scene:'बरसों से हर शनिवार आप मोहल्ले का हॉल खोलते हैं। एक महीने का विराम चाहिए। आप चाबी सौंप रहे हैं। कोई देने वाली पंक्ति सुनाकर पूछता है कि क्या आप सेवा जारी रख सकते हैं।',
      explanation:'तीसरी पौड़ी में एक करतार देता जाता है। पीढ़ियाँ लेती हैं, लेने वाले थकते हैं। गुरु नानक देव जी राह चलाने वाले हुकम की ओर लौटते हैं। आख़िरी शब्दों में एक निश्चिंत, आनंदित करतार की तस्वीर है। यहाँ किसकी सामर्थ्य की बात है?',
      exercises:[
        ask('words','अंत में किन शब्दों से एक करतार का वर्णन होता है?','free',
          option('weary','ਲੈਦੇ ਥਕਿ ਪਾਹਿ','यहाँ लेने वालों की थकान है। आख़िरी पंक्ति फिर पढ़ें।'),
          option('free','ਵਿਗਸੈ ਵੇਪਰਵਾਹੁ','अंत में आनंद और निश्चिंतता झलकते हैं। लगातार देने वाले दाता के साथ पढ़ें।')),
        ask('application','किस जवाब में पंक्ति और चाबी सौंपने की ज़िम्मेदारी दोनों का मान है?','share',
          option('share','“मुझे भी यहाँ बहुत मिला। अब थोड़ा आराम चाहिए। आइए, ताला खोलने का तरीका दिखा दूँ।”','आप ख़ुद को लेने वालों में भी देख सकते हैं और ज़िम्मेदारी ठीक से सौंप सकते हैं।'),
          option('stop','“निश्चिंत रहने का मतलब है कि हॉल बंद रहे तो रहे।”','यहाँ निश्चिंतता करतार का गुण है। अपना वादा छोड़ने का निर्देश कहाँ है?'),
          option('longer','“जब तक बिना थके देना न आ जाए, छुट्टी टाल दूँगा।”','लगन क़ीमती है। करतार का गुण किसी सेवादार की परीक्षा बन जाए तो यह असंभव माँग होगी।'))
      ],
      recall:ask('recall','एक साथी कहता है कि सेवा की बारी बाँटना उदारता की कमी है। कौन सा फ़र्क़ याद दिलाएँगे?','human',
        option('time','युगों वाली बात से हर व्यक्ति की सेवा की अवधि तय होती है।','वहाँ पीढ़ियों से लेने की बात है। एक पाली का समय नहीं बताया गया।'),
        option('human','पौड़ी के दाता और काम बाँटने वाले लोगों की भूमिकाएँ अलग हैं।','लगातार मिलती दात से सेवा की प्रेरणा मिल सकती है। इंसान के समय की भी सीमा होती है।')),
      reflection:'जहाँ आप ख़ुद को देने वाला मानते हैं, वहाँ आपको क्या मिला है?'
    },
    {
      locale:'pa',stage:'adult',
      title:'ਹਾਲ ਦੀ ਚਾਬੀ',
      goal:'ਪਉੜੀ ਦੇ ਅਖ਼ੀਰ ਨੂੰ ਲਗਾਤਾਰ ਦੇਣ ਵਾਲੇ ਦਾਤੇ ਦੀ ਗੱਲ ਨਾਲ ਜੋੜੋ।',
      misconception:'ਜਿਹੜੇ ਸੇਵਾਦਾਰ ਨੂੰ ਆਰਾਮ ਚਾਹੀਦਾ ਹੈ ਉਹਦੇ ਤੋਂ ਇਸ ਪੰਕਤੀ ਉੱਤੇ ਤੁਰਨ ਵਿੱਚ ਕਮੀ ਰਹਿ ਗਈ।',
      scene:'ਵਰ੍ਹਿਆਂ ਤੋਂ ਹਰ ਸ਼ਨਿੱਚਰਵਾਰ ਤੁਸੀਂ ਮੁਹੱਲੇ ਦਾ ਹਾਲ ਖੋਲ੍ਹਦੇ ਹੋ। ਇੱਕ ਮਹੀਨੇ ਦੀ ਛੁੱਟੀ ਚਾਹੀਦੀ ਹੈ। ਤੁਸੀਂ ਚਾਬੀ ਸੌਂਪ ਰਹੇ ਹੋ। ਕੋਈ ਦੇਣ ਵਾਲੀ ਪੰਕਤੀ ਸੁਣਾ ਕੇ ਪੁੱਛਦਾ ਹੈ ਕਿ ਕੀ ਤੁਸੀਂ ਸੇਵਾ ਜਾਰੀ ਰੱਖ ਸਕਦੇ ਹੋ।',
      explanation:'ਤੀਜੀ ਪਉੜੀ ਵਿੱਚ ਇੱਕ ਕਰਤਾਰ ਦਿੰਦਾ ਜਾਂਦਾ ਹੈ। ਪੀੜ੍ਹੀਆਂ ਲੈਂਦੀਆਂ ਹਨ, ਲੈਣ ਵਾਲੇ ਥੱਕਦੇ ਹਨ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਰਾਹ ਚਲਾਉਣ ਵਾਲੇ ਹੁਕਮ ਵੱਲ ਮੁੜਦੇ ਹਨ। ਅਖ਼ੀਰਲੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਬੇਫ਼ਿਕਰ ਤੇ ਅਨੰਦਿਤ ਕਰਤਾਰ ਦੀ ਤਸਵੀਰ ਹੈ। ਇੱਥੇ ਕਿਹਦੀ ਸਮਰੱਥਾ ਦੀ ਗੱਲ ਹੈ?',
      exercises:[
        ask('words','ਅਖ਼ੀਰ ਵਿੱਚ ਕਿਹੜੇ ਸ਼ਬਦ ਇੱਕ ਕਰਤਾਰ ਦਾ ਸਰੂਪ ਬਿਆਨ ਕਰਦੇ ਹਨ?','free',
          option('free','ਵਿਗਸੈ ਵੇਪਰਵਾਹੁ','ਅਖ਼ੀਰ ਵਿੱਚ ਅਨੰਦ ਤੇ ਬੇਫ਼ਿਕਰੀ ਝਲਕਦੇ ਹਨ। ਲਗਾਤਾਰ ਦੇਣ ਵਾਲੇ ਦਾਤੇ ਨਾਲ ਜੋੜ ਕੇ ਪੜ੍ਹੋ।'),
          option('weary','ਲੈਦੇ ਥਕਿ ਪਾਹਿ','ਇੱਥੇ ਲੈਣ ਵਾਲਿਆਂ ਦੀ ਥਕਾਵਟ ਹੈ। ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਫੇਰ ਪੜ੍ਹੋ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਪੰਕਤੀ ਤੇ ਚਾਬੀ ਸੌਂਪਣ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਦੋਹਾਂ ਦਾ ਮਾਣ ਹੈ?','share',
          option('stop','“ਬੇਫ਼ਿਕਰ ਰਹਿਣ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਹਾਲ ਬੰਦ ਰਹੇ ਤਾਂ ਰਹੇ।”','ਇੱਥੇ ਬੇਫ਼ਿਕਰੀ ਕਰਤਾਰ ਦਾ ਗੁਣ ਹੈ। ਆਪਣਾ ਵਾਅਦਾ ਛੱਡਣ ਦੀ ਹਦਾਇਤ ਕਿੱਥੇ ਹੈ?'),
          option('longer','“ਜਦੋਂ ਤੱਕ ਬਿਨਾਂ ਥੱਕੇ ਦੇਣਾ ਨਾ ਆ ਜਾਵੇ, ਛੁੱਟੀ ਟਾਲ ਦਿਆਂਗਾ।”','ਲਗਨ ਕੀਮਤੀ ਹੈ। ਕਰਤਾਰ ਦਾ ਗੁਣ ਕਿਸੇ ਸੇਵਾਦਾਰ ਦਾ ਇਮਤਿਹਾਨ ਬਣਾ ਦਿਓ ਤਾਂ ਇਹ ਅਸੰਭਵ ਮੰਗ ਹੋਵੇਗੀ।'),
          option('share','“ਮੈਨੂੰ ਵੀ ਇੱਥੋਂ ਬੜਾ ਕੁਝ ਮਿਲਿਆ। ਹੁਣ ਥੋੜ੍ਹਾ ਆਰਾਮ ਚਾਹੀਦਾ ਹੈ। ਆਓ, ਜਿੰਦਰਾ ਖੋਲ੍ਹਣ ਦਾ ਤਰੀਕਾ ਵਿਖਾ ਦਿਆਂ।”','ਤੁਸੀਂ ਆਪਣੇ ਆਪ ਨੂੰ ਲੈਣ ਵਾਲਿਆਂ ਵਿੱਚ ਵੀ ਵੇਖ ਸਕਦੇ ਹੋ ਤੇ ਜ਼ਿੰਮੇਵਾਰੀ ਚੰਗੀ ਤਰ੍ਹਾਂ ਸੌਂਪ ਸਕਦੇ ਹੋ।'))
      ],
      recall:ask('recall','ਇੱਕ ਸਾਥੀ ਆਖਦਾ ਹੈ ਕਿ ਸੇਵਾ ਦੀ ਵਾਰੀ ਵੰਡਣੀ ਖੁੱਲ੍ਹਦਿਲੀ ਦੀ ਘਾਟ ਹੈ। ਕਿਹੜਾ ਫ਼ਰਕ ਚੇਤੇ ਕਰਾਓਗੇ?','human',
        option('human','ਪਉੜੀ ਦੇ ਦਾਤੇ ਤੇ ਕੰਮ ਵੰਡਣ ਵਾਲੇ ਲੋਕਾਂ ਦੇ ਰੋਲ ਵੱਖਰੇ ਹਨ।','ਲਗਾਤਾਰ ਮਿਲਦੀ ਦਾਤ ਤੋਂ ਸੇਵਾ ਦੀ ਪ੍ਰੇਰਨਾ ਮਿਲ ਸਕਦੀ ਹੈ। ਇਨਸਾਨ ਦੇ ਸਮੇਂ ਦੀ ਵੀ ਹੱਦ ਹੁੰਦੀ ਹੈ।'),
        option('time','ਜੁਗਾਂ ਦੀ ਗੱਲ ਤੋਂ ਹਰੇਕ ਜਣੇ ਦੀ ਸੇਵਾ ਦਾ ਸਮਾਂ ਮਿੱਥਿਆ ਜਾਂਦਾ ਹੈ।','ਉੱਥੇ ਪੀੜ੍ਹੀਆਂ ਤੋਂ ਲੈਣ ਦੀ ਗੱਲ ਹੈ। ਇੱਕ ਵਾਰੀ ਦਾ ਸਮਾਂ ਨਹੀਂ ਦੱਸਿਆ।')),
      reflection:'ਜਿੱਥੇ ਤੁਸੀਂ ਆਪਣੇ ਆਪ ਨੂੰ ਦੇਣ ਵਾਲਾ ਮੰਨਦੇ ਹੋ ਉੱਥੋਂ ਤੁਹਾਨੂੰ ਕੀ ਮਿਲਿਆ ਹੈ?'
    }
  ]
};
