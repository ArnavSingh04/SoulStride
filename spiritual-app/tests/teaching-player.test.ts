import {strict as assert} from 'node:assert';
import {test} from 'node:test';

import {compile} from '../curriculum/life/compile';
import {editorial} from '../curriculum/life/editorial';
import {throughSohila} from '../curriculum/life/scope';
import {courseCorpus} from '../curriculum/v2/extended';
import {advanceStory,alignStep,available,matchesStory,nextStep,pathway,practiceTask,recommend,
  resumeNumber,sceneNumber,startStory,studyKey,theme,titleForLesson,unmet,type Plan} from '../mobile/learning';
import {mergeProgress} from '../mobile/merge';
import {changeProfile,empty,finish,miss,parseState,prefix,readLocal,reviewQueue,shuffled,
  type State,type Step} from '../mobile/model';
import {linkEntry} from '../mobile/pathProbe';
import {locales,stages,variantFor,type Exercise,type Objective,type Profile,type Variant} from '../shared/v1';
import {chapterFor,chapterTitles,partLabels} from '../shared/chapters';
import {groupSize,lessonKey,starter,validateBlock,viewKey,type Entry} from '../shared/v2';

// Compile the current manuscripts alongside the original 2.7.0 objectives.
// Exercise only in-memory profile blocks, without reading or rewriting a local build.
const {objectives,archive,topics,teaching}=compile();
const passages=new Map(courseCorpus().passages.map(p=>[p.id,p.title]));
const profiles=stages.flatMap(stage=>locales.map(locale=>({stage,locale})));
const [oldVersion,edition]=['2.7.0','2.9.0'];
function index(rows:Objective[],previous=false):Entry[]{
  return rows.map(({quote,variants,...o},i)=>({
    ...o,chapter:passages.get(o.passageId)!,strand:o.id.split('.')[0],batch:Math.floor(i/groupSize),
    titles:Object.fromEntries(variants.map(v=>[viewKey(v),v.title])) as Entry['titles'],
    topic:previous?undefined:topics.get(o.id)
  }));
}
const catalog=index(objectives),original=index(archive,true);
const aliases=catalog.flatMap(entry=>entry.focus!.origins.filter(id=>id!==entry.id).map(id=>({entry,id})));
const day=(n:number)=>new Date(2026,0,n,12);
const profile:Profile={locale:'en',stage:'young'};
const fresh=(p:Profile=profile):State=>({...empty,...p,ready:true});
const open=(entry:Entry):Plan=>({entry,resume:false,review:false,again:false});
const variant=(e:Entry,p:Profile=profile)=>variantFor(objectives.find(o=>o.id===e.id)!,p)!;
const saved=(s:State)=>parseState(JSON.stringify(s));
const credit={at:day(1).toISOString(),score:100,due:'2026-01-03'};
const parked=(id:string,step:Step)=>({[id+'/study']:step});
const xp=(s:State)=>Object.keys(s.done).length*25;
function atQuestion(id:string,v:Variant,i:number,revision:string):Step{
  const q=v.exercises[i];
  return {id,index:i+1,questionId:q.id,choice:q.correctId,checked:true,missed:[],seed:42,review:false,revision};
}
function answer(s:State,q:Exercise,wrong=false):State{
  const prior=s.step!;
  const choice=wrong?q.options.find(o=>o.id!==q.correctId)!.id:q.correctId;
  const state=wrong?miss(s,q.id):s;
  return {...state,step:{...prior,missed:state.step!.missed,questionId:q.id,choice,checked:true}};
}

