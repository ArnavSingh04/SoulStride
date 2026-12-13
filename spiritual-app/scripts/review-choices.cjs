// Offline editorial check. Answer order is randomised later in the app.
// Length can make a choice stand out even when its position changes.
const fs=require('node:fs');
const {createHash}=require('node:crypto');

function strictlyLongest(q,measure){
  const right=q.options.filter(o=>o.id===q.correctId);
  if(right.length!==1||q.options.length<2)throw Error('Invalid answer key');
  const key=measure(right[0].text);
  return q.options.every(o=>o.id===q.correctId||measure(o.text)<key);
}
function inspect(pack){
  return pack.objectives.flatMap(o=>o.variants.flatMap(v=>v.exercises
    .filter(q=>q.kind==='application').map(q=>({
      objective:o.id,stage:v.stage,locale:v.locale,exercise:q.id,
      longestByCharacters:strictlyLongest(q,s=>[...s].length),
      longestByWords:strictlyLongest(q,s=>s.trim().split(/\s+/u).length)
    }))));
}
function stats(rows){
  return {questions:rows.length,characters:rows.filter(r=>r.longestByCharacters).length,words:rows.filter(r=>r.longestByWords).length};
}
module.exports={strictlyLongest,inspect,stats};
if(require.main===module){
  const manifest=JSON.parse(fs.readFileSync('dist/packs/manifest.json','utf8'));
  if(!/^[0-9a-f]{64}$/.test(manifest.sha256))throw Error('Invalid digest');
  const bytes=fs.readFileSync('dist/packs/'+manifest.sha256+'.json');
  if(createHash('sha256').update(bytes).digest('hex')!==manifest.sha256)throw Error('Pack drift');
  const pack=JSON.parse(bytes);
  const released=JSON.parse(fs.readFileSync('curriculum/ledger.json','utf8'));
  if(released.version===pack.version&&released.sha256!==manifest.sha256)throw Error('Published version changed');
  const old=new Set(released.objectives.filter(o=>o.firstPublished!==pack.version).map(o=>o.id));
  const all=inspect(pack);
  const added=all.filter(r=>!old.has(r.objective));
  const perLanguage=rows=>Object.fromEntries(released.locales.map(l=>[l,stats(rows.filter(r=>r.locale===l))]));
  const report={version:pack.version,sha256:manifest.sha256,all:stats(all),byLanguage:perLanguage(all),
    added:stats(added),addedByLanguage:perLanguage(added)};
  fs.writeFileSync('dist/choice-review.json',JSON.stringify({...report,questions:all},null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
}
