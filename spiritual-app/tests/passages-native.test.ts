/* eslint-disable @typescript-eslint/no-require-imports -- replace native transport before loading modules */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {angKey,angStart,validateAngs,type Seed} from '../shared/v2';
import {readings} from '../mobile/passages';

// This test runs in its own Node test worker. Select the actual Android
// resolver and replace only its transport with verified seed-build files.
// No live requests or test hooks in the app.
test('native cache and bounded reader cover every group and reading crossing a 12-Ang boundary',async()=>{
  const seed:Seed=require('../dist/v2/seed.json');
  const offline:typeof import('../sources/pages')=require('../sources/pages');
  const requests=new Set<number>();
  let blocked=1429;
  async function angBlock(ang:number){
    const start=angStart(ang);
    if(start===blocked)throw Error('Offline');
    requests.add(start);
    const ref=seed.manifest.chunks[angKey(ang)];
    const bytes=readFileSync('dist/v2/objects/'+ref.sha256+'.json','utf8');
    assert.equal(createHash('sha256').update(bytes).digest('hex'),ref.sha256);
    return validateAngs(JSON.parse(bytes),start);
  }
  const segments=require.resolve('../mobile/segments'),pages=require.resolve('../sources/pages');
  const oldPages=require.cache[pages],oldSegments=require.cache[segments];
  const inject=(key:string,value:unknown)=>{
    require.cache[key]={...module,filename:key,loaded:true,exports:value};
  };
  try{
    inject(segments,{angBlock,seed});
    const native:typeof import('../sources/pages.native')=require('../sources/pages.native');
    inject(pages,native);
    const {passageWindow,passageAnchor}:typeof import('../mobile/reader/passageWindow')=require('../mobile/reader/passageWindow');
    const {getAng}:typeof import('../sources/reader')=require('../sources/reader');
    const last=readings().at(-1)!;
    assert.equal(native.pageText(1430),'');
    await assert.rejects(passageWindow(last),/Offline/);
    blocked=0;
    assert.deepEqual(await passageWindow(last,()=>true),[]);
    assert.equal((await passageWindow(last)).at(-1)?.line.id,'sg.1430.CUSP');
    await assert.rejects(passageWindow({...last,first:'jp.001'}),/Wrong passage/);

    const ids:string[]=[],groups=new Map<string,{first:number;last:number;ids:string[]}>();
    for(let a=1;a<=1430;a++){
      for(const row of offline.pageText(a).split('\n')){
        const [id,,group]=row.split('\t',3);
        const g=groups.get(group)??{first:a,last:a,ids:[]};
        g.last=a;g.ids.push(id);
        groups.set(group,g);
        ids.push(id);
      }
    }
    // Japji is wholly inside the first download. Beyond it the raw groups
    // are the same boundaries as getPassage, including the 399-row TNM.
    const crossing=[...groups].filter(([,g])=>angStart(g.first)!==angStart(g.last));
    assert.equal(crossing.length,91);
    for(const [key,g] of crossing){
      const resolved:string[]=[];
      for(let a=g.first;a<=g.last;a++){
        await native.ensureAng(a);
        resolved.push(...getAng(a).filter(l=>l.groupId===key).map(l=>l.id));
      }
      assert.deepEqual(resolved,g.ids,key);
    }
    const flattened:string[]=[];
    let windows=0;
    for(const u of readings()){
      const rows=await passageWindow(u);
      if(angStart(u.ang)!==angStart(u.endAng))windows++;
      assert.deepEqual(rows.map(r=>r.line.id),ids.slice(u.start-1,u.end));
      for(const row of rows){
        assert.equal(row.at.seq,'ang:'+row.line.ang);
        assert.equal(row.at.id,row.line.id);
      }
      for(const a of u.anchors){
        const order=rows.find(row=>row.line.id===a.id)!.line.order;
        const at=passageAnchor(rows,{id:u.id,line:a.id,offset:.4,order});
        assert.equal(at.id,a.id);assert.equal(at.offset,.4);
      }
      flattened.push(...rows.map(r=>r.line.id));
    }
    assert.equal(windows,92);
    assert.deepEqual(flattened,ids);
    assert.equal(requests.size,119); // 120 blocks less the wholly seeded first block.
    assert.equal(native.pageText(14),''); // evicted
    assert.equal(native.pageText(1430),offline.pageText(1430));
    assert.equal((await passageWindow(readings()[8]))[6].line.id,'jp.067');
  }finally{
    if(oldPages)require.cache[pages]=oldPages;else delete require.cache[pages];
    if(oldSegments)require.cache[segments]=oldSegments;else delete require.cache[segments];
  }
});
