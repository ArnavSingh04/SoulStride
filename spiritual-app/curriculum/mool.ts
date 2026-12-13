import type { Objective } from '../shared/v1';
import { ask, option } from './choices';

export const mool:Objective = {
  id:'japji.mool', order:0, passageId:'japji.opening', lineIds:['jp.001'],
  author:'Guru Nanak Dev Ji', ang:1, prerequisites:[],
  quote:'ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ ਅਕਾਲ ਮੂਰਤਿ ਅਜੂਨੀ ਸੈਭੰ ਗੁਰ ਪ੍ਰਸਾਦਿ ॥',
  variants:[
    {
      locale:'en', stage:'child',
      title:'When your knees wobble',
      goal:'Find two words that tell us about the One.',
      misconception:'If I feel scared I have read the line wrong.',
      scene:'It’s your turn to read at assembly. Your knees feel wobbly. You remember hearing the word ਨਿਰਭਉ. Is it all right to feel scared?',
      explanation:'Japji Sahib opens with ੴ, the One. Guru Nanak Dev Ji tells us about the One who made us. ਨਿਰਭਉ means without fear. ਨਿਰਵੈਰੁ means without hatred. You can read these words even with wobbly knees.',
      exercises:[
        ask('words','Which word speaks of being without fear?','fear',
          option('fear','ਨਿਰਭਉ','Yes. Look for ਭਉ, the part about fear.'),
          option('hate','ਨਿਰਵੈਰੁ','This word speaks of being without hatred. Look at the word just before it.')),
        ask('reading','A friend says, “I was scared too. Who are these words about?”','one',
          option('reader','“They tell us how brave every reader must be.”','You can grow braver with practice. Start at ੴ to see who the words describe.'),
          option('one','“They tell us about the One. We can read together.”','You followed the words back to ੴ. Both of you can join in just as you are.'))
      ],
      recall:ask('recall','At bedtime someone asks about ਨਿਰਵੈਰੁ. What does it tell us?','hatred',
        option('hatred','The One holds no hatred.','ਵੈਰ is the clue. You found the word about hatred.'),
        option('fear','The One has no fear.','That is the word right beside it, ਨਿਰਭਉ.')),
      reflection:'If a friend felt nervous, what could you say before you read together?'
    },
    {
      locale:'hi', stage:'child',
      title:'जब घुटने काँपने लगें',
      goal:'एक करतार के दो गुण पहचानो।',
      misconception:'अगर मुझे डर लगा तो मैंने ग़लत पढ़ा है।',
      scene:'स्कूल की सभा में आज तुम्हें पढ़कर सुनाना है। घुटने काँप रहे हैं। तुम्हें ਨਿਰਭਉ शब्द याद आता है। क्या डर लगना ठीक है?',
      explanation:'जपुजी साहिब की शुरुआत ੴ से होती है। गुरु नानक देव जी सबको रचने वाले एक करतार के बारे में बताते हैं। ਨਿਰਭਉ यानी जिसे डर नहीं। ਨਿਰਵੈਰੁ यानी जिसका किसी से बैर नहीं। डर लगे तब भी तुम पढ़ सकते हो।',
      exercises:[
        ask('words','किस शब्द का मतलब है जिसे डर नहीं लगता?','fear',
          option('hate','ਨਿਰਵੈਰੁ','यहाँ बैर की बात है। इससे ठीक पहले कौन सा शब्द है?'),
          option('fear','ਨਿਰਭਉ','हाँ। इसमें ਭਉ का मतलब डर है।')),
        ask('reading','दोस्त बोला, “मुझे भी डर लगा। ये शब्द किसके बारे में हैं?”','one',
          option('one','“एक करतार के बारे में हैं। आओ, साथ पढ़ें।”','तुमने शुरू में ੴ देखा। तुम दोनों जैसे हो, वैसे ही पढ़ सकते हो।'),
          option('reader','“ये बताते हैं कि पढ़ने वाले को कितना बहादुर होना चाहिए।”','अभ्यास से हिम्मत बढ़ती है। पर शुरू में ੴ किसके लिए आया है?'))
      ],
      recall:ask('recall','रात को नानी ने पूछा, “ਨਿਰਵੈਰੁ से क्या पता चलता है?”','hatred',
        option('fear','करतार को कोई डर नहीं।','यह तो पास वाला शब्द है, ਨਿਰਭਉ।'),
        option('hatred','करतार का किसी से बैर नहीं।','ਵੈਰ को पढ़कर तुमने बैर की बात पहचान ली।')),
      reflection:'दोस्त घबरा रहा हो तो साथ पढ़ने से पहले तुम उसे क्या कहोगे?'
    },
    {
      locale:'pa', stage:'child',
      title:'ਜਦੋਂ ਗੋਡੇ ਕੰਬਣ ਲੱਗ ਪੈਣ',
      goal:'ਇੱਕ ਕਰਤਾਰ ਦੇ ਦੋ ਗੁਣ ਲੱਭੋ।',
      misconception:'ਜੇ ਮੈਨੂੰ ਡਰ ਲੱਗਾ ਤਾਂ ਮੈਂ ਗ਼ਲਤ ਪੜ੍ਹਿਆ ਹੈ।',
      scene:'ਸਕੂਲ ਦੀ ਸਭਾ ਵਿੱਚ ਅੱਜ ਤੇਰੀ ਵਾਰੀ ਹੈ ਪੜ੍ਹ ਕੇ ਸੁਣਾਉਣ ਦੀ। ਗੋਡੇ ਕੰਬ ਰਹੇ ਹਨ। ਤੈਨੂੰ ਨਿਰਭਉ ਸ਼ਬਦ ਚੇਤੇ ਆਉਂਦਾ ਹੈ। ਕੀ ਡਰ ਲੱਗਣਾ ਠੀਕ ਹੈ?',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ੴ ਆਉਂਦਾ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਾਰਿਆਂ ਨੂੰ ਸਾਜਣ ਵਾਲੇ ਇੱਕ ਕਰਤਾਰ ਬਾਰੇ ਦੱਸਦੇ ਹਨ। ਨਿਰਭਉ ਮਤਲਬ ਜਿਸ ਨੂੰ ਕੋਈ ਡਰ ਨਹੀਂ। ਨਿਰਵੈਰੁ ਮਤਲਬ ਜਿਸ ਦਾ ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਹੀਂ। ਡਰ ਲੱਗੇ ਤਾਂ ਵੀ ਤੂੰ ਪੜ੍ਹ ਸਕਦਾ ਹੈਂ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਦਾ ਮਤਲਬ ਹੈ ਜਿਸ ਨੂੰ ਕੋਈ ਡਰ ਨਹੀਂ?','fear',
          option('fear','ਨਿਰਭਉ','ਠੀਕ ਹੈ। ਭਉ ਦਾ ਮਤਲਬ ਡਰ ਹੈ।'),
          option('hate','ਨਿਰਵੈਰੁ','ਇੱਥੇ ਵੈਰ ਦੀ ਗੱਲ ਹੈ। ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜਾ ਸ਼ਬਦ ਹੈ?')),
        ask('reading','ਤੇਰਾ ਦੋਸਤ ਕਹਿੰਦਾ ਹੈ, “ਮੈਨੂੰ ਵੀ ਡਰ ਲੱਗਾ ਸੀ। ਇਹ ਸ਼ਬਦ ਕਿਹਦੇ ਬਾਰੇ ਹਨ?”','one',
          option('one','“ਇੱਕ ਕਰਤਾਰ ਬਾਰੇ ਹਨ। ਆ, ਰਲ ਕੇ ਪੜ੍ਹੀਏ।”','ਤੂੰ ਸ਼ੁਰੂ ਵਿੱਚ ੴ ਵੇਖਿਆ। ਤੁਸੀਂ ਦੋਵੇਂ ਜਿਹੋ ਜਿਹੇ ਹੋ, ਉਵੇਂ ਹੀ ਪੜ੍ਹ ਸਕਦੇ ਹੋ।'),
          option('reader','“ਇਹ ਦੱਸਦੇ ਹਨ ਕਿ ਪੜ੍ਹਨ ਵਾਲੇ ਨੂੰ ਕਿੰਨਾ ਬਹਾਦਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।”','ਅਭਿਆਸ ਨਾਲ ਹੌਸਲਾ ਵਧਦਾ ਹੈ। ਪਰ ਸ਼ੁਰੂ ਵਿੱਚ ੴ ਕਿਹਦੇ ਲਈ ਆਇਆ ਹੈ?'))
      ],
      recall:ask('recall','ਰਾਤ ਨੂੰ ਨਾਨੀ ਜੀ ਪੁੱਛਦੇ ਹਨ, “ਨਿਰਵੈਰੁ ਤੋਂ ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?”','hatred',
        option('hatred','ਕਰਤਾਰ ਦਾ ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਹੀਂ।','ਤੂੰ ਵੈਰ ਸ਼ਬਦ ਪਛਾਣ ਲਿਆ।'),
        option('fear','ਕਰਤਾਰ ਨੂੰ ਕਿਸੇ ਦਾ ਡਰ ਨਹੀਂ।','ਇਹ ਤਾਂ ਨਾਲ ਵਾਲਾ ਸ਼ਬਦ ਹੈ, ਨਿਰਭਉ।')),
      reflection:'ਜੇ ਤੇਰਾ ਦੋਸਤ ਘਬਰਾਵੇ, ਇਕੱਠੇ ਪੜ੍ਹਨ ਤੋਂ ਪਹਿਲਾਂ ਤੂੰ ਉਹਨੂੰ ਕੀ ਕਹੇਂਗਾ?'
    },
    {
      locale:'en', stage:'teen',
      title:'Two words in a group chat',
      goal:'Distinguish the qualities of the One from advice a friend gives you.',
      misconception:'Saying ਨਿਰਭਉ makes every dare worth taking.',
      scene:'A clip of a classmate is going around. You want to ask the group to take it down. Your thumb hovers over Send. A friend texts, “ਨਿਰਭਉ. Just tag everyone.”',
      explanation:'The opening of Japji Sahib starts with ੴ. In the Mool Mantar, Guru Nanak Dev Ji describes the One Creator as free from fear and hatred. Read ਨਿਰਭਉ with ਨਿਰਵੈਰੁ. What might courage look like if you also let go of the urge to get even?',
      exercises:[
        ask('words','Which word would you underline for freedom from hostility?','hate',
          option('fear','ਨਿਰਭਉ','ਭਉ points to fear. Read the next word for the part about hostility.'),
          option('hate','ਨਿਰਵੈਰੁ','ਵੈਰ points to enmity. The line puts freedom from it right next to fearlessness.')),
        ask('application','Which message separates what the line says from how you might use it?','distinguish',
          option('instruction','“It says to challenge everyone publicly, so I’ll tag the whole group.”','Speaking up may help. The line describes the Creator without prescribing how to send a message.'),
          option('avoid','“It says there should be no hostility, so I should leave the clip alone.”','Avoiding a pile-on makes sense. You can still object to the clip without trying to humiliate anyone.'),
          option('distinguish','“It describes the One. I can ask for the clip to come down without shaming the sender.”','You keep the source clear and choose a response that draws on both qualities.'))
      ],
      recall:ask('recall','A teammate thinks ਨਿਰਭਉ means a nervous player has failed. Where could you start reading together?','start',
        option('start','At ੴ, to see who is being described.','The opening holds these qualities together as a description of the One.'),
        option('feeling','At the word for fear, to decide how nervous is too nervous.','It can help to talk about nerves, but this line gives no measure for rating a player.')),
      reflection:'When would it take courage to disagree calmly with a friend?'
    },
    {
      locale:'hi', stage:'teen',
      title:'ग्रुप चैट में दो शब्द',
      goal:'समझो कि पंक्ति में किसके गुण हैं और दोस्त की सलाह कहाँ से शुरू होती है।',
      misconception:'ਨਿਰਭਉ सुनते ही हर चुनौती मान लेनी चाहिए।',
      scene:'क्लास के एक बच्चे का वीडियो सबके फ़ोन पर घूम रहा है। तुम ग्रुप में लिखना चाहते हो कि इसे हटा दो। उँगली भेजने वाले बटन पर अटकी है। दोस्त का संदेश आता है, “ਨਿਰਭਉ। सबको टैग कर दे।”',
      explanation:'जपुजी साहिब के आरंभ में मूल मंत्र ੴ से शुरू होता है। गुरु नानक देव जी एक करतार का वर्णन करते हैं, जिसे कोई डर नहीं, जिसका किसी से बैर नहीं। ਨਿਰਭਉ के साथ ਨਿਰਵੈਰੁ पढ़ो। बदला लेने की इच्छा छोड़ दो तो हिम्मत दिखाने का तरीका कैसा होगा?',
      exercises:[
        ask('words','किसी से बैर न होने के लिए किस शब्द के नीचे लकीर खींचोगे?','hate',
          option('hate','ਨਿਰਵੈਰੁ','ਵੈਰ का मतलब बैर है। डर और बैर से मुक्त होने की बात साथ आती है।'),
          option('fear','ਨਿਰਭਉ','ਭਉ का मतलब डर है। बैर के लिए अगला शब्द देखो।')),
        ask('application','किस संदेश में साफ़ है कि पंक्ति क्या कहती है और तुम्हारा अपना फ़ैसला क्या है?','distinguish',
          option('distinguish','“ये एक करतार के गुण हैं। मैं बिना किसी को नीचा दिखाए वीडियो हटाने को कह सकता हूँ।”','तुमने पंक्ति का अर्थ पहचाना और दोनों गुणों को ध्यान में रखकर अपनी बात रखी।'),
          option('instruction','“इसमें सबको खुली चुनौती देने को कहा गया है। मैं सबको टैग करूँगा।”','बोलना ज़रूरी हो सकता है। पर यहाँ करतार के गुण हैं। संदेश किसे भेजना है, यह तुम्हारा फ़ैसला है।'),
          option('avoid','“यहाँ बैर न रखने की बात है, इसलिए वीडियो के बारे में कुछ न बोलूँ।”','झगड़ा टालना समझ में आता है। फिर भी बिना किसी की बेइज़्ज़ती किए एतराज़ जता सकते हो।'))
      ],
      recall:ask('recall','साथी ने कहा कि मैच से पहले घबराना ही हार है। ਨਿਰਭਉ समझने के लिए कहाँ से साथ पढ़ोगे?','start',
        option('feeling','डर वाले शब्द से, ताकि तय हो कितना घबराना ठीक है।','घबराहट पर बात करना अच्छा है। यहाँ खिलाड़ी को परखने का पैमाना नहीं दिया गया।'),
        option('start','ੴ से, ताकि पता चले किसका वर्णन हो रहा है।','शुरुआत में एक करतार के ये गुण साथ आते हैं।')),
      reflection:'कब किसी दोस्त से शांति से असहमति जताने में भी हिम्मत लगती है?'
    },
    {
      locale:'pa', stage:'teen',
      title:'ਗਰੁੱਪ ਚੈਟ ਵਿੱਚ ਦੋ ਸ਼ਬਦ',
      goal:'ਪਛਾਣੋ ਕਿ ਪੰਕਤੀ ਵਿੱਚ ਕਿਹਦੇ ਗੁਣ ਹਨ ਤੇ ਦੋਸਤ ਦੀ ਸਲਾਹ ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।',
      misconception:'ਨਿਰਭਉ ਸੁਣ ਕੇ ਹਰ ਚੁਣੌਤੀ ਮੰਨ ਲੈਣੀ ਚਾਹੀਦੀ ਹੈ।',
      scene:'ਜਮਾਤ ਦੇ ਇੱਕ ਬੱਚੇ ਦੀ ਵੀਡੀਓ ਸਾਰਿਆਂ ਦੇ ਫ਼ੋਨਾਂ ’ਤੇ ਘੁੰਮ ਰਹੀ ਹੈ। ਤੂੰ ਗਰੁੱਪ ਵਿੱਚ ਲਿਖਿਆ ਹੈ ਕਿ ਇਹ ਹਟਾ ਦਿਓ। ਸੁਨੇਹਾ ਭੇਜਣ ਲੱਗਿਆਂ ਹੱਥ ਰੁਕ ਗਿਆ। ਦੋਸਤ ਲਿਖਦਾ ਹੈ, “ਨਿਰਭਉ। ਸਾਰਿਆਂ ਨੂੰ ਟੈਗ ਕਰ ਦੇ।”',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਵਿੱਚ ਮੂਲ ਮੰਤਰ ੴ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇੱਕ ਕਰਤਾਰ ਦੇ ਗੁਣ ਦੱਸਦੇ ਹਨ ਜਿਸ ਨੂੰ ਕਿਸੇ ਦਾ ਡਰ ਨਹੀਂ ਤੇ ਜਿਸ ਦਾ ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਹੀਂ। ਨਿਰਭਉ ਦੇ ਨਾਲ ਨਿਰਵੈਰੁ ਪੜ੍ਹ। ਬਦਲਾ ਲੈਣ ਦਾ ਖ਼ਿਆਲ ਛੱਡ ਕੇ ਹਿੰਮਤ ਕਿਵੇਂ ਵਿਖਾਏਂਗਾ?',
      exercises:[
        ask('words','ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਾ ਹੋਣ ਲਈ ਕਿਹੜੇ ਸ਼ਬਦ ਹੇਠ ਲਕੀਰ ਲਾਏਂਗਾ?','hate',
          option('hate','ਨਿਰਵੈਰੁ','ਤੂੰ ਵੈਰ ਪਛਾਣ ਲਿਆ। ਡਰ ਤੇ ਵੈਰ ਤੋਂ ਮੁਕਤ ਹੋਣ ਦੀ ਗੱਲ ਇਕੱਠੀ ਆਉਂਦੀ ਹੈ।'),
          option('fear','ਨਿਰਭਉ','ਭਉ ਮਤਲਬ ਡਰ। ਵੈਰ ਲਈ ਅਗਲਾ ਸ਼ਬਦ ਵੇਖ।')),
        ask('application','ਕਿਹੜਾ ਸੁਨੇਹਾ ਸਾਫ਼ ਦੱਸਦਾ ਹੈ ਕਿ ਪੰਕਤੀ ਦਾ ਕੀ ਭਾਵ ਹੈ ਤੇ ਤੇਰੀ ਆਪਣੀ ਚੋਣ ਕੀ ਹੈ?','distinguish',
          option('avoid','“ਵੈਰ ਨਹੀਂ ਰੱਖਣਾ, ਇਸ ਲਈ ਵੀਡੀਓ ਬਾਰੇ ਚੁੱਪ ਹੀ ਰਹਾਂ।”','ਝਗੜਾ ਟਾਲਣ ਦੀ ਚਾਹ ਸਮਝ ਆਉਂਦੀ ਹੈ। ਕਿਸੇ ਨੂੰ ਨੀਵਾਂ ਵਿਖਾਏ ਬਿਨਾਂ ਵੀ ਇਤਰਾਜ਼ ਕਰ ਸਕਦਾ ਹੈਂ।'),
          option('distinguish','“ਇਹ ਇੱਕ ਕਰਤਾਰ ਦੇ ਗੁਣ ਹਨ। ਮੈਂ ਕਿਸੇ ਨੂੰ ਸ਼ਰਮਿੰਦਾ ਕੀਤੇ ਬਿਨਾਂ ਵੀਡੀਓ ਹਟਾਉਣ ਲਈ ਕਹਿ ਸਕਦਾ ਹਾਂ।”','ਤੂੰ ਪੰਕਤੀ ਦਾ ਭਾਵ ਸਮਝਿਆ ਤੇ ਦੋਵੇਂ ਗੁਣ ਚੇਤੇ ਰੱਖ ਕੇ ਆਪਣਾ ਰਾਹ ਚੁਣਿਆ।'),
          option('instruction','“ਇੱਥੇ ਸਾਰਿਆਂ ਨੂੰ ਵੰਗਾਰਨ ਲਈ ਕਿਹਾ ਹੈ। ਮੈਂ ਸਭ ਨੂੰ ਟੈਗ ਕਰਾਂਗਾ।”','ਬੋਲਣਾ ਜ਼ਰੂਰੀ ਹੋ ਸਕਦਾ ਹੈ। ਇੱਥੇ ਕਰਤਾਰ ਦੇ ਗੁਣ ਹਨ। ਕਿਹਨੂੰ ਸੁਨੇਹਾ ਭੇਜਣਾ ਹੈ, ਇਹ ਤੇਰੀ ਚੋਣ ਹੈ।'))
      ],
      recall:ask('recall','ਇੱਕ ਖਿਡਾਰੀ ਕਹਿੰਦਾ ਹੈ ਕਿ ਮੈਚ ਤੋਂ ਪਹਿਲਾਂ ਘਬਰਾਉਣਾ ਹੀ ਹਾਰ ਹੈ। ਨਿਰਭਉ ਸਮਝਣ ਲਈ ਕਿੱਥੋਂ ਰਲ ਕੇ ਪੜ੍ਹੋਗੇ?','start',
        option('start','ੴ ਤੋਂ, ਤਾਂ ਜੋ ਪਤਾ ਲੱਗੇ ਕਿ ਗੱਲ ਕਿਹਦੀ ਹੋ ਰਹੀ ਹੈ।','ਇੱਕ ਕਰਤਾਰ ਦੇ ਇਹ ਗੁਣ ਸ਼ੁਰੂ ਵਿੱਚ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ।'),
        option('feeling','ਡਰ ਵਾਲੇ ਸ਼ਬਦ ਤੋਂ, ਤਾਂ ਜੋ ਪਤਾ ਲੱਗੇ ਕਿੰਨਾ ਘਬਰਾਉਣਾ ਠੀਕ ਹੈ।','ਘਬਰਾਹਟ ਬਾਰੇ ਗੱਲ ਕਰਨੀ ਚੰਗੀ ਹੈ। ਇੱਥੇ ਖਿਡਾਰੀ ਨੂੰ ਪਰਖਣ ਦੀ ਕੋਈ ਕਸੌਟੀ ਨਹੀਂ ਦਿੱਤੀ।')),
      reflection:'ਕਦੋਂ ਕਿਸੇ ਦੋਸਤ ਨਾਲ ਸਹਿਮਤ ਨਾ ਹੋਣ ਦੀ ਗੱਲ ਠਰ੍ਹੰਮੇ ਨਾਲ ਕਹਿਣ ਲਈ ਵੀ ਹਿੰਮਤ ਚਾਹੀਦੀ ਹੈ?'
    },
    {
      locale:'en', stage:'young',
      title:'A line on the wall',
      goal:'Read ਨਿਰਭਉ and ਨਿਰਵੈਰੁ in relation to ੴ.',
      misconception:'The opening is a list of qualities I must achieve before I can begin.',
      scene:'You move into a share house. Someone has put “Fearless” above the desk. Your flatmate heard a similar word in Japji Sahib and wonders what else is on that line. You sit down together to read from the start.',
      explanation:'The Mool Mantar opens Japji Sahib with ੴ. Guru Nanak Dev Ji describes the One Creator. Within this longer description ਨਿਰਭਉ and ਨਿਰਵੈਰੁ sit together, free of fear and free of enmity. What changes when a word on a poster has a neighbour and a subject?',
      exercises:[
        ask('reading','Start at ੴ. Whose qualities are you reading about?','one',
          option('reader','A reader who has already mastered fear.','It’s easy to hear a challenge in the word. See how ਕਰਤਾ ਪੁਰਖੁ points back to the One Creator.'),
          option('one','The One who creates.','ੴ and ਕਰਤਾ ਪੁਰਖੁ give you a way to read the words that follow.')),
        ask('words','Your flatmate remembers ਨਿਰਭਉ. Which word beside it adds the idea of holding no enmity?','hate',
          option('hate','ਨਿਰਵੈਰੁ','ਵੈਰ means enmity. A single word on the wall could miss this part of the description.'),
          option('creator','ਕਰਤਾ ਪੁਰਖੁ','These words tell us about the Creator. Look on the other side of ਨਿਰਭਉ for ਵੈਰ.'))
      ],
      recall:ask('recall','A friend postpones reading until they feel brave enough. Which reminder stays close to this opening?','welcome',
        option('ready','Starting gets easier once you’ve stopped feeling afraid.','Confidence can help, but that advice makes courage sound like an entrance test.'),
        option('welcome','You can start with ੴ while you still feel afraid.','The opening speaks about the One. A reader can come to it with questions and fears.')),
      reflection:'What word would you put beside “Fearless” to invite a longer conversation?'
    },
    {
      locale:'hi', stage:'young',
      title:'दीवार पर लिखा एक शब्द',
      goal:'ਨਿਰਭਉ और ਨਿਰਵੈਰੁ को ੴ से जोड़कर पढ़ें।',
      misconception:'पहले मुझे ये सारे गुण हासिल करने होंगे, तभी पाठ शुरू कर सकता हूँ।',
      scene:'आप नए फ़्लैट में आए हैं। मेज़ के ऊपर एक पोस्टर लगा है, “निडर”। साथ रहने वाले दोस्त ने जपुजी साहिब में ऐसा ही एक शब्द सुना है। पूछता है, “उसके आगे क्या आता है?” आप दोनों शुरू से पढ़ने बैठते हैं।',
      explanation:'जपुजी साहिब के आरंभ में मूल मंत्र ੴ से शुरू होता है। गुरु नानक देव जी एक करतार का वर्णन करते हैं। इसी वर्णन में ਨਿਰਭਉ और ਨਿਰਵੈਰੁ साथ आते हैं। जिसे कोई डर नहीं, जिसका किसी से बैर नहीं। अब दीवार पर लिखे शब्द को इस पूरी पंक्ति में रखकर पढ़ें।',
      exercises:[
        ask('reading','ੴ से पढ़ना शुरू करें। यहाँ किसके गुण बताए गए हैं?','one',
          option('one','सबको रचने वाले एक करतार के।','ੴ और ਕਰਤਾ ਪੁਰਖੁ से पता चलता है कि आगे किसके गुण आ रहे हैं।'),
          option('reader','उस पाठक के जिसने डर पर काबू पा लिया है।','निडर होना एक चुनौती लग सकती है। पर ਕਰਤਾ ਪੁਰਖੁ किनकी ओर इशारा करता है?')),
        ask('words','दोस्त को ਨਿਰਭਉ याद है। इसके पास कौन सा शब्द किसी से बैर न रखने की बात जोड़ता है?','hate',
          option('creator','ਕਰਤਾ ਪੁਰਖੁ','ये शब्द रचने वाले के लिए हैं। ਨਿਰਭਉ की दूसरी ओर ਵੈਰ ढूँढ़ें।'),
          option('hate','ਨਿਰਵੈਰੁ','ਵੈਰ यानी बैर। दीवार पर एक ही शब्द पढ़ने से यह बात छूट सकती है।'))
      ],
      recall:ask('recall','एक दोस्त पाठ शुरू करने से पहले अपने सारे डर दूर करना चाहता है। शुरुआत उसे क्या याद दिलाती है?','welcome',
        option('welcome','मन में डर हो तब भी ੴ से शुरू कर सकते हैं।','वर्णन एक करतार का है। हम अपने डर और सवाल साथ लेकर भी पढ़ सकते हैं।'),
        option('ready','जब सारा डर चला जाए, तब शुरू करना आसान होगा।','हिम्मत काम आती है। पर इस सलाह से लगता है जैसे पाठ से पहले हिम्मत की परीक्षा देनी हो।')),
      reflection:'बात आगे बढ़ाने के लिए आप पोस्टर पर “निडर” के पास क्या लिखेंगे?'
    },
    {
      locale:'pa', stage:'young',
      title:'ਕੰਧ ਉੱਤੇ ਲਿਖਿਆ ਇੱਕ ਸ਼ਬਦ',
      goal:'ਨਿਰਭਉ ਤੇ ਨਿਰਵੈਰੁ ਨੂੰ ੴ ਨਾਲ ਜੋੜ ਕੇ ਪੜ੍ਹੋ।',
      misconception:'ਪਹਿਲਾਂ ਇਹ ਸਾਰੇ ਗੁਣ ਮੇਰੇ ਵਿੱਚ ਹੋਣ, ਤਾਂ ਹੀ ਮੈਂ ਪਾਠ ਸ਼ੁਰੂ ਕਰ ਸਕਦਾ ਹਾਂ।',
      scene:'ਤੁਸੀਂ ਨਵੇਂ ਕਿਰਾਏ ਦੇ ਘਰ ਵਿੱਚ ਆਏ ਹੋ। ਮੇਜ਼ ਉੱਤੇ ਕੰਧ ’ਤੇ ਇੱਕ ਪੋਸਟਰ ਲੱਗਾ ਹੈ, “ਨਿਡਰ”। ਨਾਲ ਰਹਿੰਦੇ ਦੋਸਤ ਨੇ ਜਪੁਜੀ ਸਾਹਿਬ ਵਿੱਚ ਇਹੋ ਜਿਹਾ ਸ਼ਬਦ ਸੁਣਿਆ ਹੈ। ਪੁੱਛਦਾ ਹੈ, “ਅੱਗੇ ਕੀ ਆਉਂਦਾ ਹੈ?” ਤੁਸੀਂ ਰਲ ਕੇ ਮੁੱਢੋਂ ਪੜ੍ਹਨ ਬੈਠ ਜਾਂਦੇ ਹੋ।',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਮੁੱਢ ਵਿੱਚ ਮੂਲ ਮੰਤਰ ੴ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇੱਕ ਕਰਤਾਰ ਦਾ ਸਰੂਪ ਬਿਆਨ ਕਰਦੇ ਹਨ। ਇਸੇ ਬਿਆਨ ਵਿੱਚ ਨਿਰਭਉ ਤੇ ਨਿਰਵੈਰੁ ਨਾਲੋ-ਨਾਲ ਆਉਂਦੇ ਹਨ। ਜਿਸ ਨੂੰ ਕੋਈ ਡਰ ਨਹੀਂ ਤੇ ਜਿਸ ਦਾ ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਹੀਂ। ਹੁਣ ਪੋਸਟਰ ਵਾਲੇ ਸ਼ਬਦ ਨੂੰ ਪੂਰੀ ਪੰਕਤੀ ਵਿੱਚ ਰੱਖ ਕੇ ਵੇਖੋ।',
      exercises:[
        ask('reading','ੴ ਤੋਂ ਪੜ੍ਹੋ। ਇੱਥੇ ਕਿਹਦੇ ਗੁਣ ਦੱਸੇ ਹਨ?','one',
          option('reader','ਉਸ ਪਾਠੀ ਦੇ ਜਿਸ ਨੇ ਆਪਣੇ ਡਰ ਉੱਤੇ ਕਾਬੂ ਪਾ ਲਿਆ ਹੈ।','ਨਿਡਰ ਹੋਣਾ ਇੱਕ ਚੁਣੌਤੀ ਲੱਗ ਸਕਦਾ ਹੈ। ਪਰ ਕਰਤਾ ਪੁਰਖੁ ਕਿਸ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ?'),
          option('one','ਸਭ ਨੂੰ ਸਾਜਣ ਵਾਲੇ ਇੱਕ ਕਰਤਾਰ ਦੇ।','ੴ ਤੇ ਕਰਤਾ ਪੁਰਖੁ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਅੱਗੇ ਕਿਹਦੇ ਗੁਣ ਆ ਰਹੇ ਹਨ।')),
        ask('words','ਦੋਸਤ ਨੂੰ ਨਿਰਭਉ ਚੇਤੇ ਹੈ। ਨਾਲ ਕਿਹੜਾ ਸ਼ਬਦ ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਾ ਹੋਣ ਦੀ ਗੱਲ ਜੋੜਦਾ ਹੈ?','hate',
          option('creator','ਕਰਤਾ ਪੁਰਖੁ','ਇਹ ਸ਼ਬਦ ਸਿਰਜਣਹਾਰ ਲਈ ਹਨ। ਨਿਰਭਉ ਦੇ ਦੂਜੇ ਪਾਸੇ ਵੈਰ ਲੱਭੋ।'),
          option('hate','ਨਿਰਵੈਰੁ','ਤੁਸੀਂ ਵੈਰ ਪਛਾਣ ਲਿਆ। ਕੰਧ ’ਤੇ ਇਕੱਲਾ ਸ਼ਬਦ ਪੜ੍ਹਿਆਂ ਇਹ ਗੱਲ ਰਹਿ ਜਾਂਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਇੱਕ ਦੋਸਤ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਪਾਠ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਉਸ ਦਾ ਸਾਰਾ ਡਰ ਲਹਿ ਜਾਵੇ। ਮੁੱਢਲੀ ਪੰਕਤੀ ਕੀ ਚੇਤੇ ਕਰਾਉਂਦੀ ਹੈ?','welcome',
        option('welcome','ਮਨ ਵਿੱਚ ਡਰ ਹੋਵੇ ਤਾਂ ਵੀ ੴ ਤੋਂ ਸ਼ੁਰੂ ਕਰ ਸਕਦੇ ਹਾਂ।','ਗੱਲ ਇੱਕ ਕਰਤਾਰ ਦੀ ਹੈ। ਆਪਣੇ ਡਰਾਂ ਤੇ ਸਵਾਲਾਂ ਸਮੇਤ ਵੀ ਪੜ੍ਹਨ ਬੈਠ ਸਕਦੇ ਹਾਂ।'),
        option('ready','ਜਦੋਂ ਸਾਰਾ ਡਰ ਲਹਿ ਜਾਵੇ, ਉਦੋਂ ਸ਼ੁਰੂ ਕਰਨਾ ਸੌਖਾ ਹੋਵੇਗਾ।','ਹੌਸਲਾ ਕੰਮ ਆਉਂਦਾ ਹੈ। ਪਰ ਇਹ ਸਲਾਹ ਸੁਣ ਕੇ ਲੱਗਦਾ ਹੈ ਜਿਵੇਂ ਪਾਠ ਤੋਂ ਪਹਿਲਾਂ ਹੌਸਲੇ ਦਾ ਇਮਤਿਹਾਨ ਦੇਣਾ ਪਵੇ।')),
      reflection:'ਗੱਲ ਅੱਗੇ ਤੋਰਨ ਲਈ ਤੁਸੀਂ ਪੋਸਟਰ ’ਤੇ “ਨਿਡਰ” ਦੇ ਨਾਲ ਕੀ ਲਿਖੋਗੇ?'
    },
    {
      locale:'en', stage:'adult',
      title:'Before the meeting starts',
      goal:'Trace a practical inspiration back to the description of the One.',
      misconception:'Freedom from enmity requires agreement with everyone.',
      scene:'You’ve been asked to chair a community meeting. A volunteer has questioned how the funds were used. On your way in you remember two words from the morning’s paath, ਨਿਰਭਉ ਨਿਰਵੈਰੁ.',
      explanation:'The Mool Mantar at the opening of Japji Sahib describes the One Creator, named at the start with ੴ. Guru Nanak Dev Ji places freedom from fear alongside freedom from enmity. Before deciding what to do in a meeting, notice who is being described.',
      exercises:[
        ask('reading','What does ੴ help you hear in this pair of words?','one',
          option('one','Two qualities of the same One Creator.','The opening gives both words a common subject. You can draw on both in your own conduct.'),
          option('roles','Two roles, a fearless chair and a friendly audience.','Those roles might help a meeting go well. The source gives both qualities to the One.')),
        ask('application','Which plan draws on both words while leaving room for scrutiny?','open',
          option('delay','Wait for everyone to feel at ease before opening the accounts.','Ease can help a conversation. Waiting for all discomfort to pass could silence a fair question.'),
          option('open','Bring out the figures and invite the volunteer to explain the concern.','You face the question directly and give the person asking it a hearing. This is one way to practise what you heard.'),
          option('defend','Start by listing the volunteer’s past mistakes to show you’re unafraid.','A public defence can feel brave. Bringing up old faults risks turning a question into a feud.'))
      ],
      recall:ask('recall','Two relatives disagree about sharing care. What can ਨਿਰਵੈਰੁ bring to the conversation?','enmity',
        option('agreement','The obligation to agree to the first plan.','Agreement can feel peaceful, but the word speaks to enmity. It leaves room for different plans.'),
        option('enmity','A reminder that disagreement can be free of hostility.','The word describes the One as free of enmity. It can inspire how you speak while a decision is still open.')),
      reflection:'Which question could you ask firmly while keeping the door open to an answer?'
    },
    {
      locale:'hi', stage:'adult',
      title:'बैठक शुरू होने से पहले',
      goal:'एक करतार के गुणों और उनसे मिलने वाली प्रेरणा का रिश्ता समझें।',
      misconception:'बैर न रखने के लिए हर बात से सहमत होना ज़रूरी है।',
      scene:'आज मोहल्ले की समिति की बैठक आपको सँभालनी है। एक सेवादार ने चंदे का हिसाब पूछा है। रास्ते में आपको सुबह के पाठ के दो शब्द याद आते हैं, ਨਿਰਭਉ ਨਿਰਵੈਰੁ।',
      explanation:'जपुजी साहिब के आरंभ में मूल मंत्र ੴ से एक करतार का परिचय देता है। गुरु नानक देव जी डर से मुक्त होने और किसी से बैर न होने की बात साथ रखते हैं। बैठक में क्या करना है, यह सोचने से पहले देखें कि यहाँ किसका वर्णन है।',
      exercises:[
        ask('reading','ੴ से इन दोनों शब्दों को समझने में क्या मदद मिलती है?','one',
          option('roles','बैठक में दो भूमिकाएँ हैं। अध्यक्ष निडर रहे और लोग मेल से रहें।','बैठक में यह बात काम आ सकती है। मूल पंक्ति में दोनों गुण किसके हैं?'),
          option('one','दोनों एक ही करतार के गुण हैं।','दोनों शब्द एक ही के लिए हैं। अपने व्यवहार में आप दोनों से प्रेरणा ले सकते हैं।')),
        ask('application','किस तरह दोनों गुणों से प्रेरणा लेकर हिसाब की जाँच की गुंजाइश रखेंगे?','open',
          option('open','हिसाब सामने रखकर सेवादार की चिंता विस्तार से सुनें।','आप सवाल का सामना भी करते हैं और पूछने वाले को अपनी बात रखने की जगह भी देते हैं।'),
          option('delay','हिसाब तभी खोलें जब सभी सहज महसूस करने लगें।','सहज होकर बात करना आसान है। पर सारी झिझक दूर होने तक रुकेंगे तो जायज़ सवाल दब सकता है।'),
          option('defend','पहले सेवादार की पुरानी भूलें गिनाएँ ताकि सबको आपकी निडरता दिखे।','खुलकर बचाव करना साहस लग सकता है। पुरानी भूलें गिनाने से बात बैर में बदल सकती है।'))
      ],
      recall:ask('recall','दो रिश्तेदार देखभाल की ज़िम्मेदारी बाँटने पर सहमत नहीं हैं। ਨਿਰਵੈਰੁ क्या याद दिलाता है?','enmity',
        option('enmity','अलग राय रखते हुए भी बैर से बच सकते हैं।','बैर से मुक्त होना करतार का गुण है। फ़ैसला होने से पहले भी आप इससे बोलने का ढंग सीख सकते हैं।'),
        option('agreement','पहली ही राय मान लेनी चाहिए।','राज़ी होने से शांति लग सकती है। बैर छोड़कर भी अलग रास्ते सुझाए जा सकते हैं।')),
      reflection:'कौन सा सवाल आप दृढ़ता से पूछ सकते हैं और फिर जवाब के लिए भी जगह छोड़ सकते हैं?'
    },
    {
      locale:'pa', stage:'adult',
      title:'ਮੀਟਿੰਗ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ',
      goal:'ਇੱਕ ਕਰਤਾਰ ਦੇ ਗੁਣਾਂ ਤੇ ਉਨ੍ਹਾਂ ਤੋਂ ਮਿਲਦੀ ਪ੍ਰੇਰਨਾ ਦਾ ਸਬੰਧ ਸਮਝੋ।',
      misconception:'ਵੈਰ ਨਾ ਰੱਖਣ ਲਈ ਹਰ ਗੱਲ ਨਾਲ ਸਹਿਮਤ ਹੋਣਾ ਪੈਂਦਾ ਹੈ।',
      scene:'ਅੱਜ ਮੁਹੱਲੇ ਦੀ ਕਮੇਟੀ ਦੀ ਮੀਟਿੰਗ ਤੁਸੀਂ ਚਲਾਉਣੀ ਹੈ। ਇੱਕ ਸੇਵਾਦਾਰ ਨੇ ਚੰਦੇ ਦਾ ਹਿਸਾਬ ਪੁੱਛਿਆ ਹੈ। ਰਾਹ ਵਿੱਚ ਸਵੇਰ ਦੇ ਪਾਠ ਦੇ ਦੋ ਸ਼ਬਦ ਚੇਤੇ ਆਉਂਦੇ ਹਨ, ਨਿਰਭਉ ਨਿਰਵੈਰੁ।',
      explanation:'ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਮੁੱਢ ਵਿੱਚ ਮੂਲ ਮੰਤਰ ੴ ਨਾਲ ਇੱਕ ਕਰਤਾਰ ਦੀ ਜਾਣ-ਪਛਾਣ ਕਰਾਉਂਦਾ ਹੈ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਡਰ ਤੋਂ ਮੁਕਤ ਹੋਣ ਤੇ ਕਿਸੇ ਨਾਲ ਵੈਰ ਨਾ ਹੋਣ ਦੀ ਗੱਲ ਇਕੱਠੀ ਕਰਦੇ ਹਨ। ਮੀਟਿੰਗ ਬਾਰੇ ਸੋਚਣ ਤੋਂ ਪਹਿਲਾਂ ਵੇਖੋ ਕਿ ਇੱਥੇ ਗੁਣ ਕਿਹਦੇ ਦੱਸੇ ਹਨ।',
      exercises:[
        ask('reading','ੴ ਤੋਂ ਇਨ੍ਹਾਂ ਦੋਹਾਂ ਸ਼ਬਦਾਂ ਨੂੰ ਸਮਝਣ ਵਿੱਚ ਕੀ ਮਦਦ ਮਿਲਦੀ ਹੈ?','one',
          option('one','ਦੋਵੇਂ ਇੱਕੋ ਕਰਤਾਰ ਦੇ ਗੁਣ ਹਨ।','ਦੋਵੇਂ ਸ਼ਬਦ ਇੱਕੋ ਲਈ ਆਏ ਹਨ। ਆਪਣੇ ਵਰਤਾਰੇ ਲਈ ਤੁਸੀਂ ਦੋਹਾਂ ਤੋਂ ਸੇਧ ਲੈ ਸਕਦੇ ਹੋ।'),
          option('roles','ਦੋ ਕੰਮ ਵੰਡੇ ਹਨ। ਪ੍ਰਧਾਨ ਨਿਡਰ ਰਹੇ ਤੇ ਬਾਕੀ ਸਾਰੇ ਮਿਲ ਕੇ ਰਹਿਣ।','ਮੀਟਿੰਗ ਵਿੱਚ ਇਹ ਗੱਲ ਕੰਮ ਆ ਸਕਦੀ ਹੈ। ਮੂਲ ਪੰਕਤੀ ਵਿੱਚ ਦੋਵੇਂ ਗੁਣ ਕਿਹਦੇ ਹਨ?')),
        ask('application','ਕਿਹੜੇ ਤਰੀਕੇ ਨਾਲ ਦੋਹਾਂ ਗੁਣਾਂ ਤੋਂ ਸੇਧ ਲੈਂਦਿਆਂ ਹਿਸਾਬ ਦੀ ਪੜਤਾਲ ਵੀ ਹੋ ਸਕਦੀ ਹੈ?','open',
          option('defend','ਪਹਿਲਾਂ ਸੇਵਾਦਾਰ ਦੀਆਂ ਪੁਰਾਣੀਆਂ ਭੁੱਲਾਂ ਗਿਣਾ ਦਈਏ ਤਾਂ ਜੋ ਸਭ ਨੂੰ ਸਾਡੀ ਦਲੇਰੀ ਦਿਸੇ।','ਖੁੱਲ੍ਹ ਕੇ ਸਫ਼ਾਈ ਦੇਣੀ ਦਲੇਰੀ ਲੱਗ ਸਕਦੀ ਹੈ। ਪੁਰਾਣੀਆਂ ਭੁੱਲਾਂ ਗਿਣਾਉਣ ਨਾਲ ਗੱਲ ਵੈਰ ਤੱਕ ਜਾ ਸਕਦੀ ਹੈ।'),
          option('delay','ਜਦੋਂ ਸਾਰੇ ਸਹਿਜ ਹੋ ਜਾਣ, ਉਦੋਂ ਹੀ ਹਿਸਾਬ ਖੋਲ੍ਹੀਏ।','ਸਹਿਜ ਨਾਲ ਗੱਲ ਕਰਨੀ ਸੌਖੀ ਹੈ। ਸਾਰੀ ਝਿਜਕ ਦੂਰ ਹੋਣ ਤੱਕ ਉਡੀਕਿਆਂ ਜਾਇਜ਼ ਸਵਾਲ ਦੱਬਿਆ ਜਾ ਸਕਦਾ ਹੈ।'),
          option('open','ਹਿਸਾਬ ਸਾਹਮਣੇ ਰੱਖੀਏ ਤੇ ਸੇਵਾਦਾਰ ਦੀ ਗੱਲ ਪੂਰੀ ਸੁਣੀਏ।','ਤੁਸੀਂ ਸਵਾਲ ਦਾ ਸਾਹਮਣਾ ਵੀ ਕੀਤਾ ਤੇ ਪੁੱਛਣ ਵਾਲੇ ਨੂੰ ਆਪਣੀ ਗੱਲ ਕਹਿਣ ਦੀ ਥਾਂ ਵੀ ਦਿੱਤੀ।'))
      ],
      recall:ask('recall','ਸੰਭਾਲ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਵੰਡਣ ਬਾਰੇ ਦੋ ਰਿਸ਼ਤੇਦਾਰਾਂ ਦੀ ਰਾਇ ਵੱਖਰੀ ਹੈ। ਨਿਰਵੈਰੁ ਕੀ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹੈ?','enmity',
        option('agreement','ਪਹਿਲੀ ਸਲਾਹ ਹੀ ਮੰਨ ਲੈਣੀ ਚਾਹੀਦੀ ਹੈ।','ਗੱਲ ਮੰਨ ਲੈਣ ਨਾਲ ਸ਼ਾਂਤੀ ਲੱਗ ਸਕਦੀ ਹੈ। ਵੈਰ ਛੱਡ ਕੇ ਵੀ ਵੱਖਰੀ ਸਲਾਹ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ।'),
        option('enmity','ਰਾਇ ਵੱਖਰੀ ਹੋਵੇ ਤਾਂ ਵੀ ਵੈਰ ਤੋਂ ਬਚ ਸਕਦੇ ਹਾਂ।','ਵੈਰ ਤੋਂ ਰਹਿਤ ਹੋਣਾ ਕਰਤਾਰ ਦਾ ਗੁਣ ਹੈ। ਫ਼ੈਸਲਾ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਵੀ ਬੋਲਣ ਲਈ ਇਸ ਤੋਂ ਸੇਧ ਮਿਲ ਸਕਦੀ ਹੈ।')),
      reflection:'ਕਿਹੜਾ ਸਵਾਲ ਤੁਸੀਂ ਦ੍ਰਿੜ੍ਹਤਾ ਨਾਲ ਪੁੱਛ ਸਕਦੇ ਹੋ ਤੇ ਫੇਰ ਜਵਾਬ ਵੀ ਮਨ ਲਾ ਕੇ ਸੁਣ ਸਕਦੇ ਹੋ?'
    }
  ]
};
