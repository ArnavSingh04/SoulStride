import {S3Client,GetObjectCommand,PutObjectCommand} from '@aws-sdk/client-s3';
import {CARD} from './pricing';
import {type DB,digest,Denied} from './db';
import {manifest,publish} from './publication';
import type {Pack} from '../shared/v1';

type Store={get:(key:string)=>Promise<Buffer>;create:(key:string,body:Buffer)=>Promise<void>};
const MAX_PACK=4*1024*1024; // Keep the HTTP API payload below Lambda's synchronous response limit.
export function contentStore(bucket:string):Store {
  const client=new S3Client({region:CARD.region,maxAttempts:2});
  return {
    async get(Key:string) {
      const response=await client.send(new GetObjectCommand({Bucket:bucket,Key}),{abortSignal:AbortSignal.timeout(6000)});
      if(!response.Body||!response.ContentLength||response.ContentLength>MAX_PACK){
        if(response.Body && 'destroy' in response.Body) response.Body.destroy();
        throw new Denied(422);
      }
      return Buffer.from(await response.Body.transformToByteArray());
    },
    async create(Key:string,Body:Buffer) {
      try{
        await client.send(new PutObjectCommand({Bucket:bucket,Key,Body,IfNoneMatch:'*',ContentType:'application/json',
          ChecksumSHA256:Buffer.from(digest(Body),'hex').toString('base64'),ServerSideEncryption:'AES256'}));
      }catch(e){
        // A retry may already have created the object. Verify its bytes below.
        if(!(e instanceof Error)||e.name!=='PreconditionFailed')throw e;
      }
    }
  };
}
const path=(sha:string)=>'preview/v1/'+sha+'.json';
export async function stage(db:DB,store:Store,pack:Pack,bytes:Buffer,origin:string){
  const url=new URL(origin);
  if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||url.pathname!=='/'||
    !/^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$/.test(pack.version)||bytes.length>MAX_PACK)throw new Denied(422);
  const sha=digest(bytes),key=path(sha);
  await store.create(key,bytes);
  await publish(db,pack,url.origin+'/v1/packs/'+pack.version,await store.get(key),sha);
}
export async function download(db:DB,store:Store,version:string){
  const release=await manifest(db);
  if(version!==release.version&&version!==release.previous)throw new Denied(404);
  const {rows:[pack]}=await db.query('SELECT digest FROM soul.packs WHERE version=$1',[version]);
  if(!pack)throw new Denied(404);
  const bytes=await store.get(path(String(pack.digest)));
  if(bytes.length>MAX_PACK||digest(bytes)!==pack.digest)throw new Denied(503);
  return bytes.toString('utf8');
}
export type {Store};
