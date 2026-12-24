// Guide index schema 3: offline build, verification and staging operations.
// Only 'embed' calls a paid service (Titan, bounded). Only 'stage' and
// 'activate' write to staging, and only the lead runs them.
//
// Private inputs (outside Git) in SS_GUIDE_DIR:
//   vectors-<base>.json     vectors of the base schema 2 build (snapshot.ts pull)
//   titan-v2-256.jsonl      checksummed journal of reading embeddings (embed)
//
//   tsx guide-v3/release.ts plan
//   SS_GUIDE_INDEX=bounded AWS_PROFILE=soulstride AWS_REGION=ap-southeast-2 tsx guide-v3/release.ts embed
//   tsx guide-v3/release.ts build  <base revision>                 prints the candidate revision
//   tsx guide-v3/release.ts verify <base revision> <pglite dir>    offline: stage, verify, audit, rollback rehearsal
//   SS_TARGET=soulstride-staging SS_STAGE_CONFIG=<migration.json> tsx guide-v3/release.ts migrate|status
//   ... tsx guide-v3/release.ts stage <base revision>              upload candidate, pointer unchanged
//   ... tsx guide-v3/release.ts staging-verify <candidate>
//   ... tsx guide-v3/release.ts activate <target> <expected current>
import {cpSync,existsSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {CARD,cost} from '../pricing';
import {catalogue} from '../guide-v2/catalogue';
import {cachePath,estimate,fill,readCache} from '../guide-v2/cache';
import {titan,type Embedding} from '../guide-v2/titan';
import {activate,activeRevision,prepare,readingJobs,stageIndex,verifyIndex} from './publication';
import {localDatabase,privateDir,readSnapshot,withStagingOperator} from './local';
import {audit,probeJobs} from './audit';

const [cmd,a,b]=process.argv.slice(2);
const hex=/^[a-f0-9]{64}$/;

function vectors(base:string){
  const dir=privateDir();
  const merged=new Map<string,Embedding>(readSnapshot(base,dir));
  const path=cachePath(dir);
  if(existsSync(path))for(const [k,v] of readCache(path).done)merged.set(k,v);
  return merged;
}

async function main(){
  if(cmd==='plan'){
    const c=await catalogue();
    const p=await prepare(null,c);
    const {batches,...m}=p.manifest;
    console.log({...m,batches:batches.length,lexicalOnlyRevision:p.revision});
    const dir=process.env.SS_GUIDE_DIR?privateDir():undefined;
    console.log(estimate(await readingJobs(c),dir&&existsSync(cachePath(dir))?readCache(cachePath(dir)):undefined));
    return;
  }
  if(cmd==='embed'){
    if(process.env.SS_GUIDE_INDEX!=='bounded'||process.env.AWS_PROFILE!=='soulstride'||process.env.AWS_REGION!==CARD.region)
      throw Error('Explicit bounded opt-in required');
    const jobs=[...await readingJobs(),...probeJobs()];
    await fill(jobs,cachePath(privateDir()),titan());
    return;
  }
  if(cmd==='build'){
    if(!hex.test(a))throw Error('Base revision required');
    const p=await prepare(vectors(a));
    const {batches,...m}=p.manifest;
    writeFileSync(join(privateDir(),'build-'+p.revision+'.json'),JSON.stringify(p.manifest));
    console.log({...m,batches:batches.length,revision:p.revision});
    return;
  }
  if(cmd==='verify'){
    // Offline verification on a copy of the verified base database: stage the
    // candidate next to the base build, verify every stored digest, audit
    // retrieval and false friends, then rehearse activation and rollback.
    if(!hex.test(a)||!b)throw Error('Base revision and base PGlite directory required');
    const p=await prepare(vectors(a));
    const work=join(privateDir(),'verify-'+p.revision.slice(0,12));
    rmSync(work,{recursive:true,force:true});
    cpSync(b,work,{recursive:true});
    const db=await localDatabase(work);
    try{
      const before=await activeRevision(db);
      if(before!==a)throw Error('Base database is not on the base revision');
      await stageIndex(db,p,(n,t)=>{if(n%40===0||n===t)console.log('staged',n,'of',t)});
      const verified=await verifyIndex(db,p.revision);
      console.log(verified);
      await activate(db,p.revision,a);
      const report=await audit(db);
      await activate(db,a,p.revision);
      if(await activeRevision(db)!==a)throw Error('Rollback rehearsal failed');
      const out={candidate:p.revision,base:a,verified,audit:report,rollback:'ok',at:new Date().toISOString()};
      writeFileSync(join(privateDir(),'verify-'+p.revision+'.json'),JSON.stringify(out,null,1));
      console.log(JSON.stringify({candidate:p.revision,readings:(verified as {readings?:number}).readings,falseFriends:report.falseFriends.summary,
        coverage:report.coverage.summary,rollback:'ok'},null,1));
    }finally{await db.close()}
    return;
  }
  if(cmd==='reconcile'){
    // An embedding whose acknowledgement was lost stays reserved and is never
    // replayed automatically. After the operator has checked the provider
    // metrics, release those keys for one more dispatch. Their possible
    // charge is reported so it can be added to the spend record.
    if(process.env.SS_GUIDE_RECONCILE!=='after-review')throw Error('Explicit reconciliation opt-in required');
    const path=cachePath(privateDir());
    const cache=readCache(path);
    const {appendFileSync}=await import('node:fs');
    const {digest}=await import('../db');
    for(const key of cache.unknown){
      const value={key,state:'throttled' as const};
      appendFileSync(path,JSON.stringify([value,digest(JSON.stringify(value))])+'\n');
    }
    console.log({released:cache.unknown.size,upperBoundMicroAUDEach:cost({embedding:8192,input:0,output:0})});
    return;
  }
  if(cmd==='local'){
    // A private evaluation database: the verified base copy plus the
    // candidate, staged, verified and active. Never used for staging.
    const out=process.argv[5];
    if(!hex.test(a)||!b||!out)throw Error('Base revision, base PGlite directory and output directory required');
    const p=await prepare(vectors(a));
    rmSync(out,{recursive:true,force:true});
    cpSync(b,out,{recursive:true});
    const db=await localDatabase(out);
    try{
      await stageIndex(db,p);
      console.log(await verifyIndex(db,p.revision));
      await activate(db,p.revision,await activeRevision(db));
      console.log({active:await activeRevision(db)});
    }finally{await db.close()}
    return;
  }
  await withStagingOperator(async db=>{
    if(cmd==='migrate'){
      await db.query(readFileSync(new URL('../006-guide-readings.sql',import.meta.url),'utf8'));
      const {rows:[caps]}=await db.query(`SELECT has_table_privilege('soulstride_runtime','soul.guide_readings','SELECT') AS reader,
        has_table_privilege('soulstride_runtime','soul.guide_readings','INSERT') AS writer`);
      if(!caps?.reader||caps.writer)throw Error('Role check');
    }else if(cmd==='stage'){
      if(!hex.test(a))throw Error('Base revision required');
      const p=await prepare(vectors(a));
      const before=await activeRevision(db);
      await stageIndex(db,p,(n,t)=>{if(n%20===0||n===t)console.log('staged',n,'of',t)});
      console.log(await verifyIndex(db,p.revision));
      if(await activeRevision(db)!==before)throw Error('Pointer moved');
    }else if(cmd==='staging-verify'){
      if(!hex.test(a))throw Error('Candidate revision required');
      console.log(await verifyIndex(db,a));
    }else if(cmd==='activate'){
      if(!(hex.test(a)||a==='pilot')||!(hex.test(b)||b==='pilot'))throw Error('Target and expected revisions required');
      console.log(await activate(db,a,b));
    }else if(cmd!=='status')throw Error('Unknown command');
    const {rows:[info]}=await db.query(`SELECT pg_database_size(current_database())::text AS database_bytes,
      pg_total_relation_size('soul.guide_lines')::text AS line_bytes,pg_total_relation_size('soul.guide_spans')::text AS span_bytes,
      CASE WHEN to_regclass('soul.guide_readings') IS NULL THEN NULL ELSE pg_total_relation_size('soul.guide_readings')::text END AS reading_bytes`);
    console.log({active:await activeRevision(db),...info});
  });
}
main().catch((error:unknown)=>{
  const code=String((error as {code?:string})?.code);
  console.error('Guide index operation failed:',error instanceof Error&&!/postgres|password/i.test(error.message)?error.message:'',
    /^[0-9A-Z]{5}$/.test(code)?code:'');
  process.exitCode=1;
});
