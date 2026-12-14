import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {makeClient,source,type Answer,type Session} from '../mobile/guide/client';
import {active,answerContext,canDeliver,continuation,conversation,expiresIn,offerFollowUp,received,recent,starters,withoutQuestion,type Exchange} from '../mobile/guide/conversation';

const account:Session={subject:'10000000-0000-4000-8000-000000000001',token:'s'.repeat(43),
  expiresAt:'2100-01-01T00:00:00Z',managed:false,cloud:true};
const request={requestId:'turn',threadId:'first',question:'How can I handle this?',locale:'en',stage:'adult',scope:'sggs',hideOriginal:true} as const;
const line=source('sg.62.83GC','sggs');
const content={status:'ok',message:'Synthetic answer.',citations:[{lineId:line.id,quote:line.original}]};
const endpoint='https://test.invalid';
const signal=()=>new AbortController().signal;
const exchange:Exchange={thread:'first',id:'one',lines:[line],question:request.question,message:content.message,uncertain:false};

function missing(answer:Answer){
  assert.ok('reference' in answer);
  assert.equal(answer.turn,undefined);
  assert.equal(answer.failure,'reference');
  assert.ok(!JSON.stringify(answer).includes('Synthetic answer.'));
  return answer.reference;
}

test('a temporary citation load failure can verify only the original paid response',async()=>{
  const calls:string[]=[];
  const client=makeClient(endpoint,async (path,init)=>{
    calls.push(init!.method+' '+String(path).slice(endpoint.length));
    return Response.json(calls.length===1?content:{version:2,allow:true});
  },async ang=>{
    assert.equal(ang,62);
    if(++loads<=2)throw Error('unavailable page');
  });
  let loads=0,checking=0;
  const pending=missing(await client.send(account,request,signal(),()=>checking++));
  assert.equal(checking,1);
  await assert.rejects(pending.verify(account,signal()),{code:'reference'});
  const verified=await pending.verify(account,signal());
  assert.equal(verified.turn?.lines[0].id,line.id);
  assert.equal(verified.turn?.message,content.message);
  assert.deepEqual(calls,['POST /v2/guide','GET /v2/consent']);
});

test('a retry cannot expose a changed verse, hidden script or answer after approval is removed',async()=>{
  for(const kind of ['mismatch','blocked','hidden'] as const){
    let loads=0,calls=0;
    const client=makeClient(endpoint,async ()=>{
      if(++calls===1)return Response.json({...content,message:kind==='hidden'?'ਗੁਰਮੁਖੀ':content.message,
        citations:[{lineId:line.id,quote:line.original+(kind==='mismatch'?' ':'')}]});
      return Response.json({version:2,allow:kind!=='blocked'});
    },async()=>{if(++loads===1)throw Error('interrupted')});
    if(kind==='hidden'){
      await assert.rejects(client.send(account,request,signal()),{code:'mismatch'});
      assert.equal(loads,0);assert.equal(calls,1);
    }else{
      const pending=missing(await client.send(account,request,signal()));
      await assert.rejects(pending.verify(account,signal()),{code:kind});
      assert.equal(calls,2);
    }
  }
});

test('a pending citation is session bound. Cancellation during a shared load prevents delivery',async()=>{
  const abort=new AbortController();
  let loads=0,calls=0;
  const client=makeClient(endpoint,async()=>{calls++;return Response.json(content)},async()=>{
    if(++loads===1)throw Error('unavailable page');
    abort.abort();
  });
  const pending=missing(await client.send(account,request,signal()));
  await assert.rejects(pending.verify({...account,token:'t'.repeat(43)},signal()),{code:'blocked'});
  await assert.rejects(pending.verify({...account,managed:true},signal()),{code:'blocked'});
  assert.equal(loads,1);assert.equal(calls,1);
  await assert.rejects(pending.verify(account,abort.signal),{code:'timeout'});
  assert.equal(loads,2);assert.equal(calls,1);
});

test('a cancelled initial verification, malformed reference or bad request is never a successful turn',async()=>{
  const abort=new AbortController();
  const stopped=makeClient(endpoint,async()=>Response.json(content),async()=>abort.abort());
  await assert.rejects(stopped.send(account,request,abort.signal),{code:'timeout'});
  for(const lineId of ['sg.0.UNKNOWN','sg.8000.INVALID','sg.62.','fake']){
    let loads=0;
    const invalid=makeClient(endpoint,async()=>Response.json({...content,citations:[{lineId,quote:line.original}]}),async()=>{loads++});
    await assert.rejects(invalid.send(account,request,signal()),{code:'mismatch'});
    assert.equal(loads,0);
  }
  const malformed=makeClient(endpoint,async()=>new Response('',{status:400}));
  await assert.rejects(malformed.send(account,request,signal()),{code:'question'});
});

