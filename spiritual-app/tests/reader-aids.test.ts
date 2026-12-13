import {strict as a} from 'node:assert';
import {createHash} from 'node:crypto';
import {test} from 'node:test';
import {corpus} from '../sources';
import {lineById} from '../sources/reader';
import {enrich} from '../sources/aids';
import repairs from '../sources/aids/repairs.json';
import japji from '../sources/aids/japji.json';
import {locales} from '../shared/v1';

test('companion repairs match the exact occurrence and never affect originals',()=>{
  let roman=0,deva=0;
  for(const [id,[original,r,d]] of Object.entries(repairs)){
    const line=lineById(id)!;
    a.equal(original,line.original);
    const next=enrich({...line,roman:r?undefined:line.roman,devanagari:d?undefined:line.devanagari});
    if(r){a.equal(next.roman,r);roman++}
    if(d){a.equal(next.devanagari,d);deva++}
    a.equal(line.original,next.original);
    a.equal(line.id,next.id);
    a.deepEqual(next,enrich(next));
  }
  a.deepEqual([roman,deva],[40,137]);
  const dasam=corpus.lines.filter(l=>l.id.startsWith('dg.'));
  a.equal(dasam.length,912);
  for(const line of dasam){
    const next=enrich(line);
    a.ok(next.roman&&next.devanagari);
    a.doesNotMatch(next.roman+next.devanagari,/[\u0a00-\u0a7f]/);
  }
  const first=enrich(lineById('jp.001')!);
  a.match(first.original,/^ੴ /);
  a.match(first.devanagari!,/^इक ओंकार /);
});

test('notes are bound to the source projection, aligned across languages, and separate from translations',()=>{
  const ids=Object.keys(japji);
  a.deepEqual(ids,corpus.prayers[0].lineIds);
  const rows=ids.map(id=>[id,lineById(id)!.original]);
  a.equal(createHash('sha256').update(JSON.stringify(rows)).digest('hex'),'0632b145bf09acdf358ae3d8f29a3a266ceed94c9f26eadf9983d2a518a6243a');
  for(const id of ids){
    const line=lineById(id)!;
    const next=enrich(line);
    a.equal(next.id,id);
    a.equal(next.original,line.original);
    a.deepEqual(next.translations,line.translations);
    for(const l of locales){
      const layer=next.meanings?.[l];
      a.equal(layer?.edition,'ss-reading-aids-1',id);
      a.ok(layer?.attribution&&layer.text&&layer.text===layer.text.trim(),id);
      a.match(layer.text,l==='en'?/[A-Za-z]/:l==='hi'?/[\u0900-\u0963]/:/[\u0a00-\u0a7f]/,id);
      if(l!=='pa')a.doesNotMatch(layer.text,/[\u0a00-\u0a7f]/,id);
    }
  }
});

test('each Japji refrain is aligned independently, including repetitions at Ang boundaries',()=>{
  const sections=[
    [47,52],[48,53],[65,71,77,83],[66,72,78,84],[86,351],[89,95,101,107],[90,96,102,108],
    [129,141,168],[130,142,154,169],[131,143,155,170],[132,144,156,171],
    [293,298,304,310],[294,299,305,311]
  ];
  for(const section of sections){
    const lines=section.map(n=>enrich(lineById('jp.'+String(n).padStart(3,'0'))!));
    a.equal(new Set(lines.map(line=>line.id)).size,section.length);
    a.equal(new Set(lines.map(line=>line.original.replace(/[੦-੯]+॥$/,''))).size,1);
    a.equal(new Set(lines.map(line=>JSON.stringify(line.meanings))).size,1);
  }
});

test('app layers agree with the pinned per-prayer and full-source coverage',async()=>{
  const {coverage}=await import('../sources/aids/verify');
  const {readFileSync}=await import('node:fs');
  const expected=JSON.parse(readFileSync('sources/aids/coverage.json','utf8'));
  const report=coverage();
  a.deepEqual(report,expected);
  a.equal(report.SGGS.roman,60555);
  a.equal(report.SGGS.devanagari,60555);
  a.deepEqual(report.SGGS.translations,{en:1,hi:0,pa:0});
  a.equal(report.selectedDasam.roman,912);
  a.equal(report.selectedDasam.devanagari,912);
  a.equal(report.firstHundred.unmapped[0]?.start??4041,report.firstHundred.meanings.en+1);
});

test('Rehras keeps its exact selected sources including Anand 1–5 and 40',()=>{
  const prayer=corpus.prayers.find(p=>p.id==='rehraas-sahib')!;
  const lines=prayer.lineIds.map(id=>enrich(lineById(id)!));
  a.equal(lines.filter(l=>l.ang).length,228);
  a.equal(lines.filter(l=>!l.ang).length,111);
  a.deepEqual([lines[298].ang,lines[299].ang,lines[305].ang],[917,922,1429]);
  a.match(lines[304].original,/॥੪੦॥੧॥$/);
  for(const l of locales){
    a.equal(lines.filter(line=>line.meanings?.[l]?.text).length,339);
    a.equal(lines.filter(line=>line.translations?.[l]).length,0);
    a.equal(lines[288].meanings?.[l]?.text,lines[293].meanings?.[l]?.text);
  }
});

test('Jaap binds every heading, salutation and closing verse to its own Dasam occurrence',async()=>{
  const {default:jaap}=await import('../sources/aids/jaap.json');
  const ids=corpus.prayers.find(p=>p.id==='jaap-sahib')!.lineIds;
  a.equal(ids.length,801);
  a.deepEqual(Object.keys(jaap),ids);
  const lines=ids.map(id=>enrich(lineById(id)!));
  a.ok(lines.every(line=>line.id.startsWith('dg.')&&!line.ang));
  a.match(lines[800].original,/॥੧੯੯॥$/);
  for(const l of locales){
    a.equal(lines.filter(line=>line.meanings?.[l]?.text).length,801);
    a.equal(lines.filter(line=>line.translations?.[l]).length,0);
    for(const repeats of [[11,739,789],[336,641],[441,449,463],[442,450,464],[508,585],[709,713,717]]){
      a.equal(new Set(repeats.map(n=>lines[n-1].id)).size,repeats.length);
      a.equal(new Set(repeats.map(n=>lines[n-1].meanings?.[l]?.text)).size,1);
    }
  }
});

test('Sukhmani notes follow the ordered prayer across 35 Angs and distinct section headings',async()=>{
  const {catalog}=await import('../sources/aids/catalog');
  const ids=corpus.prayers.find(p=>p.id==='sukhmani-sahib')!.lineIds;
  a.equal(ids.length,2027);
  const lines=ids.map(id=>enrich(lineById(id)!));
  a.equal(new Set(lines.map(line=>line.ang)).size,35);
  const sections=lines.map((v,i)=>v.original==='ਸਲੋਕੁ ॥'?i:-1).filter(i=>i>=0);
  a.equal(sections.length,24);
  const segmentEnds=[342,681,1019,1355,1691,2027];
  let start=0;
  for(const [i,end] of segmentEnds.entries()){
    const part=catalog['sukhmani'+(i+1)];
    a.equal(end,sections[(i+1)*4]??2027);
    a.deepEqual(Object.keys(part),ids.slice(start,end));
    for(const lang of locales){
      a.equal(lines.slice(start,end).filter(line=>line.meanings?.[lang]?.text).length,end-start);
    }
    start=end;
  }
  a.match(lines[18].original,/ਸੁਖਮਨੀ/);
  a.match(lines[19].original,/ਰਹਾਉ/);
  a.match(lines[2026].original,/॥੮॥੨੪॥$/);
});
