// No inference. Only the explicit 'migrate', 'stage' and 'activate' commands write.
// Verify the dedicated Railway service and its recovery point before this CLI.
import {readFileSync} from 'node:fs';
import {withStaging} from './operator';
import {activate,activeRevision,prepare,stageIndex,verifyIndex} from './publication';
import {cachePath,readCache} from './cache';

const [cmd,revision,expected]=process.argv.slice(2);
const isRevision=(value:string)=>value==='pilot'||/^[a-f0-9]{64}$/.test(value);
async function main(){
  if(cmd==='plan'||cmd==='stage'){
    const cache=revision==='lexical'?null:readCache(cachePath());
    const candidate=await prepare(cache?.done??null);
    const {batches,...manifest}=candidate.manifest;
    console.log({...manifest,batches:batches.length,sha256:candidate.revision});
    if(cmd==='plan')return;
    if(!cache&&expected!=='explicitly-lexical')throw Error('Incomplete cache');
    await withStaging(async db=>{
      const before=await activeRevision(db);
      await stageIndex(db,candidate,(n,total)=>{if(n%10===0||n===total)console.log('staged batches',n,total)});
      console.log(await verifyIndex(db,candidate.revision));
      const after=await activeRevision(db);
      console.log({before,after});
      if(before!==after)throw Error('Pointer moved');
    });
    return;
  }
  if(!['migrate','status','verify','activate'].includes(cmd))throw Error('Unknown command');
  await withStaging(async db=>{
    if(cmd==='migrate'){
      await db.query(readFileSync(new URL('../002-guide.sql',import.meta.url),'utf8'));
      const {rows:[caps]}=await db.query(`SELECT extversion AS pgvector,
        has_table_privilege('soulstride_runtime','soul.guide_spans','SELECT') AS reader,
        has_table_privilege('soulstride_runtime','soul.guide_channel','UPDATE') AS publisher
        FROM pg_extension WHERE extname='vector'`);
      if(!caps?.reader||caps.publisher)throw Error('Role check');
      console.log(caps);
    }
    if(cmd==='verify')console.log(await verifyIndex(db,revision));
    if(cmd==='activate'){
      if(!isRevision(revision)||!isRevision(expected))throw Error('Expected active and candidate revisions required');
      console.log(await activate(db,revision,expected));
    }
    const active=await activeRevision(db);
    const {rows:[info]}=await db.query(`SELECT pg_database_size(current_database())::text AS database_bytes,
      pg_total_relation_size('soul.guide_spans')::text AS span_bytes,
      pg_total_relation_size('soul.guide_lines')::text AS line_bytes`);
    console.log({active,...info});
  });
}

main().catch((error:unknown)=>{
  // A provider or driver exception can contain credentials, SQL or payloads.
  const code=String((error as {code?:string})?.code);
  console.error('Guide index operation failed. Check staging identity, schema, cache and hashes.',
    /^[0-9A-Z]{5}$/.test(code)?code:'');
  process.exitCode=1;
});
