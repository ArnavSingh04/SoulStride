import {ZodError} from 'zod';
import {authenticate,identifier,signIn,sync} from './auth';
import {Denied,lock,type DB} from './db';
import {guide,cancelGuide} from './guide';
import {grant,reader,current,lookup,objectBytes,teachingMajor} from './content';
import {consent,repeats} from './member';
import {Meter} from './meter';
import {manifest} from './publication';
import {download,type Store} from './packs';
import type {Provider} from './provider';

type Input={method:string;path:string;ip:string;bearer?:string;body?:string;guest?:string;edition?:string};
type Response={statusCode:number;headers:Record<string,string>;body:string;isBase64Encoded?:boolean};
const respond=(data:unknown,code=200):Response=>({statusCode:code,
  headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'},body:JSON.stringify(data)});
export function api(db:DB,provider:Provider,clock:()=>Date=()=>new Date(),store?:Store){
  return async(input:Input):Promise<Response>=>{
    try{
      const {method,path,body='',ip,bearer,guest,edition}=input;
      if(Buffer.byteLength(body)>32768)throw new Denied(413);
      if(method==='GET'&&path==='/health'){
        const {rows}=await db.query('SELECT 1 FROM soul.evidence LIMIT 1');
        return respond({ok:true,schema:1,guideIndexed:!!rows.length});
      }
      let payload;
      try{payload=body?JSON.parse(body):undefined}catch{throw new Denied(400)}
      if(method==='POST'&&path==='/v1/session')return respond(await signIn(db,payload,ip,clock()));
      if(method==='POST'&&path==='/v2/access')return respond(await grant(db,ip,clock(),payload));
      if((method==='GET'&&(path==='/v2/current'||path==='/v2/teaching'||path.startsWith('/v2/objects/')))||
         (method==='POST'&&path==='/v2/search')){
        await reader(db,bearer,clock(),ip,path==='/v2/search');
        if(path==='/v2/current'||path==='/v2/teaching')return respond(await current(db,path==='/v2/teaching',teachingMajor(edition)));
        if(path==='/v2/search')return respond(await lookup(db,payload));
        return await objectBytes(db,store,path.slice('/v2/objects/'.length));
      }
      const user=await authenticate(db,bearer,clock()), subject=user.subject;
      if(method==='DELETE'&&path==='/v1/session'){
        await db.transaction(async tx=>{
          await lock(tx,subject);
          await tx.query('DELETE FROM soul.sessions WHERE subject=$1 AND token_hash=$2',[subject,user.tokenHash]);
        });
        return respond({ok:true});
      }
      if(method==='GET'&&path==='/v1/manifest')return respond(await manifest(db));
      if(method==='GET'&&path.startsWith('/v1/packs/')&&store){
        const data=await download(db,store,identifier.parse(path.slice(10)));
        return {...respond(null),body:data};
      }
      if(method==='GET'&&path==='/v1/budget')return respond(await new Meter(db,clock).budget(subject));
      if(method==='POST'&&path==='/v1/progress')return respond(await sync(db,subject,payload,guest));
      if(method==='POST'&&path==='/v2/reviews')return respond(await repeats(db,user,payload,guest));
      if(path==='/v2/consent'&&(method==='POST'||method==='GET'))
        return respond(await consent(db,user,clock(),method==='POST'?payload??null:undefined));
      if(method==='POST'&&(path==='/v2/guide'||path==='/v1/guide'))
        return respond(await guide(db,{...user,explicitConsent:path==='/v2/guide'},payload,provider,clock));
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
