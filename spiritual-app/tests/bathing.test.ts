import assert from 'node:assert/strict';
import { test } from 'node:test';

import { bathing } from '../curriculum/bathing';
import { preservesAnswers, validateObjectives } from '../curriculum/validate';
import { eligible, locales, stages, variantFor } from '../shared/v1';
import { corpus, prayerLines } from '../sources';

test('pauris 20–23 continue from 19 with no omitted or repeated lines',()=>{
  assert.deepEqual(bathing.map(o=>o.order),[20,21,22,23]);
  assert.deepEqual(bathing.flatMap(o=>o.lineIds),Array.from({length:37},(_,i)=>'jp.'+(172+i)));
  for (const o of bathing) {
    assert.equal(o.id,'japji.'+o.order);
    assert.equal(o.id,o.passageId);
    assert.deepEqual(o.prerequisites,['japji.'+(o.order-1)]);
    assert.deepEqual(o.lineIds,corpus.passages.find(p=>p.id===o.id)?.lineIds);
    assert.ok(o.lineIds.every(id=>eligible(prayerLines.get(id)!,corpus.editions)));
  }
  // This worktree starts after the separately authored pauri 19.
  const [first,...rest]=bathing;
  assert.deepEqual(validateObjectives([{...first,prerequisites:[]},...rest],corpus.lines,corpus.passages),[]);
});

test('pauri 21 keeps the question on Ang 4 connected to the speakers on Ang 5',()=>{
  const p=bathing[1];
  assert.equal(p.ang,4);
  assert.deepEqual(p.lineIds.slice(-4),['jp.196','jp.197','jp.198','jp.199']);
  assert.deepEqual(p.lineIds.slice(-4).map(id=>prayerLines.get(id)?.ang),[4,5,5,5]);
  assert.match(p.quote.split('\n').at(-4)!,/ਕਿਵ ਸਾਲਾਹੀ/);
  assert.match(p.quote.split('\n').at(-3)!,/ਇਕ ਦੂ ਇਕੁ ਸਿਆਣਾ/);
});

test('all 48 profiles preserve meaning, recall keys and keyed words across languages',()=>{
  const keys=[
    { child:'water tell soap', teen:'repeat name habit', young:'mind love naam', adult:'eat own coming' },
    { child:'both love inside', teen:'honour coats source', young:'knows creator parallel', adult:'how praise claim' },
    { child:'skies pencil below', teen:'books mentioned limit', young:'condition recorded search', adult:'self together seekers' },
    { child:'ant remember if', teen:'sea join full', young:'if mind remember', adult:'riches thanks unknown' }
  ];
  for (const [i,o] of bathing.entries()) {
    assert.equal(o.variants.length,12);
    for (const stage of stages) for (const locale of locales) {
      const v=variantFor(o,{locale,stage})!;
      const questions=[...v.exercises,v.recall];
      assert.equal(v.exercises.length,2);
      assert.deepEqual(questions.map(q=>q.correctId),keys[i][stage].split(' '));
      for (const q of questions) {
        const changed={...q,options:[...q.options.slice(1),q.options[0]]};
        assert.ok(preservesAnswers(q,changed));
        if (q.kind==='words') {
          const english=variantFor(o,{locale:'en',stage})!.exercises.find(e=>e.kind==='words')!;
          const correct=q.options.find(c=>c.id===q.correctId)!;
          assert.equal(correct.text,english.options.find(c=>c.id===english.correctId)?.text);
        }
      }
    }
  }
});
