'use strict';
// node scripts/teaching-review.cjs [--release] [--through-sohila | --through-ang100] [--dist dist/next]
// --through-ang100 is the release scope of the Ang 100 edition (2.10.0, built in
// dist/next): no archive lesson and every occurrence through sg.101.HQW4
// (order 4,040) read in at least one authored lesson.
// Read the hash-checked device projection. A staged run names any unchanged
// 2.7 lessons. For this edition use --release --through-sohila to require
// every early story rewritten and all 108 Siree objectives unchanged.
// These diagnostics supplement the existing source, choice and ledger audits.
// They cannot judge spiritual fidelity, natural speech or two defensible answers.
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const {isDeepStrictEqual:equal}=require('node:util');
const {loadEdition,inspect,stats,dist}=require('./review-choices-v2.cjs');
const {join}=require('node:path');
require('tsx/cjs');
const {validateManifest}=require('../shared/v2.ts');
const {preservesAnswers}=require('../curriculum/validate.ts');
const {shuffled}=require('../mobile/model.ts');

const locales=['en','hi','pa'],stages=['child','teen','young','adult'];
const script={en:/\p{Script=Latin}/u,hi:/\p{Script=Devanagari}/u,pa:/\p{Script=Gurmukhi}/u};
const rounds=24;
const quantile=(sorted,p)=>sorted[Math.ceil(sorted.length*p)-1]??0;
const round=x=>Math.round(x*100)/100;
const sum=xs=>xs.reduce((n,x)=>n+x,0);
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
const words=s=>norm(s).split(' ').filter(Boolean);
const questions=v=>[...v.exercises,v.recall];
const reference=(o,v)=>o.id+'/'+v.locale+'.'+v.stage;
const digest=s=>createHash('sha256').update(s).digest();
const shape=v=>[v.beforeReading,v.pause?.choices.length,...questions(v).map(q=>
  [q.id,q.kind,!!q.situation,q.correctId,q.options.map(x=>[x.id,x.conceptId]).sort()])];

// A longer stage may have an extra question before a shared exercise. Match
// every child exercise anywhere in each other list and count strict slots too.
function census(list){
  const copies={};
  for(const locale of locales){
    let childTasks=0,allStages=0,sameSlot=0,threeOrMore=0,recall=0;
    for(const o of list){
      const views=stages.map(stage=>o.variants.find(v=>v.stage===stage&&v.locale===locale));
      const [first,...others]=views;
      let shared=0;
      for(const [i,q] of first.exercises.entries()){
        childTasks++;
        if(others.every(v=>equal(q,v.exercises[i])))sameSlot++;
        if(others.every(v=>v.exercises.some(x=>equal(x,q))))shared++;
      }
      allStages+=shared;
      if(shared>=3)threeOrMore++;
      if(others.every(v=>equal(first.recall,v.recall)))recall++;
    }
    copies[locale]={childTasks,allStages,sameSlot,threeOrMore,recall};
  }
  return {lessons:list.length,variants:sum(list.map(o=>o.variants.length)),copies};
}

// Ignore labels, ID changes, changes of order, case, punctuation and whitespace.
// A newly written situation above a copied quiz must not conceal the copy.
function signatures(q){
  const sorted=field=>q.options.map(o=>norm(o[field])).sort();
  const choices=sorted('text'),feedback=sorted('feedback');
  return {task:JSON.stringify([norm(q.prompt),choices]),choices:JSON.stringify(choices),
    feedback:JSON.stringify(feedback),answerWords:new Set(choices.join(' ').split(' ')),
    feedbackWords:new Set(feedback.join(' ').split(' '))};
}
function overlap(a,b){
  let matches=0;
  for(const token of a)if(b.has(token))matches++;
  return matches;
}
function similarity(a,b){return 2*overlap(a,b)/(a.size+b.size||1);}
function record(collection,kind,ref,details){
  const bucket=collection[kind]??={count:0,examples:[]};
  bucket.count++;
  if(kind==='answerLengthCue'||bucket.examples.length<6)bucket.examples.push({ref,...details});
}
function measureRole(list){
  return {...census(list),questions:0,options:0,ungraded:0,beforeReading:0,
    repeats:{task:0,choices:0,feedback:0,individualFeedback:0},scriptFields:0,
    reading:{},displayPositions:{},sceneLinks:{checked:0,decisions:0,feedback:0},
    distractors:{checked:0,feedbackLinks:0}};
}

