// Run from spiritual-app after building dist/v2:
//   node --import tsx scripts/audit-reader.cjs
// Offline diagnostic only. No device, service, storage writes or credentials.
// The child process substitutes immutable local objects for the native transport.
// Its module cache is disposable. The ordinary projection remains untouched.
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {spawnSync}=require('node:child_process');
const {readFileSync}=require('node:fs');
const {createRequire}=require('node:module');
const path=require('node:path');
const local=createRequire(path.resolve('package.json'));
const seed=local('./dist/v2/seed.json');
const {validateManifest,validateAngs,angStart,angKey,windowWidth}=local('./shared/v2.ts');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const manifest=validateManifest(seed.manifest);
const turn=()=>new Promise(resolve=>setImmediate(resolve));

function object(ang){
  const d=manifest.chunks[angKey(ang)];
  const bytes=readFileSync('dist/v2/objects/'+d.sha256+'.json');
  assert.equal(bytes.length,d.bytes,angKey(ang));
  assert.equal(hash(bytes),d.sha256,angKey(ang));
  return validateAngs(JSON.parse(bytes),angStart(ang));
}

function selections(lines){
  const {resolveLayers,preset}=local('./mobile/layers.ts');
  const {studyLayers}=local('./sources/study/index.ts');
  const flags=['roman','script','meaning','translation','original'];
  const gum=/[\u0a00-\u0a7f]/u;
  let checked=0,substitutions=0;
  // The selected language matches the UI language here. Deliberately chosen
  // Punjabi notes in other interfaces are a different, permitted setting.
  for(const locale of ['en','hi','pa']){
    for(let mask=1;mask<2**flags.length;mask++){
      const values=Object.fromEntries(flags.map((k,i)=>[k,!!(mask&(1<<i))]));
      const state=Object.assign(preset(locale),{locale},values);
      for(const line of lines){
        const layers=resolveLayers(line,state);
        const study=studyLayers(line,locale);
        const translation=line.translations?.[locale]?.text??study?.translation?.text;
        const meaning=line.meanings?.[locale]?.text??study?.meaning?.text;
        const expected=[
          state.original&&'original',state.roman&&'roman',state.script&&'devanagari',
          state.translation&&translation&&'translation',
          state.meaning&&meaning&&'meaning'
        ].filter(Boolean);
        if(!expected.length){
          expected.push('fallback');
          substitutions++;
        }
        if(layers.length!==expected.length||layers.some((l,i)=>!l.text?.trim()||
          l.kind!==expected[i]||(!state.original&&locale!=='pa'&&gum.test(l.text))||
          (l.kind==='original'&&l.text!==line.original)||
          (l.kind==='translation'&&l.text!==translation)||
          (l.kind==='meaning'&&l.text!==meaning))){
          throw Error('Layer mismatch at '+line.id+' '+locale+' '+mask);
        }
        checked++;
      }
    }
  }
  return {checked,substitutions};
}

