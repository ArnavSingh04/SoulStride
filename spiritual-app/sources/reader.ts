import type { Line, Passage } from '../shared/v1';
import { corpus, prayerLines, sourceSections, unpack, type SourceLine } from './index';
import { pageText, searchPreview } from './pages';
import { sectionTitle } from './titles';
import { prayerCatalog } from './prayers';

// Hold a few expanded pages around the active reading position. The rest remain
// compact UTF-8 source assets until first accessed.
const cache = new Map<number,SourceLine[]>();
export function getAng(ang:number):SourceLine[] {
  const found=cache.get(ang);
  if(found) return found;
  const data=pageText(ang);
  if(!data) return [];
  const lines=data.split('\n').map(unpack);
  if(cache.size>=10) cache.delete(cache.keys().next().value!);
  cache.set(ang,lines);
  return lines;
}

export function lineById(id:string):SourceLine|undefined {
  const known=prayerLines.get(id);
  if(known) return known;
  const loc=/^sg\.(\d{1,4})\.[A-Z0-9]+$/.exec(id);
  return loc?getAng(Number(loc[1])).find(l=>l.id===id)??searchPreview(id):undefined;
}

export const compositions:Passage[]=[
  ...corpus.prayers,
  ...Object.entries(sourceSections).filter(([id])=>id!=='1DSA').map(([id,[name,first,last]])=>{
    const title = String(name);
    let ids:string[]|undefined;
    return {
      id:'section.'+id,
      title:sectionTitle(id,title),
      get lineIds():string[] {
        if(!ids){
          ids=[];
          for(let a=Number(first);a<=Number(last);a++){
            for(const row of pageText(a).split('\n')){
              const [lineId,,,section]=row.split('\t',4);
              if(section===id) ids.push(lineId);
            }
          }
        }
        return ids;
      }
    };
  })
];

export function getPassage(lineId:string):Passage|undefined {
  const selected=lineById(lineId);
  if(!selected) return undefined;
  if(lineId.startsWith('jp.')) return corpus.passages.find(p=>p.lineIds.includes(lineId));
  const sameGroup=(l?:SourceLine)=>l?.groupId===selected.groupId;
  let group:SourceLine[];
  if(selected.ang){
    let first=selected.ang;
    let last=first;
    while(first>1 && sameGroup(getAng(first)[0]) && getAng(first-1).some(sameGroup)) first--;
    while(last<1430 && getAng(last+1).some(sameGroup)) last++;
    group=[];
    for(let a=first;a<=last;a++) group.push(...getAng(a).filter(sameGroup));
  }else{
    // Only the referenced Dasam and Panthic portions are in this reader.
    group=Array.from(prayerLines.values()).filter(sameGroup);
  }
  if(!group.length)return;
  const title=group[0].original;
  return {id:'group.'+selected.groupId,lineIds:group.map(l=>l.id),title:{en:title,hi:title,pa:title}};
}

// Search-only equivalences. Never apply these to the reading layer.
export function searchKey(raw:string):string {
  const text=raw.toLowerCase().normalize('NFC')
    .replace(/[\u200c\u200d\ufe00॥।.,;:|()'"’–\-]/g,'')
    .replace(/\s+/g,' ').trim();
  if(!/[a-z]/.test(text)||/[\u0900-\u097f\u0a00-\u0a7f]/.test(text)) return text;
  return text.replace(/ /g,'')
    .replace(/w/g,'v').replace(/aa+/g,'a').replace(/ee+/g,'i').replace(/oo+/g,'u')
    .replace(/ai/g,'e').replace(/ik[ou]n?kar/g,'ikoankar').replace(/vaheguru/g,'vahiguru');
}

const aliases=new Map<string,string[]>(prayerCatalog.map(p=>[p.id,p.aliases.map(searchKey)]));
export function nameMatches(item:Pick<Passage,'id'|'title'>,raw:string,exact=false){
  const q=searchKey(raw);
  if(!q)return !exact;
  const names=[...Object.values(item.title).map(searchKey),...(aliases.get(item.id)??[])];
  return names.some(key=>exact?key===q:key.includes(q));
}

const otherSources=Array.from(prayerLines.values()).filter(l=>!l.ang);
function matches(line:Line,q:string):boolean {
  return [line.original,line.roman,line.devanagari].some(t=>t && searchKey(t).includes(q));
}

export function searchLines(query:string,limit=30):Line[] {
  const q=searchKey(query);
  if(!q || !Number.isFinite(limit) || limit<1) return [];
  const results:Line[]=[];
  // Scan blocks, not expanded objects. Use the literal page as a cheap guard for
  // native script searches and preserve every distinct occurrence in source order.
  const roman=/[a-z]/.test(q);
  const words=q.split(' ');
  for(let a=1;a<=1430;a++){
    const page=pageText(a);
    if(!page||(a>8&&!roman&&!words.every(w=>page.includes(w)))) continue;
    for(const row of page.split('\n')){
      const values=row.split('\t');
      if(roman ? values[11].includes(q) || (a<=8 && matches(unpack(row),q))
               : values[8].includes(q) || values[10].includes(q) || matches(unpack(row),q)){
        results.push(unpack(row));
        if(results.length>=limit) return results;
      }
    }
  }
  for(const line of otherSources){
    if(matches(line,q)) results.push(line);
    if(results.length>=limit) break;
  }
  return results;
}
