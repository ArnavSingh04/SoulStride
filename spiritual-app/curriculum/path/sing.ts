import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const sing:Objective = {
  id:'japji.5.sing', order:5, passageId:'japji.5',
  lineIds:['jp.038','jp.039','jp.040','jp.041','jp.042','jp.043'],
  author:'Guru Nanak Dev Ji', ang:2, prerequisites:['japji.4'],
  quote:`ਥਾਪਿਆ ਨ ਜਾਇ ਕੀਤਾ ਨ ਹੋਇ ॥
ਆਪੇ ਆਪਿ ਨਿਰੰਜਨੁ ਸੋਇ ॥
ਜਿਨਿ ਸੇਵਿਆ ਤਿਨਿ ਪਾਇਆ ਮਾਨੁ ॥
ਨਾਨਕ ਗਾਵੀਐ ਗੁਣੀ ਨਿਧਾਨੁ ॥
ਗਾਵੀਐ ਸੁਣੀਐ ਮਨਿ ਰਖੀਐ ਭਾਉ ॥
ਦੁਖੁ ਪਰਹਰਿ ਸੁਖੁ ਘਰਿ ਲੈ ਜਾਇ ॥`,
  variants:[
    {
      locale:'en',stage:'child',
      title:'Can you hear the next voice?',
      goal:'Put singing, listening and love together.',
      misconception:'The loudest voice does the whole job.',
      scene:'You know the tune! You sing so loudly that you miss the little voice beside you singing the next part.',
      explanation:'In pauri five Guru Nanak Dev Ji invites us to sing of the One, to listen and to keep love in mind. Try tracing three little steps in one line.',
      exercises:[
        ask('words','Find the line that starts with ਗਾਵੀਐ. Which word comes next?','hear',
          option('love','ਭਾਉ','Love belongs in this line too. Look right after the singing.'),
          option('hear','ਸੁਣੀਐ','Listen! What can you hear beside you?')),
        ask('application','How could you practise all three together?','together',
          option('together','Sing gently and listen for the other voice with care.','You can sing, listen and make room for someone with love.'),
          option('later','Sing my part louder so I can listen later.','Knowing your part is fun. Can you hear your friend too?'))
      ],
      recall:ask('recall','On the way home you hum the tune. Which word reminds you of love?','love',
        option('love','ਭਾਉ','You found the last word of the line about singing and listening.'),
        option('home','ਘਰਿ','This brings home to mind. Look one line higher for love.')),
      reflection:'Whose voice would you like to listen for next time?'
    },
    {
      locale:'hi',stage:'child',
      title:'पास की आवाज़ सुनी?',
      goal:'गाना, सुनना और प्यार साथ रखो।',
      misconception:'सबसे ऊँची आवाज़ में गा दिया तो सारा काम हो गया।',
      scene:'तुम्हें धुन आती है! तुम इतने ज़ोर से गाते हो कि पास बैठी छोटी बहन ने आगे क्या गाया, सुनाई ही नहीं दिया।',
      explanation:'पाँचवीं पौड़ी में गुरु नानक देव जी करतार के गुण गाने, सुनने और मन में प्यार रखने को कहते हैं। एक पंक्ति में तीन छोटे कदम उँगली से ढूँढ़ो।',
      exercises:[
        ask('words','जो पंक्ति ਗਾਵੀਐ से शुरू होती है, उसमें अगला शब्द क्या है?','hear',
          option('hear','ਸੁਣੀਐ','सुनो! पास से कौन सी आवाज़ आई?'),
          option('love','ਭਾਉ','प्यार भी इसी पंक्ति में है। गाने के ठीक बाद देखो।')),
        ask('application','तीनों काम साथ कैसे करोगे?','together',
          option('later','अपना हिस्सा ज़ोर से गाऊँ ताकि बाद में सुन सकूँ।','अपना हिस्सा याद होने में मज़ा है। क्या बहन की आवाज़ भी आ रही है?'),
          option('together','धीरे गाऊँ और प्यार से दूसरी आवाज़ भी सुनूँ।','तुम गा सकते हो, सुन सकते हो और प्यार से दूसरे को जगह दे सकते हो।'))
      ],
      recall:ask('recall','घर जाते वक़्त धुन गुनगुनाते हो। प्यार किस शब्द से याद आएगा?','love',
        option('home','ਘਰਿ','इससे घर याद आता है। प्यार के लिए एक पंक्ति ऊपर देखो।'),
        option('love','ਭਾਉ','गाने और सुनने वाली पंक्ति का आख़िरी शब्द मिल गया।')),
      reflection:'अगली बार किसकी आवाज़ ध्यान से सुनना चाहोगे?'
    },
    {
      locale:'pa',stage:'child',
      title:'ਕੋਲੋਂ ਆਉਂਦੀ ਆਵਾਜ਼ ਸੁਣੀ?',
      goal:'ਗਾਉਣਾ, ਸੁਣਨਾ ਤੇ ਪਿਆਰ ਇਕੱਠੇ ਰੱਖੋ।',
      misconception:'ਸਭ ਤੋਂ ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਗਾ ਦਿੱਤਾ ਤਾਂ ਸਾਰਾ ਕੰਮ ਹੋ ਗਿਆ।',
      scene:'ਤੈਨੂੰ ਧੁਨ ਆਉਂਦੀ ਹੈ! ਤੂੰ ਏਨੇ ਜ਼ੋਰ ਨਾਲ ਗਾਇਆ ਕਿ ਕੋਲ ਬੈਠੀ ਨਿੱਕੀ ਭੈਣ ਨੇ ਅੱਗੇ ਕੀ ਗਾਇਆ, ਸੁਣਿਆ ਹੀ ਨਹੀਂ।',
      explanation:'ਪੰਜਵੀਂ ਪਉੜੀ ਵਿੱਚ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਕਰਤਾਰ ਦੇ ਗੁਣ ਗਾਉਣ, ਸੁਣਨ ਤੇ ਮਨ ਵਿੱਚ ਪਿਆਰ ਰੱਖਣ ਲਈ ਆਖਦੇ ਹਨ। ਇੱਕ ਪੰਕਤੀ ਵਿੱਚ ਤਿੰਨ ਨਿੱਕੇ ਕਦਮ ਉਂਗਲ ਨਾਲ ਲੱਭ।',
      exercises:[
        ask('words','ਜਿਹੜੀ ਪੰਕਤੀ ਗਾਵੀਐ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ, ਉਸ ਵਿੱਚ ਅਗਲਾ ਸ਼ਬਦ ਕਿਹੜਾ ਹੈ?','hear',
          option('love','ਭਾਉ','ਪਿਆਰ ਵੀ ਇਸੇ ਪੰਕਤੀ ਵਿੱਚ ਹੈ। ਗਾਉਣ ਤੋਂ ਐਨ ਪਿੱਛੇ ਵੇਖ।'),
          option('hear','ਸੁਣੀਐ','ਸੁਣ! ਕੋਲੋਂ ਕਿਹੜੀ ਆਵਾਜ਼ ਆਈ?')),
        ask('application','ਤਿੰਨੇ ਕੰਮ ਇਕੱਠੇ ਕਿਵੇਂ ਕਰੇਂਗਾ?','together',
          option('together','ਹੌਲੀ ਗਾਵਾਂ ਤੇ ਪਿਆਰ ਨਾਲ ਦੂਜੀ ਆਵਾਜ਼ ਵੀ ਸੁਣਾਂ।','ਤੂੰ ਗਾ ਸਕਦਾ ਹੈਂ, ਸੁਣ ਸਕਦਾ ਹੈਂ ਤੇ ਪਿਆਰ ਨਾਲ ਦੂਜੇ ਨੂੰ ਥਾਂ ਦੇ ਸਕਦਾ ਹੈਂ।'),
          option('later','ਆਪਣਾ ਹਿੱਸਾ ਉੱਚੀ ਗਾਵਾਂ ਤਾਂ ਜੋ ਪਿੱਛੋਂ ਸੁਣ ਸਕਾਂ।','ਆਪਣਾ ਹਿੱਸਾ ਚੇਤੇ ਹੋਣ ਦਾ ਸੁਆਦ ਹੈ। ਕੀ ਭੈਣ ਦੀ ਆਵਾਜ਼ ਵੀ ਆ ਰਹੀ ਹੈ?'))
      ],
      recall:ask('recall','ਘਰ ਜਾਂਦਿਆਂ ਤੂੰ ਧੁਨ ਗੁਣਗੁਣਾਉਂਦਾ ਹੈਂ। ਪਿਆਰ ਕਿਹੜੇ ਸ਼ਬਦ ਤੋਂ ਚੇਤੇ ਆਵੇਗਾ?','love',
        option('love','ਭਾਉ','ਗਾਉਣ ਤੇ ਸੁਣਨ ਵਾਲੀ ਪੰਕਤੀ ਦਾ ਅਖ਼ੀਰਲਾ ਸ਼ਬਦ ਲੱਭ ਗਿਆ।'),
        option('home','ਘਰਿ','ਇਸ ਤੋਂ ਘਰ ਚੇਤੇ ਆਉਂਦਾ ਹੈ। ਪਿਆਰ ਲਈ ਇੱਕ ਪੰਕਤੀ ਉੱਪਰ ਵੇਖ।')),
      reflection:'ਅਗਲੀ ਵਾਰ ਤੂੰ ਕਿਹਦੀ ਆਵਾਜ਼ ਧਿਆਨ ਨਾਲ ਸੁਣਨੀ ਚਾਹੇਂਗਾ?'
    },
    {
      locale:'en',stage:'teen',
      title:'The take you nearly deleted',
      goal:'Notice what a recording can and cannot measure about praise.',
      misconception:'Pitch accuracy tells me whether I listened with love.',
      scene:'You record yourself practising a shabad. One note slips. You’re about to delete the take when you remember how carefully you listened to the words this time.',
      explanation:'Guru Nanak Dev Ji calls the One a treasure of virtues. In pauri five, singing leads straight into listening and keeping love in mind. A recording can help you practise a note. How much of that whole line can it measure?',
      exercises:[
        ask('reading','Which three things belong in a note beside ਗਾਵੀਐ ਸੁਣੀਐ ਮਨਿ ਰਖੀਐ ਭਾਉ?','love',
          option('love','Sing, listen, hold love in mind.','ਭਾਉ gives the line its last word. Keep it with the first two actions.'),
          option('skill','Sing, listen, memorise every note.','Memory helps with music. Look for what the line asks the mind to hold.')),
        ask('application','What could you learn from the recording?','both',
          option('ignore','The note slipped, so I must have missed the meaning too.','A musical mistake cannot tell you that. What did you notice about the words?'),
          option('both','I can work on the note and remember what I heard in the line.','You can value careful practice while leaving room for attention and love.'))
      ],
      recall:ask('recall','A friend asks who the song is about. What phrase points to the treasure of virtues?','virtues',
        option('virtues','ਗੁਣੀ ਨਿਧਾਨੁ','The treasure of qualities is the One being praised.'),
        option('honour','ਪਾਇਆ ਮਾਨੁ','That speaks of honour received in service. Read one line further.')),
      reflection:'Which word would you want to hear again, even in a rough recording?'
    },
    {
      locale:'hi',stage:'teen',
      title:'वह रिकॉर्डिंग जो मिटने वाली थी',
      goal:'देखो कि रिकॉर्डिंग से स्तुति का कितना हिस्सा मापा जा सकता है।',
      misconception:'सुर ठीक लगा तो पता चल गया कि मैंने प्यार से सुना।',
      scene:'शबद का अभ्यास रिकॉर्ड किया। एक सुर चूक गया। रिकॉर्डिंग मिटाने ही वाले थे कि याद आया, इस बार तुमने शब्द कितने ध्यान से सुने थे।',
      explanation:'गुरु नानक देव जी एक करतार को गुणों का ख़ज़ाना कहते हैं। पाँचवीं पौड़ी में गाने के साथ ही सुनना और मन में प्यार रखना आता है। रिकॉर्डिंग से सुर साध सकते हो। पूरी पंक्ति का कितना हिस्सा इससे मापोगे?',
      exercises:[
        ask('reading','ਗਾਵੀਐ ਸੁਣੀਐ ਮਨਿ ਰਖੀਐ ਭਾਉ के पास कौन सी तीन बातें लिखोगे?','love',
          option('skill','गाओ, सुनो, हर सुर याद रखो।','धुन याद होना काम आता है। पंक्ति में मन में क्या रखने की बात है?'),
          option('love','गाओ, सुनो, मन में प्यार रखो।','प्रेम का शब्द ਭਾਉ अंत में है। इसे पहले दो कामों के साथ रखो।')),
        ask('application','रिकॉर्डिंग से क्या सीख सकते हो?','both',
          option('both','सुर पर काम कर सकता हूँ और पंक्ति में जो सुना वह भी याद रख सकता हूँ।','मेहनत की क़दर के साथ ध्यान और प्यार की भी जगह बची।'),
          option('ignore','सुर चूका तो भाव भी मेरी समझ से छूट गया होगा।','सुर की भूल से इतना पता नहीं चलता। शब्दों में तुमने क्या सुना?'))
      ],
      recall:ask('recall','दोस्त पूछता है कि गुण किसके गा रहे हैं। गुणों के ख़ज़ाने की ओर कौन से शब्द ले जाते हैं?','virtues',
        option('honour','ਪਾਇਆ ਮਾਨੁ','यहाँ सेवा में मिले मान की बात है। एक पंक्ति आगे पढ़ो।'),
        option('virtues','ਗੁਣੀ ਨਿਧਾਨੁ','जिस एक करतार की स्तुति है, वही गुणों का ख़ज़ाना है।')),
      reflection:'किस शब्द को तुम अधूरी रिकॉर्डिंग में भी फिर सुनना चाहोगे?'
    },
    {
      locale:'pa',stage:'teen',
      title:'ਉਹ ਰਿਕਾਰਡਿੰਗ ਜੋ ਮਿਟਣ ਲੱਗੀ ਸੀ',
      goal:'ਵੇਖੋ ਕਿ ਰਿਕਾਰਡਿੰਗ ਤੋਂ ਸਿਫ਼ਤ ਦਾ ਕਿੰਨਾ ਕੁ ਹਿੱਸਾ ਮਾਪਿਆ ਜਾ ਸਕਦਾ ਹੈ।',
      misconception:'ਸੁਰ ਠੀਕ ਲੱਗਾ ਤਾਂ ਪਤਾ ਲੱਗ ਗਿਆ ਕਿ ਮੈਂ ਪਿਆਰ ਨਾਲ ਸੁਣਿਆ।',
      scene:'ਸ਼ਬਦ ਦਾ ਅਭਿਆਸ ਰਿਕਾਰਡ ਕੀਤਾ। ਇੱਕ ਸੁਰ ਖੁੰਝ ਗਿਆ। ਰਿਕਾਰਡਿੰਗ ਮਿਟਾਉਣ ਹੀ ਲੱਗਾ ਸੀ ਕਿ ਚੇਤੇ ਆਇਆ, ਇਸ ਵਾਰ ਤੂੰ ਬੋਲ ਕਿੰਨੇ ਧਿਆਨ ਨਾਲ ਸੁਣੇ ਸਨ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਇੱਕ ਕਰਤਾਰ ਨੂੰ ਗੁਣਾਂ ਦਾ ਖ਼ਜ਼ਾਨਾ ਆਖਦੇ ਹਨ। ਪੰਜਵੀਂ ਪਉੜੀ ਵਿੱਚ ਗਾਉਣ ਦੇ ਨਾਲ ਹੀ ਸੁਣਨਾ ਤੇ ਮਨ ਵਿੱਚ ਪਿਆਰ ਰੱਖਣਾ ਆਉਂਦਾ ਹੈ। ਰਿਕਾਰਡਿੰਗ ਤੋਂ ਸੁਰ ਸਾਧ ਸਕਦਾ ਹੈਂ। ਪੂਰੀ ਪੰਕਤੀ ਦਾ ਕਿੰਨਾ ਹਿੱਸਾ ਇਹਦੇ ਨਾਲ ਮਾਪੇਂਗਾ?',
      exercises:[
        ask('reading','ਗਾਵੀਐ ਸੁਣੀਐ ਮਨਿ ਰਖੀਐ ਭਾਉ ਦੇ ਨਾਲ ਕਿਹੜੀਆਂ ਤਿੰਨ ਗੱਲਾਂ ਲਿਖੇਂਗਾ?','love',
          option('love','ਗਾਓ, ਸੁਣੋ, ਮਨ ਵਿੱਚ ਪਿਆਰ ਰੱਖੋ।','ਪਿਆਰ ਦਾ ਸ਼ਬਦ ਭਾਉ ਅਖ਼ੀਰ ਵਿੱਚ ਹੈ। ਇਸ ਨੂੰ ਪਹਿਲੇ ਦੋਹਾਂ ਕੰਮਾਂ ਨਾਲ ਰੱਖ।'),
          option('skill','ਗਾਓ, ਸੁਣੋ, ਹਰ ਸੁਰ ਚੇਤੇ ਰੱਖੋ।','ਧੁਨ ਚੇਤੇ ਹੋਣੀ ਕੰਮ ਆਉਂਦੀ ਹੈ। ਪੰਕਤੀ ਵਿੱਚ ਮਨ ਵਿੱਚ ਕੀ ਰੱਖਣ ਦੀ ਗੱਲ ਹੈ?')),
        ask('application','ਰਿਕਾਰਡਿੰਗ ਤੋਂ ਕੀ ਸਿੱਖ ਸਕਦਾ ਹੈਂ?','both',
          option('ignore','ਸੁਰ ਖੁੰਝਿਆ ਤਾਂ ਭਾਵ ਵੀ ਮੇਰੀ ਸਮਝ ਤੋਂ ਰਹਿ ਗਿਆ ਹੋਵੇਗਾ।','ਸੁਰ ਦੀ ਭੁੱਲ ਤੋਂ ਏਨਾ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ। ਬੋਲਾਂ ਵਿੱਚ ਤੂੰ ਕੀ ਸੁਣਿਆ?'),
          option('both','ਸੁਰ ਉੱਤੇ ਕੰਮ ਕਰ ਸਕਦਾ ਹਾਂ ਤੇ ਪੰਕਤੀ ਵਿੱਚ ਜੋ ਸੁਣਿਆ ਉਹ ਵੀ ਚੇਤੇ ਰੱਖ ਸਕਦਾ ਹਾਂ।','ਮਿਹਨਤ ਦੀ ਕਦਰ ਦੇ ਨਾਲ ਧਿਆਨ ਤੇ ਪਿਆਰ ਦੀ ਵੀ ਥਾਂ ਬਣੀ।'))
      ],
      recall:ask('recall','ਦੋਸਤ ਪੁੱਛਦਾ ਹੈ ਗੁਣ ਕਿਹਦੇ ਗਾ ਰਹੇ ਹਾਂ। ਗੁਣਾਂ ਦੇ ਖ਼ਜ਼ਾਨੇ ਵੱਲ ਕਿਹੜੇ ਸ਼ਬਦ ਲੈ ਜਾਂਦੇ ਹਨ?','virtues',
        option('honour','ਪਾਇਆ ਮਾਨੁ','ਇੱਥੇ ਸੇਵਾ ਵਿੱਚ ਮਿਲੇ ਮਾਣ ਦੀ ਗੱਲ ਹੈ। ਇੱਕ ਪੰਕਤੀ ਅੱਗੇ ਪੜ੍ਹ।'),
        option('virtues','ਗੁਣੀ ਨਿਧਾਨੁ','ਜਿਸ ਇੱਕ ਕਰਤਾਰ ਦੀ ਸਿਫ਼ਤ ਹੈ ਉਹੀ ਗੁਣਾਂ ਦਾ ਖ਼ਜ਼ਾਨਾ ਹੈ।')),
      reflection:'ਕਿਹੜਾ ਸ਼ਬਦ ਤੂੰ ਅਧੂਰੀ ਰਿਕਾਰਡਿੰਗ ਵਿੱਚ ਵੀ ਮੁੜ ਸੁਣਨਾ ਚਾਹੇਂਗਾ?'
    },
    {
      locale:'en',stage:'young',
      title:'What can a maker make?',
      goal:'Relate the opening negatives to the turn towards service and praise.',
      misconception:'If we cannot create the One, there is nothing for us to do.',
      scene:'Your design tutor asks for a model of something nobody could manufacture. Reading the first two lines of pauri five, you start wondering what a human hand can actually do.',
      explanation:'Guru Nanak Dev Ji speaks of the One who cannot be set up or made by us, pure and self-existent. The next lines shift to service and praise. The work of our hands, our voices and our listening can all be responses.',
      exercises:[
        ask('words','Which phrase would you underline beside “cannot be made”?','make',
          option('honour','ਪਾਇਆ ਮਾਨੁ','This concerns honour in service. Look at the end of the first line.'),
          option('make','ਕੀਤਾ ਨ ਹੋਇ','The first line places a limit on making. The second turns to the One who is self-existent.')),
        ask('reading','How could your notes show the turn in these lines?','serve',
          option('serve','Begin with what we cannot make. Then mark what we can do, serve, sing and listen.','The shift takes us from the nature of the One to our own participation.'),
          option('stop','Let the first two negatives stand for all the lines that follow.','That catches the opening rhythm. It would miss the invitation in ਗਾਵੀਐ ਸੁਣੀਐ.'))
      ],
      recall:ask('recall','On a busy day you have time to listen to a shabad. What belongs with listening?','love',
        option('honour','Waiting for public recognition.','The reference to honour gives no requirement for an audience.'),
        option('love','Keeping love in mind.','ਮਨਿ ਰਖੀਐ ਭਾਉ helps you carry the invitation into a short pause.')),
      reflection:'Where does the satisfaction of making something meet the joy of serving someone?'
    },
    {
      locale:'hi',stage:'young',
      title:'बनाने वाले के हाथ में क्या है?',
      goal:'शुरू के दो नकारों से सेवा और स्तुति तक का मोड़ पढ़ें।',
      misconception:'अगर हम करतार को बना नहीं सकते तो हमारे करने को कुछ नहीं बचता।',
      scene:'डिज़ाइन की कक्षा में ऐसी चीज़ का मॉडल माँगा गया जिसे कोई बना न सके। पाँचवीं पौड़ी की पहली दो पंक्तियाँ पढ़ते हुए आप सोचते हैं कि इंसान के हाथ क्या कर सकते हैं।',
      explanation:'गुरु नानक देव जी उस निर्मल करतार की बात करते हैं जो अपने आप है। हम उसे स्थापित या बना नहीं सकते। आगे बात सेवा और स्तुति की आती है। हमारे हाथों का काम, हमारी आवाज़ और हमारा सुनना इस बात का जवाब हो सकते हैं।',
      exercises:[
        ask('words','“बनाया नहीं जा सकता” के पास किन शब्दों पर निशान लगाएँगे?','make',
          option('make','ਕੀਤਾ ਨ ਹੋਇ','पहली पंक्ति बनाने की सीमा दिखाती है। दूसरी में उसकी बात है जो अपने आप है।'),
          option('honour','ਪਾਇਆ ਮਾਨੁ','यह सेवा में मिले मान की बात है। पहली पंक्ति का अंत देखें।')),
        ask('reading','इन पंक्तियों का मोड़ अपनी कॉपी में कैसे दिखाएँगे?','serve',
          option('stop','पहले दो नकारों को ही आगे की पंक्तियों का सार मान लूँ।','इससे शुरू की लय मिलती है। ਗਾਵੀਐ ਸੁਣੀਐ में आया बुलावा छूट जाएगा।'),
          option('serve','पहले लिखूँ कि हम किसे बना नहीं सकते। फिर देखें कि हम सेवा कर सकते हैं, गा और सुन सकते हैं।','करतार के स्वरूप से बात हमारे हिस्से तक पहुँचती है।'))
      ],
      recall:ask('recall','व्यस्त दिन में शबद सुनने का समय मिला। सुनने के साथ क्या जुड़ा है?','love',
        option('love','मन में प्रेम रखना।','ਮਨਿ ਰਖੀਐ ਭਾਉ को थोड़े से समय में भी याद रख सकते हैं।'),
        option('honour','सबके सामने सम्मान मिलने का इंतज़ार।','मान के ज़िक्र में दर्शकों की शर्त नहीं है।')),
      reflection:'कुछ बनाने की तसल्ली और किसी की सेवा की ख़ुशी आपके लिए कहाँ मिलती हैं?'
    },
    {
      locale:'pa',stage:'young',
      title:'ਬਣਾਉਣ ਵਾਲੇ ਦੇ ਹੱਥ ਕੀ ਹੈ?',
      goal:'ਮੁੱਢ ਦੇ ਦੋ ਨਕਾਰਾਂ ਤੋਂ ਸੇਵਾ ਤੇ ਸਿਫ਼ਤ ਤੱਕ ਦਾ ਮੋੜ ਪੜ੍ਹੋ।',
      misconception:'ਜੇ ਅਸੀਂ ਕਰਤਾਰ ਨੂੰ ਬਣਾ ਨਹੀਂ ਸਕਦੇ ਤਾਂ ਸਾਡੇ ਕਰਨ ਨੂੰ ਕੁਝ ਨਹੀਂ ਰਹਿੰਦਾ।',
      scene:'ਡਿਜ਼ਾਈਨ ਦੀ ਜਮਾਤ ਵਿੱਚ ਅਜਿਹੀ ਚੀਜ਼ ਦਾ ਮਾਡਲ ਮੰਗਿਆ ਗਿਆ ਜਿਹੜੀ ਕੋਈ ਬਣਾ ਨਾ ਸਕੇ। ਪੰਜਵੀਂ ਪਉੜੀ ਦੀਆਂ ਪਹਿਲੀਆਂ ਦੋ ਪੰਕਤੀਆਂ ਪੜ੍ਹਦਿਆਂ ਤੁਸੀਂ ਸੋਚਦੇ ਹੋ ਕਿ ਮਨੁੱਖ ਦੇ ਹੱਥ ਕੀ ਕਰ ਸਕਦੇ ਹਨ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਉਸ ਨਿਰਲੇਪ ਕਰਤਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ ਜੋ ਆਪੇ ਆਪ ਹੈ। ਅਸੀਂ ਉਹਨੂੰ ਥਾਪ ਜਾਂ ਬਣਾ ਨਹੀਂ ਸਕਦੇ। ਅੱਗੇ ਸੇਵਾ ਤੇ ਸਿਫ਼ਤ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ। ਸਾਡੇ ਹੱਥਾਂ ਦਾ ਕੰਮ, ਸਾਡੀ ਆਵਾਜ਼ ਤੇ ਸਾਡਾ ਸੁਣਨਾ ਇਸ ਗੱਲ ਦਾ ਜਵਾਬ ਹੋ ਸਕਦੇ ਹਨ।',
      exercises:[
        ask('words','“ਬਣਾਇਆ ਨਹੀਂ ਜਾ ਸਕਦਾ” ਦੇ ਨਾਲ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਹੇਠ ਨਿਸ਼ਾਨ ਲਾਓਗੇ?','make',
          option('honour','ਪਾਇਆ ਮਾਨੁ','ਇਹ ਸੇਵਾ ਵਿੱਚ ਮਿਲੇ ਮਾਣ ਦੀ ਗੱਲ ਹੈ। ਪਹਿਲੀ ਪੰਕਤੀ ਦਾ ਅਖ਼ੀਰ ਵੇਖੋ।'),
          option('make','ਕੀਤਾ ਨ ਹੋਇ','ਪਹਿਲੀ ਪੰਕਤੀ ਬਣਾਉਣ ਦੀ ਹੱਦ ਵਿਖਾਉਂਦੀ ਹੈ। ਦੂਜੀ ਵਿੱਚ ਉਸ ਦੀ ਗੱਲ ਹੈ ਜੋ ਆਪੇ ਆਪ ਹੈ।')),
        ask('reading','ਇਨ੍ਹਾਂ ਪੰਕਤੀਆਂ ਦਾ ਮੋੜ ਕਾਪੀ ਵਿੱਚ ਕਿਵੇਂ ਵਿਖਾਓਗੇ?','serve',
          option('serve','ਪਹਿਲਾਂ ਲਿਖਾਂ ਕਿ ਅਸੀਂ ਕਿਹਨੂੰ ਬਣਾ ਨਹੀਂ ਸਕਦੇ। ਫੇਰ ਵੇਖਾਂ ਕਿ ਅਸੀਂ ਸੇਵਾ ਕਰ ਸਕਦੇ ਹਾਂ, ਗਾ ਤੇ ਸੁਣ ਸਕਦੇ ਹਾਂ।','ਕਰਤਾਰ ਦੇ ਸਰੂਪ ਤੋਂ ਗੱਲ ਸਾਡੇ ਹਿੱਸੇ ਤੱਕ ਆਉਂਦੀ ਹੈ।'),
          option('stop','ਪਹਿਲੇ ਦੋ ਨਕਾਰਾਂ ਨੂੰ ਹੀ ਅਗਲੀਆਂ ਪੰਕਤੀਆਂ ਦਾ ਸਾਰ ਮੰਨ ਲਵਾਂ।','ਇਸ ਤੋਂ ਮੁੱਢ ਦੀ ਲੈਅ ਮਿਲਦੀ ਹੈ। ਗਾਵੀਐ ਸੁਣੀਐ ਵਿੱਚ ਆਇਆ ਸੱਦਾ ਰਹਿ ਜਾਵੇਗਾ।'))
      ],
      recall:ask('recall','ਰੁਝੇਵਿਆਂ ਭਰੇ ਦਿਨ ਵਿੱਚ ਸ਼ਬਦ ਸੁਣਨ ਦਾ ਵੇਲਾ ਮਿਲਿਆ। ਸੁਣਨ ਨਾਲ ਕੀ ਜੁੜਿਆ ਹੈ?','love',
        option('love','ਮਨ ਵਿੱਚ ਪਿਆਰ ਰੱਖਣਾ।','ਮਨਿ ਰਖੀਐ ਭਾਉ ਨੂੰ ਥੋੜ੍ਹੇ ਜਿਹੇ ਵੇਲੇ ਵਿੱਚ ਵੀ ਚੇਤੇ ਰੱਖ ਸਕਦੇ ਹੋ।'),
        option('honour','ਸਾਰਿਆਂ ਸਾਹਮਣੇ ਮਾਣ ਮਿਲਣ ਦੀ ਉਡੀਕ।','ਮਾਣ ਦੇ ਜ਼ਿਕਰ ਵਿੱਚ ਦਰਸ਼ਕਾਂ ਦੀ ਸ਼ਰਤ ਨਹੀਂ ਹੈ।')),
      reflection:'ਕੁਝ ਬਣਾਉਣ ਦੀ ਤਸੱਲੀ ਤੇ ਕਿਸੇ ਦੀ ਸੇਵਾ ਦੀ ਖ਼ੁਸ਼ੀ ਤੁਹਾਡੇ ਲਈ ਕਿੱਥੇ ਮਿਲਦੀਆਂ ਹਨ?'
    },
    {
      locale:'en',stage:'adult',
      title:'What do we carry home?',
      goal:'Read the image of taking peace home alongside listening with love.',
      misconception:'If sadness is still present, the listener has failed.',
      scene:'Driving home from kirtan, someone says, “I was listening, but I’m still sad. Did I do something wrong?” You remember the line about bringing peace home.',
      explanation:'Pauri five joins singing and listening with love for the One. Guru Nanak Dev Ji then speaks of sorrow lifting and peace coming home. These images offer hope. The verse gives us no deadline for another person’s sorrow.',
      exercises:[
        ask('words','Which words carry the image of home?','home',
          option('home','ਸੁਖੁ ਘਰਿ ਲੈ ਜਾਇ','ਘਰਿ brings peace into the image of home. Read back one line to hear how love enters.'),
          option('mind','ਮਨਿ ਰਖੀਐ ਭਾਉ','Here love is held in mind. The image of home comes next.')),
        ask('application','What might listening with love sound like in the car?','hear',
          option('try','“If we play it again now, we can make sure the sadness goes.”','Repeating the shabad might be welcome. Promising how someone will feel can put pressure on them.'),
          option('hear','“I hear you. We can sit here a bit. Was there a line you wanted to stay with?”','You let the image of peace remain a source of hope while taking the person’s present words seriously.'))
      ],
      recall:ask('recall','Someone asks what connects the sound of singing with what we keep inside. Which word fits between them?','listen',
        option('listen','ਸੁਣੀਐ','The invitation to listen sits between singing and holding love in mind.'),
        option('honour','ਮਾਨੁ','Honour appears in the line about service. Find the word right after ਗਾਵੀਐ.')),
      reflection:'What part of listening would you like to carry through your front door?'
    },
    {
      locale:'hi',stage:'adult',
      title:'घर क्या लेकर जाते हैं?',
      goal:'सुख घर ले जाने की तस्वीर को प्रेम से सुनने के साथ पढ़ें।',
      misconception:'अगर उदासी अभी है तो सुनने वाले से कोई चूक हुई।',
      scene:'कीर्तन से लौटते समय किसी ने कहा, “ध्यान से सुना, पर अभी उदास हूँ। मुझसे कुछ ग़लत हुआ?” आपको सुख घर ले जाने वाली पंक्ति याद आई।',
      explanation:'पाँचवीं पौड़ी में गाना और सुनना एक करतार के प्रेम से जुड़ते हैं। फिर गुरु नानक देव जी दुख दूर होने और सुख घर ले जाने की बात करते हैं। इन शब्दों से आशा मिलती है। किसी का दुख कब तक मिटना चाहिए, इसकी समय-सीमा नहीं दी गई।',
      exercises:[
        ask('words','घर की तस्वीर किन शब्दों से बनती है?','home',
          option('mind','ਮਨਿ ਰਖੀਐ ਭਾਉ','यहाँ मन में प्रेम रखने की बात है। घर की तस्वीर आगे आती है।'),
          option('home','ਸੁਖੁ ਘਰਿ ਲੈ ਜਾਇ','ਘਰਿ से सुख की बात घर तक आती है। एक पंक्ति पीछे प्रेम की बात भी सुनें।')),
        ask('application','गाड़ी में प्रेम से सुनना कैसा लग सकता है?','hear',
          option('hear','“मैं सुन रहा हूँ। थोड़ी देर यहीं बैठें? कोई पंक्ति है जिसके साथ कुछ वक़्त बिताना चाहेंगे?”','सुख की तस्वीर से आशा भी बनी रही और आपने सामने वाले की आज की बात भी सुनी।'),
          option('try','“अभी फिर सुनेंगे तो उदासी ज़रूर दूर हो जाएगी।”','दोबारा सुनना अच्छा लग सकता है। पर तय कर देना कि वे कैसा महसूस करेंगे, दबाव बना सकता है।'))
      ],
      recall:ask('recall','गाने और मन में प्रेम रखने के बीच कौन सा शब्द आता है?','listen',
        option('honour','ਮਾਨੁ','मान की बात सेवा वाली पंक्ति में है। ਗਾਵੀਐ के ठीक बाद देखें।'),
        option('listen','ਸੁਣੀਐ','बीच में सुनने का बुलावा है।')),
      reflection:'सुनने का कौन सा ढंग आप अपने घर के भीतर तक ले जाना चाहेंगे?'
    },
    {
      locale:'pa',stage:'adult',
      title:'ਘਰ ਕੀ ਲੈ ਕੇ ਜਾਂਦੇ ਹਾਂ?',
      goal:'ਸੁੱਖ ਘਰ ਲੈ ਜਾਣ ਦੀ ਤਸਵੀਰ ਨੂੰ ਪਿਆਰ ਨਾਲ ਸੁਣਨ ਦੇ ਨਾਲ ਜੋੜ ਕੇ ਪੜ੍ਹੋ।',
      misconception:'ਜੇ ਉਦਾਸੀ ਅਜੇ ਹੈ ਤਾਂ ਸੁਣਨ ਵਾਲੇ ਤੋਂ ਕੋਈ ਭੁੱਲ ਹੋਈ ਹੈ।',
      scene:'ਕੀਰਤਨ ਤੋਂ ਮੁੜਦਿਆਂ ਕਿਸੇ ਆਖਿਆ, “ਧਿਆਨ ਨਾਲ ਸੁਣਿਆ, ਪਰ ਅਜੇ ਵੀ ਉਦਾਸ ਹਾਂ। ਮੈਥੋਂ ਕੁਝ ਗ਼ਲਤ ਹੋਇਆ?” ਤੁਹਾਨੂੰ ਸੁੱਖ ਘਰ ਲੈ ਜਾਣ ਵਾਲੀ ਪੰਕਤੀ ਚੇਤੇ ਆਈ।',
      explanation:'ਪੰਜਵੀਂ ਪਉੜੀ ਵਿੱਚ ਗਾਉਣਾ ਤੇ ਸੁਣਨਾ ਇੱਕ ਕਰਤਾਰ ਦੇ ਪਿਆਰ ਨਾਲ ਜੁੜਦੇ ਹਨ। ਫੇਰ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੁੱਖ ਦੂਰ ਹੋਣ ਤੇ ਸੁੱਖ ਘਰ ਲੈ ਜਾਣ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਬੋਲਾਂ ਤੋਂ ਆਸ ਮਿਲਦੀ ਹੈ। ਕਿਸੇ ਦਾ ਦੁੱਖ ਕਦੋਂ ਤੱਕ ਮਿਟਣਾ ਚਾਹੀਦਾ ਹੈ, ਇਸ ਦਾ ਵੇਲਾ ਨਹੀਂ ਮਿੱਥਿਆ।',
      exercises:[
        ask('words','ਘਰ ਦੀ ਤਸਵੀਰ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਤੋਂ ਬਣਦੀ ਹੈ?','home',
          option('home','ਸੁਖੁ ਘਰਿ ਲੈ ਜਾਇ','ਘਰਿ ਤੋਂ ਸੁੱਖ ਦੀ ਗੱਲ ਘਰ ਤੱਕ ਆਉਂਦੀ ਹੈ। ਇੱਕ ਪੰਕਤੀ ਪਿੱਛੇ ਪਿਆਰ ਦੀ ਗੱਲ ਵੀ ਸੁਣੋ।'),
          option('mind','ਮਨਿ ਰਖੀਐ ਭਾਉ','ਇੱਥੇ ਮਨ ਵਿੱਚ ਪਿਆਰ ਰੱਖਣ ਦੀ ਗੱਲ ਹੈ। ਘਰ ਦੀ ਤਸਵੀਰ ਅੱਗੇ ਆਉਂਦੀ ਹੈ।')),
        ask('application','ਗੱਡੀ ਵਿੱਚ ਪਿਆਰ ਨਾਲ ਸੁਣਨਾ ਕਿਹੋ ਜਿਹਾ ਹੋ ਸਕਦਾ ਹੈ?','hear',
          option('try','“ਹੁਣੇ ਫੇਰ ਸੁਣਾਂਗੇ ਤਾਂ ਉਦਾਸੀ ਜ਼ਰੂਰ ਦੂਰ ਹੋ ਜਾਵੇਗੀ।”','ਮੁੜ ਸੁਣਨਾ ਚੰਗਾ ਲੱਗ ਸਕਦਾ ਹੈ। ਪਰ ਮਿੱਥ ਦੇਣਾ ਕਿ ਉਨ੍ਹਾਂ ਨੂੰ ਕਿਵੇਂ ਲੱਗੇਗਾ, ਦਬਾਅ ਪਾ ਸਕਦਾ ਹੈ।'),
          option('hear','“ਮੈਂ ਸੁਣ ਰਿਹਾ ਹਾਂ। ਥੋੜ੍ਹਾ ਚਿਰ ਇੱਥੇ ਹੀ ਬੈਠੀਏ? ਕੋਈ ਪੰਕਤੀ ਹੈ ਜਿਸ ਨਾਲ ਕੁਝ ਵੇਲਾ ਬਿਤਾਉਣਾ ਚਾਹੋਗੇ?”','ਸੁੱਖ ਦੀ ਤਸਵੀਰ ਤੋਂ ਆਸ ਵੀ ਬਣੀ ਰਹੀ ਤੇ ਤੁਸੀਂ ਅਗਲੇ ਦੀ ਅੱਜ ਦੀ ਗੱਲ ਵੀ ਸੁਣੀ।'))
      ],
      recall:ask('recall','ਗਾਉਣ ਤੇ ਮਨ ਵਿੱਚ ਪਿਆਰ ਰੱਖਣ ਵਿਚਾਲੇ ਕਿਹੜਾ ਸ਼ਬਦ ਆਉਂਦਾ ਹੈ?','listen',
        option('listen','ਸੁਣੀਐ','ਵਿਚਕਾਰ ਸੁਣਨ ਦਾ ਸੱਦਾ ਹੈ।'),
        option('honour','ਮਾਨੁ','ਮਾਣ ਦੀ ਗੱਲ ਸੇਵਾ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਹੈ। ਗਾਵੀਐ ਤੋਂ ਐਨ ਅੱਗੇ ਵੇਖੋ।')),
      reflection:'ਸੁਣਨ ਦਾ ਕਿਹੜਾ ਢੰਗ ਤੁਸੀਂ ਆਪਣੇ ਘਰ ਅੰਦਰ ਤੱਕ ਲੈ ਜਾਣਾ ਚਾਹੋਗੇ?'
    }
  ]
};
