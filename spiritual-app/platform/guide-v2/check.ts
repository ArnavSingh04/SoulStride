// Read-only staging checks against a specific verified build, including
// an inactive candidate. No API credentials, app sessions or inference.
import {readFileSync} from 'node:fs';
import {published,seed} from '../indexer';
import {cachePath,readCache} from './cache';
import {catalogue} from './catalogue';
import {evaluate,evaluateDevelopment,evaluateUnannotated} from './evaluation';
import {prepare,stageIndex,verifyIndex} from './publication';

async function main(){
  const [mode,revision,suite]=process.argv.slice(2);
  const run=async(...params:Parameters<typeof evaluate>)=>{
    if(suite==='unannotated'||revision==='unannotated')return evaluateUnannotated(...params);
    await evaluate(...params);
    const full=suite==='all'||mode==='offline'&&revision==='all';
    if(full||suite==='development'||revision==='development')await evaluateDevelopment(...params);
    if(full)await evaluateUnannotated(...params);
  };
  const source=await published();
  const c=await catalogue(source);
  const offline=mode==='offline';
  if(!offline&&(mode!=='staging'||!/^[a-f0-9]{64}$/.test(revision)))throw Error('Use offline or staging <revision>');
  const cache=revision==='lexical'&&offline?null:readCache(cachePath());
  const candidate=await prepare(cache?.done??null,c);
  const vectors=cache?.done??new Map();
  if(offline){
    const {fresh}=await import('../test/fixture');
    const db=await fresh();
    try{
      await seed(db,source);
      await db.exec(readFileSync(new URL('../002-guide.sql',import.meta.url),'utf8'));
      await stageIndex(db,candidate);
      const coverage=await verifyIndex(db,candidate.revision);
      console.log(JSON.stringify({mode,...coverage}));
      await db.exec('SET ROLE soul_api');
      await run(db,{build:coverage.build,semantic:!!coverage.model},c,vectors);
    }finally{await db.close()}
  }else{
    if(candidate.revision!==revision)throw Error('Local revision differs');
    const {withStaging}=await import('./operator');
    await withStaging(async db=>{
      const coverage=await verifyIndex(db,revision);
      console.log(JSON.stringify({mode,...coverage}));
      await run(db,{build:coverage.build,semantic:!!coverage.model},c,vectors);
    });
  }
}

main().catch((error:unknown)=>{
  const message=error instanceof Error?error.message:'';
  const safe=/^(Missing synthetic vector for trial \d+|Unresolvable support|Check exact retrieval|Local revision differs|Incomplete semantic cache)$/.test(message);
  console.error('Guide retrieval check failed.',safe?message:'Check identity, revision, schema and cache.');
  process.exitCode=1;
});
