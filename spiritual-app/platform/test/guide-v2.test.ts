import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {fresh} from './fixture';
import {catalogue} from '../guide-v2/catalogue';
import {focusFor} from '../guide-v2/notes';
import {prepare,stageIndex,verifyIndex,activate,activeRevision} from '../guide-v2/publication';
import {searchReader} from '../guide-v2/reader';
import {dimensions} from '../guide-v2/titan';

// Synthetic vectors exercise pgvector encoding, integrity and routing only.
// The hosted semantic and answer evaluation is a separate operator command.
test('full staging rehearsal, interrupted batches, exact reader search and atomic rollback',{timeout:240000},async t=>{
  const db=await fresh();
  t.after(()=>db.close());
  const sql=readFileSync(new URL('../002-guide.sql',import.meta.url),'utf8');
  await db.exec(sql);await db.exec(sql);
  const c=await catalogue(),notes=focusFor(c);
  const vectors=new Map([...c.spans,...notes].map((span,i)=>{
    const raw=Array.from({length:dimensions},(_,n)=>Math.sin(n+i+1));
    const norm=Math.hypot(...raw);
    return [span.input_hash,{vector:raw.map(x=>x/norm),tokens:30}];
  }));
  const p=await prepare(vectors,c);
  await assert.rejects(stageIndex(db,p,n=>{if(n===3)throw Error('Interrupted')}),/Interrupted/);
  await assert.rejects(activate(db,p.revision,'pilot'));
  assert.equal(await activeRevision(db),'pilot');
  const id=await stageIndex(db,p);
  assert.equal(id,await stageIndex(db,p));
  assert.equal((await verifyIndex(db,p.revision)).build,id);
  assert.deepEqual(await searchReader(db,'man jeetai',false,40),[]);
  await activate(db,p.revision,'pilot');
  await assert.rejects(activate(db,'pilot','not-current'));
  assert.equal(await activeRevision(db),p.revision);
  await db.exec('SET ROLE soul_api');
  await assert.rejects(db.query('UPDATE soul.guide_channel SET build=NULL'));
  await assert.rejects(db.query('UPDATE soul.guide_lines SET original=$1',['changed']));
  await assert.rejects(db.query('DELETE FROM soul.guide_spans'));
  for(const q of ['ਮਨਿ ਜੀਤੈ','man jeetai','मनि जीतै','s j m j','ਸ ਜ ਮ ਜ','स ज म ज']){
    const hits=await searchReader(db,q,q.split(' ').length===4,60);
    assert.ok(hits.some(r=>r.id==='jp.292'),q);
    assert.ok(hits.length<=40);
  }
  for(const seq of [56,30001,60112,60555]){
    const original=c.rows[seq-1];
    for(const q of [original.original,original.roman,original.deva]){
      assert.ok((await searchReader(db,q,false,40)).some(r=>r.seq===seq));
    }
  }
  await db.exec('RESET ROLE');
  await activate(db,'pilot',p.revision);
  assert.equal(await activeRevision(db),'pilot');
  await db.query("UPDATE soul.guide_lines SET original='changed' WHERE seq=490 AND build=$1",[id]);
  await assert.rejects(activate(db,p.revision,'pilot'),/hash mismatch/);
  assert.equal(await activeRevision(db),'pilot');
});
