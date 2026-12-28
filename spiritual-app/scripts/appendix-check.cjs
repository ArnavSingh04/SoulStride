'use strict';
// Node port of the owner brief's appendix check (originally Python), run on a
// build directory, a hosted download with the same layout, or in memory.
//   node scripts/appendix-check.cjs                      2.9.0 baseline in dist
//   node scripts/appendix-check.cjs --dist dist/next [--release]
// baseline() keeps the original assertions for the published 2.9.0 edition
// unchanged. successor() holds the Ang 100 edition's own expectations: an
// append-only inventory that is a prefix of the canonical order, and in
// release mode exactly orders 1–4,040, no deferred lesson and a shippable
// decision for every occurrence of every review unit.
const fs=require('node:fs');
const {join}=require('node:path');
const {createHash}=require('node:crypto');
const {isDeepStrictEqual:equal}=require('node:util');
const {loadEdition}=require('./review-choices-v2.cjs');
const app=join(__dirname,'..');
const sha=b=>createHash('sha256').update(b).digest('hex');
const readJSON=p=>JSON.parse(fs.readFileSync(join(app,p),'utf8'));
function check(ok,why){if(!ok)throw Error('Appendix check: '+why)}

let reader;
function readerRows(){
  if(reader)return reader;
  const rows=[];
  for(const f of fs.readdirSync(join(app,'sources/data')).filter(f=>/^ang-\d+\.json$/.test(f)))
    for(const page of Object.values(readJSON('sources/data/'+f)))
      rows.push(...page.split('\n').filter(l=>l.trim()).map(l=>l.split('\t')));
  rows.sort((a,b)=>Number(a[5])-Number(b[5]));
  const ids=rows.map(r=>r[0]);
  check(new Set(ids).size===rows.length&&rows.length===60555,'60,555 unique occurrences');
  check(rows.every((r,i)=>Number(r[5])===i+1),'orders 1–60,555');
  const angs=new Set(rows.map(r=>Number(r[6])));
  check(angs.size===1430&&[...angs].every(a=>a>=1&&a<=1430),'Angs 1–1,430');
  check(rows.filter(r=>Number(r[6])<=100).length===4031,'4,031 occurrences through Ang 100');
  return reader={rows,ids};
}
function load(root='dist',read=p=>fs.readFileSync(join(root,p))){
  const manifestBytes=read('v2/manifest.json'),packBytes=read('course-v2.json');
  return {manifestBytes,packBytes,manifest:JSON.parse(manifestBytes),pack:JSON.parse(packBytes),
    object:d=>read('v2/objects/'+d+'.json'),root,read};
}
function objects(data){
  for(const desc of Object.values(data.manifest.chunks)){
    const bytes=data.object(desc.sha256);
    check(bytes.length===desc.bytes&&sha(bytes)===desc.sha256,'object '+desc.sha256);
  }
}
function mapGroups(ids,seen){
  const groups=readJSON('sources/course-map/map.json').rows;
  let cursor=385;
  for(const g of groups){
    const [a,b]=g.order;
    check(a===cursor+1&&ids[a-1]===g.first&&ids[b-1]===g.last,'map row '+g.id);
    cursor=b;
  }
  const remaining=groups.filter(g=>g.order[0]>seen.length);
  check(cursor===4040&&groups.at(-1).id==='group.8Q6','map ends at group.8Q6');
  check(ids[cursor-1]==='sg.101.HQW4'&&ids[cursor]==='sg.101.V15C','closing occurrence');
  return {groups,remaining,cursor};
}
function grid(o){
  check(o.variants.length===12,'12 variants '+o.id);
  for(const lang of ['en','hi','pa']){
    const variants=o.variants.filter(v=>v.locale===lang);
    check(equal(new Set(variants.map(v=>v.stage)),new Set(['child','teen','young','adult'])),'stages '+o.id+' '+lang);
  }
}
function common(data,ids){
  const {manifest,pack}=data;
  const stories=pack.objectives,inventory=pack.teaching.inventory;
  const seen=inventory.flatMap(r=>r.lineIds);
  check(equal(stories.map(o=>o.id),manifest.catalog.map(e=>e.id)),'catalog order');
  check(new Set(stories.map(o=>o.id)).size===stories.length,'unique lessons');
  check(equal(stories.flatMap(o=>o.focus.origins).sort(),inventory.map(r=>r.id).sort()),'each identity owned once');
  check(equal(new Set(stories.flatMap(o=>o.focus.context)),new Set(seen)),'every inventory occurrence opens in a lesson');
  check(equal(seen,ids.slice(0,seen.length)),'inventory is a prefix of the canonical order');
  return {stories,inventory,seen};
}

