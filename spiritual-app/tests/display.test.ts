import {strict as a} from 'node:assert';
import {test} from 'node:test';
import {availability,preset,resolveLayers} from '../mobile/layers';
import {empty} from '../mobile/model';
import {lineById} from '../sources/reader';

test('contexts without an aid disclose the fallback without changing the selected script',()=>{
  const orig=lineById('jp.292')!;
  for(const locale of ['en','hi','pa'] as const){
    const s={...empty,...preset(locale),locale,translation:true};
    // Use a synthetic ID so the real jp.292 language pack remains available.
    const bare={...orig,id:"jp.unmapped",meanings:undefined,translations:undefined};
    a.deepEqual(availability(bare,s),{fallback:false,noNote:true,noTranslation:true});
    const only={...s,roman:false,original:false,script:false};
    a.deepEqual(availability(bare,only),{fallback:true,noNote:true,noTranslation:true});
    const out=resolveLayers(bare,only);
    a.equal(out[0].kind,'fallback');
    a.equal(out.length,1);
    a.ok(!out.some(layer=>layer.kind==='original'));
    a.deepEqual(availability(orig,only),{fallback:false,noNote:false,noTranslation:false});
    const translation=resolveLayers(orig,only).find(l=>l.kind==='translation')!;
    a.ok(translation.attribution);
    if(locale==='en')a.equal(translation.text,orig.translations!.en!.text);
    else a.equal(orig.translations?.[locale],undefined);
  }
});
