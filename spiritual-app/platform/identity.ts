import {randomBytes,randomUUID} from 'node:crypto';
import {z} from 'zod';
import {type DB,type Query,Denied,digest,limited,lock} from './db';
import type {Identity} from './auth';
import {checkIntegrity,type IntegrityConfig} from './integrity';
import type {Limits} from './limits';

// A device holds one random 256-bit secret in Android secure storage. The
// service stores only a namespaced SHA-256, so neither an invitation nor a
// bearer can be confused with a device secret. The secret is exchanged for a
// one-hour bearer. Nothing here identifies a person: two installs are two
// identities, and a reinstall is a new identity (see limits.ts and README).
const secret=z.string().regex(/^[A-Za-z0-9_-]{43}$/);
export const deviceHash=(value:string)=>digest('soulstride-device:'+value);
// `renew` asks for an existing credential only. A routine renewal never
// mints a different identity when the old one was erased, pruned or retired.
const registration=z.strictObject({secret,integrity:z.string().min(20).max(16384).optional(),renew:z.literal(true).optional()});
export type Grant={token:string;subject:string;expiresAt:string;managed:boolean;cloud:boolean;anonymous:boolean};

async function mint(tx:Query,subject:string,device:string,now:Date,until:Date,limits:Limits){
  const token=randomBytes(32).toString('base64url');
  const expires=new Date(Math.min(+now+limits.bearerSeconds*1000,+until));
  await tx.query('DELETE FROM soul.sessions WHERE subject=$1 AND expires<=$2',[subject,now]);
  // Keep the newest few bearers so an in-flight request survives a renewal.
  await tx.query(`DELETE FROM soul.sessions WHERE token_hash IN (SELECT token_hash FROM soul.sessions
    WHERE subject=$1 ORDER BY expires DESC OFFSET $2)`,[subject,limits.sessionsPerSubject-1]);
  await tx.query('INSERT INTO soul.sessions(token_hash,subject,expires,device) VALUES($1,$2,$3,$4)',[digest(token),subject,expires,device]);
  return {token,expiresAt:expires.toISOString()};
}

// Renew any device credential, anonymous or invited. A revoked subject (the
// operator's `revoke`) is refused with 403 and is never silently replaced.
async function renewLocked(tx:Query,hash:string,now:Date,limits:Limits):Promise<Grant|undefined>{
  const {rows:[row]}=await tx.query(`SELECT d.subject,d.expires AS device_expires,m.active,m.expires,m.managed,m.cloud,m.kind
    FROM soul.devices d JOIN soul.members m USING(subject) WHERE d.secret_hash=$1`,[hash]);
  if(!row)return;
  const anonymous=row.kind==='anonymous', subject=String(row.subject);
  if(!row.active||!anonymous&&(new Date(String(row.expires))<=now||new Date(String(row.device_expires))<=now))
    throw new Denied(403);
  await limited(tx,'renew',hash,limits.renewPerDeviceHour,now,3600000);
  let until=new Date(String(row.expires));
  if(anonymous){
    // Sliding expiry: an identity in use stays; an idle one is pruned.
    until=new Date(+now+limits.anonymousIdleDays*86400000);
    await tx.query('SELECT soul.extend_anonymous($1,$2,$3)',[subject,now,until]);
  }
  await tx.query('UPDATE soul.devices SET renewed=$2,expires=$3 WHERE secret_hash=$1',[hash,now,until]);
  return {...await mint(tx,subject,hash,now,until,limits),subject,managed:Boolean(row.managed),cloud:Boolean(row.cloud),anonymous};
}

// POST /v2/identity. Idempotent for one secret: a lost response is retried
// with the same secret and returns a fresh bearer for the same subject.
export async function identify(db:DB,body:unknown,ip:string,now:Date,integrity:IntegrityConfig,limits:Limits):Promise<Grant>{
  await limited(db,'identity',ip,limits.identityPerIpMinute,now);
  const {secret:value,integrity:token,renew}=registration.parse(body);
  const hash=deviceHash(value);
  // One transaction under the device lock: concurrent retries of the same
  // secret wait, then renew. A refused creation rolls back its counters.
  return db.transaction(async tx=>{
    await lock(tx,'device:'+hash);
    const known=await renewLocked(tx,hash,now,limits);
    if(known)return known;
    if(renew)throw new Denied(401);
    const pool=await checkIntegrity(integrity,token,value,now);
    await limited(tx,'issue-hour',ip,limits.issuePerIpHour,now,3600000);
    await limited(tx,'issue-day',ip,limits.issuePerIpDay,now,86400000);
    await limited(tx,'issue-'+pool,'service',limits.issuePerDay[pool],now,86400000);
    const subject=randomUUID(), until=new Date(+now+limits.anonymousIdleDays*86400000);
    await tx.query('SELECT soul.create_anonymous($1,$2,$3,$4,$5)',[subject,hash,pool,now,until]);
    return {...await mint(tx,subject,hash,now,until,limits),subject,managed:false,cloud:true,anonymous:true};
  });
}

