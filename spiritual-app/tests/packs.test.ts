import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {strict as a} from 'node:assert';
import {installPack,readPack} from '../mobile/packs';
import {pack} from '../mobile/content';
import {corpus} from '../sources';
import {validatePack} from '../curriculum/validate';
test('bound pack rejects corrupted and incompatible updates, falls back or rolls back, respects immutable versions',async()=>{
  a.deepEqual(validatePack(pack,corpus),[]);
  const files=new Map<string,string>();
  const store={getItem:async(k:string)=>files.get(k)??null,setItem:async(k:string,v:string)=>{files.set(k,v)}};
  const hash=async(raw:string)=>createHash('sha256').update(raw).digest('hex');
  const load=()=>readPack(store,hash,pack,corpus);
  const apply=async(p:typeof pack,bad=false)=>{
    const raw=JSON.stringify(p);
    return installPack(store,hash,pack,corpus,{schema:1,url:'https://example.invalid',version:p.version,previous:p.previous,sha256:await hash(raw)},bad?raw+'!':raw);
  };
  const b={...pack,version:'test-b',previous:pack.version};
  const c={...b,version:'test-c',previous:b.version};
  await a.rejects(apply(b,true));await a.rejects(apply({...b,schema:2} as unknown as typeof pack));
  await apply(b);await apply(b);await apply(c);
  a.equal((await load()).version,c.version);
  await apply(b);
  a.equal((await load()).version,b.version);
  files.set('@soulstride:lessons:v1:'+await hash(JSON.stringify(b)),'corrupt');
  a.equal((await load()).version,c.version);
  files.clear();
  a.equal(await load(),pack);
});
