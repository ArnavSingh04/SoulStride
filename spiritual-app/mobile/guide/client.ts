import { eligible, type Budget, type GuideRequest, type Line, type ProgressEvent } from '../../shared/v1';
import type {Repeat} from '../model';
import {ensureAng} from '../../sources/pages';
import {active} from './conversation';
import {apiBase,baseAddress} from '../endpoint';
import { corpus } from '../../sources';
import { lineById, searchKey, searchLines } from '../../sources/reader';

// `anonymous` marks a scoped device identity (no invitation, adults only).
// A renewable session object is updated in place, so screens that compare
// sessions by identity keep their conversation across a token renewal.
export type Session = {subject:string; token:string; expiresAt:string; managed:boolean; cloud:boolean; anonymous?:boolean};
export type ReportReason='harmful'|'incorrect'|'source'|'offensive'|'other';
export type Report={reason:ReportReason; locale:'en'|'hi'|'pa'; answer:string; lineIds:string[]; requestId?:string; note?:string};
export type Scope = 'sggs' | 'japji';
export type Turn = {question:string; message:string; lines:Line[]; uncertain:boolean};
export type Fault = 'offline'|'unavailable'|'timeout'|'expired'|'rate'|'limit'|'conflict'|'invalid'|'blocked'|'mismatch'|'storage'|'reference'|'question';

export class GuideError extends Error {
  constructor(readonly code:Fault){super(code)}
}

function check(valid:unknown,code:Fault='invalid'):asserts valid {
  if(!valid)throw new GuideError(code);
}
const object=(v:unknown):v is Record<string,unknown>=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const text=(v:unknown,max=750):v is string=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
const id=(v:unknown):v is string=>text(v,96)&&/^[a-zA-Z0-9_.-]+$/.test(v);
const uuid=(v:unknown):v is string=>text(v,36)&&/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(v);
const credential=(v:unknown):v is string=>text(v,43)&&/^[a-zA-Z0-9_-]{43}$/.test(v);
const timestamp=(v:unknown):v is string=>text(v,40)&&Number.isFinite(Date.parse(v));
const amount=(v:unknown):v is number=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0;

export {apiBase,baseAddress};

export function parseSession(v:unknown):Session {
  check(object(v)&&credential(v.token)&&uuid(v.subject)&&timestamp(v.expiresAt));
  return {subject:v.subject,token:v.token,expiresAt:v.expiresAt,managed:v.managed===true,cloud:v.cloud===true,
    ...(v.anonymous===true?{anonymous:true}:{})};
}
export function expired(session:Session) {return Date.parse(session.expiresAt)<=Date.now()}

function budget(v:unknown):Budget {
  check(object(v)&&amount(v.spentMicros)&&amount(v.heldMicros)&&amount(v.limitMicros)&&timestamp(v.resetAt));
  return {spentMicros:v.spentMicros,heldMicros:v.heldMicros,limitMicros:v.limitMicros,resetAt:v.resetAt};
}
function progress(v:unknown):ProgressEvent {
  check(object(v)&&id(v.objectiveId)&&id(v.eventId)&&timestamp(v.at)&&amount(v.score)&&v.score<=100
    &&(v.kind==='complete'||v.kind==='review'));
  return {objectiveId:v.objectiveId,eventId:v.eventId,kind:v.kind,score:v.score,at:v.at};
}
const within=(line:Line,scope:Scope)=>!!line.ang&&(scope==='sggs'||line.composition==='japji')&&eligible(line,corpus.editions);
export function source(lineId:unknown,scope:Scope):Line {
  check(id(lineId),'mismatch');
  const line=lineById(lineId);
  check(line&&within(line,scope),'mismatch');
  return line;
}
export function localMatches(raw:string,scope:Scope) {
  const q=searchKey(raw);
  if(!q)return [];
  const choices=scope==='japji'?corpus.lines.filter(l=>l.composition==='japji'&&
    [l.original,l.roman,l.devanagari].some(s=>s&&searchKey(s).includes(q))):searchLines(raw,8);
  return choices.filter(l=>within(l,scope)).slice(0,8);
}
export function reply(v:unknown,question:string,scope:Scope) {
  check(object(v));
  const usage=v.budget?budget(v.budget):undefined;
  if(v.status==='limit'||v.status==='unavailable'||v.status==='offline')return {failure:v.status,budget:usage} as const;
  check((v.status==='ok'||v.status==='uncertain')&&text(v.message)&&!/[<>]|\[[ABC]\]/.test(v.message)
    &&Array.isArray(v.citations)&&v.citations.length<=8);
  const lines=v.citations.map(c=>{
    check(object(c),'mismatch');
    const line=source(c.lineId,scope);
    check(line.original===c.quote,'mismatch');
    return line;
  });
  check((v.status!=='ok'||lines.length)&&new Set(lines.map(line=>line.id)).size===lines.length,'mismatch');
  return {turn:{question,message:v.message,lines,uncertain:v.status==='uncertain'},budget:usage} as const;
}