// The brief's assertions for the published 2.9.0 edition, unchanged, except
// that the ledger's record of 2.9.0 is now one of several published editions.
function baseline(data){
  const book=readJSON('curriculum/ledger.json').courseTeaching.published.find(x=>x.version==='2.9.0');
  check(sha(data.manifestBytes)===book.sha256,'2.9.0 manifest digest');
  check(sha(data.packBytes)===book.reviewDigest,'2.9.0 review digest');
  check(data.manifest.version===data.pack.version&&data.pack.version===book.version&&book.version==='2.9.0','version 2.9.0');
  objects(data);
  const {rows,ids}=readerRows();
  const {stories,inventory,seen}=common(data,ids);
  check(equal(seen,ids.slice(0,2035))&&seen.at(-1)==='sg.50.TTRY','2,035 mapped occurrences');
  check(stories.length===166&&inventory.length===185,'166 lessons, 185 identities');
  check(rows.slice(0,2035).filter(r=>Number(r[6])===50).length===19,'19 of Ang 50');
  check(rows.filter(r=>Number(r[6])===50).length===40,'40 on Ang 50');
  const {remaining,cursor}=mapGroups(ids,seen);
  check(remaining.length===146&&remaining[0].id==='group.0T7','146 groups from group.0T7');
  check(ids[seen.length]===remaining[0].first&&remaining[0].first==='sg.50.KKS0','resume at sg.50.KKS0');
  const deferred=stories.filter(o=>o.focus.archived);
  check(deferred.length===108,'108 deferred');
  for(const o of stories){
    grid(o);
    if(!o.focus.archived)continue;
    for(const lang of ['en','hi','pa']){
      const variants=o.variants.filter(v=>v.locale===lang);
      const shared=variants[0].exercises.filter(q=>variants.slice(1).every(v=>v.exercises.some(x=>equal(x,q))));
      check(variants.every(v=>v.exercises.length===4)&&shared.length===3,'archived exercises '+o.id);
      check(variants.every(v=>equal(v.recall,variants[0].recall)),'archived recall '+o.id);
    }
  }
  return {lessons:stories.length,mapped:seen.length,additional:cursor-seen.length,groups:remaining.length};
}

