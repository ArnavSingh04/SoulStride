import {Denied} from './db';
import type {Recogniser} from './transcribe';

// Cloud Follow Live: one bounded window per request. Disabled unless the
// operator sets SS_LIVE_CLOUD=transcribe after an organisation administrator
// permits Amazon Transcribe and an AI services opt-out covers it. While
// disabled the route answers "unavailable" without authenticating, reserving
// or contacting any provider. Audio and recognised words are never logged,
// stored or included in an error.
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
export type LiveDeps={enabled:boolean;access?:LiveAccess;recogniser?:Recogniser;minimumSeconds?:number};
export type LiveInput={bearer?:string;bytes?:Buffer;session?:string;seq?:string;rate?:string};
type Reply={statusCode:number;body:string};
const reply=(code:number,data:unknown):Reply=>({statusCode:code,body:JSON.stringify(data)});
const BYTES_PER_SECOND=32000;

export function liveFlag(env:Record<string,string|undefined>=process.env){
  return env.SS_LIVE_CLOUD==='transcribe';
}
// GET /v2/live: lets the app offer cloud listening only when it truly exists.
export function liveCapability(deps:LiveDeps){
  const on=deps.enabled&&!!deps.access&&!!deps.recogniser;
  return {cloud:on?'available':'unavailable',windowSeconds:on?deps.access!.limits.windowSeconds:0,
    sessionSeconds:on?deps.access!.limits.sessionSeconds:0,sampleRate:16000};
}
// Mean square below this is treated as silence and never sent to a provider.
export function silent(pcm:Buffer){
  let energy=0;
  const n=pcm.length>>1;
  for(let i=0;i<n;i++){const v=pcm.readInt16LE(2*i)/32768;energy+=v*v}
  return energy/Math.max(1,n)<2e-6;
}
export async function liveWindow(deps:LiveDeps,input:LiveInput,now:Date):Promise<Reply>{
  const {access,recogniser}=deps;
  if(!deps.enabled||!access||!recogniser)return reply(503,{error:'unavailable'});
  try{
    const who=await access.subject(input.bearer,now);
    if(who.managed||!who.adult||!who.cloudAudio)throw new Denied(403);
    const {bytes,session='',seq='',rate=''}=input;
    if(!/^[A-Za-z0-9_-]{16,64}$/.test(session)||!/^\d{1,6}$/.test(seq)||rate!=='16000')throw new Denied(400);
    if(!bytes||bytes.length<BYTES_PER_SECOND/2||bytes.length%2)throw new Denied(400);
    if(bytes.length>access.limits.windowSeconds*BYTES_PER_SECOND)throw new Denied(413);
    if(silent(bytes))return reply(200,{cue:'',seconds:0,charged:false});
    const seconds=Math.ceil(bytes.length/BYTES_PER_SECOND);
    const lease=await access.reserve(who,{session,seq:Number(seq),seconds},now);
    let heard;
    try{
      heard=await recogniser.recognise(bytes,AbortSignal.timeout(Math.max(1000,Math.min(12000,lease.deadline-now.valueOf()))));
    }catch(error){
      // Never retry. If audio may have reached the provider, settle the full
      // window conservatively; otherwise release the hold.
      if((error as {connected?:boolean}).connected===false)await access.release(lease);
      else await access.settle(lease,Math.max(seconds,deps.minimumSeconds??0));
      return reply(503,{error:'unavailable'});
    }
    await access.settle(lease,Math.max(Math.ceil(heard.audioSeconds),deps.minimumSeconds??0));
    return reply(200,{cue:heard.text.slice(0,600),seconds,charged:true});
  }catch(error){
    const code=error instanceof Denied?error.code:503;
    return reply(code,{error:code===503?'unavailable':code===402?'limit':'request_rejected'});
  }
}
