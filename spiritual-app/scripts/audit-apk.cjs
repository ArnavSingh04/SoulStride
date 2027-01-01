// Verify compiled catalogue, all pack digests and distinct new strings in a signed Hermes APK.
// Run from spiritual-app. This complements the mapping and Android tests.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const source=p=>JSON.parse(fs.readFileSync('sources/'+p+'.json','utf8'));
const sha=v=>crypto.createHash('sha256').update(v).digest('hex');
const apk=process.argv[2];
const b=execFileSync('py.exe',['-3.12','-B','-c',
  'import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read("assets/index.android.bundle"))',apk],{maxBuffer:128*1024**2});
const summary=source('study/coverage'),cat=source('passages/catalogue');
const patterns=new Map();
function need(s){if(s && !patterns.has(s))patterns.set(s,false)}
need(cat.primary);need(cat.sourceHash);
for(const row of cat.rows){need(row[0]);need(row[1])}
const counts=summary.newLayers.map(()=>0);
for(const [k,d] of Object.entries(summary.packHashes)){
  const pack=source('study/packs/'+k);
  assert.equal(sha(JSON.stringify(pack)),d,k);
  for(const [id,pair] of Object.entries(pack)){
    need(id);
    pair.forEach((s,i)=>{
      if(!s)return;
      need(s);
      counts[['en','hi','pa'].indexOf(k.slice(0,2))*2+i]++;
    });
  }
}
assert.deepEqual(counts,summary.newLayers);
const pending=new Map(),N=5;
for(const p of patterns.keys()){
  if(p.length<N)continue;
  const key=p.slice(0,N);
  if(!pending.has(key))pending.set(key,[]);
  pending.get(key).push(p);
}
function match(text){
  for(let i=0;i<=text.length-N;i++){
    const key=text.slice(i,i+N),a=pending.get(key);
    if(!a)continue;
    for(let k=a.length-1;k>=0;k--)if(text.startsWith(a[k],i)){
      patterns.set(a[k],true);a.splice(k,1);
    }
    if(!a.length)pending.delete(key);
  }
}
match(b.toString('latin1'));match(b.toString('utf16le'));match(b.subarray(1).toString('utf16le'));
const missing=Array.from(patterns.keys()).filter(k=>!patterns.get(k)&&b.indexOf(k,'utf16le')<0&&(!/^[\x00-\x7f]+$/.test(k)||b.indexOf(k,'latin1')<0));
console.log(JSON.stringify({apk:sha(fs.readFileSync(apk)),bundle:sha(b),size:b.length,readings:cat.rows.length,blocks:Object.keys(summary.packHashes).length,counts,distinct:patterns.size,missing:missing.length}));
assert.equal(missing.length,0,'Source strings missing from Hermes, first digest '+sha(missing[0]??''));

