import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {locales} from '../shared/v1';
import {empty,parseState} from '../mobile/model';
import {adjacent,initialKey,locate,occurrence,remember,resume,sequence,lookup,bookmark,divisionStarts,fullTarget,japjiStart,lastAng,lastTarget,markedTarget,positionLabel,titleFor} from '../mobile/reading';
import {corpus} from '../sources';
import {record} from '../mobile/routine';
import {jumpTo,numericQuery,range} from '../mobile/reader/search';

import {atScroll,boundary,contextRows,eagerRows,extend,footerSpace,growTowards,initialBatch,initialRows,maxRows,measuredY,minRowHeight,openingEdges,placement,rowKey} from '../mobile/reader/window';
test('two reminders for the same prayer retain separate positions and reset independently',()=>{
  const prayer='sukhmani-sahib';
  const routine=['a','b'].map(id=>({id,prayer,hour:7,minute:0,weekdays:[1],remind:false}));
  let s=remember({...empty,routine},occurrence(prayer,2023,false,'a')!);
  s=remember(s,occurrence(prayer,1100,false,'b')!);
  a.equal(resume(s,prayer,false,'a')?.index,2023);
  a.equal(record(s,'a',new Date(2026,11,14)),s);
  s=record(s,'a',new Date(2026,11,13));
  a.equal(resume(s,prayer,false,'a')?.index,0);
  a.equal(resume(s,prayer,false,'b')?.index,1100);
});
test('Ang boundaries retain manual mode and previous opens the last occurrence',()=>{
  const final=sequence('ang:1')!.lineIds;
  const prev=adjacent(occurrence('ang:2',0,true)!,-1)!;
  a.equal(prev.id,final.at(-1));a.equal(prev.live,true);
  a.equal(adjacent(prev,1)?.seq,'ang:2');
  const page=adjacent(occurrence('ang:2',0)!,-1)!;
  a.equal(page.index,final.length-1);
  a.equal(adjacent(occurrence('ang:1',0)!,-1),undefined);
});
test('long reading resumes on the exact ordered occurrence, repeated lines keep unique locations',()=>{
  for(const prayer of corpus.prayers){
    for(const locale of locales)a.ok(prayer.title[locale]);
    const index=prayer.lineIds.length-2;
    const place=occurrence(prayer.id,index)!;
    const s=parseState(JSON.stringify(remember(empty,place)));
    a.deepEqual(resume(s,prayer.id),place);
  }
  a.equal(locate('jp.298')?.index,3);
  a.notEqual(locate('jp.293')?.seq,locate('jp.298')?.seq);
  a.ok(sequence('ang:1430')?.lineIds.length);
  a.equal(occurrence('ang:1',-1),undefined);
});
test('manual search returns candidates without inventing a citation',async()=>{
  a.equal(initialKey('ਆਈ ਪੰਥੀ ਸਗਲ ਜਮਾਤੀ ਮਨਿ ਜੀਤੈ ਜਗੁ ਜੀਤੁ ॥'),'ਆਪਸਜਮਜਜਜ');
  const hits=await lookup('ਆਪਸਜਮਜਜਜ',true,()=>false,1);
  a.equal(hits[0]?.id,'jp.292');
  a.equal((await lookup('apsjmjjj',true,()=>false,1))[0]?.id,'jp.292');
  a.equal((await lookup('hukam rajaaee chalanaa naanak',false,()=>false,1))[0]?.id,'jp.010');
  a.deepEqual(await lookup('this is not a quote',false,()=>false),[]);
});

test('every prayer can be traversed in either direction without losing, reordering or duplicating an occurrence',()=>{
  for(const prayer of corpus.prayers)for(const dir of [1,-1] as const){
    const start=dir===1?0:prayer.lineIds.length-1;
    let rows=initialRows(occurrence(prayer.id,start)!);
    let all=rows.map(r=>r.at.id);
    while(!boundary(dir===1?rows.at(-1)!:rows[0],dir)){
      const before=rows;
      rows=extend(rows,dir);
      a.notEqual(before,rows);
      a.ok(rows.length<=maxRows);
      a.equal(new Set(rows.map(r=>r.key)).size,rows.length);
      const added=rows.filter(r=>!before.some(o=>o.key===r.key)).map(r=>r.at.id);
      a.ok(added.length);
      if(dir===1)all.push(...added);
      else all=added.concat(all);
    }
    a.deepEqual(all,prayer.lineIds);
  }
});

