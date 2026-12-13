import type {Budget} from '../shared/v1';
import type {DB,Query} from './db';
import {lock,Denied} from './db';
import {CARD,CAP,cost,current,maximum,MAX_SEC,type Units} from './pricing';

type Service=keyof typeof maximum;
type Lease={subject:string;id:string;service:Service;deadline:number};
function period(now:Date) {
  return {month:now.toISOString().slice(0,7),resetAt:new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()+1,1)).toISOString()};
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
export class Meter{
  constructor(private db:DB,private clock:()=>Date=()=>new Date()){}
  // The locked variants reuse an existing transaction under the same subject's
  // advisory lock. The caller must commit before dispatching any provider call.
  budgetLocked(tx:Query,subject:string){
    return summary(tx,subject,this.clock());
  }
  budget(subject:string){
    return this.db.transaction(async tx=>{await lock(tx,subject);return this.budgetLocked(tx,subject)});
  }
  reserve(subject:string,id:string,service:Service):Promise<Lease>{
    return this.db.transaction(async tx=>{
      await lock(tx,subject);
      return this.reserveLocked(tx,subject,id,service);
    });
  }
  async reserveLocked(tx:Query,subject:string,id:string,service:Service):Promise<Lease>{
    const now=this.clock();
    if(!current(now))throw new Denied(503);
    const {month}=period(now);
    const balance=await summary(tx,subject,now,id), amount=cost(maximum[service]);
    if(balance.spentMicros+balance.heldMicros+amount>CAP)throw new Denied(402);
    const deadline=Math.min(now.valueOf()+(service==='live'?MAX_SEC*1000:25000),
      Date.parse(balance.resetAt),Date.parse(CARD.expires));
    if(deadline-now.valueOf()<1000)throw new Denied(503);
    await tx.query(`INSERT INTO soul.usage(subject,request_id,service,month,price_version,hold,status,deadline)
      VALUES($1,$2,$3,$4,$5,$6,'held',$7)`,[subject,id,service,month,CARD.version,amount,new Date(deadline)]);
    return {subject,id,service,deadline};
  }
  async send(lease:Lease){
    const now=this.clock();
    const result=await this.db.query(`UPDATE soul.usage SET status='sent'
      WHERE subject=$1 AND request_id=$2 AND service=$3 AND deadline>$4 AND status='held' AND price_version=$5 RETURNING hold`,
      [lease.subject,lease.id,lease.service,now,CARD.version]);
    if(!result.rows.length||lease.deadline<=this.clock().valueOf())throw new Denied(409);
  }
  async settle(lease:Lease,units:Units){
    if(('seconds' in units)!==(lease.service==='live'))throw new Denied(422);
    const actual=cost(units);
    const result=await this.db.query(`UPDATE soul.usage SET status='settled',actual=$4,units=$5::jsonb
      WHERE subject=$1 AND request_id=$2 AND service=$3 AND price_version=$6 AND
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
