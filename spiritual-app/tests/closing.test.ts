import assert from 'node:assert/strict';
import { test } from 'node:test';

import { closing } from '../curriculum/closing';
import { validateObjectives } from '../curriculum/validate';
import { locales, stages, variantFor } from '../shared/v1';
import { corpus } from '../sources';

test('the closing sequence follows pauri 35 and covers every cited passage in order',()=>{
  const ids=[...new Set(closing.map(o=>o.passageId))];
  assert.deepEqual(ids,['japji.36','japji.37','japji.38','japji.salok'].slice(0,ids.length));
  assert.deepEqual(closing.flatMap(o=>o.lineIds),ids.flatMap(id=>corpus.passages.find(p=>p.id===id)!.lineIds));
  for(const [i,o] of closing.entries()){
    assert.deepEqual(o.prerequisites,[i?closing[i-1].id:'japji.35']);
    assert.ok(o.order>(i?closing[i-1].order:35));
  }
  // Check the external edge above, then validate the batch on its own.
  const [first,...rest]=closing;
  assert.deepEqual(validateObjectives([{...first,prerequisites:[]},...rest],corpus.lines,corpus.passages),[]);
});

function checkIntent(id:string,keys:Record<typeof stages[number],string[]>) {
  const objective=closing.find(o=>o.id===id)!;
  for(const locale of locales) for(const stage of stages){
    const v=variantFor(objective,{locale,stage})!;
    assert.deepEqual([...v.exercises,v.recall].map(q=>q.correctId),keys[stage]);
  }
}

test('pauri 36 keeps knowledge and inner shaping together across Angs 7 and 8',()=>{
  checkIntent('japji.36',{
    child:['shape','mind','attention'],
    teen:['joy','change','effort'],
    young:['limits','practice','mind'],
    adult:['there','shape','insight']
  });
  assert.deepEqual(closing[0].lineIds.slice(0,3).map(id=>corpus.lines.find(l=>l.id===id)?.ang),[7,7,8]);
});

test('pauri 37 distinguishes the realms of grace and truth while keeping one source',()=>{
  checkIntent('japji.37.grace',{
    child:['strong','full','joy'],
    teen:['presence','inside','power'],
    young:['form','heart','deceit'],
    adult:['true','link','joy']
  });
  checkIntent('japji.37',{
    child:['formless','world','truth'],
    teen:['worlds','more','limits'],
    young:['action','half','walk'],
    adult:['delight','care','hard']
  });
  const pair=closing.filter(o=>o.passageId==='japji.37');
  assert.deepEqual(pair.map(o=>o.lineIds[0]),['jp.354','jp.364']);
  assert.equal(pair[1].quote.split('ਵੇਖੈ').length-1,2);
});

test('pauri 38 preserves the two different vowel forms and the close on grace',()=>{
  checkIntent('japji.38',{
    child:['patience','loop','gold'],
    teen:['love','roles','nectar'],
    young:['word','inner','shape'],
    adult:['work','grace','glance']
  });
  const mint=closing.find(o=>o.id==='japji.38')!;
  for(const locale of locales){
    const q=variantFor(mint,{locale,stage:'teen'})!.exercises[0];
    assert.equal(q.options.find(o=>o.id===q.correctId)?.text,'ਭਾਉ');
    assert.equal(q.options.find(o=>o.id==='awe')?.text,'ਭਉ');
  }
});

test('the salok heading and final numeral stay with the six lines of the closing verse',()=>{
  checkIntent('japji.salok',{
    child:['water','world','earth'],
    teen:['deeds','truth','play'],
    young:['own','repair','near'],
    adult:['effort','shared','influence','with']
  });
  const last=closing.at(-1)!;
  assert.equal(last.id,'japji.salok');
  assert.equal(last.lineIds[0],'jp.379');
  assert.equal(last.lineIds.at(-1),'jp.385');
  assert.equal(last.quote.split('\n').length,7);
  assert.ok(last.quote.startsWith('ਸਲੋਕੁ ॥\n'));
  assert.ok(last.quote.endsWith('ਨਾਲਿ ॥੧॥'));
  assert.equal(new Set(closing.flatMap(o=>o.lineIds)).size,40);
});
