import assert from 'node:assert/strict';
import { test } from 'node:test';

import { opening } from '../curriculum/opening';
import { preservesAnswers, validateObjectives, validatePack } from '../curriculum/validate';
import { win } from '../curriculum/win';
import { locales, stages, variantFor } from '../shared/v1';
import type { Objective, Pack } from '../shared/v1';
import { corpus } from '../sources';

const objectives = [...opening,win];
const pack:Pack = {
  schema:1, version:'test', previous:null, review:'verified',
  sourceIds:['ss-japji-1'], rights:corpus.editions[0].rights, objectives,
};

test('offline pilot has exact citations and a playable path in every profile',()=>{
  assert.deepEqual(validatePack(pack,corpus),[]);
  for (const objective of objectives) {
    for (const stage of stages) for (const locale of locales) {
      const v=variantFor(objective,{stage,locale});
      assert.ok(v);
      for (const q of [...v.exercises,v.recall]) {
        const rotated=[...q.options.slice(1),q.options[0]];
        assert.ok(preservesAnswers(q,{...q,options:rotated}));
        const staleKey=q.options.find(o=>o.id!==q.correctId)?.id;
        assert.ok(!preservesAnswers(q,{...q,options:rotated,correctId:staleKey!}));
        assert.ok(!preservesAnswers(q,{...q,options:rotated.map((o,i)=>({...o,feedback:q.options[i].feedback}))}));
      }
    }
  }
});

const broken:[string,(o:Objective)=>void][]=[
  ['unknown source',o=>{o.lineIds=['bad'];}],
  ['wrong passage',o=>{o.passageId='japji.opening';}],
  ['wrong author',o=>{o.author='Unknown';}],
  ['wrong Ang',o=>{o.ang=7;}],
  ['lost matra',o=>{o.quote=o.quote.replace('ਮਨਿ','ਮਨ');}],
  ['replacement character',o=>{o.variants[0].scene+='\uFFFD';}],
  ['wrong language',o=>{o.variants.find(v=>v.locale==='pa')!.explanation='Untranslated';}],
  ['missing profile',o=>{o.variants.pop();}],
  ['unknown stage',o=>{Object.assign(o.variants[0],{stage:'all'});}],
  ['duplicate profile',o=>{o.variants[0]=o.variants[1];}],
  ['repeated prose',o=>{o.variants[0].scene=o.variants[1].scene;}],
  ['empty application',o=>{o.variants[0].exercises=[];}],
  ['one option',o=>{o.variants[0].exercises[0].options.pop();}],
  ['blank option',o=>{o.variants[0].recall.options[0].text='   ';}],
  ['duplicate option ID',o=>{const a=o.variants[0].recall.options;a[1].id=a[0].id;}],
  ['duplicate option text',o=>{const a=o.variants[0].recall.options;a[1].text=a[0].text+' ';}],
  ['bad answer ID',o=>{o.variants[0].recall.correctId='unavailable';}],
  ['missing feedback',o=>{o.variants[0].recall.options[0].feedback='';}],
  ['truncated source term',o=>{o.variants[0].exercises[0].options[0].text='ਮਨਿ ਜਿੱਤ';}],
  ['first-position bias',o=>{
    for (const v of o.variants) for (const q of [...v.exercises,v.recall]) {
      q.options.sort((a,b)=>Number(b.id===q.correctId)-Number(a.id===q.correctId));
    }
  }],
];
for (const [label,change] of broken) test('reject '+label,()=>{
  const bad=structuredClone(win);
  change(bad);
  assert.ok(validateObjectives([bad]).length>0);
});

test('a withdrawn source and a denied package stay out of the offline reader',()=>{
  const withdrawn=structuredClone(corpus);
  withdrawn.editions.find(e=>e.id==='ss-japji-1')!.rights.offline='unknown';
  assert.ok(validatePack(pack,withdrawn).length>0);
  assert.ok(validatePack({...pack,rights:{...pack.rights,bundle:'denied'}},corpus).length>0);
  assert.ok(validatePack({...pack,review:'pending'},corpus).length>0);
  assert.ok(validatePack({...pack,sourceIds:['wrong']},corpus).length>0);
});

// A valid option ID can still teach the wrong thing. Keep these assertions
// independent of the choice order and the declarative keys in the lessons.
function compareWithSample(o:Objective) {
  const intended = {child:'photo',teen:'honest',young:'listen',adult:'arrange'};
  for (const v of o.variants) {
    const q=v.exercises.find(q=>q.kind==='application');
    assert.equal(q?.correctId,intended[v.stage]);
  }
}
test('editorial comparison catches a perfectly quoted but misleading answer',()=>{
  compareWithSample(win);
  const misleading=structuredClone(win);
  const v=variantFor(misleading,{stage:'young',locale:'en'})!;
  v.exercises[1].correctId='wait';
  assert.equal(misleading.quote,win.quote);
  assert.deepEqual(validateObjectives([misleading]),[]);
  assert.throws(()=>compareWithSample(misleading),assert.AssertionError);
});
