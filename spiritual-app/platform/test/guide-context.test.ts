import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {catalogue} from '../guide-v2/catalogue';
import {personalReading} from '../guide-v2/observations';
import {focusFor} from '../guide-v2/notes';
import {modelPrompt,reviewPrompt} from '../provider';
import {LITE,QWEN} from '../pricing';
import type {Evidence} from '../retrieve';

type Supplied={
  label:string;focus:number;total:number;observations?:string[];
  lines:Array<{position:number;text:string;heading?:boolean;rahao?:boolean}>;
};

// Exercise the actual evidence builder without generating a single embedding
// or chat turn. A resolvable label is insufficient if it points into an
// excerpt that lost its opening, rahao, focus or surrounding lines.
test('all 60,555 potential Guide witnesses retain their original and context in bounded provider prompts',async()=>{
  const c=await catalogue();
  const notes=new Map(focusFor(c).map(f=>[f.first_seq,f.note]));
  const req={requestId:'synthetic',threadId:'context',locale:'en' as const,stage:'adult' as const,
    question:'Explain this idea.'};
  const largest:{bytes:number;source:Evidence}[]=[];
  let count=0,fullBytes=0,compactBytes=0;
  for(const [passage,rows] of c.groups){
    const context=rows.map(r=>({lineId:r.id,quote:r.original}));
    const heading=rows.filter(r=>r.heading).map(r=>r.id);
    const rahao=rows.filter(r=>r.rahao).map(r=>r.id);
    let peak=0;
    let chosen:Evidence|undefined;
    for(const [i,row] of rows.entries()){
      const source={citation:context[i],passage,author:row.author,context,heading,rahao,
        annotation:notes.get(row.seq)??'',fromIndex:true};
      const payload=modelPrompt(req,source,QWEN).messages![0].content![0].text!;
      const [given]=JSON.parse(payload).evidence as Supplied[];
      assert.equal(given.label,'A');
      assert.equal(given.total,rows.length);
      assert.equal(given.focus,i+1);
      const present=new Set<number>();
      for(const line of given.lines){
        const original=rows[line.position-1];
        assert.equal(line.text,original.original);
        assert.equal(!!line.heading,original.heading);
        assert.equal(!!line.rahao,original.rahao);
        present.add(line.position);
      }
      assert.equal(present.size,given.lines.length);
      for(const [j,line] of rows.entries()){
        const required=rows.length<=36||j===0||j===rows.length-1||line.heading||line.rahao||Math.abs(i-j)<=9;
        if(required)assert.ok(present.has(j+1));
      }
      const spoken=modelPrompt(req,{...source,routing:{task:'guidance',care:'ordinary',topic:'new'}},QWEN);
      const brief=spoken.messages![0].content![0].text!;
      const [short]=JSON.parse(brief).evidence as Supplied[];
      const required=given.lines.filter(row=>row.heading||row.rahao||Math.abs(row.position-given.focus)<=1);
      const idea=personalReading(source,req.locale,req.question);
      if(idea){
        assert.deepEqual(short.observations,[idea]);
        assert.ok(!('lines' in short));
      }else{
        assert.deepEqual(short.lines,required);
        assert.equal(short.focus,given.focus);assert.equal(short.total,given.total);
      }
      const bytes=Buffer.byteLength(payload);
      fullBytes+=bytes;compactBytes+=Buffer.byteLength(brief);
      if(bytes>peak){peak=bytes;chosen=source}
      count++;
    }
    assert.ok(chosen);
    largest.push({bytes:peak,source:chosen});
  }
  assert.equal(count,60555);
  assert.ok(compactBytes<fullBytes);
  console.info('Guide witness bytes, study and personal',fullBytes,compactBytes);
  const [first,...also]=largest.sort((a,b)=>b.bytes-a.bytes).slice(0,3).map(item=>item.source);
  // Study review gets exactly the study context of the selected witness,
  // including its neighbouring lines beyond the excerpt.
  for(const source of [first,...also]){
    const study=modelPrompt(req,{...source,routing:{task:'study',care:'ordinary',topic:'new'}},QWEN);
    const check=reviewPrompt(req,{...source,routing:{task:'study',care:'ordinary',topic:'new'}},
      {message:'A personal reflection.',status:'ok',citations:[source.citation]});
    const frame=JSON.parse(study.messages![0].content![0].text!).evidence[0];
    const reviewed=JSON.parse(check.messages![0].content![0].text!).evidence;
    assert.deepEqual(reviewed.lines,frame.lines);
    assert.equal(reviewed.focus,frame.focus);
    assert.equal(reviewed.total,frame.total);
  }
  const recent=Array.from({length:3},()=>({question:'ਡ'.repeat(750),message:'ਡ'.repeat(740)}));
  // All three distinct large groups fit even with three prior questions
  // and an explicit reference to a previous reply. The byte bound is
  // separate from the model context bound used for reservations.
  const follow={...req,locale:'pa' as const,question:'ਹੋਰ ਸਮਝਾਓ '.padEnd(750,'ਡ')};
  for(const model of [QWEN,LITE] as const){
    const pendingQuestion='ਚ'.repeat(750);
    const request=modelPrompt({...follow,pendingQuestion,remember:false},
      {...first,also,recent,routing:{topic:'same',task:'decision',care:'ordinary',live:'pending'}},model,
      {maxTokens:355,correction:'decision',draft:{support:'A',answer:'[A] '+'ਡ'.repeat(736)}});
    const payload=request.messages![0].content![0].text!;
    const {pending,openDecision,recent:questions}=JSON.parse(payload);
    assert.ok(Buffer.byteLength(payload)<56000);
    assert.equal(pending,pendingQuestion);
    assert.equal(openDecision,pendingQuestion);
    assert.deepEqual(questions,recent.map(({question})=>({question})));
  }
  for(const model of [QWEN,LITE] as const)for(const routed of [false,true]){
    const request=routed?modelPrompt(follow,{...first,also,recent,routing:{topic:'same',task:'guidance',care:'inference'}},
      model,{maxTokens:355,correction:'uncertainty',draft:{support:'A',answer:'[A] '+'ਡ'.repeat(736)}}):modelPrompt(follow,{...first,also,recent},model);
    const payload=request.messages![0].content![0].text!;
    const sent=JSON.parse(payload);
    assert.ok(Buffer.byteLength(payload)<56000);
    assert.equal(sent.question.length,750);
    assert.ok(!('assignment' in sent||'correction' in sent));
    if(routed)assert.match(request.system![0].text!,/Required revision/);
    assert.deepEqual(sent.evidence.map((e:Supplied)=>e.label),['A','B','C']);
    assert.equal(sent.recent.length,3);
    for(const prior of sent.recent){
      assert.equal(prior.question.length,750);
      assert.ok([140,740].includes(prior.earlierReply.length));
    }
  }
});
