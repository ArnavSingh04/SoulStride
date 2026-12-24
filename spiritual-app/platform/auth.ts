import {randomBytes} from 'node:crypto';
import {z} from 'zod';
import type {ProgressReply} from '../shared/v1';
import {type DB,digest,limited,Denied} from './db';
export const identifier=z.string().regex(/^[A-Za-z0-9_.-]{1,96}$/);
const credential=z.string().regex(/^[a-zA-Z0-9_-]{43}$/);
const progress=z.strictObject({events:z.array(z.strictObject({
  eventId:identifier,objectiveId:identifier,kind:z.enum(['complete','review']),score:z.number().int().min(0).max(100),
  at:z.iso.datetime({offset:true})
})).max(100)});
// kind is absent for callers that predate anonymous identities and means 'invite'.
export type Identity={subject:string;managed:boolean;cloud:boolean;tokenHash:string;explicitConsent?:boolean;kind?:'invite'|'anonymous'};

// Optional sign-in for an existing invited member. Anonymous identities use
// /v2/identity with a device secret and can never be reached from here.
export async function signIn(db:DB,body:unknown,ip:string,now:Date){
  await limited(db,'invite',ip,8,now);
  const {invite}=z.strictObject({invite:credential}).parse(body);
  return db.transaction(async tx=>{
    const {rows:[member]}=await tx.query(`SELECT subject,expires,managed,cloud FROM soul.members
      WHERE invite_hash=$1 AND active AND expires>$2 AND kind='invite'`,[digest(invite),now]);
    if(!member)throw new Denied(401);
    const token=randomBytes(32).toString('base64url');
    const expiresAt=new Date(Math.min(+now+86400000,+new Date(String(member.expires)))).toISOString();
    await tx.query('INSERT INTO soul.sessions VALUES ($1,$2,$3)',[digest(token),member.subject,expiresAt]);
    // Also pruned by the operator maintenance script.
    for (const table of ['threads','limits','sessions']) await tx.query('DELETE FROM soul.'+table+' WHERE expires<=$1',[now]);
    return {token,subject:String(member.subject),expiresAt,managed:Boolean(member.managed),cloud:Boolean(member.cloud)};
  });
}
export async function authenticate(db:DB,bearer:string|undefined,now:Date):Promise<Identity> {
  const token=bearer?.match(/^Bearer ([A-Za-z0-9_-]{43})$/i)?.[1];
  if(!token)throw new Denied(401);
  const {rows:[row]}=await db.query(`SELECT subject,managed,cloud,kind FROM soul.members m JOIN soul.sessions s USING(subject)
    WHERE m.active AND m.expires>$1 AND s.expires>$1 AND s.token_hash=$2`,[now,digest(token)]);
  if(!row)throw new Denied(401);
  await limited(db,'api',String(row.subject),60,now);
  return {subject:String(row.subject),managed:Boolean(row.managed),cloud:Boolean(row.cloud),tokenHash:digest(token),
    kind:row.kind==='anonymous'?'anonymous':'invite'};
}

export async function sync(db:DB,subject:string,body:unknown,guest?:string):Promise<ProgressReply>{
  const {events}=progress.parse(body);
  return db.transaction(async tx=>{
    // Anonymous identities keep progress on the device only.
    const {rows:[owner]}=await tx.query(`SELECT cloud,managed FROM soul.members WHERE subject=$1 AND active AND kind='invite'`,[subject]);
    if(!owner?.cloud||(owner.managed&&guest!==undefined))throw new Denied(403);
    if(guest!==undefined){
      const hash=digest(z.uuid().parse(guest));
      await tx.query('INSERT INTO soul.claims VALUES ($1,$2) ON CONFLICT DO NOTHING',[hash,subject]);
      const {rows:[owner]}=await tx.query('SELECT subject FROM soul.claims WHERE guest_hash=$1',[hash]);
      if(owner?.subject!==subject)throw new Denied(409);
    }
    if(events.length){
      // Keep input order so the first completion wins even if a retry has an earlier timestamp.
      await tx.query(`INSERT INTO soul.progress(subject,objective,kind,event_id,occurred,score)
        SELECT $1, item->>'objectiveId', item->>'kind', item->>'eventId',
               (item->>'at')::timestamptz, (item->>'score')::int
          FROM jsonb_array_elements($2::jsonb) WITH ORDINALITY AS batch(item,seq)
          ORDER BY seq ON CONFLICT DO NOTHING`,[subject,JSON.stringify(events)]);
    }
    const {rows}=await tx.query('SELECT * FROM soul.progress WHERE subject=$1 ORDER BY occurred,event_id',[subject]);
    const saved=rows.map(r=>({
      eventId:String(r.event_id),objectiveId:String(r.objective),kind:r.kind as 'complete'|'review',
      score:Number(r.score),at:new Date(r.occurred as string).toISOString()
    }));
    // The response includes all stored IDs. Check it before committing the batch and guest claim.
    if(events.length){
      const ids=new Map(saved.map(e=>[e.eventId,e]));
      for(const event of events){
        const prior=ids.get(event.eventId);
        if(prior&&(prior.objectiveId!==event.objectiveId||prior.kind!==event.kind))throw new Denied(409);
        ids.set(event.eventId,event);
      }
    }
    return {events:saved};
  });
}
