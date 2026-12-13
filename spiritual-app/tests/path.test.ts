import assert from 'node:assert/strict';
import { test } from 'node:test';

import { opening } from '../curriculum/opening';
import { path } from '../curriculum/path';
import { validateObjectives } from '../curriculum/validate';
import { win } from '../curriculum/win';
import { locales, stages, variantFor } from '../shared/v1';
import { corpus } from '../sources';

test('pauri batches are valid with opening and preview, with no coverage gaps',()=>{
  assert.deepEqual(validateObjectives([...opening,...path,win],corpus.lines,corpus.passages),[]);
  const sections=[...new Set(path.map(o=>o.passageId))];
  assert.deepEqual(sections,sections.map((_,i)=>'japji.'+(i+1)));
  const ids=sections.flatMap(section=>corpus.passages.find(p=>p.id===section)!.lineIds);
  assert.deepEqual(path.flatMap(o=>o.lineIds),ids);
  for (const [i,o] of path.entries()) {
    assert.deepEqual(o.prerequisites,[i===0?'japji.time':path[i-1].id]);
    assert.ok(o.order>(i===0?0.5:path[i-1].order));
    assert.equal(o.variants.length,stages.length*locales.length);
  }
});

test('the questions and response in pauri one preserve intent in each locale',()=>{
  const keys={
    child:['quiet','lips','hunger','how','tell','walk'],
    teen:['hunger','enjoy','outside','barrier','correct','answer'],
    young:['repeated','limits','silence','walk','admit','verb'],
    adult:['one','depend','hunger','wall','boundary','speak']
  };
  for (const locale of locales) for (const stage of stages){
    const actual=path.filter(o=>o.passageId==='japji.1').flatMap(o=>{
      const v=variantFor(o,{locale,stage})!;
      return [...v.exercises,v.recall].map(q=>q.correctId);
    });
    assert.deepEqual(actual,keys[stage]);
  }
});

test('pauri two distinguishes universal scope from understanding and ego',()=>{
  const keys={
    child:['all','part','nobody'],
    teen:['pain','include','room','ego'],
    young:['unsaid','inside','ego'],
    adult:['scope','listen','ego']
  };
  const pauri=path.find(o=>o.id==='japji.2')!;
  for (const locale of locales) for (const stage of stages){
    const v=variantFor(pauri,{locale,stage})!;
    assert.deepEqual([...v.exercises,v.recall].map(q=>q.correctId),keys[stage]);
  }
});

test('pauri three keeps the far/near pair across the Ang and the shift to receiving',()=>{
  const pair=path.filter(o=>o.passageId==='japji.3');
  const [voices,giving]=pair;
  assert.equal(voices.quote.split('\n').filter(l=>l.startsWith('ਗਾਵੈ ਕੋ ')).length,8);
  assert.deepEqual(voices.lineIds.slice(-2),['jp.023','jp.024']);
  assert.deepEqual(voices.lineIds.slice(-2).map(id=>corpus.lines.find(l=>l.id===id)?.ang),[1,2]);
  assert.equal(giving.ang,2);
  const keys={
    child:['gift','voices','power','receive','one','ages'],
    teen:['near','both','open','count','giver','takers'],
    young:['study','rhythm','gift','take','shift','order'],
    adult:['dust','hold','common','free','share','human']
  };
  for (const locale of locales) for (const stage of stages) {
    const actual=pair.flatMap(o=>{
      const v=variantFor(o,{locale,stage})!;
      return [...v.exercises,v.recall].map(q=>q.correctId);
    });
    assert.deepEqual(actual,keys[stage]);
  }
});

function checkIntent(section:string,keys:Record<typeof stages[number],string[]>) {
  const parts=path.filter(o=>o.passageId===section);
  for (const locale of locales) for (const stage of stages) {
    const actual=parts.flatMap(o=>{
      const v=variantFor(o,{locale,stage})!;
      return [...v.exercises,v.recall].map(q=>q.correctId);
    });
    assert.deepEqual(actual,keys[stage]);
  }
}

