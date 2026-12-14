import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {changeProfile,empty,finish,miss,parseState,readLocal,reviewQueue,shuffled,start} from '../mobile/model';
import {type Objective,stages,locales} from '../shared/v1';
const o={id:'japji.28'} as Objective;
test('force-close round trip, first attempts, stage changes, idempotent replay and delayed recall',()=>{
  const now=new Date(2026,9,3,18);
  let s=start({...empty,ready:true,locale:'en',stage:'young'},o);
  a.equal(finish(s,2),s);
  s=miss(miss(s,'words'),'words');
  s=changeProfile({...s,step:{...s.step!,index:1}},{locale:'en'});
  a.equal(s.step?.index,1);
  a.deepEqual(s.step?.missed,['words']);
  a.deepEqual(changeProfile(s,{stage:'teen'}).step?.missed,[]);
  s=finish({...s,step:{...s.step!,index:3}},2,now);
  for(const stage of stages)for(const locale of locales){
    s=changeProfile(parseState(JSON.stringify(s)),{stage,locale});
    a.equal(s.done[o.id].score,50);
    a.equal(s.pending.length,1);
  }
  const replay=start(s,o);
  s=finish({...replay,step:{...replay.step!,index:3}},2,now);
  a.equal(s.pending.length,1);
  a.deepEqual(reviewQueue(s,'2026-10-04'),[]);
  a.deepEqual(reviewQueue(s,'2026-10-05'),[o.id]);
  const recall=start(s,o,true);
  s=finish({...recall,step:{...recall.step!,index:1}},1,new Date(2026,9,5));
  a.equal(s.pending.length,2);
  a.equal(Object.keys(s.done).length,1);
  a.deepEqual(reviewQueue(s,'2026-10-06'),[]);
  a.throws(()=>parseState('{"schema":4}'));
});
test('stable shuffles and read-only guest migration preserve repeat slots and isolate accounts',async()=>{
  const keys:Record<string,string>={'guest-device-id':'123','theme-mode':'dark','routine:123':JSON.stringify({slots:[{prayerIds:['japji-sahib','kirtan-sohila','japji-sahib']}]}),'progress:123':'{"xp":50}',
    'completions:123':JSON.stringify([{date:'2026-09-01',completedPrayers:{'japji-sahib':true,'jaap-sahib':false}}])};
  const kv={getItem:async(k:string)=>keys[k.replace('@soulstride:','')]??null,setItem:async()=>{throw Error()}};
  const s=await readLocal(kv);
  a.deepEqual(s.routine.map(x=>x.prayer),['japji-sahib','kirtan-sohila','japji-sahib']);
  a.notEqual(s.routine[0].id,s.routine[2].id);
  a.equal(s.legacyXp,50); a.deepEqual(await readLocal(kv,'other'),empty);
  a.equal(s.theme,'dark');a.deepEqual(s.log,{'2026-09-01|prior-japji-sahib':'japji-sahib'});
  a.deepEqual(shuffled([1,2,3],90),shuffled([1,2,3],90));
});
