// Varies the authored position of answer keys in a lesson manuscript without
// changing any wording: within each scored question it rotates the `+`/`-`
// option rows by an amount that depends on the question's place, identically
// in the English, Hindi and Punjabi copies of every stage. The phone shuffles
// options anyway; this keeps the published position-bias gate honest.
//   node scripts/ang100-rotate.cjs curriculum/life/siree/UN2.ts [...]
'use strict';
const fs=require('node:fs');
const stages=['child','teen','young','adult'];
for(const file of process.argv.slice(2)){
  const nl=fs.readFileSync(file,'utf8').includes('\r\n')?'\r\n':'\n';
  const lines=fs.readFileSync(file,'utf8').split(/\r?\n/);
  let stage=-1,language=-1,question=-1,changed=0;
  for(let i=0;i<lines.length;i++){
    const open=/^\s*(child|teen|young|adult):story\(`/.exec(lines[i]);
    if(open){stage=stages.indexOf(open[1]);language=0;question=-1;continue}
    if(stage<0)continue;
    if(/^\s*`,`\s*$/.test(lines[i])){language++;question=-1;continue}
    if(/^\s*`\),?\s*$/.test(lines[i])){stage=-1;continue}
    if(!/^\s*[?@] /.test(lines[i]))continue;
    question++;
    let j=i+1;
    while(j<lines.length&&/^\s*[+-] /.test(lines[j]))j++;
    const block=lines.slice(i+1,j);
    if(block.length<2)continue;
    const r=(question+stage)%block.length;
    if(r){lines.splice(i+1,block.length,...block.slice(r),...block.slice(0,r));changed++}
    i=j-1;
  }
  fs.writeFileSync(file,lines.join(nl));
  console.log(file,'rotated',changed,'option blocks');
}
