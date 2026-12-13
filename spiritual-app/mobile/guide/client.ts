import { eligible, type Budget, type GuideRequest, type Line, type ProgressEvent } from '../../shared/v1';
import { corpus } from '../../sources';
import { lineById, searchKey, searchLines } from '../../sources/reader';

export type Session = {subject:string; token:string; expiresAt:string; managed:boolean; cloud:boolean};
export type Scope = 'sggs' | 'japji';
export type Turn = {question:string; message:string; lines:Line[]; uncertain:boolean};
export type Fault = 'offline'|'unavailable'|'timeout'|'expired'|'rate'|'limit'|'conflict'|'invalid'|'blocked'|'mismatch'|'storage';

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

export function baseAddress(value?:string) {
  const url=value?.trim().replace(/\/+$/,'')??'';
  // A fixed HTTPS origin and optional API stage. Never follow a host from user input.
  return /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d{1,5})?(?:\/[a-z0-9_-]+)*$/i.test(url)?url:'';
}
export const apiBase=baseAddress(process.env.EXPO_PUBLIC_API_URL);

export function parseSession(v:unknown):Session {
  check(object(v)&&credential(v.token)&&uuid(v.subject)&&timestamp(v.expiresAt));
  return {subject:v.subject,token:v.token,expiresAt:v.expiresAt,managed:v.managed===true,cloud:v.cloud===true};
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
  check((v.status==='ok'||v.status==='uncertain')&&text(v.message)&&!/[<>]/.test(v.message)
    &&Array.isArray(v.citations)&&v.citations.length<=8);
  const lines=v.citations.map(c=>{
    check(object(c),'mismatch');
    const line=source(c.lineId,scope);
    check(line.original===c.quote,'mismatch');
    return line;
  });
  check(v.status!=='ok'||lines.length,'mismatch');
  return {turn:{question,message:v.message,lines,uncertain:v.status==='uncertain'},budget:usage} as const;
}

export function makeClient(base:string,transport:typeof fetch) {
  const endpoint=baseAddress(base);
  async function call(path:string,method:'GET'|'POST'|'DELETE',session?:Session,data?:unknown,claim?:string) {
    check(endpoint,'offline');
    const headers:Record<string,string>={Accept:'application/json'};
    if(session){
      check(!expired(parseSession(session)),'expired');
      headers.Authorization='Bearer '+session.token;
    }
    if(claim!==undefined){check(uuid(claim));headers['x-guest-claim']=claim}
    if(data)headers['Content-Type']='application/json';
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),path==='/v1/guide'?18000:9000);
    try{
      const response=await transport(endpoint+path,{method,headers,body:data?JSON.stringify(data):undefined,
        signal:controller.signal,redirect:'error',credentials:'omit',cache:'no-store'});
      const status=response.status;
      if(!response.ok){
        throw new GuideError(status===401?(session?'expired':'invalid'):status===403?'blocked':
          status===409?'conflict':status===429?'rate':status===402?'limit':status===400?'invalid':'unavailable');
      }
      check(!response.redirected&&response.headers.get('content-type')?.includes('application/json'),'unavailable');
      return await response.json() as unknown;
    }catch(error){
      if(error instanceof GuideError)throw error;
      throw new GuideError(controller.signal.aborted?'timeout':error instanceof SyntaxError?'unavailable':'offline');
    }finally{clearTimeout(timer)}
  }
  return {
    async signIn(invite:string) {
      check(credential(invite));
      return parseSession(await call('/v1/session','POST',undefined,{invite}));
    },
    async signOut(s:Session){await call('/v1/session','DELETE',s)},
    async budget(s:Session){return budget(await call('/v1/budget','GET',s))},
    async sync(s:Session,events:ProgressEvent[],guestClaim?:string){
      let all:ProgressEvent[]=[];
      for(let i=0;i<Math.max(1,events.length);i+=100){
        const v=await call('/v1/progress','POST',s,{events:events.slice(i,i+100).map(progress)},guestClaim);
        check(object(v)&&Array.isArray(v.events));
        all=v.events.map(progress);
      }
      return all;
    },
    async ask(s:Session,req:GuideRequest&{scope:Scope}){
      check(s.cloud&&!(req.stage==='child'&&!s.managed),'blocked');
      check(id(req.threadId)&&id(req.requestId)&&text(req.question));
      const safe=s.managed?{...req,stage:'child',remember:false}:req;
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
