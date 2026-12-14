import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {mkdtempSync,readFileSync,rmdirSync,unlinkSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {catalogue} from '../guide-v2/catalogue';
import {cachePath,estimate,fill,readCache} from '../guide-v2/cache';
import {dimensions,inputDigest,validEmbedding} from '../guide-v2/titan';
import {CARD,MAX_EMBED,MAX_CONTEXT,MAX_BEFORE_REVIEW,MAX_REVIEW_TOKENS,MAX_TOKENS,cost,maximum} from '../pricing';
import {holdout} from '../guide-v2/holdout';
import {focusFor} from '../guide-v2/notes';
import {aliases,initialsKey,searchReader} from '../guide-v2/reader';
import {literalKey} from '../guide-v2/terms';
import {date} from './fixture';

test('every occurrence is present in contextual passage order before any paid call',async()=>{
  const c=await catalogue();
  const {rows,groups,spans}=c;
  const notes=focusFor(c);
  assert.ok(notes.length>=64);
  for(const note of notes){
    assert.ok(!note.hints.split(/\s+/).some(t=>/[\u0900-\u097F]/.test(t)&&/[\u0A00-\u0A7F]/.test(t)));
    assert.ok(!holdout.some(x=>note.input.includes(x.question)));
  }
  assert.equal(rows.length,60555);
  assert.equal(groups.size,5550);
  assert.equal(new Set(rows.map(r=>r.ang)).size,1430);
  assert.equal(new Set(rows.map(r=>r.group_id)).size,5549);
  assert.ok(!rows.some(r=>r.id.startsWith('dg.')));
  assert.equal(holdout.length,38);
  assert.equal(estimate(spans).unique,5667);
  const shabad=groups.get('group.HH3')!;
  assert.equal(shabad.length,27);
  assert.equal(shabad[0].heading,true);
  assert.equal(shabad[0].ang,1289);
  assert.equal(shabad.at(-1)?.ang,1290);
  const body=spans.find(s=>s.passage==='group.HH3')!;
  assert.equal(body.input,shabad.map(s=>s.original).join('\n'));
  assert.deepEqual(rows.filter(r=>r.original==='ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥').slice(0,4).map(r=>r.id),
    ['jp.293','jp.298','jp.304','jp.310']);
  const all=spans.flatMap(s=>rows.slice(s.first_seq-1,s.last_seq).map(r=>r.id));
  assert.deepEqual(all,rows.map(r=>r.id));
  const pilot=aliases(rows[291]);
  for(const phrase of ['man jeetai','ਮਨਿ ਜੀਤੈ','मनि जीतै'])assert.ok(pilot.searchable.includes(literalKey(phrase)),phrase);
  for(const pattern of ['s j m j','ਸ ਜ ਮ ਜ','स ज म ज'])assert.ok(pilot.initials.includes(initialsKey(pattern,true)),pattern);
  const db={query:async(_sql:string,args?:unknown[])=>{assert.equal(args?.[1],40);return {rows:[]}},
    transaction:async()=>{throw Error('No transaction')}};
  await searchReader(db,'s j m j',true,99);
  assert.deepEqual(await searchReader(db,' ',true,1),[]);
  for(const span of spans){
    assert.ok(Buffer.byteLength(span.input)<=6000);
    assert.equal(span.input_hash,inputDigest(span.input));
  }
});

test('embedding and chat share one reservation and enforce separate token bounds',()=>{
  const text={input:MAX_CONTEXT,output:MAX_TOKENS};
  assert.ok(cost(maximum.guide)>cost(text));
  assert.ok(cost({...text,embedding:MAX_EMBED})<cost(maximum.guide));
  assert.equal(cost({input:MAX_BEFORE_REVIEW,output:MAX_TOKENS,embedding:MAX_EMBED,
    review:{input:MAX_CONTEXT,output:MAX_REVIEW_TOKENS}}),cost(maximum.guide));
  for(const review of [{input:-1,output:2},{input:3,output:NaN},{input:2,output:-1},
    {input:MAX_CONTEXT+1,output:5},{input:1,output:MAX_REVIEW_TOKENS+1},{input:1.5,output:0}])
    assert.throws(()=>cost({input:20,output:30,review}));
  assert.throws(()=>cost({input:MAX_BEFORE_REVIEW+1,output:0,review:{input:0,output:0}}));
  for(const embedding of [-1,NaN,0.5,MAX_EMBED+1])assert.throws(()=>cost({...text,embedding}));
  assert.equal(cost({input:0,output:0,embedding:MAX_EMBED}),375);
  assert.ok(!validEmbedding({vector:[NaN],tokens:3}));
  assert.ok(!validEmbedding({vector:new Array(dimensions).fill(0),tokens:4}));
});

test('durable cache deduplicates, blocks replays after lost responses and rejects corruption',async t=>{
  let sent=0;
  const dir=mkdtempSync(join(tmpdir(),'guide-cache-'));
  const path=cachePath(dir);
  t.after(()=>{unlinkSync(path);rmdirSync(dir)});
  const clock=()=>date;
  const input='Synthetic sample for cache test';
  const job={input,input_hash:inputDigest(input)};
  const vector=Array.from({length:dimensions},(_,i)=>i===0?1:0);
  const embed=async()=>{sent++;return {tokens:42,vector}};
  await assert.rejects(fill([job],path,embed,()=>new Date(CARD.expires)));
  assert.equal(sent,0);
  await fill([job,job],path,embed,clock);
  await fill([job],path,embed,clock);
  assert.equal(sent,1);
  const bad={input:'No receipt',input_hash:inputDigest('No receipt')};
  await assert.rejects(fill([bad],path,async()=>{sent++;throw Error('sensitive')},clock));
  await assert.rejects(fill([job,bad],path,embed,clock));
  assert.equal(sent,2);
  const cache=readCache(path);
  assert.equal(cache.tokens,42);
  assert.equal(cache.unknown.size,1);
  assert.equal(estimate([job,bad],cache).unresolvedHolds,375);
  const bytes=readFileSync(path,'utf8');
  assert.ok(!bytes.includes(job.input));
  writeFileSync(path,bytes.replace('"tokens":42','"tokens":9'));
  assert.throws(()=>readCache(path),/checksum/);
});
