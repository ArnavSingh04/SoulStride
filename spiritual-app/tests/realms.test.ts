import assert from 'node:assert/strict';
import { test } from 'node:test';

import { creation } from '../curriculum/creation';
import { opening } from '../curriculum/opening';
import { path } from '../curriculum/path';
import { realms } from '../curriculum/realms';
import { preservesAnswers, validateObjectives } from '../curriculum/validate';
import { yogis } from '../curriculum/yogis';
import type { Objective } from '../shared/v1';
import { eligible, locales, stages, variantFor } from '../shared/v1';
import { corpus, prayerLines } from '../sources';

test('all 34 occurrences on Ang 7 continue from pauri 31 through pauri 35',()=>{
  const ids=realms.flatMap(o=>o.lineIds);
  assert.deepEqual(ids,Array.from({length:34},(_,i)=>'jp.'+(312+i)));
  assert.deepEqual(ids,corpus.passages.slice(32,36).flatMap(p=>p.lineIds));
  for (const id of ids) {
    const line=prayerLines.get(id)!;
    assert.equal(line.ang,7);
    assert.ok(eligible(line,corpus.editions));
  }
  assert.equal(realms.at(-1)?.id,'japji.35');
  for (const [i,o] of realms.entries()) {
    const previous=i===0?yogis.at(-1)!:realms[i-1];
    assert.deepEqual(o.prerequisites,[previous.id]);
    assert.ok(o.order>previous.order);
  }
  // Only the entry edges of earlier, independently developed batches are absent.
  const local=(batch:Objective[])=>[{...batch[0],prerequisites:[]},...batch.slice(1)];
  assert.deepEqual(validateObjectives([...opening,...path,...local(creation),...local(yogis),...realms],
    corpus.lines,corpus.passages),[]);
});

test('the wording of the accepted ones differs and the wisdom passage continues across pauris',()=>{
  const [,,earth,court,wisdom]=realms;
  assert.deepEqual(earth.lineIds.slice(-2),['jp.328','jp.329']);
  assert.equal(court.lineIds[0],'jp.330');
  assert.match(prayerLines.get('jp.109')!.original,/ਪੰਚ ਪਰਵਾਣ /u);
  assert.match(court.quote.split('\n')[2],/ਪੰਚ ਪਰਵਾਣੁ /u);
  assert.match(court.quote.split('\n')[0],/^ਕਰਮੀ ਕਰਮੀ /u);
  assert.match(court.quote.split('\n')[3],/^ਨਦਰੀ ਕਰਮਿ /u);
  assert.match(wisdom.quote,/^ਧਰਮ ਖੰਡ .*\nਗਿਆਨ ਖੰਡ /u);
  assert.match(wisdom.quote,/ਅੰਤੁ ਨ ਅੰਤੁ ॥੩੫॥$/u);
  assert.match(prayerLines.get('jp.346')!.original,/^ਗਿਆਨ ਖੰਡ /u);
});

test('all 60 variants keep the intended answer through each language and reversed choice order',()=>{
  const keys={
    child:['one.tongues.times','ask.neither.voice','wind.earth.days','actions.water.did','winds.endless.who'],
    teen:['grace.habit.record','wealth.equal.rank','earth.check.here','there.return.move','speech.range.open'],
    young:['climb.scale.grace','hand.return.method','life.in.names','grace.both.context','wisdom.back.continue'],
    adult:['boast.thanks.rank','life.stay.source','names.affected.care','group.preserve.there','sages.open.ending']
  };
  assert.equal(realms.flatMap(o=>o.variants).length,60);
  for(const locale of locales) for(const stage of stages){
    const actual=realms.map(o=>{
      const v=variantFor(o,{locale,stage})!;
      assert.equal(v.exercises[0].kind,'words');
      const questions=[...v.exercises,v.recall];
      for(const q of questions) assert.ok(preservesAnswers(q,{...q,options:[...q.options].reverse()}));
      return questions.map(q=>q.correctId).join('.');
    });
    assert.deepEqual(actual,keys[stage]);
  }
});
