// V2 keeps its own journal. The original edition remains reproducible by
// scripts/ledger.cjs without touching v2 releases, and conversely.
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const {loadEdition,report}=require('../../scripts/review-choices-v2.cjs');
const sha=data=>createHash('sha256').update(data).digest('hex');

function registerTeaching(book,data,index){
  const {pack,digest,reviewDigest}=data;
  const frozen=book.courseV2;
  if(frozen?.version!=='2.7.0'||frozen.sha256!=='5d973899ec5bff58e6d5e06b6e60f712f6b340d2513ce995f4225c347f4f55ef')
    throw Error('Expected immutable 2.7.0 inventory');
  const prior=book.courseTeaching;
  const locked=prior?.published.find(x=>x.version===pack.version);
  if(locked&&(locked.sha256!==digest||locked.reviewDigest!==reviewDigest))throw Error('Published teaching edition changed');
  if(!locked&&pack.previous!==(prior??frozen).version)throw Error('Wrong teaching predecessor');
  // From 2.10.0 the inventory may grow, append-only, by whole course-map
  // groups in source order (checked below); the 2.7.0 rows never change.
  const rows=pack.teaching.inventory;
  if(rows.length<frozen.objectives.length)throw Error('Unexpected source contraction');
  const old=rows.slice(0,frozen.objectives.length).map((r,i)=>{
    const e=frozen.objectives[i];
    if(e.id!==r.id||e.passage!==r.passageId||JSON.stringify(e.lineIds)!==JSON.stringify(r.lineIds))
      throw Error('Inventory mismatch '+r.id);
    return e.id;
  });
  const released=[...new Set(rows.map(r=>r.passageId).filter(k=>k.startsWith('group.')))];
  for(const [i,id] of released.entries()){
    const span=rows.filter(o=>o.passageId===id).flatMap(o=>o.lineIds);
    const unit=index.rows[i];
    if(unit.id!==id||span.length!==unit.count||span[0]!==unit.first||span.at(-1)!==unit.last)
      throw Error('Incomplete or misplaced group '+id);
  }
  for(const r of rows.slice(old.length))
    if(!/^(siree|maajh)\.[A-Z0-9]+$/.test(r.id)||r.id.split('.')[1]!==r.passageId.slice('group.'.length))throw Error('Unexpected new source identity '+r.id);
  const remaining=new Set(rows.map(r=>r.id));
  const objectives=pack.objectives.map(o=>{
    const {spans,context,origins,archived}=o.focus;
    for(const id of origins)if(!remaining.delete(id))throw Error('Progress claimed twice '+id);
    // A published edition re-checked after a later one is pinned by its digest.
    const priorStory=locked&&prior.version!==pack.version?undefined:prior?.objectives.find(p=>p.id===o.id);
    if(priorStory&&!priorStory.archived&&(archived||JSON.stringify(spans[0])!==JSON.stringify(priorStory.spans[0])))
      throw Error('Primary excerpt changed '+o.id);
    if(o.variants.length!==12||o.variants.some(v=>!v.recall||!v.exercises.length))throw Error('Incomplete profile '+o.id);
    return {id:o.id,origins,spans,context:[context[0],context.at(-1)],archived,
      focus:o.variants.find(v=>v.locale==='en'&&v.stage==='young').goal,
      assessed:o.variants.reduce((n,v)=>n+v.exercises.length,0),recall:12};
  });
  if(remaining.size)throw Error('Unmapped course history');
  const audit=report(data);
  const refs=objectives.flatMap(o=>o.spans.flat());
  return {schema:1,version:pack.version,sha256:digest,reviewDigest,previous:pack.previous,
    inventory:frozen.sha256,next:index.rows[released.length]?.first??(released.length===index.rows.length?index.next:undefined),
    claims:[],published:prior?.published??[],
    occurrences:rows.reduce((n,o)=>n+o.lineIds.length,0),distinctExcerptLines:new Set(refs).size,
    excerptReferences:refs.length,archived:objectives.filter(o=>o.archived).length,
    editorial:{scope:'curriculum/life/README.md',all:audit.slices['all/any/any'],application:audit.slices['all/any/application'],
      nearFlags:audit.near.length,lengthFlags:audit.investigate.length},objectives};
}

