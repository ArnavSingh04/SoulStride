import {strict as a} from 'node:assert';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {locales,type Line,type Layer} from '../../shared/v1';
import {pilotLines} from '../../shared/pilot';
import {corpus,unpack} from '../index';
import {catalog,notes} from './catalog';
import {enrich} from './index';

const digest=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const count=(lines:Line[],include:(line:Line)=>unknown)=>lines.filter(include).length;

function describe(lines:Line[]){
  const unmapped:{start:number;end:number;first:string;last:string}[]=[];
  for(let i=0;i<lines.length;i++){
    if(notes[lines[i].id])continue;
    const start=i;
    while(i+1<lines.length&&!notes[lines[i+1].id])i++;
    unmapped.push({start:start+1,end:i+1,first:lines[start].id,last:lines[i].id});
  }
  return {
    total:lines.length,
    original:count(lines,l=>l.original),
    roman:count(lines,l=>l.roman),
    devanagari:count(lines,l=>l.devanagari),
    translations:Object.fromEntries(locales.map(k=>[k,count(lines,l=>l.translations?.[k]?.text)])),
    meanings:Object.fromEntries(locales.map(k=>[k,count(lines,l=>l.meanings?.[k]?.text)])),
    sourceSha256:digest(lines.map(l=>[l.id,l.original])),
    unmapped
  };
}

// Read immutable projection files for a complete scan without the app's
// proximity cache, network connection, active release or a sign-in.
export function coverage(){
  const sggs:Line[]=[];
  for(let from=1;from<=1430;from+=50){
    const block=JSON.parse(readFileSync('sources/data/ang-'+from+'.json','utf8'));
    for(let ang=from;ang<from+50&&ang<=1430;ang++){
      for(const row of (block[ang] as string).split('\n'))sggs.push(enrich(unpack(row)));
    }
  }
  const family=new Map(corpus.lines.map(line=>[line.id,enrich(line)]));
  const dasam=[...family.values()].filter(line=>line.id.startsWith('dg.'));
  const panthic=[...family.values()].filter(line=>line.id.startsWith('ar.'));
  a.deepEqual([sggs.length,dasam.length,panthic.length],[60555,965,17]);
  const byId=new Map([...sggs,...dasam,...panthic].map(line=>[line.id,line]));
  a.equal(byId.size,61537);
  // The five pre-existing pilot readings end with a full stop. Every other
  // Roman companion marks every double danda with a single ASCII pipe.
  const pilot=new Set(pilotLines.map(l=>l.id));
  for(const line of byId.values()){
    if(pilot.has(line.id))continue;
    a.equal(line.original.split('॥').length,line.roman?.split('|').length,line.id);
    a.equal(line.original.split('।').length,line.roman?.split('।').length,line.id);
    a.doesNotMatch(line.roman!,/\|\||[\u0A00-\u0A7F]/u,line.id);
  }
  for(const [id,line] of family){
    const primary=byId.get(id)!;
    a.equal(primary.original,line.original,id);
    a.deepEqual(primary.meanings,line.meanings,id);
  }
  const aligned=new Set<string>();
  const segments=Object.entries(catalog).map(([key,entries])=>{
    const originals=Object.entries(entries).map(([id,texts])=>{
      a.ok(!aligned.has(id),'Duplicate aid '+id);
      aligned.add(id);
      const line=byId.get(id);
      a.ok(line,'Unknown occurrence '+id);
      a.equal(texts.length,3,id);
      for(const [i,lang] of (['en','hi','pa'] as const).entries()){
        const layer:Layer|undefined=line.meanings?.[lang];
        a.equal(layer?.text,texts[i],id);
        a.equal(layer?.edition,'ss-reading-aids-1',id);
        a.ok(layer?.attribution&&layer.text.length&&layer.text===layer.text.trim(),id);
        a.doesNotMatch(layer.text,/[\u0000-\u001F\uFFFD]/u,id);
        if(lang==='en')a.doesNotMatch(layer.text,/[\u0900-\u097F\u0A00-\u0A7F]/u,id);
        if(lang==='hi')a.doesNotMatch(layer.text,/[A-Za-z\u0A00-\u0A7F]/u,id);
        a.match(layer.text,lang==='en'?/[A-Za-z]/:lang==='hi'?/[\u0904-\u0939]/u:/[\u0A05-\u0A39]/u,id);
        if(lang==='pa')a.doesNotMatch(layer.text,/[A-Za-z\u0900-\u0963]/u,id);
      }
      return [id,line.original];
    });
    return {key,count:originals.length,first:originals[0][0],last:originals.at(-1)![0],
      sourceSha256:digest(originals),notesSha256:digest(entries)};
  });
  a.equal(aligned.size,Object.keys(notes).length);
  const prayers=Object.fromEntries(corpus.prayers.map(p=>[p.id,describe(p.lineIds.map(id=>family.get(id)!))]));
  return {edition:'ss-reading-aids-1',aligned:aligned.size,segments,prayers,
    SGGS:describe(sggs),firstHundred:describe(sggs.slice(0,4040)),selectedDasam:describe(dasam),panthicArdas:describe(panthic)};
}

if(require.main===module&&process.argv.includes('--write')){
  const result=coverage();
  writeFileSync('sources/aids/coverage.json',JSON.stringify(result,null,2)+'\n');
  console.log(result.aligned+' aligned primary occurrences across all three languages.');
}
