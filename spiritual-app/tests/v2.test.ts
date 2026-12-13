import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {createHash} from 'node:crypto';
import {corpus} from '../sources';
import {getAng,lineById} from '../sources/reader';
import {locales} from '../shared/v1';
import {preset,resolveLayers} from '../mobile/layers';
import {empty,parseState,start,finish,reviewQueue,miss,changeProfile,type State} from '../mobile/model';
import {mergeProgress} from '../mobile/merge';
import {delivery,channel,utf8Length,toEvict} from '../mobile/delivery';
import {groupSize,maxSegmentBytes,validateManifest,validateBlock,viewKey,angKey,windowWidth,lessonKey,type CourseManifest,type Entry} from '../shared/v2';
import {pack} from '../mobile/content';
import {revise} from '../curriculum/revision';
import {topicFor} from '../curriculum/topics';
import {studyKey,theme} from '../mobile/learning';
import {courseCorpus} from '../curriculum/v2/extended';

test('restoring 108 treats script as Devanagari, migrates once without disturbing existing anchors or steps',()=>{
  const raw={...empty,ready:true,locale:'hi',stage:'teen',language:'hi',script:true,roman:false,
    size:31,gap:2.1,theme:'dark',positions:{'japji-sahib':'jp.292|291'},step:{id:'japji.28',index:2,review:false,seed:74,missed:['words']},
    preferencesVersion:undefined,done:{'japji.time':{at:'2026-11-10',score:85,due:'2026-11-12',reviewed:'2026-11-14T12:00:00Z'}}};
  const first=parseState(JSON.stringify(raw));
  a.equal(first.original,false);a.equal(first.script,true);a.equal(first.language,'hi');
  a.equal(first.size,31);a.equal(first.gap,2.1);a.deepEqual(first.positions,raw.positions);a.deepEqual(first.step,raw.step);
  a.deepEqual(parseState(JSON.stringify(first)),first);
  a.deepEqual(reviewQueue(first,'2026-12-10'),['japji.time']);
  a.equal(changeProfile(first,{locale:'en'}).step?.index,2);
  for(const [roman,script] of [[false,false],[false,true],[true,false],[true,true]]){
    const s=parseState(JSON.stringify({...raw,roman,script}));
    a.equal(s.original,!roman&&!script);a.equal(s.roman,roman);a.equal(s.script,script);
    a.equal(parseState(JSON.stringify({...raw,locale:'pa',roman,script})).original,true);
  }
});
test('all primary occurrences have readable alternate script and no hidden text in assistant layers',()=>{
  let n=0;
  const en:State={...empty,locale:'en',...preset('en')},hi:State={...empty,locale:'hi',...preset('hi')};
  const check=(line:ReturnType<typeof getAng>[number])=>{
    for(const s of [en,hi]){
      const visible=resolveLayers(line,s);
      a.equal(visible[0].kind,s.locale==='en'?'roman':'devanagari',line.id);
      for(const layer of visible){
        a.ok(layer.text.trim(),line.id);
        a.doesNotMatch(layer.text,/[\u0a00-\u0a7f]/u,line.id);
      }
    }
    n++;
  };
  for(let ang=1;ang<=1430;ang++)getAng(ang).forEach(check);
  a.equal(n,60555);
  corpus.lines.filter(l=>l.id.startsWith('dg.')).forEach(l=>check(lineById(l.id)!));
  a.equal(n,61467);
  const line=lineById('jp.292')!;
  const explicit={...en,translation:true,meaning:false,roman:false};
  a.deepEqual(resolveLayers(line,explicit).map(l=>l.kind),['translation']);
  a.deepEqual(resolveLayers(lineById('jp.001')!,explicit).map(l=>l.kind),['fallback','roman']);
  a.equal(resolveLayers(line,{...explicit,script:true,original:true,roman:true}).length,4);
});
test('multiple sessions retain their steps and recall intervals grow without another completion',()=>{
  let s=start(empty,{id:'japji.28'});
  s={...s,step:{...s.step!,index:2}};
  s=start(start(s,{id:'sodar.1'}),{id:'japji.28'});
  a.equal(s.step?.index,2);
  const done=(state:State,d:number,review=true)=>finish({...state,step:{...state.step!,index:review?1:3}},review?1:2,new Date(2026,8,d,12));
  s=done(s,1,false);
  const review=(s:State)=>start(s,{id:'japji.28'},true);
  s=done(review(s),3);
  a.deepEqual(reviewQueue(s,'2026-09-06'),[]);
  a.deepEqual(reviewQueue(s,'2026-09-07'),['japji.28']);
  const duplicate=review(s);
  s=done(duplicate,7);
  a.equal(s.done['japji.28'].due,'2026-09-16');
  s=done({...s,step:duplicate.step},16);
  a.equal(s.pendingReviews?.length,1);
  s=done(miss(review(s),'recall'),16);
  a.equal(s.done['japji.28'].due,'2026-09-17');a.equal(s.pendingReviews?.length,2);
  a.equal(s.pending.filter(x=>x.kind==='complete').length,1);
  const mirror=mergeProgress(empty,s.pending,s.pendingReviews);
  a.deepEqual(mirror.done,s.done);a.deepEqual(mergeProgress(mirror,s.pending,s.pendingReviews),mirror);
});
test('readable themes travel with a course and native-keyboard chapter search keeps vowel signs',()=>{
  a.equal(studyKey('  Pauri  28'),studyKey('Pauri२८'));
  a.equal(studyKey('ਪਉੜੀ · ੨੮'),studyKey('ਪਉੜੀ28'));
  a.notEqual(studyKey('नाम'),studyKey('नम'));
  a.equal(topicFor('sopurakh.1.praise'),'praise');
  a.equal(topicFor('siree.18.unstruck'),'humble');
  a.equal(theme({id:'sopurakh.1.praise'} as Entry),'praise');
  a.equal(theme({id:'unknown.1',topic:'giving'} as Entry),'giving');
  a.throws(()=>topicFor('test.unreviewed'));
});
test('all visible course variants have safe, distinct choices in non-reader modes',()=>{
  const edited=revise(pack.objectives);
  const passages=courseCorpus().passages;
  const entries:Entry[]=edited.map(({quote,variants,...o},i)=>({...o,chapter:passages.find(p=>p.id===o.passageId)!.title,
    strand:o.id.split('.')[0],batch:Math.floor(i/groupSize),titles:Object.fromEntries(variants.map(v=>[viewKey(v),v.title])) as Entry['titles']}));
  for(const locale of locales)for(const [i,entry] of entries.entries()){
    const o=edited[i];a.equal(entry.lineIds.map(id=>lineById(id)?.original).join('\n'),o.quote);
    for(const v of o.variants.filter(x=>x.locale===locale)){
      validateBlock({key:lessonKey(entry,v),schema:2,lessons:[{id:o.id,variant:v}]},[entry],v);
      for(const q of [...v.exercises,v.recall])a.ok(q.options.every(o=>o.conceptId),entry.id+' '+q.id);
    }
  }
  const chunks:CourseManifest['chunks']={};
  const example={sha256:'a'.repeat(64),bytes:123};
  for(let a=1;a<=1430;a+=windowWidth)chunks[angKey(a)]=example;
  for(const [i,e] of entries.entries())for(const v of edited[i].variants)chunks[lessonKey(e,v)]=example;
  const m=validateManifest({schema:2,sourceHash:'5d53634c2fb4e2d0b7785088c841217158e3d17520ce8262958f6cef4756f55f',sourceIds:pack.sourceIds,
    version:'2.0.0',previous:null,catalog:entries,review:'verified',rights:{bundle:'allowed',offline:'allowed'},chunks});
  const withTopics=entries.map(e=>({...e,topic:topicFor(e.id)}));
  a.equal(validateManifest({...m,catalog:withTopics}).catalog.length,entries.length);
  a.throws(()=>validateManifest({...m,catalog:[{...entries[0],topic:'unknown' as never},...entries.slice(1)]}));
  const upgrade={...m,version:'2.1.0',previous:'2.0.0'};
  a.equal(validateManifest(m,upgrade),m);
  a.throws(()=>validateManifest({...m,sourceHash:'a'.repeat(64)}));
  a.throws(()=>validateManifest({...m,chunks:{...chunks,'ang.1':{...example,bytes:maxSegmentBytes+1}}}));
  a.throws(()=>validateManifest({...m,catalog:[entries[0],entries[0]]}));
  a.throws(()=>validateManifest({...m,version:'2.0.0'},{...upgrade,previous:null}));
  a.throws(()=>validateManifest({...upgrade,chunks:{...chunks,'ang.1':{...example,sha256:'c'.repeat(64)}}},m));
});
test('corrupt or interrupted download never activates, concurrent usage shares one verified response',async()=>{
  const raw=JSON.stringify({value:'सहज 🌊'});
  const hash=async(s:string)=>createHash('sha256').update(s).digest('hex');
  const d={sha256:await hash(raw),bytes:Buffer.byteLength(raw)};
  a.equal(utf8Length(raw),d.bytes);
  let called=0,cached:string|null='garbage';
  const fetch=delivery({read:async()=>cached,store:async(_,s)=>{cached=s},forget:async()=>{cached=null}},hash,async()=>{
    called++;
    if(called===1)return raw.slice(0,-1);
    if(called===2)throw Error('offline');
    return raw;
  });
  await a.rejects(fetch(d));a.equal(cached,null);
  await a.rejects(fetch(d));a.equal(cached,null);
  const [r1,r2]=await Promise.all([fetch(d),fetch(d)]);
  a.deepEqual(r1,r2);a.equal(called,3);a.equal(cached,raw);
  await fetch(d);a.equal(called,3);
  await a.rejects(fetch({...d,bytes:d.bytes+1}));
  a.deepEqual(toEvict([1,2,3].map(n=>({key:String(n),bytes:50,used:n})),new Set(['1']),100),['2']);
});
test('guest content grant retries once on expiry and refuses redirects',async()=>{
  const base='https://example.org',d={sha256:'e'.repeat(64),bytes:20};
  let grants=0;
  const api=channel(base,async(url,init)=>{
    a.equal(init?.cache,undefined,'native fetch mutates the URL for cache overrides');
    a.equal(new Headers(init?.headers).get('Cache-Control'),'no-store');
    if(url===base+'/v2/access')return Response.json({ttl:120,token:String(++grants).repeat(43)});
    if(grants===1)return new Response('',{status:401});
    return Response.json(d);
  });
  a.deepEqual(await api.current(),d);a.equal(grants,2);
  await a.rejects(channel(base,async()=>Response.redirect('https://other.example.org')).current());
  await a.rejects(channel('http://example.org',async()=>Response.json({})).current());
});