test('a closing prayer line, an old source bookmark and a new sequence bookmark resume at the right occurrence',()=>{
  const p='japji-sahib';
  a.equal(japjiStart(0),0);
  a.equal(japjiStart(28),289);
  a.equal(japjiStart(39),378);
  a.equal(japjiStart(40),undefined);
  a.equal(divisionStarts('sukhmani-sahib').length,24);
  a.equal(divisionStarts('jaap-sahib').length,199);
  const t={...occurrence(p,297)!,offset:0.57};
  let s=parseState(JSON.stringify(remember({...empty,bookmarks:['jp.293']},t)));
  a.deepEqual(lastTarget(s),t);
  a.equal(positionLabel(t,'en'),'Pauri 29');
  a.equal(titleFor(t,'en'),'Japji Sahib');
  a.equal(fullTarget(markedTarget(s,'jp.293')!)?.index,292);
  s=bookmark(s,t);
  a.deepEqual(s.bookmarks,['jp.298','jp.293']);
  a.equal(markedTarget(s,t.id)?.index,297);
  a.equal(markedTarget(s,t.id)?.offset,0.57);
  a.equal(markedTarget(s,t.id)?.seq,p);
  s=bookmark(s,t);
  a.deepEqual(s.bookmarks,['jp.293']);
  const previous=remember(s,{...occurrence('ang:8',3)!,offset:0.125});
  a.deepEqual(lastAng(remember(previous,t)),lastTarget(previous));
  const rehras=occurrence('rehraas-sahib',12)!;
  a.equal(titleFor(rehras,'en'),'Rehras Sahib');
  a.equal(sequence(rehras.seq)?.title.en,'Rehras Sahib (S.)');
  a.equal(markedTarget(bookmark(s,rehras),rehras.id)?.seq,rehras.seq);
  a.equal(fullTarget(locate('jp.292')!)?.index,291);
});

test('variable heights, font reflow and page prepend keep measured location across 8 → 9 → 8 and final Ang',()=>{
  const old=occurrence('ang:8',sequence('ang:8')!.lineIds.length-1)!;
  const next=adjacent(old,1)!;
  a.equal(next.seq,'ang:9');
  a.deepEqual(adjacent(next,-1),old);
  const rows=initialRows(next),mapped=new Map(rows.map((r,i)=>[r.key,{y:i*(i+1)/2*10,height:(i+1)*10}]));
  const frame=mapped.get(rowKey(next))!;
  const current=atScroll(rows,mapped,frame.y+frame.height*0.35)!;
  a.equal(current.offset,0.35);
  a.equal(current.id,next.id);
  a.equal(measuredY({y:1202,height:200},current.offset),1272);
  const larger=extend(rows,-1);
  a.deepEqual(larger.slice(-rows.length).map(r=>r.key),rows.map(r=>r.key));
  const end=extend(initialRows(occurrence('ang:1430',0)!),1);
  a.equal(boundary(end.at(-1)!,1),true);
  a.equal(extend(end,1),end);
});

test('name-scoped phrase search never leaves its paath or returns stale hits',async()=>{
  const candidates=await lookup('aades',false,()=>false,30,'japji-sahib');
  a.ok(candidates.length>=4);
  a.ok(candidates.every(x=>x.id.startsWith('jp.')));
  a.deepEqual(await lookup('aades',false,()=>true,30,'japji-sahib'),[]);
  a.deepEqual(await lookup('aades',false,()=>false,30,'unknown'),[]);
});

test('jumps honour each paath, a second scheduled occurrence and the 1–1430 SGGS range',()=>{
  const scheduled=occurrence('japji-sahib',0,false,'evening');
  const pauri=jumpTo(scheduled,'division',28)?.target;
  a.equal(pauri?.id,'jp.290');
  a.equal(pauri?.occurrence,'evening');
  a.equal(jumpTo(scheduled,'division',39),undefined);
  a.equal(jumpTo(scheduled,'line',385)?.target?.id,'jp.385');
  a.equal(jumpTo(scheduled,'line',386),undefined);
  a.equal(jumpTo(scheduled,'ang',6),undefined);
  a.equal(jumpTo(undefined,'ang',1430)?.ang,1430);
  a.equal(jumpTo(undefined,'ang',1431),undefined);
  a.equal(jumpTo(undefined,'ang',0),undefined);
  a.equal(jumpTo(occurrence('sukhmani-sahib',0),'division',24)?.target?.index,1943);
  a.equal(jumpTo(occurrence('jaap-sahib',0),'division',200),undefined);
  a.deepEqual(numericQuery('ਪਉੜੀ ੨੮','line'),{mode:'division',n:28});
  a.deepEqual(numericQuery('अंग १४३०','ang'),{mode:'ang',n:1430});
  a.deepEqual(numericQuery('Line 292','division'),{mode:'line',n:292});
  a.equal(range(scheduled,'division','hi'),'पौड़ी 1–38');
  a.equal(range(undefined,'ang','pa'),'ਅੰਗ 1–1430');
});
test('all 2,858 bidirectional SGGS Ang transitions preserve occurrence order',()=>{
  for(let a1=1;a1<1430;a1++){
    const seq='ang:'+a1;
    const last=occurrence(seq,sequence(seq)!.lineIds.length-1)!;
    const next=adjacent(last,1)!;
    a.equal(next.seq,'ang:'+(a1+1));
    a.equal(next.index,0);
    a.deepEqual(adjacent(next,-1),last);
  }
});

