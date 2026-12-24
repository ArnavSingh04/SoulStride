import {randomBytes} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {z} from 'zod';
import {digestPattern,maxManifestBytes} from '../shared/v2';
import {type DB,digest,limited,Denied} from './db';
import {searchReader} from './guide-v2/reader';
import type {Store} from './packs';

export const pathFor=(sha:string)=>'preview/v2/'+sha+'.json';
const ttl=900;
const query=z.strictObject({raw:z.string().trim().min(1).max(750),initials:z.boolean(),limit:z.number().int().min(1).max(100)});
export async function grant(db:DB,ip:string,now:Date,body:unknown){
  z.strictObject({}).parse(body);
  await limited(db,'access',ip,18,now);
  const token=randomBytes(32).toString('base64url');
  await db.transaction(async tx=>{
    await tx.query('DELETE FROM soul.guest_access WHERE expires<=$1',[now]);
    await tx.query('DELETE FROM soul.limits WHERE expires<=$1',[now]);
    await tx.query('INSERT INTO soul.guest_access VALUES ($1,$2)',[digest(token),new Date(+now+ttl*1000)]);
  });
  return {token,ttl};
}
export async function reader(db:DB,bearer:string|undefined,now:Date,ip:string,search:boolean){
  const raw=bearer?.match(/^Bearer ([A-Za-z0-9_-]{43})$/i)?.[1];
  if(!raw)throw new Denied(401);
  const {rows}=await db.query('SELECT 1 FROM soul.guest_access WHERE token_hash=$1 AND expires>$2',[digest(raw),now]);
  if(!rows.length)throw new Denied(401);
  await limited(db,search?'find':'read',ip,search?36:144,now);
}
// A client names the highest teaching major it understands. Absent or
// unknown values, an unset pointer and a server without 005-edition.sql all
// fall back to the 2.x teaching pointer, which every earlier client reads.
export function teachingMajor(header:string|undefined){
  const n=/^\s*[1-9][0-9]?\s*$/.test(header??'')?Number(header):0;
  return n>=3?n:undefined;
}
const missingTable=(e:unknown)=>(e as {code?:string})?.code==='42P01';
export async function current(db:DB,teaching=false,major?:number){
  if(teaching&&major){
    try{
      const {rows:[row]}=await db.query(`SELECT digest AS sha256,bytes FROM soul.edition_channel e
        JOIN soul.course_versions USING(version) WHERE e.major<=$1 ORDER BY e.major DESC LIMIT 1`,[major]);
      if(row)return row;
    }catch(e){if(!missingTable(e))throw e}
  }
  const {rows:[row]}=await db.query(`SELECT digest AS sha256,bytes FROM soul.${teaching?'teaching_channel':'course_channel'}
    JOIN soul.course_versions USING(version) WHERE id=1`);
  if(!row)throw new Denied(503);
  return row;
}
export async function lookup(db:DB,payload:unknown){
  const {raw,initials,limit}=query.parse(payload);
  if(!(await db.query('SELECT 1 FROM soul.guide_channel WHERE id=1 AND build IS NOT NULL')).rows.length)
    throw new Denied(503);
  return {matches:await searchReader(db,raw,initials,limit)};
}
export async function objectBytes(db:DB,store:Store|undefined,sha:string){
  if(!digestPattern.test(sha))throw new Denied(404);
  if(!store)throw new Denied(503);
  let {rows:[row]}=await db.query(`SELECT o.bytes FROM (SELECT * FROM soul.course_channel UNION ALL SELECT * FROM soul.teaching_channel) c
    JOIN soul.course_objects o ON o.version IN(c.version,c.fallback)
    WHERE c.id=1 AND o.digest=$1 LIMIT 1`,[sha]);
  if(!row){
    try{
      ({rows:[row]}=await db.query(`SELECT o.bytes FROM soul.edition_channel c
        JOIN soul.course_objects o ON o.version IN(c.version,c.fallback) WHERE o.digest=$1 LIMIT 1`,[sha]));
    }catch(e){if(!missingTable(e))throw e}
  }
  if(!row)throw new Denied(404);
  const data=await store.get(pathFor(sha));
  if(!data.length||data.length>maxManifestBytes||data.length!==row.bytes||digest(data)!==sha)
    throw new Denied(503);
  return {statusCode:200,headers:{'content-type':'application/json; charset=utf-8','content-encoding':'gzip',
    'cache-control':'private, max-age=86400, immutable','etag':'"'+sha+'"'},body:gzipSync(data).toString('base64'),isBase64Encoded:true};
}
