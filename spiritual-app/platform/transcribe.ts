import {createHash,createHmac} from 'node:crypto';
import {crc32} from 'node:zlib';

// Amazon Transcribe streaming over its WebSocket interface without an SDK.
// A server-side call presigns with the function's own role and holds the
// socket for one short window. No URL or credential leaves the server, no
// audio or text is logged, and the socket is closed before the call returns.
export type Credentials={accessKeyId:string;secretAccessKey:string;sessionToken?:string};
export type Heard={text:string;audioSeconds:number;connected:boolean;firstResultMs?:number;finalMs:number};
export type TranscribeOptions={region:string;language?:string;sampleRate?:number;now?:()=>Date;
  chunkBytes?:number;pace?:number;timeoutMs?:number;signal?:AbortSignal};

const sha=(data:string|Buffer)=>createHash('sha256').update(data).digest('hex');
const hmac=(key:Buffer|string,data:string)=>createHmac('sha256',key).update(data).digest();
const encode=(s:string)=>encodeURIComponent(s).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());

export function presign(credentials:Credentials,options:{region:string;language:string;sampleRate:number;now:Date;expires?:number}){
  const {region,language,sampleRate,now}=options;
  const host=`transcribestreaming.${region}.amazonaws.com:8443`;
  const path='/stream-transcription-websocket';
  const stamp=now.toISOString().replace(/[-:]|\.\d{3}/g,'');
  const day=stamp.slice(0,8);
  const scope=`${day}/${region}/transcribe/aws4_request`;
  const query:Record<string,string>={
    'X-Amz-Algorithm':'AWS4-HMAC-SHA256',
    'X-Amz-Credential':`${credentials.accessKeyId}/${scope}`,
    'X-Amz-Date':stamp,
    'X-Amz-Expires':String(Math.min(300,Math.max(1,options.expires??60))),
    'X-Amz-SignedHeaders':'host',
    'language-code':language,
    'media-encoding':'pcm',
    'sample-rate':String(sampleRate)
  };
  if(credentials.sessionToken)query['X-Amz-Security-Token']=credentials.sessionToken;
  const canonicalQuery=Object.keys(query).sort().map(k=>encode(k)+'='+encode(query[k])).join('&');
  const canonical=['GET',path,canonicalQuery,`host:${host}`,'','host',sha('')].join('\n');
  const toSign=['AWS4-HMAC-SHA256',stamp,scope,sha(canonical)].join('\n');
  let key=hmac('AWS4'+credentials.secretAccessKey,day);
  for(const part of [region,'transcribe','aws4_request'])key=hmac(key,part);
  const signature=createHmac('sha256',key).update(toSign).digest('hex');
  return `wss://${host}${path}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

// AWS event stream framing: prelude, headers, payload, two CRC32 values.
function header(name:string,value:string){
  const n=Buffer.from(name),v=Buffer.from(value);
  const out=Buffer.alloc(1+n.length+1+2+v.length);
  out.writeUInt8(n.length,0);n.copy(out,1);
  out.writeUInt8(7,1+n.length);out.writeUInt16BE(v.length,2+n.length);v.copy(out,4+n.length);
  return out;
}
const audioHeaders=Buffer.concat([header(':content-type','application/octet-stream'),
  header(':event-type','AudioEvent'),header(':message-type','event')]);
export function audioEvent(pcm:Buffer){
  const total=12+audioHeaders.length+pcm.length+4;
  const out=Buffer.alloc(total);
  out.writeUInt32BE(total,0);out.writeUInt32BE(audioHeaders.length,4);
  out.writeUInt32BE(crc32(out.subarray(0,8)),8);
  audioHeaders.copy(out,12);pcm.copy(out,12+audioHeaders.length);
  out.writeUInt32BE(crc32(out.subarray(0,total-4)),total-4);
  return out;
}
export function decodeEvent(data:Buffer){
  if(data.length<16)throw Error('Short event');
  const total=data.readUInt32BE(0),headersLength=data.readUInt32BE(4);
  if(total!==data.length||data.readUInt32BE(8)!==crc32(data.subarray(0,8))||
     data.readUInt32BE(total-4)!==crc32(data.subarray(0,total-4)))throw Error('Corrupt event');
  const headers:Record<string,string>={};
  let p=12;
  while(p<12+headersLength){
    const n=data.readUInt8(p);const name=data.toString('utf8',p+1,p+1+n);p+=1+n;
    const type=data.readUInt8(p);p++;
    if(type!==7)throw Error('Unexpected header type');
    const len=data.readUInt16BE(p);headers[name]=data.toString('utf8',p+2,p+2+len);p+=2+len;
  }
  return {headers,payload:data.subarray(12+headersLength,total-4)};
}

type Result={IsPartial:boolean;StartTime:number;EndTime:number;Alternatives:{Transcript:string}[]};
export type Partial={text:string;partial:boolean;start:number;end:number;atMs:number};

// Stream one bounded PCM buffer and return the final transcript. `pace` 1
// sends in real time, larger values faster. Partial results reach `onResult`
// for latency measurement only; nothing here stores them.
export async function transcribe(pcm:Buffer,credentials:Credentials,options:TranscribeOptions,
  onResult?:(r:Partial)=>void):Promise<Heard>{
  const sampleRate=options.sampleRate??16000;
  if(pcm.length%2||!pcm.length)throw Error('PCM s16le required');
  const url=presign(credentials,{region:options.region,language:options.language??'pa-IN',sampleRate,
    now:(options.now??(()=>new Date()))()});
  const began=performance.now();
  const chunk=options.chunkBytes??Math.round(sampleRate*2*0.2);
  const pace=options.pace??8;
  const socket=new WebSocket(url);
  socket.binaryType='arraybuffer';
  const finals=new Map<string,string>();
  let order:string[]=[];
  let firstResultMs:number|undefined,connected=false,failure:Error|undefined;
  const done=new Promise<void>((resolve,reject)=>{
    const timer=setTimeout(()=>{failure=Error('Transcribe timeout');socket.close();},options.timeoutMs??20000);
    options.signal?.addEventListener('abort',()=>{failure=Error('Aborted');socket.close()},{once:true});
    socket.addEventListener('message',event=>{
      try{
        const {headers,payload}=decodeEvent(Buffer.from(event.data as ArrayBuffer));
        if(headers[':message-type']!=='event'){failure=Error('Transcribe '+(headers[':exception-type']??headers[':error-code']??'error'));socket.close();return}
        if(headers[':event-type']!=='TranscriptEvent')return;
        const results=(JSON.parse(payload.toString('utf8'))?.Transcript?.Results??[]) as (Result&{ResultId:string})[];
        for(const r of results){
          const text=r.Alternatives?.[0]?.Transcript??'';
          firstResultMs??=performance.now()-began;
          onResult?.({text,partial:r.IsPartial,start:r.StartTime,end:r.EndTime,atMs:performance.now()-began});
          if(!r.IsPartial){if(!finals.has(r.ResultId))order.push(r.ResultId);finals.set(r.ResultId,text)}
        }
      }catch(error){failure=error as Error;socket.close()}
    });
    socket.addEventListener('close',()=>{clearTimeout(timer);failure?reject(failure):resolve()});
    socket.addEventListener('error',()=>{failure??=Error('Transcribe connection failed')});
  });
  await new Promise<void>((resolve,reject)=>{
    socket.addEventListener('open',()=>{connected=true;resolve()},{once:true});
    socket.addEventListener('close',()=>reject(failure??Error('Transcribe connection refused')),{once:true});
  }).catch(error=>{throw Object.assign(error,{connected:false})});
  try{
    for(let p=0;p<pcm.length&&!failure;p+=chunk){
      socket.send(audioEvent(pcm.subarray(p,Math.min(pcm.length,p+chunk))));
      if(pace<Infinity)await new Promise(r=>setTimeout(r,(chunk/(sampleRate*2))*1000/pace));
    }
    if(!failure)socket.send(audioEvent(Buffer.alloc(0)));
    await done;
  }catch(error){
    if(socket.readyState<2)socket.close();
    throw Object.assign(error as Error,{connected});
  }
  order=order.filter(id=>finals.get(id));
  return {text:order.map(id=>finals.get(id)).join(' ').trim(),audioSeconds:pcm.length/(sampleRate*2),connected,
    firstResultMs,finalMs:performance.now()-began};
}

export type Recognised={text:string;audioSeconds:number};
export type Recogniser={recognise:(pcm:Buffer,signal:AbortSignal)=>Promise<Recognised>};
// The function's own role credentials. Never returned, logged or presigned for a client.
export function roleCredentials():Credentials{
  const {AWS_ACCESS_KEY_ID:accessKeyId,AWS_SECRET_ACCESS_KEY:secretAccessKey,AWS_SESSION_TOKEN:sessionToken}=process.env;
  if(!accessKeyId||!secretAccessKey)throw Error('No role credentials');
  return {accessKeyId,secretAccessKey,sessionToken};
}
export function transcribeRecogniser(region='ap-southeast-2',credentials=roleCredentials):Recogniser{
  return {async recognise(pcm,signal){
    const heard=await transcribe(pcm,credentials(),{region,language:'pa-IN',pace:Infinity,timeoutMs:12000,signal});
    return {text:heard.text,audioSeconds:heard.audioSeconds};
  }};
}
