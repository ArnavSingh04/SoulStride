import assert from 'node:assert/strict';
import { test } from 'node:test';

import { creation } from '../curriculum/creation';
import { door } from '../curriculum/door';
import { opening } from '../curriculum/opening';
import { path } from '../curriculum/path';
import { realms } from '../curriculum/realms';
import { preservesAnswers, validateObjectives } from '../curriculum/validate';
import { yogis } from '../curriculum/yogis';
import type { Objective } from '../shared/v1';
import { eligible, locales, stages, variantFor } from '../shared/v1';
import { corpus } from '../sources';
import { getPassage, lineById } from '../sources/reader';

const passage=getPassage('sg.8.9ANB')!;
const passages=corpus.passages.some(p=>p.id===passage.id)?corpus.passages:[...corpus.passages,passage];

test('the first So Dar shabad joins the course after the salok and preserves all 24 SGGS references',()=>{
  assert.equal(passage.id,'group.4CW');
  assert.deepEqual(getPassage('sg.9.K69L'),passage);
  assert.deepEqual(door[0].prerequisites,['japji.salok']);
  assert.equal(door.at(-1)?.id,'sodar.1');
  for(const [i,o] of door.entries()) {
    assert.equal(o.passageId,passage.id);
    assert.ok(o.order>=40 && o.order<41);
    if (i) {
      assert.ok(o.order>door[i-1].order);
      assert.deepEqual(o.prerequisites,[door[i-1].id]);
    }
  }
  const ids=door.flatMap(o=>o.lineIds);
  assert.deepEqual(ids,passage.lineIds);
  assert.deepEqual(ids.slice(0,2),['sg.8.9ANB','sg.8.GFAU']);
  assert.deepEqual(ids.slice(9,11),['sg.8.0458','sg.9.7AGV']);
  assert.equal(ids.at(-1),'sg.9.K69L');
  const lines=ids.map(id=>lineById(id)!);
  assert.deepEqual(lines.map(l=>l.order),Array.from({length:24},(_,i)=>i+386));
  assert.ok(lines.every(l=>l.edition==='ss-sggs-1' && eligible(l,corpus.editions)));
  // The entry prerequisite is checked by ID above while Japji is integrated separately.
  const local=(batch:Objective[])=>[{...batch[0],prerequisites:[]},...batch.slice(1)];
  assert.deepEqual(validateObjectives([...opening,...path,...local(creation),...local(yogis),...realms,...local(door)],
    corpus.lines,passages),[]);
});

test('preserve the Raag Aasaa heading, invocation, direct address and exact parallels with Japji pauri 27',()=>{
  const [first,voices,ending]=door.map(o=>o.quote.split('\n'));
  const parallel=corpus.passages.find(p=>p.id==='japji.27')!;
  const japji=parallel.lineIds.map(id=>lineById(id)!.original);
  assert.match(first[0],/^ਸੋ ਦਰੁ ਰਾਗੁ ਆਸਾ ਮਹਲਾ ੧ ॥$/u);
  assert.match(first[1],/^ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ ॥$/u);
  assert.match(first[2],/^ਸੋ ਦਰੁ ਤੇਰਾ ਕੇਹਾ /u);
  assert.match(japji[0],/^ਸੋ ਦਰੁ ਕੇਹਾ /u);
  assert.match(japji[1],/^ਵਾਜੇ ਨਾਦ /u);
  assert.match(first[3],/^ਵਾਜੇ ਤੇਰੇ /u);
  assert.equal(voices.filter(line=>line.startsWith('ਗਾਵਨਿ ਤੁਧਨੋ ')).length,11);
  assert.match(voices[6],/^ਗਾਵਨਿ ਤੁਧਨੋ ਪੰਡਿਤ /u);
  assert.match(japji[9],/^ਗਾਵਨਿ ਪੰਡਿਤ /u);
  assert.ok(ending.slice(0,2).every(line=>line.includes('ਤੁਧਨੋ ਗਾਵਨਿ ')));
  assert.deepEqual(ending.slice(2,4),japji.slice(16,18));
  assert.notEqual(door[2].lineIds[2],parallel.lineIds[16]);
  assert.match(ending[5],/^ਕਰਿ ਕਰਿ ਦੇਖੈ /u);
  assert.match(japji[19],/^ਕਰਿ ਕਰਿ ਵੇਖੈ /u);
  assert.match(ending[7],/॥੧॥$/u);
  assert.match(japji[21],/॥੨੭॥$/u);
});

test('all 36 variants preserve keyed readings, application and recall after a shuffle',()=>{
  const keys={
    child:['your.all.instruments','elements.fire.world','colours.looks.true'],
    teen:['direct.wait.eight','content.brave.continue','mind.ask.more'],
    young:['raag.invocation.first','address.direction.here','turn.either.here'],
    adult:['singers.one.players','made.shine.worlds','live.hope.one']
  };
  assert.equal(door.flatMap(o=>o.variants).length,36);
  for(const locale of locales) for(const stage of stages){
    const actual=door.map(o=>{
      const v=variantFor(o,{locale,stage})!;
      const questions=[...v.exercises,v.recall];
      assert.equal(v.exercises[0].kind,'words');
      for(const q of questions) assert.ok(preservesAnswers(q,{...q,options:[...q.options].reverse()}));
      return questions.map(q=>q.correctId).join('.');
    });
    assert.deepEqual(actual,keys[stage]);
  }
});
