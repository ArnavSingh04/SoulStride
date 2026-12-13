import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {pack} from '../mobile/content';
import {win} from '../curriculum/win';
import {corpus} from '../sources';
import {lineById} from '../sources/reader';
import {validatePack} from '../curriculum/validate';

test('the whole Japji path is reachable from a fresh guest or with the sample already completed',()=>{
  assert.deepEqual(validatePack(pack,corpus),[]);
  assert.equal(pack.objectives.find(o=>o.id==='japji.28'),win);
  const path=pack.objectives;
  const japji=path.filter(o=>o.passageId.startsWith('japji.'));
  assert.deepEqual(japji.flatMap(o=>o.lineIds),corpus.prayers.find(p=>p.id==='japji-sahib')!.lineIds);
  assert.equal(japji.at(-1)?.id,'japji.salok');
  const ordered=path.flatMap(o=>o.lineIds.map(k=>lineById(k)?.order));
  assert.deepEqual(ordered,Array.from({length:409},(_,i)=>i+1));
  for(const done of [new Set<string>(),new Set([win.id])]){
    for(const o of path){
      assert.ok(o.prerequisites.every(k=>done.has(k)),o.id);
      done.add(o.id);
    }
    assert.equal(done.size,path.length);
  }
  for(const o of path){
    const passage=corpus.passages.find(p=>p.id===o.passageId)!;
    assert.deepEqual(path.filter(x=>x.passageId===o.passageId).flatMap(x=>x.lineIds),passage.lineIds);
  }
  assert.deepEqual(pack.objectives.map(o=>o.order),pack.objectives.map(o=>o.order).sort((a,b)=>a-b));
});