test('the compiled path has one starter and a reachable next node at every completion',()=>{
  const ordered=pathway(catalog);
  assert.equal(ordered.filter(e=>e.id===starter).length,1);
  assert.equal(ordered[0].id,starter);
  assert.equal(ordered.length,catalog.length);
  const s=fresh();
  for(const e of ordered){
    const plan=recommend(s,catalog,undefined,'2026-01-01');
    assert.equal(plan.entry.id,e.id);
    assert.equal(plan.review||plan.again||plan.resume,false);
    assert.equal(available(s,catalog,e),true);
    assert.deepEqual(unmet(s,catalog,e),[]);
    const dependent=ordered.find(x=>x.prerequisites.includes(e.id)&&!s.done[x.id]);
    if(dependent){
      assert.ok(unmet(s,catalog,dependent).includes(e));
      assert.equal(available(s,catalog,dependent),false);
    }
    assert.ok(e.focus!.context.includes(e.lineIds[0]));
    assert.equal(e.lineIds[0],e.focus!.spans[0][0]);
    assert.equal(theme(e),topics.get(e.id));
    s.done={...s.done,[e.id]:credit};
  }
  assert.ok(recommend(s,catalog,undefined,'2026-01-01').again);
  assert.equal(xp(s),25*ordered.length);
  assert.equal(studyKey('पउड़ी · ३'),studyKey('पउड़ी 3'));
  assert.equal(studyKey('ਪਉੜੀ – ੩'),studyKey('ਪਉੜੀ 3'));
  for(const strand of new Set(catalog.map(e=>e.strand))){
    const group=pathway(catalog,strand);
    assert.ok(group.length>0&&group.every(e=>e.strand===strand));
    assert.equal(recommend(fresh(),catalog,strand).entry.id,group[0].id);
  }
});

// Follow the buttons in Player. A checked wrong answer stays on that question.
// The first miss adds one retry before the recap, even after a force-close.
function walk(entry:Entry,v:Variant){
  const n=v.exercises.length;
  const first=v.exercises[0];
  let s=startStory(fresh({locale:v.locale,stage:v.stage}),open(entry));
  assert.equal(titleForLesson(entry,s),v.title);
  assert.ok(studyKey(v.title).length);
  const route=['scene',...(v.beforeReading?[first.id,'read']:['read',first.id]),
    ...v.exercises.slice(1).map(q=>q.id),'retry','recap'];
  for(const [i,screen] of route.entries()){
    const step=alignStep(v,s.step!,edition);
    s={...s,step};
    const index=nextStep(v,step);
    const current=sceneNumber(v,step);
    assert.equal(current.current,i+1,entry.id+' '+v.locale+' '+v.stage+' '+screen);
    assert.equal(current.total,route.length-(step.missed.length?0:1));
    assert.equal(resumeNumber(s,{...open(entry),resume:true}),i+1);
    assert.equal(step.choice,undefined);
    assert.ok(!step.checked);
    if(screen==='recap'){
      assert.equal(step.recap,true);
      assert.equal(index,n+1);
      break;
    }
    if(screen==='read'||screen==='scene'){
      assert.equal(index,0);
      assert.equal(!!step.insight,screen==='read');
      if(screen==='scene'&&v.pause){
        assert.equal(v.beforeReading,undefined);
        assert.ok(v.pause.choices.every(c=>c.response&&!('correctId' in c)));
        assert.deepEqual(step.missed,[]);
      }
    }else{
      const q=step.revisit?practiceTask(v,step):v.exercises[index-1];
      assert.equal(q.id,screen==='retry'?first.id:screen);
      assert.equal(step.questionId,q.id);
      if(screen===first.id){
        const wrong=answer(s,q,true);
        assert.equal(miss(wrong,q.id),wrong);
        s=saved(wrong);
        const reopened=alignStep(v,s.step!,edition);
        assert.equal(reopened.checked,true);
        assert.equal(reopened.choice,wrong.step!.choice);
        assert.notEqual(reopened.choice,q.correctId);
        assert.deepEqual(reopened.missed,[q.id]);
        assert.deepEqual(shuffled(q.options,reopened.seed),shuffled(q.options,step.seed));
        assert.equal(nextStep(v,reopened),index);
        assert.equal(sceneNumber(v,reopened).current,current.current);
        s={...s,step:{...reopened,choice:undefined,checked:false}};
      }
      s=answer(s,q);
      assert.equal(alignStep(v,s.step!,edition).choice,q.correctId);
    }
    assert.equal(s.pending.length,0);
    s={...s,step:advanceStory(v,s.step!)};
  }
  const done=finish(s,n,day(1));
  assert.equal(done.step,undefined);
  assert.equal(done.done[entry.id].score,Math.round(100*(1-1/n)));
  assert.equal(xp(done),25);
  assert.deepEqual(done.pending.map(e=>e.kind),['complete']);
  const review=recommend(done,catalog,undefined,'2026-01-03');
  assert.equal(review.entry,entry);
  assert.equal(review.review,true);
  const due=startStory(done,review);
  assert.equal(practiceTask(v,due.step!).id,v.recall.id);
  assert.deepEqual(sceneNumber(v,due.step!),{current:1,total:1});
  assert.equal(resumeNumber(due,review),undefined);
}

