import type {Line,Locale} from '../../shared/v1';
import {blocks} from './blocks';

// These small, review-gated supplements are covered by the APK signature.
// Only require the chosen language and block. Never alter a source row,
// historical translation, Guide corpus, or the Teaching manifest.
const credit={
  en:'SoulStride · provisional working translation',
  hi:'SoulStride · प्रारंभिक अनुवाद',
  pa:'SoulStride · ਮੁੱਢਲਾ ਅਨੁਵਾਦ'
};
const note={
  en:'SoulStride · provisional interpretation',
  hi:'SoulStride · प्रारंभिक व्याख्या',
  pa:'SoulStride · ਮੁੱਢਲੀ ਵਿਆਖਿਆ'
};
export function studyLayers(line:Line,lang:Locale){
  if(!line.ang||line.edition!==(line.id.startsWith('jp.')?'ss-japji-1':'ss-sggs-1'))return;
  const pair=blocks[lang+'-'+(1+12*Math.floor((line.ang-1)/12))]?.()[line.id];
  if(!pair)return;
  const edition='soulstride-study-1';
  return {
    translation:pair[0]?{edition,text:pair[0],attribution:credit[lang]}:undefined,
    meaning:pair[1]?{edition,text:pair[1],attribution:note[lang]}:undefined
  };
}
