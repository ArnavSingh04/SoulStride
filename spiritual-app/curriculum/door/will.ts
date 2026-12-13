import type { Objective } from '../../shared/v1';
import { study } from '../creation/study';

export const will:Objective = {
  id:'sodar.1', order:40.5, passageId:'group.4CW',
  lineIds:['sg.9.S13U','sg.9.3407','sg.9.3MUK','sg.9.DG4Z','sg.9.52A7','sg.9.F8PK','sg.9.RMED','sg.9.K69L'],
  author:'Guru Nanak Dev Ji', ang:9, prerequisites:['sodar.1.song'],
  quote:`ਸੇਈ ਤੁਧਨੋ ਗਾਵਨਿ ਜੋ ਤੁਧੁ ਭਾਵਨਿ ਰਤੇ ਤੇਰੇ ਭਗਤ ਰਸਾਲੇ ॥
ਹੋਰਿ ਕੇਤੇ ਤੁਧਨੋ ਗਾਵਨਿ ਸੇ ਮੈ ਚਿਤਿ ਨ ਆਵਨਿ ਨਾਨਕੁ ਕਿਆ ਬੀਚਾਰੇ ॥
ਸੋਈ ਸੋਈ ਸਦਾ ਸਚੁ ਸਾਹਿਬੁ ਸਾਚਾ ਸਾਚੀ ਨਾਈ ॥
ਹੈ ਭੀ ਹੋਸੀ ਜਾਇ ਨ ਜਾਸੀ ਰਚਨਾ ਜਿਨਿ ਰਚਾਈ ॥
ਰੰਗੀ ਰੰਗੀ ਭਾਤੀ ਕਰਿ ਕਰਿ ਜਿਨਸੀ ਮਾਇਆ ਜਿਨਿ ਉਪਾਈ ॥
ਕਰਿ ਕਰਿ ਦੇਖੈ ਕੀਤਾ ਆਪਣਾ ਜਿਉ ਤਿਸ ਦੀ ਵਡਿਆਈ ॥
ਜੋ ਤਿਸੁ ਭਾਵੈ ਸੋਈ ਕਰਸੀ ਫਿਰਿ ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ ॥
ਸੋ ਪਾਤਿਸਾਹੁ ਸਾਹਾ ਪਤਿਸਾਹਿਬੁ ਨਾਨਕ ਰਹਣੁ ਰਜਾਈ ॥੧॥`,
  variants:[
    ...study({
      stage:'child',
      title:['All the colours in one tray','एक थाली में सारे रंग','ਇਕ ਥਾਲੀ ਵਿਚ ਸਾਰੇ ਰੰਗ'],
      goal:['Find the many colours and the One who made them.','तरह-तरह के रंग और उनके रचने वाले को पहचानो।','ਵੱਖੋ ਵੱਖ ਰੰਗ ਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਬਣਾਉਣ ਵਾਲੇ ਨੂੰ ਪਛਾਣੋ।'],
      misconception:['A new colour means a new maker.','नया रंग यानी नया बनाने वाला।','ਨਵਾਂ ਰੰਗ ਭਾਵ ਨਵਾਂ ਬਣਾਉਣ ਵਾਲਾ।'],
      scene:['You mix yellow and blue. Green appears! Your cousin asks, “Who made the yellow picture? And the green one?” Both were yours.','तुमने पीला और नीला मिलाया। हरा बन गया! भाई पूछता है, “पीली तस्वीर किसने बनाई? और हरी?” दोनों तुमने बनाईं।','ਤੂੰ ਪੀਲਾ ਤੇ ਨੀਲਾ ਰਲਾਇਆ। ਹਰਾ ਬਣ ਗਿਆ! ਵੀਰ ਪੁੱਛਦਾ ਹੈ, “ਪੀਲੀ ਤਸਵੀਰ ਕਿਹਨੇ ਬਣਾਈ? ਤੇ ਹਰੀ?” ਦੋਵੇਂ ਤੂੰ ਬਣਾਈਆਂ।'],
      explanation:['After so many voices, Guru Nanak Dev Ji speaks of the One who is always true. Think of the colours and kinds of things in creation. The One who makes them also looks at what has been made.','इतनी आवाज़ों के बाद गुरु नानक देव जी सदा सच्चे एक करतार की बात करते हैं। रचना के रंग और तरह-तरह के रूप सोचो। बनाने वाला अपनी रचना को देखता भी है।','ਏਨੀਆਂ ਆਵਾਜ਼ਾਂ ਮਗਰੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਦਾ ਸੱਚੇ ਇਕ ਕਰਤਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਰਚਨਾ ਦੇ ਰੰਗ ਤੇ ਭਾਂਤ ਭਾਂਤ ਦੇ ਰੂਪ ਸੋਚ। ਬਣਾਉਣ ਵਾਲਾ ਆਪਣੀ ਰਚਨਾ ਨੂੰ ਵੇਖਦਾ ਵੀ ਹੈ।'],
      words:[['The pictures have one painter. Which pair points to the same One behind all the colours?','दोनों तस्वीरें तुमने बनाईं। कौन सी जोड़ी सारे रंगों के पीछे उसी एक की ओर इशारा करती है?','ਦੋਵੇਂ ਤਸਵੀਰਾਂ ਤੂੰ ਬਣਾਈਆਂ। ਕਿਹੜੀ ਜੋੜੀ ਸਾਰੇ ਰੰਗਾਂ ਪਿੱਛੇ ਉਸੇ ਇਕ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੀ ਹੈ?'],'same',
        ['colours','ਰੰਗੀ ਰੰਗੀ',['These words point to the many colours. Who made them?','यहाँ तरह-तरह के रंग हैं। इन्हें किसने बनाया?','ਇਹ ਬੋਲ ਕਈ ਤਰ੍ਹਾਂ ਦੇ ਰੰਗਾਂ ਲਈ ਹਨ। ਇਹ ਰੰਗ ਕਿਹਨੇ ਬਣਾਏ?']],
        ['same','ਸੋਈ ਸੋਈ',['This pair points to the same One.','यह जोड़ी उसी एक की ओर इशारा करती है।','ਇਹ ਜੋੜੀ ਉਸੇ ਇਕ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੀ ਹੈ।']]],
      reading:[['What else does the Maker do here?','यहाँ रचने वाला और क्या करता है?','ਇੱਥੇ ਬਣਾਉਣ ਵਾਲਾ ਹੋਰ ਕੀ ਕਰਦਾ ਹੈ?'],'looks',
        ['change',['Becomes a different maker for every colour','हर रंग के लिए अलग रचयिता बनता है','ਹਰ ਰੰਗ ਲਈ ਵੱਖਰਾ ਬਣਾਉਣ ਵਾਲਾ ਬਣਦਾ ਹੈ'],['Remember who made both your pictures.','याद करो, दोनों तस्वीरें किसने बनाईं?','ਚੇਤੇ ਕਰ, ਦੋਵੇਂ ਤਸਵੀਰਾਂ ਕਿਹਨੇ ਬਣਾਈਆਂ?']],
        ['looks',['Looks at what has been made','अपनी रचना देखता है','ਆਪਣੀ ਰਚਨਾ ਵੇਖਦਾ ਹੈ'],['ਦੇਖੈ is your clue.','ਦੇਖੈ से पता चला।','ਦੇਖੈ ਤੋਂ ਪਤਾ ਲੱਗਾ।']]],
      recall:[['A flower changes colour. Which words still point to the One who stays true?','फूल का रंग बदल गया। कौन से शब्द सदा सच्चे करतार की बात करते हैं?','ਫੁੱਲ ਦਾ ਰੰਗ ਬਦਲ ਗਿਆ। ਕਿਹੜੇ ਸ਼ਬਦ ਸਦਾ ਸੱਚੇ ਕਰਤਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ?'],'true',
        ['true','ਸਦਾ ਸਚੁ',['ਸਦਾ carries the sense of always.','ਸਦਾ का भाव है हमेशा।','ਸਦਾ ਦਾ ਭਾਵ ਹੈ ਹਮੇਸ਼ਾ।']],
        ['more','ਹੋਰਿ ਕੇਤੇ',['These words are about many more singers.','यहाँ और भी गायकों की बात है।','ਇਹ ਹੋਰ ਗਾਉਣ ਵਾਲਿਆਂ ਦੀ ਗੱਲ ਹੈ।']]],
      reflection:['Which two colours did you notice together today?','आज कौन से दो रंग साथ देखे?','ਅੱਜ ਕਿਹੜੇ ਦੋ ਰੰਗ ਇਕੱਠੇ ਵੇਖੇ?']
    }),
    ...study({
      stage:'teen',
      title:['A voice outside the shot','तस्वीर के बाहर की आवाज़','ਤਸਵੀਰ ਤੋਂ ਬਾਹਰ ਦੀ ਆਵਾਜ਼'],
      goal:['Hear how the list of singers opens out instead of closing.','सुनो, गाने वालों की सूची आगे कैसे खुलती है।','ਸੁਣੋ, ਗਾਉਣ ਵਾਲਿਆਂ ਦੀ ਲੜੀ ਅੱਗੇ ਕਿਵੇਂ ਖੁੱਲ੍ਹਦੀ ਹੈ।'],
      misconception:['Everyone left out of the list must be left out of the praise.','सूची से छूटा हर कोई सिफ़त से भी बाहर है।','ਲੜੀ ਵਿਚੋਂ ਰਹਿ ਗਿਆ ਹਰ ਕੋਈ ਸਿਫ਼ਤ ਤੋਂ ਵੀ ਬਾਹਰ ਹੈ।'],
      scene:['Your class recorded a song. While writing credits from the video you hear a low harmony. The singer was behind the camera. You cannot remember who it was.','क्लास ने गीत रिकॉर्ड किया। वीडियो से नाम लिखते समय पीछे से एक सुर सुना। गाने वाला कैमरे के पीछे था। उसका नाम याद नहीं आ रहा।','ਜਮਾਤ ਨੇ ਗੀਤ ਰਿਕਾਰਡ ਕੀਤਾ। ਵੀਡੀਓ ਤੋਂ ਨਾਂ ਲਿਖਦਿਆਂ ਪਿੱਛੋਂ ਇਕ ਸੁਰ ਸੁਣਿਆ। ਗਾਉਣ ਵਾਲਾ ਕੈਮਰੇ ਪਿੱਛੇ ਸੀ। ਉਹਦਾ ਨਾਂ ਚੇਤੇ ਨਹੀਂ ਆ ਰਿਹਾ।'],
      explanation:['After the long list, Guru Nanak Dev Ji speaks of devotees steeped in love and pleasing to the One. Then come many others beyond what the speaker can call to mind. Notice the limit is on remembering.','लंबी सूची के बाद गुरु नानक देव जी प्रेम में रंगे उन भक्तों की बात करते हैं जो करतार को भाते हैं। फिर कितने और हैं जो याद में नहीं समाते। ध्यान दो, सीमा किसकी याद की है।','ਲੰਮੀ ਲੜੀ ਪਿੱਛੋਂ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪ੍ਰੇਮ ਵਿਚ ਰੰਗੇ ਉਨ੍ਹਾਂ ਭਗਤਾਂ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਕਰਤਾਰ ਨੂੰ ਭਾਉਂਦੇ ਹਨ। ਫਿਰ ਕਿੰਨੇ ਹੋਰ ਹਨ ਜੋ ਚੇਤੇ ਨਹੀਂ ਆਉਂਦੇ। ਵੇਖੋ, ਹੱਦ ਕਿਹਦੇ ਚੇਤੇ ਦੀ ਹੈ।'],
      words:[['Which words locate the limit in the speaker’s own memory?','किन शब्दों में ख़ुद बोलने वाले की याद की सीमा है?','ਕਿਹੜੇ ਸ਼ਬਦ ਬੋਲਣ ਵਾਲੇ ਦੇ ਆਪਣੇ ਚੇਤੇ ਦੀ ਹੱਦ ਦੱਸਦੇ ਹਨ?'],'mind',
        ['love','ਰਤੇ ਤੇਰੇ ਭਗਤ',['These words describe devotees immersed in love.','ये प्रेम में रंगे भक्तों की बात हैं।','ਇਹ ਪ੍ਰੇਮ ਵਿਚ ਰੰਗੇ ਭਗਤਾਂ ਦੀ ਗੱਲ ਹੈ।']],
        ['mind','ਮੈ ਚਿਤਿ ਨ ਆਵਨਿ',['The speaker cannot bring them all to mind.','सबको याद कर पाना मुश्किल है।','ਸਾਰੇ ਚੇਤੇ ਨਹੀਂ ਆ ਸਕਦੇ।']]],
      application:[['Which message leaves room for the singer you missed?','किस संदेश से छूटे गायक की जगह बनी रहेगी?','ਕਿਹੜੇ ਸੁਨੇਹੇ ਨਾਲ ਰਹਿ ਗਏ ਗਾਇਕ ਦੀ ਥਾਂ ਬਣੀ ਰਹੇਗੀ?'],'ask',
        ['ask',['“I hear another voice. Can anyone help me add the name?”','“एक और आवाज़ सुनाई देती है। नाम जोड़ने में कोई मदद करेगा?”','“ਇਕ ਹੋਰ ਆਵਾਜ਼ ਸੁਣਦੀ ਹੈ। ਨਾਂ ਜੋੜਨ ਵਿਚ ਕੋਈ ਮਦਦ ਕਰੇਗਾ?”'],['You distinguish what you heard from what you remember.','जो सुना और जो याद है, दोनों अलग रखे।','ਜੋ ਸੁਣਿਆ ਤੇ ਜੋ ਚੇਤੇ ਹੈ, ਦੋਵੇਂ ਵੱਖ ਰੱਖੇ।']],
        ['complete',['“Here is everyone who sang. I checked every face.”','“ये सभी गायक हैं। मैंने हर चेहरा देखा है।”','“ਇਹ ਸਾਰੇ ਗਾਇਕ ਹਨ। ਮੈਂ ਹਰ ਚਿਹਰਾ ਵੇਖਿਆ ਹੈ।”'],['Checking every visible face can still miss that voice.','हर चेहरा देखकर भी वह आवाज़ छूट सकती है।','ਹਰ ਚਿਹਰਾ ਵੇਖ ਕੇ ਵੀ ਉਹ ਆਵਾਜ਼ ਰਹਿ ਸਕਦੀ ਹੈ।']]],
      recall:[['A friend says the list ends with the devotees. Which phrase reopens it?','दोस्त ने कहा कि भक्तों पर सूची पूरी हो गई। कौन से शब्द इसे फिर खोलते हैं?','ਦੋਸਤ ਨੇ ਆਖਿਆ ਕਿ ਭਗਤਾਂ ਤੱਕ ਲੜੀ ਪੂਰੀ ਹੋ ਗਈ। ਕਿਹੜੇ ਸ਼ਬਦ ਇਹਨੂੰ ਮੁੜ ਖੋਲ੍ਹਦੇ ਹਨ?'],'more',
        ['true','ਸੋਈ ਸੋਈ',['This shifts attention to the One.','यहाँ ध्यान उस एक की ओर मुड़ता है।','ਇੱਥੇ ਧਿਆਨ ਉਸ ਇਕ ਵੱਲ ਮੁੜਦਾ ਹੈ।']],
        ['more','ਹੋਰਿ ਕੇਤੇ',['So many others are still singing.','और कितने ही गा रहे हैं।','ਹੋਰ ਕਿੰਨੇ ਹੀ ਗਾ ਰਹੇ ਹਨ।']]],
      reflection:['Whose part in a shared project is easiest to miss?','मिलकर किए काम में किसका हिस्सा आसानी से छूट जाता है?','ਰਲ ਕੇ ਕੀਤੇ ਕੰਮ ਵਿਚ ਕਿਹਦਾ ਹਿੱਸਾ ਸੌਖਿਆਂ ਰਹਿ ਜਾਂਦਾ ਹੈ?']
    }),
    ...study({
      stage:'young',
      title:['The same words change places','शब्दों ने जगह बदली','ਸ਼ਬਦਾਂ ਨੇ ਥਾਂ ਬਦਲੀ'],
      goal:['Follow the reordered address and distinguish the ending from Japji 27.','बदला शब्दक्रम देखें और अंत को जपुजी की पौड़ी २७ से अलग पहचानें।','ਬਦਲੀ ਸ਼ਬਦ ਤਰਤੀਬ ਵੇਖੋ ਤੇ ਅੰਤ ਨੂੰ ਜਪੁਜੀ ਦੀ ਪਉੜੀ ੨੭ ਨਾਲੋਂ ਵੱਖ ਪਛਾਣੋ।'],
      misconception:['A line that matches Japji proves the whole ending is identical.','एक पंक्ति जपुजी से मिली तो पूरा अंत एक ही होगा।','ਇਕ ਤੁਕ ਜਪੁਜੀ ਨਾਲ ਮਿਲੀ ਤਾਂ ਪੂਰਾ ਅੰਤ ਇਕੋ ਹੋਵੇਗਾ।'],
      scene:['Your reading partner has learned to expect ਗਾਵਨਿ ਤੁਧਨੋ at the start of each line. Now the same two words change places. A few lines later the reading sounds exactly like Japji.','साथी को हर पंक्ति के आरंभ में ਗਾਵਨਿ ਤੁਧਨੋ सुनने की आदत हो गई है। अब दोनों शब्दों का क्रम बदला। थोड़ी देर बाद पाठ बिल्कुल जपुजी जैसा लगता है।','ਸਾਥੀ ਨੂੰ ਹਰ ਤੁਕ ਦੇ ਮੁੱਢ ਵਿਚ ਗਾਵਨਿ ਤੁਧਨੋ ਸੁਣਨ ਦੀ ਆਦਤ ਪੈ ਗਈ ਹੈ। ਹੁਣ ਦੋਵੇਂ ਸ਼ਬਦਾਂ ਦੀ ਤਰਤੀਬ ਬਦਲੀ। ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਪਾਠ ਐਨ ਜਪੁਜੀ ਵਰਗਾ ਲੱਗਦਾ ਹੈ।'],
      explanation:['The address to You continues in a new order. Then attention turns to the enduring Creator. The lines beginning ਸੋਈ ਸੋਈ, ਹੈ ਭੀ ਹੋਸੀ and ਰੰਗੀ ਰੰਗੀ match pauri 27 here. Later, the word for seeing differs, and this shabad closes with ੧.','“तुझे” का संबोधन नए क्रम में जारी है। फिर ध्यान सदा रहने वाले करतार पर आता है। ਸੋਈ ਸੋਈ, ਹੈ ਭੀ ਹੋਸੀ और ਰੰਗੀ ਰੰਗੀ वाली पंक्तियाँ पौड़ी २७ से मिलती हैं। आगे देखने का शब्द अलग है। यह शबद ੧ पर समाप्त होता है।','“ਤੈਨੂੰ” ਦਾ ਸੰਬੋਧਨ ਨਵੀਂ ਤਰਤੀਬ ਵਿਚ ਚੱਲਦਾ ਹੈ। ਫਿਰ ਧਿਆਨ ਸਦਾ ਰਹਿਣ ਵਾਲੇ ਕਰਤਾਰ ਵੱਲ ਆਉਂਦਾ ਹੈ। ਸੋਈ ਸੋਈ, ਹੈ ਭੀ ਹੋਸੀ ਤੇ ਰੰਗੀ ਰੰਗੀ ਵਾਲੀਆਂ ਤੁਕਾਂ ਪਉੜੀ ੨੭ ਨਾਲ ਮਿਲਦੀਆਂ ਹਨ। ਅੱਗੇ ਵੇਖਣ ਲਈ ਵੱਖਰਾ ਸ਼ਬਦ ਹੈ। ਇਹ ਸ਼ਬਦ ੧ ਉੱਤੇ ਮੁੱਕਦਾ ਹੈ।'],
      words:[['Which pair reverses the order of the earlier opening?','किस जोड़ी में पहले की शुरुआत का क्रम उलटा है?','ਕਿਹੜੀ ਜੋੜੀ ਵਿਚ ਪਹਿਲੇ ਮੁੱਢ ਦੀ ਤਰਤੀਬ ਉਲਟੀ ਹੈ?'],'turn',
        ['turn','ਤੁਧਨੋ ਗਾਵਨਿ',['You can find it twice in these first two lines.','पहली दोनों पंक्तियों में एक-एक बार मिलेगा।','ਪਹਿਲੀਆਂ ਦੋਵੇਂ ਤੁਕਾਂ ਵਿਚ ਇਕ ਇਕ ਵਾਰ ਮਿਲੇਗਾ।']],
        ['pleasing','ਤੁਧੁ ਭਾਵਨਿ',['The sound is close. Check the first letter of the second word.','ध्वनि मिलती है। दूसरे शब्द का पहला अक्षर देखें।','ਧੁਨੀ ਮਿਲਦੀ ਹੈ। ਦੂਜੇ ਸ਼ਬਦ ਦਾ ਪਹਿਲਾ ਅੱਖਰ ਵੇਖੋ।']]],
      reading:[['You hear only the line beginning ਹੈ ਭੀ ਹੋਸੀ. How precisely can you place it?','सिर्फ़ ਹੈ ਭੀ ਹੋਸੀ वाली पूरी पंक्ति सुनी। कहाँ की है, कितना तय कर सकते हैं?','ਸਿਰਫ਼ ਹੈ ਭੀ ਹੋਸੀ ਵਾਲੀ ਪੂਰੀ ਤੁਕ ਸੁਣੀ। ਕਿੱਥੋਂ ਦੀ ਹੈ, ਕਿੰਨਾ ਕੁ ਪੱਕਾ ਕਰ ਸਕਦੇ ਹੋ?'],'either',
        ['japji',['It must be Japji because the whole line matches.','पूरी पंक्ति मिली तो जपुजी ही है।','ਪੂਰੀ ਤੁਕ ਮਿਲੀ ਤਾਂ ਜਪੁਜੀ ਹੀ ਹੈ।'],['It also matches this shabad word for word.','इस शबद से भी हर शब्द मिलता है।','ਇਸ ਸ਼ਬਦ ਨਾਲ ਵੀ ਹਰ ਬੋਲ ਮਿਲਦਾ ਹੈ।']],
        ['either',['Either passage fits. Keep listening.','दोनों जगह मिलती है। आगे सुनें।','ਦੋਵੇਂ ਥਾਂ ਮਿਲਦੀ ਹੈ। ਅੱਗੇ ਸੁਣੋ।'],['Matching words do not identify a unique occurrence.','एक जैसे बोलों से एक जगह तय नहीं होती।','ਇਕੋ ਜਿਹੇ ਬੋਲਾਂ ਤੋਂ ਇਕ ਥਾਂ ਪੱਕੀ ਨਹੀਂ ਹੁੰਦੀ।']]],
      recall:[['Which phrase for the Creator watching belongs to this So Dar on Ang 9?','करतार के देखने की कौन सी अभिव्यक्ति अंग ९ के इस सो दर में है?','ਕਰਤਾਰ ਦੇ ਵੇਖਣ ਲਈ ਕਿਹੜੇ ਬੋਲ ਅੰਗ ੯ ਦੇ ਇਸ ਸੋ ਦਰ ਵਿਚ ਹਨ?'],'here',
        ['here','ਕਰਿ ਕਰਿ ਦੇਖੈ',['Here the reading is ਦੇਖੈ. The shabad closes with ੧.','यहाँ ਦੇਖੈ है। अंत में ੧ है।','ਇੱਥੇ ਦੇਖੈ ਹੈ। ਅੰਤ ਵਿਚ ੧ ਹੈ।']],
        ['japji','ਕਰਿ ਕਰਿ ਵੇਖੈ',['ਵੇਖੈ occurs in Japji pauri 27.','ਵੇਖੈ जपुजी की पौड़ी २७ में है।','ਵੇਖੈ ਜਪੁਜੀ ਦੀ ਪਉੜੀ ੨੭ ਵਿਚ ਹੈ।']]],
      reflection:['Which sound would you wait for before choosing your bookmark?','निशान चुनने से पहले किस ध्वनि की प्रतीक्षा करेंगे?','ਨਿਸ਼ਾਨ ਚੁਣਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੀ ਧੁਨੀ ਉਡੀਕੋਗੇ?']
    }),
    ...study({
      stage:'adult',
      title:['While we wait for the transfer','तबादले का इंतज़ार','ਬਦਲੀ ਦੀ ਉਡੀਕ'],
      goal:['Connect the uncommanded Sovereign with living in divine will.','जिसे हुक्म नहीं दे सकते उसकी रज़ा में रहना समझें।','ਜਿਸ ਨੂੰ ਹੁਕਮ ਨਹੀਂ ਦੇ ਸਕਦੇ ਉਹਦੀ ਰਜ਼ਾ ਵਿਚ ਰਹਿਣਾ ਸਮਝੋ।'],
      misconception:['Living in divine will forbids making a request.','रज़ा में रहने का मतलब है कुछ माँग ही नहीं सकते।','ਰਜ਼ਾ ਵਿਚ ਰਹਿਣ ਦਾ ਮਤਲਬ ਹੈ ਕੁਝ ਮੰਗ ਹੀ ਨਹੀਂ ਸਕਦੇ।'],
      scene:['You have applied to move closer to your parents. Over dinner your father asks whether you still pray for the transfer. You do. You are also considering how to help if it falls through.','माता-पिता के पास तबादले की अर्ज़ी दी है। खाने पर पिताजी पूछते हैं, “अभी भी तबादले की अरदास करते हो?” हाँ। साथ ही सोच रहे हैं कि न हुआ तो मदद कैसे करेंगे।','ਮਾਪਿਆਂ ਨੇੜੇ ਬਦਲੀ ਲਈ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੈ। ਰੋਟੀ ਵੇਲੇ ਪਿਤਾ ਜੀ ਪੁੱਛਦੇ ਹਨ, “ਅਜੇ ਵੀ ਬਦਲੀ ਦੀ ਅਰਦਾਸ ਕਰਦੇ ਹੋ?” ਹਾਂ। ਨਾਲੇ ਸੋਚ ਰਹੇ ਹੋ ਕਿ ਨਾ ਹੋਈ ਤਾਂ ਮਦਦ ਕਿਵੇਂ ਕਰੋਗੇ।'],
      explanation:['The shabad describes the enduring Creator who acts freely. Guru Nanak Dev Ji speaks of the Sovereign above rulers, beyond our command. The closing words turn towards living in that will.','शबद में सदा रहने वाले करतार की बात से उसकी रज़ा की ओर बढ़ते हैं। गुरु नानक देव जी बादशाहों के बादशाह की बात करते हैं जिन्हें हम हुक्म नहीं दे सकते। अंतिम शब्द उसी रज़ा में रहने की ओर ले जाते हैं।','ਸ਼ਬਦ ਵਿਚ ਸਦਾ ਰਹਿਣ ਵਾਲੇ ਕਰਤਾਰ ਦੀ ਗੱਲ ਤੋਂ ਉਹਦੀ ਰਜ਼ਾ ਵੱਲ ਵਧਦੇ ਹਾਂ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸ਼ਾਹਾਂ ਦੇ ਪਾਤਿਸ਼ਾਹ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਅਸੀਂ ਹੁਕਮ ਨਹੀਂ ਦੇ ਸਕਦੇ। ਅੰਤਲੇ ਬੋਲ ਉਸੇ ਰਜ਼ਾ ਵਿਚ ਰਹਿਣ ਵੱਲ ਲੈ ਜਾਂਦੇ ਹਨ।'],
      words:[['Which words speak directly of living in that will?','उस रज़ा में रहने की बात सीधे किन शब्दों में है?','ਉਸ ਰਜ਼ਾ ਵਿਚ ਰਹਿਣ ਦੀ ਗੱਲ ਸਿੱਧੀ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿਚ ਹੈ?'],'live',
        ['limit','ਹੁਕਮੁ ਨ ਕਰਣਾ ਜਾਈ',['This says we cannot issue a command. Read on for how to live.','इसमें हुक्म नहीं दे सकते। रहने की बात आगे है।','ਇਸ ਵਿਚ ਹੁਕਮ ਨਹੀਂ ਦੇ ਸਕਦੇ। ਰਹਿਣ ਦੀ ਗੱਲ ਅੱਗੇ ਹੈ।']],
        ['live','ਰਹਣੁ ਰਜਾਈ',['The final words turn towards our way of living.','अंत में बात हमारे जीने के ढंग पर आई।','ਅੰਤ ਵਿਚ ਗੱਲ ਸਾਡੇ ਜੀਉਣ ਦੇ ਢੰਗ ਵੱਲ ਆਈ।']]],
      application:[['Which reply keeps both the hope and the limit on command?','किस जवाब में उम्मीद भी है और हुक्म देने की सीमा भी?','ਕਿਹੜੇ ਜਵਾਬ ਵਿਚ ਆਸ ਵੀ ਹੈ ਤੇ ਹੁਕਮ ਦੇਣ ਦੀ ਹੱਦ ਵੀ?'],'hope',
        ['hope',['“I still ask for it. Shall we plan the next few visits while we wait?”','“अभी भी अरदास करता हूँ। इंतज़ार में अगली कुछ मुलाक़ातें तय कर लें?”','“ਅਜੇ ਵੀ ਅਰਦਾਸ ਕਰਦਾ ਹਾਂ। ਉਡੀਕਦਿਆਂ ਅਗਲੀਆਂ ਕੁਝ ਫੇਰੀਆਂ ਮਿੱਥ ਲਈਏ?”'],['You can voice a wish and still prepare to care for them.','इच्छा कहकर भी देखभाल की तैयारी कर सकते हैं।','ਇੱਛਾ ਦੱਸ ਕੇ ਵੀ ਸੇਵਾ ਦੀ ਤਿਆਰੀ ਕਰ ਸਕਦੇ ਹੋ।']],
        ['guarantee',['“My prayer is sincere, so this transfer has to come through.”','“अरदास सच्ची है, इसलिए तबादला होना ही है।”','“ਅਰਦਾਸ ਸੱਚੀ ਹੈ, ਇਸ ਲਈ ਬਦਲੀ ਹੋਣੀ ਹੀ ਹੈ।”'],['Sincerity matters. The words “has to” turn a request into a condition.','सच्चे मन की क़द्र है। “होना ही है” से शर्त लग गई।','ਸੱਚੇ ਮਨ ਦੀ ਕਦਰ ਹੈ। “ਹੋਣੀ ਹੀ ਹੈ” ਨਾਲ ਸ਼ਰਤ ਲੱਗ ਗਈ।']],
        ['silence',['“I should give up even wanting to live nearby.”','“पास रहने की इच्छा ही छोड़ देनी चाहिए।”','“ਨੇੜੇ ਰਹਿਣ ਦੀ ਤਾਂਘ ਹੀ ਛੱਡ ਦੇਣੀ ਚਾਹੀਦੀ ਹੈ।”'],['The line limits commanding. It does not forbid a caring wish.','हुक्म देने की सीमा है। अपनों के पास रहने की चाह पर रोक नहीं।','ਹੁਕਮ ਦੇਣ ਦੀ ਹੱਦ ਹੈ। ਆਪਣਿਆਂ ਨੇੜੇ ਰਹਿਣ ਦੀ ਤਾਂਘ ਉੱਤੇ ਰੋਕ ਨਹੀਂ।']]],
      recall:[['The office declines an application. Does the closing title make that office’s decision unquestionable?','दफ़्तर ने अर्ज़ी नामंज़ूर की। क्या अंत के संबोधन से उस फ़ैसले पर सवाल उठाना मना है?','ਦਫ਼ਤਰ ਨੇ ਅਰਜ਼ੀ ਰੱਦ ਕੀਤੀ। ਕੀ ਅੰਤਲੇ ਸੰਬੋਧਨ ਕਰਕੇ ਉਸ ਫ਼ੈਸਲੇ ਉੱਤੇ ਸਵਾਲ ਚੁੱਕਣਾ ਮਨ੍ਹਾ ਹੈ?'],'one',
        ['office',['Yes, any person in charge has that standing.','हाँ, हर अधिकारी का वही दर्जा है।','ਹਾਂ, ਹਰ ਅਫ਼ਸਰ ਦਾ ਉਹੀ ਦਰਜਾ ਹੈ।'],['Look at the words about a Sovereign above rulers.','बादशाहों के बादशाह वाले शब्द देखें।','ਸ਼ਾਹਾਂ ਦੇ ਪਾਤਿਸ਼ਾਹ ਵਾਲੇ ਬੋਲ ਵੇਖੋ।']],
        ['one',['The title belongs to the One. You can still ask for reasons.','संबोधन करतार के लिए है। दफ़्तर से वजह पूछ सकते हैं।','ਸੰਬੋਧਨ ਕਰਤਾਰ ਲਈ ਹੈ। ਦਫ਼ਤਰ ਤੋਂ ਕਾਰਨ ਪੁੱਛ ਸਕਦੇ ਹੋ।'],['A human decision can be questioned.','इंसान के फ़ैसले पर सवाल हो सकता है।','ਮਨੁੱਖ ਦੇ ਫ਼ੈਸਲੇ ਉੱਤੇ ਸਵਾਲ ਹੋ ਸਕਦਾ ਹੈ।']]],
      reflection:['What would you like to ask for while keeping another plan open?','दूसरे रास्ते की गुंजाइश रखते हुए आप क्या माँगना चाहेंगे?','ਦੂਜੇ ਰਾਹ ਦੀ ਗੁੰਜਾਇਸ਼ ਰੱਖ ਕੇ ਤੁਸੀਂ ਕੀ ਮੰਗਣਾ ਚਾਹੋਗੇ?']
    })
  ]
};
