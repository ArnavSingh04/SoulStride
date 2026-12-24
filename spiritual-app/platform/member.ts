import {z} from 'zod';
import {type DB,Denied,digest,lock} from './db';
import {type Identity,identifier} from './auth';

// `adult` is the reader's own statement that they are 18 or older. An
// anonymous identity needs it to turn questions on. It has no parent path.
const settings=z.strictObject({version:z.literal(2),allow:z.boolean(),parent:z.boolean(),
  approval:z.string().regex(/^[a-zA-Z0-9_-]{43}$/).optional(),adult:z.boolean().optional()});
export async function consent(db:DB,user:Identity,at:Date,body?:unknown){
  const action=body===undefined?null:settings.parse(body);
  const {subject,tokenHash,managed}=user;
  return db.transaction(async tx=>{
    await lock(tx,subject);
    const {rows:[member]}=await tx.query(`SELECT m.managed,m.cloud,m.invite_hash,m.kind,
      coalesce(c.approved AND c.version=2 AND (NOT m.managed OR c.visit_hash=$2),false) AS enabled
      FROM soul.members m JOIN soul.sessions s USING(subject)
      LEFT JOIN soul.guide_consent c USING(subject)
      WHERE m.subject=$1 AND s.token_hash=$2 AND m.active AND m.expires>$3 AND s.expires>$3`,[subject,tokenHash,at]);
    if(!member||member.managed!==managed)throw new Denied(401);
    if(!action)return {version:2,allow:Boolean(member.enabled&&member.cloud)};
    const anonymous=member.kind==='anonymous';
    if(action.allow&&(!member.cloud||action.parent!==managed||anonymous&&(action.adult!==true||action.approval)||
      managed&&(!action.approval||member.invite_hash!==digest(action.approval))))throw new Denied(403);
    await tx.query(`INSERT INTO soul.guide_consent(subject,version,approved,visit_hash,changed)
      VALUES($1,2,$2,$3,$4) ON CONFLICT(subject) DO UPDATE SET version=2,approved=excluded.approved,
      visit_hash=excluded.visit_hash,changed=excluded.changed`,[subject,action.allow,managed&&action.allow?tokenHash:null,at]);
    if(!action.allow||managed)await tx.query('DELETE FROM soul.threads WHERE subject=$1',[subject]);
    return {version:2,allow:action.allow};
  });
}
const records=z.strictObject({reviews:z.array(z.strictObject({objectiveId:identifier,round:z.number().int().min(2).max(100000),
  at:z.iso.datetime({offset:true}),score:z.number().int().min(0).max(100)})).max(100)});
export async function repeats(db:DB,user:Identity,body:unknown,guest?:string){
  const {reviews}=records.parse(body);
  const {subject,managed}=user;
  if(!user.cloud||managed&&guest!==undefined||user.kind==='anonymous')throw new Denied(403);
  return db.transaction(async tx=>{
    await lock(tx,subject);
    if(guest!==undefined){
      const hash=digest(z.uuid().parse(guest));
      const {rows:[owner]}=await tx.query('SELECT subject FROM soul.claims WHERE guest_hash=$1',[hash]);
      if(owner?.subject!==subject)throw new Denied(409);
    }
    if(reviews.length){
      // v1 owns the first review and completion. A repeat can never grant XP.
      await tx.query(`INSERT INTO soul.repeats(subject,objective,round,occurred,score)
        SELECT $1,item->>'objectiveId',(item->>'round')::int,(item->>'at')::timestamptz,(item->>'score')::int
        FROM jsonb_array_elements($2::jsonb) WITH ORDINALITY AS batch(item,seq)
        ORDER BY seq ON CONFLICT DO NOTHING`,[subject,JSON.stringify(reviews)]);
    }
    const {rows}=await tx.query('SELECT * FROM soul.repeats WHERE subject=$1 ORDER BY objective,round',[subject]);
    return {reviews:rows.map(r=>({objectiveId:String(r.objective),round:Number(r.round),score:Number(r.score),
      at:new Date(r.occurred as string).toISOString()}))};
  });
}