test('all shipped profile blocks play in order with optional pauses, decisions before reading and a missed question',()=>{
  let tested=0,before=0,pauses=0;
  for(const p of profiles)for(let from=0;from<catalog.length;from+=groupSize){
    const entries=catalog.slice(from,from+groupSize);
    const lessons=objectives.slice(from,from+groupSize).map(o=>({id:o.id,variant:variantFor(o,p)!}));
    const wire=JSON.stringify({schema:2,key:lessonKey(entries[0],p),lessons});
    const block=validateBlock(JSON.parse(wire),entries,p);
    for(const [i,{variant:v}] of block.lessons.entries()){
      walk(entries[i],v);
      if(v.beforeReading)before++;
      if(v.pause)pauses++;
      tested++;
    }
  }
  assert.equal(tested,objectives.length*profiles.length);
  assert.ok(before>0&&pauses>0);
});

test('2.7.0 links, IDs and each checked choice survive an edition change only at the intended question',()=>{
  assert.ok(aliases.length>0);
  assert.deepEqual(new Set(catalog.flatMap(e=>e.focus!.origins)),new Set(archive.map(o=>o.id)));
  assert.equal(linkEntry('no/entry',catalog),undefined);
  assert.equal(linkEntry(['japji.28'],catalog),undefined);
  for(const old of archive){
    const entry=linkEntry(old.id,catalog)!;
    assert.ok(entry&&matchesStory(entry,old.id),old.id);
    for(const p of profiles){
      const before=variantFor(old,p)!;
      const after=variant(entry,p);
      for(const [i,q] of before.exercises.entries()){
        const step=atQuestion(old.id,before,i,oldVersion);
        const s={...fresh(p),step};
        const plan=recommend(s,catalog);
        assert.equal(plan.entry,entry);
        assert.equal(plan.resume,true);
        assert.equal(resumeNumber(s,plan,edition),undefined);
        const started=startStory(s,plan);
        const now=alignStep(after,started.step!,edition);
        assert.equal(now.id,entry.id);
        assert.equal(now.choice,undefined);
        assert.ok(!now.checked&&!now.recap);
        const stable=after.exercises.findIndex(e=>e.id===q.id);
        assert.equal(nextStep(after,now),stable+1);
        assert.equal(now.questionId,stable<0?undefined:q.id);
        assert.equal(resumeNumber({...started,step:now},plan,edition),sceneNumber(after,now).current);
        assert.equal(xp(started),0);
        assert.equal(started.pending.length,0);
      }
      const recap={...atQuestion(old.id,before,0,oldVersion),index:before.exercises.length+1,
        choice:undefined,questionId:undefined,recap:true};
      const reset=alignStep(after,recap,edition);
      assert.equal(nextStep(after,reset),0);
      assert.ok(!reset.recap&&!reset.checked);
    }
  }
});

