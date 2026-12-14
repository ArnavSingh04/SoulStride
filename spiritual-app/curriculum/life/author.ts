import {locales,stages,type Exercise,type Stage,type Variant} from '../../shared/v1';
import type {Topic} from '../../shared/v2';

// Read one language at a time. Nothing here generates dialogue or feedback.
// See README for the small, line-based manuscript format.
export type Text=[en:string,hi:string,pa:string];
export type Unit={
  id:string;
  origins:string[];
  focus:string[][]; // each array is one complete excerpt in reading order
  topic?:Topic;
  movement:string;
  insight:string;
  tension:string;
  mistake:Text;
  change:string;
  later:string;
  caution:string;
  stories:Record<Stage,Text>;
};
export function story(en:string,hi:string,pa:string):Text{return [en,hi,pa]}
const clean=(s:string)=>s.trim().normalize('NFC');
function parse(id:string,stage:Stage,n:number,copy:string,misconception:string):Variant{
  const locale=locales[n];
  const rows=copy.split(/\r?\n/).map(clean).filter(Boolean);
  const where=id+'/'+locale+'/'+stage;
  function requireRow(b:boolean,why:string):asserts b{
    if(!b)throw Error(where+' '+why+' near '+(rows[0]??'(end)'));
  }
  function get(prefix:string){
    const row=rows[0];
    requireRow(!!row?.startsWith(prefix+' ')&&row.length>prefix.length+1,'expected '+prefix);
    return rows.shift()!.slice(prefix.length+1).trim();
  }
  function cells(prefix:string,count:number,allowExtra=false){
    const parts=get(prefix).split('|').map(clean);
    requireRow(parts.every(Boolean)&&(parts.length===count||allowExtra&&parts.length===count+1),'wrong fields');
    return parts;
  }
  const title=get('#'),scene=get('scene');
  let pause:Variant['pause'];
  const exercises:Exercise[]=[];
  const question=(prefix:string):Exercise=>{
    const [key,one,two]=cells(prefix,2,true);
    const q:Exercise={id:stage+'.'+key,kind:prefix==='@'?'recall':'application',
      prompt:two??one,...(two?{situation:one}:{}),options:[],correctId:''};
    while(/^[+-] /.test(rows[0])){
      const sign=rows[0][0];
      const [choice,text,feedback]=cells(sign,3);
      if(sign==='+'){
        requireRow(!q.correctId,'multiple keys');
        q.correctId=choice;
      }
      q.options.push({id:choice,text,feedback,conceptId:id+'.'+q.id+'.'+choice});
    }
    requireRow(!!q.correctId&&q.options.length>=2,'missing answer or alternatives');
    return q;
  };
  if(rows[0]?.startsWith('~ ')){
    pause={prompt:get('~'),choices:[]};
    while(rows[0]?.startsWith('= ')){
      const [text,response]=cells('=',2);
      pause.choices.push({text,response});
    }
    requireRow(pause.choices.length>=2&&pause.choices.length<=4,'reflection choices');
  }else if(rows[0]?.startsWith('? '))exercises.push(question('?'));
  const beforeReading=!!exercises.length;
  const explanation=get('read');
  requireRow(rows[0]?.startsWith('? '),'need a decision on returning to the story');
  while(rows[0]?.startsWith('? '))exercises.push(question('?'));
  const goal=get('take'),reflection=get('today');
  const recall=question('@');
  requireRow(!rows.length,'trailing content');
  const v:Variant={locale,stage,title,scene,explanation,goal,misconception,reflection,exercises,recall,
    ...(pause?{pause}:{}),...(beforeReading?{beforeReading:true}:{})};
  const script={en:/[a-z]/i,hi:/[\u0904-\u0939]/,pa:/[\u0a05-\u0a39]/};
  const extra=[...exercises,recall].flatMap(q=>[...q.options.map(o=>o.text),...(q.situation?[q.situation]:[])]);
  if(pause)extra.push(pause.prompt,...pause.choices.flatMap(o=>[o.text,o.response]));
  for(const text of extra)requireRow(script[locale].test(text),'wrong script '+text.slice(0,30));
  return v;
}

export function variants(unit:Unit,prior:Variant[]){
  return stages.flatMap(stage=>{
    const views=locales.map((locale,n)=>{
      // Every contributing passage can bring terms to the optional sheet.
      // Never inherit practice prompts from the previous edition.
      const glossary=prior.filter(v=>v.locale===locale&&v.stage===stage).flatMap(v=>v.glossary??[]);
      if(new Set(glossary.map(g=>g.conceptId)).size!==glossary.length)throw Error('Repeated term ID '+unit.id);
      const v=parse(unit.id,stage,n,unit.stories[stage][n],unit.mistake[n]);
      if(glossary.length)v.glossary=glossary;
      return v;
    });
    const structure=views.map(v=>JSON.stringify([v.pause?.choices.length,v.beforeReading,
      ...[...v.exercises,v.recall].map(q=>[q.id,q.correctId,!!q.situation,q.options.map(o=>o.id)])]));
    if(new Set(structure).size!==1)throw Error(unit.id+' '+stage+' translation changed answer identities');
    return views;
  });
}