// POST /v2/identity/device. An invited adult's phone gets its own renewable
// credential, so the one-day invitation session never has to be re-entered.
// Managed (parent) profiles keep their per-visit approval and are refused.
export async function bindDevice(db:DB,user:Identity,body:unknown,now:Date,limits:Limits){
  if(user.kind==='anonymous')throw new Denied(409);
  if(user.managed)throw new Denied(403);
  const {secret:value}=z.strictObject({secret}).parse(body);
  const hash=deviceHash(value);
  return db.transaction(async tx=>{
    await lock(tx,user.subject);
    const {rows:[member]}=await tx.query(`SELECT m.expires FROM soul.members m JOIN soul.sessions s USING(subject)
      WHERE m.subject=$1 AND s.token_hash=$2 AND m.active AND NOT m.managed AND m.kind='invite'
        AND m.expires>$3 AND s.expires>$3`,[user.subject,user.tokenHash,now]);
    if(!member)throw new Denied(401);
    const {rows:[existing]}=await tx.query('SELECT subject FROM soul.devices WHERE secret_hash=$1',[hash]);
    if(existing&&String(existing.subject)!==user.subject)throw new Denied(409);
    if(!existing){
      await tx.query(`DELETE FROM soul.devices WHERE secret_hash IN (SELECT secret_hash FROM soul.devices
        WHERE subject=$1 ORDER BY renewed DESC OFFSET $2)`,[user.subject,limits.devicesPerMember-1]);
      await tx.query('INSERT INTO soul.devices(secret_hash,subject,created,renewed,expires) VALUES($1,$2,$3,$3,$4)',
        [hash,user.subject,now,member.expires]);
    }
    await tx.query('UPDATE soul.sessions SET device=$2 WHERE token_hash=$1',[user.tokenHash,hash]);
    return {ok:true,expiresAt:new Date(String(member.expires)).toISOString()};
  });
}

// DELETE /v1/session. Signing out of an invited account also retires the
// phone's credential. An anonymous identity only drops this bearer.
export async function signOut(db:DB,user:Identity){
  await db.transaction(async tx=>{
    await lock(tx,user.subject);
    if(user.kind!=='anonymous'){
      await tx.query(`DELETE FROM soul.sessions WHERE subject=$1 AND device IS NOT NULL AND device=
        (SELECT device FROM soul.sessions WHERE token_hash=$2) AND token_hash<>$2`,[user.subject,user.tokenHash]);
      await tx.query(`DELETE FROM soul.devices WHERE subject=$1 AND secret_hash=
        (SELECT device FROM soul.sessions WHERE token_hash=$2)`,[user.subject,user.tokenHash]);
    }
    await tx.query('DELETE FROM soul.sessions WHERE subject=$1 AND token_hash=$2',[user.subject,user.tokenHash]);
  });
}

// DELETE /v2/account. Erases the caller's Guide threads, consent, progress,
// reviews, guest claims, devices and bearers, and retires the identity. An
// invitation can never sign in again afterwards.
export async function erase(db:DB,user:Identity,body:unknown,ip:string,now:Date,limits:Limits){
  z.strictObject({confirm:z.literal('delete')}).parse(body);
  await limited(db,'erase',ip,limits.erasePerIpHour,now,3600000);
  return db.transaction(async tx=>{
    await lock(tx,user.subject);
    const {rows}=await tx.query('SELECT 1 FROM soul.sessions WHERE token_hash=$1 AND subject=$2 AND expires>$3',
      [user.tokenHash,user.subject,now]);
    if(!rows.length)throw new Denied(401);
    await tx.query('SELECT soul.erase_member($1,$2)',[user.subject,now]);
    return {ok:true};
  });
}

// Operator maintenance with owner credentials. Idle anonymous identities are
// erased like a deletion request. Spending rows older than thirteen months go.
export async function pruneAccess(db:DB,now:Date){
  const cutoff=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-13,1)).toISOString().slice(0,7);
  return db.transaction(async tx=>{
    const {rows:[idle]}=await tx.query(`SELECT count(soul.erase_member(subject,$1))::int AS n FROM soul.members
      WHERE kind='anonymous' AND active AND expires<=$1`,[now]);
    await tx.query('DELETE FROM soul.devices WHERE expires<=$1',[now]);
    const {rows:[reports]}=await tx.query('WITH gone AS (DELETE FROM soul.reports WHERE expires<=$1 RETURNING 1) SELECT count(*)::int AS n FROM gone',[now]);
    await tx.query(`DELETE FROM soul.usage WHERE month<$1 AND status IN ('settled','expired')`,[cutoff]);
    const {rows:[tombs]}=await tx.query(`WITH gone AS (DELETE FROM soul.members m WHERE kind='anonymous'
      AND invite_hash LIKE 'erased:%' AND NOT EXISTS(SELECT 1 FROM soul.usage u WHERE u.subject=m.subject) RETURNING 1)
      SELECT count(*)::int AS n FROM gone`);
    return {idleErased:Number(idle.n),reportsExpired:Number(reports.n),tombstonesRemoved:Number(tombs.n)};
  });
}
