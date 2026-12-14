import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { locales, stages } from '../shared/v1';
import type { Exercise, Objective, Variant } from '../shared/v1';
import { randomInt } from 'node:crypto';
import { corpus as archiveSource } from '../sources';
import { courseCorpus } from './v2/extended';
import { compile } from './life/compile';
import { chapterFor } from '../shared/chapters';
import type { LessonVariant } from './v2/author';
import { pack } from '../mobile/content';
import { validateObjectives } from './validate';

const archive=process.argv.includes('--archive');
const blind=process.argv.includes('--blind');
const corpus=archive?archiveSource:courseCorpus();
const current=archive?undefined:compile();
const all=current?.objectives??pack.objectives;
const issues=validateObjectives(all,corpus.lines,corpus.passages,current?new Map(current.objectives.map(o=>[o.id,o.focus])):undefined);
const labels = {child:'Independent reader', teen:'Teen', young:'Young adult', adult:'Work and care'};
const languages = {en:'English', hi:'हिन्दी', pa:'ਪੰਜਾਬੀ'};
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;')
  .replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const group=(title:string,body:string)=>'<h4 lang="en">'+title+'</h4><p>'+esc(body)+'</p>';

function exercise(q:Exercise){
  const situation=q.situation?group('What happens next',q.situation):'';
  if(blind){
    const choices=q.options.map(o=>esc(o.text));
    for(let i=choices.length-1;i>0;i--){
      const j=randomInt(i+1);
      [choices[i],choices[j]]=[choices[j],choices[i]];
    }
    return situation+'<h4>'+esc(q.kind)+'</h4><p><strong>'+esc(q.prompt)+'</strong></p><ol type="A">'+
      choices.map(choice=>'<li>'+choice+'</li>').join('')+'</ol>';
  }
  return situation+`<h4 lang="en">${esc(q.kind)} · ${esc(q.id)}</h4><p><strong>${esc(q.prompt)}</strong></p>
    <ul>${q.options.map(o=>`<li class="${q.correctId===o.id?'key':''}">
      <small lang="en">${q.correctId===o.id?'✓ Answer · ':''}${esc(o.id)}</small>
      <div>${esc(o.text)}</div><p>${esc(o.feedback)}</p>
    </li>`).join('')}</ul>`;
}

function variant(v:Variant){
  const notes=(v as LessonVariant).glossary??[];
  const glossary=notes.length?'<h4 lang="en">Terms in context</h4><dl>'+notes.map(note=>
    '<dt>'+esc(note.term)+'</dt><dd>'+esc(note.meaning)+'</dd>').join('')+'</dl>':'';
  return `<article data-language="${v.locale}" data-stage="${v.stage}" lang="${v.locale}">
    <small lang="en">${labels[v.stage]} · ${languages[v.locale]}</small>
    <h3>${esc(v.title)}</h3>
    ${blind?'':group('Goal',v.goal)+group('Potential misunderstanding',v.misconception)}
    ${group('Scene',v.scene)}
    ${v.pause?group('Optional • ungraded',v.pause.prompt)+'<ul>'+v.pause.choices.map(o=>'<li>'+esc(o.text)+(blind?'':' • '+esc(o.response))+'</li>').join('')+'</ul>':''}
    ${v.beforeReading?exercise(v.exercises[0]):''}
    ${group('Editorial explanation',v.explanation)}${glossary}
    ${v.exercises.slice(v.beforeReading?1:0).map(exercise).join('')}${exercise(v.recall)}
    ${group('Optional reflection · ungraded',v.reflection)}
  </article>`;
}

function objective(o:Objective){
  const passage=corpus.passages.find(p=>p.id===o.passageId);
  const context=current?.objectives.find(r=>r.id===o.id)?.focus.context??passage?.lineIds??[];
  const ids=new Set(context);
  const parts=[...new Set(current?.teaching.inventory.filter(r=>ids.has(r.lineIds[0])).map(r=>r.passageId))];
  const chapter=parts.length?chapterFor(o.id,parts.map(id=>corpus.passages.find(p=>p.id===id)!.title)).en:
    passage?.title.en??o.passageId;
  const lines=context.map(id=>corpus.lines.find(l=>l.id===id));
  const editions=corpus.editions.filter(e=>lines.some(l=>l?.edition===e.id));
  return `<section data-objective="${esc(o.id)}">
    <h2>${esc(chapter)} · ${esc(o.id)}</h2>
    <p>${esc(o.author)} · SGGS Ang ${o.ang} · Requires ${esc(o.prerequisites.join(', ')||'no prior lesson')}</p>
    <details open><summary>Passage context · highlighted lines are taught</summary>
      ${lines.map(line=>line?`<div class="line ${o.lineIds.includes(line.id)?'quoted':''}">
        <small>${esc(line.id)} · Ang ${line.ang} · ${esc(line.review)}</small>
        <p lang="pa">${esc(line.original)}</p>
        ${line.roman?`<p>Roman aid · ${esc(line.roman)}</p>`:''}
        ${line.devanagari?`<p>Devanagari aid · ${esc(line.devanagari)}</p>`:''}
        ${Object.values(line.translations??{}).map(t=>`<p>Translation · ${esc(t.attribution)} · ${esc(t.text)}</p>`).join('')}
      </div>`:'<p>Missing line</p>').join('')}
      ${lines.some(l=>Object.keys(l?.translations??{}).length)?'':'<p>No attributed translation bundled. The explanations below are editorial.</p>'}
      ${editions.map(e=>`<p>${esc(e.name)} · ${esc(e.source)} · ${esc(e.review)}</p>
        <p>${Object.entries(e.rights).map(([k,v])=>esc(k)+' '+esc(v)).join(' · ')}</p>
        <small>Edition SHA-256 · ${esc(e.sha256)}</small>`).join('')}
    </details>
    <div class="cards">${[...o.variants].sort((a,b)=>stages.indexOf(a.stage)-stages.indexOf(b.stage)
      || locales.indexOf(a.locale)-locales.indexOf(b.locale)).map(variant).join('')}</div>
  </section>`;
}

