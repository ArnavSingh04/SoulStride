import type { Objective } from '../../shared/v1';
import { ask, option } from '../choices';

export const counting:Objective = {
  id:'japji.22', order:22, passageId:'japji.22',
  lineIds:['jp.200','jp.201','jp.202','jp.203','jp.204'],
  author:'Guru Nanak Dev Ji', ang:5, prerequisites:['japji.21'],
  quote:`ਪਾਤਾਲਾ ਪਾਤਾਲ ਲਖ ਆਗਾਸਾ ਆਗਾਸ ॥
ਓੜਕ ਓੜਕ ਭਾਲਿ ਥਕੇ ਵੇਦ ਕਹਨਿ ਇਕ ਵਾਤ ॥
ਸਹਸ ਅਠਾਰਹ ਕਹਨਿ ਕਤੇਬਾ ਅਸੁਲੂ ਇਕੁ ਧਾਤੁ ॥
ਲੇਖਾ ਹੋਇ ਤ ਲਿਖੀਐ ਲੇਖੈ ਹੋਇ ਵਿਣਾਸੁ ॥
ਨਾਨਕ ਵਡਾ ਆਖੀਐ ਆਪੇ ਜਾਣੈ ਆਪੁ ॥੨੨॥`,
  variants:[
    {
      stage:'child', locale:'en',
      title:'Another sheet of blue',
      goal:'Hear how repeated words make the picture grow.',
      misconception:'The edge of my picture is the end of the sky.',
      scene:'You colour the sky right up to the edge of the page. You tape a second sheet above it. Your friend asks for another sheet underneath.',
      explanation:'Guru Nanak Dev Ji pictures worlds below worlds and skies above skies. People get tired looking for the end. Try reading the first line slowly, first looking down and then up.',
      exercises:[
        ask('words','Which words go on your top sheet?','skies',
          option('skies','ਆਗਾਸਾ ਆਗਾਸ','More sky above sky! Hear the sound come back.'),
          option('below','ਪਾਤਾਲਾ ਪਾਤਾਲ','These take you down. Save them for the sheet underneath.')),
        ask('reading','Your blue pencil runs out. What has reached an end?','pencil',
          option('sky','The last sky in the pauri.','The page has an edge. Did the seekers find an edge to creation?'),
          option('pencil','My pencil. I can still imagine more sky.','You ran out of a way to draw. The seekers get tired too.'))
      ],
      recall:ask('recall','A tower of blocks reaches your chin. Which pair takes the picture down instead of up?','below',
        option('below','ਪਾਤਾਲਾ ਪਾਤਾਲ','One world below another opens the first line.'),
        option('skies','ਆਗਾਸਾ ਆਗਾਸ','That pair takes your eyes up towards the skies.')),
      reflection:'What would you draw if you had one more sheet?'
    },
    {
      stage:'child', locale:'hi',
      title:'नीला रंग और एक काग़ज़',
      goal:'सुनो, शब्द दोहराने से तस्वीर कैसे बढ़ती है।',
      misconception:'मेरी तस्वीर के किनारे पर आसमान ख़त्म होता है।',
      scene:'तुमने काग़ज़ के किनारे तक आसमान रंग दिया। ऊपर एक और काग़ज़ चिपकाया। दोस्त नीचे लगाने के लिए भी एक काग़ज़ माँग रहा है।',
      explanation:'गुरु नानक देव जी पाताल के नीचे पाताल और आसमान के ऊपर आसमान दिखाते हैं। अंत ढूँढ़ते लोग थक जाते हैं। पहली पंक्ति धीरे पढ़ो। पहले नीचे देखो फिर ऊपर।',
      exercises:[
        ask('words','ऊपर वाले काग़ज़ पर कौन से शब्द रखोगे?','skies',
          option('below','ਪਾਤਾਲਾ ਪਾਤਾਲ','ये नीचे ले जाते हैं। इन्हें नीचे वाले काग़ज़ के लिए रखो।'),
          option('skies','ਆਗਾਸਾ ਆਗਾਸ','आसमान के ऊपर आसमान! सुनो आवाज़ फिर आई।')),
        ask('reading','नीली पेंसिल घिस गई। किसका अंत आ गया?','pencil',
          option('pencil','पेंसिल का। और आसमान तो सोच सकते हैं।','रंगने की चीज़ ख़त्म हुई। खोजने वाले भी थक जाते हैं।'),
          option('sky','पौड़ी के आख़िरी आसमान का।','काग़ज़ का किनारा है। क्या खोजने वालों को सृष्टि का किनारा मिला?'))
      ],
      recall:ask('recall','खिलौनों की मीनार तुम्हारी ठुड्डी तक पहुँची। कौन सी जोड़ी ऊपर की जगह नीचे ले जाती है?','below',
        option('skies','ਆਗਾਸਾ ਆਗਾਸ','यह जोड़ी आसमान की ओर नज़र उठाती है।'),
        option('below','ਪਾਤਾਲਾ ਪਾਤਾਲ','पहली पंक्ति की शुरुआत पाताल के नीचे पाताल से होती है।')),
      reflection:'एक और काग़ज़ मिले तो क्या बनाओगे?'
    },
    {
      stage:'child', locale:'pa',
      title:'ਨੀਲਾ ਰੰਗ ਤੇ ਇਕ ਹੋਰ ਵਰਕਾ',
      goal:'ਸੁਣ ਸ਼ਬਦ ਦੁਹਰਾਉਣ ਨਾਲ ਚਿੱਤਰ ਕਿਵੇਂ ਵੱਡਾ ਹੁੰਦਾ ਹੈ।',
      misconception:'ਮੇਰੇ ਚਿੱਤਰ ਦੇ ਕੰਢੇ ਉੱਤੇ ਅਸਮਾਨ ਮੁੱਕ ਜਾਂਦਾ ਹੈ।',
      scene:'ਤੂੰ ਵਰਕੇ ਦੇ ਕੰਢੇ ਤੱਕ ਅਸਮਾਨ ਰੰਗ ਦਿੱਤਾ। ਉੱਪਰ ਇਕ ਹੋਰ ਵਰਕਾ ਜੋੜਿਆ। ਦੋਸਤ ਹੇਠਾਂ ਜੋੜਨ ਲਈ ਵੀ ਇਕ ਵਰਕਾ ਮੰਗ ਰਿਹਾ ਹੈ।',
      explanation:'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪਾਤਾਲ ਹੇਠ ਪਾਤਾਲ ਤੇ ਅਸਮਾਨ ਉੱਤੇ ਅਸਮਾਨ ਵਿਖਾਉਂਦੇ ਹਨ। ਅੰਤ ਲੱਭਦੇ ਲੋਕ ਥੱਕ ਜਾਂਦੇ ਹਨ। ਪਹਿਲੀ ਤੁਕ ਹੌਲੀ ਹੌਲੀ ਪੜ੍ਹ। ਪਹਿਲਾਂ ਹੇਠਾਂ ਵੇਖ ਤੇ ਫੇਰ ਉੱਪਰ।',
      exercises:[
        ask('words','ਉੱਪਰਲੇ ਵਰਕੇ ਉੱਤੇ ਕਿਹੜੇ ਸ਼ਬਦ ਰੱਖੇਂਗਾ?','skies',
          option('skies','ਆਗਾਸਾ ਆਗਾਸ','ਅਸਮਾਨ ਉੱਤੇ ਅਸਮਾਨ! ਸੁਣ ਆਵਾਜ਼ ਫੇਰ ਆਈ।'),
          option('below','ਪਾਤਾਲਾ ਪਾਤਾਲ','ਇਹ ਹੇਠਾਂ ਲੈ ਜਾਂਦੇ ਹਨ। ਹੇਠਲੇ ਵਰਕੇ ਲਈ ਰੱਖ ਲੈ।')),
        ask('reading','ਨੀਲੀ ਪੈਨਸਿਲ ਘਸ ਗਈ। ਕੀ ਮੁੱਕ ਗਿਆ?','pencil',
          option('sky','ਪਉੜੀ ਦਾ ਆਖ਼ਰੀ ਅਸਮਾਨ।','ਵਰਕੇ ਦਾ ਕੰਢਾ ਹੈ। ਕੀ ਲੱਭਣ ਵਾਲਿਆਂ ਨੂੰ ਸ੍ਰਿਸ਼ਟੀ ਦਾ ਕੰਢਾ ਲੱਭਾ?'),
          option('pencil','ਪੈਨਸਿਲ ਮੁੱਕ ਗਈ। ਹੋਰ ਅਸਮਾਨ ਤਾਂ ਚਿਤਵ ਸਕਦੇ ਹਾਂ।','ਰੰਗਣ ਵਾਲੀ ਚੀਜ਼ ਮੁੱਕ ਗਈ। ਲੱਭਣ ਵਾਲੇ ਵੀ ਥੱਕ ਜਾਂਦੇ ਹਨ।'))
      ],
      recall:ask('recall','ਖਿਡੌਣਿਆਂ ਦੀ ਬੁਰਜੀ ਤੇਰੀ ਠੋਡੀ ਤੱਕ ਪਹੁੰਚੀ। ਕਿਹੜੀ ਜੋੜੀ ਉੱਪਰ ਦੀ ਥਾਂ ਹੇਠਾਂ ਲੈ ਜਾਂਦੀ ਹੈ?','below',
        option('below','ਪਾਤਾਲਾ ਪਾਤਾਲ','ਪਹਿਲੀ ਤੁਕ ਪਾਤਾਲ ਹੇਠ ਪਾਤਾਲ ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।'),
        option('skies','ਆਗਾਸਾ ਆਗਾਸ','ਇਹ ਜੋੜੀ ਅਸਮਾਨ ਵੱਲ ਨਜ਼ਰ ਚੁੱਕਦੀ ਹੈ।')),
      reflection:'ਇਕ ਹੋਰ ਵਰਕਾ ਮਿਲੇ ਤਾਂ ਕੀ ਵਾਹੇਂਗਾ?'
    },
    {
      stage:'teen', locale:'en',
      title:'A quiz with no final number',
      goal:'Distinguish a number mentioned in the verse from its conclusion.',
      misconception:'The most precise number must be the final answer.',
      scene:'A quiz asks, “Exactly how many worlds are there according to pauri twenty-two?” The answer sheet says 18,000. You have a chance to edit the question.',
      explanation:'Listen for ਕਹਨਿ, “say”. The pauri mentions the Vedas and then what other scriptures say. Eighteen thousand appears in that telling. Read on to see what happens to the attempt to count.',
      exercises:[
        ask('words','Which words tell us that the number is being reported?','books',
          option('number','ਸਹਸ ਅਠਾਰਹ','That gives the number itself. Look just after it.'),
          option('books','ਕਹਨਿ ਕਤੇਬਾ','These words attribute the saying to texts. This matters when you set the question.')),
        ask('application','Which question can keep the answer 18,000?','mentioned',
          option('mentioned','“What number is mentioned alongside ਕਤੇਬਾ?”','You ask what the text reports and leave the final count open.'),
          option('max','“What is the greatest possible number of worlds?”','A number in one account cannot set the limit.'),
          option('sum','“What total did all the seekers agree on?”','The second line describes a tiring search. It gives no shared total.'))
      ],
      recall:ask('recall','A post crops the verse after the number. What would reading the next line restore?','limit',
        option('new','A bigger number that replaces it.','Look for ਲੇਖਾ. The subject is counting itself.'),
        option('limit','A question about whether a complete account is possible.','The line makes writing it down depend on being able to count it all.')),
      reflection:'What words around a number do you want to check before sharing it?'
    },
    {
      stage:'teen', locale:'hi',
      title:'प्रश्नोत्तरी में आख़िरी गिनती',
      goal:'पौड़ी में आई संख्या और उसके निष्कर्ष में फ़र्क़ देखो।',
      misconception:'जो संख्या सबसे साफ़ लिखी हो वही अंतिम जवाब है।',
      scene:'सवाल है, “बाईसवीं पौड़ी के अनुसार कुल कितने लोक हैं?” जवाब लिखा है अठारह हज़ार। छपने से पहले तुम सवाल बदल सकते हो।',
      explanation:'ਕਹਨਿ यानी “कहते हैं” पर ध्यान दो। वेदों का ज़िक्र है, फिर दूसरे धर्मग्रंथों की बात आती है। अठारह हज़ार उसी में आता है। आगे देखो, गिनने की कोशिश का क्या होता है।',
      exercises:[
        ask('words','कौन से शब्द बताते हैं कि संख्या किसके हवाले से आई?','books',
          option('books','ਕਹਨਿ ਕਤੇਬਾ','यहाँ ग्रंथों के कहने का ज़िक्र है। सवाल बनाते समय इसका ध्यान रखो।'),
          option('number','ਸਹਸ ਅਠਾਰਹ','यह संख्या है। इसके ठीक बाद देखो।')),
        ask('application','किस सवाल का जवाब अठारह हज़ार रख सकते हो?','mentioned',
          option('sum','“सब खोजी किस गिनती पर सहमत हुए?”','दूसरी पंक्ति में खोजते हुए थकने की बात है। कोई साझी गिनती नहीं।'),
          option('mentioned','“ਕਤੇਬਾ के साथ कौन सी संख्या आई है?”','तुमने ग्रंथों के हवाले से आई संख्या पूछी। कुल गिनती खुली रही।'),
          option('max','“ज़्यादा से ज़्यादा कितने लोक हो सकते हैं?”','एक जगह कही संख्या से हद तय नहीं होती।'))
      ],
      recall:ask('recall','किसी पोस्ट में संख्या के बाद की बात कट गई। अगली पंक्ति पढ़ने से क्या वापस मिलेगा?','limit',
        option('limit','यह सवाल कि क्या पूरा हिसाब लग सकता है।','लिख पाना इस पर टिका है कि सब गिन सकें।'),
        option('new','पहली की जगह एक और बड़ी संख्या।','ਲੇਖਾ देखो। बात गिनती करने की है।')),
      reflection:'कोई आँकड़ा आगे भेजने से पहले उसके आसपास के कौन से शब्द जाँचोगे?'
    },
    {
      stage:'teen', locale:'pa',
      title:'ਸਵਾਲ ਜਵਾਬ ਵਿਚ ਅਖ਼ੀਰਲੀ ਗਿਣਤੀ',
      goal:'ਪਉੜੀ ਵਿਚ ਆਈ ਗਿਣਤੀ ਤੇ ਉਹਦੇ ਸਿੱਟੇ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।',
      misconception:'ਜਿਹੜੀ ਗਿਣਤੀ ਸਭ ਤੋਂ ਸਾਫ਼ ਲਿਖੀ ਹੋਵੇ ਉਹੀ ਅਖ਼ੀਰਲਾ ਜਵਾਬ ਹੈ।',
      scene:'ਸਵਾਲ ਹੈ, “ਬਾਈਵੀਂ ਪਉੜੀ ਮੁਤਾਬਕ ਕੁੱਲ ਕਿੰਨੇ ਜਹਾਨ ਹਨ?” ਜਵਾਬ ਲਿਖਿਆ ਹੈ ਅਠਾਰਾਂ ਹਜ਼ਾਰ। ਛਪਣ ਤੋਂ ਪਹਿਲਾਂ ਤੂੰ ਸਵਾਲ ਬਦਲ ਸਕਦਾ ਹੈਂ।',
      explanation:'ਕਹਨਿ ਭਾਵ “ਆਖਦੇ ਹਨ” ਵੱਲ ਧਿਆਨ ਦੇ। ਵੇਦਾਂ ਦਾ ਜ਼ਿਕਰ ਹੈ, ਫੇਰ ਹੋਰ ਧਰਮ ਗ੍ਰੰਥਾਂ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ। ਅਠਾਰਾਂ ਹਜ਼ਾਰ ਉਸੇ ਵਿਚ ਆਉਂਦਾ ਹੈ। ਅੱਗੇ ਵੇਖ ਗਿਣਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਦਾ ਕੀ ਬਣਦਾ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਦੱਸਦੇ ਹਨ ਕਿ ਗਿਣਤੀ ਕਿਹਦੇ ਹਵਾਲੇ ਨਾਲ ਆਈ?','books',
          option('number','ਸਹਸ ਅਠਾਰਹ','ਇਹ ਗਿਣਤੀ ਹੈ। ਐਨ ਅੱਗੇ ਵੇਖ।'),
          option('books','ਕਹਨਿ ਕਤੇਬਾ','ਇੱਥੇ ਗ੍ਰੰਥਾਂ ਦੇ ਆਖਣ ਦਾ ਜ਼ਿਕਰ ਹੈ। ਸਵਾਲ ਬਣਾਉਂਦਿਆਂ ਇਹਦਾ ਖ਼ਿਆਲ ਰੱਖ।')),
        ask('application','ਕਿਹੜੇ ਸਵਾਲ ਦਾ ਜਵਾਬ ਅਠਾਰਾਂ ਹਜ਼ਾਰ ਰੱਖ ਸਕਦਾ ਹੈਂ?','mentioned',
          option('max','“ਵੱਧ ਤੋਂ ਵੱਧ ਕਿੰਨੇ ਜਹਾਨ ਹੋ ਸਕਦੇ ਹਨ?”','ਇਕ ਥਾਂ ਦੱਸੀ ਗਿਣਤੀ ਨਾਲ ਹੱਦ ਨਹੀਂ ਮਿਥੀ ਜਾਂਦੀ।'),
          option('sum','“ਸਾਰੇ ਖੋਜੀ ਕਿਹੜੀ ਗਿਣਤੀ ਉੱਤੇ ਸਹਿਮਤ ਹੋਏ?”','ਦੂਜੀ ਤੁਕ ਵਿਚ ਭਾਲ ਕਰਦਿਆਂ ਥੱਕਣ ਦੀ ਗੱਲ ਹੈ। ਸਾਂਝੀ ਗਿਣਤੀ ਨਹੀਂ ਦਿੱਤੀ।'),
          option('mentioned','“ਕਤੇਬਾ ਨਾਲ ਕਿਹੜੀ ਗਿਣਤੀ ਆਈ ਹੈ?”','ਤੂੰ ਗ੍ਰੰਥਾਂ ਦੇ ਹਵਾਲੇ ਨਾਲ ਆਈ ਗਿਣਤੀ ਪੁੱਛੀ। ਕੁੱਲ ਗਿਣਤੀ ਖੁੱਲ੍ਹੀ ਰਹੀ।'))
      ],
      recall:ask('recall','ਕਿਸੇ ਪੋਸਟ ਵਿਚ ਗਿਣਤੀ ਮਗਰੋਂ ਗੱਲ ਕੱਟ ਦਿੱਤੀ। ਅਗਲੀ ਤੁਕ ਪੜ੍ਹਿਆਂ ਕੀ ਮੁੜ ਮਿਲੇਗਾ?','limit',
        option('new','ਪਹਿਲੀ ਦੀ ਥਾਂ ਇਕ ਹੋਰ ਵੱਡੀ ਗਿਣਤੀ।','ਲੇਖਾ ਵੇਖ। ਗੱਲ ਗਿਣਤੀ ਕਰਨ ਦੀ ਹੈ।'),
        option('limit','ਇਹ ਸਵਾਲ ਕਿ ਕੀ ਪੂਰਾ ਲੇਖਾ ਹੋ ਸਕਦਾ ਹੈ।','ਲਿਖ ਸਕਣਾ ਇਸ ਉੱਤੇ ਨਿਰਭਰ ਹੈ ਕਿ ਸਾਰਾ ਕੁਝ ਗਿਣ ਸਕੀਏ।')),
      reflection:'ਕੋਈ ਅੰਕੜਾ ਅੱਗੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਉਹਦੇ ਆਲੇ ਦੁਆਲੇ ਕਿਹੜੇ ਸ਼ਬਦ ਵੇਖੇਂਗਾ?'
    },
    {
      stage:'young', locale:'en',
      title:'When the gates open',
      goal:'Read the condition that comes before writing a complete account.',
      misconception:'A finished record means the search is finished too.',
      scene:'You have directions to 86 stalls on the main lane of the fair. Families start arriving. The organisers ask if your map covers the whole fair. A second gate has just opened behind the stage.',
      explanation:'Pauri twenty-two moves from seekers growing weary to the possibility of writing everything down. Listen to ਲੇਖਾ ਹੋਇ ਤ, “if there can be an account, then…”. The closing line leaves full self-knowledge with the One.',
      exercises:[
        ask('reading','Which comes first in the fourth line?','condition',
          option('condition','The possibility of a complete reckoning.','Only then comes ਲਿਖੀਐ, the act of writing.'),
          option('writing','The instruction to write it all down.','Read the words before ਲਿਖੀਐ. What would have to be possible?')),
        ask('application','What can you tell the organisers?','recorded',
          option('none','“I can’t give anyone directions yet.”','You know where 86 stalls are. Those directions can already help.'),
          option('recorded','“I can guide people along the main lane. Who can check the new gate?”','That tells them where the map works and what you still need to check.'),
          option('all','“All 86 are on here. That must be the whole fair.”','You counted the stalls on one lane. What lies behind the stage?'))
      ],
      recall:ask('recall','A library finishes its catalogue. What echoes ਭਾਲਿ ਥਕੇ most closely?','search',
        option('search','Seekers reach the limits of their search.','The effort can run out before creation does.'),
        option('end','Everything that exists has been listed.','Even a full catalogue covers only that collection.')),
      reflection:'When has naming a limit made your work more useful?'
    },
    {
      stage:'young', locale:'hi',
      title:'दूसरा फाटक खुला',
      goal:'पूरा ब्योरा लिखने से पहले की शर्त पहचानें।',
      misconception:'सूची पूरी होने से खोज भी पूरी हो जाती है।',
      scene:'आपके नक्शे पर मेले की मुख्य गली की 86 दुकानें हैं। परिवार आने लगे हैं। आयोजक पूछते हैं कि क्या नक्शे में पूरा मेला है। अभी मंच के पीछे दूसरा फाटक खुला है।',
      explanation:'बाईसवीं पौड़ी खोजते हुए थकने से पूरा ब्योरा लिख पाने तक जाती है। ਲੇਖਾ ਹੋਇ ਤ में शर्त सुनें, अगर हिसाब लग सके तब…। अंत में अपने आप को पूरी तरह जानना करतार के पास है।',
      exercises:[
        ask('reading','चौथी पंक्ति में पहले क्या आता है?','condition',
          option('writing','सब कुछ लिखने का निर्देश।','ਲਿਖੀਐ से पहले पढ़ें। क्या संभव होना चाहिए?'),
          option('condition','पूरा हिसाब लग सकने की बात।','इसके बाद ਲਿਖੀਐ यानी लिखने की बात आती है।')),
        ask('application','आयोजकों को क्या जवाब देंगे?','recorded',
          option('recorded','“मुख्य गली का रास्ता बता सकता हूँ। नया फाटक कौन देख आएगा?”','आपने बताया कि नक्शा कहाँ काम आएगा और क्या जाँचना बाक़ी है।'),
          option('all','“सभी 86 दुकानें हैं। पूरा मेला यही होगा।”','एक गली की दुकानें गिनी हैं। मंच के पीछे क्या है?'),
          option('none','“अभी किसी को रास्ता नहीं बता सकते।”','86 दुकानों का पता है। इतनी जानकारी भी काम आएगी।'))
      ],
      recall:ask('recall','पुस्तकालय की सूची पूरी हुई। ਭਾਲਿ ਥਕੇ से किस बात की गूँज मिलती है?','search',
        option('end','जो भी है सब सूची में आ गया।','पूरी सूची भी उसी पुस्तकालय के संग्रह की है।'),
        option('search','खोजी अपनी खोज की सीमा तक पहुंचे।','सृष्टि का अंत मिलने से पहले ताक़त चुक सकती है।')),
      reflection:'सीमा बता देने से आपका काम कब ज़्यादा उपयोगी हुआ?'
    },
    {
      stage:'young', locale:'pa',
      title:'ਦੂਜਾ ਫਾਟਕ ਖੁੱਲ੍ਹਿਆ',
      goal:'ਪੂਰਾ ਵੇਰਵਾ ਲਿਖਣ ਤੋਂ ਪਹਿਲਾਂ ਦੀ ਸ਼ਰਤ ਪਛਾਣੋ।',
      misconception:'ਸੂਚੀ ਪੂਰੀ ਹੋਣ ਨਾਲ ਖੋਜ ਵੀ ਪੂਰੀ ਹੋ ਜਾਂਦੀ ਹੈ।',
      scene:'ਤੁਹਾਡੇ ਨਕਸ਼ੇ ਉੱਤੇ ਮੇਲੇ ਦੀ ਮੁੱਖ ਗਲੀ ਦੀਆਂ 86 ਦੁਕਾਨਾਂ ਹਨ। ਪਰਿਵਾਰ ਆਉਣ ਲੱਗ ਪਏ ਹਨ। ਪ੍ਰਬੰਧਕ ਪੁੱਛਦੇ ਹਨ ਕਿ ਕੀ ਨਕਸ਼ੇ ਵਿਚ ਪੂਰਾ ਮੇਲਾ ਹੈ। ਹੁਣੇ ਮੰਚ ਪਿੱਛੇ ਦੂਜਾ ਫਾਟਕ ਖੁੱਲ੍ਹਿਆ ਹੈ।',
      explanation:'ਬਾਈਵੀਂ ਪਉੜੀ ਭਾਲ ਕਰਦਿਆਂ ਥੱਕਣ ਤੋਂ ਪੂਰਾ ਵੇਰਵਾ ਲਿਖ ਸਕਣ ਤੱਕ ਆਉਂਦੀ ਹੈ। ਲੇਖਾ ਹੋਇ ਤ ਵਿਚ ਸ਼ਰਤ ਸੁਣੋ, ਜੇ ਲੇਖਾ ਹੋ ਸਕੇ ਤਾਂ…। ਅੰਤ ਵਿਚ ਕਰਤਾਰ ਆਪ ਹੀ ਆਪਣੇ ਆਪ ਨੂੰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਜਾਣਦਾ ਹੈ।',
      exercises:[
        ask('reading','ਚੌਥੀ ਤੁਕ ਵਿਚ ਪਹਿਲਾਂ ਕੀ ਆਉਂਦਾ ਹੈ?','condition',
          option('condition','ਪੂਰਾ ਲੇਖਾ ਹੋ ਸਕਣ ਦੀ ਗੱਲ।','ਇਸ ਮਗਰੋਂ ਲਿਖੀਐ ਭਾਵ ਲਿਖਣ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।'),
          option('writing','ਸਭ ਕੁਝ ਲਿਖਣ ਦੀ ਹਦਾਇਤ।','ਲਿਖੀਐ ਤੋਂ ਪਹਿਲਾਂ ਪੜ੍ਹੋ। ਕੀ ਸੰਭਵ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?')),
        ask('application','ਪ੍ਰਬੰਧਕਾਂ ਨੂੰ ਕੀ ਜਵਾਬ ਦਿਓਗੇ?','recorded',
          option('none','“ਅਜੇ ਕਿਸੇ ਨੂੰ ਰਾਹ ਨਹੀਂ ਦੱਸ ਸਕਦੇ।”','86 ਦੁਕਾਨਾਂ ਦਾ ਪਤਾ ਹੈ। ਏਨੀ ਜਾਣਕਾਰੀ ਵੀ ਕੰਮ ਆਵੇਗੀ।'),
          option('all','“ਸਾਰੀਆਂ 86 ਦੁਕਾਨਾਂ ਹਨ। ਪੂਰਾ ਮੇਲਾ ਇਹੀ ਹੋਣਾ ਹੈ।”','ਇੱਕ ਗਲੀ ਦੀਆਂ ਦੁਕਾਨਾਂ ਗਿਣੀਆਂ ਹਨ। ਮੰਚ ਪਿੱਛੇ ਕੀ ਹੈ?'),
          option('recorded','“ਮੁੱਖ ਗਲੀ ਦਾ ਰਾਹ ਦੱਸ ਸਕਦੇ ਹਾਂ। ਨਵਾਂ ਫਾਟਕ ਕੌਣ ਵੇਖ ਆਵੇਗਾ?”','ਤੁਸੀਂ ਦੱਸਿਆ ਕਿ ਨਕਸ਼ਾ ਕਿੱਥੇ ਕੰਮ ਆਵੇਗਾ ਤੇ ਕੀ ਵੇਖਣਾ ਬਾਕੀ ਹੈ।'))
      ],
      recall:ask('recall','ਲਾਇਬ੍ਰੇਰੀ ਦੀ ਸੂਚੀ ਪੂਰੀ ਹੋਈ। ਭਾਲਿ ਥਕੇ ਤੋਂ ਕਿਹੜੀ ਗੱਲ ਚੇਤੇ ਆਉਂਦੀ ਹੈ?','search',
        option('search','ਖੋਜੀ ਆਪਣੀ ਭਾਲ ਦੀ ਹੱਦ ਤੱਕ ਪਹੁੰਚੇ।','ਸ੍ਰਿਸ਼ਟੀ ਦਾ ਅੰਤ ਲੱਭਣ ਤੋਂ ਪਹਿਲਾਂ ਤਾਕਤ ਮੁੱਕ ਸਕਦੀ ਹੈ।'),
        option('end','ਜੋ ਕੁਝ ਵੀ ਹੈ ਸਭ ਸੂਚੀ ਵਿਚ ਆ ਗਿਆ।','ਪੂਰੀ ਸੂਚੀ ਵੀ ਉਸੇ ਲਾਇਬ੍ਰੇਰੀ ਦੇ ਸੰਗ੍ਰਹਿ ਦੀ ਹੈ।')),
      reflection:'ਹੱਦ ਦੱਸਣ ਨਾਲ ਤੁਹਾਡਾ ਕੰਮ ਕਦੋਂ ਵੱਧ ਲਾਹੇਵੰਦ ਹੋਇਆ?'
    },
    {
      stage:'adult', locale:'en',
      title:'Two voices at the close',
      goal:'Distinguish what we can say from who knows the full measure.',
      misconception:'Calling the One great means we have measured that greatness.',
      scene:'You are planning a shared reading. One voice will read the words about what we say. The group will answer with the words about who knows. Find the change in the last line.',
      explanation:'After worlds beyond worlds and a reckoning that fails, Guru Nanak Dev Ji still makes room for praise. We can speak of the One as great. The One alone knows the full measure of that greatness.',
      exercises:[
        ask('words','Which words belong to the group’s answer?','self',
          option('great','ਵਡਾ ਆਖੀਐ','This is the first voice, speaking of greatness.'),
          option('self','ਆਪੇ ਜਾਣੈ ਆਪੁ','The focus turns to the One knowing the One.')),
        ask('reading','Why keep both voices?','together',
          option('together','Praise remains possible even where a complete account fails.','The first voice praises. The second keeps the first from claiming too much.'),
          option('silence','The second cancels the first so nothing should be said.','Notice the invitation to speak in ਆਖੀਐ.'))
      ],
      recall:ask('recall','A child asks, “How big is great?” Which earlier image could open that conversation?','seekers',
        option('label','A final tally that everyone signed.','The line about an account questions whether that tally is possible.'),
        option('seekers','People growing weary looking for an edge.','ਭਾਲਿ ਥਕੇ helps us hear why the ending offers praise without a measurement.')),
      reflection:'Where would you pause when reading the last line with others?'
    },
    {
      stage:'adult', locale:'hi',
      title:'अंत में दो आवाज़ें',
      goal:'हम क्या कहें और पूरा कौन जाने, इन दोनों को अलग पहचानें।',
      misconception:'करतार को बड़ा कहने से हमने उसकी बड़ाई माप ली।',
      scene:'आप मिलकर पाठ की तैयारी कर रहे हैं। एक आवाज़ पढ़ेगी कि हम क्या कहें। फिर सभी पढ़ेंगे कि कौन जानता है। आख़िरी पंक्ति में मोड़ ढूँढ़ें।',
      explanation:'लोकों के आगे और लोक, फिर हिसाब लगाने की सीमा। इसके बाद भी गुरु नानक देव जी स्तुति को जगह देते हैं। हम करतार को महान कह सकते हैं। उसकी महानता का पूरा पता उसे ख़ुद है।',
      exercises:[
        ask('words','कौन से शब्द सबके जवाब में आएँगे?','self',
          option('self','ਆਪੇ ਜਾਣੈ ਆਪੁ','अब ध्यान करतार के ख़ुद को जानने पर है।'),
          option('great','ਵਡਾ ਆਖੀਐ','यह पहली आवाज़ है जो बड़ाई की बात करती है।')),
        ask('reading','दोनों आवाज़ें क्यों रखें?','together',
          option('silence','दूसरी पहली को काटती है इसलिए चुप रहना चाहिए।','ਆਖੀਐ में कहने का बुलावा सुनें।'),
          option('together','पूरा ब्योरा न दे सकें तब भी स्तुति कर सकते हैं।','पहली आवाज़ स्तुति करती है। दूसरी उसे बढ़कर दावा करने से रोकती है।'))
      ],
      recall:ask('recall','बच्चा पूछता है, “महान यानी कितना बड़ा?” पहले का कौन सा चित्र बात शुरू करने में मदद करेगा?','seekers',
        option('seekers','किनारा ढूँढ़ते हुए थकते लोग।','ਭਾਲਿ ਥਕੇ से समझ आता है कि अंत में बिना मापे बड़ाई क्यों है।'),
        option('label','सबके दस्तख़त वाला अंतिम हिसाब।','हिसाब वाली पंक्ति पूछती है कि क्या ऐसा हिसाब हो सकता है।')),
      reflection:'मिलकर आख़िरी पंक्ति पढ़ते वक़्त आप कहाँ ठहरेंगे?'
    },
    {
      stage:'adult', locale:'pa',
      title:'ਅੰਤ ਵਿਚ ਦੋ ਆਵਾਜ਼ਾਂ',
      goal:'ਅਸੀਂ ਕੀ ਆਖੀਏ ਤੇ ਪੂਰਾ ਕੌਣ ਜਾਣੇ, ਇਹ ਦੋਵੇਂ ਗੱਲਾਂ ਵੱਖ ਪਛਾਣੋ।',
      misconception:'ਕਰਤਾਰ ਨੂੰ ਵੱਡਾ ਆਖ ਕੇ ਅਸੀਂ ਉਹਦੀ ਵਡਿਆਈ ਮਿਣ ਲਈ।',
      scene:'ਤੁਸੀਂ ਰਲ ਕੇ ਪਾਠ ਦੀ ਤਿਆਰੀ ਕਰ ਰਹੇ ਹੋ। ਇਕ ਆਵਾਜ਼ ਪੜ੍ਹੇਗੀ ਕਿ ਅਸੀਂ ਕੀ ਆਖੀਏ। ਫੇਰ ਸਾਰੇ ਪੜ੍ਹਨਗੇ ਕਿ ਕੌਣ ਜਾਣਦਾ ਹੈ। ਆਖ਼ਰੀ ਤੁਕ ਵਿਚ ਮੋੜ ਲੱਭੋ।',
      explanation:'ਜਹਾਨਾਂ ਤੋਂ ਅੱਗੇ ਹੋਰ ਜਹਾਨ, ਫੇਰ ਲੇਖਾ ਕਰਨ ਦੀ ਹੱਦ। ਇਸ ਮਗਰੋਂ ਵੀ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਸਿਫ਼ਤ ਨੂੰ ਥਾਂ ਦਿੰਦੇ ਹਨ। ਅਸੀਂ ਕਰਤਾਰ ਨੂੰ ਵੱਡਾ ਆਖ ਸਕਦੇ ਹਾਂ। ਉਹਦੀ ਵਡਿਆਈ ਦਾ ਪੂਰਾ ਪਤਾ ਉਹਨੂੰ ਆਪ ਹੈ।',
      exercises:[
        ask('words','ਕਿਹੜੇ ਸ਼ਬਦ ਸਾਰਿਆਂ ਦੇ ਜਵਾਬ ਵਿਚ ਆਉਣਗੇ?','self',
          option('great','ਵਡਾ ਆਖੀਐ','ਇਹ ਪਹਿਲੀ ਆਵਾਜ਼ ਹੈ ਜੋ ਵਡਿਆਈ ਦੀ ਗੱਲ ਕਰਦੀ ਹੈ।'),
          option('self','ਆਪੇ ਜਾਣੈ ਆਪੁ','ਹੁਣ ਧਿਆਨ ਕਰਤਾਰ ਦੇ ਆਪਣੇ ਆਪ ਨੂੰ ਜਾਣਨ ਵੱਲ ਹੈ।')),
        ask('reading','ਦੋਵੇਂ ਆਵਾਜ਼ਾਂ ਕਿਉਂ ਰੱਖੀਏ?','together',
          option('together','ਪੂਰਾ ਵੇਰਵਾ ਨਾ ਦੇ ਸਕੀਏ ਤਾਂ ਵੀ ਸਿਫ਼ਤ ਕਰ ਸਕਦੇ ਹਾਂ।','ਪਹਿਲੀ ਆਵਾਜ਼ ਸਿਫ਼ਤ ਕਰਦੀ ਹੈ। ਦੂਜੀ ਉਹਨੂੰ ਵੱਧ ਦਾਅਵਾ ਕਰਨ ਤੋਂ ਰੋਕਦੀ ਹੈ।'),
          option('silence','ਦੂਜੀ ਪਹਿਲੀ ਨੂੰ ਕੱਟਦੀ ਹੈ ਇਸ ਲਈ ਚੁੱਪ ਰਹਿਣਾ ਚਾਹੀਦਾ ਹੈ।','ਆਖੀਐ ਵਿਚ ਆਖਣ ਦਾ ਸੱਦਾ ਸੁਣੋ।'))
      ],
      recall:ask('recall','ਬੱਚਾ ਪੁੱਛਦਾ ਹੈ, “ਵੱਡਾ ਭਾਵ ਕਿੱਡਾ ਵੱਡਾ?” ਪਹਿਲਾਂ ਆਇਆ ਕਿਹੜਾ ਚਿੱਤਰ ਗੱਲ ਤੋਰਨ ਵਿਚ ਮਦਦ ਕਰੇਗਾ?','seekers',
        option('label','ਸਾਰਿਆਂ ਦੇ ਦਸਤਖ਼ਤਾਂ ਵਾਲਾ ਅਖ਼ੀਰਲਾ ਲੇਖਾ।','ਲੇਖੇ ਵਾਲੀ ਤੁਕ ਪੁੱਛਦੀ ਹੈ ਕਿ ਅਜਿਹਾ ਲੇਖਾ ਹੋ ਵੀ ਸਕਦਾ ਹੈ?'),
        option('seekers','ਕੰਢਾ ਲੱਭਦੇ ਥੱਕਦੇ ਲੋਕ।','ਭਾਲਿ ਥਕੇ ਤੋਂ ਸਮਝ ਆਉਂਦੀ ਹੈ ਕਿ ਅੰਤ ਵਿਚ ਬਿਨਾਂ ਮਿਣੇ ਵਡਿਆਈ ਕਿਉਂ ਹੈ।')),
      reflection:'ਰਲ ਕੇ ਆਖ਼ਰੀ ਤੁਕ ਪੜ੍ਹਦਿਆਂ ਤੁਸੀਂ ਕਿੱਥੇ ਠਹਿਰੋਗੇ?'
    }
  ]
};