// All learner copy, including alternatives, later questions and ungraded
// reactions. Source layers are separate. A word count is a reading-load signal,
// not a grade-level estimate. Keep Hindi and Punjabi combining marks together.
function scanText(v,ref,bucket,fresh,fail,warn){
  const fields=['title','scene','explanation','goal','misconception','reflection'].map(k=>[k,v[k]]);
  for(const [i,g] of (v.glossary??[]).entries())fields.push(['term'+i,g.term],['meaning'+i,g.meaning]);
  if(v.pause){
    bucket.ungraded++;
    fields.push(['pause',v.pause.prompt]);
    if('correctId' in v.pause||v.pause.choices.some(x=>'correct' in x))fail('scoredPause',ref);
    for(const [i,x] of v.pause.choices.entries())fields.push(['pause'+i,x.text],['response'+i,x.response]);
  }
  if(v.beforeReading)bucket.beforeReading++;
  for(const q of questions(v)){
    fields.push([q.id,q.prompt]);
    if(q.situation!==undefined)fields.push([q.id+'.situation',q.situation]);
    for(const x of q.options)fields.push([q.id+'.'+x.id,x.text],[q.id+'.'+x.id+'.feedback',x.feedback]);
  }
  const view=bucket.reading[v.locale+'.'+v.stage]??={sentences:[],fields:[],copies:[]};
  const soft={child:22,teen:26,young:30,adult:30}[v.stage];
  let total=0;
  for(const [name,s] of fields){
    bucket.scriptFields++;
    const letters=s.match(/\p{L}/gu)??[];
    const own=letters.filter(c=>script[v.locale].test(c)).length;
    if(!own||own<letters.length/2||/[\p{Cc}\u200b\u202a-\u202e\u2066-\u2069\ufffd]/u.test(s)||
       (v.locale!=='hi'&&/\p{Script=Devanagari}/u.test(s)))fail('wrongScriptOrControl',ref,{name});
    else if(fresh&&own<letters.length)warn('mixedScript',ref,{name});
    let count=0;
    for(const line of s.split(/[.!?\u0964\u0965…]+/u)){
      const n=words(line).length;
      if(!n)continue;
      view.sentences.push(n);
      count+=n;
      if(fresh&&n>soft)(n>2*soft?fail:warn)('longSentence',ref,{name,words:n,sample:line.trim().slice(0,96)});
    }
    total+=count;
    view.fields.push(count);
  }
  view.copies.push(total);
}
function finishReading(role){
  const metrics=a=>{a.sort((a,b)=>a-b);return {median:quantile(a,.5),p95:quantile(a,.95),max:a.at(-1)};};
  for(const [key,v] of Object.entries(role.reading)){
    role.reading[key]={sentenceWords:metrics(v.sentences),fieldWords:metrics(v.fields),allCopyWords:metrics(v.copies)};
  }
}

// A fixed seed series makes a changed result reproducible. Use the player's
// actual shuffler and index offset, checking labels, answer, feedback and stable
// concept as one unit. Translation identity is checked separately by ID.
function checkShuffle(q,index,seeds,bucket,ref,fail){
  const n=q.options.length;
  const positions=bucket.displayPositions[n]??=Array(n).fill(0);
  const list=Object.freeze(q.options.map(o=>Object.freeze({...o})));
  const seen=new Set();
  for(const seed of seeds){
    const options=shuffled(list,seed+index*7919);
    if(!preservesAnswers(q,{...q,options})||options.some(x=>!q.options.some(o=>o.id===x.id&&o.conceptId===x.conceptId))){
      fail('shuffleDetachedKey',ref);return;
    }
    const at=options.findIndex(x=>x.id===q.correctId);
    seen.add(at);
    positions[at]++;
  }
  if(seen.size===1)fail('fixedDisplayKey',ref);
}

