import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
import {active,editionStorage} from '../mobile/packStorage';
import {installPack,readPack} from '../mobile/packs';
import {pack} from '../mobile/content';
import {corpus} from '../sources';

test('file-backed snapshots retain rollback, migrate legacy keys and survive a partial write',async()=>{
  const data=new Map<string,string>();
  const meta=new Map<string,string>();
  const hash=async(body:string)=>createHash('sha256').update(body).digest('hex');
  let torn=false;
  const store=editionStorage({
    getItem:async k=>meta.get(k)??null,
    setItem:async(k,v)=>{assert.ok(v.length<500);meta.set(k,v)}
  },{
    read:async id=>data.get(id)??null,
    write:async(id,v)=>{data.set(id,torn?v.slice(0,-1):v)},
    remove:async id=>{data.delete(id)}
  });
  const install=async(version:string,previous:string)=>{
    const body=JSON.stringify({...pack,version,previous}).padEnd(2200000,' ');
    const sha256=await hash(body);
    await installPack(store,hash,pack,corpus,{version,previous,sha256,schema:1,url:'https://example.invalid'},body);
    return sha256;
  };
  const load=async()=>(await readPack(store,hash,pack,corpus)).version;
  const legacy=JSON.stringify({...pack,version:'a',previous:pack.version});
  const id=await hash(legacy);
  meta.set(active+':'+id,legacy);
  meta.set(active,JSON.stringify({current:id}));
  assert.equal(await load(),'a');
  const first=await install('b','a');
  torn=true;
  await assert.rejects(install('c','b'),/write/);
  assert.equal(await load(),'b');
  torn=false;
  await install('c','b');
  const last=await install('d','c');
  assert.equal(await load(),'d');
  assert.ok(!data.has(first));
  data.set(last,'corrupt');
  assert.equal(await load(),'c');
  await install('d','c');
  assert.equal(await load(),'d');
  data.set(last,'corrupt again');
  assert.equal(await load(),'c');
  assert.equal(data.size,2);
});
