import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join,relative,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {shuffled} from '../mobile/model';
import type {Variant,Exercise} from '../shared/v1';
import type {CourseManifest,Entry} from '../shared/v2';

// Editorial release proof: a self-contained local HTML page (no network)
// comparing the published 2.9.0 edition with the Ang 100 successor, built
// only from each edition's shipped projection: the hash-checked manifest,
// lesson blocks and Ang blocks. Build-only; never imported by the app.
//   npm run pack:build:next && npm run course:coverage && npm run course:proof
//   [-- --old dist --new dist/next --coverage dist/ang100/coverage.json --out dist/ang100/proof.html]
// eslint-disable-next-line @typescript-eslint/no-require-imports
const {loadEdition,inspect}=require('./review-choices-v2.cjs') as {
  loadEdition:(root:string)=>{manifest:CourseManifest;digest:string;reviewDigest:string;pack:{objectives:unknown[]}};
  inspect:(pack:unknown)=>{rows:unknown[];near:{ref:string;kind:string;pair?:number[];other?:string;score:number}[]}};
const args=process.argv.slice(2);
const opt=(name:string,fallback:string)=>args.includes(name)?args[args.indexOf(name)+1]:fallback;
const oldRoot=opt('--old','dist'),newRoot=opt('--new','dist/next');
const coveragePath=opt('--coverage','dist/ang100/coverage.json'),out=opt('--out','dist/ang100/proof.html');
const sha=(b:string|Buffer)=>createHash('sha256').update(b).digest('hex');
const views=['en','hi','pa'].flatMap(l=>['child','teen','young','adult'].map(s=>l+'.'+s));
const ledger=JSON.parse(readFileSync('curriculum/ledger.json','utf8'));
const published=ledger.courseTeaching.published.find((x:{version:string})=>x.version==='2.9.0');

type Edition={root:string;manifest:CourseManifest;digest:string;variants:Map<string,Record<string,Variant>>;
  blocks:Map<string,Record<string,string>>;pages:Map<number,{sha:string}>};
function edition(root:string):Edition{
  const data=loadEdition(root);
  const read=(d:string)=>JSON.parse(readFileSync(join(root,'v2','objects',d+'.json'),'utf8'));
  const variants=new Map<string,Record<string,Variant>>(),blocks=new Map<string,Record<string,string>>();
  const m=data.manifest;
  for(const e of m.catalog){variants.set(e.id,{});blocks.set(e.id,{})}
  for(const [key,d] of Object.entries(m.chunks)){
    const at=/^lesson\.(\d+)\.(\w+\.\w+)$/.exec(key);
    if(!at)continue;
    for(const l of read(d.sha256).lessons as {id:string;variant:Variant}[]){
      variants.get(l.id)![at[2]]=l.variant;
      blocks.get(l.id)![at[2]]=d.sha256;
    }
  }
  const pages=new Map<number,{sha:string}>();
  for(const [key,d] of Object.entries(m.chunks)){
    const at=/^ang\.(\d+)$/.exec(key);
    if(at)for(let a=Number(at[1]);a<Number(at[1])+12;a++)pages.set(a,{sha:d.sha256});
  }
  return {root,manifest:m,digest:data.digest,variants,blocks,pages};
}
const before=edition(oldRoot),after=edition(newRoot);
if(before.digest!==published?.sha256)throw Error(oldRoot+' is not the published 2.9.0 edition');
const coverage=existsSync(coveragePath)?JSON.parse(readFileSync(coveragePath,'utf8')):undefined;
if(coverage&&coverage.totals.digest!==after.digest)throw Error('Coverage describes another build. Run npm run course:coverage.');
const build=JSON.parse(readFileSync(join(newRoot,'build.json'),'utf8'));

// Source text from the shipped Ang blocks of the successor (identical in both).
const lines=new Map<string,[number,number,string,string]>();
const pageText=(a:number)=>{
  const block=JSON.parse(readFileSync(join(newRoot,'v2','objects',after.pages.get(a)!.sha+'.json'),'utf8'));
  return String(block.pages[a]);
};
const wanted=new Set([...before.manifest.catalog,...after.manifest.catalog].flatMap(e=>e.focus!.context));
for(let a=1;a<=101;a++)for(const row of pageText(a).split('\n')){
  const f=row.split('\t');
  if(wanted.has(f[0]))lines.set(f[0],[a,Number(f[5]),f[8],f[9]]);
}

