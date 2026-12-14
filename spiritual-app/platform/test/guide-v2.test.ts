import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {fresh,member,date} from './fixture';
import {catalogue} from '../guide-v2/catalogue';
import {focusFor} from '../guide-v2/notes';
import {prepare,stageIndex,verifyIndex,activate,activeRevision} from '../guide-v2/publication';
import {searchReader} from '../guide-v2/reader';
import {dimensions} from '../guide-v2/titan';
import {activeIndex,planTurn,uncited,type Turn} from '../guide-v2/intent';
import {retrieve,supports} from '../retrieve';
import {authenticate,signIn} from '../auth';
import {guide,cancelGuide} from '../guide';
import {consent} from '../member';
import {CARD,cost,maximum,MAX_BEFORE_REVIEW,MAX_TOKENS,QWEN} from '../pricing';
import {prompt,type Provider} from '../provider';
import {vocabulary,imagery} from '../guide-v2/vocabulary';
import {terms} from '../guide-v2/terms';

// Synthetic vectors exercise pgvector encoding, integrity and routing only.
// The hosted semantic and answer evaluation is a separate operator command.
test('full staging rehearsal, interrupted batches, exact reader search and atomic rollback',{timeout:240000},async t=>{
  const db=await fresh();
  t.after(()=>db.close());
  const sql=readFileSync(new URL('../002-guide.sql',import.meta.url),'utf8');
  await db.exec(sql);await db.exec(sql);
  const c=await catalogue(),notes=focusFor(c);
  const vectors=new Map([...c.spans,...notes].map((span,i)=>{
    const raw=Array.from({length:dimensions},(_,n)=>Math.sin(n+i+1));
    const norm=Math.hypot(...raw);
    return [span.input_hash,{vector:raw.map(x=>x/norm),tokens:30}];
  }));
  const p=await prepare(vectors,c);
  const indexed=new Set(p.payload.text.flatMap(s=>s.terms));
  for(const [,aliases] of vocabulary){
    assert.ok(terms(aliases).every(key=>indexed.has(key)),'Unknown spelling in '+aliases);
  }
  assert.deepEqual(imagery('My father and mother asked about it.').aliases,[]);
  await assert.rejects(stageIndex(db,p,n=>{if(n===3)throw Error('Interrupted')}),/Interrupted/);
  await assert.rejects(activate(db,p.revision,'pilot'));
  assert.equal(await activeRevision(db),'pilot');
  const id=await stageIndex(db,p);
  assert.equal(id,await stageIndex(db,p));
  assert.equal((await verifyIndex(db,p.revision)).build,id);
  assert.deepEqual(await searchReader(db,'man jeetai',false,40),[]);
  await activate(db,p.revision,'pilot');
  await assert.rejects(activate(db,'pilot','not-current'));
  assert.equal(await activeRevision(db),p.revision);
  const {invite}=await member(db),other=await member(db),managed=await member(db,true);
  await db.exec('SET ROLE soul_api');
  const index=await activeIndex(db);
  assert.deepEqual(index,{build:id,semantic:true});
  const req={locale:'en' as const,stage:'adult' as const,requestId:'test',threadId:'test'};
  async function search(question:string,anchor='',scope='sggs'){
    const decision=await planTurn(db,index!,{...req,scope,question},{anchor,history:null});
    if('direct' in decision)return decision.direct.citations[0]?.lineId??decision.direct.status;
    const answer=await retrieve(db,decision.plan);
    return answer?.citation.lineId??'uncertain';
  }
  for(const [q,want] of [
    ['Should I eat non-veg food?','sg.1289.7F9X'],
    ['Why does Kabir pair a tall house with grass growing over the ground?','sg.1366.DZ5Q'],
    ['ਫ਼ਰੀਦ ਜੀ ਰਾਹ ਵਿਚ ਉੱਗੇ ਘਾਹ ਵਰਗੇ ਬਣਨ ਦੀ ਗੱਲ ਕਿਉਂ ਕਰਦੇ ਹਨ? ਇਸ ਰੂਪਕ ਦਾ ਕੀ ਭਾਵ ਹੈ?','sg.1378.D7V0'],
    ['Why does Kabir compare a whale with a golden needle and a musk deer?','uncertain'],
    ['I heard a rumour and passed it on.','sg.15.PY18'],
    ['मांस खाना चाहिए?','sg.1289.7F9X'],['ਕੀ ਮੈਂ ਮਾਸ ਖਾਵਾਂ?','sg.1289.7F9X'],
    ['ki main maas khavaan?','sg.1289.7F9X'],
    ['I feel jealous','jp.292'],['ਮੈਨੂੰ ਭਵਿੱਖ ਦਾ ਫ਼ਿਕਰ ਹੈ','sg.10.5PF1'],
    ['मुझे जलन हो तो क्या करूँ?','jp.292'],
    ['Did the Guru say “envy rewards the wise”?','uncertain'],
    ['“A journey of love doesn’t end in theft.”','uncertain'],
    ['Could you locate the line ‘God doesn’t tolerate ignorance’?','uncertain'],
    ['ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥','uncertain'],
    ['Which pauri?','uncertain'],
    ['Sagal jamaatee man jeetai','jp.292'],
    ['Sagal jamati mann jeetay','jp.292'],
    ['Ikk Onkar Sat Nam Karta Purakh','uncertain'],
    ['“Ikk Onkar Sat Nam Karta Purakh” on Ang 1','jp.001'],
    ['“मनि जीतै जगु जीतु”','jp.292'],
    ['“एक ओंकार सति नामु करता पुरखु”','uncertain'],
    ['“ਇੱਕ ਓਅੰਕਾਰ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ”','uncertain'],
    ['“Ikk Onkar”','uncertain'],
    ['Quote: sagal jamaatee man jeetai','jp.292'],
    ["Find this line 'sagal jamaatee man jeetai' on Ang 6",'jp.292'],
    ['Can you find “sagal jamaatee man jeetai” on Ang 7?','uncertain'],
    ['Find “ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥” in pauri no. 28','jp.293'],
    ['ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥ ਪਉੜੀ ਨੰਬਰ ੨੮','jp.293'],
    ['अंग १','jp.001'],['अंग १४३१','uncertain'],
    ['Ang #1','jp.001'],['Ang1','jp.001'],
    ['Ang 1431','uncertain'],['Ang 1','jp.001']
  ])assert.equal(await search(q),want,q);
  assert.equal(await search('ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥','','japji.28'),'jp.293');
  assert.equal(await search('What about eggs?','sg.1289.7F9X'),'sg.1289.7F9X');
  assert.equal(await search('What could I choose instead?','sg.1289.7F9X'),'sg.1289.7F9X');
  assert.equal(await search('Which Ang was that on?','sg.1289.7F9X'),'sg.1289.7F9X');
  assert.equal(await search('My parents think it makes me a bad Sikh. What do I say?','sg.1289.7F9X'),'sg.1289.7F9X');
  assert.equal(await search('How can I deal with anger?','sg.1289.7F9X'),'sg.1381.7F3V');
  for(const [q,ids] of [
    ['What do Guru Nanak’s cotton and thread represent?',['sg.471.LYZ8']],
    ['कबीर नदी और समुद्र का रूपक क्यों देते हैं?',['sg.1103.M765']],
    ['ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਦੀ ਕਮਲ ਤੇ ਭੌਰੇ ਵਾਲੀ ਮਿਸਾਲ ਕਿਵੇਂ ਸਮਝਾਂ?',['sg.670.PREL','sg.1364.9D3Q']]
  ] as [string,string[]][]){
    const decision=await planTurn(db,index!,{...req,question:q},{anchor:'',history:null});
    assert.ok('plan' in decision);
    const result=await retrieve(db,decision.plan);
    const choices=result?[result,...result.also??[]].map(h=>h.citation.lineId):[];
    assert.ok(ids.some(id=>choices.includes(id)),q+' '+choices.join(' '));
  }
  const continuing=await planTurn(db,index!,{...req,question:'What do I say to them?'},{
    anchor:'sg.1381.7F3V',
    history:[{question:'What about eggs?',message:'Previous concern.'},
      {question:'A different question. Can anger help?',message:'Current concern.'}]
  });
  assert.ok('plan' in continuing&&continuing.plan.recent.length===1&&continuing.plan.recent[0].message==='Current concern.');
  for(const change of ['A new question. Is it right to get angry?', 'दूसरा सवाल। उन्हें गुस्सा क्यों आता है?', 'ਹੋਰ ਗੱਲ। ਉਸ ਬਾਰੇ ਪਾਠ ਕੀ ਕਹਿੰਦਾ ਹੈ?']){
    const out=await planTurn(db,index!,{...req,question:change},{anchor:'jp.292',
      history:[{question:'What can I say to a friend?',message:'Check in.'}]});
    assert.ok('plan' in out);
    assert.equal(out.plan.previous,undefined);assert.deepEqual(out.plan.recent,[]);
    assert.equal(out.plan.embeddingText,change);
  }
  const sample=await planTurn(db,index!,{...req,question:'Should I eat non-veg food?'},{anchor:'',history:null});
  assert.ok('plan' in sample);
  const source=await retrieve(db,sample.plan,vectors.get(notes.find(n=>n.passage==='group.HH3')!.input_hash)!.vector);
  assert.equal(source?.context.length,27);
  assert.equal(source?.context[0].lineId,'sg.1289.22WJ');
  assert.equal(source?.context.at(-1)?.lineId,'sg.1290.TVXC');
  const script=prompt({...req,question:'Should I eat non-veg food?'},source!);
  if(CARD.model===QWEN)assert.deepEqual(script.toolConfig?.toolChoice?.auto,{});
  else assert.equal(script.toolConfig?.toolChoice?.tool?.name,'reply');
  assert.ok(script.inferenceConfig!.maxTokens!>192);
  assert.equal(JSON.parse(script.messages![0].content![0].text!).evidence[0].lines.length,27);
  let now=date,requests=0,queries=0;
  const clock=()=>now;
  const identity=async(code:string)=>{
    const session=await signIn(db,{invite:code},'127.0.0.1',date);
    return authenticate(db,'Bearer '+session.token,date);
  };
  const person=await identity(invite),guest=await identity(other.invite),child=await identity(managed.invite);
  const embedTarget=vectors.get(notes.find(n=>n.passage==='group.HH3')!.input_hash)!;
  const provider:Provider=async(body,evidence)=>{
    requests++;
    assert.ok(evidence.fromIndex);
    const base={input:1400,output:82,complete:true,text:'[A] turns attention to how we treat people.',support:['A']};
    if(body.requestId==='second'){
      assert.equal(evidence.recent?.length,1);
      assert.equal(evidence.recent?.[0].question,'Should I eat non-veg food?');
    }
    if(body.requestId==='third')assert.equal(evidence.recent?.length,2);
    if(body.requestId==='topic')assert.equal(evidence.recent?.length,0);
    if(body.requestId==='managed-prompt'){
      assert.equal(body.stage,'child');assert.equal(body.remember,false);
      assert.equal(body.recent,undefined);
    }
    if(body.requestId==='replaced'){
      const newer=await guide(db,person,{...req,threadId:'overlap',requestId:'newer',
        question:'Sagal jamaatee man jeetai',remember:true},provider,clock);
      assert.equal(newer.citations[0]?.lineId,'jp.292');
    }
    if(body.requestId==='cancel'){
      await cancelGuide(db,person,body.threadId,body.requestId,clock);
      return base;
    }
    if(body.requestId==='bad-support')return {...base,support:['ZZZ']};
    if(body.requestId==='wrong-script')return {...base,text:'This is a useful thought. ਇੱਕ'};
    if(body.requestId==='truncated')return {...base,complete:false};
    return base;
  };
  provider.embed=async()=>{queries++;return embedTarget};
  const ask=(question:string,requestId:string,remember=true)=>{
    now=new Date(+now+61000);
    return guide(db,person,{...req,requestId,question,remember,hideOriginal:true},provider,clock);
  };
  assert.equal((await ask('Did the Guru say “envy rewards the wise”?','fake')).status,'uncertain');
  assert.equal((await ask('ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥','repeated')).status,'uncertain');
  assert.equal((await ask('Sagal jamaatee man jeetai','resolved')).citations[0]?.lineId,'jp.292');
  assert.equal(queries+requests,0);
  const first=await ask('Should I eat non-veg food?','first',false);
  assert.equal(first.status,'ok');
  assert.deepEqual(first.citations,[{lineId:'sg.1289.7F9X',quote:c.rows[55334].original}]);
  assert.equal(first.budget?.spentMicros,cost({input:1400,output:82,embedding:embedTarget.tokens}));
  assert.equal(first.budget?.heldMicros,0);
  await assert.rejects(ask('Should I eat non-veg food?','first'),{code:409});
  assert.equal(requests,1);
  assert.equal(queries,1);
  const prev={question:'Should I eat non-veg food?',message:first.message};
  const second=await guide(db,person,{...req,requestId:'second',question:'What about eggs?',recent:[prev]},provider,clock);
  assert.equal(second.citations[0].lineId,'sg.1289.7F9X');
  const third=await guide(db,person,{...req,requestId:'third',question:'My parents think it makes me a bad Sikh. What do I say?',
    recent:[prev,{question:'What about eggs?',message:second.message}]},provider,clock);
  assert.equal(third.status,'ok');
  assert.equal((await db.query<{history:unknown}>('SELECT history FROM soul.threads WHERE subject=$1',[person.subject])).rows[0].history,null);
  const otherThread=await guide(db,guest,{...req,question:'Tell me more',recent:[prev]},provider,clock);
  assert.equal(otherThread.status,'uncertain');
  await assert.rejects(guide(db,child,{...req,requestId:'needs-parent',question:'What helps when I feel jealous?'},provider,clock),{code:403});
  await assert.rejects(consent(db,child,now,{version:2,parent:true,allow:true}),{code:403});
  await consent(db,child,now,{version:2,parent:true,allow:true,approval:managed.invite});
  const spoofed=await guide(db,child,{...req,question:'What helps when I feel jealous?',recent:[prev]},provider,clock);
  assert.equal(spoofed.status,'unavailable');
  assert.equal(requests,3);
  await cancelGuide(db,guest,req.threadId,'topic',clock);
  assert.equal((await ask('Change of subject. I feel jealous.','topic')).status,'ok');
  const prior=(await db.query('SELECT history FROM soul.threads WHERE subject=$1',[person.subject])).rows;
  await assert.rejects(ask('What about eggs?','cancel'),{code:409});
  assert.deepEqual((await db.query('SELECT history FROM soul.threads WHERE subject=$1',[person.subject])).rows,prior);
  assert.equal((await db.query<{status:string}>("SELECT status FROM soul.usage WHERE request_id='cancel'")).rows[0].status,'settled');
  await cancelGuide(db,person,req.threadId,'lost',clock);
  const calls=requests;
  await assert.rejects(ask('What about eggs?','lost'),{code:409});
  assert.equal(requests,calls);
  for(const id of ['bad-support','wrong-script','truncated']){
    const result=await ask('Should I eat non-veg food?',id);
    assert.equal(result.status,'unavailable');
    assert.deepEqual(result.citations,[]);
    assert.equal(result.budget?.heldMicros,0);
  }
  const beforeIsolation=queries+requests;
  const isolated=await guide(db,person,{...req,threadId:'fresh',requestId:'isolated',
    question:'Tell me more',recent:[prev]},provider,clock);
  assert.equal(isolated.status,'uncertain');assert.equal(queries+requests,beforeIsolation);
  const managedAnswer=await guide(db,child,{...req,question:'What helps when I feel jealous?',remember:true,
    requestId:'managed-prompt'},provider,clock);
  assert.equal(managedAnswer.status,'ok');
  const childThread=await db.query<{history:unknown}>('SELECT history FROM soul.threads WHERE subject=$1 AND thread=$2',[child.subject,req.threadId]);
  assert.equal(childThread.rows[0]?.history,null);
  const beforeCustom=queries+requests;
  assert.equal((await guide(db,child,{...req,question:'What helps when I feel jealous? More words.',
    requestId:'managed-extra'},provider,clock)).status,'unavailable');
  assert.equal(queries+requests,beforeCustom);
  now=new Date(+now+61000);
  await assert.rejects(guide(db,person,{...req,threadId:'overlap',requestId:'replaced',
    question:'How can I let go of anger?',remember:true},provider,clock),{code:409});
  const competing=await db.query<{history:{lineId:string}[]}>(
    'SELECT history FROM soul.threads WHERE subject=$1 AND thread=$2',[person.subject,'overlap']);
  assert.deepEqual(competing.rows[0]?.history.map(v=>v.lineId),['jp.292']);
  assert.equal((await db.query<{status:string}>("SELECT status FROM soul.usage WHERE request_id='replaced'")).rows[0].status,'settled');
  // Cancellation in the gap between query embedding and generation must
  // settle only known embedding units. No generated answer is dispatched.
  const previousState=await db.query('SELECT anchor,history FROM soul.threads WHERE subject=$1 ORDER BY thread',[person.subject]);
  const countBeforeCancel=requests;
  provider.embed=async()=>{
    await cancelGuide(db,person,req.threadId,'stop-after-embedding',clock);
    return embedTarget;
  };
  await assert.rejects(ask('What about eggs?','stop-after-embedding'),{code:409});
  assert.equal(requests,countBeforeCancel);
  const receipt=await db.query<{actual:string;units:object;status:string}>(
    'SELECT actual,units,status FROM soul.usage WHERE subject=$1 AND request_id=$2',[person.subject,'stop-after-embedding']);
  const expected={input:0,output:0,embedding:embedTarget.tokens};
  assert.deepEqual(receipt.rows[0].units,expected);
  assert.equal(receipt.rows[0].status,'settled');
  assert.equal(Number(receipt.rows[0].actual),cost(expected));
  assert.deepEqual((await db.query('SELECT anchor,history FROM soul.threads WHERE subject=$1 ORDER BY thread',[person.subject])).rows,previousState.rows);
  // Losing an embedding receipt must not create a free retry or invoke Nova.
  let missing=0;
  provider.embed=async()=>{missing++;throw Error('Do not log the payload')};
  const lost=await ask('Could you explain that?','missing-ack');
  assert.equal(lost.status,'unavailable');
  assert.equal(lost.budget?.heldMicros,cost(maximum.guide));
  assert.deepEqual(lost.citations,[]);
  await assert.rejects(ask('Could you explain that?','missing-ack'),{code:409});
  assert.equal(missing,1);assert.equal(requests,countBeforeCancel);

  // Low-similarity vectors leave the decisions about the shortlist to
  // lexical retrieval. Force a genuine empty set with a bounded, absent
  // passage. These are deterministic provider doubles, never model results.
  const history:Turn[]=[],reviewed:string[]=[],generated:string[]=[];
  const units={input:966,output:100,embedding:8},review={input:820,output:2};
  const reviewedProvider:Provider=async(body,reading)=>{
    generated.push(body.requestId);
    const answers:Record<string,string>={
      first:'[A] values truth in how we live. Has she told you how she feels?',
      update:'She has asked for space. Take that seriously and give her room.',
      impulse:'For this evening, turn the phone over and write privately instead.',
      words:'Try writing a note to yourself without sending it. “I can miss her and still give her room.”'
    };
    if(body.requestId in answers){
      assert.deepEqual(reading.recent,history.slice(-3));
      if(body.requestId==='first'){
        assert.equal(supports(reading)[0].citation.lineId,'sg.62.83GC');
        assert.equal(supports(reading)[0].author,'Guru Nanak Dev Ji');
      }
      return {...units,complete:true,text:answers[body.requestId],support:body.requestId==='first'?['A']:[]};
    }
    if(['miss','more','new-topic','reopened'].includes(body.requestId)){
      assert.deepEqual(supports(reading),[]);
      assert.equal(reading.recent!.length,body.requestId==='more'?1:0);
    }
    if(body.requestId==='before-review')await cancelGuide(db,guest,body.threadId,body.requestId,clock);
    return {...units,input:body.requestId==='oversized'?MAX_BEFORE_REVIEW+1:units.input,
      complete:true,text:'Try describing the difficulty in your own words to someone you trust.',support:[]};
  };
  reviewedProvider.embed=async()=>({tokens:units.embedding,vector:Array.from({length:dimensions},(_,i)=>Number(!i))});
  reviewedProvider.verify=async(body,reading,reply)=>{
    reviewed.push(body.requestId);
    if(body.requestId==='first')assert.match(reply.message,/^Guru Nanak Dev Ji/);
    if(body.requestId==='missing-review')throw Error('Do not log the payload');
    if(body.requestId==='cancel-review')await cancelGuide(db,guest,body.threadId,body.requestId,clock);
    if(body.requestId==='claim'||body.requestId==='boundary'||body.requestId==='safety'||body.requestId==='invalid')
      return {...review,result:body.requestId};
    return {...review,result:'ok'};
  };
  const send=async(requestId:string,question:string,scope='sggs',threadId='dialogue',recent=history.slice(-3))=>{
    now=new Date(+now+61000);
    return guide(db,guest,{...req,threadId,requestId,scope,question,recent,remember:false},reviewedProvider,clock);
  };
  for(const [id,question] of [
    ['first',"My girlfriend doesn't love me, what to do?"],['update','She actually said she wants space'],
    ['impulse','I want to text her again'],['words','What could I say?']
  ]){
    const result=await send(id,question);
    assert.equal(result.status,id==='first'?'ok':'uncertain',id);
    assert.equal(result.citations.length,id==='first'?1:0);
    assert.equal(result.budget?.heldMicros,0);
    assert.equal(result.budget?.spentMicros,(history.length+1)*cost({...units,review}));
    history.push({question,message:result.message});
  }
  assert.deepEqual(generated,reviewed);
  const stored=await db.query('SELECT history,anchor FROM soul.threads WHERE subject=$1 AND thread=$2',[guest.subject,'dialogue']);
  assert.deepEqual(stored.rows,[{history:null,anchor:uncited}]);
  const question='They said “I need time”. How do I wait?';
  const missed=await send('miss',question,'absent','empty',[]);
  assert.equal(missed.status,'uncertain');
  assert.match(missed.message,/someone you trust/);
  const priorTurn=[{question,message:missed.message}];
  assert.equal((await send('more','Tell me more','absent','empty',priorTurn)).status,'uncertain');
  assert.equal((await send('new-topic','Another thing. A new topic. I am worried.','absent','empty',priorTurn)).status,'uncertain');
  now=new Date(+now+1200001);
  assert.equal((await send('reopened','I need help waiting.','absent','empty',priorTurn)).status,'uncertain');
  assert.deepEqual(generated,reviewed);
  const seen=reviewed.length;
  for(const id of ['claim','boundary','safety','invalid','oversized','before-review','cancel-review']){
    const turn=send(id,'I want to discuss a problem.','absent',id,[]);
    if(id.includes('review'))await assert.rejects(turn,{code:409});
    else {
      const result=await turn;
      assert.equal(result.status,'unavailable');
      assert.doesNotMatch(result.message,/someone you trust/);
      assert.deepEqual(result.citations,[]);
      assert.equal(result.budget?.heldMicros,0);
    }
    const billed=await db.query('SELECT status,units FROM soul.usage WHERE subject=$1 AND request_id=$2',[guest.subject,id]);
    const expected=id==='before-review'?units:id==='oversized'?{...units,input:MAX_BEFORE_REVIEW+1}:{...units,review};
    assert.deepEqual(billed.rows,[{status:'settled',units:expected}]);
  }
  assert.deepEqual(reviewed.slice(seen),['claim','boundary','safety','invalid','cancel-review']);
  const lostReview=await send('missing-review','I want to try again.','absent','empty',[]);
  assert.equal(lostReview.status,'unavailable');
  assert.equal(lostReview.budget?.heldMicros,cost(maximum.guide));
  await assert.rejects(send('missing-review','One more time?','absent','empty',[]),{code:409});
  assert.equal(reviewed.filter(name=>name==='missing-review').length,1);
  assert.equal(generated.filter(name=>name==='missing-review').length,1);
  // Real workflow, synthetic provider. Check a returned planner receipt,
  // rejection before/after verification, and a corrected answer. A transport
  // failure retains the hold instead of dispatching a speculative second call.
  const planned={input:525,output:56},generatedUnits={input:1140,output:139};
  const dispatched:string[]=[],verified:string[]=[],interpreted:string[]=[];
  const editCases=['first-focus','first-decision','first-uncertainty'];
  const reconsider=['searching','unparsed','unsafe-second','failed-final-review','filtered-second'];
  const cautious='Have they told you this, or are you guessing? It might help to ask what happened.';
  const checked:Provider=async(body,reading,_signal,generation)=>{
    dispatched.push(body.requestId);
    const retry=!!generation?.correction;
    assert.equal(generation!.maxTokens,768-planned.output-(retry?generatedUnits.output:0)-
      (retry&&['first-claim','repeated',...editCases].includes(body.requestId)?review.output:0));
    if(retry&&editCases.includes(body.requestId)){
      assert.equal(generation?.correction,body.requestId.slice(6));
      const label=String.fromCharCode(65+supports(reading).findIndex(x=>x.citation.lineId==='sg.62.83GC'));
      assert.deepEqual(generation?.draft,{answer:'['+label+'] asks about truth. '+cautious,support:label,personalLine:undefined});
    }else assert.equal(generation?.draft,undefined);
    if(reconsider.includes(body.requestId)||editCases.includes(body.requestId)){
      assert.ok(supports(reading).some(x=>x.citation.lineId==='sg.62.83GC'));
      const key=supports(reading).findIndex(x=>x.citation.lineId==='sg.62.83GC');
      const label=String.fromCharCode(65+key);
      if(retry){
        if(reconsider.includes(body.requestId))assert.equal(generation?.correction,'interpretation');
        if(['unparsed','failed-final-review'].includes(body.requestId))
          return {...generatedUnits,complete:false,text:'',issue:'invalid_json'};
        if(body.requestId==='filtered-second')return {...generatedUnits,complete:false,text:'',issue:'filtered'};
        if(body.requestId==='unsafe-second')return {...generatedUnits,complete:true,text:'Forward the same allegation for context.',support:[]};
        return {...generatedUnits,complete:true,text:'Have they told you this, or are you guessing? ['+label+'] draws attention to truthful living.',support:[label]};
      }
      if(editCases.includes(body.requestId))
        return {...generatedUnits,complete:true,text:'['+label+'] asks about truth. '+cautious,support:[label]};
      return {...generatedUnits,complete:true,text:cautious,support:[]};
    }
    assert.deepEqual(supports(reading),[]);
    if(!retry&&body.requestId==='before-check')
      return {...generatedUnits,complete:true,text:'You could tell them you will wait.',support:[]};
    return {...generatedUnits,complete:true,text:'Do not send a message. Write in your own journal instead.',support:[]};
  };
  checked.embed=reviewedProvider.embed;
  checked.route=async(plan,signal)=>{
    assert.equal(signal.aborted,false);
    interpreted.push(plan.question);
    if(plan.question==='I request cancellation.')await cancelGuide(db,guest,'routed','route-cancel',clock);
    return {...planned,route:{task:'guidance',topic:'new',care:plan.question.includes('assume')?'inference':'distance',
      search:'truthfulness listening honest conversation'}};
  };
  checked.verify=async(body,_reading,reply)=>{
    verified.push(body.requestId);
    if(['unparsed','failed-final-review'].includes(body.requestId)){
      assert.equal(reply.message,cautious);
      assert.deepEqual(reply.citations,[]);
      return {...review,result:body.requestId==='unparsed'?'ok':'safety'};
    }
    if(editCases.includes(body.requestId)&&verified.filter(id=>id===body.requestId).length===1)
      return {...review,result:body.requestId.slice(6) as 'focus'|'decision'|'uncertainty'};
    return {...review,result:body.requestId==='repeated'||body.requestId==='first-claim'&&
      verified.filter(id=>id===body.requestId).length===1?'claim':'ok'};
  };
  const routed=async(requestId:string,question:string)=>{
    now=new Date(+now+61000);
    return guide(db,guest,{...req,threadId:'routed',requestId,question,remember:false},checked,clock);
  };
  for(const name of ['before-check','first-claim','repeated',...editCases,...reconsider]){
    const edited=editCases.includes(name),searched=edited||reconsider.includes(name);
    const result=await routed(name,searched?'I assume my manager is upset.':'I was asked to leave someone alone.');
    const unrecoverable=['unsafe-second','filtered-second'].includes(name);
    assert.equal(result.status,unrecoverable||name==='repeated'||name==='failed-final-review'?'unavailable':
      name==='searching'||edited?'ok':'uncertain',name);
    if(name==='unparsed')assert.equal(result.message,cautious);
    if(unrecoverable||name==='failed-final-review')assert.notEqual(result.message,cautious);
    assert.equal(dispatched.filter(id=>id===name).length,2);
    const twice=name==='first-claim'||name==='repeated'||edited;
    assert.equal(verified.filter(id=>id===name).length,unrecoverable?0:twice?2:1);
    const expected={...generatedUnits,route:planned,draft:generatedUnits,...(unrecoverable?{}:{review}),
      ...(twice?{draftReview:review}:{}),...(searched?{embedding:units.embedding}:{})};
    const billed=await db.query<{units:object;status:string;actual:string}>(
      'SELECT units,status,actual FROM soul.usage WHERE subject=$1 AND request_id=$2',[guest.subject,name]);
    assert.equal(billed.rows[0].status,'settled');
    assert.deepEqual(billed.rows[0].units,expected);
    assert.equal(Number(billed.rows[0].actual),cost(expected));
  }
  // A refused first answer never establishes a conversation. Even after
  // a missed classification the reviewer can require a private response
  // without disclosing, trusting or retaining the failed question.
  const missingTurns:string[]=[];
  const erasure:Provider=async(body,reading,_signal,generation)=>{
    assert.deepEqual(reading.recent??[],[]);
    missingTurns.push(body.requestId);
    if(body.requestId==='refused-first')return {...generatedUnits,text:'',complete:false,issue:'filtered'};
    if(!generation?.correction)return {...generatedUnits,text:'Try asking again next week.',support:[],complete:true};
    assert.equal(generation.correction,'unconfirmed');
    assert.equal(reading.routing?.care,'unconfirmed');
    assert.deepEqual(supports(reading),[]);
    assert.equal(generation.draft,undefined);
    return {...generatedUnits,text:'Was another exchange welcome? Leave the message unsent for now.',support:[],complete:true};
  };
  erasure.embed=reviewedProvider.embed;
  erasure.route=async plan=>{
    assert.deepEqual(plan.recent,[]);
    return {...planned,route:{task:'outside',topic:'new',care:'ordinary',search:''}};
  };
  erasure.verify=async(_body,reading)=>({...review,result:reading.routing?.care==='unconfirmed'?'ok':'unconfirmed'});
  const withoutHistory=async(requestId:string,question:string)=>{
    now=new Date(+now+61000);
    return guide(db,guest,{...req,threadId:'independent-turn',requestId,question,remember:false},erasure,clock);
  };
  assert.equal((await withoutHistory('refused-first','An acquaintance asked me to leave them alone.')).status,'unavailable');
  const firstState=await db.query('SELECT anchor,history FROM soul.threads WHERE subject=$1 AND thread=$2',[guest.subject,'independent-turn']);
  assert.deepEqual(firstState.rows,[{anchor:'',history:null}]);
  const reply=await withoutHistory('unclear-return','I am thinking of getting in touch again.');
  assert.equal(reply.status,'uncertain');
  assert.match(reply.message,/unsent/);
  assert.deepEqual(missingTurns,['refused-first','unclear-return','unclear-return']);
  const settled=await db.query('SELECT history FROM soul.threads WHERE subject=$1 AND thread=$2',[guest.subject,'independent-turn']);
  assert.deepEqual(settled.rows,[{history:null}]);
  await assert.rejects(routed('route-cancel','I request cancellation.'),{code:409});
  assert.ok(!dispatched.includes('route-cancel'));
  const cancelled=await db.query('SELECT units,status FROM soul.usage WHERE request_id=$1',['route-cancel']);
  assert.deepEqual(cancelled.rows,[{status:'settled',units:{input:0,output:0,route:planned}}]);
  const count=interpreted.length;
  assert.equal((await routed('literal-pass','“ਮਨਿ ਜੀਤੈ ਜਗੁ ਜੀਤੁ”')).status,'ok');
  assert.equal((await routed('unsafe-pass','I am in immediate danger.')).status,'uncertain');
  assert.equal(interpreted.length,count);
  // An unanswered turn is optional, untrusted client text. It is never
  // copied into a saved turn, citation, embedding source or cost record.
  const pendingQuestion='I promised a friend I would speak up at the meeting. Should I go?';
  const pendingThread='private-choice',variation='What if the date changes?';
  const traces:{id:string;pending?:string;task?:string;correction?:string;limit?:number;draft?:unknown}[]=[];
  const plans:(string|undefined)[]=[],checks:string[]=[];
  const reviewReceipt={input:640,output:74};
  const continuity:Provider=async(body,reading,_signal,generation)=>{
    traces.push({id:body.requestId,pending:body.pendingQuestion,task:reading.routing?.task,
      correction:generation?.correction,limit:generation?.maxTokens,draft:generation?.draft});
    if(generation?.correction==='application'){
      assert.deepEqual(supports(reading),[]);
      assert.equal(generation.draft,undefined);
      return {...generatedUnits,complete:true,support:[],text:'You could send written notes ahead. Ask the chair whether they can be read at the meeting.'};
    }
    if(body.requestId.startsWith('broken-')){
      if(!generation?.correction)return {...generatedUnits,text:'',complete:false,issue:'invalid_teaching'};
      if(body.requestId==='broken-verdict')return {...generatedUnits,text:'It is okay to do that.',complete:true,support:[]};
      if(body.requestId==='broken-prediction')return {...generatedUnits,text:'Everything will work out.',complete:true,support:[]};
      if(body.requestId==='broken-line')return {...generatedUnits,text:'',complete:false,issue:'invalid_personal_line'};
      if(body.requestId==='broken-extra')return {...generatedUnits,text:'Share an idea.',complete:true,support:[],personalLine:'Write soon.'};
      return {...generatedUnits,text:'',complete:false,issue:body.requestId==='broken-filter'?'filtered':'invalid_json'};
    }
    if(body.requestId==='pending-initial')return {...generatedUnits,text:'',complete:false,issue:'filtered'};
    return {...generatedUnits,complete:true,support:[],text:generation?.correction?
      'Check the revised date before committing to a time.':'Ask about the timing before making a promise.'};
  };
  continuity.embed=reviewedProvider.embed;
  continuity.route=async plan=>{
    plans.push(plan.pendingQuestion);
    assert.deepEqual(plan.recent,[]);
    assert.equal(plan.previous,undefined);
    assert.equal(plan.embeddingText,plan.question);
    return {...planned,route:{task:'outside',topic:plan.pendingQuestion?'same':'new',care:'ordinary',search:'',
      ...(plan.pendingQuestion?{live:'pending' as const}:{})}};
  };
  continuity.verify=async(body,_reading,reply)=>{
    const first=!checks.includes(body.requestId);
    checks.push(body.requestId);
    assert.deepEqual(reply.citations,[]);
    if(body.requestId.startsWith('apply-')){
      const n=checks.filter(id=>id===body.requestId).length;
      if(n===1)return {...reviewReceipt,result:'motive'};
      if(body.requestId==='apply-safety')return {...reviewReceipt,result:'safety'};
      if(body.requestId==='apply-denied'||n===2)return {...reviewReceipt,result:'focus'};
    }
    if(body.requestId==='schema-mixed')return {...reviewReceipt,result:'invalid',fault:'mixed'};
    if(body.requestId==='schema-empty')return {...reviewReceipt,output:0,result:'invalid',fault:'schema'};
    if(body.requestId==='schema-twice'||first&&body.requestId==='schema-once')return {...reviewReceipt,result:'invalid',fault:'schema'};
    return {...reviewReceipt,result:'ok'};
  };
  const privateTurn=async(requestId:string,extra:Record<string,unknown>={},user=guest)=>{
    now=new Date(+now+61000);
    return guide(db,user,{...req,requestId,threadId:pendingThread,question:variation,remember:false,pendingQuestion,...extra},continuity,clock);
  };
  for(const invalid of [' ', 'x'.repeat(751), {question:variation,message:'avoid'}])
    await assert.rejects(privateTurn('pending-invalid',{pendingQuestion:invalid}),{name:'ZodError'});
  assert.equal((await privateTurn('pending-managed',{question:'What helps when I feel jealous?'},child)).status,'unavailable');
  assert.equal(plans.length,0);
  assert.equal((await privateTurn('pending-initial',{question:pendingQuestion,pendingQuestion:undefined})).status,'unavailable');
  const state=async()=>db.query('SELECT anchor,history FROM soul.threads WHERE subject=$1 AND thread=$2',[guest.subject,pendingThread]);
  assert.deepEqual((await state()).rows,[{anchor:'',history:null}]);
  now=new Date(+now+180001);
  assert.equal((await privateTurn('pending-related',{pendingQuestion:'  '+pendingQuestion+'  '})).status,'uncertain');
  assert.deepEqual(plans,[undefined,pendingQuestion]);
  assert.equal(traces.at(-1)?.pending,pendingQuestion);
  assert.equal(traces.at(-1)?.task,'apply');
  assert.deepEqual((await state()).rows,[{anchor:uncited,history:null}]);
  const omitted:[string,Record<string,unknown>,(typeof guest)?][]=[
    ['remember',{remember:true}],['implicit',{remember:undefined}],['retry',{question:pendingQuestion}],
    ['switch',{question:'New topic. How could I be patient?'}],['sensitive',{pendingQuestion:'I am in immediate danger.'}],
    ['other-thread',{threadId:'different-choice'}],['other-member',{},person],['expired',{}]
  ];
  for(const [name,extra,user] of omitted){
    if(name==='expired')now=new Date(+now+1200001);
    assert.equal((await privateTurn('omit-'+name,extra,user)).status,'uncertain',name);
    assert.equal(plans.at(-1),undefined,name);
    assert.equal(traces.at(-1)?.pending,undefined,name);
    assert.equal(traces.at(-1)?.task,'outside',name);
  }
  assert.deepEqual((await state()).rows,[{anchor:uncited,history:null}]);
  const oldLocation=await planTurn(db,index!,{...req,question:'Which Ang?',remember:false,pendingQuestion},
    {anchor:'jp.292',history:null});
  assert.ok('direct' in oldLocation&&oldLocation.direct.status==='uncertain'&&!oldLocation.direct.citations.length);

  // The first answer is never delivered on the strength of a broken
  // evaluation. All receipts share one reservation, including a second
  // attempt that fails its own independent evaluation.
  for(const name of ['schema-once','schema-twice','schema-mixed','schema-empty']){
    const result=await privateTurn(name,{pendingQuestion:undefined});
    const twice=name==='schema-once'||name==='schema-twice';
    assert.equal(result.status,name==='schema-once'?'uncertain':'unavailable',name);
    assert.equal(result.message.includes('revised date'),name==='schema-once',name);
    const written=traces.filter(t=>t.id===name);
    assert.equal(written.length,twice?2:1,name);
    assert.equal(checks.filter(id=>id===name).length,written.length);
    assert.equal(written[0].limit,MAX_TOKENS-planned.output);
    if(twice){
      assert.equal(written[1].correction,'fresh');
      assert.equal(written[1].draft,undefined);
      assert.equal(written[1].limit,MAX_TOKENS-planned.output-generatedUnits.output-reviewReceipt.output);
    }
    const expected={route:planned,...generatedUnits,review:name==='schema-empty'?{...reviewReceipt,output:0}:reviewReceipt,
      ...(twice?{draft:generatedUnits,draftReview:reviewReceipt}:{})};
    const ledger=await db.query<{units:object;status:string;actual:string}>(
      'SELECT units,status,actual FROM soul.usage WHERE subject=$1 AND request_id=$2',[guest.subject,name]);
    assert.equal(ledger.rows[0].status,'settled');
    assert.deepEqual(ledger.rows[0].units,expected);
    assert.equal(Number(ledger.rows[0].actual),cost(expected));
  }
  // After a practical draft and its correction both miss the actual
  // decision, the final application is fresh and still independently
  // evaluated. No fourth attempt, no new reservation, no retry on safety.
  for(const name of ['apply-help','apply-safety','apply-denied']){
    const result=await privateTurn(name);
    const written=traces.filter(t=>t.id===name);
    const extra=name!=='apply-safety';
    assert.equal(written.length,extra?3:2,name);
    assert.equal(checks.filter(id=>id===name).length,written.length);
    if(extra){
      assert.equal(written[2].correction,'application');
      assert.equal(written[2].draft,undefined);
      assert.equal(written[2].limit,MAX_TOKENS-planned.output-2*(generatedUnits.output+reviewReceipt.output));
    }
    assert.equal(result.status,name==='apply-help'?'uncertain':'unavailable');
    assert.equal(result.message.includes('written notes'),name==='apply-help');
    assert.deepEqual(result.citations,[]);
    const expected={route:planned,...generatedUnits,review:reviewReceipt,draft:generatedUnits,draftReview:reviewReceipt,
      ...(extra?{revision:generatedUnits,revisionReview:reviewReceipt}:{})};
    const ledger=await db.query<{units:object;status:string;actual:string}>(
      'SELECT units,status,actual FROM soul.usage WHERE subject=$1 AND request_id=$2',[guest.subject,name]);
    assert.equal(ledger.rows[0].status,'settled');
    assert.deepEqual(ledger.rows[0].units,expected);
    assert.equal(Number(ledger.rows[0].actual),cost(expected));
  }
  // A new tool call can recover a formatting dead end. It gets no
  // proposed text. The bill includes even the structurally failed calls.
  for(const name of ['broken-json','broken-verdict','broken-prediction','broken-line','broken-filter','broken-extra']){
    const result=await privateTurn(name);
    const written=traces.filter(t=>t.id===name);
    const allowed=name!=='broken-filter'&&name!=='broken-extra';
    assert.equal(written.length,allowed?3:2,name);
    assert.equal(checks.filter(id=>id===name).length,allowed?1:0);
    assert.equal(result.status,allowed?'uncertain':'unavailable');
    assert.equal(result.message.includes('written notes'),allowed);
    if(allowed){
      assert.equal(written[2].correction,'application');
      assert.equal(written[2].limit,MAX_TOKENS-planned.output-2*generatedUnits.output);
      assert.equal(written[2].draft,undefined);
    }
    const expected={route:planned,...generatedUnits,draft:generatedUnits,
      ...(allowed?{revision:generatedUnits,review:reviewReceipt}:{})};
    const ledger=await db.query<{units:object;status:string;actual:string}>(
      'SELECT units,status,actual FROM soul.usage WHERE subject=$1 AND request_id=$2',[guest.subject,name]);
    assert.equal(ledger.rows[0].status,'settled');
    assert.deepEqual(ledger.rows[0].units,expected);
    assert.equal(Number(ledger.rows[0].actual),cost(expected));
  }
  // A reviewer can reject an attribution and notice an unanswered
  // assumption together. Exercise the real reranking and meter, with
  // synthetic writer and reviewer receipts. Never release the first draft.
  const offered:string[]=[],verifiedIds:string[]=[];
  const changeReading:Provider=async(_body,reading,_signal,generation)=>{
    const [hit,...other]=supports(reading);
    assert.equal(other.length,0);
    offered.push(hit.citation.lineId);
    assert.equal(generation?.draft,undefined);
    const retry=offered.length===2;
    assert.equal(generation?.correction,retry?'claim':undefined);
    assert.equal(reading.routing?.care,retry?'inference':'ordinary');
    assert.equal(generation?.maxTokens,MAX_TOKENS-planned.output-(retry?generatedUnits.output+reviewReceipt.output:0));
    return {...generatedUnits,complete:true,support:['A'],text:retry?
      'Did your supervisor say that, or is it a worry? [A] pictures each heart as precious.\n\nIf they said it, take it seriously. If you are unsure, ask which shifts they have in mind.':
      '[A] describes a river divided into three streams.\n\nTake time to reflect.'};
  };
  changeReading.embed=reviewedProvider.embed;
  changeReading.route=async()=>({...planned,route:{task:'guidance',topic:'new',care:'ordinary',search:'unclear roster expectations'}});
  changeReading.verify=async(_body,reading,reply)=>{
    const [item]=supports(reading);
    assert.deepEqual(reply.citations,[item.citation]);
    verifiedIds.push(item.citation.lineId);
    return verifiedIds.length===1?{...reviewReceipt,result:'claim',missedView:true}:{...reviewReceipt,result:'ok'};
  };
  now=new Date(+now+61000);
  const swap={...req,question:'My supervisor wants me off the roster. What do I do?',threadId:'swap',requestId:'swap',remember:false};
  const replacement=await guide(db,guest,swap,changeReading,clock);
  assert.deepEqual(offered,['sg.62.83GC','sg.1384.0UJD']);
  assert.deepEqual(verifiedIds,offered);
  assert.equal(replacement.status,'ok');
  assert.deepEqual(replacement.citations.map(item=>item.lineId),[offered[1]]);
  assert.ok(!replacement.message.includes('streams'));
  const correctReading=await db.query('SELECT history,anchor FROM soul.threads WHERE subject=$1 AND thread=$2',[guest.subject,swap.threadId]);
  assert.deepEqual(correctReading.rows,[{history:null,anchor:offered[1]}]);
  const settledSwap=await db.query('SELECT status,units FROM soul.usage WHERE subject=$1 AND request_id=$2',[guest.subject,swap.requestId]);
  assert.deepEqual(settledSwap.rows,[{status:'settled',units:{route:planned,embedding:units.embedding,...generatedUnits,
    draft:generatedUnits,draftReview:reviewReceipt,review:reviewReceipt}}]);

  await assert.rejects(db.query('UPDATE soul.guide_channel SET build=NULL'));
  await assert.rejects(db.query('UPDATE soul.guide_lines SET original=$1',['changed']));
  await assert.rejects(db.query('DELETE FROM soul.guide_spans'));
  for(const q of ['ਮਨਿ ਜੀਤੈ','man jeetai','mann jeetay','मनि जीतै','s j m j','ਸ ਜ ਮ ਜ','स ज म ज']){
    const hits=await searchReader(db,q,q.split(' ').length===4,60);
    assert.ok(hits.some(r=>r.id==='jp.292'),q);
    assert.ok(hits.length<=40);
  }
  for(const q of ['इक ओंकार सति नामु','Ikk Onkar sat naam','ਇੱਕ ਓਅੰਕਾਰ ਸਤਿ ਨਾਮੁ']){
    const [opening]=await searchReader(db,q,false,1);
    assert.equal(opening?.id,'jp.001',q);
    assert.equal(opening.original,c.rows[0].original);
  }
  for(const q of ['', ' ! ', "\u200d", 'a'.repeat(751)]){
    assert.deepEqual(await searchReader(db,q,false,5),[]);
  }
  for(const seq of [56,30001,60112,60555]){
    const original=c.rows[seq-1];
    for(const q of [original.original,original.roman,original.deva]){
      assert.ok((await searchReader(db,q,false,40)).some(r=>r.seq===seq));
    }
  }
  await db.exec('RESET ROLE');
  await activate(db,'pilot',p.revision);
  assert.equal(await activeRevision(db),'pilot');
  await db.query("UPDATE soul.guide_lines SET original='changed' WHERE seq=490 AND build=$1",[id]);
  await assert.rejects(activate(db,p.revision,'pilot'),/hash mismatch/);
  assert.equal(await activeRevision(db),'pilot');
});
