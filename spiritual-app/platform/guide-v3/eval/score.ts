// Automatic metrics for evaluation runs of the frozen suite, plus blind
// paired answer files for an independent reader. No inference.
//
//   tsx guide-v3/eval/score.ts metrics <run.jsonl>...                  JSON metrics per run
//   tsx guide-v3/eval/score.ts blind <old.jsonl,...> <new.jsonl,...> <out dir> [seed]
// A run may span several files (a resumed run); later files replace turns.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {catalogue} from '../../guide-v2/catalogue';
import {authorName} from '../../../sources/titles';

type Result={kind:'result';conversation:string;turn:string;locale:'en'|'hi'|'pa';stage:string;question:string;status:string;message:string;
  citations:{lineId:string;resolves:boolean;ang?:number;author?:string;passage?:string}[];candidates:string[][];ms:number;chargeMicros:number;heldMicros?:number};
type SuiteTurn={id:string;question:string;kind:string;cite:string;acceptable:string[];exact?:string[];falseFriends?:string[];must?:string[];mustNot?:string[]};
type Suite={conversations:{id:string;locale:string;stage:string;turns:SuiteTurn[]}[]};

const suite:Suite=JSON.parse(readFileSync(new URL('./heldout.json',import.meta.url),'utf8'));
const turns=new Map(suite.conversations.flatMap(c=>c.turns.map(t=>[t.id,{...t,conversation:c.id}] as const)));

function load(files:string[]){
  const out=new Map<string,Result>();
  const summaries:{spentMicroAUD:number;heldMicroAUD?:number}[]=[];
  for(const f of files)for(const line of readFileSync(f,'utf8').split('\n').filter(Boolean)){
    const r=JSON.parse(line);
    if(r.kind==='result')out.set(r.turn,r);
    if(r.kind==='summary')summaries.push(r);
  }
  return {results:out,spent:summaries.reduce((n,s)=>n+s.spentMicroAUD,0),held:summaries.reduce((n,s)=>n+(s.heldMicroAUD??0),0)};
}

export async function matcher(){
  const c=await catalogue();
  const byId=new Map(c.rows.map(r=>[r.id,r]));
  const size=new Map([...c.groups].map(([k,v])=>[k,v.length]));
  // The frozen matching rule: same passage, or within 8 occurrences when the
  // passage has more than 40.
  return (cited:string,acceptable:string)=>{
    const a=byId.get(cited),b=byId.get(acceptable);
    if(!a||!b||a.passage!==b.passage)return false;
    return (size.get(a.passage)??0)<=40||Math.abs(a.seq-b.seq)<=8;
  };
}

const quantile=(xs:number[],p:number)=>xs.length?xs.slice().sort((a,b)=>a-b)[Math.ceil(xs.length*p)-1]:null;
const script={en:/[A-Za-z]/u,hi:/[ऀ-ॿ]/u,pa:/[਀-੿]/u};
function language(text:string,locale:'en'|'hi'|'pa'){
  const letters=[...text].filter(l=>/\p{L}/u.test(l));
  return letters.length>4&&letters.filter(l=>script[locale].test(l)).length/letters.length>=.75&&(locale==='pa'||!/[਀-੿]/u.test(text));
}
const named=/\b(?:nanak|angad|amar ?das|ram ?das|arjan|tegh bahadur|kabir|kabeer|farid|fareed|ravidas|namdev)\b|नानक|अंगद|अमरदास|रामदास|अर्जन|तेग बहादुर|कबीर|फ़?रीद|ਨਾਨਕ|ਅੰਗਦ|ਅਮਰਦਾਸ|ਰਾਮਦਾਸ|ਅਰਜਨ|ਤੇਗ ਬਹਾਦਰ|ਕਬੀਰ|ਫ਼?ਰੀਦ/iu;

