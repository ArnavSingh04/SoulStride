'use strict';
// npm run pack:build, then node scripts/decisions.cjs [--write | --check] [--through-sohila]
// npm run pack:build:next, then node scripts/decisions.cjs --dist dist/next [--write | --check] [--through-ang100]
// The successor's table goes to curriculum/ang100/DECISIONS.md; 2.9.0 keeps curriculum/life/DECISIONS.md.
const fs=require('node:fs');
const {join}=require('node:path');
const {createHash}=require('node:crypto');
const args=process.argv;
const root=args.includes('--dist')?args[args.indexOf('--dist')+1]:'dist';
const {version,digest,counts:c,decisions,stories}=JSON.parse(fs.readFileSync(join(root,'editorial.json'),'utf8'));
const manifest=fs.readFileSync(join(root,'v2','manifest.json'),'utf8');
if(createHash('sha256').update(manifest).digest('hex')!==digest)throw Error('Stale editorial report');
const catalog=JSON.parse(manifest).catalog;
const scoped=args.includes('--through-sohila'),ang100=args.includes('--through-ang100');
if(scoped&&root!=='dist')throw Error('--through-sohila is the scope of 2.9.0 in dist');
let preserved=0;
if(scoped){
  require('tsx/cjs');
  const archive=JSON.parse(fs.readFileSync(join(root,'archive-2.7.json'),'utf8'));
  const pack=JSON.parse(fs.readFileSync(join(root,'course-v2.json'),'utf8'));
  const result=require('../curriculum/life/scope.ts').throughSohila(archive.objectives,pack.objectives);
  if(c.pending!==result.deferred||c.reviewed!==result.rewritten)throw Error('Decision count drift');
  preserved=result.deferredOccurrences;
}
const progress=new Map(stories.map(s=>[s.id,s]));
const rows=decisions.map(d=>{
  const story=progress.get(d.into);
  const e=catalog.find(o=>o.id===d.into);
  if(!e||e.lineIds[0]!==d.anchor||!e.focus.origins.includes(d.id)||!!e.focus.archived!==!story||
    Boolean(story)!==(d.decision!=='pending'))throw Error('Decision and path disagree at '+d.id);
  const range=story?(d.focus.length?d.focus.length+'/'+d.occurrences:'context'):'—';
  return [d.id,d.oldTitle||'(new source group '+d.passage+')',scoped&&!story?'defer':d.decision,d.into,d.title,d.anchor,range];
});
const lines=[
  '# Lesson decisions for '+version,'',
  'This table follows the 2.7.0 inventory'+(c.added?', then the '+c.added+' new source groups in source order (decision “added”, or “combine” when another lesson carries the group)':'')+'. The titles are the English young adult examples. Each row names the story that carries that ID’s credit. Rewrite keeps the ID and revisits the entire lesson. Combine folds the earlier ID into a shared lesson. '+(scoped?'Defer preserves the existing Siree Raag lesson, including every exercise, review and progress ID.':'Pending identifies a remaining archive lesson.'),
  '',
  'The last column counts how many of that earlier row’s occurrences appear in the story’s short excerpts. Context means the passage opens in the surrounding reading. An anchor on another row is intentional. The manuscript for each story records the reading, the decision it informs, the later return to it and the limits of the interpretation.',
  '',
  c.reviewed+' of '+c.prior+' earlier objectives reviewed. '+c.rewritten+' rewritten under continuing IDs, '+c.combined+' folded into '+c.combinedStories+' combined stories, '+c.pending+(scoped?' deferred. ':' pending. ')+c.stories+' authored lessons, '+c.variants+' versions across ages and languages.',
  '',
  ...(c.added?['The new groups add '+(c.added-(c.addedMerged??0))+' lessons under their own source identity and fold '+(c.addedMerged??0)+' into another lesson. Lessons for later groups are not shipped until every earlier group has one.','']:[]),
  'Of '+c.inventory+' unique source occurrences, '+c.focus+' feature in an authored excerpt and '+c.contextOnly+' appear only in the surrounding passages of the authored lessons. '+(scoped?preserved+' remain in Siree Raag.':'These counts exclude the pending lessons.'),
  '',
  'Manifest SHA-256 `'+digest+'`','',
  '| Prior ID | Earlier title | Decision | Story ID | Story title | Opens at | Excerpt |',
  '|---|---|---|---|---|---|---|',
  ...rows.map(fields=>'| '+fields.map(s=>s.replaceAll('|','&#124;')).join(' | ')+' |'),''];
const body=lines.join('\n'),path=root==='dist'?'curriculum/life/DECISIONS.md':'curriculum/ang100/DECISIONS.md';
fs.writeFileSync(join(root,'decisions.md'),body);
if(process.argv.includes('--write'))fs.writeFileSync(path,body);
if(process.argv.includes('--check')){
  if((!scoped&&c.pending)||c.inventory!==c.focus+c.contextOnly+preserved)throw Error('Incomplete course review');
  if(ang100&&c.inventory!==4040)throw Error('The Ang 100 edition reads orders 1–4,040, not '+c.inventory);
  if(fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n')!==body)throw Error('Refresh '+path);
}
if(ang100&&!args.includes('--check')&&(c.pending||c.inventory!==4040||c.inventory!==c.focus+c.contextOnly))
  throw Error('Not the Ang 100 release: '+c.pending+' pending, '+c.inventory+' occurrences');
console.log({version,digest,...c});
