import pg from 'pg';
import {createHash} from 'node:crypto';

export type Row=Record<string,unknown>;
export type Query={query:(sql:string,args?:unknown[])=>Promise<{rows:Row[]}>};
export type DB = Query & {transaction:<T>(fn:(tx:Query)=>Promise<T>)=>Promise<T>};
export type Secret={url:string; ca?:string; hostname?:string};
export const digest=(value:string|Buffer)=>createHash('sha256').update(value).digest('hex');
export class Denied extends Error {constructor(public code:number){super('Request rejected')}}
export async function lock(tx:Query,subject:string) {
  await tx.query('SELECT pg_advisory_xact_lock(hashtextextended($1,0))',[subject]);
}
// Fixed windows. The one-minute bucket keeps its original key and expiry.
// The identifier is hashed, so addresses and subjects never appear in a key.
export async function limited(tx:Query,group:string,id:string,max:number,at:Date,windowMs=60000) {
  const slot=Math.floor(at.valueOf()/windowMs);
  const bucket=group+':'+digest(id)+':'+(windowMs===60000?'':windowMs+'/')+slot;
  const expires=windowMs===60000?at.valueOf()+120000:(slot+1)*windowMs+60000;
  const {rows}=await tx.query(`INSERT INTO soul.limits VALUES ($1,1,$2)
     ON CONFLICT(bucket) DO UPDATE SET count=soul.limits.count+1
     WHERE soul.limits.count < $3 RETURNING count`,[bucket,new Date(expires),max]);
  if(!rows.length)throw new Denied(429);
}
export function postgres(secret:Secret){
  const url=new URL(secret.url);
  if (!['postgres:','postgresql:'].includes(url.protocol)||url.search||url.hash||!url.username||!url.password) throw Error('Postgres endpoint required without query options');
  // Operators far from the proxy may need a longer TLS handshake; the
  // function keeps the 3.2 s default. Capped so it can't hang a release.
  const connect=Math.min(20000,Number(process.env.SS_OPERATOR_CONNECT_MS)||3200);
  const pool=new pg.Pool({
    host:url.hostname,port:Number(url.port||5432),database:decodeURIComponent(url.pathname.slice(1)),
    user:decodeURIComponent(url.username),password:decodeURIComponent(url.password),
    ssl:{ca:secret.ca,rejectUnauthorized:true,servername:secret.hostname||url.hostname},
    max:1,connectionTimeoutMillis:connect,idleTimeoutMillis:8000,statement_timeout:8000,
    query_timeout:10000,application_name:'soulstride-v1'
  });
  pool.on('error',()=>console.warn('database connection interrupted'));
  return {
    query:(sql:string,args?:unknown[])=>pool.query(sql,args),
    async transaction<T>(fn:(tx:Query)=>Promise<T>):Promise<T>{
      const conn=await pool.connect();
      try{
        await conn.query('BEGIN');
        const value=await fn(conn); await conn.query('COMMIT');return value;
      }catch(error){await conn.query('ROLLBACK');throw error}
      finally{conn.release()}
    },
    close:()=>pool.end()
  } satisfies DB & {close:()=>Promise<void>};
}
