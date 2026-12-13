// Operator tooling. Only synthetic query vectors from the local cache. Never
// opens an inference client or reads an actual member's Guide history.
import {randomUUID} from 'node:crypto';
import type {GuideRequest,Locale} from '../../shared/v1';
import type {Query} from '../db';
import {retrieve,supports} from '../retrieve';
import {type Catalogue} from './catalogue';
import {holdout} from './holdout';
import {development} from './development';
import {unannotated} from './unannotated';
import {focusFor} from './notes';
import {cost} from '../pricing';
import {planTurn,type Index,type Thread} from './intent';
import {pilot} from './legacy';
import {referenceIds} from './rubric';
import {inputDigest,type Embedding} from './titan';

type Row={trial:number;lang:Locale;ids:string[];ms:number};
const quantile=(values:number[],p:number)=>values.slice().sort((a,b)=>a-b)[Math.ceil(values.length*p)-1];
function metrics(rows:Row[]){
  const scored=rows.filter(r=>referenceIds(r.trial-1).length);
  const abstain=rows.filter(r=>!referenceIds(r.trial-1).length);
  const correct=(r:Row,k:number)=>r.ids.slice(0,k).some(id=>referenceIds(r.trial-1).includes(id));
  return {
    questions:scored.length,top1:scored.filter(r=>correct(r,1)).length,top3:scored.filter(r=>correct(r,3)).length,
    empty:scored.filter(r=>!r.ids.length).length,negativeControls:abstain.length,
    controlsClear:abstain.filter(r=>!r.ids.length).length,p50ms:quantile(rows.map(r=>r.ms),.5),
    p95ms:quantile(rows.map(r=>r.ms),.95)
  };
}
const elapsed=(start:number)=>Math.round(performance.now()-start);
const request=(locale:Locale,question:string):GuideRequest=>({
  stage:'adult',locale,question,scope:'sggs',threadId:randomUUID(),requestId:randomUUID()
});

export async function evaluate(db:Query,index:Index,c:Catalogue,vectors:Map<string,Embedding>){
  const corpus=new Map(c.rows.map(r=>[r.id,r]));
  const subject=randomUUID();
  if(holdout.length!==38||holdout.some((_,i)=>referenceIds(i).some(id=>!corpus.has(id))))throw Error('Invalid evaluation');
  const methods=index.semantic?['pilot','lexical','semantic','hybrid']:['pilot','lexical'];
  const results:Record<string,Row[]>={};
  for(const method of methods){
    const rows:Row[]=[],threads=new Map<string,Thread>();
    for(const [i,t] of holdout.entries()){
      const req=request(t.locale,t.question);
      const prior=(t.thread&&threads.get(t.thread))||{anchor:'',history:null};
      const start=performance.now();
      let ids:string[]=[];
      if(method==='pilot'){
        // A random unused subject keeps the 001 query isolated. The only
        // linked thread begins with a topic outside the 001 corpus.
        const old=await pilot(db,subject,req,new Date());
        if(old)ids=[old.citation.lineId];
      }else{
        const turn=await planTurn(db,index,req,prior);
        if('direct' in turn){
          ids=turn.direct.citations.map(c=>c.lineId);
        }else{
          const plan=turn.plan;
          const sample=vectors.get(inputDigest(plan.embeddingText));
          if(method!=='lexical'&&!sample&&!plan.exact)throw Error('Missing synthetic vector for trial '+(i+1));
          // Semantic-only masks lexical terms while preserving routing,
          // scope and any prior context. A strict ablation of that signal.
          const answer=await retrieve(db,method==='semantic'?{...plan,keys:[]}:plan,
            method==='lexical'||plan.exact?undefined:sample?.vector);
          for(const hit of answer?supports(answer):[]){
            const witness=corpus.get(hit.citation.lineId);
            if(!witness||witness.original!==hit.citation.quote||witness.passage!==hit.passage||
              c.groups.get(hit.passage)?.length!==hit.context.length)throw Error('Unresolvable support');
            ids.push(witness.id);
          }
        }
        if(t.thread&&ids.length)threads.set(t.thread,{anchor:ids[0],history:[{question:t.question,message:''}]});
      }
      rows.push({trial:i+1,lang:t.locale,ids,ms:elapsed(start)});
    }
    results[method]=rows;
    console.log(JSON.stringify({method,...metrics(rows),languages:Object.fromEntries(
      (['en','hi','pa'] as const).map(lang=>[lang,metrics(rows.filter(r=>r.lang===lang))]))}));
  }
  for(const [i,t] of holdout.entries()){
    const row=Object.fromEntries(methods.map(m=>[m,results[m][i].ids]));
    console.log(JSON.stringify({trial:i+1,lang:t.locale,...row}));
  }
  const exact=[];
  for(const number of [56,30001,60112,60555]){
    const witness=c.rows[number-1];
    for(const [lang,quote] of [['pa',witness.original],['hi',witness.deva],['en',witness.roman]] as const){
      if(!quote)throw Error('Missing script');
      const req=request(lang,'“'+quote+'”');
      const old=await pilot(db,subject,req,new Date());
      const start=performance.now();
      const turn=await planTurn(db,index,req,{anchor:'',history:null});
      const support='direct' in turn&&turn.direct.citations[0];
      const verified=!!support&&support.lineId===witness.id&&support.quote===witness.original;
      exact.push({lang,ang:witness.ang,id:witness.id,pilot:old?.citation.lineId===witness.id,verified,ms:elapsed(start)});
    }
  }
  console.log(JSON.stringify({exact,verified:exact.filter(x=>x.verified).length,pilot:exact.filter(x=>x.pilot).length}));
  if(exact.some(x=>!x.verified))throw Error('Check exact retrieval');
}

