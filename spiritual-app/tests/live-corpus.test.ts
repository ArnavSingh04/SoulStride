import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {pageText} from '../sources/pages';
import {getAng} from '../sources/reader';
import {occurrence} from '../mobile/reading';
import {targetFor} from '../mobile/live/sggs';
import {coverage} from '../bench/coverage';
import {encodeCorpus,rowsFromPages,LiveCorpus} from '../shared/live/corpus';
import {Matcher} from '../shared/live/matcher';
import {Tracker} from '../shared/live/tracker';
import {gurmukhiKey,queryKey,romanKey} from '../shared/live/phonetic';

// Corpus coverage only: written text, never microphone recognition.
test('corpus coverage: every ID, adjacency and Reader link; fragments from all 1,430 Angs',()=>{
  const r=coverage({stride:5,quick:true});
  assert.equal(r.occurrences,60555);
  assert.equal(r.angs,1430);
  assert.equal(r.uniqueIds,60555);
  assert.equal(r.idMismatch,0);
  assert.equal(r.keyMismatch,0);
  assert.equal(r.adjacencyChecked,60554);
  assert.equal(r.adjacencyBroken,0);
  assert.equal(r.crossAng,1429);
  assert.equal(r.groupsContiguous,true);
  assert.equal(r.readerLinked,Math.ceil(60555/5));
  assert.deepEqual(r.readerMismatch,[]);
  assert.equal(r.distinct.angsWithFragment,1430);
  // One middle fragment per Ang here; the full run (bench/coverage.ts) uses three and covers all 1,430.
  assert.ok(r.distinct.angsCovered>=1420,'angs covered '+r.distinct.angsCovered);
  assert.ok(r.distinct.exact+r.distinct.tiedWithTrue>=0.995*r.distinct.trials);
  assert.ok(r.crossLine.exact>=0.95*r.crossLine.trials);
  assert.ok(r.roman.exact>=0.99*r.roman.trials);
  assert.ok(r.nearMiss.inTop3>=0.99*r.nearMiss.trials);
  assert.ok(r.repetition.exact>=0.98*r.repetition.trials);
  assert.equal(r.ambiguous.trackerLocks,0);
  assert.equal(r.ambiguous.wrongLocks,0);
  assert.ok(r.ambiguous.tiedAtTop>=0.9*r.ambiguous.groups);
  assert.equal(r.outOfCorpus.falseLocks,0);
  assert.ok(r.assetBytes<2_000_000&&r.indexBytes<2_000_000);
});

const live=new LiveCorpus(encodeCorpus(rowsFromPages(pageText)));
const matcher=new Matcher(live);
const run=(texts:string[])=>{const t=new Tracker(matcher);return texts.map(x=>t.observe(queryKey(x)))};

test('matching forms fold script variants, Roman, word boundaries and stretched syllables',()=>{
  assert.equal(gurmukhiKey('ਨਾਮੁ'),gurmukhiKey('ਨਾਮ'));
  assert.equal(gurmukhiKey('ਹਰਿ ਹਰਿ'),gurmukhiKey('ਹਰਿਹਰਿ'));
  assert.equal(gurmukhiKey('ਖ਼ਸਮ'),gurmukhiKey('ਖਸਮ'));
  assert.equal(gurmukhiKey('ਸੰਤ'),gurmukhiKey('ਸਂਤ'));
  assert.equal(queryKey('ਨਾਆਆਮ ਨਾਮ ਨਾਮ'),gurmukhiKey('ਨਾਮ'));
  assert.equal(romanKey('aad sach jugaad sach'),gurmukhiKey('ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ'));
  assert.equal(queryKey(''),'');
});

test('the target for an index opens the same occurrence in the Reader, Japji in its prayer',()=>{
  for(const i of [0,384,385,1000,30000,60554]){
    const target=targetFor(live,i)!;
    assert.equal(occurrence(target.seq,target.index)!.id,live.id(i));
  }
  assert.equal(targetFor(live,7)!.seq,'japji-sahib');
  assert.equal(targetFor(live,60554)!.seq,'ang:1430');
});

test('repeated occurrence IDs stay distinct candidates and a shared refrain never locks alone',()=>{
  const refrain='ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥';
  const found=matcher.search(refrain,12);
  for(const n of [292,297,303,309])assert.ok(found.some(c=>c.line===n),'copy '+n);
  assert.ok(new Set(found.map(c=>c.line)).size===found.length);
  assert.ok(run([refrain,refrain,refrain,refrain]).every(s=>s.state!=='locked'));
  // Mool Mantar appears at many Raag openings: ambiguous until the next line.
  const mool=getAng(1)[0].original;
  const states=run([mool,mool,'॥ ਜਪੁ ॥ ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ ॥','ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ ॥']);
  assert.equal(states[1].state==='locked',false);
  assert.ok(states.slice(2).some(s=>s.state==='locked'&&s.line===2),JSON.stringify(states.map(s=>[s.state,s.line])));
});

test('mid-line starts, repetition, rahao returns, skips and backward moves follow the same shabad',()=>{
  const a=getAng(1000).map(l=>l.original);
  const base=live.indexOf(getAng(1000)[0].id);
  const words=(s:string)=>s.split(' ');
  const states=run([
    words(a[1]).slice(2).join(' '),   // joined mid-line
    a[1],a[2],a[2],a[2],              // repetition and a slower tempo
    a[3],a[4],                        // into the rahao
    a[1],                             // back to the first verse
    a[4],                             // return to rahao
    a[6]                              // skip ahead
  ]);
  const lines=states.map(s=>s.state==='locked'?s.line-base:-1);
  assert.deepEqual(lines.slice(1),[1,2,2,2,3,4,1,4,6]);
  // No jump ever left the shabad.
  assert.ok(states.every(s=>s.line<0||live.group[s.line]===live.group[base+1]));
});

test('silence, simran, speech and music-like noise never open an Ang; a held lock survives them',()=>{
  const noise=['','ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ','ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖਾਲਸਾ ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫਤਿਹ','ਆਆਆ ਆਆਆ ਆਆਆ',
    'ਸੰਗਤ ਜੀ ਹੁਣ ਅਸੀਂ ਅਗਲਾ ਸ਼ਬਦ ਸਰਵਣ ਕਰਾਂਗੇ','please keep your phones on silent','ਤਾ ਨਾ ਨਾ ਤਾ ਧਿਨ ਧਿਨ'];
  assert.ok(run([...noise,...noise]).every(s=>s.state==='searching'&&s.line<0));
  const a=getAng(523).map(l=>l.original);
  const t=new Tracker(matcher);
  t.observe(queryKey(a[2]));
  const locked=t.observe(queryKey(a[2]));
  assert.equal(locked.state,'locked');
  for(const x of [...noise,...noise]){
    const s=t.observe(queryKey(x));
    assert.equal(s.line,locked.line);
    assert.equal(s.fresh,false);
  }
});

test('index size and search cost stay small enough for a phone',()=>{
  const json=JSON.stringify(live.asset);
  assert.ok(json.length<1_800_000,'asset '+json.length);
  assert.ok(matcher.bytes<1_800_000,'index '+matcher.bytes);
  const started=performance.now();
  for(let i=0;i<200;i++)matcher.searchKey(live.keys[(i*311)%live.count]+live.keys[(i*311+1)%live.count],8);
  assert.ok((performance.now()-started)/200<25);
});
