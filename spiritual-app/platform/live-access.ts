import {z} from 'zod';
import {authenticate,type Identity} from './auth';
import {type DB,Denied,limited,lock} from './db';
import {Meter} from './meter';
import {limits as configured,type Limits} from './limits';

// The access side of cloud Follow Live (platform/LIVE-INTERFACE.md, Live
// owner). Every window is authorised, consented, reserved under the shared
// A$10 per UTC month ledger and the anonymous pools, then settled or released.
// Audio, transcripts and cues never reach this module.
export type LiveSubject={subject:string;managed:boolean;adult:boolean;cloudAudio:boolean};
export type LiveLease={subject:string;id:string;deadline:number};
export type LiveLimits={windowSeconds:number;sessionSeconds:number;concurrentSessions:number;windowsPerMinute:number};
export interface LiveAccess{
  subject(bearer:string|undefined,now:Date):Promise<LiveSubject>;
  reserve(s:LiveSubject,w:{session:string;seq:number;seconds:number},now:Date):Promise<LiveLease>;
  settle(lease:LiveLease,billedSeconds:number):Promise<number>;
  release(lease:LiveLease):Promise<void>;
  revoke(subject:string):Promise<void>;
  limits:LiveLimits;
}
const session=z.string().regex(/^[A-Za-z0-9_-]{16,64}$/);

// Eligibility mirrors the Guide: never a managed profile; an anonymous
// identity only with its own adult statement; an invited member is an adult.
async function eligibility(db:Pick<DB,'query'>,subject:string){
  const {rows:[row]}=await db.query(`SELECT m.kind,m.managed,m.cloud,m.active,
      coalesce(c.approved,false) AS approved,coalesce(c.adult,false) AS adult
    FROM soul.members m LEFT JOIN soul.live_consent c USING(subject) WHERE m.subject=$1`,[subject]);
  if(!row)return {adult:false,cloudAudio:false};
  const adult=!row.managed&&(row.kind==='invite'||row.adult===true);
  return {adult,cloudAudio:adult&&row.active===true&&row.cloud===true&&row.approved===true};
}

export function liveAccess(db:DB,tuned?:Limits):LiveAccess{
  const limits=tuned??configured(), rules=limits.live;
  return {
    limits:{windowSeconds:rules.windowSeconds,sessionSeconds:rules.sessionSeconds,
      concurrentSessions:rules.concurrentSessions,windowsPerMinute:rules.windowsPerMinute},
    async subject(bearer,now){
      const user=await authenticate(db,bearer,now);
      await limited(db,'live-window',user.subject,rules.windowsPerMinute,now);
      await limited(db,'live-service','service',rules.servicePerMinute,now);
      const {adult,cloudAudio}=await eligibility(db,user.subject);
      return {subject:user.subject,managed:user.managed,adult,cloudAudio};
    },
    async reserve(s,w,now){
      const id=session.parse(w.session);
      if(!Number.isSafeInteger(w.seq)||w.seq<0||w.seq>999999||!Number.isSafeInteger(w.seconds)||
         w.seconds<1||w.seconds>rules.windowSeconds)throw new Denied(400);
      const request='live:'+id+':'+w.seq, meter=new Meter(db,()=>now,limits);
      return db.transaction(async tx=>{
        await lock(tx,s.subject);
        // Recheck under the same lock as the hold: consent or a profile change
        // that landed after subject() refuses this window.
        if(!(await eligibility(tx,s.subject)).cloudAudio)throw new Denied(403);
        const {rows:[current]}=await tx.query('SELECT started FROM soul.live_sessions WHERE subject=$1 AND session=$2',[s.subject,id]);
        if(current){
          if(+now-new Date(current.started as string).valueOf()>=rules.sessionSeconds*1000)throw new Denied(403);
        }else{
          const {rows:open}=await tx.query('SELECT 1 FROM soul.live_sessions WHERE subject=$1 AND session<>$2 AND last>$3',
            [s.subject,id,new Date(+now-rules.idleSeconds*1000)]);
          if(open.length>=rules.concurrentSessions)throw new Denied(403);
          await tx.query('DELETE FROM soul.live_sessions WHERE subject=$1 AND last<=$2',[s.subject,new Date(+now-86400000)]);
          await tx.query('INSERT INTO soul.live_sessions(subject,session,started,last) VALUES($1,$2,$3,$3)',[s.subject,id,now]);
        }
        const lease=await meter.reserveLocked(tx,s.subject,request,'live',{seconds:w.seconds});
        // Treated as dispatched from the start: a lost receipt stays counted
        // at the full window until it is settled or provably released.
        await tx.query(`UPDATE soul.usage SET status='sent' WHERE subject=$1 AND request_id=$2 AND status='held'`,[s.subject,request]);
        await tx.query('UPDATE soul.live_sessions SET last=$3 WHERE subject=$1 AND session=$2',[s.subject,id,now]);
        return {subject:s.subject,id:request,deadline:lease.deadline};
      });
    },
    settle(lease,billedSeconds){
      return new Meter(db,undefined,limits).settle({...lease,service:'live'},{seconds:billedSeconds});
    },
    async release(lease){
      await new Meter(db,undefined,limits).release({...lease,service:'live'},true);
    },
    async revoke(subject){
      await db.transaction(async tx=>{
        await lock(tx,subject);
        await tx.query('UPDATE soul.live_consent SET approved=false,changed=now() WHERE subject=$1',[subject]);
        await tx.query('DELETE FROM soul.live_sessions WHERE subject=$1',[subject]);
      });
    }
  };
}

// GET or POST /v2/live/consent. Cloud audio is a separate, explicit choice
// from Guide questions. An anonymous identity states it is 18 or older.
const choice=z.strictObject({version:z.literal(1),allow:z.boolean(),adult:z.boolean().optional()});
export async function liveConsent(db:DB,user:Identity,now:Date,body?:unknown){
  const action=body===undefined?null:choice.parse(body);
  return db.transaction(async tx=>{
    await lock(tx,user.subject);
    if(action){
      if(action.allow&&(user.managed||!user.cloud||user.kind==='anonymous'&&action.adult!==true))throw new Denied(403);
      await tx.query(`INSERT INTO soul.live_consent(subject,approved,adult,changed) VALUES($1,$2,$3,$4)
        ON CONFLICT(subject) DO UPDATE SET approved=excluded.approved,
          adult=soul.live_consent.adult OR excluded.adult,changed=excluded.changed`,
        [user.subject,action.allow,action.allow&&action.adult===true,now]);
      if(!action.allow)await tx.query('DELETE FROM soul.live_sessions WHERE subject=$1',[user.subject]);
    }
    return {version:1,allow:(await eligibility(tx,user.subject)).cloudAudio};
  });
}