// Lesson status against 2.9.0, from the projections alone.
const old=new Map(before.manifest.catalog.map(e=>[e.id,e]));
const fresh=new Map(after.manifest.catalog.map(e=>[e.id,e]));
const same=(x:unknown,y:unknown)=>JSON.stringify(x)===JSON.stringify(y);
type Status='retained'|'rewritten'|'added'|'pending';
const status=new Map<string,Status>();
for(const e of after.manifest.catalog){
  const prior=old.get(e.id);
  status.set(e.id,e.focus!.archived?'pending':!prior?'added':
    !prior.focus!.archived&&same(before.variants.get(e.id),after.variants.get(e.id))&&same(prior.focus!.spans,e.focus!.spans)?'retained':'rewritten');
}
const mergedInto=new Map<string,string>();
for(const e of before.manifest.catalog)if(!fresh.has(e.id)){
  const into=after.manifest.catalog.find(x=>x.focus!.origins.includes(e.id));
  if(into)mergedInto.set(e.id,into.id);
}
const pendingNew=(build.gaps as {kind:string;group?:string;id:string}[]).filter(g=>g.kind==='pending-new'&&g.group);
const counts={retained:0,rewritten:0,added:0,pending:0,merged:mergedInto.size,pendingNewGroups:pendingNew.length};
for(const s of status.values())counts[s]++;

// Quality findings on rendered copy, per edition.
const norm=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
const tokens=(s:string)=>new Set(norm(s).split(' ').filter(w=>[...w].length>=4));
const dice=(a:Set<string>,b:Set<string>)=>{let n=0;for(const t of a)if(b.has(t))n++;return a.size+b.size?2*n/(a.size+b.size):0};
const questions=(v:Variant):Exercise[]=>[...v.exercises,v.recall];
type Finding={kind:string;lesson:string;view?:string;question?:string;detail:string;other?:string};
function quality(ed:Edition,name:string){
  const findings:Finding[]=[],per=new Map<string,{questions:number;longest:number;shortest:number;reuse:number;fixed:number;positions:number[]}>();
  const display:Record<number,number[]>={};
  const pack={objectives:[...ed.variants].map(([id,v])=>({id,variants:Object.values(v)}))};
  for(const [id,byView] of ed.variants){
    const m={questions:0,longest:0,shortest:0,reuse:0,fixed:0,positions:[0,0,0,0,0,0,0,0]};
    for(const view of views){
      const v=byView[view];
      if(!v)continue;
      for(const [i,q] of questions(v).entries()){
        m.questions++;
        const len=q.options.map(o=>[...o.text].length),key=len[q.options.findIndex(o=>o.id===q.correctId)];
        if(len.filter(n=>n===Math.max(...len)).length===1&&key===Math.max(...len))m.longest++;
        if(len.filter(n=>n===Math.min(...len)).length===1&&key===Math.min(...len))m.shortest++;
        const n=q.options.length,bins=display[n]??=Array(n).fill(0),seen=new Set<number>();
        for(let r=0;r<24;r++){
          const seed=createHash('sha256').update(id+'/'+view+'/'+q.id+'#'+r).digest().readUInt32LE(0)&0x7fffffff;
          const at=shuffled(q.options,seed+(q===v.recall?0:i+1)*7919).findIndex(o=>o.id===q.correctId);
          bins[at]++;m.positions[at]++;seen.add(at);
        }
        if(seen.size===1){m.fixed++;findings.push({kind:'fixed display position',lesson:id,view,question:q.id,detail:'key at the same place in 24 shuffles'})}
      }
    }
    for(const locale of ['en','hi','pa']){
      const sig=new Map<string,string[]>();
      for(const stage of ['child','teen','young','adult']){
        const v=byView[locale+'.'+stage];
        if(!v)continue;
        for(const q of v.exercises){
          const k=JSON.stringify([norm(q.prompt),q.options.map(o=>norm(o.text)).sort()]);
          sig.set(k,[...sig.get(k)??[],stage]);
        }
      }
      for(const stages of sig.values())if(stages.length>1){
        m.reuse++;
        if(locale==='en')findings.push({kind:'stage reuse',lesson:id,view:'en',detail:'same decision in '+stages.join(', ')});
      }
    }
    if(m.questions>=24&&m.longest/m.questions>0.5)
      findings.push({kind:'key length cue',lesson:id,detail:Math.round(100*m.longest/m.questions)+'% of keys are the unique longest option'});
    per.set(id,m);
  }
  for(const near of inspect(pack).near){
    const [lesson,view,question]=near.ref.split('/');
    findings.push({kind:'near duplicate '+near.kind,lesson,view,question,detail:'overlap '+near.score.toFixed(2),
      other:near.other?.split('/')[0]});
  }
  // Repeated plots: openings of different lessons for the same reader that
  // share most of their distinctive words.
  for(const view of ['en.child','en.teen','en.young','en.adult']){
    const scenes=[...ed.variants].filter(([,v])=>v[view]).map(([id,v])=>({id,t:tokens(v[view].scene)}));
    for(let i=0;i<scenes.length;i++)for(let j=0;j<i;j++){
      const s=dice(scenes[i].t,scenes[j].t);
      if(s>=0.45)findings.push({kind:'repeated plot',lesson:scenes[i].id,view,other:scenes[j].id,detail:'scene overlap '+s.toFixed(2)});
    }
  }
  const order=ed.manifest.catalog.filter(e=>!e.focus!.archived).map(e=>e.id),third=Math.max(1,Math.floor(order.length/3));
  const span=(ids:string[])=>{
    const ms=ids.map(id=>per.get(id)!),q=ms.reduce((n,m)=>n+m.questions,0)||1;
    return {lessons:ids.length,keyLongest:Math.round(1000*ms.reduce((n,m)=>n+m.longest,0)/q)/10,
      keyShortest:Math.round(1000*ms.reduce((n,m)=>n+m.shortest,0)/q)/10,stageReuse:ms.reduce((n,m)=>n+m.reuse,0),
      findings:findings.filter(f=>ids.includes(f.lesson)).length};
  };
  const kinds:Record<string,number>={};
  for(const f of findings)kinds[f.kind]=(kinds[f.kind]??0)+1;
  const kept=Object.keys(kinds).flatMap(k=>findings.filter(f=>f.kind===k).slice(0,400));
  return {name,findings:kept,kinds,per:Object.fromEntries(per),display,
    earlyLate:{early:span(order.slice(0,third)),late:span(order.slice(-third))}};
}
const qualityOld=quality(before,'2.9.0'),qualityNew=quality(after,after.manifest.version);

