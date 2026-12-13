// Measure the exact language-specific strings in the content-addressed blocks.
// The full review projection must match what the device can receive, including
// every alternative, stable key and rationale. Never analyse unselected cues.
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const {isDeepStrictEqual}=require('node:util');
const {join}=require('node:path');
const sha=data=>createHash('sha256').update(data).digest('hex');
const profiles=['en','hi','pa'].flatMap(language=>['child','teen','young','adult'].map(stage=>language+'.'+stage));
const compare=s=>s.normalize('NFC').toLowerCase().replace(/[\p{P}\p{Z}\p{Cf}\s]+/gu,' ').trim();

function loadEdition(root='dist'){
  const raw=fs.readFileSync(join(root,'v2','manifest.json'));
  const projection=fs.readFileSync(join(root,'course-v2.json'));
  const manifest=JSON.parse(raw),pack=JSON.parse(projection);
  const digest=sha(raw),reviewDigest=sha(projection);
  if(manifest.schema!==2||pack.schema!==2||manifest.version!==pack.version||manifest.previous!==pack.previous||
      manifest.catalog.length!==pack.objectives.length||!pack.objectives.length)throw Error('Review and distribution versions differ');
  const needed=new Map(),ids=new Set();
  for(const [i,o] of pack.objectives.entries()){
    const entry=manifest.catalog[i];
    if(ids.has(o.id)||o.prerequisites.some(id=>!ids.has(id)))throw Error('Invalid progression '+o.id);
    ids.add(o.id);
    for(const key of ['id','lineIds','passageId','prerequisites','author','ang','order']){
      if(!isDeepStrictEqual(o[key],entry[key]))throw Error('Catalog drift '+o.id+' '+key);
    }
    const views=new Set(profiles);
    for(const variant of o.variants){
      const view=variant.locale+'.'+variant.stage;
      if(!views.delete(view)||entry.titles[view]!==variant.title)throw Error('Duplicate or changed profile '+o.id+' '+view);
      const key='lesson.'+entry.batch+'.'+view;
      if(!needed.has(key))needed.set(key,[]);
      needed.get(key).push({id:o.id,variant});
    }
    if(views.size)throw Error('Missing profile '+o.id);
  }
  const pages=new Map();
  for(const [key,meta] of Object.entries(manifest.chunks)){
    if(!/^[0-9a-f]{64}$/.test(meta.sha256))throw Error('Invalid digest for '+key);
    const bytes=fs.readFileSync(join(root,'v2','objects',meta.sha256+'.json'));
    if(bytes.length!==meta.bytes||sha(bytes)!==meta.sha256)throw Error('Block mismatch '+key);
    const block=JSON.parse(bytes);
    if(block.key!==key||block.schema!==2)throw Error('Block identity mismatch '+key);
    if(/^ang\.\d+$/.test(key)){
      for(const [page,data] of Object.entries(block.pages)){
        if(pages.has(Number(page)))throw Error('Duplicate Ang '+page);
        pages.set(Number(page),data);
      }
      continue;
    }
    if(!needed.has(key)||!isDeepStrictEqual(needed.get(key),block.lessons))throw Error('Variant drift '+key);
    needed.delete(key);
  }
  if(needed.size||pages.size!==1430)throw Error('Distribution gap');
  let ordinal=1;
  for(const o of pack.objectives){
    const rows=o.lineIds.map(id=>{
      const page=id.startsWith('jp.')?o.ang:Number(id.split('.')[1]);
      const row=pages.get(page)?.split('\n').find(s=>s.startsWith(id+'\t'))||
        (id.startsWith('jp.')?pages.get(page+1)?.split('\n').find(s=>s.startsWith(id+'\t')):null);
      if(!row)throw Error('Absent line '+id);
      const fields=row.split('\t');
      if(Number(fields[5])!==ordinal++)throw Error('Noncontiguous course '+id);
      return fields[8];
    });
    if(rows.join('\n')!==o.quote)throw Error('Changed quotation '+o.id);
  }
  return {pack,manifest,digest,reviewDigest};
}

