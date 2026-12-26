// Author-side check for Ang 100 review units. It parses every profile with the
// shipped manuscript parser, resolves each excerpt against the pinned reader
// and validates the per-group decision map. It never edits a file.
//   node --import tsx scripts/ang100-check.ts curriculum/life/siree/0T7.ts [...]
//   node --import tsx scripts/ang100-check.ts --all
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {variants,type Unit} from '../curriculum/life/author';
import {getAng} from '../sources/reader';
import {topics} from '../shared/v2';
import {topicFor} from '../curriculum/topics';
import type {SourceLine} from '../sources/index';

type Plan={units:{group:string;code:string;strand:string;first:string;last:string;ang:number[];order:number[];
  author:string;kind:'rewrite'|'new';prior:string[];primary:string}[]};
export type Decision={group:string;read:string;references?:string[];
  insights:{id:string;insight:string;evidence:string[];misunderstanding:string;change:string;lesson:string|null}[];
  lines:{from:string;to:string;role:'focus'|'support'|'repeat'|'heading'|'context';lesson:string;why:string}[];
  gaps:{ids:string[];why:string}[]};
export const roles=['focus','support','repeat','heading','context'];
const root=resolve(__dirname,'..');
const plan:Plan=JSON.parse(readFileSync(join(root,'curriculum/ang100/plan.json'),'utf8'));
const byGroup=new Map(plan.units.map(u=>[u.group,u]));
const line=new Map<string,SourceLine>();
for(let a=1;a<=102;a++)for(const l of getAng(a))line.set(l.id,l);
export function groupLines(group:string){
  const u=byGroup.get(group);
  if(!u)throw Error('Unknown group '+group);
  return [...line.values()].filter(l=>l.order>=u.order[0]&&l.order<=u.order[1]).sort((a,b)=>a.order-b.order).map(l=>l.id);
}
const words=(s:string)=>s.trim().split(/\s+/).length;
export function checkUnit(u:Unit,file=''){
  const where=(file||u.id)+': ';
  const issues:string[]=[],notes:string[]=[];
  if(!/^(siree|maajh|japji|sodar|sopurakh|sohila)\.[A-Za-z0-9][A-Za-z0-9._-]*$/.test(u.id))issues.push(where+'bad id '+u.id);
  if(u.topic&&!(topics as readonly string[]).includes(u.topic))issues.push(where+'unknown topic '+u.topic);
  if(!u.topic){try{topicFor(u.id)}catch{issues.push(where+'set topic: '+u.id+' has no theme in curriculum/topics.ts')}}
  for(const k of ['movement','insight','tension','change','later','caution'] as const)
    if(!u[k]?.trim())issues.push(where+'missing '+k);
  if(u.mistake.length!==3||u.mistake.some(s=>!s.trim()))issues.push(where+'mistake needs en, hi, pa');
  let views:ReturnType<typeof variants>=[];
  try{views=variants(u,[])}catch(e){issues.push(where+(e as Error).message)}
  if(views.length&&views.length!==12)issues.push(where+'expected 12 profiles');
  const groups=new Set<string>();
  const writers=new Set<string>();
  for(const span of u.focus){
    if(!span.length)issues.push(where+'empty excerpt');
    for(const [i,k] of span.entries()){
      const l=line.get(k);
      if(!l){issues.push(where+'unknown occurrence '+k);continue}
      if(i&&line.get(span[i-1])&&l.order!==line.get(span[i-1])!.order+1)issues.push(where+'excerpt not consecutive at '+k);
      groups.add('group.'+l.groupId);writers.add(l.author);
    }
  }
  if(writers.size>1)issues.push(where+'excerpts mix authors '+[...writers].join(', '));
  const units=[...groups].map(g=>byGroup.get(g)).filter(Boolean);
  if(u.id.startsWith('siree.')||u.id.startsWith('maajh.')){
    if(!units.length)issues.push(where+'excerpt outside the Ang 100 plan');
    const allowed=new Set(units.flatMap(p=>[...p!.prior,...(p!.kind==='new'?[p!.primary]:[])]));
    for(const k of u.origins)if(!allowed.has(k))issues.push(where+'origin '+k+' does not belong to an excerpted group');
  }
  // Gates the published validator applies (curriculum/validate.ts).
  const script={en:/[a-z]/i,hi:/[ऄ-ह]/,pa:/[ਅ-ਹ]/};
  const positions:number[]=[];
  for(const v of views){
    for(const k of ['title','scene','explanation','goal','reflection','misconception'] as const)
      if(!v[k]?.trim()||!script[v.locale].test(v[k]))issues.push(`${where}${v.locale}.${v.stage} ${k} needs words in its own script`);
    for(const q of [...v.exercises,v.recall])positions.push(q.options.findIndex(o=>o.id===q.correctId));
  }
  // scripts/teaching-review.cjs fails any sentence over twice the stage's soft length.
  const soft={child:22,teen:26,young:30,adult:30};
  const count=(s:string)=>s.trim().split(/\s+/u).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
  for(const v of views){
    const prose=[v.title,v.scene,v.explanation,v.goal,v.reflection,v.misconception,
      ...(v.pause?[v.pause.prompt,...v.pause.choices.flatMap(c=>[c.text,c.response])]:[]),
      ...[...v.exercises,v.recall].flatMap(q=>[q.prompt,q.situation??'',...q.options.flatMap(o=>[o.text,o.feedback])])];
    for(const text of prose)for(const sentence of text.split(/[.!?।॥…]+/u)){
      const n=count(sentence);
      if(n>2*soft[v.stage])issues.push(`${where}${v.locale}.${v.stage} sentence of ${n} words (limit ${2*soft[v.stage]}): ${sentence.trim().slice(0,60)}…`);
    }
  }
  for(const n of new Set(positions))if(positions.length>=12&&positions.filter(i=>i===n).length/positions.length>0.85)
    issues.push(where+'key sits at authored option '+(n+1)+' in over 85% of items; vary the order of + and - rows (all three languages alike)');
  // Authoring diagnostics, not gates. Inspect each before release.
  let asked=0,lonely=0,lonelyKey=0,pairs=0,longest=0,named=0,namedKey=0;
  const devotional=/\b(Waheguru|Naam|Gurbani|Guru|Ardas|simran|prayer|pray|paath|Japji|kirtan|shabad)\b/i;
  for(const v of views){
    for(const q of [...v.exercises,v.recall]){
      const len=q.options.map(o=>o.text.length),key=q.options.find(o=>o.id===q.correctId)!;
      if(key.text.length===Math.max(...len)&&len.filter(n=>n===key.text.length).length===1&&key.text.length>1.35*Math.min(...len))
        notes.push(`${u.id}/${v.locale}/${v.stage}/${q.id}: key is clearly longest`);
      if(v.locale!=='en')continue;
      asked++;
      if(q.options.length===2)pairs++;
      if(key.text.length===Math.max(...len))longest++;
      const questions=q.options.filter(o=>/[?？]\s*[”"’']?\s*$/u.test(o.text));
      if(questions.length===1){lonely++;if(questions[0].id===q.correctId)lonelyKey++;}
      const pious=q.options.filter(o=>devotional.test(o.text));
      if(pious.length===1){named++;if(pious[0].id===q.correctId)namedKey++;}
      for(const o of q.options)if(o.id!==q.correctId&&/how I(’|')ll know Waheguru/i.test(o.text))
        notes.push(`${u.id}/${v.stage}/${q.id}: recognisable distractor pattern`);
    }
    if(v.stage==='child'&&v.locale==='en'&&words(v.scene)>90)notes.push(`${u.id}/child: long scene (${words(v.scene)} words)`);
  }
  if(lonely>=2&&lonelyKey/lonely>0.6)notes.push(`${u.id}: the only question-form option is the key in ${lonelyKey}/${lonely} English items`);
  if(named>=2&&namedKey/named>0.6)notes.push(`${u.id}: the only option with devotional wording is the key in ${namedKey}/${named} English items`);
  if(asked&&pairs/asked>0.5)notes.push(`${u.id}: ${pairs}/${asked} English items have only two options`);
  if(asked>=6&&longest/asked>0.6)notes.push(`${u.id}: key is the longest option in ${longest}/${asked} English items`);
  return {issues,notes,groups:[...groups]};
}
export function checkDecision(d:Decision,lessons:Map<string,Unit>){
  const issues:string[]=[];
  const where=d.group+': ';
  const ids=groupLines(d.group);
  if(!d.read?.trim())issues.push(where+'missing read');
  let i=0;
  for(const r of d.lines){
    if(!roles.includes(r.role))issues.push(where+'bad role '+r.role);
    if(!r.why?.trim())issues.push(where+'missing why at '+r.from);
    if(!lessons.has(r.lesson))issues.push(where+'unknown lesson '+r.lesson);
    if(ids[i]!==r.from){issues.push(where+'expected '+ids[i]+' got '+r.from);break}
    const end=ids.indexOf(r.to,i);
    if(end<0){issues.push(where+'run end '+r.to+' out of order');break}
    const lesson=lessons.get(r.lesson);
    const focus=new Set(lesson?.focus.flat()??[]);
    for(const k of ids.slice(i,end+1)){
      if(r.role==='focus'&&!focus.has(k))issues.push(where+k+' marked focus but not excerpted in '+r.lesson);
      if(r.role!=='focus'&&r.role!=='support'&&focus.has(k))issues.push(where+k+' excerpted but marked '+r.role);
    }
    i=end+1;
  }
  if(i!==ids.length)issues.push(where+'decisions stop before '+(ids[i]??'end'));
  if(!d.insights?.length)issues.push(where+'no insight recorded');
  for(const s of d.insights??[]){
    if(![s.insight,s.misunderstanding,s.change].every(x=>x?.trim()))issues.push(where+'incomplete insight '+s.id);
    if(!s.evidence?.length||s.evidence.some(k=>!ids.includes(k)))issues.push(where+'insight evidence outside group '+s.id);
    if(s.lesson!==null&&!lessons.has(s.lesson))issues.push(where+'insight lesson missing '+s.id);
    if(s.lesson===null&&!d.gaps?.length)issues.push(where+'untaught insight needs a gap '+s.id);
  }
  return issues;
}
async function load(file:string){
  const mod=await import(pathToFileURL(resolve(file)).href);
  return Object.values(mod).filter((x:any)=>x&&typeof x==='object'&&'stories' in x&&'focus' in x) as Unit[];
}
async function main(){
  const args=process.argv.slice(2);
  const dirs=['curriculum/life/siree','curriculum/life/maajh'].map(d=>join(root,d)).filter(existsSync);
  const files=args.includes('--all')?dirs.flatMap(d=>readdirSync(d).filter(f=>f.endsWith('.ts')).map(f=>join(d,f))):args;
  const lessons=new Map<string,Unit>();
  const issues:string[]=[],notes:string[]=[],touched=new Set<string>();
  for(const f of files)for(const u of await load(f)){
    if(lessons.has(u.id))issues.push('duplicate lesson '+u.id);
    lessons.set(u.id,u);
    const r=checkUnit(u,f);
    issues.push(...r.issues);notes.push(...r.notes);r.groups.filter(g=>byGroup.has(g)).forEach(g=>touched.add(g));
  }
  // Decision maps are matched to every lesson loaded in this run. Check a
  // group together with all lessons that cite it.
  const all=new Map(lessons);
  // Other writers may be mid-edit; a file that fails to load here is only
  // context for cross-references, so skip it.
  if(!args.includes('--all'))for(const d of dirs)for(const f of readdirSync(d).filter(f=>f.endsWith('.ts')))
    try{for(const u of await load(join(d,f)))if(!all.has(u.id))all.set(u.id,u)}catch{void 0}
  for(const g of touched){
    const file=join(root,'curriculum/ang100/units',g.slice('group.'.length)+'.json');
    if(!existsSync(file)){issues.push(g+': missing decision map '+file);continue}
    try{issues.push(...checkDecision(JSON.parse(readFileSync(file,'utf8')),all))}
    catch(e){issues.push(g+': unreadable decision map '+(e as Error).message)}
  }
  for(const n of notes)console.log('note',n);
  for(const s of issues)console.log('FAIL',s);
  console.log(JSON.stringify({lessons:lessons.size,groups:touched.size,issues:issues.length,notes:notes.length}));
  if(issues.length)process.exitCode=1;
}
if(process.argv[1]&&resolve(process.argv[1])===resolve(__filename))main();
