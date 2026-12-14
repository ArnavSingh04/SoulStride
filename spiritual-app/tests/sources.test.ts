import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { pilotLines } from '../shared/pilot';
import { eligible } from '../shared/v1';
import { corpus } from '../sources';
import { enrich } from '../sources/aids';
import rows from '../sources/pilot.json';
import rights from '../sources/rights.json';
import {compositions,getAng,getPassage,lineById,searchLines} from '../sources/reader';

test('pilot reproduces original Gurmukhi from the pinned prayer ordinals',()=>{
  const legacy=JSON.parse(readFileSync('data/prayers.json','utf8'));
  const japji=legacy.files.find((f:{filename:string})=>f.filename==='japji sahib.html').lines;
  const digest=createHash('sha256').update(JSON.stringify(rows)).digest('hex');
  assert.equal(digest,'1e80d783464c65e74076342aafcab084bbabb69dd41052d4ccd8a208ba54c5a1');
  for (const [order,ang,original] of rows as [number,number,string][]) {
    const line=corpus.lines.find(l=>l.id==='jp.'+String(order).padStart(3,'0'));
    assert.ok(line && eligible(line,corpus.editions));
    assert.equal(line.ang,ang);
    assert.equal(line.original,original);
    assert.equal(japji[order-1].punjabi_line,line.original);
  }
  for(const line of pilotLines) {
    const selected = lineById(line.id);
    assert.ok(selected);
    assert.deepEqual({...selected,...line},selected);
  }
});

test('identical refrains are separate occurrences, even across Ang boundaries',()=>{
  const byId=new Map(corpus.lines.map(line=>[line.id,line]));
  const a=byId.get('jp.293'), b=byId.get('jp.298');
  assert.ok(a && b);
  assert.equal(a.original,b.original);
  assert.deepEqual([a.ang,b.ang],[6,7]);
  const passage=corpus.passages.find(p=>p.id==='japji.29');
  assert.deepEqual(passage?.lineIds.map(id=>byId.get(id)?.ang),[6,6,6,7,7]);
  assert.ok(corpus.passages.find(p=>p.id==='japji.28')?.lineIds.includes('jp.292'));
});


test('Macauliffe is identified as a separate historical translation for a single occurrence',()=>{
  const translated=corpus.lines.filter(l=>l.translations);
  assert.deepEqual(translated.map(l=>l.id),['jp.292']);
  const layer=getAng(6).find(l=>l.id==='jp.292')?.translations?.en;
  assert.ok(layer);
  const book=corpus.editions.find(e=>e.id===layer.edition);
  assert.equal(book?.sha256,createHash('sha256').update(layer.text).digest('hex'));
  assert.equal(book?.rights.offline,'allowed');
  assert.equal(book?.name,layer.attribution);
  assert.ok(!translated[0].translations?.hi);
});

test('published source files are exactly the reviewed projection',()=>{
  const hash=createHash('sha256');
  for(const name of ['family',...Array.from({length:29},(_,i)=>'ang-'+(i*50+1))]){
    hash.update(readFileSync('sources/data/'+name+'.json','utf8').replace(/\r\n/g,'\n'));
  }
  assert.equal(hash.digest('hex'),'5d53634c2fb4e2d0b7785088c841217158e3d17520ce8262958f6cef4756f55f');
  const extra=readFileSync('sources/data/restored.json','utf8').replace(/\r\n/g,'\n');
  assert.equal(createHash('sha256').update(extra).digest('hex'),'1397f8976522b2a3046a73276438a35affa04d3f0996301f5dc61b68fd8bd819');
});

test('all 1430 Angs have unique ordered occurrences and known, eligible sources',()=>{
  let total=0,roman=0,devanagari=0;
  const seen=new Set<string>();
  for(let ang=1; ang<=1430;ang++){
    const block=getAng(ang);
    assert.ok(block.length);
    for(const line of block){
      assert.equal(line.ang,ang);
      assert.equal(line.order,++total);
      assert.ok(eligible(line,corpus.editions));
      assert.ok(!seen.has(line.id));
      seen.add(line.id);
      assert.match(line.original,/[\u0a01-\u0a75]/);
      assert.doesNotMatch(line.original,/[\uFFFD\u0000-\u001f]/);
      assert.equal(lineById(line.id)?.original,line.original);
      const served=enrich(line);
      if(served.roman) roman++;
      if(served.devanagari) devanagari++;
      assert.doesNotMatch((served.roman??'')+(served.devanagari??''),/[\u0a00-\u0a7f]/,line.id);
    }
  }
  assert.deepEqual([total,roman,devanagari],[60555,60555,60555]);
  assert.equal(lineById('sg.1336.JJSV')?.ang,1336);
  assert.equal(lineById('sg.1378.V41B')?.ang,1378);
  assert.equal(lineById('sg.1377.V41B'),undefined);
  assert.deepEqual(getAng(1431),[]);
  assert.deepEqual(getAng(0),[]);
  assert.equal(getPassage('invalid'),undefined);
});