function coverage(){
  const {corpus,unpack}=local('./sources/index.ts');
  const {pageText}=local('./sources/pages.ts');
  const {initialRows}=local('./mobile/reader/window.ts');
  const {occurrence,remember,resume}=local('./mobile/reading.ts');
  const published=local('./sources/aids/coverage.json');
  const byId=new Map(),groups=new Map(),sggs=[];
  let blocks=0,complete=0,partial=0,without=0,through100=0,anchors=0,mapped=0;
  for(let start=1;start<=1430;start+=windowWidth){
    const {pages}=object(start);
    blocks++;
    for(const [k,text] of Object.entries(pages)){
      const ang=Number(k);
      assert.equal(text,pageText(ang),'Projection '+ang);
      if(ang<=13)assert.equal(seed.pages[ang],text,'Seed '+ang);
      const lines=text.split('\n').map(unpack);
      const count=lines.filter(l=>l.meanings).length;
      if(count===lines.length)complete++;
      else if(count)partial++;
      else without++;
      if(ang<=100)through100+=lines.length;
      for(const [i,line] of lines.entries()){
        assert.equal(line.order,sggs.length+1);
        assert.equal(line.ang,ang);
        assert.ok(!byId.has(line.id),line.id);
        byId.set(line.id,line);
        sggs.push(line);
        if(!groups.has(line.groupId))groups.set(line.groupId,[]);
        groups.get(line.groupId).push(line);
        if(line.meanings)mapped++;
        if(i===0||i===lines.length-1||(line.order>=4025&&line.order<=4043)){
          const at=occurrence('ang:'+ang,i);
          assert.equal(at.id,line.id);
          const rows=initialRows(at);
          assert.equal(rows[0].line.order,Math.max(1,line.order-12));
          assert.equal(rows.at(-1).line.order,Math.min(60555,line.order+47));
          const saved=remember({positions:{},bookmarks:[]},{...at,offset:0.623});
          const resumed=resume(saved,'ang:'+ang);
          assert.equal(resumed.id,line.id);
          assert.equal(resumed.index,i);
          assert.equal(resumed.offset,0.623);
          anchors++;
        }
      }
    }
  }
  const tail=groups.get(sggs[through100-1].groupId).at(-1);
  assert.equal(through100,4031);
  assert.equal(tail.groupId,'8Q6');
  assert.equal(tail.order,4040);
  assert.equal(tail.ang,101);
  assert.ok(sggs.slice(0,tail.order).every(line=>line.meanings));
  assert.equal(sggs.length,60555);
  assert.equal(complete+partial+without,1430);
  const dasam=corpus.lines.filter(line=>line.id.startsWith('dg.'));
  const panthic=corpus.lines.filter(line=>line.id.startsWith('ar.'));
  assert.equal(dasam.length,965);
  assert.equal(panthic.length,17);
  const primary=new Map(corpus.lines.map(line=>[line.id,line]));
  const prayers=Object.fromEntries(corpus.prayers.map(p=>{
    const count=p.lineIds.filter(id=>primary.get(id)?.meanings).length;
    assert.equal(count,p.lineIds.length,p.id);
    return [p.id,count];
  }));
  for(const entry of manifest.catalog){
    for(const id of entry.lineIds)assert.ok(byId.get(id)?.meanings,'Lesson '+entry.id+' '+id);
  }
  const partialGroups=[];
  for(const [id,lines] of groups){
    const n=lines.filter(l=>l.meanings).length;
    if(n&&n!==lines.length)partialGroups.push({id,mapped:n,total:lines.length});
  }
  for(const lang of ['en','hi','pa']){
    assert.equal(published.SGGS.meanings[lang],mapped);
    assert.equal(published.selectedDasam.meanings[lang],dasam.length);
    assert.equal(published.panthicArdas.meanings[lang],panthic.length);
  }
  const unmapped=[];
  for(const line of sggs){
    if(line.meanings)continue;
    let range=unmapped.at(-1);
    if(!range||range.end!==line.order-1){
      range={start:line.order,first:line.id};
      unmapped.push(range);
    }
    range.end=line.order;
    range.last=line.id;
  }
  assert.deepEqual(unmapped,published.SGGS.unmapped);
  const layers=selections([...sggs,...dasam,...panthic]);
  return {version:manifest.version,lessons:manifest.catalog.length,blocks,anchors,through100,
    throughGroup:tail.order,closingId:tail.id,total:sggs.length,mapped,unmappedCount:sggs.length-mapped,
    angs:{complete,partial,without},prayers,partialGroups,unmapped,layers};
}

