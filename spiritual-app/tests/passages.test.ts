import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {corpus} from '../sources';
import {pageText} from '../sources/pages';
import {getPassage,lineById} from '../sources/reader';
import {compile,render,summary} from '../sources/passages/build';
import {readingAtOrder,readingById,readings} from '../mobile/passages';
import {angKey,validateAngs,windowWidth,type CourseManifest,type Seed} from '../shared/v2';

const sha=(s:string)=>createHash('sha256').update(s).digest('hex');
const file=(name:string)=>readFileSync(name,'utf8');
const units=readings();

test('catalogue reproduces without a service or clock and the report is current',()=>{
  const output=compile();
  assert.equal(render(output.index)===file('sources/passages/catalogue.json').replace(/\r\n/g,'\n'),true);
  assert.equal(summary(output)===file('sources/passages/outliers.json').replace(/\r\n/g,'\n'),true);
  const {baseline,orderedIdsSha256}=output.report;
  assert.deepEqual(baseline,{groups:5550,multiAng:1120,multiWindow:91,over24:411,longest:399});
  assert.equal(orderedIdsSha256,'8427af169a7cbee9ad55afcbf3920dd914910ce615a60e6b74489053b1e5db76');
});

test('all membership ranges match the 2.12.0 manifest and every 2.9.0 seed Ang object',()=>{
  const hosted=file('curriculum/editions/2.12.0/manifest.json');
  assert.equal(sha(hosted),'5de78766a83ffc8cd607aec8074526a80b97f59bac1f15a87db6fb33865745c4');
  const manifest:CourseManifest=JSON.parse(hosted),seed:Seed=JSON.parse(file('dist/v2/seed.json'));
  assert.equal(seed.digest,'5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a');
  assert.equal(sha(JSON.stringify(seed.manifest)),seed.digest);
  assert.equal(manifest.catalog.length,301);
  const ids:string[]=[],angs:number[]=[],source=new Map<string,{order:number;original:string}>();
  for(let start=1;start<=1430;start+=windowWidth){
    const key=angKey(start),object=manifest.chunks[key];
    assert.deepEqual(object,seed.manifest.chunks[key]);
    const bytes=file('dist/v2/objects/'+object.sha256+'.json');
    assert.equal(sha(bytes),object.sha256);
    assert.equal(Buffer.byteLength(bytes),object.bytes);
    const block=validateAngs(JSON.parse(bytes),start);
    for(let a=start;a<=Math.min(1430,start+11);a++){
      assert(block.pages[a]===pageText(a));
      if(a<=13)assert(seed.pages[a]===block.pages[a]);
      for(const row of block.pages[a].split('\n')){
        const [id,,,,,seq,ang,,original]=row.split('\t');
        assert.equal(Number(seq),ids.length+1);
        assert.equal(Number(ang),a);
        ids.push(id);angs.push(a);source.set(id,{order:ids.length,original});
      }
    }
  }
  assert.equal(ids.length,60555);
  assert.equal(source.size,60555);
  assert.equal(new Set(angs).size,1430);
  assert.equal(units.length,5471);
  const found:string[]=[],sections=new Map<string,number>();
  let prior='';
  for(const u of units){
    assert.equal(u.start,found.length+1);
    assert.equal(u.first,ids[u.start-1]);assert.equal(u.last,ids[u.end-1]);
    assert.equal(u.ang,angs[u.start-1]);assert.equal(u.endAng,angs[u.end-1]);
    assert.equal(readingById(u.id),u);
    assert(u.end>=u.start);
    if(u.section!==prior){
      assert(!sections.has(u.section));
      assert.equal(u.section,'s.'+u.first);
      prior=u.section;
    }
    sections.set(u.section,(sections.get(u.section)??0)+1);
    assert(source.get(u.opening)!.order<=u.start);
    for(const id of u.rahao)assert.match(source.get(id)!.original,/॥ ਰਹਾਉ/u);
    const labels=[u.chapter,u.title,...u.anchors.map(a=>a.title)];
    for(const t of labels){
      assert.match(t.en,/[A-Za-z]/);assert.match(t.hi,/[\u0900-\u097f]/u);assert.match(t.pa,/[\u0a00-\u0a7f]/u);
      assert(!/[#\ufffd]/u.test(t.en+t.hi+t.pa));
    }
    let here=u.start-1;
    for(const a of u.anchors){
      const p=source.get(a.id)!.order;
      assert(p>here&&p<=u.end);
      here=p;
    }
    for(let order=u.start;order<=u.end;order++){
      assert.equal(readingAtOrder(order),u);
      found.push(ids[order-1]);
    }
  }
  assert(Math.max(...sections.values())<=12);
  assert.equal(new Set(units.map(u=>u.composition)).size,51);
  assert(Buffer.from(JSON.stringify(found)).equals(Buffer.from(JSON.stringify(ids))));
  for(const n of [NaN,Infinity,-1,0,1.5,60556])assert.equal(readingAtOrder(n),undefined);
  assert.equal(readingById('japji.28'),undefined);
});

test('Suniai and Mannai retain each six-line Pauri and the recurring closing couplets',()=>{
  for(const [n,start] of [[8,61],[12,85]]){
    const u=readingAtOrder(start)!;
    assert.equal(u.end,start+23);
    assert.deepEqual(u.anchors.map(a=>a.title.en),[0,1,2,3].map(i=>'Pauri '+(n+i)));
    const members=u.parents.map(id=>corpus.passages.find(p=>p.id===id)!);
    assert.deepEqual(u.anchors.map(a=>a.id),members.map(p=>p.lineIds[0]));
    for(const p of members)assert.equal(p.lineIds.length,6);
    assert.deepEqual(members.flatMap(p=>p.lineIds),Array.from({length:24},(_,i)=>'jp.'+String(start+i).padStart(3,'0')));
  }
  assert.deepEqual([units[0].first,units[0].last],['jp.001','jp.004']);
  const sun=readingAtOrder(67)!;
  assert.deepEqual([sun.first,sun.last,sun.ang,sun.endAng],['jp.061','jp.084',2,3]);
  assert.deepEqual(sun.anchors.map(a=>a.id),['jp.061','jp.067','jp.073','jp.079']);
  assert.equal(readingAtOrder(385)!.first,'jp.379');
  assert.equal(readingAtOrder(386)!.first,'sg.8.9ANB');
});

test('long groups preserve complete numbered stanzas and explicit parent and refrain context',()=>{
  for(const [id,n] of [['TNM',54],['6X5',67],['TUY',40]] as const){
    const parts=units.filter(u=>u.parents.includes('group.'+id));
    const parent=getPassage(parts[0].first)!;
    assert.equal(parent.id,'group.'+id);
    const anchors=parts.flatMap(u=>u.anchors).filter(a=>a.title.en!=='Rahao');
    assert.equal(anchors.length,n);
    assert.equal(parts.at(-1)!.last,parent.lineIds.at(-1));
    for(const unit of parts){
      assert.equal(unit.opening,parent.lineIds[0]);
      assert.match(lineById(unit.last)!.original,/॥[੦-੯]+॥$/u);
      if(id==='TNM')assert.deepEqual(unit.rahao,['sg.930.SX5K']);
    }
    if(id==='TUY')assert.deepEqual(parent.lineIds,corpus.prayers.find(p=>p.id==='anand-sahib')!.lineIds);
    if(id==='TNM')assert.equal(anchors[1].id,'sg.930.FTHH');
  }
  const final=units.at(-1)!;
  assert.deepEqual([final.first,final.last,final.end],['sg.1430.UC77','sg.1430.CUSP',60555]);
  assert.equal(final.author,''); // Raagmala has no supplied byline.
});

test('misattached headings, duplicate shabads and scripture landmarks remain addressable',()=>{
  for(const id of ['sg.434.QKH1','sg.870.MRU2','sg.926.4B1H','sg.990.8H18','sg.1193.T7NB',
    'sg.829.NEKY','sg.1230.5AWP','sg.1230.E1D5','sg.1230.GJXW','sg.1401.2MYC',
    'sg.345.PE7P','sg.374.4ZQX','sg.431.4T5B','sg.432.L1PN','sg.487.8SPE','sg.718.EDMT','sg.1321.12TV']){
    const unit=readingAtOrder(lineById(id)!.order)!;
    assert.equal(unit.first,id);assert(unit.end>unit.start);
  }
  assert.deepEqual(units.filter(u=>u.end===u.start).map(u=>u.first),['sg.1253.B8PD']);
  assert.equal(readingAtOrder(lineById('sg.1179.LV8T')!.order)!.first,'sg.1179.JU12');
  assert.equal(readingAtOrder(4040)!.last,'sg.101.HQW4');
  assert.deepEqual(readingAtOrder(4040)!.parents,['group.8Q6']);
  assert.equal(readingAtOrder(4041)!.first,'sg.101.V15C');
  const ang473=lineById('sg.473.E46Q')!;
  assert.match(ang473.roman!,/^jit mukh sadaa saalaaheeai/);
  const reading=readingAtOrder(ang473.order)!;
  assert.deepEqual(reading.parents,['group.RBL']);
  assert.equal(reading.ang,473);assert.match(reading.title.en,/Salok/);
});