test('pauri four connects asking and offering to remembrance and grace',()=>{
  checkIntent('japji.4',{
    child:['ask','remember','dawn'],
    teen:['say','reflect','think'],
    young:['giver','grace','love'],
    adult:['practice','return','grace']
  });
});

test('pauri five holds singing with listening and love, then traces one Giver for all',()=>{
  checkIntent('japji.5',{
    child:['hear','together','love','all','one','remember'],
    teen:['love','both','virtues','guru','one','giver'],
    young:['make','serve','love','limit','insight','guru'],
    adult:['home','hear','listen','wish','welcome','pair']
  });
});

test('the returned prayer has two anchors, distinct lead-ins and different closing numerals',()=>{
  checkIntent('japji.6',{
    child:['mind','teaching','giver'],
    teen:['gems','example','number'],
    young:['if','listen','hear'],
    adult:['creation','insight','jewels']
  });
  const p5=path.find(o=>o.id==='japji.5.giver')!;
  const p6=path.find(o=>o.id==='japji.6')!;
  assert.deepEqual(p5.lineIds.slice(-2),['jp.047','jp.048']);
  assert.deepEqual(p6.lineIds.slice(-2),['jp.052','jp.053']);
  const a=p5.quote.split('\n').slice(-3);
  const b=p6.quote.split('\n').slice(-3);
  assert.notEqual(a[0],b[0]);
  assert.equal(a[1],b[1]);
  assert.match(a[2],/॥੫॥$/);
  assert.match(b[2],/॥੬॥$/);
  assert.equal(a[2].slice(0,-3),b[2].slice(0,-3));
});

test('pauri seven separates reputation and grace and retains the gift of qualities',()=>{
  checkIntent('japji.7',{
    child:['name','yes','notice'],
    teen:['grace','reach','grow'],
    young:['low','gift','both'],
    adult:['direction','thanks','both']
  });
});

test('pauri eight introduces attentive listening and the two closing lines',()=>{
  checkIntent('japji.8',{
    child:['listen','sky','pause'],
    teen:['people','beat','before'],
    young:['death','hold','joy'],
    adult:['pair','sit','joy']
  });
});

test('pauri nine keeps changed speech and the cross-Ang refrain in context',()=>{
  checkIntent('japji.9',{
    child:['praise','same','listen'],
    teen:['turn','draft','praise'],
    young:['body','both','texts'],
    adult:['number','pair','pain']
  });
  const p9=path.find(o=>o.id==='japji.9')!;
  assert.deepEqual(p9.lineIds.slice(-2).map(id=>corpus.lines.find(l=>l.id===id)?.ang),[2,3]);
});

test('pauri ten keeps contentment, pilgrimage, study and ease in sequence',()=>{
  checkIntent('japji.10',{
    child:['enough','stars','listen'],
    teen:['read','say','ease'],
    young:['bath','image','first'],
    adult:['ease','return','study']
  });
});

test('four listening pauris retain different settings and the shared refrain',()=>{
  checkIntent('japji.11',{
    child:['path','lost','listen'],
    teen:['qualities','try','deep'],
    young:['king','who','pir'],
    adult:['deep','return','pools']
  });
  const four=path.filter(o=>o.order>=8 && o.order<12);
  assert.equal(four.length,4);
  const numerals=['੮','੯','੧੦','੧੧'];
  for (const [i,o] of four.entries()) {
    const lines=o.quote.split('\n');
    assert.equal(lines.length,6);
    assert.equal(lines.filter(l=>l.startsWith('ਸੁਣਿਐ ')).length,5);
    assert.equal(lines[4],'ਨਾਨਕ ਭਗਤਾ ਸਦਾ ਵਿਗਾਸੁ ॥');
    assert.equal(lines[5],'ਸੁਣਿਐ ਦੂਖ ਪਾਪ ਕਾ ਨਾਸੁ ॥'+numerals[i]+'॥');
  }
  assert.equal(new Set(four.flatMap(o=>o.lineIds)).size,24);
  assert.equal(new Set(four.map(o=>o.quote.split('\n')[3])).size,4);
});
