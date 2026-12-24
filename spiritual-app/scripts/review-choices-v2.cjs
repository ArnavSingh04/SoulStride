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

// root is a build directory: dist (2.9.0) or dist/next (the Ang 100 successor).
// read can serve the same layout from memory or from a hosted download.
function loadEdition(root='dist',read=path=>fs.readFileSync(join(root,path))){
  const raw=read('v2/manifest.json');
  const projection=read('course-v2.json');
  const manifest=JSON.parse(raw),pack=JSON.parse(projection);
  const digest=sha(raw),reviewDigest=sha(projection);
  if(manifest.schema!==2||pack.schema!==2||manifest.version!==pack.version||manifest.previous!==pack.previous||
      manifest.catalog.length!==pack.objectives.length||!pack.objectives.length)throw Error('Review and distribution versions differ');
  const needed=new Map(),ids=new Set();
  for(const [i,o] of pack.objectives.entries()){
    const entry=manifest.catalog[i];
    if(ids.has(o.id)||o.prerequisites.some(id=>!ids.has(id)))throw Error('Invalid progression '+o.id);
    ids.add(o.id);
    for(const key of ['id','lineIds','passageId','prerequisites','author','ang','order','focus']){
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
    const bytes=read('v2/objects/'+meta.sha256+'.json');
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
  if(!isDeepStrictEqual(manifest.teaching,pack.teaching))throw Error('Distribution inventory differs');
  const inventory=manifest.teaching?.inventory??manifest.catalog;
  const canonical=new Map(),lineIds=inventory.flatMap(r=>r.lineIds);
  let ordinal=1;
  for(let page=1;page<=1430;page++){
    const text=pages.get(page);
    if(!text)throw Error('Missing Ang '+page);
    for(const line of text.split('\n')){
      const fields=line.split('\t'),id=fields[0];
      if(ordinal<=lineIds.length&&lineIds[ordinal-1]!==id)throw Error('Displaced inventory at '+id);
      if(canonical.has(id)||Number(fields[5])!==ordinal++||!fields[8])throw Error('Noncontiguous reader '+id);
      canonical.set(id,{page,original:fields[8]});
    }
  }
  if(ordinal!==60556||lineIds.length>=ordinal)throw Error('Incomplete source');
  const source=new Set(lineIds);
  for(const o of pack.objectives){
    const rows=o.lineIds.map(id=>{
      if(!source.has(id)||!canonical.has(id))throw Error('Absent line '+id);
      return canonical.get(id).original;
    });
    if(rows.join('\n')!==o.quote||canonical.get(o.lineIds[0]).page!==o.ang)throw Error('Changed quotation or anchor '+o.id);
  }
  if(manifest.teaching){
    const archive=read('archive-2.7.json');
    if(sha(archive)!=='fa13f7ef6281f8a565a0516c20ccebde75729d45234924a10396a769c397edd4')throw Error('Unverified 2.7.0 archive');
    const prior=JSON.parse(archive).objectives;
    const identity=prior.map(({id,passageId,author,ang,lineIds})=>({id,passageId,author,ang,lineIds}));
    if(!isDeepStrictEqual(identity,inventory.slice(0,prior.length)))throw Error('Archive inventory changed');
    const retired=new Set(inventory.map(o=>o.id));
    for(const o of pack.objectives){
      for(const id of o.focus.origins)if(!retired.delete(id))throw Error('Identity claimed twice '+id);
      if(o.focus.archived&&!isDeepStrictEqual(o.variants,prior.find(r=>r.id===o.id)?.variants))throw Error('Mislabelled archive '+o.id);
      if(!o.focus.context.every(k=>source.has(k))||!isDeepStrictEqual(o.lineIds,o.focus.spans.flat()))
        throw Error('Missing or foreign source '+o.id);
    }
    if(retired.size)throw Error('Unmapped progress');
    const seed=JSON.parse(read('v2/seed.json'));
    if(seed.digest!==digest||!isDeepStrictEqual(seed.manifest,manifest))throw Error('Different device manifest');
    for(let page=1;page<=13;page++)if(seed.pages[page]!==pages.get(page))throw Error('Changed local Ang');
    const first=['japji.28','japji.mool','japji.time','japji.1.walk','japji.2','japji.3.voices'];
    if(Object.keys(seed.first).length!==first.length)throw Error('Wrong offline opening');
    for(const id of first){
      if(!seed.first[id]||!isDeepStrictEqual(seed.first[id],pack.objectives.find(o=>o.id===id)?.variants))
        throw Error('Changed offline story '+id);
    }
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
// node scripts/review-choices-v2.cjs [--dist dist/next]
const dist=(args=process.argv)=>args.includes('--dist')?args[args.indexOf('--dist')+1]:'dist';
module.exports={loadEdition,measure,inspect,stats,report,dist};
if(require.main===module){
  const root=dist();
  const data=loadEdition(root);
  const book=JSON.parse(fs.readFileSync('curriculum/ledger.json'));
  const locked=(data.manifest.teaching?book.courseTeaching:book.courseV2)?.published?.find(entry=>entry.version===data.pack.version);
  if(locked&&(locked.sha256!==data.digest||locked.reviewDigest!==data.reviewDigest))throw Error('Published edition changed');
  const audit=report(data);
  fs.writeFileSync(join(root,'choice-review-v2.json'),JSON.stringify(audit,null,2)+'\n');
  console.log({version:audit.version,digest:audit.digest,all:audit.slices['all/any/any'],
    application:audit.slices['all/any/application'],near:audit.near.length,investigate:audit.investigate.length});
}
