'use strict';
// Freeze the 2.9.0 text of a published lesson before editing it in place.
//   node scripts/freeze-29.cjs j33.ts [more.ts ...]
// Copies curriculum/life/<file> from the 2.9.0 release commit (the ledger's
// contentCommit) into curriculum/life/frozen29/<file>, fixes its relative
// import and registers it in frozen29/index.ts. Idempotent. Never touches the
// live file, which the Ang 100 edition may then change.
const fs=require('node:fs');
const {join}=require('node:path');
const {execFileSync}=require('node:child_process');
const app=join(__dirname,'..'),dir=join(app,'curriculum/life/frozen29');
const book=JSON.parse(fs.readFileSync(join(app,'curriculum/ledger.json'),'utf8'));
const release=book.courseTeaching.published.find(x=>x.version==='2.9.0');
const files=process.argv.slice(2);
if(!files.length||files.some(f=>!/^[a-z0-9]+\.ts$/.test(f)))throw Error('Name lesson files such as j33.ts');
// Checkouts may use CRLF; the registration anchors below assume LF.
let index=fs.readFileSync(join(dir,'index.ts'),'utf8').replace(/\r\n/g,'\n');
for(const file of files){
  const text=execFileSync('git',['show',release.commit+':spiritual-app/curriculum/life/'+file],{cwd:app,encoding:'utf8'});
  const name=/export const (\w+):Unit=/.exec(text)?.[1];
  if(!name||!text.includes("from './author'"))throw Error('Not a 2.9.0 lesson manuscript: '+file);
  fs.writeFileSync(join(dir,file),text.replace("from './author'","from '../author'"));
  const stem=file.slice(0,-3);
  if(!index.includes("from './"+stem+"'")){
    index=index.replace("import type {Unit} from '../author';","import type {Unit} from '../author';\nimport {"+name+"} from './"+stem+"';")
      .replace('export const frozen:Record<string,Unit>={\n','export const frozen:Record<string,Unit>={\n  ['+name+'.id]:'+name+',\n');
  }
  console.log('Froze',file,'from',release.commit.slice(0,10));
}
fs.writeFileSync(join(dir,'index.ts'),index);