test('an Android non-user seek to a short final section cannot start a prepend loop',()=>{
  for(const prayer of corpus.prayers){
    const point=occurrence(prayer.id,prayer.id==='japji-sahib'?japjiStart(39)!:prayer.lineIds.length-1)!;
    const initial=initialRows(point);
    a.equal(initial[contextRows].at.id,point.id);
    a.ok(contextRows<eagerRows);
    const height=524,y=6*89,content=y+height;
    a.equal(growTowards(0,y,height,content,false),undefined);
    a.equal(growTowards(y,0,height,content,false),undefined);
    a.equal(growTowards(y,y,height,content,true),undefined);
    a.equal(growTowards(y,y+10,height,content+10,true),1);
    a.equal(growTowards(y,y-10,height,content,true),-1);
    const grown=extend(initial,-1);
    a.ok(grown.length-initial.length<eagerRows);
    a.equal(grown.at(-1)?.key,initial.at(-1)?.key);
  }
});

test('short Android rows wait for enough measured content to restore the top line and fraction',()=>{
  const viewport=522;
  // 110 compact Sukhmani case. 12 preceding rows and six remaining
  // rows could not hold a full viewport from the requested position.
  const frame={y:12*52,height:52},fraction=0.175;
  a.equal(placement(frame,fraction,viewport,18*52),undefined);
  const top=measuredY(frame,fraction);
  a.equal(Math.round(top-(18*52-viewport)),219);
  const batch=initialBatch(12,640);
  a.equal(placement(frame,fraction,viewport,batch*52),top);
  a.equal(placement(undefined,fraction,viewport,batch*52),undefined);
  for(const height of [320,522,840,1024,1280]){
    for(const earlier of [0,4,12])for(const offset of [0,0.2,0.9999]){
      const count=initialBatch(earlier,height);
      const small={y:earlier*minRowHeight,height:minRowHeight};
      a.equal(placement(small,offset,height,count*minRowHeight),measuredY(small,offset));
    }
  }
});

test('a last-line seek survives keyboard dismissal and an earlier, smaller footer',()=>{
  const last={y:891.5,height:82},keyboardOpen=259,full=522;
  for(const offset of [0,0.41,0.9999]){
    const small=last.y+last.height+footerSpace(keyboardOpen,last.height,offset);
    const big=last.y+last.height+footerSpace(full,last.height,offset);
    a.equal(placement(last,offset,keyboardOpen,small),measuredY(last,offset));
    a.equal(placement(last,offset,full,small),undefined);
    a.equal(placement(last,offset,full,big),measuredY(last,offset));
    a.equal(placement(last,offset,full,big-0.5),measuredY(last,offset));
  }
});

test('cached Ang edges warm once per side without treating a paath ending as a hole',()=>{
  const end=occurrence('ang:13',sequence('ang:13')!.lineIds.length-1)!;
  const rows=initialRows(end);
  const cut=rows.slice(0,contextRows+1);
  const edge=openingEdges(cut,end,640);
  a.equal(edge.after,rowKey(end));a.equal(edge.before,undefined);
  const little=openingEdges(cut.slice(-1),end,640);
  a.equal(little.before,rowKey(end));a.equal(little.after,rowKey(end));
  const complete=openingEdges(rows,end,640);
  a.equal(complete.before,undefined);a.equal(complete.after,undefined);
  for(const place of [occurrence('ang:1',0)!,occurrence('ang:1430',sequence('ang:1430')!.lineIds.length-1)!,
    occurrence('sukhmani-sahib',2026)!,occurrence('japji-sahib',378)!]){
    const opening=openingEdges(initialRows(place),place,640);
    a.equal(opening.before,undefined);a.equal(opening.after,undefined);
  }
});
