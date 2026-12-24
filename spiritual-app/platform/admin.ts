// Operator only. No migration accepts an arbitrary connection string or SQL argument.
import {randomBytes,randomUUID} from 'node:crypto';
import {openSync,readFileSync,writeFileSync,closeSync} from 'node:fs';
import {isAbsolute,resolve,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {type Secret,digest,lock,postgres} from './db';
import {published,seed} from './indexer';
import {rollback,manifest} from './publication';
import {contentStore,stage} from './packs';
import {z} from 'zod';
import {link} from './link';
import {CAP,CARD,current} from './pricing';
import {limits} from './limits';
import {poolBalance} from './meter';
import {pruneAccess} from './identity';
import {openReports,resolveReport} from './reports';

const [cmd,arg,extra]=process.argv.slice(2);
const repo=resolve(fileURLToPath(new URL('../../',import.meta.url)));
function outside(path:string){
  if(!isAbsolute(path)||(!relative(repo,path).startsWith('..')&&!isAbsolute(relative(repo,path))))throw Error('Use an absolute path outside Git');
  return path;
}
if(!process.env.SS_STAGE_CONFIG || process.env.SS_TARGET!=='soulstride-staging')throw Error('Explicit staging config and target required');
const config:Secret=JSON.parse(readFileSync(outside(process.env.SS_STAGE_CONFIG),'utf8'));
if(/supabase/i.test(config.url))throw Error('Legacy target forbidden');
const db=postgres(config);
try{
  const {rows:[status]}=await db.query(`SELECT current_database() AS db,
    current_setting('max_connections') AS max_connections,
    (SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()) AS tls`);
  if(status.db!=='soulstride_staging'||!status.tls)throw Error('Wrong database or TLS status');
  if(cmd==='check')console.log(status);
  else if(cmd==='report'){
    const {rows:[overview]}=await db.query(`SELECT
      (SELECT count(*)::int FROM soul.evidence) AS indexed,
      (SELECT version FROM soul.channel WHERE channel='preview') AS edition,
      (SELECT count(*)::int FROM pg_stat_activity WHERE usename='soulstride_runtime') AS connections,
      (SELECT count(*)::int FROM soul.threads WHERE expires<=now()) AS expired_threads,
      pg_database_size(current_database())::text AS db_bytes`);
    const {rows:[usage]}=await db.query(`SELECT
      count(*)::int AS members_with_usage, coalesce(sum(spent),0)::text AS spent_micros,
      coalesce(sum(reserved),0)::text AS held_micros, coalesce(sum(uncertain),0)::int AS reconcile,
      coalesce(max(spent+reserved),0)::text AS peak_micros
      FROM (SELECT subject, coalesce(sum(actual),0) spent,
        coalesce(sum(hold) FILTER(WHERE status IN ('held','sent','unknown')),0) reserved,
        count(*) FILTER(WHERE status='unknown' OR (status IN ('held','sent') AND deadline<=now())) uncertain
        FROM soul.usage WHERE month=$1 GROUP BY subject) totals`,[new Date().toISOString().slice(0,7)]);
    const pool=await poolBalance(db,new Date()), cap=limits().pool;
    const {rows:[access]}=await db.query(`SELECT
      (SELECT count(*)::int FROM soul.members WHERE kind='anonymous' AND active) AS anonymous_identities,
      (SELECT count(*)::int FROM soul.reports WHERE status='open') AS open_reports`);
    const warnings=[
      Number(usage.reconcile)>0&&'Reconcile stale or uncertain reservations',
      Number(usage.peak_micros)>=CAP*0.8&&'Member above 80 percent of monthly ceiling',
      (pool.monthMicros>=cap.month*0.8||pool.previewMicros>=cap.previewMonth*0.8)&&'Anonymous pool above 80 percent of its monthly ceiling',
      pool.dayMicros>=cap.day*0.8&&'Anonymous pool above 80 percent of today’s ceiling',
      Number(access.open_reports)>0&&'Review open Guide reports',
      Number(overview.connections)>=8&&'Runtime connection headroom below three',
      Number(overview.expired_threads)>0&&'Prune expired conversations',
      (!overview.indexed||!overview.edition)&&'Check release and index',
      (!current(new Date())||Date.parse(CARD.expires)<Date.now()+7*86400000)&&'Recheck provider rates and FX'
    ].filter(Boolean);
    console.log(JSON.stringify({...overview,...usage,...access,pool:{...pool,ceilings:cap},warnings}));
    if(warnings.length)process.exitCode=2;
  }
  else if(cmd==='migrate'){
    await db.query(readFileSync(new URL('./001.sql',import.meta.url),'utf8'));
    console.log((await db.query("SELECT extversion FROM pg_extension WHERE extname='vector'")).rows);
  }else if(cmd==='access-migrate'){
    // Additive 005. Then prove the runtime login gained only what it needs.
    await db.query(readFileSync(new URL('./005-access.sql',import.meta.url),'utf8'));
    const {rows:[caps]}=await db.query(`SELECT
      has_table_privilege('soulstride_runtime','soul.devices','INSERT') AS devices,
      has_table_privilege('soulstride_runtime','soul.reports','INSERT') AS report,
      has_table_privilege('soulstride_runtime','soul.reports','SELECT') AS read_reports,
      has_table_privilege('soulstride_runtime','soul.live_consent','INSERT') AS live_consent,
      has_table_privilege('soulstride_runtime','soul.live_sessions','DELETE') AS live_sessions,
      has_table_privilege('soulstride_runtime','soul.members','UPDATE') AS member_update,
      has_table_privilege('soulstride_runtime','soul.members','INSERT') AS member_insert,
      has_function_privilege('soulstride_runtime','soul.create_anonymous(uuid,text,text,timestamptz,timestamptz)','EXECUTE') AS create_anonymous,
      has_function_privilege('soulstride_runtime','soul.erase_member(uuid,timestamptz)','EXECUTE') AS erase,
      has_function_privilege('public','soul.erase_member(uuid,timestamptz)','EXECUTE') AS public_erase`);
    if(!caps.devices||!caps.report||caps.read_reports||!caps.live_consent||!caps.live_sessions||caps.member_update||caps.member_insert||
       !caps.create_anonymous||!caps.erase||caps.public_erase)throw Error('Grant check');
    console.log(caps);
  }else if(cmd==='reports'){
    // Operator review of in-app Guide reports. Output goes to this console only.
    console.log(JSON.stringify(await openReports(db,Number(arg??50)),null,1));
  }else if(cmd==='review'){
    if(!await resolveReport(db,arg,extra,process.argv[5],new Date()))throw Error('No open report');
    console.log('Report',extra);
  }else if(cmd==='seed')console.log(await seed(db,await published()));
  else if(cmd==='invite'){
    if(!['adult','managed'].includes(arg))throw Error('adult or managed required');
    const secret=randomBytes(32).toString('base64url'), subject=randomUUID();
    const handle=openSync(outside(extra),'wx',0o600);
    try{
      await db.query(`INSERT INTO soul.members(subject,invite_hash,managed,expires)
        VALUES($1,$2,$3,now()+interval '90 days')`,[subject,digest(secret),arg==='managed']);
      writeFileSync(handle,JSON.stringify({subject,invite:secret}));
    }finally{closeSync(handle)}
    console.log('Invite created with cloud off. Deliver only through a private channel.');
  }else if(cmd==='consent'||cmd==='revoke'){
    const subject=z.uuid().parse(arg);
    await db.transaction(async tx=>{
      await lock(tx,subject);
      if(cmd==='revoke')await tx.query('UPDATE soul.members SET active=false, cloud=false WHERE subject=$1',[subject]);
      else{
        if(!['enable','disable'].includes(extra))throw Error('enable or disable required');
        const updated=await tx.query('UPDATE soul.members SET cloud=$2 WHERE subject=$1 AND active RETURNING subject',[subject,extra==='enable']);
        if(!updated.rows.length)throw Error('No active member');
      }
      if(cmd==='revoke'||extra==='disable')await tx.query('DELETE FROM soul.threads WHERE subject=$1',[subject]);
    });
  }else if(cmd==='link'){
    const keys=JSON.parse(readFileSync(outside(process.env.SS_TRUSTED_JWKS!),'utf8'));
    const claim=JSON.parse(readFileSync(outside(arg),'utf8'));
    await link(db,claim,keys);
  }else if(cmd==='prune'){
    for(const name of ['limits','threads','sessions'])await db.query('DELETE FROM soul.'+name+' WHERE expires<=now()');
    // Requires 005. Erases idle anonymous identities and expired reports.
    console.log(await pruneAccess(db,new Date()));
  }else if(cmd==='publish'){
    const bytes=readFileSync(arg);
    const pack=JSON.parse(bytes.toString('utf8'));
    const source=await published();
    const validator=new URL('../curriculum/validate.ts',import.meta.url);
    const {validatePack}=await import(validator.href);
    if(validatePack(pack,source.corpus).length)throw Error('Editorial validation failed');
    const bucket=z.string().min(3).parse(process.env.SS_PACK_BUCKET);
    await stage(db,contentStore(bucket),pack,bytes,extra);
    console.log('Published',(await manifest(db)).version);
  }else if(cmd==='rollback')console.log('Recovered',await rollback(db,arg));
  else throw Error('Unknown operation');
}catch{
  console.error('Operation failed. Check target, TLS, permissions and validated inputs.');
  process.exitCode=1;
}finally{await db.close()}