// Ignore high-frequency words in each language, including common spiritual
// terms. Compare each stage to its peers without labelling a shared teaching
// as stale. Inflection and a natural paraphrase can both remove a literal
// match. Misses prompt a reading, never a demand to echo a word to pass.
function distinctiveTerms(list){
  const terms={};
  for(const locale of locales){
    const count=new Map(),views=list.flatMap(o=>o.variants.filter(v=>v.locale===locale));
    for(const v of views){
      const exercise=questions(v).flatMap(q=>[q.prompt,q.situation??'',...q.options.flatMap(x=>[x.text,x.feedback])]);
      for(const t of new Set(words([v.scene,...exercise].join(' '))))count.set(t,(count.get(t)??0)+1);
    }
    terms[locale]=s=>new Set(words(s).filter(t=>(count.get(t)??0)<=Math.max(3,views.length*.25)&&
      (t.match(/\p{L}/gu)??[]).length>=2));
  }
  return terms;
}
function traceScenes(o,bucket,terms,fresh,warn){
  for(const locale of locales){
    const filter=terms[locale],views=o.variants.filter(v=>v.locale===locale);
    const scenes=views.map(v=>filter(v.scene));
    for(const [i,v] of views.entries()){
      const unique=new Set([...scenes[i]].filter(t=>!scenes.some((s,j)=>j!==i&&s.has(t))));
      const answers=v.exercises.flatMap(q=>[q.prompt,q.situation??'',...q.options.map(x=>x.text)]);
      const feedback=v.exercises.flatMap(q=>q.options.map(x=>x.feedback));
      const decisions=overlap(unique,filter(answers.join(' ')));
      const reasons=overlap(unique,filter(feedback.join(' ')));
      bucket.sceneLinks.checked++;
      if(decisions)bucket.sceneLinks.decisions++;
      if(reasons)bucket.sceneLinks.feedback++;
      if(fresh&&(!decisions||!reasons))warn('checkSceneConnection',reference(o,v),{decisions,reasons});
      for(const q of questions(v)){
        const setting=filter([q===v.recall?'':v.scene,q.situation??'',q.prompt].join(' '));
        let hits=0;
        for(const x of q.options)if(x.id!==q.correctId){
          bucket.distractors.checked++;
          const reason=filter(x.feedback);
          if(overlap(setting,reason)||overlap(filter(x.text),reason)){
            bucket.distractors.feedbackLinks++;
            hits++;
          }
        }
        if(fresh&&!hits)warn('checkTradeOff',reference(o,v)+'/'+q.id);
      }
    }
  }
}

