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
  a.equal(dasam.length,965);
  const ardas=corpus.lines.filter(l=>l.id.startsWith('ar.'));
  a.equal(ardas.length,17);
  for(const line of [...dasam,...ardas]){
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
  a.equal(report.selectedDasam.roman,965);
  a.equal(report.selectedDasam.devanagari,965);
  a.deepEqual(report.firstHundred.unmapped,[]);
  a.deepEqual(report.firstHundred.meanings,{en:4040,hi:4040,pa:4040});
  a.deepEqual(report.selectedDasam.meanings,{en:965,hi:965,pa:965});
  a.deepEqual(report.panthicArdas.meanings,{en:17,hi:17,pa:17});
  a.equal(report.panthicArdas.roman,17);
  a.equal(report.panthicArdas.devanagari,17);
  for(const prayer of Object.values(report.prayers)){
    for(const lang of locales)a.equal(prayer.meanings[lang],prayer.total);
  }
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

test('opening SGGS notes follow the original order, authors, pauses and final cross-Ang group',async()=>{
  const {catalog,notes}=await import('../sources/aids/catalog');
  const {readFileSync}=await import('node:fs');
  const pages=[1,51,101].map(n=>JSON.parse(readFileSync('sources/data/ang-'+n+'.json','utf8')) as Record<string,string>);
  const first=pages.slice(0,2).flatMap(p=>Object.values(p).flatMap(s=>s.split('\n')));
  const next=pages[2]['101'].split('\n');
  const group=first.at(-1)!.split('\t')[2];
  const boundary=next.findIndex(row=>row.split('\t')[2]!==group);
  a.deepEqual([first.length,group,boundary],[4031,'8Q6',9]);
  const rows=[...first,...next.slice(0,boundary)].map(row=>row.split('\t'));
  const segments=['japji','soDar','soPurakh','sohila',...Array.from({length:11},(_,i)=>'siri'+(i+1))];
  a.deepEqual(segments.flatMap(k=>Object.keys(catalog[k])),rows.map(row=>row[0]));
  const names:Record<string,string[]>={
    '੧':['Nanak','नानक','ਨਾਨਕ'],'੨':['Angad','अंगद','ਅੰਗਦ'],'੩':['Amar','अमर','ਅਮਰ'],
    '੪':['Ram','राम','ਰਾਮ'],'੫':['Arjan','अर्जन','ਅਰਜਨ']
  };
  // The same spelling is a verb in these two lines, with the marked
  // refrain on a different line. Do not label them as standalone pauses.
  const verbs=new Set(['sg.30.XWFY','sg.46.MA41']);
  let headers=0,pauses=0;
  for(const [i,[id,,,,,ord,,,original]] of rows.entries()){
    a.equal(Number(ord),i+1,id);
    const [en,hi,pa]=notes[id];
    const author=original.match(/(?:ਮਃ|ਮਹਲਾ) ([੧-੫])/u)?.[1];
    if(author){
      headers++;
      for(const [col,name] of names[author].entries())a.ok(notes[id][col].includes(name),id);
    }
    const pause=original.includes('ਰਹਾਉ')&&!verbs.has(id);
    a.equal(/pause/i.test(en),pause,id);
    if(pause){
      pauses++;
      a.match(hi,/ठहर/u,id);
      a.match(pa,/ਠਹਿ/u,id);
    }
  }
  a.deepEqual([headers,pauses],[213,161]);
  for(const [one,two] of [[1320,2615],[1321,2616]]){
    const x=rows[one-1],y=rows[two-1];
    a.notEqual(x[0],y[0]);
    a.equal(x[8],y[8]);
    a.deepEqual(notes[x[0]],notes[y[0]]);
  }
});

test('the food citation, both saloks across the boundary and the last Ang have distinct reading aids',async()=>{
  const {catalog}=await import('../sources/aids/catalog');
  const {getAng}=await import('../sources/reader');
  for(const [notes,start,end,ang] of [[catalog.food,55325,55360,1289],[catalog.raagMaala,60494,60555,1429]] as const){
    const rows=[...getAng(ang),...getAng(ang+1)].filter(line=>line.order>=start&&line.order<=end);
    a.equal(rows.length,end-start+1);
    a.deepEqual(rows.map(l=>l.id),Object.keys(notes));
    for(const row of rows)for(const locale of locales){
      a.equal(row.meanings?.[locale]?.edition,'ss-reading-aids-1',row.id);
      a.equal(row.translations?.[locale],undefined,row.id);
    }
  }
  for(const [first,again] of [['QZS2','9TTL'],['MX1T','CQDE']]){
    const keys=[first,again].map(key=>'sg.1290.'+key);
    a.equal(lineById(keys[0])?.original,lineById(keys[1])?.original);
    a.deepEqual(catalog.food[keys[0]],catalog.food[keys[1]]);
  }
  a.match(lineById('sg.1289.7F9X')!.meanings!.en!.text,/meat/);
  a.match(lineById('sg.1430.CUSP')!.meanings!.en!.text,/forty-eight/);
});
