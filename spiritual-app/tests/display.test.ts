import {strict as a} from 'node:assert';
import {test} from 'node:test';
import {availability,preset,resolveLayers} from '../mobile/layers';
import {empty} from '../mobile/model';
import {lineById} from '../sources/reader';

test('contexts without an aid disclose the fallback without changing the selected script',()=>{
  const orig=lineById('jp.292')!;
  for(const locale of ['en','hi','pa'] as const){
    const s={...empty,...preset(locale),locale,translation:true};
    const bare={...orig,meanings:undefined,translations:undefined};
    a.deepEqual(availability(bare,s),{fallback:false,noNote:true,noTranslation:true});
    const only={...s,roman:false,original:false,script:false};
    a.deepEqual(availability(bare,only),{fallback:true,noNote:true,noTranslation:true});
    const out=resolveLayers(bare,only);
    a.equal(out[0].kind,'fallback');
    a.equal(out[1].kind,locale==='hi'?'devanagari':'roman');
    a.ok(!out.some(layer=>layer.kind==='original'));
    a.deepEqual(availability(orig,only),{fallback:false,noNote:false,noTranslation:locale!=='en'});
  }
});
