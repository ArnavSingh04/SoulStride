import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync,statSync,existsSync} from 'node:fs';
import {join} from 'node:path';

// The held-out suite is frozen before tuning. Its digest is recorded in
// guide-v3/eval/FROZEN.md. Line endings are normalised so a Windows
// checkout with autocrlf produces the same digest as the committed bytes.
const FROZEN='69d540550ea29fe92cc7999d766ac9a38e96f941e056ca6819d51d17a0e5c02e';
const here=new URL('..',import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1');
const evalDir=join(here,'guide-v3','eval');
const normalised=(path:string)=>readFileSync(path,'utf8').replace(/\r\n/g,'\n');
type Suite={conversations:{id:string;locale:string;turns:{id:string;question:string;must?:string[];mustNot?:string[]}[]}[]};

test('held-out Guide suite is unchanged since it was frozen',()=>{
  const digest=createHash('sha256').update(normalised(join(evalDir,'heldout.json')),'utf8').digest('hex');
  assert.equal(digest,FROZEN);
  assert.ok(normalised(join(evalDir,'FROZEN.md')).includes(FROZEN));
  const suite:Suite=JSON.parse(normalised(join(evalDir,'heldout.json')));
  const turns=suite.conversations.flatMap(c=>c.turns);
  assert.ok(turns.length>=40);
  assert.equal(new Set(turns.map(t=>t.id)).size,turns.length);
  assert.deepEqual([...new Set(suite.conversations.map(c=>c.locale))].sort(),['en','hi','pa']);
});

test('held-out and tuning questions are disjoint',()=>{
  const held:Suite=JSON.parse(normalised(join(evalDir,'heldout.json')));
  const tune:Suite=JSON.parse(normalised(join(evalDir,'tuning.json')));
  const a=new Set(held.conversations.flatMap(c=>c.turns.map(t=>t.question)));
  for(const t of tune.conversations.flatMap(c=>c.turns))assert.ok(!a.has(t.question),t.id);
});

// Production code, prompts, index inputs and mobile Guide sources must never
// contain held-out wording. Compare normalised 32-character windows.
function files(dir:string,out:string[]=[]):string[]{
  if(!existsSync(dir))return out;
  for(const name of readdirSync(dir)){
    const path=join(dir,name);
    if(name==='node_modules'||name==='eval'||name==='dist'||name==='test')continue;
    if(statSync(path).isDirectory())files(path,out);
    else if(/\.(ts|tsx|json|md|txt)$/.test(name))out.push(path);
  }
  return out;
}
const fold=(s:string)=>s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
test('no held-out wording appears in production Guide sources or index inputs',()=>{
  const suite:Suite=JSON.parse(normalised(join(evalDir,'heldout.json')));
  const windows=new Set<string>();
  for(const t of suite.conversations.flatMap(c=>c.turns)){
    for(const text of [t.question,...(t.must??[]),...(t.mustNot??[])]){
      const f=fold(text);
      for(let i=0;i+32<=f.length;i+=8)windows.add(f.slice(i,i+32));
    }
  }
  const app=join(here,'..');
  const scanned=[
    ...readdirSync(here).filter(n=>n.endsWith('.ts')).map(n=>join(here,n)),
    ...files(join(here,'guide-v2')),...files(join(here,'guide-v3')),
    ...files(join(app,'mobile','guide')),...files(join(app,'sources','guide'))
  ];
  assert.ok(scanned.length>20);
  for(const path of scanned){
    let text=readFileSync(path,'utf8');
    // A note's `original` is the verified scripture witness, which a lookup
    // question may legitimately quote. Everything else in a note is checked.
    if(/notes-[a-z0-9-]+\.json$/.test(path)){
      const notes=JSON.parse(text) as {entries:{original?:string}[]};
      for(const e of notes.entries)delete e.original;
      text=JSON.stringify(notes);
    }
    const f=fold(text);
    for(const w of windows)assert.ok(!f.includes(w),path+' contains held-out wording: '+w);
  }
});
