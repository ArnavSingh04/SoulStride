import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {geometry,riverPath} from '../mobile/pathGeometry';
import {linkEntry,pathProbe} from '../mobile/pathProbe';
import {pathway,recommend,titleForLesson,unmet} from '../mobile/learning';
import {starter,type Entry} from '../shared/v2';

test('500 virtual rows select a real next step and keep valid bounds on scale, rotation and append',()=>{
  const titles={'en.young':'A friend in the audience','pa.young':'ਪਹਿਲਾ ਕਦਮ ਅਤੇ ਇੱਕ ਹੋਰ ਲੰਮੀ ਕਹਾਣੀ','hi.young':'जब सभी मित्र साथ थे और फिर क्या हुआ'};
  const base={id:starter,titles} as Entry;
  const {s,entries}=pathProbe([base]);
  a.equal(pathway(entries).length,500);
  a.equal(recommend(s,entries).entry,entries[347]);
  a.equal(unmet(s,entries,entries[348])[0],entries[347]);
  a.equal(linkEntry('test.493',entries),entries[493]);
  for(const x of ['test.500','https://other','../../test.1','test.1?x','%00',{},['test.1']])a.equal(linkEntry(x,entries),undefined);
  for(const width of [320,360,412,640])for(const scale of [1,1.3,2])for(const locale of ['en','hi','pa'] as const){
    const linear=width/scale<290;
    const rows=geometry(entries.map(e=>titleForLesson(e,{...s,locale})),width,scale,linear,347,{3:312});
    a.ok(rows[3].length>=324);
    for(const [i,row] of rows.entries()){
      a.ok(row.length>=84&&row.x>=24&&row.x<=width-24);
      if(!i)continue;
      const prev=rows[i-1];
      a.equal(row.offset,prev.offset+prev.length);
      for(const local of [row,prev])a.doesNotMatch(riverPath(prev,row,local),/NaN|undefined|Infinity/);
    }
  }
  a.equal(recommend(s,entries.slice(0,348)).entry,entries[347]);
  a.equal(recommend(s,entries.slice(0,361)).entry,entries[347]);
});