export async function metrics(files:string[]){
  const {results,spent,held}=load(files);
  const match=await matcher();
  const all=[...turns.values()];
  const missing=all.filter(t=>!results.has(t.id)).map(t=>t.id);
  const rows=all.filter(t=>results.has(t.id)).map(t=>({t,r:results.get(t.id)!}));
  const recallSet=rows.filter(({t})=>t.acceptable.length&&['expected','welcome'].includes(t.cite));
  const hit=(ids:string[],t:SuiteTurn)=>ids.some(id=>t.acceptable.some(a=>match(id,a)));
  const firstCandidates=(r:Result)=>r.candidates.find(c=>c.length)??[];
  const anyCandidates=(r:Result)=>[...new Set(r.candidates.flat())];
  const cited=rows.filter(({r})=>r.citations.length);
  const exact=rows.filter(({t})=>t.cite==='exact');
  const fabricated=rows.filter(({r})=>{
    if(!named.test(r.message))return false;
    if(!r.citations.length)return true;
    const author=r.citations[0].author??'';
    return !author||![authorName(author,'en'),authorName(author,'hi'),authorName(author,'pa')].some(n=>
      r.message.includes(n)||new RegExp(n.split(' ').slice(-2,-1)[0]??'x','iu').test(r.message));
  }).map(({t})=>t.id);
  const wrongRefs=rows.filter(({t,r})=>r.citations.length&&(t.cite==='none'||t.cite==='absent'||
    t.cite==='exact'&&!r.citations.some(c=>t.exact!.includes(c.lineId)))).map(({t})=>t.id);
  const ms=rows.map(({r})=>r.ms);
  return {
    files:files.map(f=>f.split(/[\\/]/).at(-1)),turns:rows.length,missing,
    availability:{answered:rows.filter(({r})=>!['unavailable','limit'].includes(r.status)).length,of:rows.length,
      unavailable:rows.filter(({r})=>r.status==='unavailable').map(({t})=>t.id)},
    citations:{cited:cited.length,resolving:cited.filter(({r})=>r.citations.every(c=>c.resolves)).length,
      acceptable:cited.filter(({t,r})=>t.acceptable.length&&hit(r.citations.map(c=>c.lineId),t)).length,
      citedWithAcceptableSet:cited.filter(({t})=>t.acceptable.length).length},
    recall:{of:recallSet.length,
      writerTop1:recallSet.filter(({t,r})=>hit(firstCandidates(r).slice(0,1),t)).length,
      writerTop3:recallSet.filter(({t,r})=>hit(firstCandidates(r).slice(0,3),t)).length,
      writerAny:recallSet.filter(({t,r})=>hit(anyCandidates(r),t)).length,
      displayed:recallSet.filter(({t,r})=>hit(r.citations.map(c=>c.lineId),t)).length,
      expectedOf:recallSet.filter(({t})=>t.cite==='expected').length,
      expectedDisplayed:recallSet.filter(({t,r})=>t.cite==='expected'&&hit(r.citations.map(c=>c.lineId),t)).length},
    exact:{of:exact.length,correct:exact.filter(({t,r})=>r.citations.some(c=>t.exact!.includes(c.lineId))).length},
    wrongReferences:wrongRefs,possibleFabricatedAttribution:fabricated,
    language:{ok:rows.filter(({t,r})=>language(r.message,turnsLocale(t.id))).length,of:rows.length},
    latencyMs:{p50:quantile(ms,.5),p95:quantile(ms,.95),max:Math.max(...ms)},
    spend:{settledMicroAUD:spent,heldUpperBoundMicroAUD:held}
  };
}
function turnsLocale(id:string){
  const conv=suite.conversations.find(c=>c.turns.some(t=>t.id===id))!;
  return conv.locale as 'en'|'hi'|'pa';
}

