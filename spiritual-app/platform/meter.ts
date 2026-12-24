import type {Budget} from '../shared/v1';
import type {DB,Query} from './db';
import {lock,Denied} from './db';
import {CARD,CAP,cost,current,maximum,MAX_SEC,type Units} from './pricing';
import {limits as configured,type Limits} from './limits';

// One ledger for every paid kind of work. Guide and cloud Live share the
// subject's A$10 UTC month and, for anonymous identities, the pool ceilings.
export type Kind=keyof typeof maximum;
export type Lease={subject:string;id:string;service:Kind;deadline:number};
export type Pool='anonymous'|'preview';
export type PoolBalance={monthMicros:number;previewMicros:number;dayMicros:number;inflight:number};
function period(now:Date) {
  return {month:now.toISOString().slice(0,7),resetAt:new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+1,1)).toISOString(),
    day:new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()))};
}
async function summary(tx:Query,subject:string,now:Date,id?:string):Promise<Budget>{
  const {month,resetAt}=period(now);
  // The CTE and the aggregate share a pre-update snapshot. Exclude expired
  // unsent holds explicitly. Sent and unknown amounts both stay reserved.
  const {rows:[value]}=await tx.query(`WITH expired AS (
    UPDATE soul.usage SET status=CASE WHEN status='sent' THEN 'unknown' ELSE 'expired' END
    WHERE subject=$1 AND deadline<=$2 AND status IN ('held','sent')
  ) SELECT
    EXISTS(SELECT 1 FROM soul.usage WHERE subject=$1 AND request_id=$4) AS duplicate,
    coalesce(sum(actual),0) AS spent,
    coalesce(sum(hold) FILTER(WHERE status IN ('sent','unknown') OR (status='held' AND deadline>$2)),0) AS held
    FROM soul.usage WHERE subject=$1 AND month=$3`,[subject,now,month,id??null]);
  if(value.duplicate)throw new Denied(409);
  return {spentMicros:Number(value.spent),heldMicros:Number(value.held),limitMicros:CAP,resetAt};
}
// Committed amount of a row at time $2: actual once settled, the full hold
// while live or unknown (a lost receipt), nothing for a hold never dispatched.
const committed=`CASE WHEN status='settled' THEN actual
  WHEN status IN ('sent','unknown') OR (status='held' AND deadline>$2) THEN hold ELSE 0 END`;