async function nativeCache(){
  let calls=0,failures=0,edges=0,movements=0,bounded=0;
  const blocked=new Set([13]),requests=new Map();
  async function angBlock(n){
    const start=angStart(n);
    calls++;
    requests.set(start,1+(requests.get(start)??0));
    if(blocked.has(start)){failures++;throw Error('Fixture unavailable')}
    return object(n);
  }
  // Import native page logic in a separate Node process without loading Expo.
  const set=(file,exports)=>{
    const id=local.resolve(file);
    local.cache[id]={id,filename:id,loaded:true,exports};
  };
  set('./mobile/segments.ts',{seed,angBlock});
  const api=local('./sources/pages.native.ts');
  set('./sources/pages.ts',api);
  const {initialRows,extend,openingEdges,boundary,maxRows}=local('./mobile/reader/window.ts');
  const {occurrence,fullTarget,locate,remember,lastAng,resume}=local('./mobile/reading.ts');
  const {getAng}=local('./sources/reader.ts');
  const {corpus}=local('./sources/index.ts');
  // No cached remote pages yet. The ten named prayers must each open,
  // traverse and resume in this state, including SGGS and mixed-source rows.
  let offlinePrayerLinks=0;
  for(const p of corpus.prayers){
    let rows=initialRows(occurrence(p.id,0));
    const list=rows.map(r=>r.at.id);
    while(!boundary(rows.at(-1),1)){
      const prior=rows.at(-1).at.index;
      rows=extend(rows,1);
      assert.ok(rows.at(-1).at.index>prior,p.id);
      list.push(...rows.filter(r=>r.at.index>prior).map(r=>r.at.id));
    }
    assert.deepEqual(list,p.lineIds);
    const mid=occurrence(p.id,Math.floor(list.length/2),false,'fixture');
    const state=remember({positions:{}},mid);
    assert.deepEqual(fullTarget(resume(state,p.id,false,'fixture')),mid);
    offlinePrayerLinks+=list.length;
  }
  assert.equal(calls,0);
  assert.equal(offlinePrayerLinks,4092);
  assert.equal(getAng(14).length,0);
  const anchor=occurrence('ang:13',getAng(13).length-1);
  const start=initialRows(anchor);
  assert.equal(start.at(-1).line.ang,13);
  assert.ok(openingEdges(start,anchor,720).after);
  await assert.rejects(api.ensureAng(14),/Fixture unavailable/);
  assert.equal(extend(start,1),start);
  await api.ensureAng(13);
  await turn();
  assert.equal(extend(start,1),start);
  blocked.clear();
  await Promise.all(Array.from({length:12},()=>api.ensureAng(14)));
  await turn();
  assert.equal(requests.get(13)-failures,1,'Requests should share the same pending block');
  assert.equal(extend(start,1)[start.length].line.ang,14);

  for(const dir of [1,-1]){
    const ang=dir===1?1:1430;
    await api.ensureAng(ang);
    await turn();
    const at=occurrence('ang:'+ang,dir===1?0:getAng(ang).length-1);
    let rows=initialRows(at);
    while(true){
      const edge=dir===1?rows.at(-1):rows[0];
      if(boundary(edge,dir))break;
      let next=extend(rows,dir);
      if(next===rows){
        await api.ensureAng(edge.line.ang+dir);
        next=extend(rows,dir);
        assert.notEqual(next,rows);
        edges++;
      }
      const left=next[0].line.order,right=next.at(-1).line.order;
      // Progress plus overlap gives termination and rules out gaps.
      assert.ok(left<edge.line.order&&right>edge.line.order);
      assert.ok(next.every((r,i)=>r.line.order===left+i));
      assert.ok(next.length<=maxRows);
      if(next.length===maxRows)bounded++;
      const t={...edge.at,offset:0.483};
      const saved=remember({positions:{},bookmarks:[],routine:[]},t);
      const resumed=lastAng(saved);
      assert.equal(resumed.id,t.id);
      assert.equal(resumed.index,t.index);
      assert.equal(resumed.offset,0.483);
      rows=next;
      movements++;
    }
    assert.equal((dir===1?rows.at(-1):rows[0]).line.order,dir===1?60555:1);
  }
  const from=locate('sg.1430.CUSP');
  assert.equal(from.id,'sg.1430.CUSP');
  await api.ensureAng(1430);
  await turn();
  assert.equal(fullTarget(from).id,'sg.1430.CUSP');
  return {edges,movements,bounded,calls,failures,windowWidth,offlinePrayerLinks,requestedFixtureBlocks:requests.size};
}

if(process.argv[2]==='--fixture'){
  nativeCache().then(result=>console.log(JSON.stringify(result))).catch(e=>{console.error(e);process.exitCode=1});
}else{
  const fixture=spawnSync(process.execPath,['--import','tsx',process.argv[1],'--fixture'],{encoding:'utf8',windowsHide:true});
  if(fixture.status!==0)throw fixture.error??Error(fixture.stderr||'Reader cache check failed');
  const report={coverage:coverage(),nativeCacheFixture:JSON.parse(fixture.stdout)};
  console.log(JSON.stringify(report,null,2));
}
