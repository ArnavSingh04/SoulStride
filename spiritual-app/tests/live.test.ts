import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {Alignment,shape} from '../mobile/live/alignment';
import {corpus} from '../sources';
import {lineById} from '../sources/reader';

const prayers=['japji-sahib','jaap-sahib','sukhmani-sahib','rehraas-sahib'].map(key=>
  corpus.prayers.find(p=>p.id===key)!.lineIds.map(id=>lineById(id)!.original));
const verses=prayers[0];

test('Live requires consistent local evidence, never advances on a duplicate timestamp, and reacquires after a skip',()=>{
  const matcher=new Alignment(verses);
  const reply=(index:number,t:number)=>matcher.match(verses[index],t*1000).accepted;
  assert.equal(reply(0,4),undefined);
  assert.equal(reply(0,5),0);
  assert.equal(reply(0,5),undefined);
  assert.equal(reply(35,6),undefined);
  assert.equal(reply(35,7),35);
  assert.equal(reply(4,8),undefined);
  assert.equal(reply(4,9),4);
  matcher.reset();
  assert.equal(reply(4,10),undefined);
  assert.equal(reply(4,14),undefined);
  assert.equal(reply(4,15),4);
});

test('Live leaves uncertain and indistinguishable lines unassigned, even after an interruption',()=>{
  const matcher=new Alignment(verses);
  const refrain=verses[292];
  assert.equal(shape(refrain),shape(verses[297]));
  assert.equal(shape(refrain),shape(verses[303]));
  assert.equal(shape(refrain),shape(verses[309]));
  let time=0;
  for(const cue of [refrain,refrain,refrain,'','ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ','ਸਤਿ','what time is it','ਅਅਅਅਅਅਅਅਅਅ']){
    time+=1000;
    assert.equal(matcher.match(cue,time).accepted,undefined);
  }
  matcher.reset(292);
  assert.equal(matcher.match('',time+1000).accepted,undefined);
  matcher.reset();
  assert.equal(matcher.match(refrain,time+8000).accepted,undefined);
  assert.equal(matcher.match(refrain,time+9000).accepted,undefined);
});

test('an uncertain boundary cannot become a jump and silence breaks confirmation',()=>{
  const matcher=new Alignment(verses);
  assert.equal(matcher.match(verses[4],1000).accepted,undefined);
  assert.equal(matcher.match(verses[4],2000).accepted,4);
  assert.equal(matcher.match('',3000).accepted,undefined);
  assert.equal(matcher.match(verses[5],4000).accepted,undefined);
  assert.equal(matcher.match(verses[5],5000).accepted,5);
  assert.equal(matcher.match(verses[35],6000).accepted,undefined);
  assert.equal(matcher.match(verses[5],7000).accepted,undefined);
});

test('all four source sequences expose unmodified occurrence indices to the lab aligner',()=>{
  assert.deepEqual(prayers.map(v=>v.length),[385,801,2027,339]);
  for(const lines of prayers){
    const matcher=new Alignment(lines);
    const at=lines.findIndex(line=>shape(line).length>=19&&lines.filter(l=>shape(l)===shape(line)).length===1);
    assert.ok(at>=0);
    assert.equal(matcher.match(lines[at],1000).accepted,undefined);
    assert.equal(matcher.match(lines[at],2000).accepted,at);
  }
});
