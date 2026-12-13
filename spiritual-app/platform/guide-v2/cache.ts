// Operator-only, one-time indexing. No app sessions or personal queries here.
import {closeSync,existsSync,fsyncSync,openSync,readFileSync,realpathSync,unlinkSync,writeSync} from 'node:fs';
import {dirname,isAbsolute,join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {digest} from '../db';
import {CARD,cost,current,MAX_EMBED} from '../pricing';
import {type Embed,type Embedding,inputDigest,validEmbedding} from './titan';

type Job={input_hash:string;input:string};
type RecordEntry={key:string;state:'sent'|'throttled'|'done';item?:Embedding};
type Cache={done:Map<string,Embedding>;unknown:Set<string>;tokens:number;spent:number};
const MAX_BILL=2_000_000; // micro-AUD for ALL staging index topics and documents combined
const price=(tokens:number)=>cost({embedding:tokens,input:0,output:0});
const HOLD=price(MAX_EMBED);

export function cachePath(dir=process.env.SS_GUIDE_DIR){
  if(!dir||!isAbsolute(dir))throw Error('Absolute private cache directory required');
  const root=realpathSync(dir);
  for(let p=root;;p=dirname(p)){
    if(existsSync(join(p,'.git')))throw Error('Use a directory outside Git');
    if(p===dirname(p))break;
  }
  return join(root,'titan-v2-256.jsonl');
}

export function readCache(path:string):Cache {
  const done=new Map<string,Embedding>(),unknown=new Set<string>();
  let tokens=0,spent=0;
  if(existsSync(path)){
    const rows=readFileSync(path,'utf8').split('\n');
    if(rows.pop()!=='')throw Error('Incomplete cache record. Check the final line before resuming.');
    for(const row of rows){
      const [value,sha]=JSON.parse(row) as [RecordEntry,string];
      if(sha!==digest(JSON.stringify(value)))throw Error('Cache checksum mismatch');
      const {key,state,item}=value;
      if(!/^[a-f0-9]{64}$/.test(key)||done.has(key))throw Error('Bad or repeated cache key');
      if(state==='sent'){
        if(unknown.has(key))throw Error('Duplicate dispatch');
        unknown.add(key);
      }else if(!unknown.delete(key))throw Error('Unreserved dispatch');
      else if(state==='done'&&item&&validEmbedding(item)){
        done.set(key,item);tokens+=item.tokens;spent+=price(item.tokens);
      }else if(state!=='throttled')throw Error('Bad embedding result');
    }
  }
  return {done,unknown,tokens,spent};
}

export function estimate(jobs:Job[],cache?:Cache){
  const unique=new Map(jobs.map(job=>[job.input_hash,job.input]));
  const ready=[...unique.keys()].filter(k=>cache?.done.has(k)).length;
  const bytes=[...unique.values()].reduce((n,s)=>n+Buffer.byteLength(s),0);
  return {model:CARD.embeddingModel,dimension:256,unique:unique.size,ready,remaining:unique.size-ready,bytes,
    durationFloorSec:Math.ceil((unique.size-ready)*0.26),quotaPerMinute:240000,approxMicroAUDAtOneTokenPerUtf8Byte:
      [...unique.values()].reduce((n,s)=>n+price(Buffer.byteLength(s)),0),perCallReserveMicroAUD:HOLD,
    stopAtMicroAUD:MAX_BILL,cacheInputTokens:cache?.tokens??0,cacheMicroAUD:cache?.spent??0,
    unresolvedHolds:(cache?.unknown.size??0)*HOLD};
}

export async function fill(jobs:Job[],path:string,embed:Embed,clock=()=>new Date()){
  const lock=path+'.lock';
  const guard=openSync(lock,'wx',0o600);
  try{
    writeSync(guard,String(process.pid));
    const cache=readCache(path);
    const {done,unknown}=cache;
    for(const {input,input_hash} of jobs){
      if(inputDigest(input)!==input_hash||Buffer.byteLength(input)>6000)throw Error('Bad source input');
    }
    const missing=new Map(jobs.filter(j=>!done.has(j.input_hash)&&!unknown.has(j.input_hash))
      .map(j=>[j.input_hash,j.input]));
    const fd=openSync(path,'a',0o600);
    function record(data:RecordEntry){
      const line=JSON.stringify([data,digest(JSON.stringify(data))])+'\n';
      if(writeSync(fd,line)!==Buffer.byteLength(line))throw Error('Incomplete cache write');
      fsyncSync(fd);
    }
    const running=new Set<Promise<void>>();
    const dispatched:{at:number;tokens:number}[]=[];
    let next=0,throttled=0,failures=0;
    let stop=false;
    const begin=Date.now();
    async function dispatch(key:string,text:string){
      unknown.add(key);
      record({key,state:'sent'});
      const charge={at:Date.now(),tokens:MAX_EMBED};
      dispatched.push(charge);
      let item:Embedding;
      try{
        item=await embed(text,AbortSignal.timeout(15000));
        if(!validEmbedding(item))throw Error('Invalid result');
      }catch(e){
        if(e instanceof Error&&e.name==='ThrottlingException'){
          // A throttle rejects inference. No SDK auto-retry. Rerun with the
          // same cache to retry only unfinished work after investigating limits.
          record({key,state:'throttled'});unknown.delete(key);
          next=Date.now()+3000;
          if(++throttled>=3)stop=true;
        }else{
          // Unknown outcomes retain the full reservation. Never auto-replay
          // lost acknowledgements or disclose provider exceptions.
          failures++;
          console.warn('Unresolved embedding',key);
          if(failures>=3)stop=true;
        }
        return;
      }
      record({key,state:'done',item});
      cache.spent+=price(item.tokens);
      cache.tokens+=item.tokens;
      unknown.delete(key);done.set(key,item);charge.tokens=item.tokens;
      if(done.size%100===0)console.log('cached',done.size,'input',cache.tokens,'microAUD',cache.spent,'elapsed s',Math.round((Date.now()-begin)/1000));
    }
    try{
      for(const [key,input] of missing){
        for(;;){
          if(stop)break;
          if(running.size>=4){await Promise.race(running);continue}
          const now=Date.now();
          if(now<next){await delay(next-now);continue}
          while(dispatched.length&&dispatched[0].at<=now-61000)dispatched.shift();
          if(dispatched.reduce((n,v)=>n+v.tokens,MAX_EMBED)>240000){await delay(1000);continue}
          if(!current(clock())||cache.spent+(unknown.size+1)*HOLD>MAX_BILL){stop=true;break}
          break;
        }
        if(stop)break;
        const task=dispatch(key,input).catch(()=>{stop=true;failures++}).finally(()=>running.delete(task));
        running.add(task);
        next=Date.now()+260;
      }
    }finally{
      await Promise.all(running);closeSync(fd);
    }
    console.log(estimate(jobs,cache));
    if(stop||throttled||failures||jobs.some(j=>!done.has(j.input_hash)))throw Error('Incomplete cache');
    return cache;
  }finally{closeSync(guard);unlinkSync(lock)}
}
