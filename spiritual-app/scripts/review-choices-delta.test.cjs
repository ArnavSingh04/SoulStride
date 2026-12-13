const test=require('node:test');
const assert=require('node:assert/strict');
const {compareEditions,describeOverlap}=require('./review-choices-delta.cjs');
function example(){
  const options=['sun then moon','moon then sun','stars then sun'].map((text,i)=>({
    id:'c'+i,conceptId:'a.'+i,text,feedback:'Check the order.'
  }));
  const recall={id:'later',kind:'recall',prompt:'Which returns first?',correctId:'c0',options};
  const study={...recall,id:'now',kind:'reading',prompt:'What happens in the sky?'};
  return {version:'2.0.0',objectives:[{id:'a',passageId:'p',lineIds:['s'],prerequisites:[],order:1,
    variants:[{locale:'en',stage:'teen',exercises:[study],recall}]}]};
}

test('copy edits preserve learner identity and appended lessons do not displace the prefix',()=>{
  const earlier=example(),later=example();
  later.objectives[0].variants[0].recall.prompt='Which comes first in the reading?';
  later.objectives.push({...later.objectives[0],id:'b',lineIds:['t'],order:2,prerequisites:['a']});
  const result=compareEditions(earlier,later);
  assert.deepEqual(result.changedProfilesByObjective,{a:1});
  assert.equal(result.added.first,'t');
  assert.equal(result.retained.options,6);
});

test('a different outcome, concept or source occurrence invalidates the comparison',()=>{
  for(const change of [
    o=>{o.lineIds=['other'];},
    o=>{o.variants[0].recall.correctId='c2';},
    o=>{o.variants[0].exercises[0].options[1].conceptId='another';}
  ]){
    const later=example();
    change(later.objectives[0]);
    assert.throws(()=>compareEditions(example(),later),assert.AssertionError);
  }
});

test('reused order contrasts are counted once per text pair',()=>{
  const summary=describeOverlap(example());
  assert.equal(summary.questions,2);
  assert.equal(summary.nearPromptPairs,0);
  assert.equal(summary.nearOptionPairs,2);
  assert.equal(summary.reorderings,1);
  assert.equal(summary.otherNearPairs,0);
});
