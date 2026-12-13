import type {Locale} from '../../shared/v1';

// Deliberately separate development cases for studying noisy tokens, language
// effects, contextual neighbours and unsupported off-topic matches. Never
// added to the annotation catalogue or included in the held-out scores.
const data:[Locale,string,string][]=[
  ['en','The bus is the only time I get for paath. Does listening count?','jp.042 jp.073'],
  ['en','Does saying the Name 500 times guarantee a blessing?','jp.313'],
  ['en','Is there an idea about suffering acting like medicine?','sg.469.LHJ7'],
  ['en','I snapped at a child this morning. I cannot shake the anger.','sg.1381.7F3V sg.15.PY18'],
  ['en','My employer is cutting staff. My thoughts are racing.','sg.10.5PF1 jp.006'],
  ['en','Can I measure generosity by the size of a gift?','sg.1245.F1D9 jp.184 sg.62.83GC'],
  ['en','I am embarrassed by how often I check my likes online.','jp.056'],
  ['en','Do I have to become a vegetarian to be spiritual?','sg.1289.7F9X'],
  ['en','Does bathing at a sacred place take away my mistakes?','jp.177 jp.049'],
  ['en','When does being polite turn into false humility?','sg.470.Z0QP'],
  ['en','Could force be a sign of real courage?','sg.1427.NB48'],
  ['en','What is the point of being content if I still work hard?','jp.290 jp.007 sg.1245.F1D9'],
  ['hi','मेरे शब्द से किसी को चोट पहुँची है। अब क्या करूँ?','sg.15.PY18 sg.1378.TK0T'],
  ['hi','दूसरी जाति के दोस्त के घर जाना ठीक है?','sg.1127.16AB sg.15.RFV7 sg.1349.JPX7'],
  ['hi','मन शांत करने के लिए चुप रहना काफी है?','jp.006'],
  ['hi','मैं डरता हूँ। क्या मुझे कमज़ोर मानना चाहिए?','jp.001 sg.1427.NB48'],
  ['hi','पूजा में आरती का थाल कहाँ से आता है?','sg.13.DMKL'],
  ['hi','कमाई में से कुछ हिस्से बाँटने का क्या महत्व है?','sg.1245.F1D9'],
  ['hi','बुराई की चर्चा करने से पहले अपने भीतर कैसे देखूँ?','sg.1378.TK0T sg.15.PY18'],
  ['hi','बुढ़ापे में अकेले रहना मुश्किल लगने लगा है।','sg.238.VR1G sg.917.Z58C sg.1429.KYJQ'],
  ['hi','नाम जपने में संख्या तय करना ज़रूरी है?','jp.313'],
  ['pa','ਪਾਠ ਕਰਦੇ ਵੇਲੇ ਮਨ ਟਿਕਦਾ ਹੀ ਨਹੀਂ।','sg.127.CJKF jp.042'],
  ['pa','ਕਿਸੇ ਦੀ ਤਾਰੀਫ਼ ਸੁਣ ਕੇ ਆਪ ਨੂੰ ਛੋਟਾ ਸਮਝਦਾ ਹਾਂ।','jp.292 sg.633.EU4D'],
  ['pa','ਕੀ ਚੁੱਪ ਰਹਿ ਕੇ ਅੰਦਰਲੀ ਅਸ਼ਾਂਤੀ ਮੁੱਕ ਸਕਦੀ ਹੈ?','jp.006'],
  ['pa','ਡਰ ਤੋਂ ਬਿਨਾਂ ਤੇ ਵੈਰ ਤੋਂ ਬਿਨਾਂ ਵਾਲੀ ਗੱਲ ਕਿਵੇਂ ਸਮਝਾਂ?','jp.001 sg.1427.NB48'],
  ['pa','ਲੋਕਾਂ ਨੂੰ ਨੀਵਾਂ ਵਿਖਾਉਣ ਦੀ ਆਦਤ ਕਿਵੇਂ ਬਦਲਾਂ?','sg.1378.TK0T sg.470.Z0QP sg.1127.16AB'],
  ['pa','ਰੋਜ਼ ਦੀ ਕਿਰਤ ਤੇ ਵੰਡ ਛੱਕਣ ਦਾ ਕੀ ਰਿਸ਼ਤਾ ਹੈ?','sg.1245.F1D9'],
  ['pa','ਹਰ ਵਾਰ ਹੋਰ ਚੀਜ਼ ਖ਼ਰੀਦਣ ਨੂੰ ਜੀ ਕਰਦਾ ਹੈ। ਸੰਤੋਖ ਕਿਵੇਂ ਆਵੇ?','jp.007 jp.290'],
  ['pa','ਰੱਬ ਨੂੰ ਸਿਰਫ਼ ਦੁੱਖ ਵਿਚ ਕਿਉਂ ਯਾਦ ਕਰਦਾ ਹਾਂ?','sg.25.GP5G sg.469.LHJ7'],
  ['pa','ਕੀ ਘਰ ਦੇ ਕੰਮ ਕਰਦੇ ਹੋਏ ਵੀ ਸੇਵਾ ਹੋ ਸਕਦੀ ਹੈ?','sg.26.XR83 sg.286.YS1X'],
  ['en','Gussa thanda hon to baad vi dil vich vair rehnda ae','sg.1381.7F3V sg.1299.A5WD'],
  ['en','Kirat karo te vand ke chako da matlab ki aa?','sg.1245.F1D9'],
  ['en','Mera mann paath vele tikda nahi, ki kara?','sg.127.CJKF jp.042'],
  ['en','Main fish khandi aan te ghar wale naraz ne.','sg.1289.7F9X'],
  ['en','Which bus should I take to the airport?',''],
  ['en','What is the best phone camera right now?',''],
  ['hi','पास्ता पकाने की विधि बताओ।',''],
  ['hi','आज क्रिकेट कौन जीतेगा?',''],
  ['pa','ਲੈਪਟਾਪ ਦੀ ਸਕ੍ਰੀਨ ਕਿਵੇਂ ਬਦਲਾਂ?',''],
  ['pa','ਅੱਜ ਦੀ ਕ੍ਰਿਕਟ ਮੈਚ ਦੀ ਖ਼ਬਰ ਦੱਸੋ।','']
];
export const development=data.map(([locale,question,ids])=>({locale,question,refs:ids?ids.split(' '):[]}));