export type ReferenceRetry={verify:(owner:Session,abort:AbortSignal)=>Promise<ReturnType<typeof reply>>};
export type Answer=ReturnType<typeof reply>|{turn?:undefined;failure:'reference';budget?:undefined;reference:ReferenceRetry};
export function makeClient(base:string,transport:typeof fetch,loadPage=ensureAng) {
  const endpoint=baseAddress(base);
  async function call(path:string,method:'GET'|'POST'|'DELETE',session?:Session,data?:unknown,claim?:string,abort?:AbortSignal):Promise<unknown> {
    check(endpoint,'offline');
    const headers:Record<string,string>={Accept:'application/json','Cache-Control':'no-store'};
    if(session){
      check(!expired(parseSession(session)),'expired');
      headers.Authorization='Bearer '+session.token;
    }
    if(claim!==undefined){check(uuid(claim));headers['x-guest-claim']=claim}
    if(data)headers['Content-Type']='application/json';
    const controller=new AbortController();
    const cancel=()=>controller.abort();
    if(abort?.aborted)cancel();
    abort?.addEventListener('abort',cancel);
    const timer=setTimeout(()=>controller.abort(),path.endsWith('/guide')?27000:10000);
    try{
      const response=await transport(endpoint+path,{method,headers,body:data?JSON.stringify(data):undefined,
        signal:controller.signal,redirect:'error',credentials:'omit'});
      const status=response.status;
      if(!response.ok){
        throw new GuideError(status===401?(session?'expired':'invalid'):status===403?'blocked':
          status===409?'conflict':status===429?'rate':status===402?'limit':status===400?(path==='/v2/guide'?'question':'invalid'):'unavailable');
      }
      check(!response.redirected&&(!response.url||response.url===endpoint+path)&&response.headers.get('content-type')?.includes('application/json'),'unavailable');
      return await response.json() as unknown;
    }catch(error){
      if(error instanceof GuideError)throw error;
      throw new GuideError(controller.signal.aborted?'timeout':error instanceof SyntaxError?'unavailable':'offline');
    }finally{clearTimeout(timer);abort?.removeEventListener('abort',cancel)}
  }
  return {
    // Optional: an existing invited member only. Never required for Guide.
    async signIn(invite:string) {
      check(credential(invite));
      return parseSession(await call('/v1/session','POST',undefined,{invite}));
    },
    // Exchanges this phone's own secret for a short-lived bearer. `renew`
    // never creates an identity. A refusal maps to expired (401) or blocked (403).
    async identity(secret:string,options:{renew?:boolean;integrity?:string}={}) {
      check(credential(secret));
      const v=parseSession(await call('/v2/identity','POST',undefined,{secret,
        ...(options.renew?{renew:true}:{}),...(options.integrity?{integrity:options.integrity}:{})}));
      return v;
    },
    // An invited adult's phone binds its own renewable credential once.
    async bind(s:Session,secret:string){
      check(credential(secret)&&!s.anonymous&&!s.managed,'blocked');
      const v=await call('/v2/identity/device','POST',s,{secret});
      check(object(v)&&v.ok===true,'unavailable');
    },
    // Deletes this identity or account and its server data. Irreversible.
    async deleteAccount(s:Session){
      const v=await call('/v2/account','DELETE',s,{confirm:'delete'});
      check(object(v)&&v.ok===true,'unavailable');
    },
    async report(s:Session,r:Report){
      check(text(r.answer,2000)&&r.lineIds.length<=8&&r.lineIds.every(id)&&(r.requestId===undefined||id(r.requestId))&&
        (r.note===undefined||r.note.trim().length<=500),'invalid');
      const v=await call('/v2/reports','POST',s,{reason:r.reason,locale:r.locale,answer:r.answer,lineIds:r.lineIds,
        ...(r.requestId?{requestId:r.requestId}:{}),...(r.note?.trim()?{note:r.note.trim()}:{})});
      check(object(v)&&v.ok===true,'unavailable');
    },
    async signOut(s:Session){await call('/v1/session','DELETE',s)},
    async budget(s:Session){return budget(await call('/v1/budget','GET',s))},
    async sync(s:Session,events:ProgressEvent[],guestClaim?:string){
      let all:ProgressEvent[]=[];
      for(let i=0;i<Math.max(1,events.length);i+=12){
        const v=await call('/v1/progress','POST',s,{events:events.slice(i,i+12).map(progress)},guestClaim);
        check(object(v)&&Array.isArray(v.events));
        all=v.events.map(progress);
      }
      return all;
    },
    async repeats(s:Session,reviews:Repeat[],claim?:string){
      let all:Repeat[]=[];
      for(let i=0;i<Math.max(1,reviews.length);i+=24){
        const reply=await call('/v2/reviews','POST',s,{reviews:reviews.slice(i,i+24)},claim);
        check(object(reply)&&Array.isArray(reply.reviews));
        all=reply.reviews.map(v=>{
          check(object(v)&&id(v.objectiveId)&&timestamp(v.at)&&amount(v.round)&&v.round>=2&&amount(v.score)&&v.score<=100);
          return {objectiveId:v.objectiveId,at:v.at,round:v.round,score:v.score};
        });
      }
      return all;
    },
    // `adult` is the reader's own statement, required for an anonymous identity.
    async consent(s:Session,allow?:boolean,parent=false,approval?:string,adult=false){
      const v=await call('/v2/consent',allow===undefined?'GET':'POST',s,allow===undefined?undefined:{version:2,allow,parent,
        ...(approval?{approval}:{}),...(adult&&allow?{adult:true}:{})});
      check(object(v)&&typeof v.allow==='boolean'&&v.version===2);
      return v.allow;
    },
    async send(s:Session,req:GuideRequest&{scope:Scope},signal:AbortSignal,checking?:()=>void):Promise<Answer>{
      check(s.cloud&&!(req.stage==='child'&&!s.managed)&&!(s.anonymous&&req.stage==='teen'),'blocked');
      check(id(req.threadId)&&id(req.requestId)&&text(req.question),'question');
      const safe=s.managed?{...req,stage:'child',remember:false,recent:undefined,pendingQuestion:undefined}:
        req.remember===false?req:{...req,pendingQuestion:undefined};
      const since=Date.now();
      const v=await call('/v2/guide','POST',s,safe,undefined,signal);
      check(!signal.aborted,'timeout');
      check(!expired(s),'expired');
      check(object(v),'question');
      if(req.hideOriginal&&req.locale!=='pa'&&typeof v.message==='string')check(!/[\u0a00-\u0a7f]/.test(v.message),'mismatch');
      const pages=new Set<number>();
      if((v.status==='ok'||v.status==='uncertain')&&Array.isArray(v.citations)){
        check(v.citations.length<=8,'mismatch');
        for(const citation of v.citations){
          check(object(citation)&&id(citation.lineId)&&typeof citation.quote==='string','mismatch');
          if(/^jp\.\d{3}$/u.test(citation.lineId))continue;
          const page=Number(/^sg\.(\d{1,4})\.[A-Z0-9]+$/u.exec(citation.lineId)?.[1]);
          check(req.scope==='sggs'&&page>=1&&page<=1430,'mismatch');
          pages.add(page);
        }
      }
      const checked=()=>{
        try{return reply(v,req.question,req.scope)}
        catch(e){throw e instanceof GuideError&&e.code==='mismatch'?e:new GuideError('question')}
      };
      if(!pages.size)return checked();
      checking?.();
      const valid=(owner:Session,abort:AbortSignal)=>{
        check(!abort.aborted,'timeout');
        check(owner===s&&owner.cloud,'blocked');
        check(!expired(owner),'expired');
        check(active({id:req.threadId,since},Date.now()),'conflict');
      };
      const load=async(owner:Session,abort:AbortSignal)=>{
        valid(owner,abort);
        try{await Promise.all([...pages].map(page=>loadPage(page)))}
        catch{valid(owner,abort);throw new GuideError('reference')}
        valid(owner,abort);
      };
      try{await load(s,signal)}
      catch(e){
        if(!(e instanceof GuideError)||e.code!=='reference')throw e;
        // This volatile capability can only recheck the same response.
        // Never expose the unverified wording, persist it or resubmit.
        const reference:ReferenceRetry={verify:async(owner,abort)=>{
          await load(owner,abort);
          const consent=await call('/v2/consent','GET',owner,undefined,undefined,abort);
          valid(owner,abort);
          check(object(consent)&&consent.version===2&&consent.allow===true,'blocked');
          return checked();
        }};
        return {failure:'reference',reference};
      }
      return checked();
    },
    async cancel(s:Session,thread:string,request:string){
      check(id(thread)&&id(request));
      await call('/v1/guide/'+thread+'/pending/'+request,'DELETE',s);
    },
    async ask(s:Session,req:GuideRequest&{scope:Scope}){
      check(s.cloud&&!(req.stage==='child'&&!s.managed),'blocked');
      check(id(req.threadId)&&id(req.requestId)&&text(req.question));
      const safe=s.managed?{...req,stage:'child',remember:false,recent:undefined,pendingQuestion:undefined}:
        {...req,pendingQuestion:undefined};
      return reply(await call('/v1/guide','POST',s,safe),req.question,req.scope);
    },
    async history(s:Session,threadId:string,scope:Scope):Promise<Turn[]>{
      check(!s.managed&&s.cloud,'blocked');
      check(id(threadId));
      const v=await call('/v1/guide/'+threadId,'GET',s);
      check(object(v)&&Array.isArray(v.history));
      return v.history.map(h=>{
        check(object(h)&&text(h.question)&&text(h.message)&&!/[<>]/.test(h.message));
        return {question:h.question,message:h.message,lines:[source(h.lineId,scope)],uncertain:false};
      });
    },
    async erase(s:Session,threadId:string){
      check(id(threadId));
      const result=await call('/v1/guide/'+threadId,'DELETE',s);
      check(object(result)&&result.ok===true,'unavailable');
    }
  };
}

export const client=makeClient(apiBase,(...args)=>fetch(...args));
export const syncProgress=client.sync;
