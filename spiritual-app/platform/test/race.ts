import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {randomUUID} from 'node:crypto';
import {strict as a} from 'node:assert';
import pg from 'pg';
import {Meter} from '../meter';
import {cost,CAP,CARD,maximum} from '../pricing';
import type {DB,Query} from '../db';

const {SS_RACE_PORT,SS_RACE_PASSWORD,SS_RACE_ROOT}=process.env;
if(!SS_RACE_ROOT||!SS_RACE_PASSWORD||!SS_RACE_PORT)throw Error('Use race.ps1');
const pool=new pg.Pool({host:'127.0.0.1',database:'postgres',user:'soul_fixture',
  port:Number(SS_RACE_PORT),password:SS_RACE_PASSWORD,ssl:false,max:12,connectionTimeoutMillis:6000});
const connections=new Set();
const db:DB={
  query:(sql,args)=>pool.query(sql,args),
  async transaction<T>(fn:(tx:Query)=>Promise<T>):Promise<T>{
    const conn=await pool.connect();
    connections.add(conn);
    try{await conn.query('BEGIN');const value=await fn(conn);await conn.query('COMMIT');return value}
    catch(e){await conn.query('ROLLBACK');throw e}
    finally{conn.release()}
  }
};
try{
  const {rows:[{data_directory}]}=await pool.query('SHOW data_directory');
  a.equal(resolve(data_directory).toLowerCase(),resolve(SS_RACE_ROOT).toLowerCase());
  // Only exercise the accounting subset on vanilla PostgreSQL. The complete
  // migration and vector extension are independently tested in PGlite.
  const subset=readFileSync(new URL('../001.sql',import.meta.url),'utf8')
    .split('CREATE TABLE IF NOT EXISTS soul.packs')[0].replace('CREATE EXTENSION IF NOT EXISTS vector;','');
  await db.query(subset+' COMMIT;');
  const subject=randomUUID(),now=new Date('2026-12-12T00:00:00.000Z');
  await db.query("INSERT INTO soul.members(subject,invite_hash,expires) VALUES($1,'test','2028-01-01')",[subject]);
  await db.query(`INSERT INTO soul.usage VALUES
    ($1,'prior','live','2026-12',$2,$3,$3,'settled',$4,null)`,[subject,CARD.version,CAP-cost(maximum.guide),now]);
  const meter=new Meter(db,()=>now);
  const clients=await Promise.all(Array.from({length:12},()=>pool.connect()));
  clients.forEach(client=>client.release());
  const results=await Promise.allSettled(Array.from({length:12},(_,i)=>meter.reserve(subject,'parallel-'+i,'guide')));
  const blocked=results.filter(r=>r.status==='rejected'&&r.reason.code===402).length;
  a.equal(blocked,11);
  a.equal(results.filter(r=>r.status==='fulfilled').length,1);
  a.equal(connections.size,12);
  const budget=await meter.budget(subject);
  a.equal(budget.spentMicros+budget.heldMicros,CAP);
  console.log('Postgres connections',connections.size,'approved',1,'budget refusals',blocked);
}finally{await pool.end()}
