import {test} from 'node:test';
import assert from 'node:assert/strict';
import {corpus} from '../sources';
import {lineById} from '../sources/reader';
import {pack} from '../mobile/content';
import {courseGroups} from '../mobile/sections';
import {preservesAnswers} from '../curriculum/validate';
import {locales,stages,variantFor} from '../shared/v1';
import {empty,finish,parseState,reviewQueue,shuffled,start,type State} from '../mobile/model';

const section=courseGroups(pack.objectives,'en')[0].items;
const additions=section.slice(3);
test('So Dar keeps five complete shabads and four paired rahau lines, then stops before So Purakh',()=>{
  assert.deepEqual([...new Set(section.map(o=>o.passageId))],['group.4CW','group.9UG','group.SPX','group.DYZ','group.38V']);
  assert.deepEqual(section.flatMap(o=>o.lineIds),corpus.prayers[3].lineIds.slice(12,96));
  const sequence=['sodar.1','sodar.2.opening','sodar.2','sodar.3.opening','sodar.3','sodar.4','sodar.5'];
  assert.deepEqual(additions.map(o=>o.id),sequence.slice(1));
  for(const [i,o] of additions.entries()){
    assert.deepEqual(o.prerequisites,[sequence[i]]);
    assert.equal(o.order,41+[0,.5,1,1.5,2,3][i]);
    assert.equal(o.quote,o.lineIds.map(id=>lineById(id)!.original).join('\n'));
  }
  const pairs=additions.flatMap(o=>o.lineIds.flatMap((id,i)=>lineById(id)!.original.includes('ਰਹਾਉ')?[[o.lineIds[i-1],id]]:[]));
  assert.deepEqual(pairs,[
    ['sg.9.WL9H','sg.9.AX53'],['sg.9.2SET','sg.9.9T2G'],
    ['sg.10.6C6N','sg.10.V7G9'],['sg.10.C143','sg.10.WQNK']
  ]);
  assert.equal(lineById(additions[0].lineIds[0])!.original,lineById(additions[2].lineIds[0])!.original);
  assert.notEqual(additions[0].lineIds[0],additions[2].lineIds[0]);
  assert.equal(additions[3].lineIds.indexOf('sg.10.CSBR'),additions[3].lineIds.indexOf('sg.9.KAQZ')+1);
});

test('new choices retain the reviewed meaning and feedback across 20 orderings in all profiles',()=>{
  const keys={
    child:['how.point.none','speaker.pages.virtues','name.want.bowl','gift.day.again','friend.speaker.together.light','chicks.feed.rocks'],
    teen:['master.both.deep','grace.shift.without','how.return.hard','everyone.five.speaker','thirst.receive.replay.qualities','beloved.sit.grace'],
    young:['together.grain.limit','achievements.thanks.unhindered','mother.question.sahib','forget.warning.without','companion.address.carry.fourth','fear.call.mind'],
    adult:['absorbed.pause.see','give.listen.shaper','that.company.remember','unique.share.maker','refuge.found.swap.light','each.share.palm']
  };
  for(const stage of stages)for(const locale of locales){
    assert.deepEqual(additions.map(o=>{
      const v=variantFor(o,{locale,stage})!;
      const questions=[...v.exercises,v.recall];
      for(const q of questions)for(let i=0;i<20;i++){
        assert.ok(preservesAnswers(q,{...q,options:shuffled(q.options,i*103079)}));
      }
      return questions.map(q=>q.correctId).join('.');
    }),keys[stage]);
  }
});

test('every learner can finish the ordered course offline with one review and one completion per lesson',()=>{
  const restart=(s:State)=>parseState(JSON.stringify(s));
  const date=new Date(2026,10,10,12),later=new Date(2026,10,13,12);
  const ids=pack.objectives.map(o=>o.id);
  for(const stage of stages)for(const locale of locales){
    let state:State={...empty,locale,stage,ready:true};
    for(const o of pack.objectives){
      const v=variantFor(o,{locale,stage})!;
      assert.ok(o.prerequisites.every(id=>state.done[id]));
      state=restart(start(state,o));
      for(const [i,q] of v.exercises.entries()){
        state=restart({...state,step:{...state.step!,index:i+1}});
        assert.equal(finish(state,v.exercises.length,date),state);
        const choices=shuffled(q.options,state.step!.seed+(i+1)*7919);
        assert.equal(choices.filter(x=>x.id===q.correctId).length,1);
      }
      state=restart(finish({...state,step:{...state.step!,index:v.exercises.length+1}},v.exercises.length,date));
      assert.equal(state.done[o.id].score,100);
    }
    assert.deepEqual(reviewQueue(state,'2026-11-11'),[]);
    assert.deepEqual(reviewQueue(state,'2026-11-13'),ids);
    for(const o of pack.objectives){
      const q=variantFor(o,{locale,stage})!.recall;
      assert.equal(q.options.filter(x=>x.id===q.correctId).length,1);
      state=restart(start(state,o,true));
      state=finish({...state,step:{...state.step!,index:1}},1,later);
    }
    assert.deepEqual(reviewQueue(state,'2026-11-14'),[]);
    assert.deepEqual(Object.keys(state.done),ids);
    assert.equal(new Set(state.pending.map(e=>e.eventId)).size,ids.length*2);
  }
});
