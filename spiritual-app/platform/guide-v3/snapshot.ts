// Operator tooling, never bundled. Copies the vectors of the ACTIVE staging
// Guide index in a read-only transaction so an evaluation can run locally on
// exactly the same retrieval data. No user tables are read. The copy lives in
// SS_GUIDE_DIR, a private directory outside Git.
//
//   SS_TARGET=soulstride-staging SS_STAGE_CONFIG=<private migration.json>
//   SS_GUIDE_DIR=<private dir> tsx guide-v3/snapshot.ts pull
//   SS_GUIDE_DIR=<private dir> tsx guide-v3/snapshot.ts local <revision> <pglite dir>
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';

import {activate,activeRevision,prepare,stageIndex,verifyIndex} from '../guide-v2/publication';
import {localDatabase,privateDir,readSnapshot,withStagingOperator,type Snapshot} from './local';

async function pull(){
  const dir=privateDir();
  await withStagingOperator(async db=>{
    const result=await db.transaction(async tx=>{
      await tx.query('SET TRANSACTION READ ONLY');
      const revision=await activeRevision(tx);
      if(revision==='pilot')throw Error('No active semantic build');
      const {rows:[b]}=await tx.query('SELECT build,manifest FROM soul.guide_builds WHERE revision=$1',[revision]);
      const build=Number(b.build);
      const {rows:counts}=await tx.query(`SELECT kind,count(*)::int AS n,count(embedding)::int AS vectors
        FROM soul.guide_spans WHERE build=$1 GROUP BY kind ORDER BY kind`,[build]);
      const {rows:[lines]}=await tx.query(`SELECT count(*)::int AS n,count(DISTINCT ang)::int AS angs,
        count(DISTINCT passage)::int AS passages FROM soul.guide_lines WHERE build=$1`,[build]);
      const {rows:[pointer]}=await tx.query('SELECT changed FROM soul.guide_channel WHERE id=1');
      const {rows:builds}=await tx.query('SELECT build,revision,created FROM soul.guide_builds ORDER BY build');
      const {rows}=await tx.query('SELECT input_hash,embedding::text AS v FROM soul.guide_spans WHERE build=$1 AND embedding IS NOT NULL',[build]);
      const vectors:Record<string,number[]>={};
      for(const r of rows)vectors[String(r.input_hash)]=JSON.parse(String(r.v));
      return {revision,build,manifest:b.manifest as {model:string;dimensions:number},counts,lines:lines as {n:number;angs:number;passages:number},pointer,builds,vectors};
    });
    const counts:Record<string,number>={lines:result.lines.n,angs:result.lines.angs,passages:result.lines.passages};
    for(const c of result.counts as {kind:string;n:number;vectors:number}[]){counts[c.kind]=c.n;counts[c.kind+'Vectors']=c.vectors}
    const snapshot:Snapshot={revision:result.revision,build:result.build,pulledAt:new Date().toISOString(),
      model:String(result.manifest.model),dimensions:Number(result.manifest.dimensions),counts,vectors:result.vectors};
    writeFileSync(join(dir,'vectors-'+result.revision+'.json'),JSON.stringify(snapshot));
    console.log(JSON.stringify({active:result.revision,build:result.build,changed:result.pointer?.changed,counts,
      builds:(result.builds as {build:number;revision:string;created:string}[]).map(b=>({build:b.build,revision:b.revision.slice(0,12),created:b.created}))},null,1));
  });
}

async function local(revision:string,dataDir:string){
  privateDir(dataDir);
  const vectors=readSnapshot(revision);
  const candidate=await prepare(vectors);
  if(candidate.revision!==revision)throw Error('Local catalogue and notes do not reproduce '+revision+' (got '+candidate.revision+')');
  const db=await localDatabase(dataDir);
  try{
    await stageIndex(db,candidate);
    console.log(await verifyIndex(db,revision));
    const before=await activeRevision(db);
    if(before!==revision)await activate(db,revision,before);
    console.log({active:await activeRevision(db)});
  }finally{await db.close()}
}

const [cmd,a,b]=process.argv.slice(2);
if(cmd==='pull')pull().catch(e=>{console.error('Snapshot failed',e instanceof Error?e.message:'');process.exitCode=1});
else if(cmd==='local')local(a,b).catch(e=>{console.error('Local index failed',e instanceof Error?e.message:'');process.exitCode=1});
