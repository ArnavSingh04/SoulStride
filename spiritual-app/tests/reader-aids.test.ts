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
  a.deepEqual(ids,corpus.prayers[0].lineIds.slice(0,30));
  const rows=ids.map(id=>[id,lineById(id)!.original]);
  a.equal(createHash('sha256').update(JSON.stringify(rows)).digest('hex'),'bf448fcbb9a7a41bd9ca8f49c450c81701cf058013411083f8a50acf3bdedc26');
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
