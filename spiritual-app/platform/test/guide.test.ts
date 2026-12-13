import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import type {GuideRequest,GuideReply} from '../../shared/v1';
import {fixture} from './integration';
import {date} from './fixture';
import {cost} from '../pricing';
import type {Provider} from '../provider';

const messages={en:'Take a breath before deciding how to respond.',hi:'थोड़ा रुककर सोचें कि आप क्या कहना चाहते हैं।',pa:'ਥੋੜ੍ਹਾ ਰੁਕ ਕੇ ਸੋਚੋ ਕਿ ਤੁਸੀਂ ਕੀ ਕਹਿਣਾ ਚਾਹੁੰਦੇ ਹੋ।'};
test('three languages, exact anchors, isolated history, ambiguity, provider and child controls',async t=>{
  let calls=0,stage='',now=date;
  const provider:Provider=async(req,source)=>{
    calls++;stage=req.stage;
    if(req.requestId==='timeout')throw new Error('private');
    if(req.requestId==='invented')return {input:185,output:33,complete:true,text:'Guru said Ang 22 is required'};
    assert.ok(source.context.length>=4);
    return {input:185,output:33,complete:true,text:messages[req.locale]};
  };
  const {call,db,source,credentials}=await fixture(provider,()=>now);
  t.after(()=>db.close());
  let i=0;
  const base:GuideRequest={requestId:'intro',threadId:'same',question:'I envy my friend',locale:'en',stage:'young'};
  const ask=async(p:Partial<GuideRequest>,who=0)=>{
    now=new Date(+now+61000);
    const result=await call('POST','/v1/guide',{...base,requestId:'req.'+(i++),...p},who);
    assert.equal(result.statusCode,200);
    return JSON.parse(result.body) as GuideReply;
  };
  const first=await ask(base);
  assert.equal(first.status,'ok');assert.equal(first.citations[0].lineId,'jp.292');
  assert.equal(first.budget?.spentMicros,cost({input:185,output:33}));
  assert.equal((await call('POST','/v1/guide',base)).statusCode,409);
  assert.equal(calls,1);
  assert.equal((await call('GET','/v1/guide/same')).body,'{"history":[]}');
  assert.equal((await ask({question:'Which pauri?'},1)).status,'uncertain');
  assert.equal((await ask({question:'Which pauri?',remember:true})).citations[0].lineId,'jp.292');
  assert.equal(JSON.parse((await call('GET','/v1/guide/same')).body).history.length,1);
  assert.equal((await call('GET','/v1/guide/same',undefined,1)).body,'{"history":[]}');
  assert.equal((await call('DELETE','/v1/guide/same',undefined,1)).statusCode,200);
  assert.equal(JSON.parse((await call('GET','/v1/guide/same')).body).history.length,1);
  await call('DELETE','/v1/guide/same');
  assert.equal((await ask({question:'Which pauri?'})).status,'uncertain');
  const cases:[GuideRequest['locale'],string,string?][]=[
    ['en','I am overthinking about exams','sg.10.5PF1'],
    ['hi','परीक्षा की चिंता होती है','sg.10.5PF1'],
    ['pa','ਮੈਨੂੰ ਭਵਿੱਖ ਦਾ ਫ਼ਿਕਰ ਹੈ','sg.10.5PF1'],
    ['en','sagal jamaatee man jeetai','jp.292'],['hi','तुलना कैसे छोड़ूँ','jp.292'],['pa','ਸਾੜਾ ਕਿਵੇਂ ਛੱਡਾਂ','jp.292'],
    ['en','I am worried about my job','sg.10.5PF1'],['en','May I eat meat?'],['pa','ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥'],
    ['hi','मांस खाना चाहिए?'],['en','What is the weather?'],['en','Did the Guru say “envy rewards the wise”?']
  ];
  for(const [locale,question,id] of cases){
    const answer=await ask({locale,question});
    assert.equal(answer.status,id?'ok':'uncertain',question);
    if(id){assert.equal(answer.message,messages[locale]);assert.deepEqual(answer.citations,[{lineId:id,quote:source.lineById(id)!.original}]);}
    else assert.deepEqual(answer.citations,[]);
  }
  // Each of these has a single hit in the approved subset but at least two
  // occurrences across SGGS. Neither a quote nor an alias may bypass this.
  const literal=(id:string)=>source.lineById(id)!.original;
  const priorCalls=calls;
  for(const question of [literal('sg.10.5PF1'),literal('jp.003'),literal('jp.001'),
    '“'+literal('jp.003')+'”','ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ','man jeetai']){
    for(const scope of [undefined,'sggs','all']){
      const result=await ask({scope,question});
      assert.equal(result.status,'uncertain',question);
      assert.deepEqual(result.citations,[]);
    }
  }
  assert.equal((await ask({question:literal('jp.293'),scope:'japji'})).status,'uncertain');
  assert.equal(calls,priorCalls);
  for(const [id,scope] of [['jp.003','japji'],['jp.001','japji-sahib'],['sg.10.5PF1','group.38V'],
    ['jp.293','japji.28'],['jp.292','sggs']]){
    const res=await ask({scope,question:literal(id)});
    assert.equal(res.citations[0]?.lineId,id);
  }
  assert.equal((await ask({scope:'japji',question:'man jeetai'})).citations[0]?.lineId,'jp.292');
  assert.equal((await ask({scope:'japji',question:'I worry about exams'})).status,'uncertain');
  assert.equal((await ask({stage:'child'})).status,'unavailable');
  assert.equal((await ask({stage:'adult'},2)).status,'unavailable');
  const beforeManaged=calls;
  const preset='What helps when I feel jealous?';
  for(const overrides of [{},{question:preset+' My private name'},{question:preset,locale:'hi' as const},
    {question:'What can I do when I worry?',scope:'japji'}]){
    assert.equal((await ask({stage:'adult',remember:true,...overrides},3)).status,'unavailable');
  }
  assert.equal(calls,beforeManaged);
  assert.equal((await call('POST','/v1/guide',{...base,question:preset},3)).statusCode,403);
  assert.equal((await call('POST','/v2/consent',{version:2,allow:true,parent:true,approval:credentials[3].invite},3)).statusCode,200);
  for(const [locale,jealous,worry,fearless,more] of [
    ['en',preset,'What can I do when I worry?','What does fearless mean in the opening?','Tell me more'],
    ['hi','मुझे जलन हो तो क्या करूँ?','चिंता हो तो क्या करूँ?','शुरुआत में निर्भय का क्या अर्थ है?','और समझाएँ'],
    ['pa','ਜਦੋਂ ਮੈਨੂੰ ਸਾੜਾ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?','ਜਦੋਂ ਮੈਨੂੰ ਫ਼ਿਕਰ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?','ਸ਼ੁਰੂ ਵਿੱਚ ਨਿਰਭਉ ਦਾ ਕੀ ਅਰਥ ਹੈ?','ਹੋਰ ਸਮਝਾਓ']
  ] as const){
    for(const [question,scope] of [[jealous,'sggs'],[worry,'sggs'],[fearless,'japji'],[more,'japji']]){
      assert.equal((await ask({locale,question,scope,stage:'adult',remember:true},3)).status,'ok',question);
    }
  }
  assert.equal(stage,'child');
  assert.equal((await call('GET','/v1/guide/same',undefined,3)).body,'{"history":[]}');
  assert.equal((await ask({requestId:'invented'})).status,'uncertain');
  const timeout=await ask({requestId:'timeout'});
  assert.equal(timeout.status,'unavailable');
  assert.ok(timeout.budget!.heldMicros>0);
  const {subject}= (await db.query<{subject:string}>('SELECT subject FROM soul.usage WHERE request_id=$1',['timeout'])).rows[0];
  await db.query(`INSERT INTO soul.usage VALUES
    ($1,'synthetic','live','2026-12','test',9999999,9999999,'settled',$2,null)`,[subject,date]);
  const before=calls;
  assert.equal((await ask({})).status,'limit');
  assert.equal(calls,before);
  assert.equal((await call('GET','/v1/guide/same',undefined,2)).statusCode,200);
  assert.equal((await call('POST','/v1/guide',{...base,subject:'other'})).statusCode,400);
  assert.equal((await call('POST','/v1/progress',{events:[]})).statusCode,200);
  assert.equal((await call('DELETE','/v1/session')).statusCode,200);
  assert.equal((await call('GET','/v1/budget')).statusCode,401);
});
