const {test}=require('node:test');
const assert=require('node:assert/strict');
const {strictlyLongest,inspect,stats}=require('./review-choices.cjs');
const question={id:'example',kind:'application',correctId:'a',options:[{id:'a',text:'one two'},{id:'b',text:'seven'}]};
test('a tie is not a length cue and shuffle does not affect measurement',()=>{
  const length=s=>[...s].length;
  assert.equal(strictlyLongest(question,length),true);
  assert.equal(strictlyLongest({...question,options:question.options.slice().reverse()},length),true);
  assert.equal(strictlyLongest({...question,options:[...question.options,{id:'c',text:'rainbow'}]},length),false);
  assert.throws(()=>strictlyLongest({...question,correctId:'z'},length));
});
test('count each application once, excluding word and recall questions',()=>{
  const course={objectives:[{id:'example',variants:[{locale:'pa',stage:'teen',recall:question,exercises:[
    {...question,kind:'words'},question,{...question,options:[{id:'a',text:'ਪਿਆਰ'},{id:'b',text:'ਜੀ'}]}
  ]}]}]};
  assert.deepEqual(stats(inspect(course)),{questions:2,characters:2,words:1});
});
