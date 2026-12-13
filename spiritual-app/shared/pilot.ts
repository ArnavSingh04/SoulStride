// Pre-existing Gurmukhi text in data/prayers.json, Japji (one-based ordinals).
// Compared against SriGranth Angs 1 and 6. No modern translation reproduced.
import type { Line } from './v1';
const entries:[number,number,string,string?][]=[
  [1,1,'ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ ਅਕਾਲ ਮੂਰਤਿ ਅਜੂਨੀ ਸੈਭੰ ਗੁਰ ਪ੍ਰਸਾਦਿ ॥','Ik Oankaar sat naam kartaa purakh nirbhau nirvair akaal moorat ajoonee saibhang gur prasaad.'],
  [2,1,'॥ ਜਪੁ ॥','Jap.'],
  [3,1,'ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ ॥','Aad sach jugaad sach.'],
  [4,1,'ਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ ॥੧॥','Hai bhee sach Naanak hosee bhee sach.'],
  [292,6,'ਆਈ ਪੰਥੀ ਸਗਲ ਜਮਾਤੀ ਮਨਿ ਜੀਤੈ ਜਗੁ ਜੀਤੁ ॥','Aa-ee panthee sagal jamaatee, man jeetai jag jeet.']
];
export const pilotLines:Line[] = entries.map(([order,ang,original,roman])=>({
  id:'jp.'+String(order).padStart(3,'0'), edition:'ss-japji-1',composition:'japji',order,ang,
  author:'Guru Nanak Dev Ji',original,roman,review:'verified'
}));
