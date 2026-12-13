import {ZodError} from 'zod';
import {authenticate,identifier,signIn,sync} from './auth';
import {Denied,digest,type DB} from './db';
import {guide} from './guide';
import {Meter} from './meter';
import {manifest} from './publication';
import {download,type Store} from './packs';
import type {Provider} from './provider';

type Input={method:string;path:string;ip:string;bearer?:string;body?:string;guest?:string};
type Response={statusCode:number;headers:Record<string,string>;body:string};
const respond=(data:unknown,code=200):Response=>({statusCode:code,
  headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'},body:JSON.stringify(data)});
export function api(db:DB,provider:Provider,clock:()=>Date=()=>new Date(),store?:Store){
  return async(input:Input):Promise<Response>=>{
    try{
      const {method,path,body='',ip,bearer,guest}=input;
      if(Buffer.byteLength(body)>32768)throw new Denied(413);
      if(method==='GET'&&path==='/health'){
        const {rows}=await db.query('SELECT 1 FROM soul.evidence LIMIT 1');
        return respond({ok:true,schema:1,guideIndexed:!!rows.length});
      }
      let payload;
      try{payload=body?JSON.parse(body):undefined}catch{throw new Denied(400)}
      if(method==='POST'&&path==='/v1/session')return respond(await signIn(db,payload,ip,clock()));
      const user=await authenticate(db,bearer,clock()), subject=user.subject;
      if(method==='DELETE'&&path==='/v1/session'){
        await db.query('DELETE FROM soul.sessions WHERE subject=$1 AND token_hash=$2',[subject,digest(bearer!.slice(7))]);
        return respond({ok:true});
      }
      if(method==='GET'&&path==='/v1/manifest')return respond(await manifest(db));
      if(method==='GET'&&path.startsWith('/v1/packs/')&&store){
        const data=await download(db,store,identifier.parse(path.slice(10)));
        return {...respond(null),body:data};
      }
      if(method==='GET'&&path==='/v1/budget')return respond(await new Meter(db,clock).budget(subject));
      if(method==='POST'&&path==='/v1/progress')return respond(await sync(db,subject,payload,guest));
      if(method==='POST'&&path==='/v1/guide')return respond(await guide(db,user,payload,provider,clock));
      if((method==='GET'||method==='DELETE')&&path.startsWith('/v1/guide/')){
        const thread=identifier.parse(path.slice(10));
        if(method==='DELETE'){
          await db.query('DELETE FROM soul.threads WHERE subject=$1 AND thread=$2',[subject,thread]);
          return respond({ok:true});
        }
        const {rows}=await db.query('SELECT history FROM soul.threads WHERE subject=$1 AND thread=$2 AND expires>$3',[subject,thread,clock()]);
        return respond({history:user.managed?[]:(rows[0]?.history??[])});
      }
      throw new Denied(404);
    }catch(err){
      const status=err instanceof Denied?err.code:err instanceof ZodError?400:503;
      return respond({error:status===503?'unavailable':'request_rejected'},status);
    }
  };
}
