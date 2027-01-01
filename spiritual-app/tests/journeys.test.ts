import {strict as a} from 'node:assert';
import {test} from 'node:test';
import {changeJourney,completeUnit,cursorFor,draw,isRead,journeys,openUnit,rebaseJourney,recordPick,resumeUnit} from '../mobile/journeys';
import {mergeProgress} from '../mobile/merge';
import {empty,parseState,readLocal,prefix,start,type State} from '../mobile/model';
import {readingById,readings} from '../mobile/passages';
import {bookmark,occurrence,remember} from '../mobile/reading';
import {passageAnchor,passageWindow} from '../mobile/reader/passageWindow';
import {locales,stages} from '../shared/v1';

const fresh=()=>({...empty,ready:true,locale:'en',stage:'adult'} as State);
const restore=(s:State)=>parseState(JSON.stringify(s));
const sun=readingById('p.jp.061')!;
test('125 upgrade, damaged fields and managed identity retain independent journeys',async()=>{
  a.equal(journeys(fresh()).stories,'path');
  const existing={...fresh(),linear:true,journey:undefined,lastLine:'jp.009'};
  const old=restore(existing);
  a.equal(old.linear,true);a.equal(journeys(old).stories,'list');
  let s=changeJourney(old,{active:'passages',passages:'tree',stories:'path',views:{stories:{selected:'japji.28'},passages:{expanded:['1DSA']}}});
  s=restore(changeJourney(s,{show:'stories'}));
  a.equal(journeys(s).active,'stories');
  a.equal(journeys(changeJourney(s,{show:'both'})).active,'passages');
  a.equal(journeys(changeJourney(s,{show:'passages'})).passages,'tree');
  const broken=restore({...s,journey:{...s.journey!,active:'invalid',recent:42,covered:[[0,55],[2,1],null,[5,9]],views:null} as never});
  a.equal(broken.lastLine,'jp.009');a.equal(journeys(broken).passages,'tree');a.deepEqual(journeys(broken).covered,[[5,9]]);
  const kv={getItem:async(k:string)=>k===prefix+'guest'?JSON.stringify(s):null,setItem:async()=>{}};
  a.deepEqual(await readLocal(kv,'member'),empty);
  a.deepEqual(await readLocal(kv),s);
});
test('Tree to Path, Suniai, a random finish, restart and Story return across every profile setting',async()=>{
  const rows=await passageWindow(sun);
  a.deepEqual(rows.map(r=>r.line.id),Array.from({length:24},(_,i)=>'jp.'+String(i+61).padStart(3,'0')));
  const crossed=rows.find(r=>r.line.ang===3)!.line;
  for(const stage of stages)for(const locale of locales)for(const language of locales){
    const normal=occurrence('japji-sahib',34)!;
    const origin=bookmark(remember(start({...fresh(),stage,locale,language,managed:stage==='child',
      done:{a:{at:'2026-12-12',score:100,due:'2026-12-13'}},log:{old:'japji-sahib'}},{id:'japji.28'}),normal),normal);
    let s=changeJourney(origin,{active:'passages',passages:'tree'});
    s=openUnit(s,sun,false,{id:sun.id,line:crossed.id,order:crossed.order,offset:.418});
    s=restore(changeJourney(s,{passages:'path'}));
    const anchor=passageAnchor(rows,journeys(s).cursor);
    a.equal(anchor.id,crossed.id);a.equal(anchor.offset,.418);
    const chosen=draw(journeys(s),undefined,false,()=>.99999).unit!;
    s=restore(recordPick(openUnit(s,chosen,true),chosen.id));
    a.equal(journeys(s).random?.id,chosen.id);
    a.equal(resumeUnit(journeys(s)).id,sun.id);
    const done=completeUnit(s,chosen,true).state;
    a.strictEqual(completeUnit(done,chosen,true).state,done);
    s=mergeProgress(restore(done),[]);
    a.equal(journeys(s).random,undefined);a.ok(isRead(journeys(s),chosen));
    a.equal(journeys(s).cursor?.line,crossed.id);
    a.equal(journeys(s).cursor?.offset,.418);a.ok(!isRead(journeys(s),sun));
    const {journey,...rest}=changeJourney(s,{active:'stories'});
    a.equal(journey?.active,'stories');
    for(const k of ['step','positions','bookmarks','pending','log','routine','lastLine','lastSequence','done','legacyXp','managed'] as const)a.deepEqual(rest[k],origin[k]);
  }
});
test('draw is uniform over unread units, scoped, skips recent choices and handles exhaustion',()=>{
  const [one,two,three]=readings(),all=[one,two,three];
  const j=journeys(empty);
  for(let i=0;i<3;i++)a.equal(draw(j,one.composition,false,()=>(i+.5)/3,all).unit,all[i]);
  a.equal(draw(j,'unknown',false,()=>0,all).reason,'empty');
  const done={...j,covered:[[one.start,two.end] as [number,number]]};
  a.equal(draw(done,undefined,false,()=>0,all).unit,three);
  a.equal(draw(done,undefined,false,()=>0,[one]).reason,'exhausted');
  a.equal(draw(done,undefined,true,()=>0,[one]).unit,one);
  a.equal(draw({...j,recent:[one.id]},undefined,false,()=>0,all).unit,two);
  const state=changeJourney(empty,{cursor:cursorFor(one),covered:[[two.start,two.end]]});
  const advance=completeUnit(state,one,false);
  a.equal(advance.next,three);a.ok(isRead(journeys(advance.state),{start:one.start,end:two.end}));
  a.ok(!isRead(journeys(advance.state),{start:two.start,end:three.start}));
  const last=readings().at(-1)!;
  a.equal(completeUnit(openUnit(empty,last,false),last,false).next,undefined);
});
test('delayed scroll saves cannot undo a completion, mode or newer cursor',()=>{
  const [one,two]=readings(),base=journeys(openUnit(empty,one,false));
  const current={...base,active:'passages' as const,cursor:cursorFor(two),covered:[[one.start,one.end] as [number,number]]};
  const updated=rebaseJourney(base,current,{...base,cursor:{...base.cursor!,offset:.9},views:{stories:{anchor:'a'}}});
  a.equal(updated.cursor?.id,two.id);a.equal(updated.active,'passages');
  a.ok(isRead(updated,one));a.equal(updated.views.stories?.anchor,'a');
});