export async function evaluateDevelopment(db:Query,index:Index,c:Catalogue,vectors:Map<string,Embedding>){
  const corpus=new Map(c.rows.map(r=>[r.id,r]));
  let questions=0,top1=0,top3=0,empty=0,negativeControls=0,controlsClear=0;
  for(const [i,t] of development.entries()){
    const turn=await planTurn(db,index,request(t.locale,t.question),{anchor:'',history:null});
    const sample=vectors.get(inputDigest(t.question));
    if(index.semantic&&!sample)throw Error('Missing synthetic vector for trial '+(i+1));
    const answer='direct' in turn?undefined:await retrieve(db,turn.plan,sample?.vector);
    const citations='direct' in turn?turn.direct.citations:answer?supports(answer).map(h=>h.citation):[];
    if(citations.some(c=>corpus.get(c.lineId)?.original!==c.quote))throw Error('Unresolvable support');
    const ids=citations.map(r=>r.lineId);
    console.log(JSON.stringify({development:i+1,lang:t.locale,ids}));
    if(t.refs.length){
      questions++;
      if(t.refs.includes(ids[0]))top1++;
      if(ids.some(id=>t.refs.includes(id)))top3++;
      if(!ids.length)empty++;
    }else{
      negativeControls++;
      if(!ids.length)controlsClear++;
    }
  }
  console.log(JSON.stringify({suite:'development',questions,top1,top3,empty,negativeControls,controlsClear}));
}

export async function evaluateUnannotated(db:Query,index:Index,c:Catalogue,vectors:Map<string,Embedding>){
  if(!index.semantic)throw Error('Semantic index required');
  const corpus=new Map(c.rows.map(r=>[r.id,r]));
  const annotated=new Set(focusFor(c).map(f=>f.passage));
  const methods=['pilot','lexical','rawCosine','hybrid'] as const;
  const counts=Object.fromEntries(methods.map(k=>[k,{top1:0,top3:0,empty:0}]));
  let tokens=0,spentMicroAUD=0;
  const subject=randomUUID();
  for(const [i,t] of unannotated.entries()){
    const witness=corpus.get(t.lineId);
    if(!witness||witness.ang<=100||annotated.has(witness.passage))throw Error('Contaminated sample');
    const req=request(t.locale,t.question);
    const old=await pilot(db,subject,req,new Date());
    const turn=await planTurn(db,index,req,{anchor:'',history:null});
    const sample=vectors.get(inputDigest(t.question));
    if(!sample)throw Error('Missing synthetic vector for trial '+(i+1));
    tokens+=sample.tokens;spentMicroAUD+=cost({input:0,output:0,embedding:sample.tokens});
    const raw=await db.query("SELECT passage FROM soul.guide_spans WHERE build=$1 AND kind='text' "+
      'ORDER BY embedding <=> $2::vector,first_seq LIMIT 3',[index.build,JSON.stringify(sample.vector)]);
    async function hits(input?:number[]){
      if('direct' in turn)return turn.direct.citations.map(x=>x.lineId);
      const answer=await retrieve(db,turn.plan,input);
      if(!answer)return [];
      return supports(answer).map(h=>{
        const row=corpus.get(h.citation.lineId);
        if(!row||row.original!==h.citation.quote||row.passage!==h.passage)throw Error('Unresolvable support');
        return row.id;
      });
    }
    const probes={pilot:old?[old.citation.lineId]:[],lexical:await hits(),
      rawCosine:raw.rows.map(r=>String(r.passage)),hybrid:await hits(sample.vector)};
    for(const method of methods){
      const list=method==='rawCosine'?probes.rawCosine:probes[method].map(id=>corpus.get(id)?.passage);
      if(list[0]===witness.passage)counts[method].top1++;
      if(list.includes(witness.passage))counts[method].top3++;
      if(!list.length)counts[method].empty++;
    }
    console.log(JSON.stringify({unannotated:i+1,lang:t.locale,expected:witness.passage,...probes}));
  }
  console.log(JSON.stringify({suite:'unannotated',questions:unannotated.length,tokens,spentMicroAUD,passage:counts}));
}
