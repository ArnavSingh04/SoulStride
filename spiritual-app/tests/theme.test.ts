import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {colors,contrast,paletteNames,schemes,shownSize} from '../mobile/theme';
import {empty,parseState,readLocal} from '../mobile/model';

test('every palette meets text and control contrast in light, dark and high contrast',()=>{
  // [foreground, background, minimum]. High contrast raises text pairs to 7:1.
  const pairs:[string,string,number][]=[['ink','paper',7],['ink','card',7],['ink','mint',7],['ink','warm',7],
    ['soft','paper',4.5],['soft','card',4.5],['soft','mint',4.5],['action','paper',4.5],['action','card',4.5],
    ['action','mint',4.5],['on','action',4.5],['error','paper',4.5],['error','card',4.5],['error','wrong',4.5],
    ['deep','warm',4.5],['line','paper',3],['line','card',3]];
  for(const name of paletteNames)for(const dark of [false,true])for(const high of [false,true]){
    const p=colors(name,dark,high) as Record<string,string>;
    for(const [fg,bg,min] of pairs){
      const need=high&&fg!=='line'?Math.max(min,7):min;
      a.ok(contrast(p[fg],p[bg])>=need,`${name} ${dark?'dark':'light'}${high?' high':''}: ${fg} on ${bg} is ${contrast(p[fg],p[bg]).toFixed(2)}`);
    }
  }
});

test('palettes are genuinely distinct and keep the original teal values',()=>{
  a.equal(schemes.teal.day.action,'#006960');
  a.equal(schemes.teal.night.paper,'#0C1C22');
  const actions=new Set(paletteNames.map(n=>colors(n,false).action));
  const papers=new Set(paletteNames.map(n=>colors(n,true).paper));
  a.equal(actions.size,3);a.equal(papers.size,3);
  // Unknown names from a newer or corrupted store fall back to teal.
  a.deepEqual(colors('violet' as never,false),schemes.teal.day);
});

test('appearance and palette migrate from every earlier stored form',async()=>{
  const old={...empty,ready:true,locale:'en',stage:'adult',theme:'dark'} as Record<string,unknown>;
  delete old.palette;
  const s=parseState(JSON.stringify(old));
  a.equal(s.theme,'dark');a.equal(s.palette,undefined);
  a.deepEqual(parseState(JSON.stringify(s)),s);
  a.equal(parseState(JSON.stringify({...old,theme:'Night'})).theme,'dark');
  a.equal(parseState(JSON.stringify({...old,theme:'auto'})).theme,'system');
  a.equal(parseState(JSON.stringify({...old,theme:7})).theme,'system');
  a.equal(parseState(JSON.stringify({...old,palette:'saffron'})).palette,'saffron');
  a.equal(parseState(JSON.stringify({...old,palette:'violet'})).palette,'teal');
  // The pre-preview app stored only a theme mode under its own key.
  for(const [mode,theme] of [['dark','dark'],['light','light'],['system','system'],['sepia','system']]){
    const kv={getItem:async(k:string)=>k==='@soulstride:theme-mode'?mode:null,setItem:async()=>{}};
    const fresh=await readLocal(kv);
    a.equal(fresh.theme,theme);a.equal(fresh.palette,undefined);
  }
});

test('small Gurmukhi and Devanagari labels gain one step so vowel signs stay legible',()=>{
  a.equal(shownSize('ਸਿੱਖੋ',13),14);
  a.equal(shownSize('सीखें',14),15);
  a.equal(shownSize('Learn',13),13);
  a.equal(shownSize('ਜਪੁ',24),24);
});

test('no interface text renders below the micro size',()=>{
  a.equal(shownSize('AI reflection. Check the source.',12),13);
  a.equal(shownSize('ਏਆਈ',11),13);
});
