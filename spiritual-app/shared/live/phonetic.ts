// Matching forms for Follow Live. These keys are never displayed and never
// replace the Reader's verified text. They exist only to compare imperfect
// speech recognition with canonical occurrences.
//
// One ASCII skeleton serves Gurmukhi script, the source's Roman transliteration
// and Roman typed by a person. Aspiration, nukta, retroflex/dental contrast,
// vowel length and the silent short vowels (sihari, aunkar) are folded because
// recognisers and reciters disagree about them. Repeated letters collapse so a
// stretched sung syllable equals a spoken one. Spaces are removed so merged or
// split words compare equally.

const consonants:Record<string,string>={
  'ਕ':'k','ਖ':'k','ਗ':'g','ਘ':'g','ਙ':'n','ਚ':'c','ਛ':'c','ਜ':'j','ਝ':'j','ਞ':'n',
  'ਟ':'t','ਠ':'t','ਡ':'d','ਢ':'d','ਣ':'n','ਤ':'t','ਥ':'t','ਦ':'d','ਧ':'d','ਨ':'n',
  'ਪ':'p','ਫ':'p','ਬ':'b','ਭ':'b','ਮ':'m','ਯ':'y','ਰ':'r','ਲ':'l','ਵ':'v','ੜ':'r',
  'ਸ':'s','ਹ':'h','ਸ਼':'s','ਖ਼':'k','ਗ਼':'g','ਜ਼':'j','ਫ਼':'p','ਲ਼':'l'
};
const vowels:Record<string,string>={
  // Independent vowels. The inherent ਅ is not written in the skeleton.
  'ਅ':'','ਆ':'a','ਇ':'i','ਈ':'i','ਉ':'u','ਊ':'u','ਏ':'e','ਐ':'e','ਓ':'o','ਔ':'o',
  // Dependent signs. Short ਿ and ੁ are usually unpronounced word-finally in
  // Gurbani (ਨਾਮੁ, ਹਰਿ) and recognisers omit them inconsistently elsewhere.
  'ਾ':'a','ਿ':'','ੀ':'i','ੁ':'','ੂ':'u','ੇ':'e','ੈ':'e','ੋ':'o','ੌ':'o',
  // Nasals become n. Addak, virama, yakash, udaat and visarga are dropped.
  'ਂ':'n','ੰ':'n','ੱ':'','੍':'','ੵ':'','ੑ':'','ਃ':'','਼':''
};
const carriers=new Set(['ੳ','ੲ']);

// Gurmukhi to skeleton. ੴ is read as "ik oankar".
export function gurmukhiKey(raw:string):string{
  const text=raw.normalize('NFC').replace(/ੴ/g,' ਇਕ ਓਅੰਕਾਰ ');
  let out='';
  for(const word of text.split(/[\s॥।|.,;:!?'"‘’“”()[\]{}\-–—0-9੦-੯]+/)){
    let w='';
    for(const ch of word){
      const c=consonants[ch];
      if(c!==undefined){w+=c;continue}
      const v=vowels[ch];
      if(v!==undefined){w+=v;continue}
      if(carriers.has(ch))continue;
    }
    out+=w;
  }
  return collapse(out);
}

// Roman (source transliteration, Roman Punjabi or a Latin-script recogniser).
const digraphs:[RegExp,string][]=[
  [/chh/g,'c'],[/ch/g,'c'],[/kh/g,'k'],[/gh/g,'g'],[/jh/g,'j'],[/th/g,'t'],[/dh/g,'d'],
  [/ph/g,'p'],[/bh/g,'b'],[/sh/g,'s'],[/rh/g,'r'],[/f/g,'p'],[/z/g,'j'],[/q/g,'k'],[/x/g,'k'],[/w/g,'v'],
  [/aa+/g,'A'],[/ee+|ii+/g,'I'],[/oo+|uu+/g,'U'],[/ai|ae/g,'E'],[/au|ao/g,'O']
];
export function romanKey(raw:string):string{
  let text=raw.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'')
    .replace(/ik ?o?a?n?kaa?r/g,'ikoankaar');
  text=text.replace(/[^a-z]+/g,'');
  for(const [from,to] of digraphs)text=text.replace(from,to);
  // Short a, i and u are the inherent vowel or a silent sihari/aunkar.
  text=text.replace(/[aiu]/g,'').replace(/A/g,'a').replace(/I/g,'i').replace(/U/g,'u')
    .replace(/E/g,'e').replace(/O/g,'o');
  return collapse(text);
}

const gurmukhi=/[਀-੿]/;
export function phoneticKey(raw:string):string{
  return gurmukhi.test(raw)?gurmukhiKey(raw):romanKey(raw);
}

function collapse(s:string){
  let out='';
  for(const ch of s)if(ch!==out[out.length-1])out+=ch;
  return out;
}

// Speech often repeats a word (simran, emphasis or a sung phrase). Collapse
// immediately repeated words before building a query key. The canonical text
// keeps intentional repetition, so apply this only to recognised speech.
export function queryKey(raw:string):string{
  const words=raw.normalize('NFC').split(/\s+/).map(phoneticKey).filter(Boolean);
  const kept:string[]=[];
  for(const w of words)if(w!==kept[kept.length-1]&&w!==kept[kept.length-2]+kept[kept.length-1])kept.push(w);
  return collapse(kept.join(''));
}

// Consonant skeleton for candidate retrieval. h is unstable in speech.
export function consonantKey(key:string):string{
  return collapse(key.replace(/[aeiouh]/g,''));
}

export const shingle=4;
export function shingles(key:string):string[]{
  const c=consonantKey(key);
  const out:string[]=[];
  for(let i=0;i+shingle<=c.length;i++)out.push(c.slice(i,i+shingle));
  return out;
}
