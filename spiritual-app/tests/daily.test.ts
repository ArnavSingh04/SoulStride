import {strict as a} from 'node:assert';
import {createHash} from 'node:crypto';
import {test} from 'node:test';
import {locales} from '../shared/v1';
import {prayerLines} from '../sources';
import {authorName} from '../sources/titles';
import {dailySelections} from '../mobile/daily-selections';
import {dailyReading,dailySelection,dailyTarget} from '../mobile/daily';
import {preset,readable,resolveLayers} from '../mobile/layers';
import {empty,parseState,localDay} from '../mobile/model';
import {dayCaption,wallClock} from '../mobile/calendar';
import {angLabel,fullTarget,occurrence,remember,sequence} from '../mobile/reading';

const date=(i:number,hour=0)=>new Date(2026,11,14+i,hour);
const gum=/[\u0a00-\u0a7f]/u;
const hindi=/[\u0900-\u0963\u0966-\u097f]/u;

test('each complete daily unit is bound to reviewed, consecutive, offline occurrences with a verified Ang and author',()=>{
  const original=dailySelections.map((entry,i)=>{
    const [first,...rest]=entry.ids;
    const at=dailyTarget(first)!;
    a.equal(at.id,first);
    a.equal(at.seq,entry.prayer);
    a.deepEqual(fullTarget(at),at);
    a.deepEqual(sequence(at.seq)!.lineIds.slice(at.index,at.index+entry.ids.length),entry.ids);
    for(const second of rest)a.equal(dailyTarget(second),undefined);
    const rows=entry.ids.map(id=>prayerLines.get(id)!);
    a.equal(new Set(rows.map(x=>x.groupId)).size,1);
    a.equal(new Set(rows.map(x=>x.author)).size,1);
    a.equal(new Set(rows.map(x=>x.ang)).size,1);
    a.equal(dailySelection(date(i)),entry);
    return rows.map(line=>{
      a.equal(line.review,'verified');
      a.ok(line.ang&&line.ang>=1&&line.ang<=1430);
      a.match(line.author,/^Guru .+ Ji$/u);
      a.doesNotMatch(line.original,/^(?:ਰਾਗੁ |ਮਹਲਾ |ਸਲੋਕੁ |ਅਸਟਪਦੀ |ੴ)|ਮਹਲਾ [੦-੯]/u);
      return [line.id,line.rawId,line.groupId,line.original,line.author,line.ang];
    });
  });
  a.equal(original.length,31);
  const all=original.flat();
  a.equal(all.length,38);
  a.equal(new Set(all.map(row=>row[0])).size,38);
  a.equal(new Set(all.map(row=>row[4])).size,4);
  a.equal(new Set(all.map(row=>row[5])).size,26);
  a.equal(new Set(dailySelections.map(e=>e.prayer)).size,6);
  a.equal(createHash('sha256').update(JSON.stringify(original)).digest('hex'),
    'a41c96f06d873972d8836707e33b401bec8e7dfb5c22aed79dd722a85d4a5455');
  for(const id of ['jp.001','unknown','dg.PXES','ar.TQAC'])a.equal(dailyTarget(id),undefined);
});

test('selection follows the local calendar across midnight, leap days, DST, year changes and the cycle boundary',()=>{
  for(let i=-500;i<1200;i++){
    const atMidnight=dailySelection(date(i));
    a.equal(dailySelection(new Date(2026,11,14+i,23,59,59,999)),atMidnight);
    a.equal(dailySelection(date(i+31,16)),atMidnight);
    a.notEqual(dailySelection(date(i+1)).ids[0],atMidnight.ids[0]);
    a.notEqual(dailySelection(date(i+1)).prayer,atMidnight.prayer);
  }
  a.equal(new Set(Array.from({length:31},(_,n)=>dailySelection(date(n)).ids[0])).size,31);
  a.equal(dailyReading(new Date(NaN),empty),undefined);
  const changed=remember(empty,occurrence('jaap-sahib',421)!);
  for(const locale of locales){
    const s=parseState(JSON.stringify({...changed,locale,...preset(locale)}));
    a.equal(dailyReading(date(0,23),s)?.id,'sg.13.215J');
    a.deepEqual(s.positions,changed.positions);
  }
});

