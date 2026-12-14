import {strict as a} from 'node:assert';
import {test} from 'node:test';
import {locales} from '../shared/v1';
import {corpus} from '../sources';
import {prayerCatalog,prayerIds} from '../sources/prayers';
import {lineById,nameMatches} from '../sources/reader';
import {authorName} from '../sources/titles';
import {preset,resolveLayers} from '../mobile/layers';
import {empty,parseState,type Occurrence} from '../mobile/model';
import {jumpTo,numericQuery} from '../mobile/reader/search';
import {
  bookmark,divisionStarts,lastTarget,lookup,markedTarget,occurrence,prayerHits,prayerTitle,
  ref,remember,resume,titleFor
} from '../mobile/reading';
import {newSitting,record,reminderRouter,requests,undo} from '../mobile/routine';

const endpoints=[
  ['japji-sahib','jp.001','jp.385',38],
  ['jaap-sahib','dg.PXES','dg.1032',199],
  ['sukhmani-sahib','sg.262.WEC7','sg.296.70TF',24],
  ['rehraas-sahib','sg.451.W8FD','sg.518.GDHS',21],
  ['anand-sahib','sg.917.LTKA','sg.922.C1W0',40],
  ['ardas','dg.S2AC','ar.Z4ZP',2],
  ['chaupai-sahib','dg.WJ68','dg.DM0Z',25],
  ['shabad-hazare','sg.96.KM4R','sg.795.QLT4',7],
  ['kirtan-sohila','sg.12.EJU3','sg.13.VTX4',5],
  ['tav-prasad-savaiye','dg.4YJS','dg.DY6J',10]
] as const;

test('all ten prayer endpoints, divisions and local display layers use the pinned occurrence',()=>{
  a.deepEqual([...prayerIds],endpoints.map(q=>q[0]));
  const instances=corpus.prayers.flatMap(p=>p.lineIds);
  a.deepEqual([instances.length,new Set(instances).size],[4092,3955]);
  for(const [i,[id,first,last,parts]] of endpoints.entries()){
    const p=corpus.prayers[i],ids=p.lineIds;
    a.deepEqual([p.id,ids[0],ids.at(-1)],[id,first,last]);
    const opening=occurrence(id,0,false,'morning')!;
    a.equal(jumpTo(opening,'division',parts+1),undefined);
    if(i!==0)a.equal(divisionStarts(id).length,parts,id);
    let prev=-1;
    for(let n=1;n<=parts;n++){
      const at=jumpTo(opening,'division',n)?.target;
      a.ok(at&&at.seq===id&&at.occurrence==='morning'&&at.index>prev,id+' · '+n);
      a.equal(ids[at.index],at.id);
      prev=at.index;
    }
    for(const [index,source] of ids.entries()){
      const line=lineById(source)!;
      a.equal(jumpTo(opening,'line',index+1)?.target?.id,source);
      for(const locale of locales){
        const settings={...empty,...preset(locale),locale};
        const layers=resolveLayers(line,settings);
        a.deepEqual(layers.map(x=>x.kind),[locale==='en'?'roman':locale==='hi'?'devanagari':'original','meaning'],source);
        a.equal(layers[1].text,line.meanings?.[locale]?.text);
        a.equal(line.meanings?.[locale]?.edition,'ss-reading-aids-1');
        a.match(layers[1].attribution!,/SoulStride/);
        if(locale!=='pa')a.doesNotMatch(layers.map(x=>x.text).join(''),/[\u0a00-\u0a7f]/u,source);
        if(source!=='jp.292')a.equal(line.translations?.[locale],undefined,source);
      }
    }
  }
  a.deepEqual(divisionStarts('ardas'),[0,10]);
  a.equal(divisionStarts('anand-sahib').at(-1),204);
  a.deepEqual(divisionStarts('shabad-hazare'),[0,17,34,47,68,79,91]);
  a.deepEqual(numericQuery('शबद ३','line'),{mode:'division',n:3});
  a.deepEqual(numericQuery('ਸ਼ਬਦ ੩','line'),{mode:'division',n:3});
});

test('the source boundary in Ardas includes a real petition marker with a single danda and no invented page',()=>{
  const ardas=corpus.prayers.find(p=>p.id==='ardas')!;
  a.equal(ardas.edition,'ss-ards-1');
  ardas.lineIds.forEach((id,index)=>{
    const line=lineById(id)!;
    a.equal(line.ang,undefined,id);
    if(index<10){
      a.equal(line.edition,'ss-dasam-1');
      a.ok(line.sourcePage);
      a.match(ref(line,'en'),/^Dasam Granth/);
    }else{
      a.equal(line.edition,'ss-nthb-1');
      a.equal(line.sourcePage,undefined);
      a.equal(line.author,'Shiromani Gurdwara Parbandhak Committee');
      a.equal(ref(line,'en'),'Panthic Ardas');
      for(const lang of ['hi','pa'] as const)a.doesNotMatch(authorName(line.author,lang)+ref(line,lang),/[A-Za-z]/);
    }
  });
  const petition=lineById('ar.TQAC')!;
  for(const script of [petition.original,petition.roman!,petition.devanagari!]){
    a.match(script,/\.\.\. .+ ।$/u);
    a.doesNotMatch(script,/॥|\|/u);
  }
  const mark=lineById('sg.920.EF4C')!;
  a.match(mark.original,/ਂ\u200dੀ/u);
  a.match(mark.devanagari!,/कचीं/);
  a.match(mark.roman!,/kachanee/);
  const variation=lineById('dg.FZV8')!;
  a.match(variation.original,/ਿ\ufe00ਯ/u);
  a.match(variation.roman!,/bhiyo/);
  a.match(variation.devanagari!,/भियो/);
});

