import type {Layer,Line,Locale} from '../../shared/v1';
import repairs from './repairs.json';
import japji from './japji.json';

const corrections:Record<string,(string|null)[]>=repairs;
const notes:Record<string,string[]>={...japji};
const credit={
  en:'SoulStride · provisional reading aid',
  hi:'SoulStride · समझ के लिए प्रारंभिक टिप्पणी',
  pa:'SoulStride · ਸਮਝ ਲਈ ਮੁੱਢਲੀ ਟਿੱਪਣੀ'
};
function layer(locale:Locale,text:string):Layer{
  return {edition:'ss-reading-aids-1',attribution:credit[locale],text};
}

// These are editorial reading aids. They never replace, feed back into or
// recategorise the primary source or the separate historical translation.
export function enrich<T extends Line>(line:T):T{
  const repair=corrections[line.id];
  const aligned=repair&&repair[0]===line.original;
  const roman=line.roman||(aligned?repair[1]:undefined)||undefined;
  const deva=line.devanagari||(aligned?repair[2]:undefined);
  // The imported Devanagari layer retains a Gurmukhi sign in 570 places.
  // Expand its reading here so a Devanagari-only reader can actually read it.
  const devanagari=deva?.includes('ੴ')?deva.split('ੴ').join('इक ओंकार'):deva||undefined;
  const note=notes[line.id];
  if(!note&&line.roman===roman&&line.devanagari===devanagari)return line;
  return {...line,roman,devanagari,...(note?{meanings:{
    en:layer('en',note[0]),hi:layer('hi',note[1]),pa:layer('pa',note[2])
  }}:{})};
}
