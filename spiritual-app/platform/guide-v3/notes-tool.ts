// Editorial tooling for Guide contextual notes (sources/guide/notes-*.json).
// Never bundled. Reads only the pinned catalogue and the notes files.
//
//   tsx guide-v3/notes-tool.ts dump <fromAng> <toAng>     print occurrences for authoring
//   tsx guide-v3/notes-tool.ts check <notes.json>...      validate witnesses, spans and wording
import {readFileSync} from 'node:fs';
import {catalogue,type Occurrence} from '../guide-v2/catalogue';
import {published} from '../indexer';
import {validateNotes,type NoteFile} from './notes';

async function dump(from:number,to:number){
  const c=await catalogue(),s=await published();
  let passage='';
  for(const r of c.rows){
    if(r.ang<from||r.ang>to)continue;
    if(r.passage!==passage){passage=r.passage;console.log('\n## '+passage+' · '+r.author+' · Ang '+r.ang);}
    const aid=(s.lineById(r.id) as {meanings?:{en?:{text:string}}}|undefined)?.meanings?.en?.text;
    console.log([r.id,r.original,r.roman,aid?'aid: '+aid:''].filter(Boolean).join(' | '));
  }
}

async function check(files:string[]){
  const c=await catalogue();
  let total=0;
  for(const file of files){
    const notes:NoteFile=JSON.parse(readFileSync(file,'utf8'));
    const result=validateNotes(notes,c);
    total+=result.entries;
    for(const p of result.problems)console.log(file,p);
    console.log(file,result.entries,'entries',result.problems.length,'problems');
    if(result.problems.length)process.exitCode=1;
  }
  console.log('total',total);
}
export type {Occurrence};
const [cmd,...rest]=process.argv.slice(2);
if(cmd==='dump')dump(Number(rest[0]),Number(rest[1]??rest[0]));
else if(cmd==='check')check(rest);
