// Pipe the desktop CTC cues into matching skeletons. No words are written.
import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {existsSync,mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {queryKey} from '../shared/live/phonetic';

const [folder,outDir]=process.argv.slice(2,4).map(p=>resolve(p));
const extra=process.argv.slice(4).filter(a=>a==='--reverse');
if(!folder||!outDir)throw Error('usage: local.ts <operator folder> <fresh private dir>');
if(outDir.toLowerCase().startsWith(resolve('..').toLowerCase())||existsSync(outDir))throw Error('Fresh private folder outside Git');
const child=spawn('py',['-3.14','-B','-X','utf8','bench/local_cues.py',folder,...extra],{stdio:['ignore','pipe','inherit']});
const rows:[number,string,number][]=[];
createInterface({input:child.stdout}).on('line',line=>{
  const [ms,cue,cpu]=JSON.parse(line);
  rows.push([ms,queryKey(cue),cpu]);
});
child.on('close',code=>{
  if(code)throw Error('local cues failed');
  mkdirSync(outDir,{recursive:true});
  writeFileSync(join(outDir,'local.json'),JSON.stringify({windows:rows.map(([end,key,cpu])=>({start:end-4000,end,key,cpu}))}));
  const cpu=rows.map(r=>r[2]).filter(Boolean).sort((a,b)=>a-b);
  console.log(JSON.stringify({windows:rows.length,decoded:cpu.length,medianMs:cpu[cpu.length>>1],p95Ms:cpu[Math.ceil(cpu.length*.95)-1]}));
});
