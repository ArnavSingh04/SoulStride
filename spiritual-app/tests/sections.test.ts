import assert from 'node:assert/strict';
import {test} from 'node:test';
import {courseGroups} from '../mobile/sections';
import {pack} from '../mobile/content';
import {corpus} from '../sources';
import {getPassage,lineById} from '../sources/reader';
import {authorName} from '../sources/titles';
import {locales} from '../shared/v1';
import inventory from '../sources/course-map/map.json';

const trusted=corpus.passages.filter(p=>p.id.startsWith('group.'));
test('14 complete groups resolve from the reader in order without changing the four prayer lists',()=>{
  assert.equal(trusted.length,14);
  assert.equal(new Set(corpus.lines.map(l=>l.id)).size,corpus.lines.length);
  const lookup=new Map(corpus.lines.map(l=>[l.id,l]));
  for(const [i,group] of trusted.entries()){
    const {id,first,last,count}=inventory.rows[i];
    assert.deepEqual([group.id,group.lineIds[0],group.lineIds.at(-1),group.lineIds.length],[id,first,last,count]);
    assert.deepEqual(group.lineIds,getPassage(last)!.lineIds);
    for(const key of group.lineIds)assert.deepEqual(lookup.get(key),lineById(key));
  }
  assert.deepEqual(trusted.slice(0,9).flatMap(g=>g.lineIds),corpus.prayers[3].lineIds.slice(12,160));
  assert.deepEqual(trusted.flatMap(g=>g.lineIds.map(k=>lookup.get(k)?.order)),Array.from({length:202},(_,i)=>386+i));
});

test('Learn respects the installed edition, including after rollback',()=>{
  for(const locale of locales){
    const older=pack.objectives.filter(o=>o.passageId.startsWith('japji.'));
    assert.deepEqual(courseGroups(older,locale),[]);
    const groups=courseGroups(pack.objectives,locale);
    assert.equal(groups[0].first,40);
    assert.deepEqual(groups.flatMap(g=>g.items),pack.objectives.filter(o=>!older.includes(o)));
    const example=trusted.map(g=>({...pack.objectives[0],passageId:g.id}));
    assert.deepEqual(courseGroups(example,locale).map(s=>s.items.length),[5,4,5]);
    assert.equal(new Set(trusted.map(g=>g.title[locale])).size,14);
  }
});
test('Mahalla 1, 4 and 5 keep distinct attributions in all lesson languages',()=>{
  const authors=trusted.slice(2,5).map(p=>lineById(p.lineIds[0])!.author);
  assert.deepEqual(authors,['Guru Nanak Dev Ji','Guru Ramdas Ji','Guru Arjan Ji']);
  for(const locale of locales){
    const labels=authors.map(a=>authorName(a,locale));
    assert.equal(new Set(labels).size,3);
    assert.ok(labels.every(x=>({en:/Ji$/,hi:/जी$/,pa:/ਜੀ$/})[locale].test(x)));
    assert.equal(authorName('Another writer',locale),'Another writer');
  }
});