function register(book,data,index){
  if(data.pack.teaching)return registerTeaching(book,data,index);
  const {pack,digest,reviewDigest}=data;
  const prior=book.courseV2;
  const locked=prior?.published.find(x=>x.version===pack.version);
  if(locked&&(locked.sha256!==digest||locked.reviewDigest!==reviewDigest))throw Error('Published edition changed');
  if(!locked&&pack.previous!==(prior?.version??null))throw Error('Wrong predecessor');
  const units=new Map(index.rows.map(unit=>[unit.id,unit]));
  const groups=pack.objectives.filter(o=>o.passageId.startsWith('group.'));
  const released=[...new Set(groups.map(o=>o.passageId))];
  const info=new Map();
  for(const [i,id] of released.entries()){
    const span=groups.filter(o=>o.passageId===id).flatMap(o=>o.lineIds);
    const unit=units.get(id);
    if(!unit||unit.id!==index.rows[i].id||span.length!==unit.count||span[0]!==unit.first||span.at(-1)!==unit.last)
      throw Error('Incomplete or misplaced group '+id);
    const lines=name=>(unit[name]??[]).map(i=>span[i-1]);
    info.set(id,{structural:[...lines('headings'),...lines('invocation')],rahau:lines('rahau')});
  }
  const old=prior?.objectives??book.objectives;
  for(const [i,entry] of old.entries()){
    const objective=pack.objectives[i];
    const ids=new Set(entry.lineIds??[...entry.taught,...entry.structural??[]]);
    if(entry.id!==objective?.id||entry.passage!==objective.passageId||ids.size!==objective.lineIds.length||
       objective.lineIds.some(id=>!ids.has(id)))throw Error('Older objective displaced '+entry.id);
  }
  const objectives=pack.objectives.map((o,i)=>{
    const group=info.get(o.passageId);
    const archive=book.objectives[i];
    const structural=group?o.lineIds.filter(id=>group.structural.includes(id)):archive?.structural;
    const [bookName,part]=o.id.split('.');
    const n=Number(part);
    const strand=bookName!=='siree'?bookName:
      n<34?'siree':n<50?'siree3':n<65?'siree3b':n<71?'siree4':'siree5';
    const scope=archive?.scope??'curriculum/'+strand+'/NOTES.md';
    if(scope.startsWith('curriculum/')&&!fs.existsSync(scope))throw Error('Missing teaching scope '+scope);
    const assessed=o.variants.flatMap(v=>v.exercises);
    if(o.variants.length!==12||o.variants.some(v=>!v.recall||!v.exercises.length))throw Error('Incomplete profile '+o.id);
    const practice=[...new Set(assessed.map(x=>x.kind))];
    const entry={id:o.id,passage:o.passageId,lineIds:o.lineIds,structural,rahau:group?.rahau,scope,
      focus:o.variants.find(v=>v.locale==='en'&&v.stage==='young').goal,practice,
      assessed:assessed.length,recall:o.variants.length,variants:o.variants.length,
      firstPublished:old[i]?.firstPublished??pack.version};
    return entry;
  });
  const audit=report(data);
  return {schema:2,version:pack.version,sha256:digest,reviewDigest,previous:pack.previous,
    next:index.rows[released.length]?.first,claims:[],published:prior?.published??[],
    occurrences:objectives.reduce((n,o)=>n+o.lineIds.length,0),
    editorial:{scope:'curriculum/README.md',all:audit.slices['all/any/any'],application:audit.slices['all/any/application'],
      nearFlags:audit.near.length,lengthFlags:audit.investigate.length},
    objectives};
}

// node scripts/ledger.cjs --v2 [--dist dist/next] (--candidate | <commit> <build> <next>)
function run(input){
  const at=input.indexOf('--dist'),root=at<0?'dist':input[at+1];
  const args=at<0?input:[...input.slice(0,at),...input.slice(at+2)];
  const ledger='curriculum/ledger.json',bytes=fs.readFileSync(ledger),book=JSON.parse(bytes);
  const index=JSON.parse(fs.readFileSync('sources/course-map/map.json'));
  const [commit,build,next]=args;
  const data=loadEdition(root),edition=register(book,data,index);
  const channel=data.pack.teaching?'courseTeaching':'courseV2';
  const draft=commit==='--candidate';
  if(!draft){
    if(!/^[a-f0-9]{40}$/.test(commit)||!/^[1-9]\d*$/.test(build)||!next||next!==edition.next)
      throw Error('Expected v2 content SHA, Android build and next unclaimed occurrence '+edition.next);
    execFileSync('git',['merge-base','--is-ancestor',commit,'HEAD']);
    execFileSync('git',['diff','--quiet',commit,'--','curriculum/**/*.ts','curriculum/*.ts','mobile/content.ts',
      'scripts/course.ts','shared/v1.ts','shared/v2.ts','shared/teaching.ts','sources',':(exclude,glob)sources/**/*.md']);
    if(book[channel]&&book[channel].version!==edition.version&&edition.previous!==book[channel].version)
      throw Error('Cannot rewind the journal');
    const current=edition.published.find(x=>x.version===edition.version);
    if(!current)edition.published.push({version:edition.version,sha256:edition.sha256,reviewDigest:edition.reviewDigest,
      commit,build:Number(build),objectives:edition.objectives.length,variants:edition.objectives.length*12});
    edition.contentCommit=current?.commit??commit;
    book[channel]=edition;
    if(sha(bytes)!==sha(fs.readFileSync(ledger)))throw Error('Concurrent update');
    fs.writeFileSync(ledger+'.new',JSON.stringify(book,null,2)+'\n',{flag:'wx'});
    fs.renameSync(ledger+'.new',ledger);
  }else{
    fs.writeFileSync(root+'/ledger-v2-candidate.json',JSON.stringify({draft,edition},null,2)+'\n');
  }
  console.log({draft,version:edition.version,sha256:edition.sha256,occurrences:edition.occurrences,
    objectives:edition.objectives.length,next:edition.next});
}
module.exports={run,register};
