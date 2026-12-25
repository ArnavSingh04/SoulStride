// Corpus coverage proof for Follow Live. Deterministic text only: this is not
// microphone recognition and never counts towards it. It checks that every
// canonical occurrence is indexed, adjacent and linked to the Reader, and that
// written fragments from all 1,430 Angs retrieve their own occurrence.
import {pageText} from '../sources/pages';
import {lineById} from '../sources/reader';
import {locate} from '../mobile/reading';
import {encodeCorpus,rowsFromPages,LiveCorpus,type SourceRow} from '../shared/live/corpus';
import {Matcher} from '../shared/live/matcher';
import {Tracker} from '../shared/live/tracker';
import {gurmukhiKey,queryKey,romanKey,consonantKey} from '../shared/live/phonetic';
import {corpus as reader} from '../sources';

export type Coverage=ReturnType<typeof coverage>;
// Small deterministic generator so every run uses the same edits.
function rng(seed:number){return ()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296}}
const swaps:Record<string,string>={'ਕ':'ਖ','ਖ':'ਕ','ਗ':'ਘ','ਤ':'ਟ','ਦ':'ਧ','ਪ':'ਫ','ਬ':'ਭ','ਸ':'ਸ਼','ਨ':'ਣ','ਾ':'','ੀ':'ਿ','ੂ':'ੁ','ੇ':'ੈ','ੋ':'ੌ','ੰ':'ਂ'};
// Recogniser-like damage: confusable letters, dropped vowel signs, merged or split words.
export function damage(text:string,rate:number,random:()=>number){
  let out='';
  for(const ch of text){
    const r=random();
    if(r<rate&&swaps[ch]!==undefined)out+=swaps[ch];
    else if(r<rate*1.3&&ch===' ')out+='';
    else if(r<rate*1.4&&/[ਕ-ਹ]/.test(ch))out+=ch+' ';
    else out+=ch;
  }
  return out;
}
const words=(s:string)=>s.replace(/[॥।੦-੯0-9]/g,' ').split(/\s+/).filter(Boolean);

