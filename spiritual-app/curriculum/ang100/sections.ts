import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import type {Localized} from '../../shared/v1';
import {sourceSections} from '../../sources';
import {getAng} from '../../sources/reader';
import {authorName,sectionTitle} from '../../sources/titles';

// Build-only. Navigation labels for the Siree Raag and Raag Maajh review
// units, derived from the source headings. A genre named in a heading
// (ashtapadi, pahare, chhant, vanjara, vaar) continues until another one is
// named, as in the source's own running numbers: Ang 71's Mahalla 1 Ghar 3
// closes ‘॥੨੪॥੧॥’ and Ang 73's Mahalla 5 closes ‘॥੨॥੨੯॥’, the 28th and 29th
// ashtapadis. Bhagat bani follows its authors. Raag Maajh here is chaupade.
// Each label keeps one ‘ · ’ divider so merged chapters and search still work.
export type PlanUnit={group:string;code:string;strand:'siree'|'maajh';section:string;first:string;last:string;
  ang:[number,number];order:[number,number];count:number;author:string;
  writers:{author:string;from:string;to:string;count:number}[];rahau:number[];numbered:number[];headings:number[];
  reviewSplit:boolean;context:string[];kind:'rewrite'|'new';prior:string[];primary:string};
export type Plan={schema:1;through:{group:string;last:string;order:number;next:string};
  totals:Record<string,unknown>;units:PlanUnit[]};
export function loadPlan(root=join(__dirname,'..','..')):Plan{
  return JSON.parse(readFileSync(join(root,'curriculum/ang100/plan.json'),'utf8'));
}
export type Genre='shabad'|'ashtapadi'|'pahare'|'chhant'|'vanjara'|'vaar'|'bhagat';
export const genres:Record<Genre,Localized>={
  shabad:{en:'Shabad',hi:'शबद',pa:'ਸ਼ਬਦ'},
  ashtapadi:{en:'Ashtapadi',hi:'असटपदी',pa:'ਅਸਟਪਦੀ'},
  pahare:{en:'Pahare',hi:'पहरे',pa:'ਪਹਰੇ'},
  chhant:{en:'Chhant',hi:'छंत',pa:'ਛੰਤ'},
  vanjara:{en:'Vanjara',hi:'वणजारा',pa:'ਵਣਜਾਰਾ'},
  vaar:{en:'Vaar',hi:'वार',pa:'ਵਾਰ'},
  bhagat:{en:'Bhagat bani',hi:'भगत बाणी',pa:'ਭਗਤ ਬਾਣੀ'},
};
const words={pauri:{en:'pauri',hi:'पौड़ी',pa:'ਪਉੜੀ'},salok:{en:'salok',hi:'सलोक',pa:'ਸਲੋਕ'},
  dakhna:{en:'dakhna',hi:'डखणा',pa:'ਡਖਣਾ'},stanza:{en:'stanza',hi:'पद',pa:'ਪਦ'}};
const langs=['en','hi','pa'] as const;
export type Section={group:string;raag:Localized;genre:Genre;title:Localized;author:string};
function headings(u:PlanUnit){
  const ids=new Set<string>(),lines:ReturnType<typeof getAng>=[];
  for(let a=u.ang[0];a<=u.ang[1];a++)for(const l of getAng(a))if(l.order>=u.order[0]&&l.order<=u.order[1]&&!ids.has(l.id)){
    ids.add(l.id);lines.push(l);
  }
  lines.sort((a,b)=>a.order-b.order);
  return u.headings.map(i=>lines[i-1].original);
}
export function sections(plan:Plan=loadPlan()):Map<string,Section>{
  const out=new Map<string,Section>();
  let genre:Genre='shabad',strand='';
  const count=new Map<string,number>();
  let pauri=0,salok=0,chhant=0,stanza=0,dakhna=0;
  const next=(key:string)=>{const n=(count.get(key)??0)+1;count.set(key,n);return n};
  for(const u of plan.units){
    const sectionId=u.strand==='maajh'?'2QFW':'Y3BC';
    if(u.strand!==strand){strand=u.strand;genre='shabad';count.clear();}
    const raag=sectionTitle(sectionId,String(sourceSections[sectionId][0]));
    const heads=headings(u),text=heads.join(' ');
    if(u.author.startsWith('Bhagat '))genre='bhagat';
    else if(text.includes('ਅਸਟਪਦੀਆ'))genre='ashtapadi';
    else if(text.includes('ਪਹਰੇ'))genre='pahare';
    else if(/ਛੰਤ|ਡਖਣਾ/u.test(text))genre='chhant';
    else if(text.includes('ਵਣਜਾਰਾ'))genre='vanjara';
    else if(text.includes(' ਕੀ ਵਾਰ '))genre='vaar';
    const name=(lang:typeof langs[number])=>authorName(u.author,lang);
    let label:(lang:typeof langs[number])=>string;
    if(genre==='vaar'){
      const isPauri=heads.some(h=>h.startsWith('ਪਉੜੀ'));
      if(isPauri){pauri++;salok=0;}else salok++;
      const at=pauri+(isPauri?0:1),k=salok;
      label=lang=>genres.vaar[lang]+' '+words.pauri[lang]+' '+at+(isPauri?'':', '+words.salok[lang]+' '+k)+', '+name(lang);
    }else if(genre==='chhant'){
      if(/^ਸਿਰੀਰਾਗ/u.test(heads[0]??'')){chhant++;stanza=0;dakhna=0;}
      const isDakhna=heads.at(-1)?.startsWith('ਡਖਣਾ'),n=isDakhna?++dakhna:++stanza,c=chhant;
      const part=heads.length===1&&/^ਸਿਰੀਰਾਗ/u.test(heads[0])?undefined:isDakhna?words.dakhna:words.stanza;
      label=lang=>genres.chhant[lang]+' '+c+(part?', '+part[lang]+' '+n:'')+', '+name(lang);
    }else if(genre==='vanjara'){
      label=lang=>genres.vanjara[lang]+', '+name(lang);
    }else{
      const n=next(genre);
      label=lang=>genres[genre][lang]+' '+n+', '+name(lang);
    }
    const title=Object.fromEntries(langs.map(l=>[l,raag[l]+' · '+label(l)])) as Localized;
    if(langs.some(l=>title[l].split(' · ').length!==2||title[l].includes(' / ')))throw Error('Unusable chapter '+u.group);
    out.set(u.group,{group:u.group,raag,genre,title,author:u.author});
  }
  return out;
}