// Featured lessons from the brief, plus mid-course, Angs 93–94 and the close.
const unitLesson=(group:string)=>after.manifest.catalog.find(e=>e.passageId===group&&!e.focus!.archived)?.id;
const authoredPath=after.manifest.catalog.filter(e=>!e.focus!.archived);
const siree=after.manifest.catalog.filter(e=>e.strand==='siree');
const featured=[
  ['japji.3.voices','Keep its strength: the many voices of praise'],['japji.28','Pride and hurt in one moment'],
  ['japji.33','Pauri 33, the jor passage (jp.317–jp.324)'],['siree.9','A repeated word and a missing ladder'],
  ['siree.44','Ang 30: beyond dictionary cards for rahaao'],['siree.91','Entrapment, not a subscription'],
  [unitLesson('group.0T7')??'siree.0T7','First new shabad, group.0T7 (Ang 50)'],
  [authoredPath[Math.floor(authoredPath.length/2)]?.id??'','Mid-course (middle of the authored path)'],
  [siree[Math.floor(siree.length/2)]?.id??'','Mid Siree Raag'],
  [unitLesson('group.23C')??'siree.23C','Ang 93, Bhagat Beni Ji'],[unitLesson('group.0T9')??'siree.0T9','Ang 93, Bhagat Ravidas Ji'],
  [unitLesson('group.HXD')??'maajh.HXD','Ang 94, Raag Maajh opens'],[unitLesson('group.8Q6')??'maajh.8Q6','Closing shabad across Ang 100–101'],
].map(([id,why])=>({id,why,shipped:fresh.has(id)&&!fresh.get(id)!.focus!.archived,
  gap:(build.gaps as {id:string;group?:string;why:string;kind:string}[]).find(g=>g.id.split(' ').includes(id))}));