// Successor expectations. Staged: a valid prefix with named remainders.
// Release: the whole Ang 100 scope with shippable decisions.
const rank=v=>v.split('.').reduce((n,p)=>n*100000+Number(p),0);
// Published interim editions after 2.9.0, as stored byte for byte.
function storedEditions(){
  const published=readJSON('curriculum/ledger.json').courseTeaching.published,dir=join(app,'curriculum/editions');
  return (fs.existsSync(dir)?fs.readdirSync(dir).filter(v=>/^\d+\.\d+\.\d+$/.test(v)):[]).map(version=>{
    const bytes=fs.readFileSync(join(dir,version,'manifest.json'));
    check(sha(bytes)===published.find(p=>p.version===version)?.sha256,'stored '+version+' is the published edition');
    return {version,manifest:JSON.parse(bytes)};
  }).sort((a,b)=>rank(a.version)-rank(b.version));
}
function successor(data,{release=false,maps=decisionMaps(),distribution=true,editions=storedEditions()}={}){
  const {manifest,pack}=data;
  const book=readJSON('curriculum/ledger.json').courseTeaching;
  const versions=book.published.map(x=>x.version),newest=versions.reduce((a,b)=>rank(a)>rank(b)?a:b);
  const locked=book.published.find(x=>x.version===manifest.version);
  check(manifest.version===pack.version&&manifest.previous===pack.previous&&versions.includes(pack.previous)&&
    rank(pack.previous)>=rank('2.9.0')&&rank(pack.version)>rank(pack.previous),'successor of a published edition');
  if(!locked)check(pack.previous===newest,'follows the newest published edition '+newest);
  if(locked)check(sha(data.manifestBytes)===locked.sha256&&sha(data.packBytes)===locked.reviewDigest,'published digests');
  if(distribution){
    objects(data);
    if(data.read)loadEdition(data.root,data.read);
  }
  const {ids}=readerRows();
  const {stories,inventory,seen}=common(data,ids);
  const archive=JSON.parse(data.read?data.read('archive-2.7.json'):fs.readFileSync(join(data.root,'archive-2.7.json')));
  check(equal(inventory.slice(0,185).map(r=>r.id),archive.objectives.map(o=>o.id)),'2.7.0 identities first');
  check(equal(seen.slice(0,2035),ids.slice(0,2035)),'2.9.0 occurrences first');
  // Every earlier published edition a phone can hold: same inventory prefix,
  // every identity and destination, every authored story's first excerpt.
  const chained=editions.filter(e=>rank(e.version)<rank(manifest.version));
  for(const e of chained){
    const rows=e.manifest.teaching.inventory;
    check(equal(inventory.slice(0,rows.length),rows),e.version+' inventory kept');
    for(const old of e.manifest.catalog){
      const peer=manifest.catalog.find(x=>x.id===old.id)??manifest.catalog.find(x=>x.focus.origins.includes(old.id));
      check(peer,e.version+' '+old.id+' keeps a destination');
      if(!old.focus.archived)check(!peer.focus.archived&&equal(peer.focus.spans[0],old.focus.spans[0]),e.version+' '+old.id+' keeps its first excerpt');
    }
  }
  const {groups,remaining}=mapGroups(ids,seen);
  for(const g of groups.filter(g=>g.order[1]<=seen.length)){
    const rows=inventory.filter(r=>r.passageId===g.id).flatMap(r=>r.lineIds);
    if(g.order[0]>2035)check(equal(rows,ids.slice(g.order[0]-1,g.order[1])),'whole group '+g.id);
  }
  const deferred=stories.filter(o=>o.focus.archived);
  for(const o of stories)grid(o);
  const plan=readJSON('curriculum/ang100/plan.json');
  const shipped=plan.units.filter(u=>u.order[1]<=seen.length&&
    (u.kind==='new'||u.prior.every(k=>stories.some(o=>!o.focus.archived&&o.focus.origins.includes(k)))));
  const byId=new Map(stories.map(o=>[o.id,o]));
  const undecided=[];
  for(const u of shipped){
    const d=maps.get(u.group),lines=ids.slice(u.order[0]-1,u.order[1]);
    if(!d){undecided.push(u.group+' no map');continue}
    let i=0;
    for(const r of d.lines){
      const end=lines.indexOf(r.to,i),o=byId.get(r.lesson);
      if(lines[i]!==r.from||end<0){undecided.push(u.group+' order at '+r.from);break}
      if(!o||o.focus.archived||lines.slice(i,end+1).some(k=>!o.focus.context.includes(k)))
        undecided.push(u.group+' '+r.from+'–'+r.to+' has no shipped lesson '+r.lesson);
      i=end+1;
    }
    if(i!==lines.length)undecided.push(u.group+' stops before '+lines[i]);
  }
  if(release){
    check(seen.length===4040&&seen.at(-1)==='sg.101.HQW4'&&ids[4040]==='sg.101.V15C','orders 1–4,040');
    check(!remaining.length&&!deferred.length&&inventory.length===331,'no remaining group or deferred lesson');
    check(shipped.length===237&&!undecided.length,'shippable decisions: '+undecided.slice(0,6).join('; '));
  }
  return {version:manifest.version,previous:manifest.previous,chain:chained.map(e=>e.version),
    lessons:stories.length,inventory:inventory.length,mapped:seen.length,
    last:seen.at(-1),next:ids[seen.length],remainingGroups:remaining.length,deferred:deferred.length,
    decidedUnits:shipped.length-new Set(undecided.map(x=>x.split(' ')[0])).size,undecided:undecided.length,release};
}
function decisionMaps(dir=join(app,'curriculum/ang100/units')){
  const maps=new Map();
  if(fs.existsSync(dir))for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json'))){
    const d=JSON.parse(fs.readFileSync(join(dir,f),'utf8'));
    maps.set(d.group,d);
  }
  return maps;
}
module.exports={baseline,successor,load,readerRows,decisionMaps,storedEditions};
if(require.main===module){
  const args=process.argv;
  const root=args.includes('--dist')?args[args.indexOf('--dist')+1]:'dist';
  const data=load(root);
  if(data.manifest.version==='2.9.0'){
    const r=baseline(data);
    console.log(r.lessons,'lessons,',r.mapped,'mapped occurrences,',r.additional,'additional through the closing shabad,',
      r.groups,'groups to review');
  }else console.log(successor(data,{release:args.includes('--release')}));
}