// Ties receive their expected value under random choice between the tied
// options. A separate count retains the older unique-longest diagnostic.
function measure(options,key,size){
  const values=options.map(o=>size(o.text));
  const at=n=>values[key]===n?1/values.filter(x=>x===n).length:0;
  return {longest:at(Math.max(...values)),shortest:at(Math.min(...values)),lengths:values};
}
const chars=s=>[...s].length;
const words=s=>s.trim().split(/\s+/u).length;
function tokens(s){return new Set(compare(s).split(' '));}
function overlap(a,b){
  if(!a.size||!b.size)return 0;
  let common=0;
  for(const k of a)if(b.has(k))common++;
  return 2*common/(a.size+b.size);
}
function inspect(pack){
  const rows=[],near=[],asked=new Map();
  for(const o of pack.objectives)for(const v of o.variants){
    const view=v.locale+'.'+v.stage;
    if(v.locale!=='pa'&&/[\u0a00-\u0a7f]/u.test(JSON.stringify(v)))throw Error('Hidden-script leak '+o.id+' '+view);
    if(!asked.has(view))asked.set(view,[]);
    const other=asked.get(view);
    for(const q of [...v.exercises,v.recall]){
      const ref=o.id+'/'+view+'/'+q.id;
      const positions=q.options.flatMap((x,i)=>x.id===q.correctId?[i]:[]);
      const count=q.options.length;
      if(count<2||positions.length!==1||new Set(q.options.map(x=>x.id)).size!==count)throw Error('Invalid key '+ref);
      if(q.options.some(x=>!compare(x.text)||!compare(x.feedback)))throw Error('Empty option '+ref);
      const alternatives=q.options.map(x=>compare(x.text));
      if(new Set(alternatives).size!==count)throw Error('Equivalent rendered options '+ref);
      for(let i=0;i<count;i++)for(let j=0;j<i;j++){
        const score=overlap(tokens(alternatives[i]),tokens(alternatives[j]));
        if(score>=0.8)near.push({ref,kind:'choices',pair:[j,i],score});
      }
      const question=tokens(q.prompt);
      for(const prior of other){
        const score=overlap(question,prior.question);
        if(score>=0.85)near.push({ref,kind:'prompts',other:prior.ref,score});
      }
      other.push({question,ref});
      const pos=positions[0];
      rows.push({ref,objective:o.id,locale:v.locale,stage:v.stage,kind:q.kind,count,position:pos+1,
        chars:measure(q.options,pos,chars),words:measure(q.options,pos,words)});
    }
  }
  return {rows,near};
}
function stats(rows){
  const pct=fn=>Math.round(rows.reduce((n,r)=>n+fn(r),0)*10000/rows.length)/100;
  const chance=pct(r=>1/r.count),positions={};
  for(const r of rows)positions[r.position]=(positions[r.position]??0)+1;
  const cue=(key)=>({longest:pct(r=>r[key].longest),shortest:pct(r=>r[key].shortest),
    uniqueLongest:rows.filter(r=>r[key].longest===1).length});
  return {questions:rows.length,chance,positions,chars:cue('chars'),words:cue('words')};
}
function report(data){
  const {pack,digest,reviewDigest}=data;
  const {rows,near}=inspect(pack);
  const groups=new Map();
  for(const r of rows){
    for(const view of ['all',r.locale,r.stage,r.locale+'.'+r.stage])
      for(const count of ['any',String(r.count)])for(const kind of ['any',r.kind]){
        const key=[view,count,kind].join('/');
        if(!groups.has(key))groups.set(key,[]);
        groups.get(key).push(r);
      }
  }
  const slices=Object.fromEntries([...groups].map(([key,group])=>[key,stats(group)]));
  const investigate=Object.entries(slices).filter(([,s])=>s.questions>=60&&
    Math.max(s.chars.longest,s.words.longest,s.chars.shortest,s.words.shortest)>s.chance+10).map(([key])=>key);
  return {version:pack.version,digest,reviewDigest,slices,investigate,near,rows};
}
module.exports={loadEdition,measure,inspect,stats,report};
if(require.main===module){
  const data=loadEdition();
  const book=JSON.parse(fs.readFileSync('curriculum/ledger.json'));
  const locked=book.courseV2?.published?.find(entry=>entry.version===data.pack.version);
  if(locked&&(locked.sha256!==data.digest||locked.reviewDigest!==data.reviewDigest))throw Error('Published edition changed');
  const audit=report(data);
  fs.writeFileSync('dist/choice-review-v2.json',JSON.stringify(audit,null,2)+'\n');
  console.log({version:audit.version,digest:audit.digest,all:audit.slices['all/any/any'],
    application:audit.slices['all/any/application'],near:audit.near.length,investigate:audit.investigate.length});
}
