import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { pilotLines } from '../shared/pilot';
import { eligible } from '../shared/v1';
import { corpus } from '../sources';
import rows from '../sources/pilot.json';

test('pilot reproduces original Gurmukhi from the pinned prayer ordinals',()=>{
  const legacy=JSON.parse(readFileSync('data/prayers.json','utf8'));
  const japji=legacy.files.find((f:{filename:string})=>f.filename==='japji sahib.html').lines;
  const digest=createHash('sha256').update(JSON.stringify(rows)).digest('hex');
  assert.equal(digest,corpus.editions.find(e=>e.id==='ss-japji-1')?.sha256);
  for (const [order,ang,original] of rows as [number,number,string][]) {
    const line=corpus.lines.find(l=>l.id==='jp.'+String(order).padStart(3,'0'));
    assert.ok(line && eligible(line,corpus.editions));
    assert.equal(line.ang,ang);
    assert.equal(line.original,original);
    assert.equal(japji[order-1].punjabi_line,line.original);
  }
  for(const line of pilotLines) assert.deepEqual(corpus.lines.find(l=>l.id===line.id),line);
});

test('identical refrains are separate occurrences, even across Ang boundaries',()=>{
  const byId=new Map(corpus.lines.map(line=>[line.id,line]));
  const a=byId.get('jp.293'), b=byId.get('jp.298');
  assert.ok(a && b);
  assert.equal(a.original,b.original);
  assert.deepEqual([a.ang,b.ang],[6,7]);
  const passage=corpus.passages.find(p=>p.id==='japji.29');
  assert.deepEqual(passage?.lineIds.map(id=>byId.get(id)?.ang),[6,6,6,7,7]);
  assert.ok(corpus.passages.find(p=>p.id==='japji.28')?.lineIds.includes('jp.292'));
});