test('shared prayer lines and repeated invocations remain independent targets in name and line search',async()=>{
  for(const p of prayerCatalog){
    for(const name of [...Object.values(p.title),...p.aliases,...locales.map(lang=>prayerTitle(p,lang))]){
      a.deepEqual(corpus.prayers.filter(q=>nameMatches(q,name,true)).map(q=>q.id),[p.id],name);
      a.ok(nameMatches(p,name.slice(0,3)));
    }
  }
  const hazare=corpus.prayers.find(q=>q.id==='shabad-hazare')!;
  a.ok(!hazare.lineIds.includes('sg.109.EYVJ'));
  const first=lineById(hazare.lineIds[18])!,second=lineById(hazare.lineIds[79])!;
  a.deepEqual([first.rawId,second.rawId],['AH1X','S97P']);
  a.equal(first.original,second.original);
  a.deepEqual(first.meanings,second.meanings);
  const keep=()=>false;
  for(const q of [first.original,first.roman!,first.devanagari!]){
    a.deepEqual((await lookup(q,false,keep,20,hazare.id)).map(l=>l.id),[first.id,second.id]);
  }
  for(const [id,raw] of [['chaupai-sahib','dg.WJ68'],['anand-sahib','sg.917.LTKA']]){
    const line=lineById(raw)!;
    const found=await prayerHits(line.original,false,keep);
    a.deepEqual(found.filter(row=>row.id===raw).map(x=>x.seq),['rehraas-sahib',id]);
    for(const hit of found.filter(row=>row.id===raw)){
      const saved=bookmark(empty,hit);
      a.equal(markedTarget(parseState(JSON.stringify(saved)),raw)?.seq,hit.seq);
    }
  }
  const ardas=lineById('ar.TQAC')!;
  a.deepEqual((await prayerHits(ardas.roman!,false,keep)).map(p=>[p.seq,p.index]),[['ardas',22]]);
  a.deepEqual(await lookup(ardas.original,false,keep,20,'chaupai-sahib'),[]);
  a.deepEqual(await prayerHits('sat',false,()=>true),[]);
});

test('the compact picker, repeated reminders, resume, completion and undo work separately for every prayer',()=>{
  const slots:Occurrence[]=[];
  const date=new Date(2026,11,13,12);
  for(const [i,p] of corpus.prayers.entries()){
    const slot=newSitting('one-'+i,corpus.prayers,slots);
    a.equal(slot.prayer,p.id);
    slots.push(slot);
    if(p.id==='kirtan-sohila')a.equal(slot.hour,21);
    const first={...slot,remind:true};
    const other={...first,id:'two-'+i,hour:22};
    const starting={...empty,routine:[first,other]};
    const mid=occurrence(p.id,Math.floor(p.lineIds.length/2),false,first.id)!;
    const late=occurrence(p.id,p.lineIds.length-2,false,other.id)!;
    const s=parseState(JSON.stringify(remember(remember(starting,mid),late)));
    a.equal(lastTarget(s)?.id,late.id);
    for(const l of locales)a.equal(titleFor(mid,l),prayerTitle(p,l));
    const scheduled=requests(s.routine,'guest');
    a.equal(new Set(scheduled.map(r=>r.identifier)).size,14);
    const opened:string[]=[];
    const route=reminderRouter(()=>null,()=>{},(scope,id)=>{
      a.equal(scope,'guest');
      const prayer=s.routine.find(r=>r.id===id)!.prayer;
      opened.push(resume(s,prayer,false,id)!.id);
    });
    for(const r of scheduled.filter(row=>row.weekday===1)){
      a.equal(r.prayer,p.id);
      const tap={notification:{date:date.valueOf(),request:{
        identifier:r.identifier,content:{data:{scope:'guest',occurrence:r.occurrence}}
      }}};
      route(tap);
      route(tap);
    }
    a.deepEqual(opened,[mid.id,late.id]);
    const done=record(s,first.id,date);
    a.equal(Object.keys(done.log).length,1);
    a.equal(resume(done,p.id,false,first.id)?.index,0);
    a.equal(resume(done,p.id,false,other.id)?.id,late.id);
    a.deepEqual(undo(done,first.id,date),s);
  }
});
