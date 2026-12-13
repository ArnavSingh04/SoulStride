import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {pack} from '../mobile/content';
import {win} from '../curriculum/win';
import {corpus} from '../sources';
import {validatePack} from '../curriculum/validate';

test('the ordered course covers a continuous prefix of Japji, retains the approved example and has no broken edges',()=>{
  assert.deepEqual(validatePack(pack,corpus),[]);
  assert.equal(pack.objectives.find(o=>o.id==='japji.28'),win);
  const path=pack.objectives.filter(o=>o!==win||pack.objectives.some(other=>other.lineIds.includes('jp.291')));
  const ids=path.flatMap(o=>o.lineIds);
  assert.ok(ids.length>=171);
  assert.deepEqual(ids,Array.from({length:ids.length},(_,i)=>'jp.'+String(i+1).padStart(3,'0')));
  for(const o of path){
    const passage=corpus.passages.find(p=>p.id===o.passageId)!;
    assert.deepEqual(path.filter(x=>x.passageId===o.passageId).flatMap(x=>x.lineIds),passage.lineIds);
  }
  assert.deepEqual(pack.objectives.map(o=>o.order),pack.objectives.map(o=>o.order).sort((a,b)=>a-b));
});
