import {story,type Unit} from '../../curriculum/life/author';
import {loadPlan,type PlanUnit} from '../../curriculum/ang100/sections';
import {groupLines,type Decision} from '../../scripts/ang100-check';
import {stages} from '../../shared/v1';
import {topics} from '../../shared/v2';

// TEST ONLY. Never imported by the app, the compiler or a release script.
// Placeholder manuscripts with the structure of real lessons, padded to the
// largest authored 2.9.0 variant (about 5.4 KB of JSON), so the release
// gates, ordering, decision maps and size limits can be exercised before the
// real Siree and Maajh lessons exist. The copy is deliberately meaningless.
// Short sentences, so the padding passes the same sentence-length gate as real lessons.
const pad={en:'quiet river morning bread lamp. ',hi:'शांत नदी सुबह रोटी दीया। ',pa:'ਸ਼ਾਂਤ ਨਦੀ ਸਵੇਰ ਰੋਟੀ ਦੀਵਾ। '};
const words={
  en:{title:'Fixture',scene:'Fixture scene',read:'Fixture reading',ask:'What would you do',yes:'Choose the first path',
    no:'Choose the second path',why:'Fixture reason',take:'Fixture goal',today:'Fixture reflection',later:'Later fixture',
    mistake:'Fixture misconception'},
  hi:{title:'नमूना',scene:'नमूना दृश्य',read:'नमूना पाठ',ask:'आप क्या करेंगे',yes:'पहला रास्ता चुनें',no:'दूसरा रास्ता चुनें',
    why:'नमूना कारण',take:'नमूना लक्ष्य',today:'नमूना चिंतन',later:'बाद का नमूना',mistake:'नमूना भ्रम'},
  pa:{title:'ਨਮੂਨਾ',scene:'ਨਮੂਨਾ ਦ੍ਰਿਸ਼',read:'ਨਮੂਨਾ ਪਾਠ',ask:'ਤੁਸੀਂ ਕੀ ਕਰੋਗੇ',yes:'ਪਹਿਲਾ ਰਾਹ ਚੁਣੋ',no:'ਦੂਜਾ ਰਾਹ ਚੁਣੋ',
    why:'ਨਮੂਨਾ ਕਾਰਨ',take:'ਨਮੂਨਾ ਟੀਚਾ',today:'ਨਮੂਨਾ ਵਿਚਾਰ',later:'ਬਾਅਦ ਦਾ ਨਮੂਨਾ',mistake:'ਨਮੂਨਾ ਭੁਲੇਖਾ'}
};
type Lang=keyof typeof words;
function copy(lang:Lang,n:number,stage:number){
  const w=words[lang],tag=n+'-'+stage,fill=(k:number)=>pad[lang].repeat(k).trim();
  const q=(key:string,i:number,first:boolean)=>[
    `? ${key} | ${w.ask} ${tag} ${i}?`,
    `${first?'+':'-'} a${i} | ${w.yes} ${tag} ${i} ${fill(3)} | ${w.why} ${tag} ${i} one ${fill(6)}`.replace(' one ',' १ '.replace('१',lang==='pa'?'੧':'1')),
    `${first?'-':'+'} b${i} | ${w.no} ${tag} ${i} ${fill(3)} | ${w.why} ${tag} ${i} ${fill(7)}`,
    `- c${i} | ${w.no} ${tag} ${i} ${fill(2)} | ${w.why} ${tag} ${i} ${fill(8)}`];
  return [`# ${w.title} ${tag}`,`scene ${w.scene} ${tag} ${fill(28)}`,`read ${w.read} ${tag} ${fill(16)}`,
    ...q('first',1,true),...q('second',2,false),...q('third',3,false),
    `take ${w.take} ${tag}`,`today ${w.today} ${tag} ${fill(4)}`,
    ...q('later',4,false).map((line,i)=>i?line:`@ later | ${w.later} ${tag} | ${w.ask} ${tag} 4?`)].join('\n');
}
let serial=0;
export function fixtureUnit(id:string,origins:string[],focus:string[][]):Unit{
  const n=++serial;
  const stories=Object.fromEntries(stages.map((stage,i)=>[stage,story(copy('en',n,i),copy('hi',n,i),copy('pa',n,i))])) as Unit['stories'];
  return {id,origins,focus,topic:topics[n%topics.length],movement:'Fixture movement '+n,insight:'Fixture insight '+n,
    tension:'Fixture tension '+n,mistake:[words.en.mistake+' '+n,words.hi.mistake+' '+n,words.pa.mistake+' '+n],
    change:'Fixture change '+n,later:'Fixture later '+n,caution:'Fixture caution '+n,stories};
}
const body=(u:PlanUnit)=>groupLines(u.group).slice(Math.max(0,...u.headings));
// One lesson per review unit. The Vaar's first two saloks (one author) are
// merged; group 0T7 and rewrite group 9YX gain a second, distinct branch.
export function fixtureLessons(){
  serial=0;
  const plan=loadPlan(),lessons:Unit[]=[];
  const byGroup=new Map(plan.units.map(u=>[u.group,u]));
  for(const u of plan.units){
    if(u.group==='group.WRL')continue;
    const lines=body(u);
    const focus=[lines.slice(0,Math.min(4,lines.length))];
    const origins=u.kind==='rewrite'?u.prior:[u.primary];
    if(u.group==='group.F07'){
      const next=byGroup.get('group.WRL')!;
      lessons.push(fixtureUnit(u.primary,[u.primary,next.primary],[...focus,body(next).slice(0,2)]));
      continue;
    }
    lessons.push(fixtureUnit(u.primary,origins,focus));
    if(u.group==='group.0T7'||u.group==='group.9YX')lessons.push(fixtureUnit(u.primary+'.branch',[],[lines.slice(-3)]));
  }
  return lessons;
}
export function fixtureDecisions(lessons:Unit[]){
  const plan=loadPlan(),maps=new Map<string,Decision>();
  for(const u of plan.units){
    const ids=groupLines(u.group),within=new Set(ids);
    const touching=lessons.filter(l=>l.focus.flat().some(k=>within.has(k)));
    const primary=touching.find(l=>l.origins.length)??touching[0];
    const role=(k:string,i:number)=>{
      const owner=touching.find(l=>l.focus.flat().includes(k));
      if(owner)return {role:'focus' as const,lesson:owner.id};
      return {role:u.headings.includes(i+1)?'heading' as const:'context' as const,lesson:primary.id};
    };
    const lines:Decision['lines']=[];
    for(const [i,k] of ids.entries()){
      const r=role(k,i),last=lines.at(-1);
      if(last&&last.role===r.role&&last.lesson===r.lesson)last.to=k;
      else lines.push({from:k,to:k,...r,why:'Fixture rationale'});
    }
    maps.set(u.group,{group:u.group,read:'Fixture reading of '+u.group,references:[],
      insights:touching.map((l,i)=>({id:u.code+'.'+(i+1),insight:'Fixture insight',evidence:[l.focus.flat().find(k=>within.has(k))!],
        misunderstanding:'Fixture misunderstanding',change:'Fixture change',lesson:l.id})),lines,gaps:[]});
  }
  return maps;
}
// The real lessons and decision maps, completed with placeholders for every
// review unit nobody has authored yet: a release-shaped edition that must
// still chain onto the published interim editions.
export function fixtureCompletion(existing:Unit[],decisions:Map<string,Decision>){
  const plan=loadPlan(),claimed=new Set(existing.flatMap(u=>u.origins)),extra:Unit[]=[];
  serial=10000;
  for(const u of plan.units){
    const ids=(u.kind==='rewrite'?u.prior:[u.primary]).filter(k=>!claimed.has(k));
    if(!ids.length)continue;
    const lines=body(u);
    extra.push(fixtureUnit(ids[0],ids,[lines.slice(0,Math.min(4,lines.length))]));
  }
  const lessons=[...existing,...extra],filled=fixtureDecisions(lessons);
  const maps=new Map(plan.units.map(u=>[u.group,decisions.get(u.group)??filled.get(u.group)!]));
  return {lessons,decisions:maps,placeholders:extra.length};
}
