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

export function keywords(text:string){
  return terms(text,28);
}

export function overlap(a:readonly string[],b:readonly string[]){
  const unique=new Set(a);
  return b.reduce((score,t)=>score+Number(unique.has(t)),0);
}