function filter(key:string,label:string,items:string[][]){
  return `<label>${label}<select id="${key}"><option value="">All</option>${items.map(([id,name])=>
    `<option value="${esc(id)}">${esc(name)}</option>`).join('')}</select></label>`;
}

const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'">
<title>SoulStride · Lesson review</title>
<style>
* { box-sizing:border-box } [hidden] { display:none!important }
body { margin:0 auto; padding:1.2rem; max-width:100rem; color:#203345; background:#f9f7f1; font:1.04rem/1.65 system-ui,sans-serif }
h1,h2,h3,h4,p { margin:.4rem 0 } h2 { margin-top:2rem } h4 { margin-top:1.3rem }
h3 { font-size:1.4rem; line-height:1.5 } h4,small { font-size:.86rem; color:#395f5d; font-weight:650; overflow-wrap:anywhere }
nav { background:#f9f7f1; padding:.8rem 0; display:flex; flex-wrap:wrap; align-items:end; gap:1rem; border-bottom:1px solid #c0c5b8 }
label { display:grid; gap:.15rem; font-size:.95rem }
select { font:inherit; background:white; color:inherit; border:1px solid #86999a; border-radius:.5rem; padding:.65rem }
summary { cursor:pointer; font-weight:650 } .line { margin:.35rem 0; padding:.5rem 1rem; border-left:.3rem solid #d9d9cf }
.quoted { background:#faedcc; border-color:#a56913 } .line p[lang] { font-size:1.32rem }
.cards { display:grid; gap:1rem; grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr)); margin-top:1.5rem; align-items:start }
article { border:1px solid #d9d9cf; border-radius:1rem; padding:1.3rem; background:white; overflow-wrap:anywhere }
ul { padding:0; list-style:none } li { padding:.8rem; margin:.4rem 0; background:#f4f5f6; border-radius:.6rem }
li p { font-size:.97rem; border-top:1px solid #a9b9bd; padding-top:.3rem }
.key { background:#e1f3ea } .issues { color:#842413 } output { padding:.5rem }
@media(min-width:60rem) { nav { position:sticky; top:0 } }
@media print { nav { display:none } .cards { display:block } article { break-before:page } li { break-inside:avoid } }
</style></head><body>
<header><h1>SoulStride · ${archive?'Archive':'Revised course'} · ${blind?'Blind review':'Answer review'}</h1>
${blind?'<p>Choose an answer, state the point and explain what makes each other choice tempting. Flag any two defensible answers, unclear feedback, unsupported claims or wording clues before consulting a keyed copy.</p>':''}
${issues.length?'<ul class="issues">'+issues.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'
  :'<p>Source and exercise checks passed. Editorial judgment and publication are separate steps.</p>'}</header>
<nav aria-label="Filter lessons">
${filter('objective','Objective',all.map(o=>[o.id,o.id]))}
${filter('stage','Life stage',stages.map(s=>[s,labels[s]]))}
${filter('language','Language',locales.map(l=>[l,languages[l]]))}
<output aria-live="polite"></output>
</nav>
<main>${all.map(objective).join('')}</main>
<script>
function apply() {
  const value = id => document.getElementById(id).value
  const matches = (element, key) => !value(key) || value(key) === element.dataset[key]
  let total = 0
  for (const section of document.querySelectorAll('section')) {
    section.hidden = !matches(section, 'objective')
    for (const article of section.querySelectorAll('article')) {
      article.hidden = !matches(article, 'stage') || !matches(article, 'language')
      if (!section.hidden && !article.hidden) total++
    }
  }
  document.querySelector('output').textContent = total + (total === 1 ? ' variant' : ' variants')
}
document.querySelector('nav').addEventListener('change', apply)
apply()
</script></body></html>`;

if(blind)mkdirSync('dist',{recursive:true});
const outputPath=resolve(blind?'dist/preview-blind.local.html':'curriculum/preview.local.html');
writeFileSync(outputPath,html);
console.log(outputPath);
if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode=1;
}