const outDir=dirname(out);
const link=(root:string,d:string)=>relative(outDir,join(root,'v2','objects',d+'.json')).replaceAll('\\','/');
const entryData=(e:Entry,ed:Edition)=>({order:e.order,ang:e.ang,author:e.author,chapter:e.chapter,strand:e.strand,
  passageId:e.passageId,prerequisites:e.prerequisites,topic:e.topic,batch:e.batch,focus:e.focus,lineIds:e.lineIds,
  titles:e.titles,blocks:Object.fromEntries(Object.entries(ed.blocks.get(e.id)!).map(([v,d])=>[v,link(ed.root,d)]))});
const variantPool:Variant[]=[],poolIndex=new Map<string,number>();
const ref=(v:Variant)=>{const k=JSON.stringify(v);if(!poolIndex.has(k)){poolIndex.set(k,variantPool.length);variantPool.push(v)}return poolIndex.get(k)!};
const ids=[...new Set([...after.manifest.catalog.map(e=>e.id),...before.manifest.catalog.map(e=>e.id)])];
const lessons=ids.map(id=>{
  const o=old.get(id),n=fresh.get(id);
  return {id,status:n?status.get(id):'merged',into:mergedInto.get(id),
    old:o&&{...entryData(o,before),views:Object.fromEntries(views.map(v=>[v,ref(before.variants.get(id)![v])]))},
    next:n&&{...entryData(n,after),views:Object.fromEntries(views.map(v=>[v,ref(after.variants.get(id)![v])]))}};
});
const decisionFile=(group:string)=>{
  const p=join('curriculum/ang100/units',group.slice('group.'.length)+'.json');
  return existsSync(p)?relative(outDir,p).replaceAll('\\','/'):undefined;
};
const groups=[...new Set(after.manifest.catalog.map(e=>e.passageId).filter(p=>p.startsWith('group.')))];
const data={generated:new Date().toISOString().slice(0,10),
  old:{version:before.manifest.version,digest:before.digest,manifest:relative(outDir,join(oldRoot,'v2/manifest.json')).replaceAll('\\','/'),
    lessons:before.manifest.catalog.length},
  next:{version:after.manifest.version,digest:after.digest,mode:build.mode,manifest:relative(outDir,join(newRoot,'v2/manifest.json')).replaceAll('\\','/'),
    lessons:after.manifest.catalog.length,inventory:build.inventory,occurrences:build.occurrences,last:build.lastOccurrence,
    build:relative(outDir,join(newRoot,'build.json')).replaceAll('\\','/')},
  counts,featured,lessons,variants:variantPool,lines:Object.fromEntries(lines),
  pages:Object.fromEntries([...after.pages].filter(([a])=>a<=101).map(([a,p])=>[a,link(newRoot,p.sha)])),
  decisions:Object.fromEntries(groups.map(g=>[g,decisionFile(g)]).filter(([,f])=>f)),
  coverage:coverage&&{file:relative(outDir,coveragePath).replaceAll('\\','/'),totals:coverage.totals,angs:coverage.angs,
    units:coverage.units.map((u:{unit:string;status:string;angs:number[];occurrences:number})=>({unit:u.unit,status:u.status,angs:u.angs,occurrences:u.occurrences}))},
  quality:{old:qualityOld,next:qualityNew},gaps:build.gaps};
const payload=gzipSync(Buffer.from(JSON.stringify(data),'utf8'),{level:9}).toString('base64');
const template=readFileSync(join(__dirname,'editorial-proof.html'),'utf8');
const html=template.replace('__TITLE__','Editorial release proof · '+before.manifest.version+' → '+after.manifest.version)
  .replace('__PAYLOAD__',payload).replace('__DIGEST__',sha(payload));
mkdirSync(outDir,{recursive:true});
writeFileSync(out,html);
console.log({out,bytes:Buffer.byteLength(html),lessons:lessons.length,variants:variantPool.length,lines:lines.size,counts,
  findings:{old:qualityOld.findings.length,next:qualityNew.findings.length},featured:featured.map(f=>f.id+(f.shipped?'':' (pending)'))});
