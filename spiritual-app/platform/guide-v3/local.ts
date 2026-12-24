// Shared operator helpers for local evaluation and offline index checks.
// Never bundled into the Lambda.
import {existsSync,mkdirSync,readFileSync} from 'node:fs';
import {dirname,isAbsolute,join} from 'node:path';
import {PGlite} from '@electric-sql/pglite';
import {vector} from '@electric-sql/pglite-pgvector';
import {dimensions,type Embedding} from '../guide-v2/titan';
import {CARD} from '../pricing';
import type {DB} from '../db';

export function privateDir(path=process.env.SS_GUIDE_DIR??''){
  if(!isAbsolute(path))throw Error('SS_GUIDE_DIR must be an absolute private directory');
  for(let p=path;;p=dirname(p)){
    if(existsSync(join(p,'.git')))throw Error('Use a directory outside Git');
    if(dirname(p)===p)break;
  }
  mkdirSync(path,{recursive:true});
  return path;
}

export type Snapshot={revision:string;build:number;pulledAt:string;model:string;dimensions:number;
  counts:Record<string,number>;vectors:Record<string,number[]>};

export function readSnapshot(revision:string,dir=privateDir()):Map<string,Embedding>{
  const file=join(dir,'vectors-'+revision+'.json');
  const s:Snapshot=JSON.parse(readFileSync(file,'utf8'));
  if(s.revision!==revision||s.model!==CARD.embeddingModel||s.dimensions!==dimensions)throw Error('Snapshot mismatch');
  return new Map(Object.entries(s.vectors).map(([k,v])=>[k,{vector:v,tokens:1}]));
}

// A PGlite database with every migration the Guide needs, used by the local
// evaluation and by the offline index verification.
export async function localDatabase(dataDir?:string){
  const db=new PGlite(dataDir,{extensions:{vector}});
  for(const file of ['001.sql','003-content.sql','004-teaching.sql','005-access.sql','002-guide.sql','006-guide-readings.sql']){
    const url=new URL('../'+file,import.meta.url);
    if(existsSync(url))await db.exec(readFileSync(url,'utf8'));
  }
  return db as unknown as DB & {close:()=>Promise<void>;exec:(sql:string)=>Promise<unknown>};
}

// Same identity and TLS checks as guide-v2/operator.ts withStaging, with a
// longer connect and statement allowance for a slow operator link and bulk
// read-only copies. Never used by the service.
export async function withStagingOperator<T>(fn:(db:DB)=>Promise<T>){
  const file=process.env.SS_STAGE_CONFIG;
  if(process.env.SS_TARGET!=='soulstride-staging'||!file||!isAbsolute(file))throw Error('Explicit staging config required');
  const config=JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,'')) as {url:string;ca?:string;hostname?:string};
  const url=new URL(config.url);
  if(!config.ca||!url.hostname.endsWith('.proxy.rlwy.net')||url.username!=='soulstride_migration'||
     url.pathname!=='/soulstride_staging'||url.search||url.hash)throw Error('Wrong staging configuration');
  const {default:pg}=await import('pg');
  const pool=new pg.Pool({host:url.hostname,port:Number(url.port||5432),database:'soulstride_staging',
    user:decodeURIComponent(url.username),password:decodeURIComponent(url.password),
    ssl:{ca:config.ca,rejectUnauthorized:true,servername:config.hostname||url.hostname},
    max:1,connectionTimeoutMillis:20000,idleTimeoutMillis:8000,statement_timeout:120000,query_timeout:150000,
    application_name:'soulstride-guide-operator'});
  pool.on('error',()=>console.warn('database connection interrupted'));
  const db:DB={query:(sql,args)=>pool.query(sql,args),
    async transaction(fn){const conn=await pool.connect();
      try{await conn.query('BEGIN');const v=await fn(conn);await conn.query('COMMIT');return v}
      catch(e){await conn.query('ROLLBACK');throw e}finally{conn.release()}}};
  try{
    const {rows:[row]}=await db.query('SELECT current_database() AS db,current_user AS login,ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()');
    if(!row?.ssl||row.db!=='soulstride_staging'||row.login!==url.username)throw Error('Staging TLS or login check failed');
    return await fn(db);
  }finally{await pool.end()}
}