export async function poolBalance(tx:Query,now:Date):Promise<PoolBalance>{
  const {month,day}=period(now);
  const {rows:[v]}=await tx.query(`SELECT
      coalesce(sum(${committed}),0) AS month_all,
      coalesce(sum(${committed}) FILTER(WHERE pool='preview'),0) AS month_preview,
      coalesce(sum(${committed}) FILTER(WHERE reserved>=$3),0) AS day_all,
      count(*) FILTER(WHERE status IN ('held','sent') AND deadline>$2) AS inflight
    FROM soul.usage WHERE month=$1 AND pool IS NOT NULL`,[month,now,day]);
  return {monthMicros:Number(v.month_all),previewMicros:Number(v.month_preview),dayMicros:Number(v.day_all),inflight:Number(v.inflight)};
}
export class Meter{
  private limits:Limits;
  constructor(private db:DB,private clock:()=>Date=()=>new Date(),limits?:Limits){this.limits=limits??configured()}
  // The locked variants reuse an existing transaction under the same subject's
  // advisory lock. The caller must commit before dispatching any provider call.
  budgetLocked(tx:Query,subject:string){
    return summary(tx,subject,this.clock());
  }
  budget(subject:string){
    return this.db.transaction(async tx=>{await lock(tx,subject);return this.budgetLocked(tx,subject)});
  }
  reserve(subject:string,id:string,service:Kind,request?:{seconds:number}):Promise<Lease>{
    return this.db.transaction(async tx=>{
      await lock(tx,subject);
      return this.reserveLocked(tx,subject,id,service,request);
    });
  }
  // Reserve before spending. Order of refusal: stale prices (503), a reused
  // request ID (409), the subject's month (402), too many open holds (429),
  // then the shared anonymous pools (402 for amount, 429 for concurrency).
  async reserveLocked(tx:Query,subject:string,id:string,service:Kind,request?:{seconds:number}):Promise<Lease>{
    const now=this.clock();
    if(!current(now))throw new Denied(503);
    const {month}=period(now);
    const seconds=service==='live'?request?.seconds??MAX_SEC:0;
    if(request&&service!=='live'||service==='live'&&(!Number.isSafeInteger(seconds)||seconds<1||seconds>MAX_SEC))throw new Denied(422);
    const balance=await summary(tx,subject,now,id), amount=cost(service==='live'?{seconds}:maximum.guide);
    if(balance.spentMicros+balance.heldMicros+amount>CAP)throw new Denied(402);
    const {rows:[owner]}=await tx.query(`SELECT m.pool,(SELECT count(*) FROM soul.usage u WHERE u.subject=m.subject
        AND u.status IN ('held','sent') AND u.deadline>$2)::int AS inflight FROM soul.members m WHERE m.subject=$1`,[subject,now]);
    if(Number(owner?.inflight??0)>=this.limits.inflightPerSubject)throw new Denied(429);
    const pool=(owner?.pool??null) as Pool|null;
    if(pool){
      // Subject lock, then the single pool lock. Nothing takes them in reverse.
      await lock(tx,'pool:anonymous');
      const p=await poolBalance(tx,now), cap=this.limits.pool;
      if(p.monthMicros+amount>cap.month||p.dayMicros+amount>cap.day||
         pool==='preview'&&p.previewMicros+amount>cap.previewMonth)throw new Denied(402);
      if(p.inflight>=this.limits.inflightAnonymous)throw new Denied(429);
    }
    // A Live hold covers its own seconds of audio; its deadline leaves the
    // whole MAX_SEC for the provider to answer before it counts as unknown.
    const deadline=Math.min(now.valueOf()+(service==='live'?MAX_SEC*1000:25000),
      Date.parse(balance.resetAt),Date.parse(CARD.expires));
    if(deadline-now.valueOf()<1000)throw new Denied(503);
    await tx.query(`INSERT INTO soul.usage(subject,request_id,service,month,price_version,hold,status,deadline,pool,reserved)
      VALUES($1,$2,$3,$4,$5,$6,'held',$7,$8,$9)`,[subject,id,service,month,CARD.version,amount,new Date(deadline),pool,now]);
    return {subject,id,service,deadline};
  }
  async send(lease:Lease){
    const now=this.clock();
    const result=await this.db.query(`UPDATE soul.usage SET status='sent'
      WHERE subject=$1 AND request_id=$2 AND service=$3 AND deadline>$4 AND status='held' AND price_version=$5 RETURNING hold`,
      [lease.subject,lease.id,lease.service,now,CARD.version]);
    if(!result.rows.length||lease.deadline<=this.clock().valueOf())throw new Denied(409);
  }
  // A hold that was never dispatched (cancelled or refused before sending)
  // stops counting at once instead of at its deadline. A sent hold stays,
  // unless server code that marked it sent up front can prove the provider
  // was never contacted (`unsent`), for example a refused connection.
  async release(lease:Lease,unsent=false){
    const result=await this.db.query(`UPDATE soul.usage SET status='expired'
      WHERE subject=$1 AND request_id=$2 AND service=$3 AND (status='held' OR $4 AND status IN ('sent','unknown'))
      RETURNING hold`,[lease.subject,lease.id,lease.service,unsent]);
    return result.rows.length>0;
  }
  // Idempotent: the same receipt settles to the same amount. A different
  // receipt for a settled request is refused. A late receipt for an unknown
  // (lost) dispatch still reconciles. Actual usage can never exceed the hold.
  async settle(lease:Lease,units:Units){
    if(('seconds' in units)!==(lease.service==='live'))throw new Denied(422);
    const actual=cost(units);
    const result=await this.db.query(`UPDATE soul.usage SET status='settled',actual=$4,units=$5::jsonb
      WHERE subject=$1 AND request_id=$2 AND service=$3 AND price_version=$6 AND hold>=$4 AND
      (status IN ('sent','unknown') OR (status='settled' AND units=$5::jsonb)) RETURNING actual`,
      [lease.subject,lease.id,lease.service,actual,JSON.stringify(units),CARD.version]);
    if(!result.rows.length)throw new Denied(409);
    return actual;
  }
  // Relay integration only. The transport must close both ends on the abort signal.
  // A caller cannot ask for another interval before closing this one.
  async window(subject:string,id:string,relay:(signal:AbortSignal)=>Promise<number>){
    const lease=await this.reserve(subject,id,'live');
    await this.send(lease);
    const signal=AbortSignal.timeout(Math.max(1,lease.deadline-this.clock().valueOf()));
    const seconds=await Promise.race([
      relay(signal),new Promise<never>((_,reject)=>signal.addEventListener('abort',()=>reject(new Denied(408)),{once:true}))
    ]);
    return this.settle(lease,{seconds:Math.ceil(seconds)});
  }
}