export function coverage(options:{stride?:number;quick?:boolean}={}){
  const stride=options.stride??1;
  const opts=options;
  const rows:SourceRow[]=rowsFromPages(pageText);
  const asset=encodeCorpus(rows);
  const live=new LiveCorpus(JSON.parse(JSON.stringify(asset)));
  const built=performance.now();
  const matcher=new Matcher(live);
  const buildMs=performance.now()-built;
  const result={
    occurrences:live.count,angs:0,uniqueIds:0,idMismatch:0,adjacencyChecked:0,adjacencyBroken:0,crossAng:0,
    groupsContiguous:true,groups:live.groupCodes.length,sections:live.sectionCodes.length,
    readerLinked:0,readerMismatch:[] as string[],keyMismatch:0,located:0,
    assetBytes:JSON.stringify(asset).length,indexBytes:matcher.bytes,buildMs:Math.round(buildMs),
    distinct:{trials:0,exact:0,tiedWithTrue:0,angsCovered:0,angsWithFragment:0,misses:[] as string[]},
    crossLine:{trials:0,exact:0},
    roman:{trials:0,exact:0},
    nearMiss:{trials:0,exact:0,inTop3:0},
    repetition:{trials:0,exact:0},
    ambiguous:{groups:0,tiedAtTop:0,trackerLocks:0,adjacentCopyLocks:0,disambiguated:0,wrongLocks:0,disambiguationTrials:0},
    outOfCorpus:{sequences:0,falseLocks:0,tentativeShown:0,observations:0},
    searchMs:{median:0,p95:0}
  };
  // 1. IDs, order, Angs and adjacency against the Reader's own rows.
  const ids=new Set<string>();
  rows.sort((a,b)=>a.order-b.order).forEach((row,i)=>{
    if(live.id(i)!==row.id)result.idMismatch++;
    ids.add(live.id(i)!);
    if(live.ang(i)!==row.ang||gurmukhiKey(row.original)!==live.keys[i])result.keyMismatch++;
    if(i+1<rows.length){
      result.adjacencyChecked++;
      if(live.id(i+1)!==rows[i+1].id||rows[i+1].order!==row.order+1)result.adjacencyBroken++;
      if(live.ang(i+1)===live.ang(i)+1)result.crossAng++;
      else if(live.ang(i+1)!==live.ang(i))result.adjacencyBroken++;
    }
  });
  result.uniqueIds=ids.size;
  result.angs=new Set(rows.map(r=>r.ang)).size;
  const seen=new Set<string>();
  for(let g=0;g<live.groupCodes.length;g++){
    if(seen.has(live.groupCodes[g]))result.groupsContiguous=false;
    seen.add(live.groupCodes[g]);
  }
  // 2. Exact source link: the Reader resolves every indexed ID to the same canonical line.
  for(let i=0;i<live.count;i+=stride){
    const id=live.id(i)!,line=lineById(id);
    if(line&&line.id===id&&line.ang===live.ang(i)&&line.groupId===live.groupCodes[live.group[i]]&&
       gurmukhiKey(line.original)===live.keys[i])result.readerLinked++;
    else if(result.readerMismatch.length<5)result.readerMismatch.push(id);
    if(i%97===0&&locate(id,true)?.id===id)result.located++;
  }
  // 3. Distinct fragments from every Ang: a mid-line start and an unknown position.
  const counts=new Map<string,number>();
  for(const k of live.keys)counts.set(k,(counts.get(k)??0)+1);
  const times:number[]=[];
  const timed=(key:string)=>{const t=performance.now();const r=matcher.searchKey(key,12);times.push(performance.now()-t);return r};
  const random=rng(1430);
  for(let a=1;a<=1430;a++){
    const first=live.asset.angStart[a-1],end=live.asset.angStart[a];
    const options:number[]=[];
    for(let i=first;i<end;i++){
      if(counts.get(live.keys[i])===1&&consonantKey(live.keys[i]).length>=12&&words(rows[i].original).length>=4)options.push(i);
    }
    if(!options.length)continue;
    result.distinct.angsWithFragment++;
    let covered=false;
    const picks=(opts.quick?[options[Math.floor(options.length/2)]]:
      [options[0],options[Math.floor(options.length/2)],options[options.length-1]]).filter((v,i,x)=>x.indexOf(v)===i);
    for(const i of picks){
      const w=words(rows[i].original);
      const fragment=w.slice(1).join(' '); // join after the first word
      const found=timed(queryKey(fragment));
      result.distinct.trials++;
      if(found[0]?.line===i){result.distinct.exact++;covered=true}
      // Without its first word the fragment can equal another line: an honest tie, not a hit.
      else if(found.some(c=>c.line===i&&c.score===found[0].score))result.distinct.tiedWithTrue++;
      else if(result.distinct.misses.length<12)result.distinct.misses.push(live.id(i)!);
      // A heard phrase that runs from the end of this line into the next.
      if(i+1<live.count&&consonantKey(live.keys[i+1]).length>=8){
        const next=words(rows[i+1].original);
        const span=w.slice(Math.floor(w.length/2)).join(' ')+' '+next.slice(0,Math.ceil(next.length/2)).join(' ');
        result.crossLine.trials++;
        if(timed(queryKey(span))[0]?.line===i+1)result.crossLine.exact++;
      }
      // The same line typed or recognised in Roman.
      const roman=lineById(live.id(i)!)?.roman;
      if(roman){
        result.roman.trials++;
        const r=matcher.searchKey(romanKey(roman),3);
        if(r[0]?.line===i)result.roman.exact++;
      }
      // Near misses: recogniser-like damage on a mid-line fragment.
      const damaged=damage(fragment,0.15,random);
      result.nearMiss.trials++;
      const near=timed(queryKey(damaged));
      if(near[0]?.line===i)result.nearMiss.exact++;
      if(near.slice(0,3).some(c=>c.line===i))result.nearMiss.inTop3++;
      // Repetition and stretched syllables, as in kirtan.
      // A sung half-line, then the full line with a doubled word and a stretched vowel.
      const half=w.slice(0,Math.ceil(w.length/2)).join(' ');
      const repeated=half+' '+w.map((x,k)=>k===1?x+' '+x:k===2?x.replace(/ਾ/g,'ਾਾ'):x).join(' ');
      result.repetition.trials++;
      if(timed(queryKey(repeated))[0]?.line===i)result.repetition.exact++;
    }
    if(covered)result.distinct.angsCovered++;
  }
  // 4. Ambiguous controls: identical text at several places never locks, and the
  // following distinct line chooses the right copy.
  const groups=new Map<string,number[]>();
  live.keys.forEach((k,i)=>{if(counts.get(k)!>1&&consonantKey(k).length>=8)groups.set(k,[...(groups.get(k)??[]),i])});
  let g=0;
  for(const [key,places] of groups){
    if(opts.quick&&g++%3)continue;
    result.ambiguous.groups++;
    const top=matcher.searchKey(key,12);
    if(top.length>1&&top[0].score===top[1].score&&places.includes(top[0].line)&&places.includes(top[1].line))
      result.ambiguous.tiedAtTop++;
    const tracker=new Tracker(matcher);
    let locked=false;
    for(let n=0;n<3;n++)if(tracker.observe(key).state==='locked')locked=true;
    // Two copies a line or two apart in one shabad are the same place on screen.
    const adjacentCopies=places.every(p=>live.group[p]===live.group[places[0]]&&Math.abs(p-places[0])<=3);
    if(locked&&adjacentCopies)result.ambiguous.adjacentCopyLocks++;
    else if(locked)result.ambiguous.trackerLocks++;
    // Disambiguate with the next line where it differs between copies.
    const target=places[0];
    const next=target+1;
    if(next<live.count&&counts.get(live.keys[next])===1&&consonantKey(live.keys[next]).length>=10&&
       live.group[next]===live.group[target]){
      result.ambiguous.disambiguationTrials++;
      const s=tracker.observe(live.keys[next]);
      const s2=s.state==='locked'?s:tracker.observe(live.keys[next]);
      if(s2.state==='locked'&&s2.line===next)result.ambiguous.disambiguated++;
      else if(s2.state==='locked'&&!(live.group[s2.line]===live.group[next]&&Math.abs(s2.line-next)<=3))result.ambiguous.wrongLocks++;
    }
  }
  // 5. Out of corpus: Sri Dasam Granth and Ardas sequences (not SGGS), generic
  // simran, conversation and English. None may lock an SGGS place.
  const sequences:string[][]=[];
  for(const prayer of reader.prayers.filter(p=>['jaap-sahib','tav-prasad-savaiye','chaupai-sahib','ardas'].includes(p.id))){
    const lines=prayer.lineIds.map(id=>lineById(id)!).filter(l=>!l.ang);
    for(let s=0;s+4<=lines.length;s+=opts.quick?16:4)sequences.push(lines.slice(s,s+4).map(l=>l.original));
  }
  sequences.push(['ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ','ਵਾਹਿਗੁਰੂ ਵਾਹਿਗੁਰੂ','ਸਤਿਨਾਮ ਸ੍ਰੀ ਵਾਹਿਗੁਰੂ','ਸਤਿਨਾਮ ਸ੍ਰੀ ਵਾਹਿਗੁਰੂ','ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖਾਲਸਾ ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫਤਿਹ']);
  sequences.push(['ਬੋਲੇ ਸੋ ਨਿਹਾਲ ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ','ਧੰਨ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਮਹਾਰਾਜ','ਸੰਗਤ ਜੀ ਹੁਣ ਅਸੀਂ ਅਗਲਾ ਸ਼ਬਦ ਸਰਵਣ ਕਰਾਂਗੇ','ਅੱਜ ਲੰਗਰ ਦੋ ਵਜੇ ਵਰਤਾਇਆ ਜਾਵੇਗਾ']);
  sequences.push(['what time does the langar start','please keep your phones on silent','thank you everyone for coming','the next kirtan will begin shortly']);
  sequences.push(['','','','','']);
  for(const seq of sequences){
    result.outOfCorpus.sequences++;
    const tracker=new Tracker(matcher);
    let locked=false,shown=false;
    for(const text of seq){
      result.outOfCorpus.observations++;
      const s=tracker.observe(queryKey(text));
      if(s.state==='locked')locked=true;
      if(s.state==='tentative'&&s.tentative?.places===1)shown=true;
    }
    if(locked)result.outOfCorpus.falseLocks++;
    if(shown)result.outOfCorpus.tentativeShown++;
  }
  times.sort((a,b)=>a-b);
  result.searchMs={median:Math.round(times[times.length>>1]*10)/10,p95:Math.round(times[Math.ceil(times.length*.95)-1]*10)/10};
  return result;
}

if(process.argv[1]?.endsWith('coverage.ts')){
  const r=coverage({stride:Number(process.argv[2]??1)});
  console.log(JSON.stringify(r,null,1));
}
