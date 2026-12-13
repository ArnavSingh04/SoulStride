import {z} from 'zod';
import type {Manifest,Pack} from '../shared/v1';
import {Denied,digest,lock,type DB} from './db';
const releaseId=z.string().regex(/^[a-zA-Z0-9._-]{1,80}$/);
const metadata=z.object({schema:z.literal(1),version:releaseId,previous:releaseId.nullable(),review:z.literal('verified'),
  rights:z.object({offline:z.literal('allowed'),bundle:z.literal('allowed')}),objectives:z.array(z.object({id:releaseId})).min(1)
});
export async function manifest(db:DB):Promise<Manifest> {
  const {rows:[r]}=await db.query(`SELECT version,digest,url,previous FROM soul.packs JOIN soul.channel USING(version) WHERE channel='preview'`);
  if(!r)throw new Denied(404);
  return {schema:1,version:String(r.version),sha256:String(r.digest),url:String(r.url),previous:r.previous===null?null:String(r.previous)};
}
// Called only by the migration owner, after editorial validation. Runtime has no write grant.
export async function publish(db:DB,pack:Pack,url:string,remote:Buffer,sha:string){
  metadata.parse(pack);
  const location=new URL(url);
  if(location.protocol!=='https:'||location.username||location.password||location.search||location.hash||
     sha!==digest(remote)||JSON.stringify(pack)!==JSON.stringify(JSON.parse(remote.toString('utf8'))))throw new Denied(422);
  return db.transaction(async tx=>{
    await lock(tx,'preview-pack');
    const {rows:[current]}=await tx.query("SELECT version FROM soul.channel WHERE channel='preview'");
    const {rows:[prior]}=await tx.query('SELECT digest,url FROM soul.packs WHERE version=$1',[pack.version]);
    if(prior){
      if(prior.digest!==sha||prior.url!==url)throw new Denied(409);
      if(current?.version===pack.version)return;
      if(current?.version!==pack.previous)throw new Denied(409);
      // Explicitly re-promote the verified immediate child after an operator rollback.
      await tx.query("UPDATE soul.channel SET version=$1 WHERE channel='preview' AND version=$2",[pack.version,pack.previous]);
      return;
    }
    if((current?.version??null)!==pack.previous)throw new Denied(409);
    await tx.query('INSERT INTO soul.packs VALUES ($1,$2,$3,$4)',[pack.version,sha,url,pack.previous]);
    await tx.query(`INSERT INTO soul.channel VALUES ('preview',$1) ON CONFLICT(channel) DO UPDATE SET version=excluded.version`,[pack.version]);
  });
}
export async function rollback(db:DB,version:string){
  return db.transaction(async tx=>{
    await lock(tx,'preview-pack');
    const {rows}=await tx.query(`UPDATE soul.channel c SET version=p.previous FROM soul.packs p
      WHERE c.channel='preview' AND c.version=p.version AND p.version=$1 AND p.previous IS NOT NULL RETURNING c.version`,[version]);
    if(!rows.length)throw new Denied(409);
    return rows[0].version;
  });
}