test('ten complete paaths resolve by ID and retain mixed-source provenance',()=>{
  assert.deepEqual(corpus.prayers.map(p=>p.lineIds.length),[385,801,2027,339,210,27,103,103,54,43]);
  for(const p of corpus.prayers){
    assert.ok(p.complete && p.lineIds.every(id=>lineById(id)));
    assert.equal(new Set(p.lineIds).size,p.lineIds.length);
  }
  const [japji,jaap,sukhmani,rehraas]=corpus.prayers;
  const japjiPassages=corpus.passages.filter(p=>p.id.startsWith('japji.'));
  assert.deepEqual(japjiPassages.flatMap(p=>p.lineIds),japji.lineIds);
  assert.equal(japjiPassages.length,40);
  const door=corpus.passages.find(p=>p.id==='group.4CW')!;
  assert.deepEqual(door.lineIds,getPassage('sg.8.9ANB')!.lineIds);
  assert.equal(door.lineIds.at(-1),'sg.9.K69L');
  assert.ok(door.lineIds.every(id=>lineById(id)?.edition==='ss-sggs-1'));
  assert.ok(jaap.lineIds.every(id=>lineById(id)?.ang===undefined && id.startsWith('dg.')));
  const endings=jaap.lineIds.map(id=>lineById(id)?.original.match(/॥([੦-੯]+)॥$/)?.[1])
    .filter(Boolean).map(str=>Number(str!.replace(/[੦-੯]/g,d=>String(d.charCodeAt(0)-0x0a66))));
  assert.deepEqual(endings,Array.from({length:199},(_,i)=>i+1));
  assert.deepEqual(sukhmani.lineIds.slice(971,974),['sg.278.FF0M','sg.278.SEBD','sg.278.SC8Z']);
  assert.match(lineById(sukhmani.lineIds.at(-1)!)!.original,/੨੪॥/);
  assert.equal(rehraas.lineIds.filter(id=>id.startsWith('dg.')).length,111);
  assert.equal(compositions.length,60);
  for(const entry of compositions){
    assert.match(entry.title.hi,/[\u0900-\u097f]/);
    assert.match(entry.title.pa,/[\u0a00-\u0a7f]/);
  }
  assert.ok(compositions.find(c=>c.id==='section.C47D')?.lineIds.includes('sg.8.9ANB'));
  assert.equal(compositions.find(c=>c.id==='section.6EZX')?.lineIds.at(-1),'sg.1430.CUSP');
});

test('the public output excludes pending sources and carries the measured coverage gaps',()=>{
  const publishable=rights.assets.filter(a=>a.review==='verified'
    && a.status.slice(0,5).every(x=>x==='allowed'));
  assert.deepEqual(publishable.map(a=>a.id),['SSA2','DGDG','NTHB','gurmukhi-utils-3.2.2-output','macauliffe-1909-1']);
  const nthb=publishable.find(asset=>asset.id==='NTHB')!;
  assert.match(nthb.credit,/ARDS positions 11–27/);
  assert.equal(nthb.status[5],'unknown');
  const report=JSON.parse(readFileSync('sources/coverage.json','utf8'));
  assert.equal(Object.keys(report.angs).length,1430);
  assert.deepEqual(report.totals,[60555,60515,60425,1,0,0,55141,7989]);
  const witness=JSON.parse(readFileSync('sources/witness.json','utf8'));
  for(const n of [1,6,10,100,262,495,1430]){
    assert.equal(witness[n].ourCount,getAng(n).length);
    assert.equal(witness[n].referenceCount,witness[n].agreed+witness[n].exceptions.length);
  }
  const prayerWitness=JSON.parse(readFileSync('sources/prayer-witness.json','utf8'));
  const counts=[0,0,0];
  for(const n of [12,13,96,97,109,660,661,721,722,730,731,795,917,918,919,920,921,922]){
    const {ourCount,referenceCount,exceptions,agreed}=prayerWitness[n];
    assert.equal(ourCount,getAng(n).length,n.toString());
    assert.equal(referenceCount,agreed+exceptions.reduce((sum:number,[a,b]:number[])=>sum+b-a+1,0));
    counts[0]+=agreed;counts[1]+=referenceCount;counts[2]+=ourCount;
  }
  assert.deepEqual(counts,[645,661,659]);
});

test('reader opens the exact occurrence across Angs, scripts and common Roman spellings',()=>{
  const a=searchLines('ਆਦੇਸੁ ਤਿਸੈ',10);
  assert.deepEqual(a.map(l=>l.id),['jp.293','jp.298','jp.304','jp.310']);
  assert.deepEqual(a.map(l=>getPassage(l.id)?.id),['japji.28','japji.29','japji.30','japji.31']);
  for(const q of ['ਮਨਿ ਜੀਤੈ','मनि जीतै','man jeetai','man jitai','aa-ee panthee']){
    assert.equal(searchLines(q,1)[0].id,'jp.292');
  }
  assert.equal(searchLines('Ik Onkar',1)[0].id,'jp.001');
  assert.equal(searchLines('Satnam',1)[0].id,'jp.001');
  assert.ok(searchLines('Waheguru',1).length);
  assert.ok(getPassage('sg.1338.SA00')?.lineIds.includes('sg.1337.J7VY'));
  assert.deepEqual(searchLines('  ',4),[]);
  assert.deepEqual(searchLines('invalid search qzzz',4),[]);
});
