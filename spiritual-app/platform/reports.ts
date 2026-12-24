import {randomUUID} from 'node:crypto';
import {z} from 'zod';
import {locales} from '../shared/v1';
import {type DB,limited} from './db';
import {identifier,type Identity} from './auth';
import type {Limits} from './limits';

// In-app reporting of a generated Guide answer (Google Play AI-generated
// content policy). The report stores the answer as shown, its cited line IDs,
// a reason, an optional note and whether the request ID matched one of the
// reporter's own Guide requests. It stores no subject, question, bearer,
// device or address. Rate limits use hashed, expiring buckets only.
export const reasons=['harmful','incorrect','source','offensive','other'] as const;
const report=z.strictObject({
  reason:z.enum(reasons),locale:z.enum(locales),
  answer:z.string().trim().min(1).max(2000),
  lineIds:z.array(identifier).max(8).optional(),
  requestId:identifier.optional(),
  note:z.string().trim().min(1).max(500).optional()
});
const RETAIN_DAYS=365;

export async function submitReport(db:DB,user:Identity,body:unknown,ip:string,now:Date,limits:Limits){
  const r=report.parse(body);
  await limited(db,'report',user.subject,limits.reportsPerDay,now,86400000);
  await limited(db,'report-ip',ip,limits.reportsPerIpDay,now,86400000);
  const matched=!!r.requestId&&(await db.query(`SELECT 1 FROM soul.usage WHERE subject=$1 AND request_id=$2 AND service='guide'`,
    [user.subject,r.requestId])).rows.length>0;
  const id=randomUUID();
  await db.query(`INSERT INTO soul.reports(id,created,expires,reason,locale,managed,matched,answer,line_ids,note)
    VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
    [id,now,new Date(+now+RETAIN_DAYS*86400000),r.reason,r.locale,user.managed,matched,r.answer,r.lineIds??[],r.note??null]);
  return {ok:true,id};
}

// Operator review, with owner credentials only. Managed (child) reports and
// safety reasons come first, then oldest first.
export async function openReports(db:DB,limit=50){
  const {rows}=await db.query(`SELECT id,created,reason,locale,managed,matched,answer,line_ids,note FROM soul.reports
    WHERE status='open' ORDER BY managed DESC,(reason IN ('harmful','offensive')) DESC,created LIMIT $1`,[Math.min(Math.max(1,limit),500)]);
  return rows.map(r=>({id:String(r.id),created:new Date(String(r.created)).toISOString(),reason:String(r.reason),
    locale:String(r.locale),managed:Boolean(r.managed),matched:Boolean(r.matched),answer:String(r.answer),
    lineIds:r.line_ids as string[],note:r.note===null?undefined:String(r.note)}));
}
const outcome=z.enum(['dismissed','actioned']);
export async function resolveReport(db:DB,id:string,status:string,resolution:string|undefined,now:Date){
  const {rows}=await db.query(`UPDATE soul.reports SET status=$2,reviewed=$3,resolution=$4
    WHERE id=$1 AND status='open' RETURNING id`,[z.uuid().parse(id),outcome.parse(status),now,
    resolution===undefined?null:z.string().trim().min(1).max(500).parse(resolution)]);
  return rows.length===1;
}