test('the context has a hard lifetime. Two fresh turns cannot resurrect earlier history',()=>{
  const start=10_000,old=received(conversation('first'),start,exchange);
  assert.equal(expiresIn(old,start+2000),1_198_000);
  assert.ok(!active(old,start-1));
  assert.deepEqual(recent([exchange],old,false,start+1),[{question:request.question,message:content.message}]);
  assert.deepEqual(recent([exchange],old,false,start+1_171_000),[]);
  const later=start+1_200_000;
  assert.ok(!active(old,later));
  assert.equal(expiresIn(old,later),0);
  const fresh=conversation('second');
  assert.deepEqual(recent([exchange],fresh,false,later),[]);
  const next={...exchange,thread:'second',question:'New topic.'};
  assert.deepEqual(recent([exchange,next],received(fresh,later,next),false,later+1),
    [{question:next.question,message:next.message}]);
  assert.equal(received(old,start+3000,{...exchange,uncertain:true,lines:[]}).since,start);
  assert.equal(received(old,start+3000,exchange).since,start+3000);
});

test('managed continuation needs a recent cited answer. No history ever leaves a managed profile',()=>{
  const window=received(conversation('first'),1000,exchange);
  assert.ok(continuation([exchange],window,1001));
  assert.ok(!continuation([exchange],window,1_201_000));
  assert.ok(!continuation([exchange],conversation('different'),1100));
  assert.ok(!continuation([exchange,{...exchange,uncertain:true,lines:[]}],window,1001));
  assert.equal(recent([exchange],window,true,1001),undefined);
  assert.equal(starters('',true,true),true);
  assert.equal(starters('',false,true),false);
  assert.equal(starters('typed before the keyboard closed',false,false),false);
  assert.equal(starters('',false,false),true);
});

test('a late reply needs the same visit, approval, active thread and live request',()=>{
  const window=received(conversation('first'),1000,exchange);
  const ok=(current?:Session,thread='first',abort=signal(),now=1200)=>canDeliver(account,current,window,thread,abort,now);
  assert.ok(ok(account));
  assert.ok(!ok());
  assert.ok(!ok({...account}));
  assert.ok(!ok(account,'new'));
  assert.ok(!ok(account,'first',signal(),1_202_000));
  const cancelled=new AbortController();cancelled.abort();
  assert.ok(!ok(account,'first',cancelled.signal));
  const ended={...account,expiresAt:new Date(1000).toISOString()};
  assert.ok(!canDeliver(ended,ended,window,'first',signal(),1200));
});

test('a prior unanswered question is ephemeral, explicit, distinct and consumable only once',()=>{
  const offered=offerFollowUp(conversation('one'),1234,' A difficult first question ',false);
  const question='Could you help me with that?';
  assert.deepEqual(answerContext(offered,question,false,1235),{});
  assert.deepEqual(answerContext(offered,question,true,1235),{});
  const chosen={...offered,unanswered:{...offered.unanswered!,include:true}};
  assert.deepEqual(answerContext(chosen,question,false,1235),{pendingQuestion:'A difficult first question'});
  for(const context of [conversation('new'),withoutQuestion(chosen),received(chosen,1250,{...exchange,uncertain:true,lines:[]})]){
    assert.deepEqual(answerContext(context,question,false,1252),{});
  }
  assert.deepEqual(answerContext(chosen,question,true,1250),{});
  assert.deepEqual(answerContext(chosen,'  A difficult first question ',false,1250),{});
  assert.deepEqual(answerContext(chosen,question,false,1233),{});
  assert.deepEqual(answerContext(chosen,question,false,1171234),{});
  const again=offerFollowUp(chosen,10000,'new',false);
  assert.equal(again.since,1234);
  assert.equal(again.unanswered?.include,false);
  assert.equal(offerFollowUp(chosen,10000,'new',true).unanswered,undefined);
  assert.equal(offerFollowUp(chosen,10000,'x'.repeat(751),false).unanswered,undefined);
  assert.equal(offerFollowUp(chosen,1171234,'new',false).unanswered,undefined);
});

test('failed answers never become personal history and a managed client strips pending text',async()=>{
  const posts:Record<string,unknown>[]=[];
  const client=makeClient(endpoint,async (_path,init)=>{
    posts.push(JSON.parse(String(init?.body)));
    return Response.json({status:'unavailable',message:'Service temporarily unavailable.',citations:[]});
  });
  const follow={...request,remember:false,pendingQuestion:'Previous question with no answer',recent:[]};
  const answer=await client.send(account,follow,signal());
  assert.ok(!answer.turn&&answer.failure==='unavailable');
  assert.equal(posts[0].pendingQuestion,follow.pendingQuestion);
  assert.deepEqual(posts[0].recent,[]);
  await client.send({...account,managed:true},follow,signal());
  assert.equal('pendingQuestion' in posts[1],false);
  assert.equal('recent' in posts[1],false);
  await client.send(account,{...follow,remember:true},signal());
  await client.ask(account,follow);
  assert.equal('pendingQuestion' in posts[2],false);
  assert.equal('pendingQuestion' in posts[3],false);
  assert.equal(posts.length,4);
});