test('every selection has an accessible reading and reflection in each language across all valid layer choices',()=>{
  for(const language of locales){
    a.equal(new Set(dailySelections.map(v=>v.meaning[language])).size,dailySelections.length);
    a.equal(new Set(dailySelections.map(v=>v.reflection[language])).size,dailySelections.length);
  }
  for(const [i,entry] of dailySelections.entries()){
    const first=prayerLines.get(entry.ids[0])!;
    for(const language of locales){
      const text=entry.meaning[language]+' '+entry.reflection[language];
      a.ok(entry.meaning[language].length<=105&&entry.reflection[language].length<=160);
      a.doesNotMatch(text,/[\u0000-\u001f\uFFFD]|Hukamnama|XP/i);
      if(language!=='pa')a.doesNotMatch(text,gum);
      if(language!=='hi')a.doesNotMatch(text,hindi);
      if(language!=='en')a.doesNotMatch(text,/[a-z]/i);
      for(const locale of locales)for(let mask=1;mask<32;mask++){
        const s={...empty,locale,language,size:32,companion:21,
          original:!!(mask&1),roman:!!(mask&2),script:!!(mask&4),meaning:!!(mask&8),translation:!!(mask&16)};
        a.ok(readable(s));
        const item=dailyReading(date(i),s)!;
        const lang=language==='pa'&&!s.original&&locale!=='pa'?locale:language;
        const layers=resolveLayers(first,{...s,language:lang});
        const visible=layers[0];
        a.equal(item.id,entry.ids[0]);
        a.equal(item.lead.kind,visible.kind);
        a.equal(item.lead.size,visible.size);
        a.ok(item.lead.text.startsWith(visible.text));
        a.equal(item.credit,authorName(first.author,locale)+' · '+angLabel(first.ang!,locale));
        a.equal(item.meaning,visible.kind==='meaning'?undefined:entry.meaning[lang]);
        a.equal(item.reflection,entry.reflection[lang]);
        a.equal(item.fallback,undefined);
        const all=[item.lead,...item.extra];
        a.equal(all.filter(v=>v.kind==='original').length,s.original?1:0);
        for(const layer of all){
          const parts=entry.ids.map(id=>resolveLayers(prayerLines.get(id)!,{...s,language:lang}).find(l=>l.kind===layer.kind)!.text);
          a.equal(layer.text,layer.kind==='fallback'?parts[0]:parts.join(layer.kind==='meaning'?' ':'\n'));
          if(layer.kind==='translation'){
            if(item.id==='jp.292'&&lang==='en')a.match(layer.attribution!,/Macauliffe/);
            else a.match(layer.attribution!,/SoulStride/);
          }
        }
        if(!s.original&&locale!=='pa')a.doesNotMatch(JSON.stringify(item),gum);
      }
    }
  }
});

test('a warm process uses the current phone offset without moving the event instant',()=>{
  const same=new Date('2026-12-14T09:17:00.000Z');
  const sydney=wallClock(same,660),pago=wallClock(same,-660);
  a.equal(localDay(sydney),'2026-12-14');
  a.equal(localDay(pago),'2026-12-13');
  a.equal(sydney.getHours(),20);
  a.equal(pago.getHours(),22);
  a.equal(sydney.getMinutes(),17);
  a.match(dayCaption(pago,'en'),/Sunday.*13 December/);
  a.match(dayCaption(sydney,'en'),/Monday.*14 December/);
  a.equal(dailySelection(sydney),dailySelections[0]);
  a.equal(dailySelection(pago),dailySelections.at(-1));
  a.equal(dailySelection(wallClock(same,660)),dailySelection(sydney));
  a.equal(localDay(wallClock(new Date('2026-12-31T10:03:00Z'),840)),'2027-01-01');
  a.equal(wallClock(same,345).getMinutes(),2);
  a.equal(wallClock(same,NaN).getTime(),same.getTime());
  wallClock(same).setDate(11);
  a.equal(same.toISOString(),'2026-12-14T09:17:00.000Z');
});
