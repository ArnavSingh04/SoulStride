/** Offline structural compilation. No network, service state or wall clock. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {angStart,projection} from '../../shared/v2';
import {decodeReadings,type PassageIndex,type ReadingRow,type AnchorRow} from '../../shared/passage-index';
import {corpus,sourceSections,type SourceLine} from '../index';
import {getAng} from '../reader';
import {sectionTitle} from '../titles';
import {prayerCatalog} from '../prayers';
import {forms,labels,sectionForms} from './forms';
import {cycles,divisions,forward,joins,qualify,revision,separate} from './exceptions';

const primary='1d4fe9fed14d9a75c3eddd3c44267b2a00976ef08020632f7c6e58e9f58e9b65';
const digest=(s:string)=>createHash('sha256').update(s).digest('hex');
type Line=SourceLine & {ang:number};
type Group={key:string;lines:Line[]};
const last=<T,>(a:T[])=>a[a.length-1];
const unique=<T,>(a:T[])=>[...new Set(a)];
const rahao=(l:Line)=>/॥ ਰਹਾਉ(?: |$)/u.test(l.original);
const refrains=(lines:Line[])=>lines.filter(rahao).map(l=>l.id);
function number(l:Line){
  const digits=/॥([੦-੯]+)॥(?:[੦-੯]+॥)*$/u.exec(l.original)?.[1];
  return digits?Number([...digits].map(d=>d.charCodeAt(0)-0xa66).join('')):0;
}
function read(){
  const japji=new Map(corpus.passages.filter(p=>p.id.startsWith('japji.')).flatMap(p=>p.lineIds.map(id=>[id,p.id] as const)));
  assert.equal(japji.size,385);
  const all:Line[]=[],parents:string[]=[],groups:Group[]=[];
  const hash=createHash('sha256');
  for(let a=1;a<=1430;a++){
    const page=getAng(a);
    assert(page.length);
    for(const source of page){
      assert(source.ang===a && source.order===all.length+1 && source.review==='verified');
      const l=source as Line;
      const id=japji.get(l.id)??l.groupId;
      assert.equal(l.edition,id.startsWith('japji.')?'ss-japji-1':'ss-sggs-1');
      hash.update(JSON.stringify([l.id,l.order,l.ang,l.edition,l.groupId,l.sectionId,l.author,l.original])+'\n');
      if(last(groups)?.key!==id)groups.push({key:id,lines:[]});
      last(groups).lines.push(l);
      parents.push(id);
      all.push(l);
    }
  }
  assert.equal(hash.digest('hex'),primary);
  assert.equal(all.length,60555);
  assert.equal(new Set(all.map(l=>l.id)).size,60555);
  assert.equal(groups.length,5550);
  assert.equal(new Set(parents).size,groups.length);
  return {all,groups,parents};
}

function annotate(groups:Group[]){
  const byId=new Map(groups.map((g,i)=>[g.key,i]));
  const areas=new Map<string,{form:string;first:string;serial:number}>();
  const serial=new Map<string,number>();
  for(const [form,ranges] of Object.entries(forms)){
    for(const range of ranges.split(' ')){
      const [a,b=a]=range.split(':'),start=byId.get(a),end=byId.get(b);
      assert(start!==undefined&&end!==undefined&&start<=end,range);
      const section=groups[start].lines[0].sectionId;
      const key=section+form;
      serial.set(key,(serial.get(key)??0)+1);
      for(const g of groups.slice(start,end+1)){
        assert.equal(g.lines[0].sectionId,section,range);
        assert(!areas.has(g.key),g.key);
        areas.set(g.key,{form,first:a,serial:serial.get(key)!});
      }
    }
  }
  return areas;
}

function align(source:Group[]){
  const groups=source.map(({key,lines})=>({key,lines:[...lines]}));
  function adjacent(a:string,b:string){
    const i=groups.findIndex(g=>g.key===a);
    assert(i>=0&&groups[i+1].key===b,a);
    return i;
  }
  for(const [a,b,id] of forward){
    const i=adjacent(a,b),l=groups[i].lines.pop()!;
    assert.equal(l.id,id);
    assert.equal(l.author,groups[i+1].lines[0].author);
    groups[i+1].lines.unshift(l);
  }
  for(const [a,b,id] of joins){
    const i=adjacent(a,b),left=groups[i].lines,right=groups[i+1].lines;
    const single=left.length===1?left:right;
    assert.equal(single.length,1);
    assert.equal(single[0].id,id);
    left.push(...right);
    groups.splice(i+1,1);
  }
  return groups.flatMap(({key,lines})=>{
    const starts=[0,...(separate[key]??[]).map(id=>lines.findIndex(l=>l.id===id))];
    return starts.map((i,k)=>{
      if(k)assert(i>starts[k-1]&&/॥[੦-੯]+॥[੦-੯]+॥/u.test(lines[i-1].original),key);
      return {key,lines:lines.slice(i,starts[k+1])};
    });
  });
}

// Only complete numbered stanzas can be used as cuts. For the extended
// works aim for sittings of about 24 source lines, keeping the nearest
// stanza boundary. Shorter complete shabads (including long lines) stay
// intact. The explicit family and refrain divisions are checked separately.
function divide({key,lines}:Group){
  if(divisions[key]){
    const points=divisions[key].map(id=>lines.findIndex(l=>l.id===id));
    assert.equal(points[0],0);
    return points.map((start,i)=>{
      if(i)assert(start>points[i-1]&&(number(lines[start-1])||rahao(lines[start-1])));
      return lines.slice(start,points[i+1]);
    });
  }
  if(lines.length<40)return [lines];
  const stops=lines.filter(number);
  assert.equal(last(stops).id,last(lines).id,key);
  for(const [i,l] of stops.entries())assert.equal(number(l),i+1,key);
  const n=key==='TUY'?10:Math.round(lines.length/24);
  const cuts=[0];
  for(let k=1;k<n;k++){
    const target=lines.length*k/n;
    const choices=stops.slice(0,-1).map(l=>l.order-lines[0].order+1).filter(i=>i>last(cuts));
    const cut=key==='TUY'?stops[k*4-1].order-lines[0].order+1:
      choices.reduce((a,b)=>Math.abs(a-target)<=Math.abs(b-target)?a:b);
    assert(cut>last(cuts)&&cut<lines.length,key);
    assert(!rahao(lines[cut]),key);
    cuts.push(cut);
  }
  return cuts.map((start,i)=>lines.slice(start,cuts[i+1]));
}

function range(a:number,b:number){
  assert(a>0&&b>=a);
  return a===b?String(a):a+'–'+b;
}

function numberedAnchors(lines:Line[],key:string):AnchorRow[]{
  const anchors:AnchorRow[]=[];
  let start=0;
  for(const [i,l] of lines.entries())if(number(l)||rahao(l)){
    if(rahao(l)&&start===0)continue; // Keep a leading rubric with its opening stanza.
    anchors.push(rahao(l)?[lines[start].id,'pause','']:[lines[start].id,key,String(number(l))]);
    start=i+1;
  }
  assert.equal(start,lines.length);
  return anchors;
}

export function compile(){
  const {all,groups:source,parents}=read();
  const areas=annotate(source),groups=align(source);
  const original=new Map(source.map(g=>[g.key,g.lines]));
  const index:PassageIndex={schema:1,revision,primary,sourceHash:projection,
    labels:{...labels},chapters:{},writers:[],rows:[]};
  const boundaries:string[]=[];
  const counters=new Map<string,number>();
  const count=(key:string)=>{
    const n=(counters.get(key)??0)+1;
    counters.set(key,n);
    return String(n);
  };
  function add(lines:Line[],kind:string,num='',anchors:AnchorRow[]=[],context=lines,area=kind){
    const first=lines[0],end=last(lines),chapter=first.sectionId;
    assert(lines.every(l=>l.sectionId===chapter&&l.author===first.author),first.id);
    assert(lines.length>1||first.id==='sg.1253.B8PD',first.id);
    if(!index.chapters[chapter])index.chapters[chapter]=chapter==='1DSA'?prayerCatalog[0].title:
      sectionTitle(chapter,String(sourceSections[chapter][0]));
    if(!index.writers.includes(first.author))index.writers.push(first.author);
    const members=unique(lines.map(l=>parents[l.order-1]));
    const row:ReadingRow=[first.id,end.id,end.order,first.ang,end.ang,chapter,index.writers.indexOf(first.author),
      members.join(','),kind,num,0];
    const markers=refrains(context);
    const extra:NonNullable<ReadingRow[11]>={};
    if(markers.length)extra.r=markers;
    if(anchors.length)extra.a=anchors;
    if(context[0]!==first)extra.h=context[0].id;
    if(Object.keys(extra).length)row.push(extra);
    assert(index.labels[kind]&&index.labels[kind].en.includes('#')===!!num,kind+' '+num);
    assert.equal(first.order,(last(index.rows)?.[2]??0)+1,first.id);
    assert.deepEqual(lines.map(l=>l.id),all.slice(first.order-1,end.order).map(l=>l.id));
    index.rows.push(row);
    boundaries.push(chapter+'.'+area);
  }
  for(let i=0;i<groups.length;i++){
    const g=groups[i],{key,lines}=g;
    const first=lines[0],chapter=first.sectionId;
    const info=areas.get(key);
    const form=info?.form??sectionForms[chapter]??(key==='BWP'?'salok':'shabad');
    const label=()=>count(chapter+'.'+form);
    if(cycles[key]){
      const four=groups.slice(i,i+4);
      assert.deepEqual(four.map(m=>m.lines[0].id),cycles[key]);
      assert.equal(unique(four.map(m=>m.lines.at(-2)!.original)).length,1);
      assert.equal(unique(four.map(m=>last(m.lines).original.replace(/[੦-੯]/gu,''))).length,1);
      add(four.flatMap(m=>m.lines),key==='japji.8'?'suniai':'mannai','',
        four.map(m=>[m.lines[0].id,'pauri',m.key.split('.')[1]]),undefined,'japji');
      i+=3;
    }else if(key.startsWith('japji.')){
      const id=key.split('.')[1];
      const kind=id==='opening'?'opening':id==='salok'?'closing':'pauri';
      add(lines,kind,kind==='pauri'?id:'',[],undefined,'japji');
    }else if(form==='sukhmani'){
      // Salok + eight numbered members. Four paired readings preserve the
      // ashtapadi. Its first pair includes the salok and any marked pause.
      const nine=groups.slice(i,i+9),n=label();
      assert(nine[0].lines.some(l=>l.original==='ਸਲੋਕੁ ॥'));
      assert.equal(nine[1].lines[0].original,'ਅਸਟਪਦੀ ॥');
      assert.deepEqual(nine.slice(1).map(m=>number(last(m.lines))),[1,2,3,4,5,6,7,8]);
      const context=nine.flatMap(m=>m.lines);
      for(let j=1;j<=7;j+=2){
        const members=nine.slice(j===1?0:j,j+2);
        const anchors:AnchorRow[]=members.flatMap((m):AnchorRow[]=>m===nine[0]?[[m.lines[0].id,'intro','']]:
          m.key==='ULS'?[[m.lines[0].id,'pause',''],[m.lines[2].id,'verse','2']]:
            [[m.lines[0].id,'verse',String(number(last(m.lines)))]]);
        add(members.flatMap(m=>m.lines),'sukhmani',n+' · '+range(j,j+1),anchors,context);
      }
      i+=8;
    }else if(form==='bavan'||form==='tithi'){
      if(key==='K26'||key==='YLS')add(lines,key==='K26'?'bavanOpen':'bavanEnd','',[],undefined,'bavan');
      else{
        const next=groups[++i].lines,n=label();
        assert(lines.some(l=>/^ਸਲੋਕ/u.test(l.original)));
        assert(/^ਪ[ਉਵ]ੜੀ /u.test(next[0].original));
        assert(n==='1'?refrains(next).length===1:number(last(next))===Number(n));
        add([...lines,...next],form,n,[[first.id,'intro',''],[next[0].id,'pauri',n]]);
      }
    }else if(form==='vaar'){
      const serial=info!.serial;
      const p=info!.first==='5KD'||/^ਪ[ਉਵ]ੜੀ /u.test(first.original);
      const kind=p?'vaarPauri':info!.first==='6AR'&&key!=='JFL'&&key!=='ZWG'&&key!=='DKQ'?'vaarDakhna':'vaarSalok';
      const k=kind+serial;
      if(!index.labels[k]){
        const t=index.labels[kind],render=(s:string)=>s.replace('#',String(serial))+' #';
        index.labels[k]={en:render(t.en),hi:render(t.hi),pa:render(t.pa)};
      }
      const n=count(info!.first+'.'+kind);
      add(lines,k,n,[],undefined,info!.first);
    }else if(/^ਛੰਤੁ? ॥$/u.test(groups[i+1]?.lines[0].original??'')){
      const next=groups[++i].lines;
      const intro=lines.some(l=>/^ਡਖਣਾ /u.test(l.original))?'dakhna':'intro';
      assert(intro==='dakhna'||lines.some(l=>/ਸਲੋਕ/u.test(l.original)));
      assert(form==='chhant'||form==='ruti');
      add([...lines,...next],form,label(),[[first.id,intro,''],[next[0].id,'couplet','']]);
    }else if(key==='5YB'){
      const next=groups[++i];
      assert.equal(next.key,'FL8');
      add([...lines,...next.lines],form,label(),[[first.id,'intro',''],[next.lines[0].id,'body','']]);
    }else if(key==='W2W')add(lines,'tithiOpen');
    else if(['sadd','day','basant','mund','chaubole'].includes(form))add(lines,form);
    else{
      const parts=divide(g),n=label();
      for(const [j,part] of parts.entries()){
        if(form==='rag')add(part,'rag'+(j+1),'',[],lines,'rag');
        else if(form==='vanjara')add(part,form,j===0?'1–3':'4–6',[],lines);
        else if(['salok','gatha','phunhe','sidh','anand','oankar','tithik','tithib','kabir','week'].includes(form)){
          const markers=part.filter(number);
          const span=range(number(markers[0]),number(last(markers)));
          let k=form==='salok'&&markers.length>1?'saloks':form;
          if(chapter==='2XNR'||chapter==='VF9S'){
            const d=({ '6EE':1,AVF:3,JQE:1,'6X5':3,'39Y':4,'6NP':5,RVG:1 } as Record<string,number>)[key]??5;
            const t=labels[k];
            k+=d;
            index.labels[k]={en:'Mahalla '+d+' · '+t.en,hi:'महला '+d+' · '+t.hi,pa:'ਮਹਲਾ '+d+' · '+t.pa};
          }
          const anchors=markers.length>1?numberedAnchors(part,form==='salok'?'salok':form==='anand'?'pauri':'verse'):[];
          add(part,k,span,anchors,form==='sidh'?original.get('G51'):lines,form);
        }else{
          const name=parts.length===1?n:n+' · '+(j+1)+'/'+parts.length;
          add(part,form,name,[],lines);
        }
      }
    }
  }

  // A compact branch overview, preserving form transitions. IDs always come
  // from first occurrences, never the current position in a display array.
  for(let i=0;i<boundaries.length;){
    let end=i+1;
    while(end<boundaries.length&&boundaries[end]===boundaries[i])end++;
    const sections=Math.ceil((end-i)/12);
    for(let k=0;k<sections;k++)index.rows[i+Math.floor(k*(end-i)/sections)][10]=1;
    i=end;
  }
  const expanded=decodeReadings(index);
  for(const lang of ['en','hi','pa'] as const)
    assert.equal(unique(expanded.map(u=>u.composition+'.'+u.title[lang])).length,expanded.length,lang);
  const flattened=expanded.flatMap(u=>all.slice(u.start-1,u.end).map(l=>l.id));
  const ids=JSON.stringify(flattened);
  assert.equal(Buffer.from(ids).equals(Buffer.from(JSON.stringify(all.map(l=>l.id)))),true);
  const size=expanded.map(u=>u.end-u.start+1).sort((a,b)=>a-b);
  const across=expanded.filter(u=>angStart(u.ang)!==angStart(u.endAng));
  const membership=new Map<string,number>();
  for(const unit of expanded)for(const key of unit.parents)membership.set(key,(membership.get(key)??0)+1);
  const split=[...membership].filter(([,n])=>n>1);
  const report={
    schema:1,revision,primary,orderedIdsSha256:digest(ids),first:flattened[0],last:last(flattened),
    occurrences:flattened.length,angs:unique(all.map(l=>l.ang)).length,
    baseline:{groups:source.length,multiAng:source.filter(g=>g.lines[0].ang!==last(g.lines).ang).length,
      multiWindow:source.filter(g=>angStart(g.lines[0].ang)!==angStart(last(g.lines).ang)).length,
      over24:source.filter(g=>g.lines.length>24).length,longest:Math.max(...source.map(g=>g.lines.length))},
    readings:expanded.length,compositions:Object.keys(index.chapters).length,sections:unique(expanded.map(u=>u.section)).length,
    sizes:{min:size[0],median:size[Math.floor(size.length/2)],p95:size[Math.floor(size.length*.95)],max:last(size),over24:size.filter(n=>n>24).length},
    multiAng:expanded.filter(u=>u.ang!==u.endAng).length,multiWindow:across.length,
    splitSources:split.length,joinedReadings:expanded.filter(u=>u.parents.length>1).length,
    extraParts:split.reduce((sum,[,n])=>sum+n-1,0),joinedBoundaries:expanded.reduce((sum,u)=>sum+u.parents.length-1,0),
    longest:expanded.filter(u=>u.end-u.start+1===last(size)).map(u=>u.first),
    single:expanded.filter(u=>u.start===u.end).map(u=>u.first),qualifiedByline:qualify.map(k=>original.get(k)![0].id),
    uncredited:expanded.filter(u=>!u.author).map(u=>u.first),
    extended:source.filter(g=>g.lines.length>=40).map(g=>[g.key,g.lines.length,membership.get('group.'+g.key)]),
    compositionsById:Object.fromEntries(Object.keys(index.chapters).map(k=>[k,expanded.filter(u=>u.composition===k).length]))
  };
  assert.equal(report.readings,source.length+report.extraParts-report.joinedBoundaries);
  return {index,report};
}

export function render(index:PassageIndex){
  const {rows,...header}=index;
  return JSON.stringify(header).slice(0,-1)+',\n"rows":[\n'+rows.map(row=>JSON.stringify(row)).join(',\n')+'] }\n';
}
export function summary(output:ReturnType<typeof compile>){
  const data=render(output.index);
  const {extended,...stats}=output.report;
  return JSON.stringify({...stats,catalogueBytes:Buffer.byteLength(data),catalogueSha256:digest(data)},null,2).slice(0,-2)+
    ',\n  "extended": [\n    '+extended.map(row=>JSON.stringify(row)).join(',\n    ')+'\n  ]\n}\n';
}
if(require.main===module){
  const output=compile();
  for(const [name,body] of [['catalogue.json',render(output.index)],['outliers.json',summary(output)]]){
    const target=join(__dirname,name);
    if(process.argv.includes('--write'))writeFileSync(target,body,'utf8');
    else assert(readFileSync(target,'utf8').replace(/\r\n/g,'\n')===body,name+' is stale');
  }
  const {readings,sizes,multiWindow,orderedIdsSha256}=output.report;
  console.log({readings,sizes,multiWindow,orderedIdsSha256});
}