// Preserve scorable decisions. Never compare the explanation of a shared verse
// as if it were a personal choice. Look past ID, article and character swaps.
function checkDistinct(q,ref,seen,local,bucket,fresh,fail,warn){
  const s=signatures(q);
  function repeated(kind,value){
    const prior=seen[kind].get(value);
    if(!prior){seen[kind].set(value,ref);return false;}
    bucket.repeats[kind]++;
    if(fresh){
      const concern=kind==='choices'&&s.answerWords.size<12||kind==='individualFeedback'&&value.split(' ').length<6;
      (concern?warn:fail)('repeated.'+kind,ref,{prior});
    }
    return true;
  }
  repeated('task',s.task);
  repeated('choices',s.choices);
  repeated('feedback',s.feedback);
  const responses=new Set();
  for(const x of q.options){
    const k=norm(x.feedback);
    if(responses.has(k))fail('indistinguishableResponses',ref);
    responses.add(k);
    repeated('individualFeedback',k);
    if(k===norm(x.text)||fresh&&k.split(' ').length<3)fail('missingRationale',ref,{option:x.id});
    else if(fresh&&k.split(' ').length<=5)warn('shortRationale',ref,{option:x.id,feedback:x.feedback});
  }
  if(!fresh)return;
  if(q.kind==='words')fail('requiredWordTest',ref);
  if(q.kind==='reading'||/which word\b|how many times|grammatical subject|missing word|कितनी बार|कौन सा शब्द|ਕਿੰਨੀ ਵਾਰ|ਕਿਹੜਾ ਲਫ਼ਜ਼/iu.test(q.prompt))
    warn('checkForMechanicalQuestion',ref,{prompt:q.prompt});
  for(const prev of local){
    const choices=similarity(s.answerWords,prev.answerWords);
    const feedback=similarity(s.feedbackWords,prev.feedbackWords);
    if(Math.max(choices,feedback)<.8)continue;
    const cosmetic=choices>=.84&&feedback>=.8&&s.answerWords.size>=8&&s.feedbackWords.size>=12;
    (cosmetic?fail:warn)('checkSimilarDecisions',ref,{prior:prev.ref,choices:round(choices),feedback:round(feedback)});
  }
  local.push({ref,answerWords:s.answerWords,feedbackWords:s.feedbackWords});
}

function checkRole(list,bucket,prior,seen,terms,fresh,fail,warn){
  for(const o of list){
    for(const stage of stages){
      const views=o.variants.filter(v=>v.stage===stage);
      if(views.some(v=>!equal(shape(v),shape(views[0]))))fail('translationKeyMismatch',o.id+'/'+stage);
    }
    const local={en:[],hi:[],pa:[]};
    traceScenes(o,bucket,terms,fresh,warn);
    for(const v of o.variants){
      const ref=reference(o,v);
      const seeds=Array.from({length:rounds},(_,i)=>digest(ref+'#'+i).readUInt32LE(0)&0x7fffffff);
      const ids=new Set();
      const oldTasks=new Set();
      if(fresh){
        for(const id of o.focus.origins){
          const old=prior.get(id)?.variants.find(p=>p.stage===v.stage&&p.locale===v.locale);
          if(!old)continue;
          if(equal(old,v))fail('unmarkedArchive',ref,{id});
          for(const q of questions(old))oldTasks.add(signatures(q).task);
        }
      }
      scanText(v,ref,bucket,fresh,fail,warn);
      let inherited=0;
      for(const [i,q] of questions(v).entries()){
        const key=ref+'/'+q.id;
        bucket.questions++;
        bucket.options+=q.options.length;
        if(ids.has(q.id))fail('repeatedQuestionId',key);
        ids.add(q.id);
        if(fresh&&oldTasks.has(signatures(q).task))inherited++;
        if(q.options.some(x=>!x.conceptId)||new Set(q.options.map(x=>x.conceptId)).size!==q.options.length)
          fail('unstableConcept',key);
        checkShuffle(q,q===v.recall?0:i+1,seeds,bucket,key,fail);
        checkDistinct(q,key,seen,local[v.locale],bucket,fresh,fail,warn);
      }
      if(fresh&&inherited)(inherited===ids.size?fail:warn)('inheritedQuestions',ref,{inherited,total:ids.size});
    }
  }
  finishReading(bucket);
}

