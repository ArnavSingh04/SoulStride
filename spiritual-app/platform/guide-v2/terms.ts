// Normalize search copies only. Scripture rendered and cited always comes
// from the original column. Never concatenate aliases without a separator.
const ignore=new Set((
  'a an am the are i me my our your you it this that these there be or and of have had that how could can could would will should '+
  'does do why what when with where which has did is was were as at all to more about so some in for then than they them their '+
  'really if also still feel get tell give need help very much like just want every into from called someone make made what by on '+
  'guru gurbani granth sggs ji says teach teaches sikh sikhs sikhi sahib shabad passage line scripture say thought advice '+
  'है हैं हूँ मैं क्या कैसे में का को पर से वे यह और वो मुझे मेरी मेरा मेरे नहीं तो की के करता कर बताओ बहुत कोई चाहिए कि गुरू गुरु '+
  'हूं होती लिए रही है। क्या ਬਾਰੇ ਇਹ ਇਸ ਨੂੰ ਵੀ ਜੀ ਕਿਵੇਂ ਕੀ ਹੈ ਨੇ ਤਾਂ ਮੈਂ ਹੋ ਹਾਂ ਦੀ ਦਾ ਦੇ ਵਿੱਚ ਨਾਲ ਮੈਨੂੰ ਮੇਰੀ ਮੇਰਾ ਲਈ ਤੋਂ '+
  'ਕਰ ਕਰਾਂ ਕਿਉਂ ਬਹੁਤ ਗੁਰੂ ਗੁਰਬਾਣੀ ਹੋਵੇ ਉਹ ਮੈਂ ਨਾ ਤੇ ਕੋਈ ਨੂੰ ਹੈਗਾ ਸੀ ਕਦੇ ਆਪਣਾ ਕੋਈ ਵਾਸਤੇ '+
  'main mai mera meri tenu menu mainu nu ki de da te na da di hai haan aap bare ji i'
).normalize('NFC').split(/\s+/));

