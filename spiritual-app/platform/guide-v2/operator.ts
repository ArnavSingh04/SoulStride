import {readFileSync} from 'node:fs';
import {isAbsolute} from 'node:path';
import {postgres,type Secret} from '../db';
export async function withStaging<T>(fn:(db:ReturnType<typeof postgres>)=>Promise<T>){
  const file=process.env.SS_STAGE_CONFIG;
  if(process.env.SS_TARGET!=='soulstride-staging'||!file||!isAbsolute(file))throw Error('Explicit staging config required');
  const config:Secret=JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''));
  const url=new URL(config.url);
  if(!config.ca||!url.hostname.endsWith('.proxy.rlwy.net')||url.username!=='soulstride_migration'||
     url.pathname!=='/soulstride_staging')throw Error('Wrong staging configuration');
  const db=postgres(config);
  try{
    const {rows:[row]}=await db.query('SELECT current_database() AS db,current_user AS login,ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()');
    if(!row?.ssl||row.db!=='soulstride_staging'||row.login!==url.username)throw Error('Staging TLS or login check failed');
    return await fn(db);
  }finally{await db.close()}
}
