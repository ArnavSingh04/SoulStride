import type {Locale} from '../shared/v1';
import type {Entry} from '../shared/v2';
import {chapterTitles} from '../shared/chapters';
import type {ReadingUnit} from './passages';
import {available,matchesStory,studyKey,titleForLesson,type Plan} from './learning';
import {reviewQueue,type State} from './model';
import {outline,unitOf,type Composition,type Section} from './outline';

// The recommendation determines where to focus, never the order of the map.
// Every index is local to the active catalogue. Only source IDs leave the view.
export type NodeStatus='due'|'done'|'ready'|'locked';
export type LearnNode={
  id:string; title:string; location:string; detail:string; status:NodeStatus; current:boolean;
  story?:Entry; unit?:ReadingUnit; plan?:Plan;
};
export type JourneyMap={chapters:Composition[]; nodes:LearnNode[]; current:number; completed:Set<number>};
export type LearnRow=
  |{kind:'composition';c:Composition}
  |{kind:'section';sec:Section}
  |{kind:'lesson';i:number;nested:boolean;first:boolean;last:boolean};

export function storyMap(entries:Entry[],s:State,today:string,plan:Plan,lang:Locale):JourneyMap{
  const chapters=outline(entries,lang),current=entries.indexOf(plan.entry),completed=new Set<number>();
  const due=reviewQueue(s,today);
  const nodes=entries.map((e,i):LearnNode=>{
    const done=!!s.done[e.id],ready=available(s,entries,e);
    if(done)completed.add(i);
    const reviewId=due.find(id=>matchesStory(e,id));
    const resume=!!s.parked?.[e.id+'/study']||(e.focus?.origins??[]).some(id=>!!s.parked?.[id+'/study']);
    const action:Plan|undefined=i===current?plan:
      reviewId?{entry:e,review:true,reviewId,resume:!!s.parked?.[reviewId+'/review'],again:false}:
      ready?{entry:e,review:false,resume,again:done}:undefined;
    return {id:e.id,story:e,title:titleForLesson(e,s),location:e.chapter[lang],detail:unitOf(e,lang).unit,
      current:i===current,status:action?.review?'due':done?'done':ready?'ready':'locked',plan:action};
  });
  return {chapters,nodes,current,completed};
}
export function angRange(ang:string,a:number,b:number){
  return ang+' '+a+(a===b?'':'–'+b);
}
// The compiler provides real edition boundaries. Display text and script do
// not participate in grouping. Only the selected journey needs its catalogue.
export function passageMap(units:readonly ReadingUnit[],resume:ReadingUnit,read:(unit:ReadingUnit)=>boolean,lang:Locale,ang:string):JourneyMap{
  const chapters:Composition[]=[],nodes:LearnNode[]=[],completed=new Set<number>();
  let current=0;
  for(const [i,u] of units.entries()){
    let c=chapters.at(-1);
    if(!c||c.strand!==u.composition){
      c={strand:u.composition,title:u.chapter[lang],rows:[],sections:[]};
      chapters.push(c);
    }
    let section=c.sections.at(-1);
    if(!section||section.key!==u.section){
      section={key:u.section,title:'',rows:[]};
      c.sections.push(section);
    }
    section.rows.push(i);
    c.rows.push(i);
    if(units[i+1]?.section!==u.section||units[i+1]?.composition!==u.composition){
      section.title=angRange(ang,units[section.rows[0]].ang,u.endAng);
    }
    if(u.id===resume.id)current=i;
    const done=read(u);
    if(done)completed.add(i);
    const detail=angRange(ang,u.ang,u.endAng);
    nodes.push({id:u.id,title:u.title[lang],location:c.title+' · '+detail,detail,
      current:u.id===resume.id,status:done?'done':'ready',unit:u});
  }
  return {nodes,chapters,current,completed};
}

export function listRows(chapters:Composition[],expanded:Set<string>){
  const rows:LearnRow[]=[];
  for(const c of chapters){
    rows.push({kind:'composition',c});
    if(!expanded.has(c.strand))continue;
    c.sections.forEach((sec,k)=>{
      if(sec.rows.length===1){
        rows.push({kind:'lesson',i:sec.rows[0],nested:false,first:!k||c.sections[k-1].rows.length>1,last:k===c.sections.length-1||c.sections[k+1].rows.length>1});
        return;
      }
      rows.push({kind:'section',sec});
      if(expanded.has(sec.key))sec.rows.forEach((i,j)=>rows.push({kind:'lesson',i,nested:true,first:!j,last:j===sec.rows.length-1}));
    });
  }
  return rows;
}
export function listId(row:LearnRow,nodes:LearnNode[]){
  return row.kind==='lesson'?nodes[row.i].id:row.kind==='composition'?'c:'+row.c.strand:'s:'+row.sec.key;
}

// Match member labels too. A search for Pauri 9 opens its anchor directly,
// while a match on the combined title keeps the reading's normal resume.
export type Found={index:number;line?:string;member?:string};
// Keep a bounded, short-lived search cache in the open sheet. Titles such
// as "Shabad 1" recur across many compositions. A number needs no index.
export function findReadings(nodes:LearnNode[],query:string,lang:Locale,keys=new Map<string,string>()):Found[]{
  const normalize=(text:string)=>{
    let value=keys.get(text);
    if(value===undefined){value=studyKey(text);keys.set(text,value)}
    return value;
  };
  const q=studyKey(query);
  if(!q)return [];
  const number=q.match(/^(?:ang|अंग|ਅੰਗ)?(\d{1,4})$/u)?.[1];
  const exact:Found[]=[],more:Found[]=[];
  for(const [index,node] of nodes.entries()){
    const u=node.unit;
    if(!u)continue;
    if(number){
      const a=Number(number);
      if(u.ang<=a&&u.endAng>=a)exact.push({index});
      continue;
    }
    const labels=Object.values(u.title);
    if(labels.some(label=>normalize(label)===q)||q===normalize(u.id)){exact.push({index});continue}
    const match=u.anchors.find(a=>Object.values(a.title).some(label=>normalize(label)===q)||q===normalize(a.id));
    if(match){exact.push({index,line:match.id,member:match.title[lang]});continue}
    if(labels.some(label=>normalize(label).includes(q))||Object.values(u.chapter).some(label=>normalize(label).includes(q))
      ||u.anchors.some(a=>Object.values(a.title).some(label=>normalize(label).includes(q))))more.push({index});
  }
  return exact.concat(more);
}
export function findStories(nodes:LearnNode[],query:string,topic?:string,topicOf?:(e:Entry)=>[string,string]):Found[]{
  const q=studyKey(query);
  const out:Found[]=[];
  nodes.forEach((node,index)=>{
    const e=node.story;
    if(!e)return;
    const [code,name]=topicOf?.(e)??['',''];
    if(topic&&code!==topic)return;
    if(!q||[node.title,name,...Object.values(e.chapter).flatMap(chapterTitles)].some(v=>studyKey(v).includes(q)))out.push({index});
  });
  return out;
}
export function surpriseStory(map:JourneyMap,strand?:string,rng=Math.random){
  const eligible=map.nodes.filter(n=>n.plan&&(!strand||n.story?.strand===strand));
  const fresh=eligible.filter(n=>!n.plan!.again);
  const choices=fresh.length?fresh:eligible;
  return choices[Math.floor(rng()*choices.length)]?.plan;
}
