import assert from 'node:assert/strict';
import { test } from 'node:test';

import { assent } from '../curriculum/assent';
import { opening } from '../curriculum/opening';
import { path } from '../curriculum/path';
import { preservesAnswers, validateObjectives } from '../curriculum/validate';
import { win } from '../curriculum/win';
import { eligible, locales, stages, variantFor } from '../shared/v1';
import { corpus, prayerLines } from '../sources';

test('pauris 12–15 preserve each complete Ang 3 passage and the handoff from 11',()=>{
  assert.deepEqual(assent.map(o=>o.order),[12,13,14,15]);
  assert.deepEqual(assent.flatMap(o=>o.lineIds),
    Array.from({length:24},(_,i)=>'jp.'+String(85+i).padStart(3,'0')));
  for (const o of assent) {
    assert.equal(o.id,'japji.'+o.order);
    assert.equal(o.id,o.passageId);
    assert.deepEqual(o.prerequisites,['japji.'+(o.order-1)]);
    assert.deepEqual(o.lineIds,corpus.passages.find(p=>p.id===o.id)?.lineIds);
    for (const id of o.lineIds) {
      const line=prayerLines.get(id)!;
      assert.equal(line.ang,3);
      assert.ok(eligible(line,corpus.editions));
    }
  }
  // The preceding listening batch is authored separately. Exercise this slice
  // against the pinned examples, having checked its real entry edge above.
  const [first,...rest]=assent;
  const sample=[...opening,...path,{...first,prerequisites:[]},...rest,win];
  assert.deepEqual(validateObjectives(sample,corpus.lines,corpus.passages),[]);
});

test('the same refrain has four distinct lead-ins and numbered endings',()=>{
  const verses=assent.map(o=>o.quote.split('\n'));
  assert.equal(new Set(verses.map(lines=>lines[3])).size,4);
  for (const [i,lines] of verses.entries()) {
    assert.equal(lines.length,6);
    assert.equal(lines[4],verses[0][4]);
    assert.equal(lines[5],verses[0][5].replace('੧੨',['੧੨','੧੩','੧੪','੧੫'][i]));
    assert.equal(lines.filter(l=>l.startsWith('ਮੰਨੈ ')).length,i===0?0:4);
  }
});

test('each profile keeps both exercise keys and the later recall through reordering',()=>{
  const keys=[
    { child:'pen hint feel', teen:'regret own entry', young:'within knower trust', adult:'reflect memory voice' },
    { child:'worlds shoe table', teen:'wisdom frame mind', young:'scale wider insight', adult:'jam read limit' },
    { child:'block promise share', teen:'honour go fair', young:'dharam bond path', adult:'link check care' },
    { child:'door include first', teen:'cross mark guide', young:'gate root more', adult:'family accept need' }
  ];
  for (const [i,o] of assent.entries()) {
    assert.equal(o.variants.length,12);
    for (const locale of locales) for (const stage of stages) {
      const v=variantFor(o,{locale,stage})!;
      const questions=[...v.exercises,v.recall];
      assert.deepEqual(questions.map(q=>q.correctId),keys[i][stage].split(' '));
      for (const q of questions) {
        assert.ok(preservesAnswers(q,{...q,options:[...q.options].reverse()}));
        if (q.kind==='words') {
          const keyed=q.options.find(c=>c.id===q.correctId)!;
          const english=variantFor(o,{locale:'en',stage})!.exercises.find(e=>e.kind==='words')!;
          assert.equal(keyed.text,english.options.find(c=>c.id===english.correctId)?.text);
        }
      }
    }
  }
});
