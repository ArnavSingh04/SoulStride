import {strict as a} from 'node:assert';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {locales} from '../shared/v1';
import {getAng,lineById} from '../sources/reader';
import {blocks} from '../sources/study/blocks';
import coverage from '../sources/study/coverage.json';
import {resolveLayers} from '../mobile/layers';
import {empty} from '../mobile/model';
import {readingAtOrder} from '../mobile/passages';
import {passageWindow} from '../mobile/reader/passageWindow';

test('sg.473.E46Q has independent translation-only and meaning-only readings across all languages',async()=>{
  const l=lineById('sg.473.E46Q')!;
  a.equal(l.original,'ਜਿਤੁ ਮੁਖਿ ਸਦਾ ਸਾਲਾਹੀਐ ਭਾਗਾ ਰਤੀ ਚਾਰਿ ॥');
  a.match(l.roman!,/^jit mukh sadaa saalaaheeai/i);
  a.equal(l.ang,473);
  const u=readingAtOrder(l.order)!;
  const rows=await passageWindow(u);
  a.equal(rows[l.order-u.start].line.id,l.id);
  for(const locale of locales)for(const language of locales){
    const s={...empty,locale,language,original:false,script:false,roman:false};
    const translation=resolveLayers(l,{...s,translation:true,meaning:false});
    const meaning=resolveLayers(l,{...s,translation:false,meaning:true});
    a.deepEqual(translation.map(v=>v.kind),['translation']);
    a.deepEqual(meaning.map(v=>v.kind),['meaning']);
    a.match(translation[0].text,{en:/praise/,hi:/स्तुति/,pa:/ਸਿਫ਼ਤ/}[language]);
    a.match(meaning[0].text,{en:/woman/,hi:/स्त्री/,pa:/ਔਰਤ/}[language]);
    a.notEqual(translation[0].text,meaning[0].text);
    a.deepEqual(resolveLayers(rows[l.order-u.start].line,{...s,translation:true,meaning:true}),[...translation,{...meaning[0],size:s.companion}]);
  }
});
test('all 60,555 occurrence IDs have script coverage and measured text for each layer without script substitution',()=>{
  const totals=[0,0,0,0,0,0],ids=new Set<string>();
  for(const [k,load] of Object.entries(blocks)){
    const hash=createHash('sha256').update(JSON.stringify(load())).digest('hex');
    a.equal(hash,(coverage.packHashes as Record<string,string>)[k],k);
  }
  const digits=(s:string)=>s.normalize('NFKC').replace(/[੦-੯]/g,c=>String(c.charCodeAt(0)-0xa66))
    .replace(/[०-९]/g,c=>String(c.charCodeAt(0)-0x966)).replace(/\D/g,'');
  for(let ang=1;ang<=1430;ang++)for(const l of getAng(ang)){
    a.equal(l.order,ids.size+1);ids.add(l.id);
    const scripts=resolveLayers(l,{...empty,original:true,script:true,meaning:false});
    a.equal(scripts.length,3,l.id);
    a.equal(scripts[0].text,l.original);
    for(const aid of scripts.slice(1)){
      a.doesNotMatch(aid.text,/[ਁ-ੴ�]/u,l.id);
      a.equal(digits(aid.text),digits(l.original),l.id);
    }
    for(const [i,language] of (['en','hi','pa'] as const).entries()){
      const pair=[];
      for(const [j,kind] of (['translation','meaning'] as const).entries()){
        const layers=resolveLayers(l,{...empty,locale:'en',language,roman:false,meaning:j===1,translation:j===0});
        a.equal(layers.length,1,l.id);
        const v=layers[0];
        if(v.kind==='fallback')continue;
        a.equal(v.kind,kind);
        a.ok(v.attribution?.trim());a.ok(v.text.trim()&&v.text!==l.original,l.id);
        a.match(v.text,{en:/[a-z]/i,hi:/[ऀ-ॿ]/,pa:/[ਁ-ੴ]/}[language],l.id);
        a.doesNotMatch(v.text,/�|TODO|placeholder/i,l.id);
        pair.push(v.text);
        totals[i*2+j]++;
      }
      if(pair.length===2)a.notEqual(pair[0],pair[1],l.id);
    }
  }
  a.equal(ids.size,60555);
  a.deepEqual(totals,coverage.totals);
  a.equal(createHash('sha256').update([...ids].join('\n')).digest('hex'),coverage.orderedIds);
  for(const id of ['jp.061','jp.084','sg.101.V15C','sg.473.E46Q','sg.929.Z32D','sg.1430.CUSP']){
    for(const language of locales){
      const selected=resolveLayers(lineById(id)!,{...empty,roman:false,language,translation:true});
      a.deepEqual(selected.map(v=>v.kind),['translation','meaning'],id);
    }
  }
});
