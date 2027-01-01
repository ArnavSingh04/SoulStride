// From spiritual-app use node --require tsx/cjs scripts/continue-study.cjs [--integrate].
// The next queue is separate from the released packs. Applying it is idempotent.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {lineById,getAng}=require(path.resolve('sources/reader.ts'));
const {studyLayers}=require(path.resolve('sources/study/index.ts'));
const root='sources/study/',next=root+'next/',languages=['en','hi','pa'];
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const json=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\ufeff/,''));
const approvals=json(next+'reviews.json'),current=json(root+'reviews.json'),seen=new Set();
const totals=[0,0,0,0,0,0];
assert.deepEqual(fs.readdirSync(next+'authored').map(f=>'authored/'+f).sort(),Object.keys(approvals).sort());
for(const range of json(next+'postcutoff-next.json').next){
  const a=lineById(range.first),b=lineById(range.last);
  assert.ok(a&&b&&a.order<=b.order,range.title);
  const witness=[];
  for(let ang=a.ang;ang<=b.ang;ang++){
    for(const l of getAng(ang))if(l.order>=a.order&&l.order<=b.order)witness.push([l.id,l.original]);
  }
  assert.equal(witness.length,range.lines,range.title);
  assert.equal(hash(witness),range.witness,range.title+' source changed');
}
for(const [key,r] of Object.entries(approvals)){
  assert.match(key,/^authored\/[a-z0-9-]+\.json$/);
  const rows=json(next+key);
  assert.equal(r.digest,hash(rows),key);
  assert.ok(r.reviewer&&r.note);
  const witness=[];
  let previous=0,translations=0,meanings=0;
  const active=current[key]?.digest===r.digest;
  if(current[key])assert.ok(active,key+" already reviewed at a different digest");
  if(fs.existsSync(root+key))assert.equal(hash(json(root+key)),r.digest,key+' changed since review');
  for(const [id,values] of Object.entries(rows)){
    const l=lineById(id);
    assert.ok(l&&l.order>previous&&!seen.has(id),id);
    witness.push([id,l.original]);previous=l.order;seen.add(id);
    for(const [i,lang] of languages.entries()){
      const pair=values[lang],layer=studyLayers(l,lang);
      assert.equal(pair.length,2);
      for(const [j,value] of pair.entries()){
        if(value===null)continue;
        const base=(j?l.meanings:l.translations)?.[lang],extra=(j?layer?.meaning:layer?.translation);
        assert.ok(value.trim()&&value!==l.original&&!base,id+' unverifiable data');
        if(extra)assert.ok(active&&extra.text===value,id+' conflicts with an existing reading');
        totals[2*i+j]++;
        if(j)meanings++;else translations++;
      }
    }
  }
  assert.deepEqual([witness[0][0],witness.at(-1)[0],witness.length,translations,meanings],
    [r.first,r.last,r.lines,r.translations,r.meanings],key+' review metadata changed');
  assert.equal(hash(witness),r.witness,key+' changed primary');
}
console.log('Reviewed follow-up material',seen.size,'occurrences. Translation, meaning for English, Hindi, Punjabi',totals);
if(process.argv.includes('--integrate')){
  for(const [key,{digest,note,reviewer}] of Object.entries(approvals)){
    if(!fs.existsSync(root+key))fs.copyFileSync(next+key,root+key,fs.constants.COPYFILE_EXCL);
    current[key]={digest,note,reviewer};
  }
  fs.writeFileSync(root+'reviews.json',JSON.stringify(current,null,2)+'\n');
  for(const [script,...args] of [['study.cjs'],['audit-languages.cjs','--write'],['study.cjs','--check']]){
    require('node:child_process').execFileSync(process.execPath,['--require','tsx/cjs','scripts/'+script,...args],{stdio:'inherit',windowsHide:true});
  }
}
