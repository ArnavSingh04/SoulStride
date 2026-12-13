import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {locales} from '../shared/v1';
import {empty,parseState} from '../mobile/model';
import {initialKey,locate,occurrence,remember,resume,sequence,lookup} from '../mobile/reading';
import {corpus} from '../sources';
test('long reading resumes on the exact ordered occurrence, repeated lines keep unique locations',()=>{
  for(const prayer of corpus.prayers){
    for(const locale of locales)a.ok(prayer.title[locale]);
    const index=prayer.lineIds.length-2;
    const place=occurrence(prayer.id,index)!;
    const s=parseState(JSON.stringify(remember(empty,place)));
    a.deepEqual(resume(s,prayer.id),place);
  }
  a.equal(locate('jp.298')?.index,3);
  a.notEqual(locate('jp.293')?.seq,locate('jp.298')?.seq);
  a.ok(sequence('ang:1430')?.lineIds.length);
  a.equal(occurrence('ang:1',-1),undefined);
});
test('manual search returns candidates without inventing a citation',async()=>{
  a.equal(initialKey('ਆਈ ਪੰਥੀ ਸਗਲ ਜਮਾਤੀ ਮਨਿ ਜੀਤੈ ਜਗੁ ਜੀਤੁ ॥'),'ਆਪਸਜਮਜਜਜ');
  const hits=await lookup('ਆਪਸਜਮਜਜਜ',true,()=>false,1);
  a.equal(hits[0]?.id,'jp.292');
  a.deepEqual(await lookup('this is not a quote',false,()=>false),[]);
});
