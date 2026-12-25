import type {Locale,Localized} from '../shared/v1';
import type {Entry} from '../shared/v2';

// A compact table of contents for a long learning path. Compositions come
// from the catalogue's strands in course order. Each composition is split
// into sections derived from the chapter labels, so a new strand or chapter
// published by the course (for example Raag Maajh, or Siree Raag sub-parts)
// appears without an app update. A long run of numbered units is divided
// into short ranges so nobody faces a wall of a hundred Pauri buttons.
const divider=' · ',join=' / ';
export type Unit={strand:string;section:string;unit:string;name:string;from?:number;to?:number};
export type Section={key:string;title:string;rows:number[]};
export type Composition={strand:string;title:string;rows:number[];sections:Section[]};

const digits=(v:string)=>Number(v.replace(/[०-९੦-੯]/g,d=>String(d.charCodeAt(0)-(d<'੦'?0x966:0xa66))));
const numbered=/^(.*?)[\s\u00a0]*([0-9०-९੦-੯]+)$/u;
export function unitOf(e:Entry,lang:Locale):Unit{
  const label=e.chapter?.[lang]||e.chapter?.en||e.id;
  const parts=label.split(divider).map(p=>p.trim()).filter(Boolean);
  const strand=parts[0]??label;
  const rest=parts.slice(1);
  const unit=rest.at(-1)??strand;
  // ‘Pauri 10 / Pauri 11’ joins merged parts. Siree Raag and Raag Maajh
  // name the author after a comma: ‘Ashtapadi 3, Guru Nanak Dev Ji’ or
  // ‘Chhant 2, stanza 3, Guru Ram Das Ji’. The leading part is the unit.
  const pieces=unit.split(join).map(p=>p.split(',')[0].trim());
  const first=pieces[0].match(numbered),last=pieces.at(-1)!.match(numbered);
  const name=first?first[1]:pieces[0];
  // A future edition may label sections explicitly. Accept it when present.
  const given=(e as Entry&{section?:Localized}).section?.[lang];
  const section=given||(rest.length>1?rest.slice(0,-1).join(divider):name);
  return {strand,section,unit,name,from:first?digits(first[2]):undefined,to:last?digits(last[2]):undefined};
}
function range(units:Unit[]){
  const a=units[0],b=units.at(-1)!;
  const head=a.section!==a.name?a.section+divider:'';
  if(a.from===undefined||b.to===undefined)return head+a.name;
  return head+a.name+' '+(a.from===b.to?a.from:a.from+'–'+b.to);
}
// `rows` are indexes into the given path. Order within a composition follows
// the course order, so the familiar first story keeps its place in Japji.
export function outline(path:Entry[],lang:Locale,chunk=10):Composition[]{
  const byStrand=new Map<string,number[]>();
  const sorted=path.map((_,i)=>i).sort((a,b)=>(path[a].order??a)-(path[b].order??b)||a-b);
  for(const i of sorted){
    const key=path[i].strand||'other';
    if(!byStrand.has(key))byStrand.set(key,[]);
    byStrand.get(key)!.push(i);
  }
  return [...byStrand.entries()].map(([strand,rows])=>{
    const units=rows.map(i=>unitOf(path[i],lang));
    const runs:number[][]=[];
    units.forEach((u,k)=>{
      const prev=runs.at(-1);
      if(prev&&units[prev[0]].section===u.section&&units[prev[0]].name===u.name&&u.from!==undefined&&units[prev.at(-1)!].from!==undefined)prev.push(k);
      else runs.push([k]);
    });
    const sections:Section[]=[];
    for(const run of runs){
      // Split only long runs into even ranges. Never divide two lessons
      // on the same Pauri or Shabad between ranges.
      const count=run.length<=chunk+2?1:Math.ceil(run.length/chunk);
      const size=Math.ceil(run.length/count);
      const parts:number[][]=[[]];
      for(const k of run){
        const part=parts.at(-1)!,prev=part.at(-1);
        if(part.length>=size&&prev!==undefined&&units[prev].to!==units[k].from)parts.push([k]);
        else part.push(k);
      }
      for(const part of parts){
        sections.push({key:strand+'/'+path[rows[part[0]]].id,title:part.length===1?units[part[0]].unit:range(part.map(k=>units[k])),rows:part.map(k=>rows[k])});
      }
    }
    return {strand,title:units[0].strand,rows,sections};
  });
}
export function locate(tree:Composition[],row:number){
  for(const c of tree)for(const s of c.sections)if(s.rows.includes(row))return {composition:c,section:s};
}
