// Writes a blind reading copy of review units for an independent reader:
// every profile's story with options shuffled and without keys or feedback,
// plus a separate key. The reader solves the blind copy before opening the
// manuscript or the key.
//   node --import tsx scripts/ang100-blind.ts <out-dir> <unit.ts> [...]
import {mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {variants,type Unit} from '../curriculum/life/author';
import {getAng} from '../sources/reader';

const source=new Map<string,{original:string;roman?:string}>();
for(let a=1;a<=102;a++)for(const l of getAng(a))source.set(l.id,l);
const order=(seed:string,n:number)=>[...Array(n).keys()].sort((a,b)=>
  createHash('sha256').update(seed+':'+a).digest('hex').localeCompare(createHash('sha256').update(seed+':'+b).digest('hex')));
async function main(){
  const [out,...files]=process.argv.slice(2);
  if(!out||!files.length)throw Error('usage: ang100-blind.ts <out-dir> <unit.ts> [...]');
  mkdirSync(out,{recursive:true});
  for(const file of files){
    const mod=await import(pathToFileURL(resolve(file)).href);
    for(const u of Object.values(mod).filter((x:any)=>x&&typeof x==='object'&&'stories' in x) as Unit[]){
      const blind:string[]=[`# Blind copy · ${u.id}`,'',
        'Solve every scored question from this copy alone. Record your choice and one-line reason for each. Do not open the manuscript or key first.','',
        '## Source excerpts',''];
      for(const span of u.focus)for(const k of span)blind.push(`- ${k} · ${source.get(k)?.original??'?'} · ${source.get(k)?.roman??''}`);
      const key:Record<string,unknown>={};
      for(const v of variants(u,[])){
        blind.push('',`## ${v.stage} · ${v.locale} · ${v.title}`,'',v.scene,'');
        if(v.pause)blind.push(`(Private, unscored) ${v.pause.prompt}`,'');
        const ask=(q:typeof v.exercises[number],label:string)=>{
          const id=`${v.stage}.${v.locale}.${q.id}`;
          blind.push(`**${label} ${id}**${q.situation?' · '+q.situation:''}`,'',q.prompt,'');
          const shuffled=order(u.id+id,q.options.length).map(i=>q.options[i]);
          shuffled.forEach((o,i)=>blind.push(`${'ABC'[i]}. ${o.text}`));
          blind.push('');
          key[id]={answer:'ABC'[shuffled.findIndex(o=>o.id===q.correctId)],
            options:Object.fromEntries(shuffled.map((o,i)=>['ABC'[i],{id:o.id,feedback:o.feedback}]))};
        };
        const early=v.beforeReading?v.exercises.slice(0,1):[];
        early.forEach(q=>ask(q,'Question'));
        blind.push(`Teaching: ${v.explanation}`,'');
        v.exercises.slice(early.length).forEach(q=>ask(q,'Question'));
        blind.push(`Take-away: ${v.goal}`,`Today: ${v.reflection}`,'');
        ask(v.recall,'Later recall');
      }
      const dir=join(out,u.id);
      mkdirSync(dir,{recursive:true});
      writeFileSync(join(dir,'blind.md'),blind.join('\n'));
      writeFileSync(join(dir,'key.json'),JSON.stringify(key,null,1));
      console.log(join(dir,'blind.md'));
    }
  }
}
main();
