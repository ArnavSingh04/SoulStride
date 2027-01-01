import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {locales,stages} from '../shared/v1';
import type {CourseManifest} from '../shared/v2';
import {empty,type State} from '../mobile/model';
import {available,recommend,startStory} from '../mobile/learning';
import {readings} from '../mobile/passages';
import {findReadings,findStories,listId,listRows,passageMap,storyMap,surpriseStory,type JourneyMap} from '../mobile/learnModel';
import {treeArt,treeGeometry} from '../mobile/treeGeometry';
import {colors,paletteNames} from '../mobile/theme';

const catalog=(JSON.parse(readFileSync('curriculum/editions/2.12.0/manifest.json','utf8')) as CourseManifest).catalog;
const day='2027-01-02';
function compare(map:JourneyMap,expected:string[]){
  const {chapters,nodes}=map;
  const expanded=new Set(chapters.flatMap(c=>[c.strand,...c.sections.map(sec=>sec.key)]));
  const rows=listRows(chapters,expanded);
  assert.deepEqual(rows.filter(r=>r.kind==='lesson').map(r=>listId(r,nodes)),expected);
  assert.equal(new Set(rows.map(r=>listId(r,nodes))).size,rows.length);
  assert.equal(listRows(chapters,new Set()).length,chapters.length);
  const path=chapters.flatMap(c=>c.rows.map(i=>nodes[i].id));
  assert.deepEqual(path,expected);
  for(const scale of [1,2]){
    const tree=chapters.flatMap(c=>treeGeometry(c.rows,320,scale).flatMap(t=>t.rows.map(i=>nodes[i].id)));
    assert.deepEqual(tree,path);
  }
}
test('Learn maps keep source order, stage titles, prerequisites and the familiar Story recommendation',()=>{
  for(const locale of locales)for(const stage of stages){
    const s={...empty,locale,stage};
    const map=storyMap(catalog,s,day,recommend(s,catalog,undefined,day),locale);
    compare(map,catalog.map(e=>e.id));
    assert.deepEqual(map.chapters.map(c=>c.rows.length),[39,6,7,6,221,22]);
    assert.equal(map.nodes[map.current].id,'japji.28');
    assert.equal(map.nodes[0].id,'japji.mool');
    for(const n of map.nodes){
      assert.equal(n.title,n.story!.titles[`${locale}.${stage}`]);
      assert.equal(n.status==='locked',!available(s,catalog,n.story!));
    }
    const result=findStories(map.nodes,'Pauri ११');
    assert.ok(result.some(v=>map.nodes[v.index].id==='japji.10'));
  }
});
test('Search, tree and list share membership through the final Passages section, with direct member navigation',()=>{
  const units=readings();
  for(const lang of locales){
    const map=passageMap(units,units[8],u=>u.start<=60,lang,'Ang');
    compare(map,units.map(u=>u.id));
    assert.equal(map.nodes[0].unit?.first,'jp.001');
    assert.equal(map.nodes[map.current].unit?.last,'jp.084');
    assert.equal(map.nodes.at(-1)?.unit?.end,60555);
    assert.ok(map.nodes.every(n=>n.title.trim()&&n.status!=='locked'&&!n.plan));
    const first=units.find(u=>u.first==='jp.061')!;
    const result=findReadings(map.nodes,first.anchors[1].title[lang],lang)[0];
    assert.equal(result.line,'jp.067');
    assert.equal(map.nodes[result.index].unit,first);
    assert.equal(findReadings(map.nodes,'Pauri ੯',lang)[0].line,'jp.067');
    assert.equal(findReadings(map.nodes,'jp.073',lang)[0].line,'jp.073');
    const a=findReadings(map.nodes,'ਅੰਗ ੪੭੩',lang);
    assert.ok(a.length>0);
    assert.deepEqual(a.map(v=>map.nodes[v.index].id),units.filter(u=>u.ang<=473&&u.endAng>=473).map(u=>u.id));
    assert.equal(findReadings(map.nodes,'अंग १४३०',lang).at(-1)?.index,units.length-1);
    assert.deepEqual(findReadings(map.nodes,'1431',lang),[]);
  }
});
test('A Story surprise respects locks, scope, parked choices and the original review clock',()=>{
  const first=catalog[0];
  const s:State={...empty,done:{[first.id]:{at:'2026-01-01T00:00:00Z',score:90,due:day}}};
  const entry=catalog[1];
  const parked=startStory(s,{entry,review:false,again:false,resume:false});
  const state=startStory({...parked,step:{...parked.step!,index:1,choice:'remember'}},
    {entry:first,review:true,again:false,resume:false});
  const map=storyMap(catalog,state,day,recommend(state,catalog,undefined,day),'en');
  assert.equal(map.nodes[0].status,'due');
  assert.equal(map.nodes[1].plan?.resume,true);
  assert.equal(startStory(state,map.nodes[1].plan!).step?.choice,'remember');
  assert.equal(surpriseStory(map,'nonexistent',()=>0),undefined);
  for(const c of map.chapters)for(let i=0;i<=100;i++){
    const picked=surpriseStory(map,c.strand,()=>i/101)!;
    assert.equal(picked.entry.strand,c.strand);
    assert.ok(available(state,catalog,picked.entry));
    if(picked.entry.id===first.id)assert.ok(picked.review);
  }
});
test('Tree tiers have stable geometry, bounded non-overlapping native targets and palette-specific vector layers',()=>{
  for(const width of [320,360,412,640])for(const scale of [1,1.3,2])for(const count of [1,2,4,6,39,221,732]){
    const rows=Array.from({length:count},(_,i)=>i);
    const tiers=treeGeometry(rows,width,scale);
    assert.deepEqual(tiers.flatMap(t=>t.rows),rows);
    if(width===360&&scale===1&&count===6)assert.equal(tiers.length,2);
    let offset=0;
    for(const t of tiers){
      assert.equal(t.offset,offset);
      offset+=t.length;
      assert.ok(t.size>=48);
      for(const [j,{x,y}] of t.centres.entries()){
        assert.ok(x-t.size/2>=0&&x+t.size/2+6<=width);
        assert.ok(y-t.size/2>=0&&y+t.size/2+6<=t.length);
        if(j)assert.ok(x-t.centres[j-1].x>=t.size+6);
      }
      if([0,Math.floor(tiers.length/2),tiers.length-1].includes(t.index)){
        for(const palette of paletteNames)for(const night of [false,true]){
          const art=treeArt(t,width,colors(palette,night),palette,night,false);
          assert.doesNotMatch(JSON.stringify(art),/NaN|Infinity|undefined/);
          assert.ok(art.length>t.rows.length);
        }
      }
    }
  }
});
