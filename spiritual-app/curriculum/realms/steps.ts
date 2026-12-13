import type { Objective } from '../../shared/v1';
import { study } from '../creation/study';

export const steps:Objective = {
  id:'japji.32', order:32, passageId:'japji.32',
  lineIds:['jp.312','jp.313','jp.314','jp.315','jp.316'],
  author:'Guru Nanak Dev Ji', ang:7, prerequisites:['japji.31'],
  quote:`ਇਕ ਦੂ ਜੀਭੌ ਲਖ ਹੋਹਿ ਲਖ ਹੋਵਹਿ ਲਖ ਵੀਸ ॥
ਲਖੁ ਲਖੁ ਗੇੜਾ ਆਖੀਅਹਿ ਏਕੁ ਨਾਮੁ ਜਗਦੀਸ ॥
ਏਤੁ ਰਾਹਿ ਪਤਿ ਪਵੜੀਆ ਚੜੀਐ ਹੋਇ ਇਕੀਸ ॥
ਸੁਣਿ ਗਲਾ ਆਕਾਸ ਕੀ ਕੀਟਾ ਆਈ ਰੀਸ ॥
ਨਾਨਕ ਨਦਰੀ ਪਾਈਐ ਕੂੜੀ ਕੂੜੈ ਠੀਸ ॥੩੨॥`,
  variants:[
    ...study({
      stage:'child',
      title:['A whole hall of voices','आवाज़ों से भरा हॉल','ਆਵਾਜ਼ਾਂ ਨਾਲ ਭਰਿਆ ਹਾਲ'],
      goal:['Find what stays one as the voices multiply.','आवाज़ें बढ़ीं तो क्या एक रहा?','ਆਵਾਜ਼ਾਂ ਵਧੀਆਂ ਤਾਂ ਕੀ ਇਕ ਰਿਹਾ?'],
      misconception:['More voices must mean more names.','ज़्यादा आवाज़ें यानी ज़्यादा नाम।','ਵੱਧ ਆਵਾਜ਼ਾਂ ਭਾਵ ਵੱਧ ਨਾਂ।'],
      scene:['You say one word. A friend joins you. Then everyone in the hall says it together. How many different words did you hear?','तुमने एक शब्द बोला। दोस्त भी साथ बोला। फिर पूरे हॉल ने मिलकर वही बोला। कितने अलग शब्द सुने?','ਤੂੰ ਇਕ ਸ਼ਬਦ ਬੋਲਿਆ। ਦੋਸਤ ਵੀ ਨਾਲ ਬੋਲਿਆ। ਫਿਰ ਸਾਰੇ ਹਾਲ ਨੇ ਰਲ ਕੇ ਉਹੀ ਬੋਲਿਆ। ਕਿੰਨੇ ਵੱਖਰੇ ਸ਼ਬਦ ਸੁਣੇ?'],
      explanation:['Guru Nanak Dev Ji imagines one tongue becoming so many tongues. They say the one Name of the Lord of the world again and again. At the end listen for grace, the kindness of the One.','गुरु नानक देव जी कल्पना करते हैं कि एक जीभ से कितनी सारी जीभें बन जाएँ। वे जगत के मालिक का एक नाम बार-बार बोलें। अंत में करतार की मेहर की बात सुनो।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਖ਼ਿਆਲ ਦਿੰਦੇ ਹਨ ਕਿ ਇਕ ਜੀਭ ਤੋਂ ਕਿੰਨੀਆਂ ਸਾਰੀਆਂ ਜੀਭਾਂ ਬਣ ਜਾਣ। ਉਹ ਜਗਤ ਦੇ ਮਾਲਕ ਦਾ ਇਕ ਨਾਮ ਵਾਰ ਵਾਰ ਬੋਲਣ। ਅੰਤ ਵਿਚ ਕਰਤਾਰ ਦੀ ਮਿਹਰ ਦੀ ਗੱਲ ਸੁਣ।'],
      words:[['Which words say one Name?','एक नाम के लिए क्या लिखा है?','ਇਕ ਨਾਮ ਲਈ ਕੀ ਲਿਖਿਆ ਹੈ?'],'one',
        ['many','ਲਖੁ ਲਖੁ',['That tells us how often.','यह कितनी बार की बात है।','ਇਹ ਕਿੰਨੀ ਵਾਰ ਦੀ ਗੱਲ ਹੈ।']],
        ['one','ਏਕੁ ਨਾਮੁ',['ਏਕੁ helps you find it.','ਏਕੁ से पता चला।','ਏਕੁ ਤੋਂ ਪਤਾ ਲੱਗਾ।']]],
      reading:[['What grows in the first picture?','पहली तस्वीर में क्या बढ़ता है?','ਪਹਿਲੀ ਤਸਵੀਰ ਵਿਚ ਕੀ ਵਧਦਾ ਹੈ?'],'tongues',
        ['tongues',['The number of tongues','जीभों की गिनती','ਜੀਭਾਂ ਦੀ ਗਿਣਤੀ'],['Imagine how many voices that could make!','सोचो, कितनी आवाज़ें होंगी!','ਸੋਚ ਕਿੰਨੀਆਂ ਆਵਾਜ਼ਾਂ ਹੋਣਗੀਆਂ!']],
        ['names',['The number of different names','अलग-अलग नामों की गिनती','ਵੱਖੋ ਵੱਖ ਨਾਵਾਂ ਦੀ ਗਿਣਤੀ'],['Listen again for ਏਕੁ.','ਏਕੁ फिर सुनो।','ਏਕੁ ਮੁੜ ਸੁਣ।']]],
      recall:[['A counter clicks each time someone speaks. What can it count?','बोलने पर मशीन टिक करती है। क्या गिन सकती है?','ਬੋਲਣ ਤੇ ਮਸ਼ੀਨ ਟਿੱਕ ਕਰਦੀ ਹੈ। ਕੀ ਗਿਣ ਸਕਦੀ ਹੈ?'],'times',
        ['grace',['How much grace someone gets','कितनी मेहर मिली','ਕਿੰਨੀ ਮਿਹਰ ਮਿਲੀ'],['The kindness of the One makes no click.','मेहर की टिक नहीं होती।','ਮਿਹਰ ਦੀ ਟਿੱਕ ਨਹੀਂ ਹੁੰਦੀ।']],
        ['times',['How many times someone speaks','कितनी बार बोले','ਕਿੰਨੀ ਵਾਰ ਬੋਲੇ'],['It can count the turns.','यह बारियाँ गिन सकती है।','ਇਹ ਵਾਰੀਆਂ ਗਿਣ ਸਕਦੀ ਹੈ।']]],
      reflection:['Which word stands out when you hear many voices together?','कई आवाज़ों में कौन सा शब्द साफ़ सुनाई देता है?','ਕਈ ਆਵਾਜ਼ਾਂ ਵਿਚ ਕਿਹੜਾ ਸ਼ਬਦ ਸਾਫ਼ ਸੁਣਦਾ ਹੈ?']
    }),
    ...study({
      stage:'teen',
      title:['The streak you almost lost','वह दिन जो छूटते-छूटते बचा','ਜਿਸ ਦਿਨ ਨਾਗਾ ਹੋਣ ਲੱਗਾ ਸੀ'],
      goal:['Separate a reminder to practise from a claim about grace.','अभ्यास की याद और मेहर के दावे में फ़र्क़ देखो।','ਅਭਿਆਸ ਦੇ ਚੇਤੇ ਤੇ ਮਿਹਰ ਦੇ ਦਾਅਵੇ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।'],
      misconception:['The longest streak guarantees the most grace.','सबसे ज़्यादा दिन लगातार पढ़ने वाले पर सबसे ज़्यादा मेहर होगी।','ਸਭ ਤੋਂ ਵੱਧ ਦਿਨ ਲਗਾਤਾਰ ਪੜ੍ਹਨ ਵਾਲੇ ਉੱਤੇ ਸਭ ਤੋਂ ਵੱਧ ਮਿਹਰ ਹੋਵੇਗੀ।'],
      scene:['It is late. You nearly forgot your daily reading. Your calendar says thirty days in a row. You feel proud, then catch yourself comparing your number with a friend’s.','देर हो गई। आज का पाठ लगभग भूल गए थे। कैलेंडर में लगातार तीस दिन दिख रहे हैं। ख़ुशी हुई, फिर दोस्त के दिनों से अपनी गिनती मिलाने लगे।','ਦੇਰ ਹੋ ਗਈ। ਅੱਜ ਦਾ ਪਾਠ ਲਗਭਗ ਭੁੱਲ ਹੀ ਗਏ ਸੀ। ਕੈਲੰਡਰ ਵਿਚ ਲਗਾਤਾਰ ਤੀਹ ਦਿਨ ਦਿਸਦੇ ਹਨ। ਖ਼ੁਸ਼ੀ ਹੋਈ, ਫਿਰ ਦੋਸਤ ਦੇ ਦਿਨਾਂ ਨਾਲ ਆਪਣੀ ਗਿਣਤੀ ਮਿਲਾਉਣ ਲੱਗੇ।'],
      explanation:['Guru Nanak Dev Ji imagines enormous numbers of repetitions, then speaks of grace and the emptiness of boasting. A number can remind you to practise. The last line changes what you can claim for it.','गुरु नानक देव जी बहुत बड़ी गिनती में नाम दोहराने की कल्पना के बाद मेहर और खोखली शेख़ी की बात करते हैं। गिनती पाठ की याद दिला सकती है। आख़िरी पंक्ति देखो, इससे क्या दावा कर सकते हो?','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਬਹੁਤ ਵੱਡੀ ਗਿਣਤੀ ਵਿਚ ਨਾਮ ਦੁਹਰਾਉਣ ਦੇ ਖ਼ਿਆਲ ਮਗਰੋਂ ਮਿਹਰ ਤੇ ਫੋਕੀ ਫੜ੍ਹ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਗਿਣਤੀ ਪਾਠ ਚੇਤੇ ਕਰਾ ਸਕਦੀ ਹੈ। ਅਖ਼ੀਰਲੀ ਤੁਕ ਵੇਖੋ, ਇਸ ਤੋਂ ਕੀ ਦਾਅਵਾ ਕਰ ਸਕਦੇ ਹੋ?'],
      words:[['Which word points to grace?','मेहर की ओर कौन सा शब्द इशारा करता है?','ਮਿਹਰ ਵੱਲ ਕਿਹੜਾ ਸ਼ਬਦ ਇਸ਼ਾਰਾ ਕਰਦਾ ਹੈ?'],'grace',
        ['grace','ਨਦਰੀ',['Look for it near the end.','यह अंत के पास है।','ਇਹ ਅੰਤ ਦੇ ਨੇੜੇ ਹੈ।']],
        ['rounds','ਗੇੜਾ',['This belongs to the picture of repetition.','यह दोहराने की बात है।','ਇਹ ਦੁਹਰਾਉਣ ਦੀ ਗੱਲ ਹੈ।']]],
      application:[['Which note could you put on your calendar?','कैलेंडर पर क्या लिखोगे?','ਕੈਲੰਡਰ ਉੱਤੇ ਕੀ ਲਿਖੋਗੇ?'],'habit',
        ['closer',['“Thirty days proves I’m closer to the One than last month.”','“तीस दिन से साबित है कि पिछले महीने से करतार के ज़्यादा पास हूँ।”','“ਤੀਹ ਦਿਨਾਂ ਤੋਂ ਸਾਬਤ ਹੈ ਕਿ ਪਿਛਲੇ ਮਹੀਨੇ ਨਾਲੋਂ ਕਰਤਾਰ ਦੇ ਵੱਧ ਨੇੜੇ ਹਾਂ।”'],['Regular reading matters. Does the calendar measure closeness?','नियम से पढ़ना मायने रखता है। क्या कैलेंडर नज़दीकी मापता है?','ਨੇਮ ਨਾਲ ਪੜ੍ਹਨਾ ਅਹਿਮ ਹੈ। ਕੀ ਕੈਲੰਡਰ ਨੇੜਤਾ ਮਾਪਦਾ ਹੈ?']],
        ['habit',['“This has helped me make time. Tomorrow I’ll begin earlier.”','“इससे समय निकालने में मदद मिली। कल जल्दी शुरू करूँगा।”','“ਇਸ ਨਾਲ ਸਮਾਂ ਕੱਢਣ ਵਿਚ ਮਦਦ ਮਿਲੀ। ਕੱਲ੍ਹ ਛੇਤੀ ਸ਼ੁਰੂ ਕਰਾਂਗਾ।”'],['You can take pleasure in the habit without ranking anyone.','किसी का दर्जा तय किए बिना भी आदत बनने की ख़ुशी है।','ਕਿਸੇ ਦਾ ਦਰਜਾ ਮਿੱਥੇ ਬਿਨਾਂ ਵੀ ਆਦਤ ਬਣਨ ਦੀ ਖ਼ੁਸ਼ੀ ਹੈ।']]],
      recall:[['A friend misses a day while travelling. What can a blank square tell you?','यात्रा में दोस्त का एक दिन छूटा। ख़ाली खाने से क्या पता चलता है?','ਸਫ਼ਰ ਵਿਚ ਦੋਸਤ ਦਾ ਇਕ ਦਿਨ ਰਹਿ ਗਿਆ। ਖ਼ਾਲੀ ਖ਼ਾਨੇ ਤੋਂ ਕੀ ਪਤਾ ਲੱਗਦਾ ਹੈ?'],'record',
        ['record',['No entry was made.','कोई निशान नहीं लगा।','ਕੋਈ ਨਿਸ਼ਾਨ ਨਹੀਂ ਲੱਗਾ।'],['That is what the page records.','पन्ना इतना ही बताता है।','ਸਫ਼ਾ ਏਨਾ ਹੀ ਦੱਸਦਾ ਹੈ।']],
        ['less',['Less grace that day.','उस दिन कम मेहर हुई।','ਉਸ ਦਿਨ ਘੱਟ ਮਿਹਰ ਹੋਈ।'],['ਨਦਰੀ asks us to look beyond a tally.','ਨਦਰੀ गिनती से आगे ले जाता है।','ਨਦਰੀ ਗਿਣਤੀ ਤੋਂ ਅੱਗੇ ਲੈ ਜਾਂਦਾ ਹੈ।']]],
      reflection:['What would make a reminder useful on a busy day?','व्यस्त दिन में पाठ की याद कैसे आए तो अच्छा लगेगा?','ਰੁਝੇਵੇਂ ਵਾਲੇ ਦਿਨ ਕਿਹੋ ਜਿਹਾ ਚੇਤਾ ਕੰਮ ਆਵੇਗਾ?']
    }),
    ...study({
      stage:'young',
      title:['From a staircase to the sky','सीढ़ियों से आकाश तक','ਪਉੜੀਆਂ ਤੋਂ ਅਸਮਾਨ ਤੱਕ'],
      goal:['Trace a change of scale without turning the images into a formula.','चित्रों में बदलता पैमाना समझें।','ਤਸਵੀਰਾਂ ਵਿਚ ਬਦਲਦਾ ਪੈਮਾਨਾ ਸਮਝੋ।'],
      misconception:['The image of steps gives the exact number of repetitions needed.','सीढ़ियों से पता चलता है कि ठीक कितनी बार नाम लेना है।','ਪਉੜੀਆਂ ਤੋਂ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਠੀਕ ਕਿੰਨੀ ਵਾਰ ਨਾਮ ਲੈਣਾ ਹੈ।'],
      scene:['You sketch a staircase in your notes. Before numbering the steps you notice a tiny creature and a vast sky in the next line.','कापी में सीढ़ियाँ बनाईं। अंक लिखने ही वाले थे कि अगली पंक्ति में छोटा सा कीड़ा और विशाल आकाश दिखे।','ਕਾਪੀ ਵਿਚ ਪਉੜੀਆਂ ਬਣਾਈਆਂ। ਅੰਕ ਲਿਖਣ ਹੀ ਲੱਗੇ ਸੀ ਕਿ ਅਗਲੀ ਤੁਕ ਵਿਚ ਨਿੱਕਾ ਜਿਹਾ ਕੀੜਾ ਤੇ ਵਿਸ਼ਾਲ ਅਸਮਾਨ ਦਿੱਸੇ।'],
      explanation:['Guru Nanak Dev Ji moves from many tongues to an ascent, then to tiny creatures hearing of the sky. The closing contrast between grace and boasting asks us to reconsider how far counting can take us.','गुरु नानक देव जी अनगिनत जीभों से चढ़ाई तक, फिर आकाश की बातें सुनते कीड़ों तक ले जाते हैं। अंत में मेहर और शेख़ी का अंतर गिनती की सीमा पर फिर सोचने को कहता है।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਬੇਅੰਤ ਜੀਭਾਂ ਤੋਂ ਚੜ੍ਹਾਈ ਤੱਕ, ਫਿਰ ਅਸਮਾਨ ਦੀਆਂ ਗੱਲਾਂ ਸੁਣਦੇ ਕੀੜਿਆਂ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ। ਅੰਤ ਵਿਚ ਮਿਹਰ ਤੇ ਫੜ੍ਹ ਦਾ ਫ਼ਰਕ ਗਿਣਤੀ ਦੀ ਹੱਦ ਬਾਰੇ ਮੁੜ ਸੋਚਣ ਲਈ ਆਖਦਾ ਹੈ।'],
      words:[['Which words put movement into the staircase image?','किन शब्दों से सीढ़ियों पर चढ़ना दिखता है?','ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਤੋਂ ਪਉੜੀਆਂ ਚੜ੍ਹਨਾ ਦਿਸਦਾ ਹੈ?'],'climb',
        ['sky','ਗਲਾ ਆਕਾਸ ਕੀ',['The sky appears in what is heard.','आकाश की बातें सुनी जाती हैं।','ਅਸਮਾਨ ਦੀਆਂ ਗੱਲਾਂ ਸੁਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।']],
        ['climb','ਪਵੜੀਆ ਚੜੀਐ',['The image includes climbing.','यहाँ चढ़ने की बात है।','ਇੱਥੇ ਚੜ੍ਹਨ ਦੀ ਗੱਲ ਹੈ।']]],
      reading:[['What does the tiny creature add to your sketch?','कीड़े से चित्र में क्या जुड़ता है?','ਕੀੜੇ ਤੋਂ ਤਸਵੀਰ ਵਿਚ ਕੀ ਜੁੜਦਾ ਹੈ?'],'scale',
        ['scale',['A sense of distance between the small and the immense','छोटे और विशाल के बीच की दूरी का एहसास','ਨਿੱਕੇ ਤੇ ਵਿਸ਼ਾਲ ਵਿਚਲੀ ਦੂਰੀ ਦਾ ਅਹਿਸਾਸ'],['That contrast is visible before interpreting the creature’s response.','कीड़े की प्रतिक्रिया समझने से पहले ही यह अंतर दिखता है।','ਕੀੜੇ ਦਾ ਹੁੰਗਾਰਾ ਸਮਝਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਇਹ ਫ਼ਰਕ ਦਿਸਦਾ ਹੈ।']],
        ['number',['A way to calculate how many steps reach the sky','आकाश तक सीढ़ियाँ गिनने का तरीक़ा','ਅਸਮਾਨ ਤੱਕ ਪਉੜੀਆਂ ਗਿਣਨ ਦਾ ਢੰਗ'],['The opening numbers concern tongues and repetitions.','शुरू की गिनती जीभों और फेरों की है।','ਮੁੱਢਲੀ ਗਿਣਤੀ ਜੀਭਾਂ ਤੇ ਗੇੜਿਆਂ ਦੀ ਹੈ।']]],
      recall:[['A poster gives a guaranteed route to union. What does its guarantee overlook?','पोस्टर में मिलाप की गारंटी है। किस बात को अनदेखा किया?','ਪੋਸਟਰ ਵਿਚ ਮਿਲਾਪ ਦੀ ਗਾਰੰਟੀ ਹੈ। ਕਿਹੜੀ ਗੱਲ ਅਣਡਿੱਠੀ ਹੋਈ?'],'grace',
        ['more',['The need to print a larger number','और बड़ी संख्या लिखने की ज़रूरत','ਹੋਰ ਵੱਡੀ ਗਿਣਤੀ ਲਿਖਣ ਦੀ ਲੋੜ'],['The poem has already stretched the numbers.','बड़ी गिनती तो पहले ही आ चुकी है।','ਵੱਡੀ ਗਿਣਤੀ ਤਾਂ ਪਹਿਲਾਂ ਹੀ ਆ ਚੁੱਕੀ ਹੈ।']],
        ['grace',['The role of grace','मेहर की भूमिका','ਮਿਹਰ ਦਾ ਸਥਾਨ'],['ਨਦਰੀ ਪਾਈਐ changes the claim we can make.','ਨਦਰੀ ਪਾਈਐ से दावे की सीमा दिखती है।','ਨਦਰੀ ਪਾਈਐ ਤੋਂ ਦਾਅਵੇ ਦੀ ਹੱਦ ਦਿਸਦੀ ਹੈ।']]],
      reflection:['Where would your pencil pause in this pauri?','इस पौड़ी में आपकी पेंसिल कहाँ रुकेगी?','ਇਸ ਪਉੜੀ ਵਿਚ ਤੁਹਾਡੀ ਪੈਨਸਿਲ ਕਿੱਥੇ ਰੁਕੇਗੀ?']
    }),
    ...study({
      stage:'adult',
      title:['The number on the invitation','निमंत्रण पर गिनती','ਸੱਦੇ ਉੱਤੇ ਗਿਣਤੀ'],
      goal:['Distinguish a record of shared practice from a boast.','मिलकर किए पाठ के ब्योरे और शेख़ी में फ़र्क़ करें।','ਰਲ ਕੇ ਕੀਤੇ ਪਾਠ ਦੇ ਵੇਰਵੇ ਤੇ ਫੜ੍ਹ ਦਾ ਫ਼ਰਕ ਵੇਖੋ।'],
      misconception:['Any mention of a number is boasting.','गिनती का ज़िक्र करना ही शेख़ी है।','ਗਿਣਤੀ ਦਾ ਜ਼ਿਕਰ ਕਰਨਾ ਹੀ ਫੜ੍ਹ ਹੈ।'],
      scene:['Your family plans a gathering after a month of reading together. One relative wants the number of readings on the invitation. Another wants every number removed.','महीने भर मिलकर पाठ करने के बाद परिवार मिल रहा है। एक रिश्तेदार निमंत्रण पर पाठों की संख्या चाहते हैं। दूसरे हर गिनती हटाना चाहते हैं।','ਮਹੀਨਾ ਭਰ ਰਲ ਕੇ ਪਾਠ ਕਰਨ ਪਿੱਛੋਂ ਪਰਿਵਾਰ ਮਿਲ ਰਿਹਾ ਹੈ। ਇਕ ਰਿਸ਼ਤੇਦਾਰ ਸੱਦੇ ਉੱਤੇ ਪਾਠਾਂ ਦੀ ਗਿਣਤੀ ਚਾਹੁੰਦੇ ਹਨ। ਦੂਜੇ ਹਰ ਗਿਣਤੀ ਹਟਾਉਣੀ ਚਾਹੁੰਦੇ ਹਨ।'],
      explanation:['The pauri itself uses large numbers for repeating the Name. Guru Nanak Dev Ji ends with grace and a warning about false boasting. Ask what a number is being used to claim.','पौड़ी में भी नाम दोहराने के लिए बड़ी संख्याएँ हैं। गुरु नानक देव जी अंत में मेहर और झूठी शेख़ी की बात करते हैं। देखें, संख्या के सहारे दावा क्या किया जा रहा है।','ਪਉੜੀ ਵਿਚ ਵੀ ਨਾਮ ਦੁਹਰਾਉਣ ਲਈ ਵੱਡੀਆਂ ਗਿਣਤੀਆਂ ਹਨ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਅੰਤ ਵਿਚ ਮਿਹਰ ਤੇ ਫੋਕੀ ਫੜ੍ਹ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਵੇਖੋ, ਗਿਣਤੀ ਦੇ ਸਹਾਰੇ ਦਾਅਵਾ ਕੀ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ।'],
      words:[['Which words supply the warning?','चेतावनी किन शब्दों में है?','ਚੇਤਾਵਨੀ ਕਿਹੜੇ ਸ਼ਬਦਾਂ ਵਿਚ ਹੈ?'],'boast',
        ['boast','ਕੂੜੀ ਕੂੜੈ ਠੀਸ',['These closing words challenge a false boast.','अंत में झूठी शेख़ी पर सवाल है।','ਅੰਤ ਵਿਚ ਫੋਕੀ ਫੜ੍ਹ ਉੱਤੇ ਸਵਾਲ ਹੈ।']],
        ['name','ਏਕੁ ਨਾਮੁ ਜਗਦੀਸ',['These name the focus of remembrance.','यहाँ बताया है कि किसको याद किया।','ਇਹ ਦੱਸਦੇ ਹਨ ਕਿ ਕਿਸ ਨੂੰ ਚੇਤੇ ਕੀਤਾ।']]],
      application:[['Which sentence reports the occasion without claiming a spiritual result?','कौन सा वाक्य आध्यात्मिक फल का दावा किए बिना अवसर बताता है?','ਕਿਹੜਾ ਵਾਕ ਆਤਮਕ ਫਲ ਦਾ ਦਾਅਵਾ ਕੀਤੇ ਬਿਨਾਂ ਮੌਕਾ ਦੱਸਦਾ ਹੈ?'],'thanks',
        ['earned',['“A month of readings has secured grace for us.”','“महीने भर के पाठ से हमें मेहर मिलनी तय है।”','“ਮਹੀਨੇ ਦੇ ਪਾਠਾਂ ਨਾਲ ਸਾਡੇ ਲਈ ਮਿਹਰ ਪੱਕੀ ਹੋਈ।”'],['The word “secured” turns a gift into an entitlement.','“तय” कहकर मेहर को हक़ बना दिया।','“ਪੱਕੀ” ਆਖ ਕੇ ਮਿਹਰ ਨੂੰ ਹੱਕ ਬਣਾ ਲਿਆ।']],
        ['thanks',['“Join us in thanks for a month of reading together.”','“महीने भर साथ पाठ करने का शुक्र मनाने आइए।”','“ਮਹੀਨਾ ਭਰ ਰਲ ਕੇ ਪਾਠ ਕਰਨ ਦਾ ਸ਼ੁਕਰ ਮਨਾਉਣ ਆਓ।”'],['The month tells people what you are celebrating.','महीना यहाँ मिलने की वजह बताता है।','ਮਹੀਨਾ ਇੱਥੇ ਮਿਲਣ ਦਾ ਕਾਰਨ ਦੱਸਦਾ ਹੈ।']]],
      recall:[['A rota lists ten readers. What would turn it into a boast?','सूची में दस पाठक हैं। शेख़ी कब होगी?','ਸੂਚੀ ਵਿਚ ਦਸ ਪਾਠੀ ਹਨ। ਫੜ੍ਹ ਕਦੋਂ ਹੋਵੇਗੀ?'],'rank',
        ['rank',['Using ten to claim greater spiritual worth','दस की गिनती से आध्यात्मिक श्रेष्ठता जताना','ਦਸ ਦੀ ਗਿਣਤੀ ਨਾਲ ਆਤਮਕ ਵਡਿਆਈ ਜਤਾਉਣੀ'],['The claim reaches beyond the list.','दावा सूची से आगे निकल गया।','ਦਾਅਵਾ ਸੂਚੀ ਤੋਂ ਅੱਗੇ ਨਿਕਲ ਗਿਆ।']],
        ['time',['Using ten to divide the reading time','दस के हिसाब से समय बाँटना','ਦਸ ਦੇ ਹਿਸਾਬ ਨਾਲ ਸਮਾਂ ਵੰਡਣਾ'],['That helps organise the turns.','इससे बारियाँ तय होती हैं।','ਇਸ ਤੋਂ ਵਾਰੀਆਂ ਮਿੱਥੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।']]],
      reflection:['What would you thank the readers for?','आप पाठकों का किस बात के लिए धन्यवाद करेंगे?','ਤੁਸੀਂ ਪਾਠੀਆਂ ਦਾ ਕਿਸ ਗੱਲ ਲਈ ਧੰਨਵਾਦ ਕਰੋਗੇ?']
    })
  ]
};
