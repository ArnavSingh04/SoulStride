// Run from spiritual-app using node --require tsx/cjs scripts/audit-languages.cjs [--write].
// Reads the public Reader projection, distinct from the authoring compiler.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {getAng}=require(path.resolve('sources/reader.ts'));
const {studyLayers}=require(path.resolve('sources/study/index.ts'));
const {pageText}=require(path.resolve('sources/pages.ts'));
const {unpack}=require(path.resolve('sources/index.ts'));
const dir='sources/study/',c=JSON.parse(fs.readFileSync(dir+'coverage.json'));
const languages=['en','hi','pa'],fields=['translations','meanings'];
const total=()=>Array(6).fill(0),counts=total(),gaps=total().map(()=>[]),legacy=total();
const repeat=total().map(()=>new Map()),parallel=total().map(()=>new Map());
const issues={},flag=(k,v)=>(issues[k]??=[]).push(v);
const clean=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\p{S}\s\d੦-੯०-९]/gu,'');
const add=(map,key,value,id)=>{
  if(!map.has(key))map.set(key,{value,id});
  const prior=map.get(key);
  if(prior.value===value)return;
  (prior.check??=[prior.id]).push(id);
};
const ranges=ns=>{
  const rs=[];
  for(const n of ns)if(rs.length&&rs.at(-1)[1]+1===n)rs.at(-1)[1]=n;else rs.push([n,n]);
  return rs.map(([a,b])=>a===b?a:a+'–'+b);
};
const perAng=[];
let order=0;
for(let ang=1;ang<=1430;ang++){
  const old=pageText(ang).split('\n').map(row=>unpack(row)),now=getAng(ang),n=total();
  assert.equal(old.length,now.length);
  for(let i=0;i<old.length;i++){
    const a=old[i],l=now[i];
    assert.equal(l.order,++order);assert.equal(l.id,a.id);assert.equal(l.original,a.original);
    for(const [j,lang] of languages.entries())for(const [k,f] of fields.entries()){
      const p=j*2+k,existing=a[f]?.[lang],extra=studyLayers(l,lang),current=l[f]?.[lang]??extra?.[k?'meaning':'translation'];
      if(existing){assert.deepEqual(current,existing);legacy[p]++}
      if(!current)continue;
      const t=current.text;
      assert.ok(t?.trim()&&clean(t)!==clean(l.original),l.id);
      counts[p]++;n[p]++;
      const name=c.fields[p],id=l.id;
      if(({en:/[\p{Script=Gurmukhi}\p{Script=Devanagari}]/u,hi:/[\p{Script=Gurmukhi}]/u,pa:/[\p{Script=Devanagari}]/u})[lang].test(t))flag(name+'MixedScript',id);
      if(/[\uFFFD\u0000]|(?:TODO|placeholder|FIXME|undefined|NaN\b)|\s{3,}/u.test(t))flag(name+'Malformed',id);
      if(t.length>500)flag(name+'Long',id);
      const tr=l.translations?.[lang]??extra?.translation;
      if(k===1&&tr&&clean(tr.text)===clean(t))flag(name+'SameAsTranslation',id);
      const source=clean(l.original);
      if(source.length>14){
        add(repeat[p],clean(t),source,id);
        add(parallel[p],l.original,clean(t),id);
      }
    }
  }
  for(let p=0;p<6;p++)if(n[p]<old.length)gaps[p].push(ang);
  perAng.push([ang,now.length,...n]);
}
for(const [sets,reason] of [[repeat,'SameTextDifferentSources'],[parallel,'DifferentTextExactSource']])
  sets.forEach((map,p)=>{for(const item of map.values())if(item.check)flag(c.fields[p]+reason,item.check)});
assert.deepEqual(counts,c.totals);assert.equal(order,60555);
const report={manifest:c.manifest,columns:['Ang','occurrences',...c.fields],legacy,counts,
  incompleteAngs:Object.fromEntries(gaps.map((a,p)=>[c.fields[p],ranges(a)])),
  explanation:'Flags prompt contextual review. Exact repetition of a line or note can be intentional. Counts include all intact legacy notes and provisional editorial readings. No scholarly certification is inferred.',
  issues,perAng};
const data=JSON.stringify(report,null,0)+'\n',file=dir+'language-audit.json';
if(process.argv.includes('--write'))fs.writeFileSync(file,data);
else if(fs.existsSync(file))assert.ok(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n')===data,'Regenerate the language audit');
console.log(JSON.stringify({legacy,counts,incompleteAngs:gaps.map(a=>a.length),flags:Object.fromEntries(Object.entries(issues).map(([k,v])=>[k,v.length]))}));
