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
export async function limited(tx:Query,group:string,id:string,max:number,at:Date) {
  const bucket=group+':'+digest(id)+':'+Math.floor(at.valueOf()/60000);
  const {rows}=await tx.query(`INSERT INTO soul.limits VALUES ($1,1,$2)
     ON CONFLICT(bucket) DO UPDATE SET count=soul.limits.count+1
     WHERE soul.limits.count < $3 RETURNING count`,[bucket,new Date(at.valueOf()+120000),max]);
  if(!rows.length)throw new Denied(429);
}
export function postgres(secret:Secret){
  const url=new URL(secret.url);
  if (!['postgres:','postgresql:'].includes(url.protocol)||url.search||url.hash||!url.username||!url.password) throw Error('Postgres endpoint required without query options');
  const pool=new pg.Pool({
    host:url.hostname,port:Number(url.port||5432),database:decodeURIComponent(url.pathname.slice(1)),
    user:decodeURIComponent(url.username),password:decodeURIComponent(url.password),
    ssl:{ca:secret.ca,rejectUnauthorized:true,servername:secret.hostname||url.hostname},
    max:1,connectionTimeoutMillis:3200,idleTimeoutMillis:8000,statement_timeout:8000,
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
