// Local build-time check. After "py -3.12 -B sources/import_reader.py --fetch"
// run "node sources/aids/repair.cjs" (or --write for reviewed edits).
const {createHash}=require('node:crypto');
const {readFileSync,writeFileSync}=require('node:fs');
const {resolve}=require('node:path');
const assert=require('node:assert/strict');
const digest=raw=>createHash('sha256').update(raw).digest('hex');
const converter=resolve(__dirname,'../.inputs/package/dist/index.min.js');
assert.equal(digest(readFileSync(converter)),'7d6dcc38ca2be6329667aaa8764ab04a59e3f71fb3eea96ed5f7cbe64c12e39b');
const gu=require(converter);
const read=name=>JSON.parse(readFileSync(resolve(__dirname,'../data/'+name+'.json'),'utf8'));
const parse=text=>text.split('\n').map(row=>row.split('\t'));
const family=[...parse(read('family').lines),...parse(read('restored').lines)];
const ordered=Array.from({length:29},(_,i)=>read('ang-'+(i*50+1)))
  .flatMap(block=>Object.values(block).flatMap(parse))
  .concat(family.filter(row=>/^(dg|ar)\./.test(row[0])));
assert.equal(ordered.length,61537);
const repairs={};
let roman=0,deva=0,ik=0;
const digit=(c,base)=>String.fromCharCode(c.charCodeAt(0)-0x2080+base);
for(const [id,,,,,,,,original,r,d] of ordered){
  if(d.includes('ੴ'))ik++;
  if(r&&d)continue;
  let romanAid=null,devanagariAid=null;
  if(!r){
    // Keep editorial subscript numbers distinct from the heading itself.
    // Four 1361 endings have visarga, rendered as a final breath here.
    romanAid=gu.toEnglish(original).replace(/[₀-₉]+/g,n=>' ('+[...n].map(c=>digit(c,48)).join('')+')')
      .replace(/: /g,'ah ');
    assert.match(romanAid,/^[a-zA-Z0-9 |()\-]+$/);
    roman++;
  }
  if(!d){
    // The ZWJ marks bindi to the left of bihari. The order in the
    // Devanagari companion is the usual long i followed by nasalisation.
    // In these 27 occurrences adak bindi always follows independent II.
    // The seven Dasam lines distinguish half-y after a consonant from a
    // medial y after a vowel sign (bhiyo). Only the companion is edited.
    devanagariAid=gu.toHindi(original)
      .replace(/ं\u200dी/g,'ीं').replace(/ईਁ/g,'ईँ')
      .replace(/ि\ufe00य/g,'िय').replace(/\ufe00य/g,'्य')
      .replace(/[₀-₉]+/g,n=>' ('+[...n].map(c=>digit(c,0x0966)).join('')+')');
    assert.match(devanagariAid,/^[\u0900-\u097f ()]+$/);
    deva++;
  }
  repairs[id]=[original,romanAid,devanagariAid];
}
assert.deepEqual([roman,deva,ik,Object.keys(repairs).length],[40,137,572,141]);
const target=resolve(__dirname,'repairs.json');
const output=JSON.stringify(repairs,null,2)+'\n';
if(process.argv.includes('--write'))writeFileSync(target,output);
else assert.equal(output,readFileSync(target,'utf8').replace(/\r\n/g,'\n'));
console.log({roman,deva,ik,hash:digest(output)});
