import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {locales} from '../shared/v1';
import {empty,parseState} from '../mobile/model';
import {adjacent,initialKey,locate,occurrence,remember,resume,sequence,lookup} from '../mobile/reading';
import {corpus} from '../sources';
import {record} from '../mobile/routine';
test('two reminders for the same prayer retain separate positions and reset independently',()=>{
  const prayer='sukhmani-sahib';
  const routine=['a','b'].map(id=>({id,prayer,hour:7,minute:0,weekdays:[1],remind:false}));
  let s=remember({...empty,routine},occurrence(prayer,2023,false,'a')!);
  s=remember(s,occurrence(prayer,1100,false,'b')!);
  a.equal(resume(s,prayer,false,'a')?.index,2023);
  a.equal(record(s,'a',new Date(2026,11,14)),s);
  s=record(s,'a',new Date(2026,11,13));
  a.equal(resume(s,prayer,false,'a')?.index,0);
  a.equal(resume(s,prayer,false,'b')?.index,1100);
});
test('Ang boundaries retain manual mode and previous opens the last page',()=>{
  const final=sequence('ang:1')!.lineIds;
  const prev=adjacent(occurrence('ang:2',0,true)!,-1)!;
  a.equal(prev.id,final.at(-1));a.equal(prev.live,true);
  a.equal(adjacent(prev,1)?.seq,'ang:2');
  const page=adjacent(occurrence('ang:2',0)!,-1)!;
  a.ok(page.index>=final.length-6);
  a.equal(adjacent(occurrence('ang:1',0)!,-1),undefined);
});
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
  a.equal((await lookup('apsjmjjj',true,()=>false,1))[0]?.id,'jp.292');
  a.equal((await lookup('hukam rajaaee chalanaa naanak',false,()=>false,1))[0]?.id,'jp.010');
  a.deepEqual(await lookup('this is not a quote',false,()=>false),[]);
});
