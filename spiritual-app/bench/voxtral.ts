// Server-recogniser measurement on the hash-pinned public sample only.
// Hari Singh, JapjiSahib.ogg (2006), CC BY-SA 3.0, from an operator folder.
// Each window is sent exactly as the Live route would send it. Results are
// reduced to matching skeletons in memory; skeletons, token counts and timings
// go to a private folder outside Git. No words reach stdout or disk.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {voxtral} from '../platform/recognise';
import {queryKey} from '../shared/live/phonetic';

const AUDIO_SHA='0a471a0ef98d6c3e2bbea5368ebca2cb3665eb83727a34a985defd829a0ce1bb';
// Sydney standard on-demand, catalog checked 24 December 2026 (USD per 1K tokens).
const PRICE:Record<string,[number,number]>={
  'mistral.voxtral-mini-3b-2507':[0.0000412,0.0000412],
  'mistral.voxtral-small-24b-2507':[0.000103,0.000309]
};
const CAP_USD=0.05;

function arg(k:string,d?:string){const i=process.argv.indexOf('--'+k);return i>=0?process.argv[i+1]:d}
async function main(){
  const out=resolve(arg('out')!),folder=resolve(arg('audio')!),model=arg('model','mistral.voxtral-mini-3b-2507')!;
  const from=Number(arg('from','0')),to=Number(arg('to','180')),size=Number(arg('window','5')),hop=Number(arg('hop',arg('window','5')));
  if(!arg('out')||!arg('audio')||!PRICE[model])throw Error('usage: voxtral.ts --audio <folder> --out <private dir> [--model id --from --to --window --hop]');
  if(out.toLowerCase().startsWith(resolve('..').toLowerCase()))throw Error('Private results must stay outside Git');
  if(existsSync(out))throw Error('Choose a fresh private output folder');
  const ogg=readFileSync(join(folder,'jp.ogg'));
  if(createHash('sha256').update(ogg).digest('hex')!==AUDIO_SHA)throw Error('Unrecognised licensed input');
  const pcm=execFileSync('ffmpeg',['-nostdin','-v','error','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],
    {input:ogg,maxBuffer:64*1024*1024});
  const end=Math.min(to,pcm.length/32000);
  const recogniser=voxtral(model);
  mkdirSync(out,{recursive:true});
  const windows:Record<string,unknown>[]=[];
  let usd=0;
  for(let t=from;t+size<=end+1e-9;t+=hop){
    if(usd>CAP_USD)throw Error('Spend cap reached');
    const began=performance.now();
    try{
      const r=await recogniser.recognise(pcm.subarray(Math.round(t*16000)*2,Math.round((t+size)*16000)*2),AbortSignal.timeout(20000));
      const ms=Math.round(performance.now()-began);
      const b=r.billed as {inputTokens:number;outputTokens:number};
      usd+=(b.inputTokens*PRICE[model][0]+b.outputTokens*PRICE[model][1])/1000;
      windows.push({start:Math.round(t*1000),end:Math.round((t+size)*1000),key:queryKey(r.text),ms,in:b.inputTokens,out:b.outputTokens});
    }catch(error){
      windows.push({start:Math.round(t*1000),end:Math.round((t+size)*1000),error:String((error as Error).name).slice(0,40),
        ms:Math.round(performance.now()-began)});
    }
  }
  const ms=windows.filter(w=>!w.error).map(w=>w.ms as number).sort((a,b)=>a-b);
  const summary={model,from,to:end,window:size,hop,requests:windows.length,errors:windows.filter(w=>w.error).length,
    medianMs:ms[Math.floor(ms.length/2)],p95Ms:ms[Math.ceil(ms.length*0.95)-1],
    inputTokens:windows.reduce((n,w)=>n+((w.in as number)||0),0),outputTokens:windows.reduce((n,w)=>n+((w.out as number)||0),0),
    usd:Math.round(usd*1e6)/1e6,audioSha256:AUDIO_SHA};
  writeFileSync(join(out,'windows.json'),JSON.stringify({summary,windows}));
  console.log(JSON.stringify(summary,null,1));
}
main().catch(error=>{console.error('voxtral bench failed:',(error as Error).message.slice(0,160));process.exitCode=1});
