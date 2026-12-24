import {SecretsManagerClient,GetSecretValueCommand} from '@aws-sdk/client-secrets-manager';
import type {APIGatewayProxyEventV2} from 'aws-lambda';
import {api} from './api';
import {type Secret,postgres} from './db';
import {bedrock} from './provider';
import {CARD} from './pricing';
import {integrityConfig} from './integrity';
const secrets=new SecretsManagerClient({region:CARD.region,maxAttempts:2});
let connection:ReturnType<typeof postgres>|undefined,refresh=0,integrity=integrityConfig();
import {contentStore} from './packs';
import {liveCapability,liveFlag,liveWindow,type LiveDeps} from './live';
import {liveAccess} from './live-access';
import {transcribeRecogniser} from './transcribe';
const invoke=bedrock(),store=contentStore(process.env.SS_PACK_BUCKET!);
export async function handler(event:APIGatewayProxyEventV2){
  try{
    if(!connection||Date.now()>=refresh){
      const info=await secrets.send(new GetSecretValueCommand({SecretId:process.env.SS_DB_SECRET_ARN}),{abortSignal:AbortSignal.timeout(3500)});
      const secret=JSON.parse(info.SecretString!) as Secret&{playIntegrityDecryptionKey?:string;playIntegrityVerificationKey?:string};
      const next=postgres(secret);
      // Optional Play Integrity response keys live beside the database secret.
      integrity=integrityConfig(process.env,{decryptionKey:secret.playIntegrityDecryptionKey,verificationKey:secret.playIntegrityVerificationKey});
      await connection?.close();connection=next;refresh=Date.now()+300000;
    }
    const path=event.requestContext.http.path, binary=path==='/v2/live/window';
    // Cloud Live stays unavailable unless SS_LIVE_CLOUD=transcribe (see LIVE-INTERFACE.md).
    const enabled=liveFlag();
    const deps:LiveDeps={enabled,access:liveAccess(connection),recogniser:enabled?transcribeRecogniser():undefined,minimumSeconds:CARD.minimumSeconds};
    const outcome=await api(connection,invoke,undefined,store,{integrity,live:{capability:()=>liveCapability(deps),window:(input,now)=>liveWindow(deps,input,now)}})({method:event.requestContext.http.method,
      path,ip:event.requestContext.http.sourceIp,
      bearer:event.headers.authorization,guest:event.headers['x-guest-claim'],
      // PCM must stay binary. Every other body is UTF-8 JSON.
      ...(binary?{bytes:Buffer.from(event.body??'',event.isBase64Encoded?'base64':'utf8'),headers:event.headers}:
        {body:event.isBase64Encoded?Buffer.from(event.body??'','base64').toString('utf8'):event.body})});
    console.info('api status',outcome.statusCode);
    return outcome;
  }catch{
    console.warn('database configuration unavailable');
    return {statusCode:503,headers:{'content-type':'application/json','cache-control':'no-store'},body:'{"error":"unavailable"}'};
  }
}