// Ask whether picking the longest OR shortest option pays, with fractional
// credit for ties. Count a translated decision only once for minimum sample
// sizes. The null spread is an upper bound allowing perfect correlation
// between translations and no reduction for ties. This is a screening rule,
// not a calibrated measure of how a person thinks.
function lengthAudit(rows,fresh,fail,warn){
  const groups=new Map();
  for(const r of rows){
    for(const group of ['all',r.stage,r.locale,r.locale+'.'+r.stage,r.kind,'options.'+r.count,
      r.kind+'.'+r.count,r.locale+'.'+r.count,r.stage+'.'+r.count]){
      if(!groups.has(group))groups.set(group,[]);
      groups.get(group).push(r);
    }
  }
  const results={},examples=[];
  for(const [group,items] of groups){
    const m=stats(items);
    const n=new Set(items.map(r=>r.objective+'/'+r.stage+'/'+r.ref.split('/').at(-1))).size;
    const spread=100*Math.sqrt(sum(items.map(r=>(1-1/r.count)/r.count))/items.length/n);
    let signal={gain:-Infinity};
    for(const unit of ['chars','words'])for(const policy of ['longest','shortest']){
      const gain=round(m[unit][policy]-m.chance);
      if(gain>signal.gain)signal={unit,policy,gain};
    }
    const detail={decisions:n,chance:m.chance,...signal,spread:round(spread)};
    if(fresh&&n>=12&&signal.gain>10){
      const significant=n>=30&&signal.gain>=3*spread;
      (significant?fail:warn)('answerLengthCue',group,detail);
    }
    if(!group.includes('.')||fresh)results[group]={decisions:n,...m};
  }
  if(fresh){
    for(const r of rows){
      const lengths=r.chars.lengths;
      const answer=lengths[r.position-1];
      const other=lengths.filter((_,i)=>i!==r.position-1);
      const gap=Math.max(answer-Math.max(...other),Math.min(...other)-answer);
      if(gap>0)examples.push({ref:r.ref,chars:lengths,words:r.words.lengths,key:r.position,gap});
    }
    examples.sort((a,b)=>b.gap-a.gap);
  }
  return {slices:results,biggestGaps:examples.slice(0,12)};
}