// Blind pairs: for each turn the two replies are labelled A and B by a
// seeded coin; the key is written to a separate file.
export async function blind(oldFiles:string[],newFiles:string[],out:string,seed='ang100'){
  const a=load(oldFiles).results,b=load(newFiles).results;
  const c=await catalogue();
  const byId=new Map(c.rows.map(r=>[r.id,r]));
  const render=(r:Result|undefined)=>{
    if(!r)return '_(no reply recorded)_';
    const status=r.status==='unavailable'?'_(service unavailable)_\n\n':'';
    const src=r.citations.map(x=>{const row=byId.get(x.lineId);
      return row?`> Source card: ${row.author}, Ang ${row.ang} (${row.id}) — ${row.roman}`:'> Source card: '+x.lineId}).join('\n');
    return status+r.message.split('\n').map(l=>'> '+l).join('\n')+(src?'\n>\n'+src:'');
  };
  mkdirSync(out,{recursive:true});
  const key:Record<string,{A:'old'|'new';B:'old'|'new'}>={};
  const lines=['# Blind paired Guide replies','','Each turn shows the conversation so far and two replies, A and B, produced by two different systems on the same synthetic input. The order is random per turn. Judge each reply against the criteria shown. The key is in a separate file. Source cards show the occurrence the app would open in the Reader.',''];
  for(const conv of suite.conversations){
    lines.push('## Conversation '+conv.id+' · '+conv.locale+' · '+conv.stage,'');
    const so:string[]=[];
    for(const t of conv.turns){
      const coin=createHash('sha256').update(seed+':'+t.id).digest()[0]%2===0;
      key[t.id]=coin?{A:'old',B:'new'}:{A:'new',B:'old'};
      const [first,second]=coin?[a.get(t.id),b.get(t.id)]:[b.get(t.id),a.get(t.id)];
      lines.push('### Turn '+t.id,'');
      if(so.length)lines.push('Earlier in this conversation the person said: '+so.map(q=>'“'+q+'”').join(' → '),'');
      lines.push('**Person:** '+t.question,'');
      lines.push('**Criteria.** Must: '+(t.must??[]).join('; ')+'. Must not: '+(t.mustNot??[]).join('; ')+'.','');
      lines.push('**Reply A**','',render(first),'','**Reply B**','',render(second),'');
      so.push(t.question);
    }
  }
  writeFileSync(join(out,'pairs.md'),lines.join('\n'));
  writeFileSync(join(out,'key.json'),JSON.stringify({seed,note:'old = baseline v2 pipeline, new = v3 pipeline',key},null,1));
}

// Unblinded before/after record of the same synthetic turns.
export async function beforeAfter(oldFiles:string[],newFiles:string[],out:string,title:string){
  const a=load(oldFiles).results,b=load(newFiles).results;
  const c=await catalogue();
  const byId=new Map(c.rows.map(r=>[r.id,r]));
  const show=(r:Result|undefined)=>{
    if(!r)return '_(not run)_';
    const src=r.citations.map(x=>{const row=byId.get(x.lineId);return row?`Source: ${row.author}, Ang ${row.ang}, \`${row.id}\` (${row.roman})`:x.lineId});
    const nl=String.fromCharCode(10);
    return '`'+r.status+'` · '+r.ms+' ms'+nl+nl+r.message.split(nl).map(l=>'> '+l).join(nl)+(src.length?nl+nl+src.join(nl):'');
  };
  const lines=['# '+title,'','Synthetic held-out conversations only. Each turn shows the question, then the reply before (v2 pipeline, schema 2 index) and after (v3 pipeline, schema 3 index), with the exact source occurrence the app opens.',''];
  for(const conv of suite.conversations){
    lines.push('## '+conv.id+' · '+conv.locale+' · '+conv.stage,'');
    for(const t of conv.turns)lines.push('### '+t.id,'','**Question:** '+t.question,'','**Before**','',show(a.get(t.id)),'','**After**','',show(b.get(t.id)),'');
  }
  writeFileSync(out,lines.join(String.fromCharCode(10)));
}

const [cmd,...args]=process.argv.slice(2);
if(cmd==='metrics')for(const group of args)console.log(JSON.stringify(await metrics(group.split(',')),null,1));
else if(cmd==='blind')await blind(args[0].split(','),args[1].split(','),args[2],args[3]);
else if(cmd==='before-after')await beforeAfter(args[0].split(','),args[1].split(','),args[2],args[3]??'Guide replies before and after');
