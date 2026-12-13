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

const v2=require('./review-choices-v2.cjs');
test('choose-longest receives fractional credit for ties against item-specific chance',()=>{
  const binary={...question,options:[{id:'a',text:'one two'},{id:'b',text:'rainbow'}]};
  const triple={...question,options:[...question.options,{id:'c',text:'five'}]};
  const complete=q=>({...q,prompt:'Which?',options:q.options.map(x=>({...x,feedback:'Review.'}))});
  const pack={objectives:[{id:'book',variants:[{stage:'young',locale:'en',
    exercises:[complete(binary)],recall:complete({...triple,kind:'recall'})}]}]};
  const {rows}=v2.inspect(pack);
  const result=v2.stats(rows);
  assert.equal(result.chance,41.67);
  assert.equal(result.chars.uniqueLongest,1);
  assert.equal(result.chars.longest,75);
  assert.equal(result.words.longest,100);
  assert.equal(result.chars.shortest,25);
  assert.equal(result.words.shortest,0);
  assert.deepEqual(result.positions,{1:2});
});
test('visual duplicates, hidden script and a broken key prevent v2 choice review',()=>{
  const option=(id,text)=>({id,text,feedback:'Complete.'});
  const run=options=>v2.inspect({objectives:[{id:'unit',variants:[{
    stage:'teen',locale:'hi',exercises:[],recall:{id:'later',correctId:'a',options}
  }]}]});
  assert.throws(()=>run([option('a','नाम'),option('b','नाम।')]),/Equivalent/);
  assert.throws(()=>run([option('a','नाम'),option('b','ਨਾਮ')]),/Hidden/);
  assert.throws(()=>run([option('c','नाम'),option('b','घर')]),/Invalid key/);
});