test('stable tasks follow their ID, including before-reading decisions. Unrelated choices never travel',()=>{
  const e=catalog.find(o=>objectives.find(x=>x.id===o.id)?.variants.some(v=>v.beforeReading))!;
  const v=objectives.find(o=>o.id===e.id)!.variants.find(v=>v.beforeReading)!;
  const first=atQuestion(e.id,v,0,edition);
  const moved={...v,exercises:[v.exercises[1],v.exercises[0],...v.exercises.slice(2)]};
  const aligned=alignStep(moved,first,'2.8.1');
  assert.equal(aligned.index,2);
  assert.equal(aligned.questionId,first.questionId);
  assert.equal(aligned.choice,undefined);
  assert.equal(aligned.checked,false);
  assert.equal(sceneNumber(moved,aligned).current,4);
  const stale=alignStep(v,{...first,questionId:'gone',missed:['gone',first.questionId!]},edition);
  assert.equal(stale.choice,undefined);
  assert.equal(stale.index,0);
  assert.deepEqual(stale.missed,[first.questionId!]);
  const invalid=alignStep(v,{...first,choice:'unknown.option'},edition);
  assert.equal(invalid.index,1);
  assert.equal(invalid.choice,undefined);
  assert.equal(invalid.checked,false);
  const stored={...first,missed:[first.questionId!]};
  const state={...fresh({locale:v.locale,stage:v.stage}),step:stored,parked:{[e.id+'/review']:{...stored,review:true}}};
  const translated=changeProfile(state,{locale:locales.find(l=>l!==v.locale)});
  const changed=changeProfile(state,{stage:stages.find(stage=>stage!==v.stage)});
  for(const x of [translated,changed]){
    for(const st of [x.step!,x.parked![e.id+'/review']]){
      assert.equal(st.choice,undefined);
      assert.equal(st.checked,false);
      if(x===changed){
        assert.deepEqual(st.missed,[]);
        assert.equal(st.revision,undefined);
      }else{
        assert.deepEqual(st.missed,stored.missed);
        assert.equal(st.questionId,first.questionId);
      }
    }
  }
});

test('parked 2.7.0 study remains reachable when the surviving ID was already complete',()=>{
  for(const {entry,id} of aliases){
    const old=variantFor(archive.find(o=>o.id===id)!,profile)!;
    const step=atQuestion(id,old,0,oldVersion);
    const s=fresh();
    s.done={};
    for(const e of pathway(catalog)){
      s.done[e.id]=credit;
      if(e===entry)break;
    }
    const state=saved({...s,parked:parked(id,step)});
    const plan=recommend(state,catalog,undefined,'2026-01-02');
    assert.equal(plan.entry,entry);
    assert.equal(plan.resume,true);
    for(const p of [plan,{...open(entry),again:true}]){
      const resumed=startStory(state,p);
      assert.equal(resumed.step?.id,entry.id);
      assert.ok(!resumed.step?.practice);
      assert.equal(resumed.step?.choice,undefined);
      assert.ok(!resumed.parked?.[id+'/study']);
      const v=variant(entry);
      const aligned=alignStep(v,resumed.step!,edition);
      assert.equal(nextStep(v,aligned),0);
      const done=finish({...resumed,step:{...aligned,index:v.exercises.length+1}},v.exercises.length,day(2));
      assert.deepEqual(done.done,state.done);
      assert.equal(done.pending.length,0);
      assert.equal(xp(done),xp(state));
      const practice=startStory(done,{...open(entry),again:true});
      assert.equal(practice.step?.practice,true);
      const replay=finish({...practice,step:{...practice.step!,index:99}},1,day(3));
      assert.deepEqual(replay.done,state.done);
      assert.equal(replay.pending.length,0);
    }
    // A fragment alone does not create mastery of the surviving lesson or unlock its successor.
    const partial={...fresh(),done:{[id]:credit}};
    assert.equal(partial.done[entry.id],undefined);
    const dependent=catalog.find(e=>e.prerequisites.includes(entry.id));
    if(dependent)assert.equal(available(partial,catalog,dependent),false);
    const active=startStory({...partial,step},open(entry));
    assert.equal(active.step?.id,entry.id);
    assert.deepEqual(active.done,partial.done);
    assert.equal(active.pending.length,0);
  }
});

