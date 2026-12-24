// Builds the review-unit plan for the Ang 100 edition from the pinned course
// map, the reader projection and the 2.9.0 archive inventory. It writes no
// teaching content. Run after `npm run pack:build`.
//   node scripts/ang100-plan.cjs [--write]
const {readFileSync,writeFileSync,readdirSync}=require('node:fs');
const {join}=require('node:path');
const root=join(__dirname,'..');
const read=p=>JSON.parse(readFileSync(join(root,p),'utf8'));
const map=read('sources/course-map/map.json');
const pack=read('dist/course-v2.json');
const writers={NANK:'Guru Nanak Dev Ji',ANGD:'Guru Angad Ji',AMAR:'Guru Amardas Ji',RAMD:'Guru Ramdas Ji',
  ARJN:'Guru Arjan Ji',KABR:'Bhagat Kabir Ji',TRLC:'Bhagat Trilochan Ji',BENI:'Bhagat Bēṇi Ji',RVDS:'Bhagat Ravidas Ji'};
const lines=new Map();
for(const f of readdirSync(join(root,'sources/data')).filter(f=>/^ang-\d+\.json$/.test(f)))
  for(const page of Object.values(read('sources/data/'+f)))
    for(const row of page.split('\n').filter(s=>s.trim())){
      const c=row.split('\t');
      lines.set(c[0],{id:c[0],group:c[2],section:c[3],writer:c[4],order:+c[5],ang:+c[6],text:c[8],roman:c[9]});
    }
const byOrder=[...lines.values()].sort((a,b)=>a.order-b.order);
const owner=new Map(pack.teaching.inventory.flatMap(r=>r.lineIds.map(k=>[k,r.id])));
const contexts=map.context;
const linked=id=>contexts.filter(c=>{
  const a=map.rows.findIndex(r=>r.id===c.first),b=map.rows.findIndex(r=>r.id===c.last),i=map.rows.findIndex(r=>r.id===id);
  return i>=a&&i<=b;
}).map(c=>c.kind+':'+c.first+'..'+c.last);
const units=map.rows.filter(r=>r.section[0]==='Y3BC'||r.section[0]==='2QFW').map(r=>{
  const ids=byOrder.slice(r.order[0]-1,r.order[1]).map(l=>l.id);
  if(ids[0]!==r.first||ids.at(-1)!==r.last)throw Error('Map drift '+r.id);
  const runs=[];
  for(const k of ids){
    const w=lines.get(k).writer,last=runs.at(-1);
    if(last&&last.writer===w)last.ids.push(k);else runs.push({writer:w,author:writers[w]??w,ids:[k]});
  }
  const prior=[...new Set(ids.map(k=>owner.get(k)).filter(Boolean))];
  const code=r.id.slice('group.'.length);
  const strand=r.section[0]==='2QFW'?'maajh':'siree';
  return {group:r.id,code,strand,section:r.section[0]==='2QFW'?'Raag Maajh':'Siree Raag',
    first:r.first,last:r.last,ang:r.ang,order:r.order,count:r.count,author:r.author[0],
    writers:runs.map(x=>({author:x.author,from:x.ids[0],to:x.ids.at(-1),count:x.ids.length})),
    rahau:r.rahau??[],numbered:r.numbered??[],headings:r.headings??[],reviewSplit:!!r.reviewSplit,
    context:linked(r.id),kind:prior.length?'rewrite':'new',prior,
    // The first lesson for a new group continues the stable source identity.
    primary:prior.length?prior[0]:strand+'.'+code};
});
const totals={units:units.length,rewrite:units.filter(u=>u.kind==='rewrite').length,
  new:units.filter(u=>u.kind==='new').length,occurrences:units.reduce((n,u)=>n+u.count,0),
  priorObjectives:new Set(units.flatMap(u=>u.prior)).size,
  multiAuthor:units.filter(u=>u.writers.length>1).map(u=>u.group)};
const last=units.at(-1);
if(last.group!=='group.8Q6'||last.last!=='sg.101.HQW4'||last.order[1]!==4040)throw Error('Unexpected closing unit');
const plan={schema:1,through:{group:last.group,last:last.last,order:last.order[1],next:byOrder[last.order[1]].id},totals,units};
if(process.argv.includes('--write'))writeFileSync(join(root,'curriculum/ang100/plan.json'),JSON.stringify(plan,null,1)+'\n');
console.log(JSON.stringify(totals));
