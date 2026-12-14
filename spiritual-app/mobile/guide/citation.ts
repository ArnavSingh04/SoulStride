import type {Line,Locale} from '../../shared/v1';
import {sourceSections} from '../../sources';
import {getPassage,lineById} from '../../sources/reader';
import {sectionTitle} from '../../sources/titles';
import {resolveLayers} from '../layers';
import type {State} from '../model';
import {granthLabel,ref} from '../reading';

// The card stays compact. Use the first active layer in the same order
// as the Reader, with its actual kind. Only the source metadata supplies
// a title or location. A descriptive gloss is never presented as Gurbani.
export function guideCitation(line:Line,s:State,lang:Locale){
  const section='sectionId' in line&&typeof line.sectionId==='string'?line.sectionId:lineById(line.id)?.sectionId;
  const title=line.id.startsWith('jp.')?getPassage(line.id)?.title[lang]:
    section&&section!=='1DSA'&&sourceSections[section]?sectionTitle(section,String(sourceSections[section][0]))[lang]:undefined;
  const reference=[title||granthLabel(lang),ref(line,lang)].join(' · ');
  const layers=resolveLayers(line,s);
  const preview=layers.find(item=>item.kind!=='fallback');
  const fallback=layers.find(item=>item.kind==='fallback')?.text;
  const labels={
    en:{original:'Gurmukhi',roman:'Roman pronunciation',devanagari:'Devanagari pronunciation',
      translation:'Historical translation',meaning:'Reading note',fallback:''},
    hi:{original:'मूल पाठ',roman:'रोमन उच्चारण',devanagari:'देवनागरी उच्चारण',
      translation:'ऐतिहासिक अनुवाद',meaning:'सरल भाव',fallback:''},
    pa:{original:'ਮੂਲ ਪਾਠ',roman:'ਰੋਮਨ ਉਚਾਰਨ',devanagari:'ਦੇਵਨਾਗਰੀ ਉਚਾਰਨ',
      translation:'ਇਤਿਹਾਸਕ ਅਨੁਵਾਦ',meaning:'ਸੌਖਾ ਭਾਵ',fallback:''}
  };
  return {reference,preview,label:fallback??(preview?labels[lang][preview.kind]:'')};
}
