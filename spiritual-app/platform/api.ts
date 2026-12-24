import {ZodError} from 'zod';
import {authenticate,identifier,signIn,sync} from './auth';
import {Denied,limited,lock,type DB} from './db';
import {guide,cancelGuide} from './guide';
import {grant,reader,current,lookup,objectBytes} from './content';
import {consent,repeats} from './member';
import {Meter} from './meter';
import {manifest} from './publication';
import {download,type Store} from './packs';
import {bindDevice,erase,identify,signOut} from './identity';
import {integrityConfig,type IntegrityConfig} from './integrity';
import {limits as configured,type Limits} from './limits';
import {submitReport} from './reports';
import {liveConsent} from './live-access';
import type {Provider} from './provider';

// `bytes` and `headers` are only read for the binary Live window route.
type Input={method:string;path:string;ip:string;bearer?:string;body?:string;guest?:string;
  bytes?:Buffer;headers?:Record<string,string|undefined>};
type Response={statusCode:number;headers:Record<string,string>;body:string;isBase64Encoded?:boolean};
// The Live owner's handlers (platform/live.ts) are injected by lambda.ts:
// window = liveWindow(deps,...) and capability = liveCapability(deps), with
// deps.access = liveAccess(db). Absent, cloud Live reports unavailable.
export type LiveRoutes={
  capability:()=>unknown;
  window:(input:{bearer?:string;bytes?:Buffer;session?:string;seq?:string;rate?:string},now:Date)=>Promise<{statusCode:number;body:string}>;
};
export type Options={integrity?:IntegrityConfig;limits?:Limits;live?:LiveRoutes};
const respond=(data:unknown,code=200):Response=>({statusCode:code,
  headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'},body:JSON.stringify(data)});
const field=(payload:unknown,key:string)=>payload&&typeof payload==='object'&&!Array.isArray(payload)?(payload as Record<string,unknown>)[key]:undefined;
export function api(db:DB,provider:Provider,clock:()=>Date=()=>new Date(),store?:Store,options:Options={}){
  const integrity=options.integrity??integrityConfig(), limits=options.limits??configured();
  return async(input:Input):Promise<Response>=>{
    try{
      const {method,path,body='',ip,bearer,guest}=input;
      // Binary PCM window: dispatched before the JSON size limit, never logged.
      if(method==='POST'&&path==='/v2/live/window'){
        if(!options.live)return respond({error:'unavailable'},503);
        const h=input.headers??{};
        const r=await options.live.window({bearer,bytes:input.bytes,session:h['x-live-session'],seq:h['x-live-seq'],rate:h['x-live-rate']},clock());
        return {...respond(null,r.statusCode),body:r.body};
      }
      if(method==='GET'&&path==='/v2/live')
        return respond(options.live?options.live.capability():{cloud:'unavailable',windowSeconds:0,sessionSeconds:0,sampleRate:16000});
      if(Buffer.byteLength(body)>32768)throw new Denied(413);
      if(method==='GET'&&path==='/health'){
        const {rows}=await db.query('SELECT 1 FROM soul.evidence LIMIT 1');
        return respond({ok:true,schema:1,guideIndexed:!!rows.length});
      }
      let payload;
      try{payload=body?JSON.parse(body):undefined}catch{throw new Denied(400)}
      if(method==='POST'&&path==='/v1/session')return respond(await signIn(db,payload,ip,clock()));
      // No invitation: a device secret creates or renews a scoped anonymous identity.
      if(method==='POST'&&path==='/v2/identity')return respond(await identify(db,payload,ip,clock(),integrity,limits));
      if(method==='POST'&&path==='/v2/access')return respond(await grant(db,ip,clock(),payload));
      if((method==='GET'&&(path==='/v2/current'||path==='/v2/teaching'||path.startsWith('/v2/objects/')))||
         (method==='POST'&&path==='/v2/search')){
        await reader(db,bearer,clock(),ip,path==='/v2/search');
        if(path==='/v2/current'||path==='/v2/teaching')return respond(await current(db,path==='/v2/teaching'));
        if(path==='/v2/search')return respond(await lookup(db,payload));
        return await objectBytes(db,store,path.slice('/v2/objects/'.length));
      }
      const user=await authenticate(db,bearer,clock()), subject=user.subject, anonymous=user.kind==='anonymous';
      if(method==='DELETE'&&path==='/v1/session'){
        await signOut(db,user);
        return respond({ok:true});
      }
      if(method==='POST'&&path==='/v2/identity/device')return respond(await bindDevice(db,user,payload,clock(),limits));
      if(method==='DELETE'&&path==='/v2/account')return respond(await erase(db,user,payload,ip,clock(),limits));
      if(method==='POST'&&path==='/v2/reports')return respond(await submitReport(db,user,payload,ip,clock(),limits));
      if(method==='GET'&&path==='/v1/manifest')return respond(await manifest(db));
      if(method==='GET'&&path.startsWith('/v1/packs/')&&store){
        const data=await download(db,store,identifier.parse(path.slice(10)));
        return {...respond(null),body:data};
      }
      if(method==='GET'&&path==='/v1/budget')return respond(await new Meter(db,clock,limits).budget(subject));
      // Anonymous identities keep lesson progress on the device only.
      if(anonymous&&method==='POST'&&(path==='/v1/progress'||path==='/v2/reviews'))throw new Denied(403);
      if(method==='POST'&&path==='/v1/progress')return respond(await sync(db,subject,payload,guest));
      if(method==='POST'&&path==='/v2/reviews')return respond(await repeats(db,user,payload,guest));
      if(path==='/v2/consent'&&(method==='POST'||method==='GET'))
        return respond(await consent(db,user,clock(),method==='POST'?payload??null:undefined));
      if(path==='/v2/live/consent'&&(method==='POST'||method==='GET'))
        return respond(await liveConsent(db,user,clock(),method==='POST'?payload??null:undefined));
      if(method==='POST'&&(path==='/v2/guide'||path==='/v1/guide')){
        if(anonymous){
          // Adults only, explicit v2 consent only, no saved history. A
          // restricted request is refused before any thread, hold or provider call.
          const stage=field(payload,'stage');
          if(path==='/v1/guide'||stage==='child'||stage==='teen')throw new Denied(403);
          await limited(db,'guide-ip',ip,limits.guidePerIpMinute,clock());
          await limited(db,'guide-day',subject,limits.guidePerDay,clock(),86400000);
          if(payload&&typeof payload==='object'&&!Array.isArray(payload))payload={...payload,remember:false};
        }
        return respond(await guide(db,{...user,explicitConsent:path==='/v2/guide'},payload,provider,clock));
      }
      const pending=path.match(/^\/v1\/guide\/([^/]+)\/pending\/([^/]+)$/);
      if(method==='DELETE'&&pending)return respond(await cancelGuide(db,user,pending[1],pending[2],clock));
      if((method==='GET'||method==='DELETE')&&path.startsWith('/v1/guide/')){
        const thread=identifier.parse(path.slice(10));
        if(method==='DELETE'){
          await db.transaction(async tx=>{
            await lock(tx,subject);
            await tx.query('DELETE FROM soul.threads WHERE subject=$1 AND thread=$2',[subject,thread]);
          });
          return respond({ok:true});
        }
        const {rows}=await db.query(`SELECT t.history FROM soul.threads t
          JOIN soul.members m USING(subject) JOIN soul.sessions s USING(subject)
          WHERE t.subject=$1 AND t.thread=$2 AND t.expires>$3 AND m.expires>$3 AND s.expires>$3
            AND m.active AND m.cloud AND NOT m.managed AND s.token_hash=$4`,
          [subject,thread,clock(),user.tokenHash]);
        return respond({history:rows[0]?.history??[]});
      }
      throw new Denied(404);
    }catch(err){
      const status=err instanceof Denied?err.code:err instanceof ZodError?400:503;
      return respond({error:status===503?'unavailable':'request_rejected'},status);
    }
  };
}
