// Run once, on the selected staging service. Runtime receives a login, never owner rights.
import {readFileSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {postgres,type Secret} from './db';
if(process.env.SS_TARGET!=='soulstride-staging'||!process.env.SS_STAGE_CONFIG)throw Error('Missing target');
const read=(file:string)=>JSON.parse(readFileSync(file,'utf8')) as Secret;
const migration=read(process.env.SS_STAGE_CONFIG);
const runtime=read(join(dirname(process.env.SS_STAGE_CONFIG),'runtime.json'));
const owner=new URL(migration.url),user=new URL(runtime.url);
if(!owner.hostname.endsWith('.proxy.rlwy.net')||owner.host!==user.host||!migration.ca||migration.ca!==runtime.ca||
  owner.username!=='soulstride_migration'||user.username!=='soulstride_runtime'||owner.pathname!=='/soulstride_staging'||
  owner.pathname!==user.pathname||!/^[a-f0-9]{80}$/.test(user.password))throw Error('Unexpected database config');
const db=postgres(migration);
try{
  await db.transaction(async tx=>{
    const {rows:[info]}=await tx.query('SELECT current_database() AS db, current_user AS login, ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()');
    if(!info?.ssl||info.db!=='soulstride_staging'||info.login!==owner.username)throw Error('Wrong environment');
    if(!(await tx.query("SELECT 1 FROM pg_roles WHERE rolname='soulstride_runtime'")).rows.length){
      await tx.query("CREATE ROLE soulstride_runtime LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS CONNECTION LIMIT 10 PASSWORD '"+user.password+"'");
    }
    await tx.query("REVOKE CONNECT, TEMP ON DATABASE soulstride_staging FROM PUBLIC");
    await tx.query("GRANT CONNECT ON DATABASE soulstride_staging TO soulstride_runtime");
    await tx.query("GRANT soul_api TO soulstride_runtime");
  });
  const limited=postgres(runtime);
  try{
    const {rows:[info]}=await limited.query(`SELECT ssl,version,rolsuper,rolbypassrls,rolconnlimit,
      has_table_privilege('soul.members','UPDATE') AS member_write,
      has_table_privilege('soul.evidence','SELECT') AS evidence_read
      FROM pg_stat_ssl,pg_roles WHERE pid=pg_backend_pid() AND rolname=current_user`);
    if(!info?.ssl||info.rolsuper||info.rolbypassrls||info.rolconnlimit!==10||info.member_write||!info.evidence_read)throw Error('Role validation failed');
    console.log(info);
  }finally{await limited.close()}
}catch{console.error('Staging login setup or permissions check failed');process.exitCode=1}
finally{await db.close()}
