// node --require tsx/cjs scripts/study.cjs [--next | --context <id> | --check]
// The queue is derived from the source and approved output on every run.
const fs=require('node:fs'), assert=require('node:assert/strict'),crypto=require('node:crypto');
const {pageText}=require('../sources/pages.ts'),{corpus,unpack}=require('../sources/index.ts');
const {angStart}=require('../shared/v2.ts');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const digest=x=>sha(JSON.stringify(x));
const dir='sources/study/', langs=['en','hi','pa'];
const check=process.argv.includes('--check'), context=process.argv.indexOf('--context');
const write=(file,raw)=>{
  const value=(typeof raw==='string'?raw:JSON.stringify(raw))+'\n';
  if(check)assert.equal(sha(fs.readFileSync(dir+file,'utf8').replaceAll('\r\n','\n')),sha(value),file+' stale');
  else if(context<0)fs.writeFileSync(dir+file,value);
};
for(const d of ['authored','formulae','packs'])fs.mkdirSync(dir+d,{recursive:true});
const read=file=>JSON.parse(fs.readFileSync(dir+file,'utf8').replace(/^\uFEFF/,''));
const manifest=fs.readFileSync('curriculum/editions/2.12.0/manifest.json');
assert.equal(sha(manifest),'5de78766a83ffc8cd607aec8074526a80b97f59bac1f15a87db6fb33865745c4');
const chunks=JSON.parse(manifest).chunks,units=[],lines=[];
const opening=new Map(corpus.passages.flatMap(p=>p.lineIds.filter(id=>id.startsWith('jp.')).map(id=>[id,p.id])));
for(let a=1;a<=1430;a+=12){
  const pages={},key='ang.'+a;
  for(let b=a;b<=Math.min(1430,a+11);b++){
    pages[b]=pageText(b);
    for(const row of pages[b].split('\n')){
      const l=unpack(row);
      assert.equal(l.order,lines.length+1);
      assert.equal(l.ang,b);
      const id=opening.get(l.id)??'group.'+l.groupId;
      if(units.at(-1)?.id!==id)units.push({id,rows:[]});
      units.at(-1).rows.push(l);lines.push(l);
    }
  }
  assert.equal(sha(JSON.stringify({schema:2,key,pages})),chunks[key].sha256);
}
assert.equal(units.length,5550);
assert.equal(new Set(lines.map(l=>l.id)).size,60555);
const approvals=fs.existsSync(dir+'reviews.json')?read('reviews.json'):{};
const byId=new Map(lines.map(l=>[l.id,l])),byText=new Map();
for(const l of lines){
  if(!byText.has(l.original))byText.set(l.original,[]);
  byText.get(l.original).push(l);
}
const pending=[],editions={},published={},packs={},sources={};
const valid=(text,lang,l)=>{
  assert.ok(typeof text==='string'&&text.trim().length>=2&&!/�|TODO|TBD|lorem ipsum|^\s*$|placeholder/i.test(text),l.id);
  assert.notEqual(text,l.original,l.id);
  assert.match(text,{en:/[A-Za-z]/,pa:/[ਁ-ੴ]/,hi:/[ऀ-ॿ]/}[lang],l.id);
  assert.doesNotMatch(text,{en:/[ਁ-ੴऀ-ःअ-ॣ]/,pa:/[ऀ-ःअ-ॣ]/,hi:/[ਁ-ੴ]/}[lang],l.id);
};
for(const d of ['authored','formulae'])for(const f of fs.readdirSync(dir+d).filter(f=>f.endsWith('.json')).sort()){
  const file=d+'/'+f,source=read(file),hash=digest(source);
  const reviewed=approvals[file]?.digest===hash&&!!approvals[file]?.reviewer;
  if(!reviewed)pending.push({file,hash});
  const ids=[];
  for(const [key,values] of Object.entries(source)){
    const mapped=d==='authored'?[byId.get(key)]:byText.get(key);
    assert.ok(mapped?.[0],file+' unknown '+key);
    for(const l of mapped){
      ids.push(l.id);
      for(const lang of langs){
        const pair=values[lang];
        assert.ok(Array.isArray(pair)&&pair.length===2,file+' '+key+' '+lang);
        for(const v of pair)if(v!==null)valid(v,lang,l);
        if(!reviewed)continue;
        const dst=published[l.id]??={};
        const t=l.translations?.[lang]?null:pair[0],m=l.meanings?.[lang]?null:pair[1];
        if(!t&&!m)continue;
        if(dst[lang]&&d==='formulae')continue; // an occurrence-specific reading has precedence
        assert.ok(!dst[lang],l.id+' duplicate '+lang);
        const prose=m??l.meanings?.[lang]?.text;
        if(t&&prose)assert.notEqual(t.replace(/[\s\p{P}\p{S}]/gu,''),prose.replace(/[\s\p{P}\p{S}]/gu,''),l.id+' duplicate prose '+lang);
        dst[lang]=[t,m];
        (sources[l.id]??={})[lang]=file;
      }
    }
  }
  editions[file]={hash,reviewed,occurrences:ids.length,witness:digest(ids.map(id=>[id,byId.get(id).original]))};
}
const totals=[0,0,0,0,0,0],newLayers=totals.slice(),scripts=[0,0,0],issues={};
const flag=(k,l)=>(issues[k]??=[]).push(l.id);
const queue=[];
for(const {id,rows} of units){
  const counts=[0,0,0,0,0,0],out=[];
  for(const l of rows){
    [l.original,l.roman,l.devanagari].forEach((v,i)=>{if(v?.trim())scripts[i]++;else flag('missingScript',l)});
    if(/[ਁ-ੴअ-ॿ�]/.test(l.roman)||/[ਁ-ੴ�]/.test(l.devanagari))flag('leak',l);
    if(/([ािीुूेैोौंँ])\1/.test(l.devanagari))flag('doubleSign',l);
    const digits=s=>s.normalize('NFKC').replace(/[੦-੯]/g,c=>String(c.charCodeAt(0)-0xa66)).replace(/[०-९]/g,c=>String(c.charCodeAt(0)-0x966)).replace(/\D/g,'');
    if([l.devanagari,l.id==='jp.004'?require('../mobile/layers.ts').resolveLayers(l,{roman:true,size:18})[0].text:l.roman].some(a=>digits(a)!==digits(l.original)))flag('number',l);
    const entry=[];
    for(const [i,lang] of langs.entries()){
      const pair=published[l.id]?.[lang];
      if(pair){
        const k=lang+'-'+angStart(l.ang);
        (packs[k]??={})[l.id]=pair;
      }
      const values=[l.translations?.[lang]?.text??pair?.[0],l.meanings?.[lang]?.text??pair?.[1]];
      for(const [n,v] of values.entries())if(v?.trim()){
        const pos=i*2+n;
        totals[pos]++;counts[pos]++;if(pair?.[n])newLayers[pos]++;
        if(v===l.original||!{en:/[A-Za-z]/,pa:/[ਁ-ੴ]/,hi:/[ऀ-ॿ]/}[lang].test(v))flag(lang+'-review',l);
      }
      entry.push(...values);
    }
    out.push(entry);
  }
  const first=rows[0],last=rows.at(-1);
  queue.push({id,first:first.id,last:last.id,angs:[first.ang,last.ang],n:rows.length,input:digest(rows.map(l=>[l.id,l.original,l.author,l.groupId,l.roman,l.devanagari])),counts,output:digest(out),status:counts.every(x=>x===rows.length)?'check-context':'author'});
}
const generated=['// Generated by scripts/study.cjs. Language / pinned 12-Ang block.','export const blocks:Record<string,()=>Record<string,(string|null)[]>>={'];
const packHashes={};
for(const [key,pack] of Object.entries(packs)){
  write('packs/'+key+'.json',pack);
  packHashes[key]=digest(pack);
  generated.push("  '"+key+"':()=>require('./packs/"+key+".json'),");
}
write('blocks.ts',generated.concat('};').join('\n'));
write('queue.jsonl',queue.map(u=>JSON.stringify(u)).join('\n'));
write('script-review.json',issues);
const next=queue.find(u=>u.status==='author');
const summary={schema:1,manifest:sha(manifest),occurrences:lines.length,orderedIds:sha(lines.map(l=>l.id).join('\n')),batches:queue.length,
  fields:['enTranslation','enMeaning','hiTranslation','hiMeaning','paTranslation','paMeaning'],totals,newLayers,
  gaps:totals.map(n=>lines.length-n),scripts,scriptAlerts:Object.fromEntries(Object.entries(issues).map(([k,v])=>[k,v.length])),
  remaining:queue.filter(u=>u.status==='author').length,next:next?.id,editions,pending,packHashes};
write('coverage.json',JSON.stringify(summary,null,2));
if(context>0||process.argv.includes('--next')){
  const id=context>0?process.argv[context+1]:next?.id;
  const item=units.find(u=>u.id===id||u.rows.some(l=>l.id===id));
  assert.ok(item,'Supply source group ID or occurrence');
  console.log(JSON.stringify(item.rows.map(l=>({id:l.id,ang:l.ang,author:l.author,text:l.original,notes:l.meanings,working:published[l.id]})),null,2));
}else console.log({...summary,editions:Object.keys(editions).length,packHashes:Object.keys(packHashes).length});
