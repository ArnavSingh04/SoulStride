import assert from 'node:assert/strict';
import { test } from 'node:test';

import { creation } from '../curriculum/creation';
import { opening } from '../curriculum/opening';
import { path } from '../curriculum/path';
import { preservesAnswers, validateObjectives } from '../curriculum/validate';
import { win } from '../curriculum/win';
import { yogis } from '../curriculum/yogis';
import type { Objective } from '../shared/v1';
import { eligible, locales, stages, variantFor } from '../shared/v1';
import { corpus, prayerLines } from '../sources';

test('Japji 28–31 place the original win lesson once between two complementary objectives',()=>{
  const [signs,approved,salute]=yogis;
  assert.strictEqual(approved,win);
  assert.deepEqual(approved.lineIds,['jp.292']);
  assert.equal(approved.id,'japji.28');
  assert.deepEqual(yogis.map(o=>o.order),[27.9,28,28.1,29,30,31]);
  assert.deepEqual(signs.prerequisites,['japji.27']);
  assert.deepEqual(approved.prerequisites,[]);
  assert.deepEqual(salute.prerequisites,[signs.id,approved.id]);
  for(let i=3;i<yogis.length;i++) assert.deepEqual(yogis[i].prerequisites,[yogis[i-1].id]);
  assert.equal(yogis.at(-1)?.id,'japji.31');
  // Check external links separately above and in creation.test.ts. The pack
  // validator checks them again with the other workers’ intervening batches.
  const local=(batch:Objective[])=>[{...batch[0],prerequisites:[]},...batch.slice(1)];
  assert.deepEqual(validateObjectives([...opening,...path,...local(creation),...local(yogis)],
    corpus.lines,corpus.passages),[]);
});

test('22 consecutive eligible occurrences keep the Ang boundary and all four salutations',()=>{
  const ids=yogis.flatMap(o=>o.lineIds);
  assert.deepEqual(ids,Array.from({length:22},(_,i)=>'jp.'+(290+i)));
  assert.deepEqual(ids,corpus.passages.slice(28,32).flatMap(p=>p.lineIds));
  for(const id of ids) assert.ok(eligible(prayerLines.get(id)!,corpus.editions),id);
  assert.deepEqual(yogis[3].lineIds.map(id=>prayerLines.get(id)?.ang),[6,6,6,7,7]);
  const endings=yogis.slice(2);
  assert.deepEqual(endings.map(o=>o.lineIds.at(-2)),['jp.293','jp.298','jp.304','jp.310']);
  const pairs=endings.map(o=>o.quote.split('\n').slice(-2));
  assert.equal(new Set(pairs.map(p=>p.join('\n').slice(0,-3))).size,1);
  assert.deepEqual(pairs.map(p=>p[1].slice(-3)),['੨੮॥','੨੯॥','੩੦॥','੩੧॥']);
  assert.equal(new Set(endings.map(o=>prayerLines.get(ids[ids.indexOf(o.lineIds.at(-2)!)-1])?.original)).size,4);
});

test('wording, reading or application, and recall keep their intended answer across all 72 profiles',()=>{
  const keys={
    child:['enough.play.yes','all.photo.ask','bow.again.age','wisdom.server.slow','keeper.jobs.one','worlds.each.more'],
    teen:['attention.image.focus','mind.honest.notice','one.salute.same','serve.arrow.pace','order.link.human','time.where.store'],
    young:['trust.support.rings','mind.listen.share','without.both.category','each.rule.no','unseen.wonder.sees','watch.creator.maker'],
    adult:['coat.one.limit','all.arrange.both','ages.who.one','pair.bow.both','mother.turn.wonder','work.call.limit']
  };
  assert.equal(yogis.flatMap(o=>o.variants).length,72);
  for(const locale of locales) for(const stage of stages){
    const actual=yogis.map(o=>{
      const v=variantFor(o,{locale,stage})!;
      assert.equal(v.exercises[0].kind,'words');
      const questions=[...v.exercises,v.recall];
      for(const q of questions) assert.ok(preservesAnswers(q,{...q,options:[...q.options].reverse()}));
      return questions.map(q=>q.correctId).join('.');
    });
    assert.deepEqual(actual,keys[stage]);
  }
});
