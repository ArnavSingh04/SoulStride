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
