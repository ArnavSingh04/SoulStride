// Read licensed acoustic hypotheses only from a private pipe. Never write
// any words. Keep the canonical prayer and aligner identical to the APK.
import {createInterface} from 'node:readline';
import {Alignment} from '../mobile/live/alignment';
import {corpus} from '../sources';
import {lineById} from '../sources/reader';

// Preserve the original four-prayer offline diagnostic. Reader additions
// are neither microphone targets nor extra fields in the historic scores.
const sets=['japji-sahib','jaap-sahib','sukhmani-sahib','rehraas-sahib'].map(key=>
  corpus.prayers.find(p=>p.id===key)!.lineIds.map(id=>lineById(id)!.original));
const all=process.argv.includes('--other-prayers');
const aligners=(all?sets:sets.slice(0,1)).map(rows=>new Alignment(rows));
const unknown=all?new Alignment(sets.flat()):undefined;
const input=createInterface({input:process.stdin,terminal:false,crlfDelay:Infinity});
input.on('line',record=>{
  if(record==='reset'){
    for(const a of aligners)a.reset();
    unknown?.reset();
    return;
  }
  try{
    const [ms,text]=JSON.parse(record);
    if(!Number.isInteger(ms)||typeof text!=='string')throw Error();
    const matches=aligners.map(a=>a.match(text,ms));
    if(unknown)matches.push(unknown.match(text,ms));
    const first=matches[0];
    process.stdout.write(JSON.stringify([ms,0,first.index,Math.round(first.score*100),Math.round(100*first.margin),
      ...matches.map(m=>m.accepted??-1)])+'\n');
  }catch{process.exitCode=1;input.close()}
});