function audit(data,archive,{release=false,throughSohila=false,throughAng100=false}={}){
  const {pack,manifest,digest,reviewDigest}=data;
  validateManifest(manifest);
  // inspect enforces the existing key, hidden script and distinct option checks
  // on the entire served course before partitioning any diagnostic.
  const {rows,near}=inspect(pack);
  const prior=new Map(archive.objectives.map(o=>[o.id,o]));
  const terms=distinctiveTerms(pack.objectives);
  const legacy=pack.objectives.filter(o=>!manifest.teaching||o.focus.archived);
  const archivedIds=new Set(legacy.map(o=>o.id));
  const authored=pack.objectives.filter(o=>!archivedIds.has(o.id));
  const inventory=manifest.teaching?.inventory??manifest.catalog;
  const selected=new Set(authored.flatMap(o=>o.lineIds));
  const context=new Set(authored.flatMap(o=>o.focus.context));
  const origins=authored.flatMap(o=>o.focus.origins);
  const coverage={inventory:inventory.length,occurrences:sum(inventory.map(o=>o.lineIds.length)),
    authoredOrigins:origins.length,mergedUnits:authored.filter(o=>o.focus.origins.length>1).length,
    newBranches:authored.filter(o=>!o.focus.origins.length).length,uniqueAuthoredFocus:selected.size,
    authoredContextOnly:[...context].filter(id=>!selected.has(id)).length,
    remainingArchiveIds:[...archivedIds]};
  const failures={},flags={};
  const fail=(...a)=>record(failures,...a),warn=(...a)=>record(flags,...a);
  const seen={task:new Map(),choices:new Map(),feedback:new Map(),individualFeedback:new Map()};
  const baseline=census(archive.objectives),archived=measureRole(legacy),rewritten=measureRole(authored);
  // Index exact rendered copies in the older group first. A new story which
  // accidentally copies one also counts as a duplicate, in either source order.
  checkRole(legacy,archived,prior,seen,terms,false,fail,warn);
  checkRole(authored,rewritten,prior,seen,terms,true,fail,warn);
  for(const o of authored)if(o.variants.some(v=>questions(v).length<2))fail('missingPractice',o.id);
  for(const [role,fresh] of [[archived,false],[rewritten,true]]){
    role.length=lengthAudit(rows.filter(r=>archivedIds.has(r.objective)!==fresh),fresh,fail,warn);
  }
  for(const v of near){
    if(!archivedIds.has(v.ref.split('/')[0]))warn('similar.'+v.kind,v.ref,
      {other:v.other,pair:v.pair,score:round(v.score)});
  }
  let scope;
  if(throughSohila){
    scope=require('../curriculum/life/scope.ts').throughSohila(archive.objectives,pack.objectives);
    if(coverage.occurrences!==2035||context.size+scope.deferredOccurrences!==coverage.occurrences)
      fail('scopeDrift',pack.version,{size:context.size});
  }else if(throughAng100){
    const last=inventory.at(-1).lineIds.at(-1);
    if(legacy.length)fail('unfinishedArchive',pack.version,{remaining:legacy.length});
    if(coverage.occurrences!==4040||last!=='sg.101.HQW4'||context.size!==4040)
      fail('scopeDrift',pack.version,{occurrences:coverage.occurrences,last,read:context.size});
    scope={through:last,occurrences:coverage.occurrences,read:context.size};
  }else if(release&&legacy.length)fail('unfinishedArchive',pack.version,{remaining:legacy.length});
  for(const issues of [failures,flags])issues.answerLengthCue?.examples.sort((a,b)=>b.gain-a.gain);
  const passed=!Object.keys(failures).length;
  return {version:pack.version,digest,reviewDigest,release,passed,
    remainingArchive:legacy.length,allRewritten:!legacy.length,coverage,scope,
    shufflesPerQuestion:rounds,shufflesChecked:rounds*rows.length,nearPairs:near.length,
    baseline,archived,rewritten,failures,flags,
    notes:[
      'Source coverage, new authoring and editorial approval are distinct. This report cannot approve a lesson.',
      'Copies count complete child exercises anywhere across four stages. Repeats compare normalised decisions and responses without IDs.',
      'Scene links count distinctive words from each age-specific opening in immediate decisions or feedback. Distractor links test each option separately. Read misses for meaning.',
      'Word counts cover all copy, including feedback branches. Readability signals are not a grade level.',
      'Lengths use code points and words. Ties split credit. A gain above 10 points is flagged at 12 decisions and blocks at 30 and three null spreads.',
    ]};
}
function main(){
  const root=dist(),data=loadEdition(root);
  const ledger=JSON.parse(fs.readFileSync('curriculum/ledger.json','utf8'));
  const release=process.argv.includes('--release');
  const locked=(data.manifest.teaching?ledger.courseTeaching:ledger.courseV2)?.published?.find(e=>e.version===data.pack.version);
  if(locked&&(locked.sha256!==data.digest||locked.reviewDigest!==data.reviewDigest))throw Error('Published edition changed');
  const archive=data.manifest.teaching?JSON.parse(fs.readFileSync(join(root,'archive-2.7.json'),'utf8')):data.pack;
  const throughAng100=process.argv.includes('--through-ang100');
  const result=audit(data,archive,{release:release||throughAng100,throughSohila:process.argv.includes('--through-sohila'),throughAng100});
  fs.writeFileSync(join(root,'teaching-review.json'),JSON.stringify(result,null,2)+'\n');
  const count=issues=>sum(Object.values(issues).map(x=>x.count));
  const {rewritten:r,remainingArchive,version,flags,failures}=result;
  console.log('Teaching '+version+' · '+r.lessons+' authored lessons, '+r.variants+' variants, '+r.questions+
    ' questions · '+remainingArchive+' archive lessons remain · '+count(failures)+' blockers, '+count(flags)+' flags · '+join(root,'teaching-review.json'));
  for(const [kind,issue] of Object.entries(failures))console.error('  '+kind+' × '+issue.count+' · '+issue.examples[0].ref);
  if(!result.passed)process.exitCode=1;
}
module.exports={audit,census,signatures,lengthAudit};
if(require.main===module)main();
