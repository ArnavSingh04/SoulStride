// Optional read-only comparison of two local, already verified learner projections.
// The signed catalogue and chunks still have to pass review-choices-v2.cjs.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {isDeepStrictEqual}=require('node:util');
const {report}=require('./review-choices-v2.cjs');

function compareEditions(previous,current){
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
  if(priorPath)console.log(compareEditions(read(priorPath),current));
  console.log(describeOverlap(current));
}
module.exports={compareEditions,describeOverlap};
