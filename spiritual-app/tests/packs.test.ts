import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {strict as a} from 'node:assert';
import {installPack,readPack} from '../mobile/packs';
import {downloadEdition,releaseHash} from '../mobile/updates';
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
  const altered=structuredClone(b);
  altered.objectives[0].variants[0].title+='!';
  await a.rejects(apply(altered),/immutable version/);
  await apply(b);
  a.equal((await load()).version,b.version);
  files.set('@soulstride:lessons:v1:'+await hash(JSON.stringify(b)),'corrupt');
  a.equal((await load()).version,c.version);
  files.clear();
  a.equal(await load(),pack);
  const prior={...pack,version:'1.0.0',previous:null,sourceIds:['ss-japji-1'],objectives:pack.objectives.filter(o=>['japji.mool','japji.time','japji.28'].includes(o.id))};
  a.equal(await hash(JSON.stringify(prior)),'15484a61764ae47d6b4c95f6a08cd9d9db8f895f23a693b58a5ddebd8c24832d');
  const family={...pack,version:'1.1.0',previous:prior.version,sourceIds:prior.sourceIds,objectives:pack.objectives.filter(o=>['japji.opening','japji.1','japji.2','japji.3'].includes(o.passageId)||o.id==='japji.28')};
  a.equal(await hash(JSON.stringify(family)),'daa2b89861c212e8644b4dd7ad2e7438a392eb72f95e6c4eb7626ded9e83792a');
  await a.rejects(apply(prior));
  await a.rejects(apply({...family,objectives:prior.objectives}),/unknown rollback/);
  // Every historical objective must preserve its identity and the exact released content.
  const ledger=JSON.parse(readFileSync('curriculum/ledger.json','utf8')) as {
    objectives:{id:string;firstPublished:string}[];published:{version:string;sha256:string}[]};
  const ids=new Set<string>();
  let previous:string|null=null;
  for(const {version,sha256} of ledger.published){
    ledger.objectives.filter(x=>x.firstPublished===version).forEach(x=>ids.add(x.id));
    const old:typeof pack={...pack,version,previous,sourceIds:ids.has('sodar.1')?pack.sourceIds:prior.sourceIds,objectives:pack.objectives.filter(o=>ids.has(o.id))};
    a.equal(await hash(JSON.stringify(old)),sha256,version);
    if(version===pack.previous){
      await apply(old);
      a.deepEqual(await load(),old);
    }
    previous=version;
  }
  a.equal((await load()).version,pack.previous);
  const pointer=JSON.parse(files.get('@soulstride:lessons:v1')!);
  files.set('@soulstride:lessons:v1',JSON.stringify({current:pointer.current}));
  a.equal((await load()).version,pack.version);
  files.set('@soulstride:lessons:v1',JSON.stringify(pointer));
  await apply(pack);
  a.deepEqual(await load(),pack);
  const snapshot={...pack,version:'1.98.0',previous:'1.97.0'};
  const raw=JSON.stringify(snapshot),sum=await hash(raw);
  const link='https://d6w0lpuwq0qbh.cloudfront.net/preview/v1/'+sum+'.json?Expires=1999999999&Signature='+'a'.repeat(344)+'&Key-Pair-Id=EXAMPLE1';
  a.throws(()=>releaseHash(link.replace('.net/','.net.invalid/')));
  a.throws(()=>releaseHash(link.replace('https:','http:')));
  a.throws(()=>releaseHash(link.replace('preview/v1/','preview/v1/../')));
  const fake=(body:string,status=200)=>async()=>new Response(body,{status});
  await a.rejects(downloadEdition(link,store,hash,pack,corpus,fake(raw,403)));
  await a.rejects(downloadEdition(link,store,hash,pack,corpus,fake(raw+'!')));
  a.deepEqual(await load(),pack);
  await downloadEdition(link,store,hash,pack,corpus,fake(raw));
  a.deepEqual(await load(),snapshot);
  await a.rejects(apply(pack),/lineage/);
  await a.rejects(apply({...snapshot,version:'2.1.0',previous:'2.0.0'}),/lineage/);
});
