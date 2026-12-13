import assert from 'node:assert/strict';
import { test } from 'node:test';

import { creation } from '../curriculum/creation';
import { opening } from '../curriculum/opening';
import { path } from '../curriculum/path';
import { preservesAnswers, validateObjectives } from '../curriculum/validate';
import { win } from '../curriculum/win';
import { eligible, locales, stages, variantFor } from '../shared/v1';
import { corpus, prayerLines } from '../sources';

test('pauris 16–19 cover each verified occurrence once and follow pauri 15',()=>{
  assert.deepEqual(creation[0].prerequisites,['japji.15']);
  assert.equal(creation.at(-1)?.id,'japji.19');
  const references = corpus.passages.slice(16,20).flatMap(p=>p.lineIds);
  assert.deepEqual(references,Array.from({length:63},(_,i)=>'jp.'+(109+i)));
  assert.deepEqual(creation.flatMap(o=>o.lineIds),references);
  for (const id of references) assert.ok(eligible(prayerLines.get(id)!,corpus.editions),id);
  for (const [i,o] of creation.entries()) {
    if (i>0) {
      assert.deepEqual(o.prerequisites,[creation[i-1].id]);
      assert.ok(o.order>creation[i-1].order);
    }
    assert.equal(o.passageId,'japji.'+Math.floor(o.order));
  }
  // The preceding batch is owned separately. Check the entry edge above and
  // run all other validator rules together with the existing authored prose.
  const local=[{...creation[0],prerequisites:[]},...creation.slice(1)];
  assert.deepEqual(validateObjectives([...opening,...path,...local,win],corpus.lines,corpus.passages),[]);
});

test('the Ang change and the altered refrain retain their own anchors',()=>{
  const endings = creation.filter(o=>o.id===o.passageId);
  const cross = endings[1];
  assert.deepEqual(cross.lineIds.slice(3,5),['jp.136','jp.137']);
  assert.deepEqual(cross.lineIds.slice(3,5).map(id=>prayerLines.get(id)?.ang),[3,4]);
  assert.deepEqual(endings.map(o=>o.lineIds.at(-4)),['jp.129','jp.141','jp.153','jp.168']);
  const verses = endings.map(o=>o.quote.split('\n').slice(-4));
  assert.deepEqual(verses.map(v=>v[0].split(' ')[0]),['ਕੁਦਰਤਿ','ਕੁਦਰਤਿ','ਨਾਨਕੁ','ਕੁਦਰਤਿ']);
  assert.equal(new Set(verses.map(v=>v.slice(1).join('\n').replace(/[੦-੯]+॥$/u,''))).size,1);
  assert.deepEqual(verses.map(v=>v[3].slice(-3)),['੧੬॥','੧੭॥','੧੮॥','੧੯॥']);
});

test('all 84 variants preserve the intended reading, follow-up and recall keys',()=>{
  const keys={
    child:['focus.guru.mind','care.dharam.notice','colours.seen.gifts','love.many.sounds',
      'load.seen.speaker','write.words.praise','place.included.sign'],
    teen:['accepted.quality.attention','enough.wait.bus','rivers.contrast.address','attention.possibility.range',
      'slander.help.report','say.detail.use','none.frame.notice'],
    young:['works.turn.extent','power.move.origin','pen.scope.lives','devotees.question.quiet',
      'nanak.self.name','name.language.letters','question.limit.place'],
    adult:['court.rides.list','truth.rota.image','formless.you.vote','givers.scope.one',
      'force.record.scale','none.receive.limit','good.repair.formless']
  };
  assert.equal(creation.flatMap(o=>o.variants).length,84);
  for (const stage of stages) for (const locale of locales) {
    const prompts = new Set<string>();
    const actual = creation.map(o=>{
      const v=variantFor(o,{stage,locale})!;
      assert.equal(v.exercises[0].kind,'words');
      const questions=[...v.exercises,v.recall];
      for (const q of questions) {
        assert.ok(!prompts.has(q.prompt),q.prompt);
        prompts.add(q.prompt);
        assert.ok(preservesAnswers(q,{...q,options:[...q.options].reverse()}));
      }
      return questions.map(q=>q.correctId).join('.');
    });
    assert.deepEqual(actual,keys[stage]);
  }
});
