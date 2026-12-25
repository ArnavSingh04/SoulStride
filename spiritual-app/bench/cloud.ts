// Amazon Transcribe measurements on the hash-pinned public sample only.
// Hari Singh, JapjiSahib.ogg (2006), CC BY-SA 3.0, from an operator folder.
// Words never reach stdout or disk: each result is reduced to a matching
// skeleton in memory and written with timings to a private folder outside Git.
// A numeric ledger outside Git refuses any call past the authorised budget.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {transcribe,type Credentials,type Partial} from '../platform/transcribe';
import {queryKey} from '../shared/live/phonetic';

const AUDIO_SHA='0a471a0ef98d6c3e2bbea5368ebca2cb3665eb83727a34a985defd829a0ce1bb';
const PRICE_USD_PER_SECOND=0.0001667; // Sydney APS2-StreamingAudio, SKU TXHED8CSGRVXEVMY
const BUDGET_SECONDS=2900;            // US$0.48 of the US$0.50 allowance
const MIN_BILLED=15;                  // conservative: assume a 15 s minimum per request
const root=resolve(dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1')),'..','..');

function args(){
  const [mode,...rest]=process.argv.slice(2);
  const get=(k:string,d?:string)=>{const i=rest.indexOf('--'+k);return i>=0?rest[i+1]:d};
  const out=resolve(get('out')??'');
  const folder=resolve(get('audio')??'');
  if(!mode||!get('out')||!get('audio'))throw Error('usage: cloud.ts probe|stream|windows --audio <folder> --out <private dir> [--from s --to s --window s --pace n]');
  if(out.toLowerCase().startsWith(root.toLowerCase()))throw Error('Private results must stay outside Git');
  return {mode,out,folder,from:Number(get('from','0')),to:Number(get('to','0')),window:Number(get('window','5')),
    pace:Number(get('pace','1'))};
}
function credentials():Credentials{
  const raw=execFileSync('aws',['configure','export-credentials','--profile','soulstride','--format','process'],{encoding:'utf8'});
  const c=JSON.parse(raw);
  return {accessKeyId:c.AccessKeyId,secretAccessKey:c.SecretAccessKey,sessionToken:c.SessionToken};
}
function pcm(folder:string){
  const data=readFileSync(join(folder,'jp.ogg'));
  if(createHash('sha256').update(data).digest('hex')!==AUDIO_SHA)throw Error('Unrecognised licensed input');
  return execFileSync('ffmpeg',['-nostdin','-v','error','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],
    {input:data,maxBuffer:64*1024*1024});
}
type Ledger={requests:number;audioSeconds:number;conservativeBilledSeconds:number;calls:{at:string;mode:string;seconds:number}[]};
function ledger(out:string):Ledger{
  const file=join(out,'..','transcribe-ledger.json');
  return existsSync(file)?JSON.parse(readFileSync(file,'utf8')):{requests:0,audioSeconds:0,conservativeBilledSeconds:0,calls:[]};
}
function spend(out:string,mode:string,seconds:number[]){
  const book=ledger(out);
  const billed=seconds.reduce((n,s)=>n+Math.max(MIN_BILLED,Math.ceil(s)),0);
  if(book.conservativeBilledSeconds+billed>BUDGET_SECONDS)
    throw Error(`Refused: ${book.conservativeBilledSeconds}+${billed} s exceeds ${BUDGET_SECONDS} s budget`);
  book.requests+=seconds.length;
  book.audioSeconds+=seconds.reduce((a,b)=>a+b,0);
  book.conservativeBilledSeconds+=billed;
  book.calls.push({at:new Date().toISOString(),mode,seconds:seconds.reduce((a,b)=>a+b,0)});
  writeFileSync(join(out,'..','transcribe-ledger.json'),JSON.stringify(book,null,1));
  return book;
}
const usd=(s:number)=>Math.round(s*PRICE_USD_PER_SECOND*10000)/10000;

async function main(){
  const a=args();
  if(existsSync(a.out))throw Error('Choose a fresh private output folder');
  const audio=pcm(a.folder);
  const creds=credentials();
  const slice=(from:number,to:number)=>audio.subarray(Math.round(from*16000)*2,Math.round(to*16000)*2);
  mkdirSync(a.out,{recursive:true});
  const records:unknown[]=[];
  const keep=(r:Partial,offset:number)=>records.push({key:queryKey(r.text),partial:r.partial,
    start:Math.round((r.start+offset)*1000),end:Math.round((r.end+offset)*1000),atMs:Math.round(r.atMs)});
  if(a.mode==='probe'){
    // Minimal real call: five seconds of the opening, then one paced comparison.
    const book=spend(a.out,'probe',[5]);
    const heard=await transcribe(slice(2,7),creds,{region:'ap-southeast-2',pace:Infinity},r=>keep(r,2));
    const summary={language:'pa-IN',region:'ap-southeast-2',connected:heard.connected,audioSeconds:heard.audioSeconds,
      gurmukhi:/[਀-੿]/.test(heard.text),keyLength:queryKey(heard.text).length,
      firstResultMs:heard.firstResultMs&&Math.round(heard.firstResultMs),finalMs:Math.round(heard.finalMs),ledger:book};
    writeFileSync(join(a.out,'probe.json'),JSON.stringify({summary,records}));
    console.log(JSON.stringify(summary,null,1));
    return;
  }
  if(a.mode==='stream'){
    // One continuous stream: the presigned-direct design, measured from here.
    const from=a.from,to=a.to||audio.length/32000;
    const book=spend(a.out,'stream',[to-from]);
    const heard=await transcribe(slice(from,to),creds,{region:'ap-southeast-2',pace:a.pace,timeoutMs:(to-from)*1000/a.pace+30000},
      r=>keep(r,from));
    const summary={mode:'stream',from,to,pace:a.pace,results:records.length,finals:records.filter((r:any)=>!r.partial).length,
      firstResultMs:heard.firstResultMs&&Math.round(heard.firstResultMs),wallMs:Math.round(heard.finalMs),
      usdAtCatalogPrice:usd(to-from),ledger:book};
    writeFileSync(join(a.out,'stream.json'),JSON.stringify({summary,records}));
    console.log(JSON.stringify(summary,null,1));
    return;
  }
  if(a.mode==='windows'){
    // Contiguous windows, one request each: the metered-window design.
    const starts:number[]=[];
    for(let t=a.from;t+a.window<=a.to+1e-9;t+=a.window)starts.push(t);
    const book=spend(a.out,'windows',starts.map(()=>a.window));
    const windows:unknown[]=[];
    for(const t of starts){
      const began=performance.now();
      try{
        const heard=await transcribe(slice(t,t+a.window),creds,{region:'ap-southeast-2',pace:Infinity,timeoutMs:15000});
        windows.push({start:Math.round(t*1000),end:Math.round((t+a.window)*1000),key:queryKey(heard.text),
          firstResultMs:heard.firstResultMs&&Math.round(heard.firstResultMs),finalMs:Math.round(heard.finalMs),
          roundTripMs:Math.round(performance.now()-began)});
      }catch(error){
        windows.push({start:Math.round(t*1000),error:String((error as Error).message).slice(0,60)});
      }
    }
    const ms=(windows as any[]).filter(w=>w.finalMs).map(w=>w.finalMs).sort((x,y)=>x-y);
    const summary={mode:'windows',window:a.window,requests:starts.length,errors:(windows as any[]).filter(w=>w.error).length,
      finalMsMedian:ms[Math.floor(ms.length/2)],finalMsP95:ms[Math.ceil(ms.length*0.95)-1],
      usdNoMinimum:usd(starts.length*a.window),usdIf15sMinimum:usd(starts.length*Math.max(15,a.window)),ledger:book};
    writeFileSync(join(a.out,'windows.json'),JSON.stringify({summary,windows}));
    console.log(JSON.stringify(summary,null,1));
    return;
  }
  throw Error('Unknown mode');
}
main().catch(error=>{console.error('cloud bench failed:',(error as Error).message.slice(0,200));process.exitCode=1});
