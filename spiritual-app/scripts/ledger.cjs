// Single-writer release journal. Run after staging verification. The pack gate runs separately.
const fs=require('node:fs'),crypto=require('node:crypto'),{execFileSync}=require('node:child_process');
if(process.argv[2]==='--v2'){
  require('../curriculum/v2/register.cjs').run(process.argv.slice(3));
}else writeV1();

function writeV1(){
const ledger='curriculum/ledger.json';
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const input=fs.readFileSync(ledger);
const book=JSON.parse(input);
const [commit,build,next,claims]=process.argv.slice(2);
if(!/^[0-9a-f]{40}$/.test(commit)||!/^\d+$/.test(build)||!/^(japji\.(\d+|salok)|sg\.\d{1,4}\.[A-Za-z0-9]+)$/.test(next))throw Error('Expected content SHA, build, next unclaimed passage or line, optional claims as JSON');
execFileSync('git',['merge-base','--is-ancestor',commit,'HEAD']);
execFileSync('git',['diff','--quiet',commit,'--','curriculum/**/*.ts','curriculum/*.ts','mobile/content.ts','sources',':(exclude,glob)sources/**/*.md']);
const manifest=JSON.parse(fs.readFileSync('dist/packs/manifest.json'));
if(!/^[0-9a-f]{64}$/.test(manifest.sha256)||manifest.url!==manifest.sha256+'.json')throw Error('invalid manifest');
const bytes=fs.readFileSync('dist/packs/'+manifest.url);
const pack=JSON.parse(bytes);
if(sha(bytes)!==manifest.sha256||pack.version!==manifest.version||pack.previous!==manifest.previous)throw Error('integrity');
const prior=book.published.at(-1);
if(prior&&prior.version!==pack.version&&pack.previous!==prior.version)throw Error('nonadjacent release');
const release={version:pack.version,sha256:manifest.sha256,commit,build:Number(build),objectives:pack.objectives.length,variants:pack.objectives.length*12};
const old=book.published.find(x=>x.version===release.version);
if(old&&old.sha256!==release.sha256)throw Error('published versions are immutable');
if(!old)book.published.push(release);
const profiles=book.stages.flatMap(stage=>book.locales.map(locale=>locale+'.'+stage)).sort().join('|');
const index=JSON.parse(fs.readFileSync('sources/course-map/map.json'));
const units=new Map(index.rows.map(row=>[row.id,row]));
const notes={'group.4CW':'door','group.9UG':'measure','group.SPX':'hunger','group.DYZ':'companion','group.38V':'care'};
const assigned=pack.objectives.filter(o=>o.passageId.startsWith('group.'));
const released=[...new Set(assigned.map(o=>o.passageId))];
for(const [i,id] of released.entries()){
  const unit=units.get(id);
  const ids=assigned.filter(o=>o.passageId===id).flatMap(o=>o.lineIds);
  if(!unit||unit.id!==index.rows[i].id||ids.length!==unit.count||ids[0]!==unit.first||ids.at(-1)!==unit.last||!notes[id])
    throw Error('Unmapped or incomplete composition '+id);
}
const pending=claims?JSON.parse(claims):[];
const free=index.rows.slice(released.length).find(row=>!pending.some(c=>c.passage===row.id));
if(assigned.length&&free&&free.first!==next)throw Error('Expected next unclaimed heading '+free.first);
book.objectives=pack.objectives.map(o=>{
  if(o.variants.map(v=>v.locale+'.'+v.stage).sort().join('|')!==profiles)throw Error('profile gap');
  const existing=book.objectives.find(v=>v.id===o.id);
  const unitInfo=units.get(o.passageId);
  const headings=['jp.002','jp.379',unitInfo?.first].filter(id=>id&&o.lineIds.includes(id));
  const structural=existing?.structural??(headings.length?headings:undefined);
  const taught=existing?.taught??o.lineIds.filter(id=>!structural?.includes(id));
  const refs=[...(structural??[]),...taught];
  if(refs.join('|')!==o.lineIds.join('|'))throw Error('source drift '+o.id);
  const exercises=o.variants.flatMap(v=>v.exercises);
  const kinds=[...new Set(exercises.map(x=>x.kind))];
  const unit=Number(o.passageId.split('.')[1]);
  const group=notes[o.passageId]??(unit>=36||o.passageId==='japji.salok'?'closing':unit>=32?'realms':unit>=28?'yogis':unit>=24?'wonder':unit>=20?'bathing':unit>=16?'creation':unit>=12?'assent':'path');
  const scope=o.id==='japji.28'&&pack.objectives.some(x=>x.lineIds.includes('jp.291'))?
    'curriculum/yogis/NOTES.md':existing?.scope??'curriculum/'+group+'/NOTES.md';
  if(scope.startsWith('curriculum/')&&!fs.existsSync(scope))throw Error('Missing rationale '+scope);
  const row={id:o.id,passage:o.passageId,taught,structural,practice:kinds,assessed:exercises.length,recall:o.variants.filter(v=>v.recall).length,variants:12,firstPublished:existing?.firstPublished??pack.version,scope};
  if(o.id==='sodar.1.opening')row.assessedHeading='sg.8.9ANB';
  if(o.id==='sodar.4')row.assessedHeading='sg.10.LMBS';
  if(!row.assessed||row.recall!==12)throw Error('incomplete '+o.id);
  return row;
});
Object.assign(book,{version:pack.version,sha256:manifest.sha256,contentCommit:commit,next,claims:pending});
const json=JSON.stringify(book,null,2)+'\n';
if(sha(input)!==sha(fs.readFileSync(ledger)))throw Error('concurrent edit');
fs.writeFileSync(ledger+'.new',json,{flag:'wx'});
fs.renameSync(ledger+'.new',ledger);
console.log(release);
}