export function normalize(value:string){
  return value.toLowerCase().normalize('NFC').replace(/[\u200c\u200d\ufe00]/gu,'')
    .replace(/ਓਅੰਕਾਰ/gu,'ਓਂਕਾਰ')
    .replace(/\bnon[- ]?(?:veg(?:etarian)?)\b/gu,'nonveg')
    .replace(/[‘’']/gu,'');
}
function phonetic(s:string){
  return s.replace(/w/g,'v').replace(/aa+/g,'a').replace(/ee+/g,'i').replace(/oo+/g,'u')
    .replace(/ai/g,'e').replace(/ik[ou]n?kar/g,'ikoankar').replace(/vaheguru/g,'vahiguru');
}
export function literalKey(value:string){
  const clean=normalize(value).replace(/(?:[॥।|]\s*[\d੦-੯०-९]+)+\s*[॥।|]*\s*$/u,'')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu,'');
  return phonetic(clean);
}
// Query-side spelling alternatives leave the published search columns and
// the original text untouched. Only a stored occurrence can be returned.
export function literalAlternatives(raw:string){
  const primary=literalKey(raw);
  if(!primary)return [];
  const spoken=raw.toLowerCase().normalize('NFC')
    .replace(/\b(?:ik{1,2}|ek)\s*[ou]a?nka+r\b/gu,'ik oankar')
    .replace(/(?:एक|इक|इक्क)\s*ओ(?:ं|ङ्|अं)?कार|(?:ਇਕ|ਇੱਕ|ਏਕ)\s*ਓ(?:ਅੰ|ਂ|ੰ)ਕਾਰ/gu,'ੴ')
    .replace(/\b([a-z]{1,12})([mnt])\2\b/gu,'$1$2')
    .replace(/([a-z])ay\b/gu,'$1ai');
  const alternate=literalKey(spoken);
  return alternate&&alternate!==primary?[primary,alternate]:[primary];
}
function stem(s:string){
  if(!/^[a-z]{4,}$/.test(s))return s;
  return s.replace(/ies$/,'y').replace(/(.{3,})ing$/,'$1').replace(/(.{3,})ed$/,'$1')
    .replace(/([^suai])s$/,'$1').replace(/(.)\1$/,'$1');
}

export function terms(text:string,limit=4096){
  const words=normalize(text).match(/[\p{L}\p{M}]+/gu)??[];
  const set=new Set<string>();
  for(const word of words){
    if(word.length<2||ignore.has(word))continue;
    const key=phonetic(stem(word));
    if(key.length>=2)set.add(key);
    if(set.size>=limit)break;
  }
  return [...set];
}

// Conversation carries many particles, auxiliary verbs and colloquialisms
// that also occur in transliterations. Do not promote a passage merely
// because it contains those. These filters affect concept queries only.
const conversational=new Set(terms(
  'now thing being someone person going cannot tell help ask there almost wanted again '+
  'वह उसे उनको उनका इसकी इसके इसी किसी जिन्होंने जिन अब पहले अपने अपना अपनी कुछ ये एक उन्हें उसका '+
  'रहे रहा रही रहना करने होना करो करूँ करूं करना करूँगी हो हूँ जाता जाते '+
  'जाना गए था थे आई गई लगने लगा लगी लगते लगती देता हैं होता हुई दूँ आता मेरे पास '+
  'ਵਿਚ ਏਦੇ ਇਹਦੇ ਉਸ ਜਿਸ ਉਨ੍ਹਾਂ ਆਪਣੀ ਆਪਣੇ ਕਿਸੇ ਹਰ ਆਪ ਕੇ ਹੀ ਜੋ ਉੱਤੇ ਇੱਥੇ ਜੇ ਜਦੋਂ ਇੱਕ '+
  'ਕੀਤੀ ਕੀਤਾ ਰਹਿ ਕਰਦਾ ਕਰਦੀ ਕਰਦੇ ਕਰਨਾ ਹੋਇਆ ਹੋਣ ਹੋਏ ਹੋਵੇਗਾ ਲੱਗਦਾ ਲੱਗਦੀ ਹੈਗਾ ਨਹੀਂ ਸੀ ਗਏ ਜਾਂ ਜਾਂਦੀ '+
  'ਸਕਦਾ ਸਕਦੇ ਸਕਦੀ ਹੈਂ ਹੈਗੀ ਲੋਕਾਂ ਵਾਲਾ ਵਾਲੀ ਵਾਲੇ ਦੱਸੋ ਦੱਸਣਾ ਕਿੱਥੇ ਕਿਹੜਾ ਕੌਣ ਕਿਨ੍ਹਾਂ '+
  'ae vi vich wich ne hon kive kiven ke hai karan kara na nai nahi painda hona hun haan'
));
// Low-information terms remain useful when the question really is about
// one of them. In a longer sentence a less ambiguous term carries more.
const broad=new Set(terms(
  'right wrong good bad one life real word time truth power name family people friend giving old work different kind feeling '+
  'शब्द बुरा अच्छा परिवार समय घर काम दोस्त मन नाम भीतर मानना '+
  'ਬੋਲ ਘਰ ਪਰਿਵਾਰ ਕੰਮ ਸੰਗਤ ਸਮਾਂ ਮਨ ਜੀਵਨ ਚੰਗਾ ਬੁਰਾ ਅੰਦਰ ਨਾਮ'
));
export const broadTerm=(word:string)=>broad.has(word);

// Bridge common spoken forms to independent search vocabulary, across
// scripts. Neither the literal corpus aliases nor the index are rewritten.
const equivalent=new Map<string,string>();
for(const family of [
  'contentment content contented', 'employment employer workplace employee unemployment redundancy',
  'anxiety anxious चिंतित ਬੇਚੈਨੀ', 'generosity generous', 'anger angered irritability',
  'selfless nishkaam nishkam', 'forgive forgiving', 'volunteer volunteering',
  'loneliness lonesome', 'integrity ethical', 'service sewa seva', 'praise praised',
  'comparison तुलना ਤੁਲਨਾ', 'humility humble modesty', 'dignity हीन हीनता ਹੀਣ ਹੀਣਤਾ',
  'pride arrogant अहंकारी ਹੰਕਾਰੀ', 'compassion compassionate merciful',
  'alone अकेले अकेली अकेला ਤਨਹਾਈ ਇਕੱਲੇ ਇਕੱਲੀ', 'respect respectful सम्मान इज़्ज़त ਇੱਜ਼ਤ',
  'gossip rumour rumor hearsay slander चुगली अफवाह अफ़वाह ਨਿੰਦਾ ਚੁਗਲੀ ਅਫ਼ਵਾਹ',
  'exclusion excluded excluding inaccessible accessibility disability disabled वंचित अपंग दिव्यांग ਅਪਾਹਜ ਅਸਮਰੱਥ',
  'speech बोलने बोलता बोलती ਬੋਲਣ ਬੋਲਦਾ ਬੋਲਦੀ', 'judging आलोचना बुराई ਖੋਟ',
  'hurt चोट ਸੱਟ', 'old बुढ़ापा बुढ़ापे ਬੁਢਾਪੇ', 'fear डरता डरती डरते डरा डरी ਡਰਦਾ ਡਰਦੀ ਡਰਦੇ',
  'attention ਧਿਆਨ ਧਿਆਨੁ ਇਕਾਗਰਤਾ concentration', 'listen listening सुनने सुनती ਸੁਣਨ',
  'enemy ਵੈਰ vair vaer', 'friendship friendships ਦੋਸਤੀ दोस्ती', 'suffering पीड़ा ਪੀੜ',
  'meditate meditating', 'morning अमृतवेला ਅੰਮ੍ਰਿਤਵੇਲਾ', 'devotion devotional ਭਗਤੀ',
  'truthful सचाई सच्चाई ਸਚਾਈ ਸੱਚਾਈ', 'meditation ध्यान सिमरण ਸਿਮਰਣ', 'hunger hungry',
  'doubt doubts संशय ਸ਼ੰਕਾ', 'devotional bhagti bhakti', 'gratitude grateful thankful'
]){
  const [root,...aliases]=terms(family);
  for(const item of aliases)if(item!==root)equivalent.set(item,root);
}
export const concept=(key:string)=>equivalent.get(key)??key;

// Additional equivalents for reading a proposed paraphrase. Kept apart
// from the query lexicon above so they cannot change search rankings.
const reviewConcepts=new Map(equivalent);
for(const root of equivalent.values())reviewConcepts.set(root,root);
for(const family of [
  'compassion mercy दया करुणा ਦਇਆ ਦਯਾ ਕਰੁਣਾ',
  'contentment संतोष ਸਬਰ ਸੰਤੋਖ', 'forgive forgiveness क्षमा माफ़ी ਖਿਮਾ ਮਾਫ਼ੀ',
  'gratitude कृतज्ञता शुक्र ਸ਼ੁਕਰ ਸ਼ੁਕਰਾਨਾ', 'humility नम्रता विनम्रता ਨਿਮਰਤਾ',
  'anger क्रोध गुस्सा ਗੁੱਸਾ ਕ੍ਰੋਧ', 'pride अहंकार घमंड ਹੰਕਾਰ ਘੁਮੰਡ',
  'praise स्तुति सिफ़त महिमा ਸਿਫ਼ਤ ਉਸਤਤ', 'service सेवा ਸੇਵਾ',
  'meditate meditation contemplation चिंतन ध्यान मनन ਚਿੰਤਨ ਧਿਆਨ ਮਨਨ',
  'devotion भक्ति ਭਗਤੀ', 'selfless निस्वार्थ निष्काम ਨਿਸ਼ਕਾਮ',
  'grace blessing कृपा मेहर ਮਿਹਰ ਕਿਰਪਾ', 'generosity उदारता ਖੁੱਲ੍ਹਦਿਲੀ'
]){
  const [root,...aliases]=terms(family);
  for(const term of [root,...aliases])reviewConcepts.set(term,root);
}
export const reviewConcept=(key:string)=>reviewConcepts.get(key);

// People often describe a death indirectly. A word such as "mother" can
// also be a metaphor or a form of address. It is not evidence of loss on
// its own. For ambiguous partings look for sorrow, never presume a death.
const relative=/(?:\b(?:partner|husband|wife|brother|sister|parent|mother|father|mu[m]+|mom|dad|grandma|grandpa|friend)\b|माँ|माता|पिता|बहन|भाई|दादी|दादा|साथी|ਪਿਤਾ|ਬਾਪੂ|ਮਾਂ|ਮਾਤਾ|ਭਰਾ|ਭੈਣ|ਦਾਦੀ|ਦਾਦਾ|ਸਾਥੀ)/iu;
const mourning=/(?:\b(?:griev(?:ing|e)|grief|mourning|bereavement|bereaved|funeral|passed away|widow(?:er)?)\b|ਸ਼ੋਕ|ਸੋਗ|ਅੰਤਿਮ ਸੰਸਕਾਰ|ਦੇਹਾਂਤ|शोक|निधन|गुज़र गए|देहांत|अंतिम संस्कार)/iu;
const absent=/(?:\b(?:miss|lost|gone|died|no longer here|after losing)\b|खो दिया|जाने के बाद|गुज़रने|याद आती|बिछड़|नहीं रहे|विछोह|ਜਾਣ ਮਗਰੋਂ|ਜਾਣ ਤੋਂ ਬਾਅਦ|ਵਿਛੜ|ਗੁਆ ਲਿਆ|ਯਾਦ ਆਉਂਦੀ|ਨਹੀਂ ਰਹੇ)/iu;
const studyLoss=/(?:\b(?:poem|verse|metaphor|image|shabad|salok|ang|pauri|quote|line)\b|सलोक|पंक्ति|तुक|शबद|ਤੁਕ|ਪੰਕਤੀ|ਸਲੋਕ|ਸ਼ਬਦ)/iu;
export function personalLoss(text:string){
  const q=normalize(text);
  return !studyLoss.test(q)&&(mourning.test(q)||relative.test(q)&&absent.test(q));
}

export function keywords(text:string){
  const direct=terms(text,44).filter(k=>!conversational.has(k)).slice(0,28);
  const result=new Set(direct);
  if(personalLoss(text))for(const key of terms('grief sorrow'))result.add(key);
  for(const word of direct){
    const alias=equivalent.get(word);
    if(alias)result.add(alias);
    // Regular nominalisations, e.g. meditate → meditation.
    if(/^[a-z]{3,}ate$/.test(word))result.add(word.slice(0,-1)+'ion');
    if(result.size>=40)break;
  }
  return [...result].slice(0,40);
}

export function overlap(a:readonly string[],b:readonly string[]){
  const unique=new Set(a);
  return b.reduce((score,t)=>score+Number(unique.has(t)),0);
}