test('parking, reopening and delayed review retain the correct lesson, seed and attempt count',()=>{
  const [entry,other]=pathway(catalog);
  const v=variant(entry);
  let s=startStory(fresh(),open(entry));
  const step=atQuestion(entry.id,v,0,edition);
  s=answer({...s,step},v.exercises[0],true);
  const missed=s.step!;
  const away=saved(startStory(s,open(other)));
  assert.deepEqual(away.parked![entry.id+'/study'],missed);
  const back=startStory(away,open(entry));
  assert.deepEqual(back.step,missed);
  assert.equal(back.parked![other.id+'/study'].id,other.id);
  const stale=finish(back,v.exercises.length,day(1));
  assert.equal(stale,back);
  const done=finish({...back,step:{...missed,index:v.exercises.length+1}},v.exercises.length,day(1));
  const early=startStory(done,{...open(entry),review:true});
  const ignored=finish({...early,step:{...early.step!,index:1}},1,day(1));
  assert.deepEqual(ignored.done,done.done);
  assert.deepEqual(ignored.pending,done.pending);
  assert.equal(ignored.step,undefined);
  assert.deepEqual(reviewQueue(done,'2026-01-03'),[entry.id]);
});

test('merged reviews retain both due clocks. Rollback, repeated sync and offline review never duplicate XP',async()=>{
  for(const {entry,id} of aliases){
    const v=variant(entry);
    const mark=entry.focus!.context.at(-1)!;
    const seed={...fresh(),bookmarks:[mark],positions:{'japji-sahib':mark}};
    const events=[id,entry.id].map(objectiveId=>({
      objectiveId,eventId:objectiveId+'.complete',kind:'complete' as const,score:100,at:day(1).toISOString()
    }));
    const completed=mergeProgress(seed,events);
    const both=[id,entry.id];
    assert.equal(xp(completed),50);
    assert.deepEqual(reviewQueue(completed,'2026-01-03'),both);
    const plan=recommend(completed,catalog,undefined,'2026-01-03');
    assert.equal(plan.entry,entry);
    assert.equal(plan.review,true);
    assert.equal(plan.reviewId,id);
    const review=startStory(completed,plan);
    assert.equal(review.step?.id,id);
    const q=practiceTask(v,review.step!);
    assert.equal(q.id,v.recall.id);
    const attempt=answer({...review,step:alignStep(v,review.step!,edition)},q,true);
    const another=pathway(catalog).find(e=>e.id!==entry.id)!;
    const away=saved(startStory(attempt,open(another)));
    const resume=startStory(away,plan);
    assert.equal(resume.step?.id,id);
    assert.equal(resume.step?.choice,attempt.step!.choice);
    assert.deepEqual(resume.step?.missed,[q.id]);
    const checked=answer(resume,q);
    const first=finish({...checked,step:{...checked.step!,index:1}},1,day(3));
    assert.equal(first.done[id].score,100);
    assert.equal(first.done[id].round,1);
    assert.equal(first.done[id].due,'2026-01-04');
    assert.equal(first.pending[0].score,0);
    assert.equal(first.pending[0].objectiveId,id);
    assert.equal(first.pending[0].kind,'review');
    assert.deepEqual(reviewQueue(first,'2026-01-03'),[entry.id]);
    const nextPlan=recommend(first,catalog,undefined,'2026-01-03');
    assert.equal(nextPlan.entry,entry);
    const again=startStory(first,nextPlan);
    assert.equal(again.step!.repeat,0);
    const otherQ=practiceTask(v,again.step!);
    assert.notEqual(otherQ.id,q.id);
    const savedAgain=saved(startStory(again,open(another)));
    const resumed=startStory(savedAgain,{...nextPlan,reviewTurn:undefined});
    assert.equal(practiceTask(v,resumed.step!).id,otherQ.id);
    const twice=finish({...resumed,step:{...resumed.step!,index:1}},1,day(3));
    assert.equal(twice.done[entry.id].round,1);
    assert.deepEqual(twice.done[id],first.done[id]);
    assert.deepEqual(reviewQueue(twice,'2026-01-03'),[]);
    const spread={...first,done:{...first.done,[another.id]:first.done[entry.id]}};
    assert.equal(recommend(spread,catalog,undefined,'2026-01-03').entry,another);
    assert.deepEqual(first.done[entry.id],completed.done[entry.id]);
    const replay=finish({...first,step:{...checked.step!,index:1}},1,day(4));
    assert.deepEqual(replay.done,first.done);
    assert.deepEqual(replay.pending,first.pending);
    // The retired objective keeps its own clock when returning to an old channel.
    const oldEntry=linkEntry(id,original)!;
    const old=variantFor(archive.find(o=>o.id===id)!,profile)!;
    const rolled=recommend(attempt,original,undefined,'2026-01-03');
    assert.equal(rolled.entry,oldEntry);
    const previous=alignStep(old,startStory(attempt,rolled).step!,oldVersion);
    assert.equal(previous.id,id);
    assert.equal(previous.choice,undefined);
    assert.equal(previous.questionId,old.recall.id);
    const restored=alignStep(v,previous,edition);
    assert.equal(restored.id,id);
    assert.equal(restored.questionId,q.id);
    assert.equal(restored.choice,undefined);
    const further=startStory(first,plan);
    assert.equal(further.step?.repeat,1);
    const secondQuestion=practiceTask(v,further.step!);
    assert.equal(secondQuestion.id,v.exercises[0].id);
    const second=answer(further,secondQuestion);
    const round2=finish({...second,step:{...second.step!,index:1}},1,day(4));
    assert.equal(round2.pendingReviews?.length,1);
    assert.equal(round2.done[id].round,2);
    assert.equal(round2.done[id].due,'2026-01-08');
    const last=startStory(round2,plan);
    assert.equal(practiceTask(v,last.step!).id,v.recall.id);
    const round3=finish({...last,step:{...last.step!,index:1}},1,day(8));
    assert.equal(round3.done[id].round,3);
    assert.equal(round3.done[id].due,'2026-01-17');
    const repeats=round3.pendingReviews!;
    assert.deepEqual(repeats.map(t=>t.round),[2,3]);
    assert.equal(xp(round3),50);
    const remote=[...round3.pending,...events,...events];
    const shuffledRepeats=[repeats[1],repeats[0],repeats[1]];
    const synced=mergeProgress(round3,remote,shuffledRepeats);
    assert.deepEqual(synced.pending,[]);
    assert.deepEqual(synced.pendingReviews,[]);
    assert.deepEqual(mergeProgress(synced,remote,shuffledRepeats),synced);
    const otherDevice=mergeProgress(seed,remote,shuffledRepeats);
    assert.deepEqual(otherDevice.done,synced.done);
    assert.equal(xp(otherDevice),50);
    const kv={
      getItem:async(key:string)=>key===prefix+'guest'?JSON.stringify(synced):null,
      setItem:async()=>{throw Error('Unexpected write during restore')}
    };
    const guest=await readLocal(kv);
    assert.deepEqual(guest.done,synced.done);
    assert.deepEqual(guest.positions,seed.positions);
    assert.deepEqual(guest.bookmarks,[mark]);
    assert.deepEqual(await readLocal(kv,'account-1'),empty);
  }
});


