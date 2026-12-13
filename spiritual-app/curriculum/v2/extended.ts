import {corpus,sourceSections} from '../../sources';
import {getAng} from '../../sources/reader';
import {sectionTitle} from '../../sources/titles';
import type {Corpus, Passage} from '../../shared/v1';

// Only the authoring, QA and packaging processes load this file. Keep the v1
// corpus immutable, even where the new course and the prayer list overlap.
const lastAng=48;
const editions=new Map<number,Corpus>();
export function courseCorpus(through=lastAng):Corpus {
  if(!Number.isInteger(through)||through<13||through>1430)throw Error('Invalid course extent');
  const loaded=editions.get(through);
  if(loaded)return loaded;
  const extended:Corpus={...corpus,lines:[...corpus.lines],passages:[...corpus.passages]};
  const used=new Map(extended.lines.map(line=>[line.id,line]));
  const existing=new Set(extended.passages.map(p=>p.id));
  const numbers=new Map<string,number>();
  let current:Passage|undefined;
  for(let a=14;a<=through;a++) {
    for(const line of getAng(a)){
      const {sectionId,groupId,id}=line;
      const passage='group.'+groupId;
      if(current?.id!==passage){
        if(existing.has(passage))throw Error('Non-contiguous group '+passage);
        existing.add(passage);
        const n=(numbers.get(sectionId)??0)+1;
        numbers.set(sectionId,n);
        const title=sectionTitle(sectionId,String(sourceSections[sectionId][0]));
        current={id:passage,lineIds:[],title:{en:title.en+' · Shabad '+n,hi:title.hi+' · शबद '+n,pa:title.pa+' · ਸ਼ਬਦ '+n}};
        extended.passages.push(current);
      }
      current.lineIds.push(id);
      const prior=used.get(id);
      if(prior&&(prior.order!==line.order||prior.original!==line.original))throw Error('Occurrence drift '+id);
      if(!prior){extended.lines.push(line);used.set(id,line);}
    }
  }
  editions.set(through,extended);
  return extended;
}
