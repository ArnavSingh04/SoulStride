import {BedrockRuntimeClient,InvokeModelCommand} from '@aws-sdk/client-bedrock-runtime';
import {CARD,MAX_EMBED,current} from '../pricing';
import {digest} from '../db';

export const dimensions=256;
export type Embedding={vector:number[];tokens:number};
export type Embed=(text:string,signal:AbortSignal)=>Promise<Embedding>;
export const inputDigest=(text:string)=>digest(JSON.stringify([CARD.embeddingModel,dimensions,'unit',text]));
export function validEmbedding(item:Embedding){
  return Array.isArray(item.vector)&&item.vector.length===dimensions&&item.vector.every(Number.isFinite)&&
    Math.abs(Math.hypot(...item.vector)-1)<0.01&&Number.isSafeInteger(item.tokens)&&item.tokens>0&&item.tokens<=MAX_EMBED;
}

export function titan(client=new BedrockRuntimeClient({region:CARD.region,maxAttempts:1,retryMode:'adaptive'})):Embed {
  return async(inputText,signal)=>{
    if(!current(new Date())||!inputText.trim()||Buffer.byteLength(inputText)>6000)throw Error('Embedding unavailable');
    const response=await client.send(new InvokeModelCommand({
      modelId:CARD.embeddingModel,contentType:'application/json',accept:'application/json',
      body:JSON.stringify({inputText,dimensions,normalize:true})
    }),{abortSignal:signal});
    const data=JSON.parse(Buffer.from(response.body).toString('utf8'));
    const item={vector:data.embedding,tokens:data.inputTextTokenCount};
    if(!validEmbedding(item))throw Error('Invalid embedding');
    return item;
  };
}
