import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const speech:Objective = {
  id:'japji.9', order:9, passageId:'japji.9',
  lineIds:['jp.067','jp.068','jp.069','jp.070','jp.071','jp.072'],
  author:'Guru Nanak Dev Ji', ang:2, prerequisites:['japji.8'],
  quote:`ਸੁਣਿਐ ਈਸਰੁ ਬਰਮਾ ਇੰਦੁ ॥
ਸੁਣਿਐ ਮੁਖਿ ਸਾਲਾਹਣ ਮੰਦੁ ॥
ਸੁਣਿਐ ਜੋਗ ਜੁਗਤਿ ਤਨਿ ਭੇਦ ॥
ਸੁਣਿਐ ਸਾਸਤ ਸਿਮ੍ਰਿਤਿ ਵੇਦ ॥
ਨਾਨਕ ਭਗਤਾ ਸਦਾ ਵਿਗਾਸੁ ॥
ਸੁਣਿਐ ਦੂਖ ਪਾਪ ਕਾ ਨਾਸੁ ॥੯॥`,
  variants:[
    {
      stage:'child',locale:'en',
      title:'The same little mouth',
      goal:'Find what listening can change in our words.',
      misconception:'After saying something mean I can only say mean things.',
      scene:'Your little brother knocks down your tower. “Go away!” you shout. Later he asks you to sing with him. You still feel bad about shouting.',
      explanation:'Guru Nanak Dev Ji tells us a mouth that spoke badly can praise the One. It begins with listening closely to the Name.',
      exercises:[
        ask('words','Find the word for praise.','praise',
          option('praise','ਸਾਲਾਹਣ','This is what the mouth can do.'),
          option('mouth','ਮੁਖਿ','You found the mouth. Look one word further.')),
        ask('reading','Can the same mouth do both?','same',
          option('past','The shout decides what I can say tomorrow.','Read the second line. It leaves room to change.'),
          option('same','Yes. My next words can be different.','Even after harsh words, praise is possible.'))
      ],
      recall:ask('recall','Which comes first in the line about the mouth?','listen',
        option('listen','Listening','Look for ਸੁਣਿਐ at the start.'),
        option('praise','Giving praise','Praise comes after the word for listening.')),
      reflection:'What might you say to your brother before singing?'
    },
    {
      stage:'child',locale:'hi',
      title:'वही छोटा सा मुँह',
      goal:'पहचानो कि सुनने से बोल कैसे बदल सकते हैं।',
      misconception:'एक बार बुरा बोल दिया तो हमेशा बुरा बोलूँगा।',
      scene:'छोटे भाई ने तुम्हारी मीनार गिरा दी। तुम चिल्लाए, “जाओ यहाँ से!” बाद में वह साथ गाने बुलाता है। चिल्लाने का अब भी अफ़सोस है।',
      explanation:'गुरु नानक देव जी बताते हैं कि जिस मुँह से बुरे बोल निकले, उसी से प्रभु की सिफ़त हो सकती है। शुरुआत होती है नाम ध्यान से सुनने से।',
      exercises:[
        ask('words','सिफ़त वाला शब्द ढूँढ़ो।','praise',
          option('mouth','ਮੁਖਿ','मुँह मिल गया। एक शब्द आगे देखो।'),
          option('praise','ਸਾਲਾਹਣ','यह काम मुँह से हो सकता है।')),
        ask('reading','क्या एक ही मुँह से दोनों बातें हो सकती हैं?','same',
          option('same','हाँ। मेरे अगले बोल अलग हो सकते हैं।','कड़वे बोल के बाद भी सिफ़त हो सकती है।'),
          option('past','आज चिल्लाया तो कल भी वही बोलूँगा।','दूसरी पंक्ति पढ़ो। बदलने की जगह है।'))
      ],
      recall:ask('recall','मुँह वाली पंक्ति में पहले क्या आता है?','listen',
        option('praise','सिफ़त करना','सिफ़त सुनने वाले शब्द के बाद आती है।'),
        option('listen','सुनना','शुरू में ਸੁਣਿਐ देखो।')),
      reflection:'गाने से पहले भाई से क्या कहना चाहोगे?'
    },
    {
      stage:'child',locale:'pa',
      title:'ਉਹੀ ਨਿੱਕਾ ਜਿਹਾ ਮੂੰਹ',
      goal:'ਪਛਾਣ ਕਿ ਸੁਣਨ ਨਾਲ ਬੋਲ ਕਿਵੇਂ ਬਦਲ ਸਕਦੇ ਹਨ।',
      misconception:'ਇੱਕ ਵਾਰ ਮਾੜਾ ਬੋਲ ਦਿੱਤਾ ਤਾਂ ਹਮੇਸ਼ਾ ਮਾੜਾ ਬੋਲਾਂਗਾ।',
      scene:'ਨਿੱਕੇ ਵੀਰ ਨੇ ਤੇਰੀ ਬਣਾਈ ਮੀਨਾਰ ਢਾਹ ਦਿੱਤੀ। ਤੂੰ ਚੀਕਿਆ, “ਜਾਹ ਇੱਥੋਂ!” ਬਾਅਦ ਵਿੱਚ ਉਹ ਨਾਲ ਗਾਉਣ ਲਈ ਸੱਦਦਾ ਹੈ। ਤੈਨੂੰ ਚੀਕਣ ਦਾ ਅਜੇ ਵੀ ਅਫ਼ਸੋਸ ਹੈ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਜਿਸ ਮੂੰਹੋਂ ਮਾੜੇ ਬੋਲ ਨਿਕਲੇ ਉਸੇ ਨਾਲ ਪ੍ਰਭੂ ਦੀ ਸਿਫ਼ਤ ਹੋ ਸਕਦੀ ਹੈ। ਸ਼ੁਰੂਆਤ ਹੁੰਦੀ ਹੈ ਨਾਮ ਧਿਆਨ ਨਾਲ ਸੁਣਨ ਤੋਂ।',
      exercises:[
        ask('words','ਸਿਫ਼ਤ ਵਾਲਾ ਸ਼ਬਦ ਲੱਭ।','praise',
          option('praise','ਸਾਲਾਹਣ','ਇਹ ਕੰਮ ਮੂੰਹ ਨਾਲ ਹੋ ਸਕਦਾ ਹੈ।'),
          option('mouth','ਮੁਖਿ','ਮੂੰਹ ਲੱਭ ਗਿਆ। ਇੱਕ ਸ਼ਬਦ ਅੱਗੇ ਵੇਖ।')),
        ask('reading','ਕੀ ਇੱਕੋ ਮੂੰਹ ਨਾਲ ਦੋਵੇਂ ਗੱਲਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ?','same',
          option('past','ਅੱਜ ਚੀਕਿਆ ਤਾਂ ਕੱਲ੍ਹ ਵੀ ਉਹੀ ਬੋਲਾਂਗਾ।','ਦੂਜੀ ਪੰਕਤੀ ਪੜ੍ਹ। ਬਦਲਣ ਦੀ ਥਾਂ ਹੈ।'),
          option('same','ਹਾਂ। ਮੇਰੇ ਅਗਲੇ ਬੋਲ ਵੱਖਰੇ ਹੋ ਸਕਦੇ ਹਨ।','ਕੌੜੇ ਬੋਲ ਮਗਰੋਂ ਵੀ ਸਿਫ਼ਤ ਹੋ ਸਕਦੀ ਹੈ।'))
      ],
      recall:ask('recall','ਮੂੰਹ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਪਹਿਲਾਂ ਕੀ ਆਉਂਦਾ ਹੈ?','listen',
        option('listen','ਸੁਣਨਾ','ਸ਼ੁਰੂ ਵਿੱਚ ਸੁਣਿਐ ਵੇਖ।'),
        option('praise','ਸਿਫ਼ਤ ਕਰਨੀ','ਸਿਫ਼ਤ ਸੁਣਨ ਵਾਲੇ ਸ਼ਬਦ ਮਗਰੋਂ ਆਉਂਦੀ ਹੈ।')),
      reflection:'ਗਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਵੀਰ ਨੂੰ ਕੀ ਆਖਣਾ ਚਾਹੇਂਗਾ?'
    },
    {
      stage:'teen',locale:'en',
      title:'“That’s just how I talk”',
      goal:'Tell a habit apart from a permanent identity.',
      misconception:'My reputation decides who I can become.',
      scene:'You always have the quickest comeback. This time your friend goes quiet. “That’s just how I talk,” you type, then hover over Send.',
      explanation:'The pauri names Shiva, Brahma and Indra, then turns to someone who has done wrong. Even that person can voice praise through listening to the divine Name. A past habit leaves room for a different voice.',
      exercises:[
        ask('reading','Where does the surprise come?','turn',
          option('names','The three names come after the refrain.','Check the very first line.'),
          option('turn','The next line makes room for someone who has gone wrong.','Look for ਮੰਦੁ alongside praise.')),
        ask('application','Which draft leaves room to change?','draft',
          option('draft','“I’m used to joking. That one hurt you. I’m sorry.”','You own the habit without being stuck in it.'),
          option('style','“Everyone knows that’s my style. I didn’t mean it.”','Your intent matters. Is your style fixed?'))
      ],
      recall:ask('recall','What kind of speech does the line with ਮੁਖਿ name?','praise',
        option('sorry','An apology','That was our example of change.'),
        option('praise','Praise of the One','ਸਾਲਾਹਣ keeps the example tied to its source.')),
      reflection:'What do friends expect you to say that you could surprise them by changing?'
    },
    {
      stage:'teen',locale:'hi',
      title:'“मैं ऐसे ही बोलता हूँ”',
      goal:'आदत और पक्की पहचान में फ़र्क़ समझो।',
      misconception:'लोग मुझे जैसा जानते हैं मैं वैसा ही रहूँगा।',
      scene:'सबसे तेज़ जवाब तुम्हारा होता है। इस बार दोस्त चुप हो गया। “मैं ऐसे ही बोलता हूँ” लिखकर भेजने से पहले तुम रुक गए।',
      explanation:'शिव, ब्रह्मा और इंद्र के बाद पौड़ी में उसकी बात आती है जिससे बुरा काम हुआ है। नाम सुनने से वह भी प्रभु की सिफ़त कर सकता है। पुरानी आदत के बाद भी बोल बदल सकते हैं।',
      exercises:[
        ask('reading','चौंकाने वाला मोड़ कहाँ आया?','turn',
          option('turn','अगली पंक्ति में ग़लती करने वाले के लिए भी जगह है।','सिफ़त के पास ਮੰਦੁ देखो।'),
          option('names','तीनों नाम अंत की टेक के बाद आए।','बिलकुल पहली पंक्ति देखो।')),
        ask('application','किस जवाब में बदलने की जगह है?','draft',
          option('style','“सब जानते हैं मेरा अंदाज़ ऐसा है। मेरा वो मतलब नहीं था।”','इरादा मायने रखता है। क्या अंदाज़ तय है?'),
          option('draft','“मज़ाक की आदत है। इससे तुम्हें चोट पहुँची। माफ़ करना।”','आदत मान ली और बदलने की जगह रखी।'))
      ],
      recall:ask('recall','ਮੁਖਿ वाली पंक्ति में किन बोलों का ज़िक्र है?','praise',
        option('praise','प्रभु की सिफ़त','ਸਾਲਾਹਣ से बात बाणी से जुड़ी रहती है।'),
        option('sorry','माफ़ी माँगना','वह तो बदलने की हमारी मिसाल थी।')),
      reflection:'दोस्त तुमसे कौन से बोल सुनने की उम्मीद रखते हैं जिन्हें बदल सकते हो?'
    },
    {
      stage:'teen',locale:'pa',
      title:'“ਮੈਂ ਇੰਜ ਹੀ ਬੋਲਦਾ ਹਾਂ”',
      goal:'ਆਦਤ ਤੇ ਪੱਕੀ ਪਛਾਣ ਦਾ ਫ਼ਰਕ ਸਮਝ।',
      misconception:'ਲੋਕ ਮੈਨੂੰ ਜਿਹੋ ਜਿਹਾ ਜਾਣਦੇ ਹਨ ਮੈਂ ਉਹੋ ਜਿਹਾ ਹੀ ਰਹਾਂਗਾ।',
      scene:'ਸਭ ਤੋਂ ਛੇਤੀ ਜਵਾਬ ਤੇਰਾ ਹੁੰਦਾ ਹੈ। ਇਸ ਵਾਰ ਮਿੱਤਰ ਚੁੱਪ ਕਰ ਗਿਆ। “ਮੈਂ ਇੰਜ ਹੀ ਬੋਲਦਾ ਹਾਂ” ਲਿਖ ਕੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਤੂੰ ਰੁਕ ਗਿਆ।',
      explanation:'ਸ਼ਿਵ, ਬ੍ਰਹਮਾ ਤੇ ਇੰਦਰ ਮਗਰੋਂ ਪਉੜੀ ਵਿੱਚ ਉਹਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ ਜਿਸ ਤੋਂ ਮਾੜਾ ਕੰਮ ਹੋਇਆ ਹੈ। ਨਾਮ ਸੁਣਨ ਨਾਲ ਉਹ ਵੀ ਪ੍ਰਭੂ ਦੀ ਸਿਫ਼ਤ ਕਰ ਸਕਦਾ ਹੈ। ਪੁਰਾਣੀ ਆਦਤ ਮਗਰੋਂ ਵੀ ਬੋਲ ਬਦਲ ਸਕਦੇ ਹਨ।',
      exercises:[
        ask('reading','ਹੈਰਾਨ ਕਰਨ ਵਾਲਾ ਮੋੜ ਕਿੱਥੇ ਆਇਆ?','turn',
          option('names','ਤਿੰਨੇ ਨਾਂ ਅਖ਼ੀਰ ਦੀ ਟੇਕ ਮਗਰੋਂ ਆਏ।','ਐਨ ਪਹਿਲੀ ਪੰਕਤੀ ਵੇਖ।'),
          option('turn','ਅਗਲੀ ਪੰਕਤੀ ਵਿੱਚ ਗ਼ਲਤੀ ਕਰਨ ਵਾਲੇ ਲਈ ਵੀ ਥਾਂ ਹੈ।','ਸਿਫ਼ਤ ਕੋਲ ਮੰਦੁ ਵੇਖ।')),
        ask('application','ਕਿਹੜੇ ਜਵਾਬ ਵਿੱਚ ਬਦਲਣ ਦੀ ਥਾਂ ਹੈ?','draft',
          option('draft','“ਮਖੌਲ ਕਰਨ ਦੀ ਆਦਤ ਹੈ। ਇਸ ਨਾਲ ਤੈਨੂੰ ਚੋਟ ਲੱਗੀ। ਮਾਫ਼ ਕਰੀਂ।”','ਆਦਤ ਮੰਨ ਲਈ ਤੇ ਬਦਲਣ ਦੀ ਥਾਂ ਰੱਖੀ।'),
          option('style','“ਸਾਰੇ ਜਾਣਦੇ ਹਨ ਮੇਰਾ ਢੰਗ ਇਹੋ ਹੈ। ਮੇਰਾ ਉਹ ਮਤਲਬ ਨਹੀਂ ਸੀ।”','ਇਰਾਦਾ ਮਾਇਨੇ ਰੱਖਦਾ ਹੈ। ਕੀ ਢੰਗ ਪੱਕਾ ਹੈ?'))
      ],
      recall:ask('recall','ਮੁਖਿ ਵਾਲੀ ਪੰਕਤੀ ਵਿੱਚ ਕਿਹੜੇ ਬੋਲਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ?','praise',
        option('sorry','ਮਾਫ਼ੀ ਮੰਗਣੀ','ਉਹ ਤਾਂ ਬਦਲਣ ਦੀ ਸਾਡੀ ਮਿਸਾਲ ਸੀ।'),
        option('praise','ਪ੍ਰਭੂ ਦੀ ਸਿਫ਼ਤ','ਸਾਲਾਹਣ ਨਾਲ ਗੱਲ ਬਾਣੀ ਨਾਲ ਜੁੜੀ ਰਹਿੰਦੀ ਹੈ।')),
      reflection:'ਮਿੱਤਰ ਤੈਥੋਂ ਕਿਹੜੇ ਬੋਲ ਸੁਣਨ ਦੀ ਆਸ ਰੱਖਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੂੰ ਬਦਲ ਸਕਦਾ ਹੈਂ?'
    },
    {
      stage:'young',locale:'en',
      title:'Two sets of notes',
      goal:'Trace the link between embodied practice and sacred learning.',
      misconception:'Listening starts after I finish all the reading.',
      scene:'Your study group divides the notes. One person takes yoga and the body, another takes sacred texts. Where does listening belong?',
      explanation:'Both lines open with ਸੁਣਿਐ. One turns to the practice of yoga and mysteries within the body, the next to Shastras, Smritis and Vedas. Listening to Naam runs through both ways of seeking understanding.',
      exercises:[
        ask('words','Which words belong on the sheet about the body?','body',
          option('texts','ਸਿਮ੍ਰਿਤਿ ਵੇਦ','Those are texts on the other sheet.'),
          option('body','ਤਨਿ ਭੇਦ','ਤਨਿ points within the body.')),
        ask('reading','Where would you mark listening?','both',
          option('both','At the head of both sheets.','It returns before each field of learning.'),
          option('end','After the reading list as a final step.','Look at what precedes the names of texts.'))
      ],
      recall:ask('recall','Which subject immediately follows the line about yoga?','texts',
        option('texts','Sacred writings','The list ends with ਵੇਦ.'),
        option('mouth','The mouth that praises','That comes just before yoga.')),
      reflection:'Where do you find it easier to pay attention, in practice or in study?'
    },
    {
      stage:'young',locale:'hi',
      title:'नोट्स के दो पन्ने',
      goal:'शरीर की साधना और ग्रंथों की समझ का संबंध देखें।',
      misconception:'पूरा पढ़ लेने के बाद ही सुनना शुरू होता है।',
      scene:'पढ़ाई के लिए काम बाँटा गया। एक साथी योग और शरीर पर लिखेगा, दूसरा धर्मग्रंथों पर। सुनने की बात कहाँ आएगी?',
      explanation:'दोनों पंक्तियाँ ਸੁਣਿਐ से शुरू होती हैं। एक में योग की विधि और शरीर के भेद हैं, अगली में शास्त्र, स्मृतियाँ और वेद। समझ पाने के दोनों रास्तों में नाम सुनना साथ है।',
      exercises:[
        ask('words','शरीर वाले पन्ने पर कौन से शब्द लिखेंगे?','body',
          option('body','ਤਨਿ ਭੇਦ','ਤਨਿ शरीर के भीतर की ओर इशारा करता है।'),
          option('texts','ਸਿਮ੍ਰਿਤਿ ਵੇਦ','ये दूसरे पन्ने के ग्रंथ हैं।')),
        ask('reading','सुनने की बात कहाँ लिखेंगे?','both',
          option('end','पढ़ने की सूची के बाद अंतिम क़दम की तरह।','ग्रंथों के नामों से पहले क्या आया है?'),
          option('both','दोनों पन्नों के शुरू में।','सीखने के हर क्षेत्र से पहले यह लौटती है।'))
      ],
      recall:ask('recall','योग वाली पंक्ति के तुरंत बाद क्या आता है?','texts',
        option('mouth','सिफ़त करने वाला मुँह','यह योग से ठीक पहले आया।'),
        option('texts','धर्मग्रंथ','सूची ਵੇਦ पर पूरी होती है।')),
      reflection:'अभ्यास और पढ़ाई में से किसमें ध्यान लगाना आसान लगता है?'
    },
    {
      stage:'young',locale:'pa',
      title:'ਨੋਟਾਂ ਦੇ ਦੋ ਸਫ਼ੇ',
      goal:'ਸਰੀਰ ਦੀ ਸਾਧਨਾ ਤੇ ਗ੍ਰੰਥਾਂ ਦੀ ਸਮਝ ਦਾ ਸੰਬੰਧ ਵੇਖੋ।',
      misconception:'ਸਾਰਾ ਪੜ੍ਹ ਲੈਣ ਮਗਰੋਂ ਹੀ ਸੁਣਨਾ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।',
      scene:'ਪੜ੍ਹਾਈ ਲਈ ਕੰਮ ਵੰਡਿਆ ਗਿਆ। ਇੱਕ ਸਾਥੀ ਯੋਗ ਤੇ ਸਰੀਰ ਬਾਰੇ ਲਿਖੇਗਾ, ਦੂਜਾ ਧਰਮ ਗ੍ਰੰਥਾਂ ਬਾਰੇ। ਸੁਣਨ ਦੀ ਗੱਲ ਕਿੱਥੇ ਆਵੇਗੀ?',
      explanation:'ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਸੁਣਿਐ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀਆਂ ਹਨ। ਇੱਕ ਵਿੱਚ ਯੋਗ ਦੀ ਜੁਗਤ ਤੇ ਸਰੀਰ ਦੇ ਭੇਦ ਹਨ, ਅਗਲੀ ਵਿੱਚ ਸ਼ਾਸਤਰ, ਸਿਮ੍ਰਿਤੀਆਂ ਤੇ ਵੇਦ। ਸਮਝ ਪਾਉਣ ਦੇ ਦੋਹਾਂ ਰਾਹਾਂ ਵਿੱਚ ਨਾਮ ਸੁਣਨਾ ਨਾਲ ਹੈ।',
      exercises:[
        ask('words','ਸਰੀਰ ਵਾਲੇ ਸਫ਼ੇ ਉੱਤੇ ਕਿਹੜੇ ਸ਼ਬਦ ਲਿਖੋਗੇ?','body',
          option('texts','ਸਿਮ੍ਰਿਤਿ ਵੇਦ','ਇਹ ਦੂਜੇ ਸਫ਼ੇ ਦੇ ਗ੍ਰੰਥ ਹਨ।'),
          option('body','ਤਨਿ ਭੇਦ','ਤਨਿ ਸਰੀਰ ਦੇ ਅੰਦਰ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ।')),
        ask('reading','ਸੁਣਨ ਦੀ ਗੱਲ ਕਿੱਥੇ ਲਿਖੋਗੇ?','both',
          option('both','ਦੋਹਾਂ ਸਫ਼ਿਆਂ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ।','ਸਿੱਖਣ ਦੇ ਹਰ ਖੇਤਰ ਤੋਂ ਪਹਿਲਾਂ ਇਹ ਮੁੜਦੀ ਹੈ।'),
          option('end','ਪੜ੍ਹਨ ਦੀ ਸੂਚੀ ਮਗਰੋਂ ਅਖ਼ੀਰਲੇ ਕਦਮ ਵਜੋਂ।','ਗ੍ਰੰਥਾਂ ਦੇ ਨਾਵਾਂ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਆਇਆ ਹੈ?'))
      ],
      recall:ask('recall','ਯੋਗ ਵਾਲੀ ਪੰਕਤੀ ਤੋਂ ਤੁਰੰਤ ਮਗਰੋਂ ਕੀ ਆਉਂਦਾ ਹੈ?','texts',
        option('texts','ਧਰਮ ਗ੍ਰੰਥ','ਸੂਚੀ ਵੇਦ ਉੱਤੇ ਮੁੱਕਦੀ ਹੈ।'),
        option('mouth','ਸਿਫ਼ਤ ਕਰਨ ਵਾਲਾ ਮੂੰਹ','ਇਹ ਯੋਗ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਆਇਆ।')),
      reflection:'ਅਭਿਆਸ ਤੇ ਪੜ੍ਹਾਈ ਵਿੱਚੋਂ ਕਿਸ ਵਿੱਚ ਧਿਆਨ ਲਾਉਣਾ ਸੌਖਾ ਲੱਗਦਾ ਹੈ?'
    },
    {
      stage:'adult',locale:'en',
      title:'Across the page',
      goal:'Keep the two lines of the refrain together across an Ang boundary.',
      misconception:'A new Ang always begins a new pauri.',
      scene:'At the family reading, your aunt pauses after ਵਿਗਾਸੁ. The next reader wonders if the line on the next Ang belongs to pauri ten.',
      explanation:'The joy of devotees closes Ang 2. The line about suffering and wrongdoing opens Ang 3, still within pauri nine. Listen back to the same pair in eight. Here they follow the possibility of changed speech and deeper understanding.',
      exercises:[
        ask('words','What settles where the ninth pauri ends?','number',
          option('name','ਨਾਨਕ','The name occurs before the closing line in each pair.'),
          option('number','॥੯॥','The numeral follows the line on Ang 3.')),
        ask('reading','What comes together when the readers join the two lines?','pair',
          option('pair','Blossoming joy and release from suffering and wrongdoing.','The same two movements close pauri eight.'),
          option('list','The list of texts and the names of deities.','Those appear earlier, on either side of the lines about speech and yoga.'))
      ],
      recall:ask('recall','Which words still belong to nine after the page turns?','pain',
        option('joy','ਸਦਾ ਵਿਗਾਸੁ','They come just before the turn.'),
        option('pain','ਦੂਖ ਪਾਪ','They complete the pair on Ang 3.')),
      reflection:'Where else has a pause changed how you understood a passage?'
    },
    {
      stage:'adult',locale:'hi',
      title:'पन्ना पलटने पर',
      goal:'अंग बदलते हुए भी टेक की दोनों पंक्तियाँ साथ पढ़ें।',
      misconception:'हर नया अंग नई पौड़ी से शुरू होता है।',
      scene:'घर के पाठ में बुआ ਵਿਗਾਸੁ के बाद रुकीं। अब जिसकी बारी है वह सोच रहा है कि अगले अंग की पहली पंक्ति दसवीं पौड़ी की है क्या।',
      explanation:'अंग २ भक्तों के आनंद पर पूरा होता है। अंग ३ दुख और पाप वाली पंक्ति से खुलता है। अभी नौवीं पौड़ी है। आठवीं की वही जोड़ी यहाँ बोल बदलने और समझ गहरी होने की बात के बाद आती है।',
      exercises:[
        ask('words','नौवीं पौड़ी का अंत किससे तय होता है?','number',
          option('number','॥੯॥','अंक अंग ३ की पहली पंक्ति के बाद है।'),
          option('name','ਨਾਨਕ','हर जोड़ी में नाम अंतिम पंक्ति से पहले है।')),
        ask('reading','दोनों पंक्तियाँ मिलाकर पढ़ने से कौन सी बातें जुड़ती हैं?','pair',
          option('list','ग्रंथों की सूची और देवताओं के नाम।','ये पहले बोल और योग की पंक्तियों के दोनों ओर हैं।'),
          option('pair','मन का खिलना और दुख व पाप का मिटना।','आठवीं पौड़ी भी इन दोनों के साथ पूरी होती है।'))
      ],
      recall:ask('recall','पन्ना पलटने के बाद कौन से शब्द अभी नौवीं में हैं?','pain',
        option('pain','ਦੂਖ ਪਾਪ','अंग ३ पर इनसे जोड़ी पूरी होती है।'),
        option('joy','ਸਦਾ ਵਿਗਾਸੁ','ये पन्ना पलटने से ठीक पहले आते हैं।')),
      reflection:'कहाँ रुकने से किसी अंश के बारे में आपकी समझ बदली है?'
    },
    {
      stage:'adult',locale:'pa',
      title:'ਵਰਕਾ ਪਰਤਣ ਉੱਤੇ',
      goal:'ਅੰਗ ਬਦਲਦਿਆਂ ਵੀ ਟੇਕ ਦੀਆਂ ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਇਕੱਠੀਆਂ ਪੜ੍ਹੋ।',
      misconception:'ਹਰ ਨਵਾਂ ਅੰਗ ਨਵੀਂ ਪਉੜੀ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।',
      scene:'ਘਰ ਦੇ ਪਾਠ ਵਿੱਚ ਭੂਆ ਜੀ ਵਿਗਾਸੁ ਮਗਰੋਂ ਰੁਕੇ। ਹੁਣ ਜਿਹਦੀ ਵਾਰੀ ਹੈ ਉਹ ਸੋਚਦਾ ਹੈ ਕਿ ਅਗਲੇ ਅੰਗ ਦੀ ਪਹਿਲੀ ਪੰਕਤੀ ਦਸਵੀਂ ਪਉੜੀ ਦੀ ਹੈ ਕੀ?',
      explanation:'ਅੰਗ ੨ ਭਗਤਾਂ ਦੇ ਅਨੰਦ ਉੱਤੇ ਮੁੱਕਦਾ ਹੈ। ਅੰਗ ੩ ਦੁੱਖ ਤੇ ਪਾਪ ਵਾਲੀ ਪੰਕਤੀ ਨਾਲ ਖੁੱਲ੍ਹਦਾ ਹੈ। ਅਜੇ ਨੌਵੀਂ ਪਉੜੀ ਹੈ। ਅੱਠਵੀਂ ਦੀ ਉਹੀ ਜੋੜੀ ਇੱਥੇ ਬੋਲ ਬਦਲਣ ਤੇ ਸਮਝ ਡੂੰਘੀ ਹੋਣ ਦੀ ਗੱਲ ਮਗਰੋਂ ਆਉਂਦੀ ਹੈ।',
      exercises:[
        ask('words','ਨੌਵੀਂ ਪਉੜੀ ਦਾ ਅੰਤ ਕਾਹਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ?','number',
          option('name','ਨਾਨਕ','ਹਰ ਜੋੜੀ ਵਿੱਚ ਨਾਂ ਅਖ਼ੀਰਲੀ ਪੰਕਤੀ ਤੋਂ ਪਹਿਲਾਂ ਹੈ।'),
          option('number','॥੯॥','ਅੰਕ ਅੰਗ ੩ ਦੀ ਪਹਿਲੀ ਪੰਕਤੀ ਮਗਰੋਂ ਹੈ।')),
        ask('reading','ਦੋਵੇਂ ਪੰਕਤੀਆਂ ਇਕੱਠੀਆਂ ਪੜ੍ਹਨ ਨਾਲ ਕਿਹੜੀਆਂ ਗੱਲਾਂ ਜੁੜਦੀਆਂ ਹਨ?','pair',
          option('pair','ਮਨ ਦਾ ਖਿੜਨਾ ਤੇ ਦੁੱਖ ਅਤੇ ਪਾਪ ਦਾ ਮਿਟਣਾ।','ਅੱਠਵੀਂ ਪਉੜੀ ਵੀ ਇਨ੍ਹਾਂ ਦੋਹਾਂ ਨਾਲ ਮੁੱਕਦੀ ਹੈ।'),
          option('list','ਗ੍ਰੰਥਾਂ ਦੀ ਸੂਚੀ ਤੇ ਦੇਵਤਿਆਂ ਦੇ ਨਾਂ।','ਇਹ ਪਹਿਲਾਂ ਬੋਲਾਂ ਤੇ ਯੋਗ ਦੀਆਂ ਪੰਕਤੀਆਂ ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਹਨ।'))
      ],
      recall:ask('recall','ਵਰਕਾ ਪਰਤਣ ਮਗਰੋਂ ਕਿਹੜੇ ਸ਼ਬਦ ਅਜੇ ਨੌਵੀਂ ਵਿੱਚ ਹਨ?','pain',
        option('joy','ਸਦਾ ਵਿਗਾਸੁ','ਇਹ ਵਰਕਾ ਪਰਤਣ ਤੋਂ ਐਨ ਪਹਿਲਾਂ ਆਉਂਦੇ ਹਨ।'),
        option('pain','ਦੂਖ ਪਾਪ','ਅੰਗ ੩ ਉੱਤੇ ਇਨ੍ਹਾਂ ਨਾਲ ਜੋੜੀ ਪੂਰੀ ਹੁੰਦੀ ਹੈ।')),
      reflection:'ਕਿੱਥੇ ਰੁਕਣ ਨਾਲ ਕਿਸੇ ਹਿੱਸੇ ਬਾਰੇ ਤੁਹਾਡੀ ਸਮਝ ਬਦਲੀ ਹੈ?'
    }
  ]
};
