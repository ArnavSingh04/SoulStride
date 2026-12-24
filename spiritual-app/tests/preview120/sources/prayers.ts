// The only catalogue used by the Reader, Routine and read-only guest import.
// Search aliases are navigation labels. They never replace source headings.
export const prayerCatalog = [
  {id:'japji-sahib', key:'JAPJ', edition:'ss-japji-1',
    title:{en:'Japji Sahib',hi:'जपुजी साहिब',pa:'ਜਪੁਜੀ ਸਾਹਿਬ'},
    aliases:['Japji','Japuji Sahib','जपजी साहिब','ਜਪੁ ਜੀ ਸਾਹਿਬ']},
  {id:'jaap-sahib', key:'JAAP', edition:'ss-dasam-1',
    title:{en:'Jaap Sahib',hi:'जाप साहिब',pa:'ਜਾਪੁ ਸਾਹਿਬ'},
    aliases:['Jaap','ਜਾਪ ਸਾਹਿਬ']},
  {id:'sukhmani-sahib', key:'SKMI', edition:'ss-sggs-1',
    title:{en:'Sukhmani Sahib',hi:'सुखमनी साहिब',pa:'ਸੁਖਮਨੀ ਸਾਹਿਬ'},
    aliases:['Sukhmani','Sukhmani Sahib Ji','सुखमणी साहिब']},
  {id:'rehraas-sahib', key:'RHRS', edition:'ss-rhrs-1',
    title:{en:'Rehras Sahib (S.)',hi:'रहरास साहिब (स.)',pa:'ਰਹਰਾਸਿ ਸਾਹਿਬ (ਸ.)'},
    aliases:['Rehras','Rehraas Sahib','Rehiras Sahib','रहरास साहिब','रहिरास साहिब','ਰਹਰਾਸਿ ਸਾਹਿਬ','ਰਹਿਰਾਸ ਸਾਹਿਬ']},
  {id:'anand-sahib', key:'ANND', edition:'ss-sggs-1',
    title:{en:'Anand Sahib',hi:'आनंद साहिब',pa:'ਅਨੰਦ ਸਾਹਿਬ'},
    aliases:['Anand','Full Anand Sahib','अनंद साहिब','ਅਨੰਦੁ ਸਾਹਿਬ','ਆਨੰਦ ਸਾਹਿਬ']},
  {id:'ardas', key:'ARDS', edition:'ss-ards-1',
    title:{en:'Ardas',hi:'अरदास',pa:'ਅਰਦਾਸ'},
    aliases:['Ardaas','Ardas Sahib','अरदास साहिब','अर्दास','ਅਰਦਾਸ ਸਾਹਿਬ']},
  {id:'chaupai-sahib', key:'BNCP', edition:'ss-dasam-1',
    title:{en:'Chaupai Sahib',hi:'चौपई साहिब',pa:'ਚੌਪਈ ਸਾਹਿਬ'},
    aliases:['Chaupai','Benti Chaupai','Benti Chaupai Sahib','Chopai Sahib','चौपाई साहिब','बेनती चौपई साहिब','ਬੇਨਤੀ ਚੌਪਈ ਸਾਹਿਬ']},
  {id:'shabad-hazare', key:'SHZR', edition:'ss-sggs-1',
    title:{en:'Shabad Hazare',hi:'शबद हज़ारे',pa:'ਸ਼ਬਦ ਹਜ਼ਾਰੇ'},
    aliases:['Shabad Hazaare','Shabad Hazaray','Shabad Hazare Sahib','शब्द हज़ारे','शबद हजारे','ਸ਼ਬਦ ਹਜ਼ਾਰੇ','ਸਬਦ ਹਜਾਰੇ']},
  {id:'kirtan-sohila', key:'SHLA', edition:'ss-sggs-1',
    title:{en:'Kirtan Sohila',hi:'कीर्तन सोहिला',pa:'ਕੀਰਤਨ ਸੋਹਿਲਾ'},
    aliases:['Sohila','Sohila Sahib','Kirtan Sohila Sahib','सोहिला साहिब','ਸੋਹਿਲਾ ਸਾਹਿਬ']},
  {id:'tav-prasad-savaiye', key:'TPSS', edition:'ss-dasam-1',
    title:{en:'Tav Prasad Savaiye',hi:'त्व प्रसाद सवैये',pa:'ਤ੍ਵ ਪ੍ਰਸਾਦਿ ਸਵੱਯੇ'},
    aliases:['Tav Prasad Savaiya','Tav Prasad Savaiyye','Tav Prasad Swayye','Tav Prasad Sawaiye',
      'Tva Prasad Savaiye','Sravag Sudh','तव प्रसाद सवैये','स्रावग सुध','ਤ੍ਵ ਪ੍ਰਸਾਦਿ ਸਵਯੇ','ਤਵ ਪ੍ਰਸਾਦ ਸਵੱਯੇ','ਸ੍ਰਾਵਗ ਸੁਧ']}
] as const;

export const prayerIds:ReadonlySet<string>=new Set(prayerCatalog.map(entry=>entry.id));
