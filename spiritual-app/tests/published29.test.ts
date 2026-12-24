import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {published29} from '../curriculum/life/published';
import {frozen} from '../curriculum/life/frozen29';

// 2.9.0 must keep compiling to manifest 5dc80b17…209a even after the Ang 100
// edition edits its lessons in place. Every 2.9.0 manuscript is pinned here.
const record=JSON.parse(readFileSync(join(__dirname,'../curriculum/life/frozen29/manuscripts.json'),'utf8'));
const hash=(x:unknown)=>createHash('sha256').update(JSON.stringify(x)).digest('hex');

test('2.9.0 compiles from its own manuscripts, whatever the Ang 100 edition changed',()=>{
  a.deepEqual(published29.map(u=>u.id),Object.keys(record.sha256));
  for(const u of published29)a.equal(hash(u),record.sha256[u.id],
    u.id+' changed since 2.9.0. Freeze it first: node scripts/freeze-29.cjs <file>.ts (see curriculum/life/frozen29)');
  for(const id of Object.keys(frozen))a.ok(id in record.sha256,'frozen '+id+' is a 2.9.0 lesson');

});