test('every passage in a combined lesson can be found and is labelled separately in both reading orders',()=>{
  const a=passages.get('japji.10')!,b=passages.get('japji.11')!;
  const chapter=chapterFor('japji.10',[a,b]);
  const entry={...catalog[0],chapter,focus:{
    spans:[['jp.080'],['jp.075']],origins:['japji.10','japji.11'],
    context:teaching.inventory.filter(r=>['japji.10','japji.11'].includes(r.passageId)).flatMap(r=>r.lineIds)
  }};
  for(const lang of locales){
    assert.deepEqual(chapterTitles(chapter[lang]),[a[lang],b[lang]]);
    const focus=partLabels(teaching,entry,lang,entry.focus.spans.flat());
    const whole=partLabels(teaching,entry,lang,entry.focus.context);
    assert.deepEqual([...focus],[['jp.080',b[lang]],['jp.075',a[lang]]]);
    assert.deepEqual([...whole],[['jp.073',a[lang]],['jp.079',b[lang]]]);
    assert.equal(chapterTitles(a[lang])[0],a[lang]);
  }
  assert.ok(chapterTitles(chapter.pa).some(x=>studyKey(x).includes(studyKey('ਪਉੜੀ ੧੧'))));
  assert.ok(chapterTitles(chapter.hi).some(x=>studyKey(x).includes(studyKey('पौड़ी ११'))));
  const opening=passages.get('japji.opening')!;
  assert.notDeepEqual(chapterFor('japji.mool',[opening]),chapterFor('japji.time',[opening]));
  assert.throws(()=>chapterFor('japji.10',[a,passages.get('group.SPX')!]));
});


