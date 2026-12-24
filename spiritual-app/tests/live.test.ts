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

// Proof of the Preview 120 boundary (kept in alignment.ts for reproducibility):
// the optional 184 MB model decodes unconstrained Gurmukhi, but the session
// built its aligner from spoken.lineIds, so only Japji could ever match.
test('baseline: the Preview 120 aligner was limited to Japji lines; the recogniser itself is unconstrained',async()=>{
  const {readFileSync}=await import('node:fs');
  const files=readFileSync('modules/live/android/src/main/java/app/soulstride/live/ModelFiles.kt','utf8');
  assert.match(files,/"model\.int8\.onnx", 184311219L/);
  assert.match(files,/"edge-vocab\.json", 2658L/);
  const decoder=readFileSync('modules/live/android/src/main/java/app/soulstride/live/Recognizer.kt','utf8');
  // Greedy CTC over 257 classes with blank 256: no lexicon, grammar or Japji prior.
  assert.match(decoder,/for \(j in 0\.\.256\)/);
  assert.doesNotMatch(decoder,/japji|lineIds|lexicon/i);
  const {getAng}=await import('../sources/reader');
  const other=getAng(1000)[1].original;
  const old=new Alignment(verses);
  assert.equal(old.match(other,1000).accepted,undefined);
  assert.equal(old.match(other,2000).accepted,undefined);
  const {pageText}=await import('../sources/pages');
  const {encodeCorpus,rowsFromPages,LiveCorpus}=await import('../shared/live/corpus');
  const {Matcher}=await import('../shared/live/matcher');
  const {Tracker}=await import('../shared/live/tracker');
  const {queryKey}=await import('../shared/live/phonetic');
  const live=new LiveCorpus(encodeCorpus(rowsFromPages(pageText)));
  const tracker=new Tracker(new Matcher(live));
  tracker.observe(queryKey(other));
  const s=tracker.observe(queryKey(other));
  assert.equal(s.state,'locked');
  assert.equal(live.id(s.line),getAng(1000)[1].id);
});
