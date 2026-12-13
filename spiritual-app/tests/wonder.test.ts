import assert from 'node:assert/strict';
import { test } from 'node:test';

import { validateObjectives } from '../curriculum/validate';
import { wonder } from '../curriculum/wonder';
import { locales, stages, variantFor } from '../shared/v1';
import { corpus } from '../sources';

test('the wonder sequence starts at 24, follows 23 and preserves every occurrence',()=>{
  const sections=[...new Set(wonder.map(o=>o.passageId))];
  assert.deepEqual(sections,sections.map((_,i)=>'japji.'+(i+24)));
  const ids=sections.flatMap(id=>corpus.passages.find(p=>p.id===id)!.lineIds);
  assert.deepEqual(wonder.flatMap(o=>o.lineIds),ids);
  for(const [i,o] of wonder.entries()) {
    assert.deepEqual(o.prerequisites,[i?wonder[i-1].id:'japji.23']);
    assert.ok(o.order>(i?wonder[i-1].order:23) && o.order<28);
  }
  // The upstream batch belongs to another worktree. Its edge is checked above.
  const [first,...rest]=wonder;
  assert.deepEqual(validateObjectives([{...first,prerequisites:[]},...rest],corpus.lines,corpus.passages),[]);
});

function checkIntent(id:string,keys:Record<typeof stages[number],string[]>) {
  const objective=wonder.find(o=>o.id===id)!;
  for(const locale of locales) for(const stage of stages){
    const v=variantFor(objective,{locale,stage})!;
    assert.deepEqual([...v.exercises,v.recall].map(q=>q.correctId),keys[stage]);
  }
}

test('pauri 24 opens with limits and closes with grace',()=>{
  checkIntent('japji.24',{
    child:['give','more','end'],
    teen:['see','open','more'],
    young:['edge','keep','higher'],
    adult:['high','one','gift']
  });
});

test('pauri 25 distinguishes receiving, the direct address and release',()=>{
  checkIntent('japji.25',{
    child:['giver','both','forget'],
    teen:['strong','ask','many'],
    young:['you','meal','giver'],
    adult:['will','company','praise']
  });
  const v=wonder.find(o=>o.id==='japji.25')!;
  assert.deepEqual(v.lineIds.slice(7,9),['jp.232','jp.233']);
});

test('pauri 26 moves from the priceless to the many voices across Angs 5 and 6',()=>{
  checkIntent('japji.26.trade',{
    child:['priceless','love','qualities'],
    teen:['traders','move','love'],
    young:['court','measure','scale'],
    adult:['say','devoted','blessing']
  });
  checkIntent('japji.26',{
    child:['say','voices','turn'],
    teen:['both','share','texts'],
    young:['leave','test','many'],
    adult:['true','both','limit']
  });
  const v=wonder.find(o=>o.id==='japji.26')!;
  assert.deepEqual(v.lineIds.slice(2,4).map(id=>corpus.lines.find(l=>l.id===id)?.ang),[5,6]);
  assert.equal(v.quote.split('\n').filter(s=>s.startsWith('ਆਖਹਿ ')).length,8);
});

test('pauri 27 keeps the singers and the turn to the One in sequence',()=>{
  checkIntent('japji.27.song',{
    child:['three','water','door'],
    teen:['still','widen','sing'],
    young:['worlds','sing','places'],
    adult:['mind','open','devotees']
  });
  checkIntent('japji.27',{
    child:['colours','many','maker'],
    teen:['time','creator','opening'],
    young:['order','must','act'],
    adult:['live','voice','walk']
  });
  assert.equal(wonder.at(-1)?.id,'japji.27');
  assert.equal(new Set(wonder.flatMap(o=>o.lineIds)).size,81);
  assert.equal(wonder.at(-1)?.lineIds.at(-1),'jp.289');
});