test('optional terms from every merged passage remain available in each profile',()=>{
  for(const entry of catalog.filter(e=>e.focus!.origins.length>1)){
    for(const p of profiles){
      const words=entry.focus!.origins.flatMap(id=>variantFor(archive.find(o=>o.id===id)!,p)?.glossary??[]);
      const actual=variant(entry,p).glossary??[];
      assert.deepEqual(actual,words,entry.id+' '+viewKey(p));
      assert.equal(new Set(actual.map(g=>g.conceptId)).size,words.length);
      assert.ok(!actual.some(g=>p.locale!=='pa'&&/[\u0a00-\u0a7f]/u.test(g.term+g.meaning)));
    }
  }
});

test('editorial decisions distinguish inherited credit, archive, excerpts and surrounding passages',()=>{
  const report=editorial(archive,objectives);
  const {stories,decisions,counts}=report;
  assert.deepEqual(report,editorial(archive,objectives));
  assert.deepEqual(decisions.map(d=>d.id),teaching.inventory.map(r=>r.id));
  assert.equal(decisions.length,185);
  assert.equal(counts.combined+counts.rewritten+counts.pending,counts.prior);
  assert.equal(counts.reviewed,stories.reduce((n,s)=>n+s.origins.length,0));
  assert.equal(counts.pending,objectives.filter(o=>o.focus.archived).length);
  assert.equal(counts.inventory,2035);
  assert.equal(counts.focus+counts.contextOnly,new Set(stories.flatMap(s=>s.context)).size);
  assert.equal(counts.focus,new Set(stories.flatMap(s=>s.spans.flat())).size);
  assert.deepEqual(decisions.filter(d=>d.into===starter).map(d=>[d.id,d.decision,d.anchor]),[
    ['japji.28.signs','combine','jp.292'],[starter,'rewrite','jp.292'],['japji.28.salute','combine','jp.292']]);
  for(const o of objectives){
    const s=stories.find(x=>x.id===o.id);
    assert.equal(!!s,!o.focus.archived);
    if(!s)continue;
    assert.deepEqual(s.spans.flat(),o.lineIds);
    assert.deepEqual(s.contextOnly,o.focus.context.filter(k=>!o.lineIds.includes(k)));
    for(const field of ['movement','insight','tension','change','later','caution'] as const){
      assert.ok(s[field].trim());
      assert.ok(!(field in o)&&!(field in catalog[o.order])&&o.variants.every(v=>!(field in v)));
    }
  }
  assert.throws(()=>editorial(archive,objectives.slice(1)),/Missing source context/);
  assert.throws(()=>editorial(archive,[...objectives,objectives[0]]),/Invalid editorial claim/);
});

test('the Sohila edition preserves every deferred question and credit under its original identity',()=>{
  const report=throughSohila(archive,objectives);
  assert.deepEqual(report,{rewritten:77,deferred:108,deferredVariants:1296,deferredOccurrences:1448});
  const copy=objectives.slice();
  const i=copy.findIndex(o=>o.id==='siree.9');
  assert.ok(i>0);
  copy[i]=structuredClone(copy[i]);
  copy[i].variants.at(-1)!.recall.options[0].feedback+='!';
  assert.throws(()=>throughSohila(archive,copy),/Changed deferred story siree.9/);
  copy[i]=objectives[i];
  assert.throws(()=>throughSohila(archive,copy.slice(1)),/Incomplete rewrite/);
  copy.splice(i,1);
  assert.throws(()=>throughSohila(archive,copy),/Siree Raag sequence/);
});
