// Optional read-only comparison of two local, already verified learner projections.
// The signed catalogue and chunks still have to pass review-choices-v2.cjs.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {isDeepStrictEqual}=require('node:util');
const {report}=require('./review-choices-v2.cjs');

function compareTeaching(previous,current){
  const inventory=p=>p.teaching?.inventory??p.objectives.map(({id,passageId,author,ang,lineIds})=>({id,passageId,author,ang,lineIds}));
  const source=inventory(previous),next=inventory(current);
  assert.deepEqual(next.slice(0,source.length),source,'Historical occurrences or authors moved');
  const byOld=new Map();
  for(const o of current.objectives)for(const id of o.focus.origins){
    assert.ok(!byOld.has(id),'Duplicate old progress assignment '+id);
    byOld.set(id,o);
  }
  const merged={},changed={},stable=[];
  let identical=0,sharedKeys=0,newQuestions=0;
  for(const old of previous.objectives){
    const o=byOld.get(old.id)??current.objectives.find(o=>o.id===old.id);
    assert.ok(o,'Unmapped story '+old.id);
    if(old.id!==o.id)merged[old.id]=o.id;
    if(old.focus&&!old.focus.archived&&old.id===o.id)assert.deepEqual(o.focus.spans[0],old.focus.spans[0],'Published anchor moved '+old.id);
    assert.equal(o.variants.length,old.variants.length);
    const before=new Map(old.variants.map(v=>[v.stage+'.'+v.locale,v]));
    let count=0;
    for(const v of o.variants){
      const prior=before.get(v.stage+'.'+v.locale);
      assert.ok(prior);
      if(isDeepStrictEqual(v,prior)){identical++;continue}
      count++;
      if(o.id!==old.id)continue;
      const original=new Map([...prior.exercises,prior.recall].map(q=>[q.id,q]));
      for(const q of [...v.exercises,v.recall]){
        const previousQuestion=original.get(q.id);
        if(!previousQuestion){newQuestions++;continue}
        assert.equal(q.correctId,previousQuestion.correctId,'Reused key with changed answer '+o.id+'/'+q.id);
        assert.deepEqual(q.options.map(x=>[x.id,x.conceptId]),previousQuestion.options.map(x=>[x.id,x.conceptId]),'Reused choice IDs changed meaning '+o.id+'/'+q.id);
        sharedKeys++;
      }
    }
    if(count)changed[old.id]=count;
    else stable.push(old.id);
    assert.ok(!o.focus.archived||!count,'Changed archive '+old.id);
  }
  const all=current.objectives.flatMap(o=>o.lineIds);
  const result={previous:previous.version,current:current.version,old:previous.objectives.length,
    stories:current.objectives.length,identicalProfiles:identical,stable,merged,changed,sharedKeys,newQuestions,
    occurrences:next.flatMap(o=>o.lineIds).length,excerptReferences:all.length,distinctQuoted:new Set(all).size};
  return result;
}
function compareEditions(previous,current){
  if(current.teaching)return compareTeaching(previous,current);
  const changes=new Map();
  const retained={objectives:0,profiles:0,questions:0,options:0};
  for(const [i,old] of previous.objectives.entries()){
    const next=current.objectives[i];
    const {variants:before,...priorHeader}=old;
    const {variants:after,...header}=next??{};
    assert.deepEqual(header,priorHeader,'Objective displaced or its source changed at '+old.id);
    assert.equal(after.length,before.length,old.id);
    retained.objectives++;
    for(const [j,v] of before.entries()){
      const w=after[j];
      const ref=[old.id,v.locale,v.stage].join('/');
      assert.equal(w.locale,v.locale,ref);
      assert.equal(w.stage,v.stage,ref);
      assert.equal(w.exercises.length,v.exercises.length,ref);
      retained.profiles++;
      if(!isDeepStrictEqual(v,w))changes.set(old.id,(changes.get(old.id)??0)+1);
      const now=[...w.exercises,w.recall];
      for(const [k,q] of [...v.exercises,v.recall].entries()){
        const r=now[k];
        const key=ref+'/'+q.id;
        assert.deepEqual([r.id,r.kind,r.correctId],[q.id,q.kind,q.correctId],key);
        assert.deepEqual(r.options.map(x=>[x.id,x.conceptId]),q.options.map(x=>[x.id,x.conceptId]),key);
        retained.questions++;
        retained.options+=q.options.length;
      }
    }
  }
  const added=current.objectives.slice(previous.objectives.length);
  const profiles=added.flatMap(o=>o.variants);
  return {previous:previous.version,current:current.version,retained,
    changedProfilesByObjective:Object.fromEntries(changes),
    added:{objectives:added.length,profiles:profiles.length,
      occurrences:added.reduce((n,o)=>n+o.lineIds.length,0),first:added[0]?.lineIds[0],last:added.at(-1)?.lineIds.at(-1),
      study:profiles.reduce((n,v)=>n+v.exercises.length,0),recall:profiles.length}};
}

function describeOverlap(pack){
  const questions=new Map();
  for(const o of pack.objectives)for(const v of o.variants)for(const q of [...v.exercises,v.recall]){
    const ref=o.id+'/'+v.locale+'.'+v.stage+'/'+q.id;
    assert.ok(!questions.has(ref),'Repeated question key '+ref);
    questions.set(ref,q);
  }
  const {near,investigate,slices}=report({pack});
  const choices=near.filter(x=>x.kind==='choices');
  const pairs=new Map();
  const words=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\p{Z}\p{Cf}\s]+/gu,' ').trim().split(' ').sort();
  for(const {ref,pair} of choices){
    const options=questions.get(ref).options;
    const [a,b]=pair.map(i=>options[i].text).sort();
    pairs.set(JSON.stringify([a,b]),isDeepStrictEqual(words(a),words(b)));
  }
  const reorderings=[...pairs.values()].filter(Boolean).length;
  return {questions:questions.size,distinctPrompts:new Set([...questions.values()].map(q=>q.prompt)).size,
    qualifyingSlices:Object.values(slices).filter(s=>s.questions>=60).length,lengthFlags:investigate,
    nearPromptPairs:near.filter(x=>x.kind==='prompts').length,
    nearOptionPairs:choices.length,questionsWithNearOptions:new Set(choices.map(x=>x.ref)).size,
    uniqueOptionPairs:pairs.size,reorderings,otherNearPairs:pairs.size-reorderings};
}

if(require.main===module){
  const [priorPath,currentPath='dist/course-v2.json']=process.argv.slice(2);
  const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
  const current=read(currentPath);
  if(priorPath||current.teaching){
    const result=compareEditions(read(priorPath??'dist/archive-2.7.json'),current);
    if(current.teaching){
      fs.writeFileSync('dist/teaching-delta.json',JSON.stringify(result,null,2)+'\n');
      console.log({...result,stable:result.stable.length,changed:Object.keys(result.changed).length,merged:Object.keys(result.merged).length});
    }else console.log(result);
  }
  console.log(describeOverlap(current));
}
module.exports={compareEditions,describeOverlap};
