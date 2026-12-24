import {SecretsManagerClient,GetSecretValueCommand} from '@aws-sdk/client-secrets-manager';
import type {APIGatewayProxyEventV2} from 'aws-lambda';
import {api} from './api';
import {type Secret,postgres} from './db';
import {bedrock} from './provider';
import {CARD} from './pricing';
const secrets=new SecretsManagerClient({region:CARD.region,maxAttempts:2});
let connection:ReturnType<typeof postgres>|undefined,refresh=0;
import {contentStore} from './packs';
const invoke=bedrock(),store=contentStore(process.env.SS_PACK_BUCKET!);
export async function handler(event:APIGatewayProxyEventV2){
  try{
    if(!connection||Date.now()>=refresh){
      const info=await secrets.send(new GetSecretValueCommand({SecretId:process.env.SS_DB_SECRET_ARN}),{abortSignal:AbortSignal.timeout(3500)});
      const next=postgres(JSON.parse(info.SecretString!) as Secret);
      await connection?.close();connection=next;refresh=Date.now()+300000;
    }
    const outcome=await api(connection,invoke,undefined,store)({method:event.requestContext.http.method,
      path:event.requestContext.http.path,ip:event.requestContext.http.sourceIp,
      bearer:event.headers.authorization,guest:event.headers['x-guest-claim'],edition:event.headers['x-teaching-major'],
      body:event.isBase64Encoded?Buffer.from(event.body??'','base64').toString('utf8'):event.body});
    console.info('api status',outcome.statusCode);
    return outcome;
  }catch{
    console.warn('database configuration unavailable');
    return {statusCode:503,headers:{'content-type':'application/json','cache-control':'no-store'},body:'{"error":"unavailable"}'};
  }
}
