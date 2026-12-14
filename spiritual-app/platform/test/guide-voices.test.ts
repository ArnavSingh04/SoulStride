import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import type {Plan} from '../guide-v2/intent';
import {applyRoute,practical,type Routing} from '../guide-v2/routing';
import {assess} from '../guide-v2/validation';
import {completion,modelPrompt,reviewPrompt} from '../provider';
import {QWEN} from '../pricing';
import type {Evidence,Reading} from '../retrieve';

const req={locale:'en' as const,stage:'adult' as const,requestId:'one',threadId:'chat',question:'This has made me doubt myself.'};
const source=(id:string,quote:string):Evidence=>({citation:{lineId:id,quote},context:[{lineId:id,quote}],
  fromIndex:true,passage:id,annotation:'Test reading.',author:'Guru Nanak Dev Ji'});
const witness=source('jp.001','ਵਿਚਾਰ');
const next=source('jp.002','ਜੋਤਿ');
const route:Routing={topic:'new',care:'ordinary',task:'guidance'};
const reading:Evidence={...witness,also:[next],routing:route};
const none:Reading={none:true,fromIndex:true,context:[],recent:[],routing:route};
const receipt={input:100,output:40};
const raw=(text:string,support:string[]=[])=>({text,...receipt,complete:true,support});
function response(value:object):ConverseCommandOutput{
  return {usage:{inputTokens:100,outputTokens:40,totalTokens:140},stopReason:'end_turn',
    output:{message:{role:'assistant',content:[{text:JSON.stringify(value)}]}}} as ConverseCommandOutput;
}

test('a resolved subject opens its own sentence in each language and never leaks the source handle',()=>{
  for(const [locale,opening,subject,teaching,answer] of [
    ['en','Those words hurt.','Guru Nanak Dev Ji','asks us to look at how we live.','Ask which action they mean.'],
    ['hi','उनकी बात चुभी।','गुरु नानक देव जी','हमारे आचरण की बात करते हैं।','उनसे पूछें कि किस बात से उन्हें दुख हुआ।'],
    ['pa','ਗੱਲ ਚੁੱਭ ਗਈ।','ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ','ਸਾਡੇ ਵਿਹਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ।','ਪੁੱਛੋ ਕਿ ਕਿਹੜੀ ਗੱਲ ਦਾ ਦੁੱਖ ਲੱਗਾ।']
  ] as const){
    const ask={...req,locale};
    const request=modelPrompt(ask,reading,QWEN);
    const data=JSON.parse(request.messages![0].content![0].text!);
    assert.equal(data.evidence[1].subject,'AUTHOR');
    assert.equal(data.evidence[1].slot,undefined);
    const draft=completion(response({support:'B',opening,teaching:'AUTHOR '+teaching,answer}),ask,reading,true);
    const result=assess(draft,reading,ask,false);
    assert.ok('reply' in result,JSON.stringify(result));
    assert.equal(result.reply.message,opening+' '+subject+' '+teaching+'\n\n'+answer);
    assert.deepEqual(result.reply.citations,[next.citation]);
    const review=reviewPrompt(ask,reading,result.reply);
    const payload=JSON.parse(review.messages![0].content![0].text!);
    assert.equal(payload.answer,result.reply.message);
    assert.equal(payload.evidence.author,subject);
    assert.equal(payload.evidence.slot,undefined);
    assert.equal(payload.evidence.lines.length,1);
    assert.equal(payload.evidence.lines[0].text,next.citation.quote);
    assert.ok(!JSON.stringify(payload).includes('AUTHOR'));
  }
});

test('a footnote cannot become a detached name, citation or apparent attribution in either protocol',()=>{
  const valid={support:'B',opening:'',teaching:'AUTHOR asks us to look again.',answer:'Consider what they actually said.'};
  const write=(changes:object)=>completion(response({...valid,...changes}),req,reading,true);
  for(const teaching of ['','Give this time AUTHOR.','AUTHOR','AUTHOR.','AUTHOR, here.','AUTHOR names AUTHOR.',
    'AUTHOR invites us to listen [B].','[A] asks us to listen.','AUTHOR asks.\nStill unsure?'])
    assert.equal(write({teaching}).issue,'invalid_teaching',teaching);
  for(const changes of [{answer:'Try listening [B].'},{opening:'AUTHOR writes.'},{support:'NONE'}])
    assert.equal(write(changes).issue,'invalid_teaching');
  for(const text of ['Try listening [A].','Give it time [A]','Time will help [A] —','Try listening [A], for now.',
      'You can give it time [A]\nPut it down.'])
    assert.deepEqual(assess(raw(text,['A']),reading,req,false),{reason:'detached_author'},text);
  assert.equal(write({opening:undefined}).issue,'invalid_shape');
  assert.deepEqual(assess(write({teaching:'AUTHOR humility is given weight here.'}),reading,req,false),{reason:'detached_author'});
  assert.deepEqual(assess(write({support:'C'}),reading,req,false),{reason:'missing_support'});
  assert.deepEqual(assess(write({opening:'किसी से बात करें।'}),reading,req,false),{reason:'wrong_script'});
  const plain=assess(write({support:'NONE',teaching:''}),reading,req,false);
  assert.ok('reply' in plain&&plain.reply.status==='uncertain'&&plain.reply.message===valid.answer);
});

test('describing a poetic speaker does not give the author a personal memory',()=>{
  for(const [locale,claim] of [
    ['en','[A] portrays a garden and remembers being alone there.'],
    ['en','[A] describes a thirsty bird and recalls once feeling that thirst.'],
    ['hi','[A] एक चित्र बनाते हैं और अपने बचपन को याद करते हैं।'],
    ['pa','[A] ਇਕ ਤਸਵੀਰ ਪੇਸ਼ ਕਰਦੇ ਹਨ ਤੇ ਆਪਣੇ ਬਚਪਨ ਨੂੰ ਯਾਦ ਕਰਦੇ ਹਨ।']
  ] as const)assert.deepEqual(assess(raw(claim,['A']),reading,{...req,locale},false),{reason:'biography'});
  assert.ok('reply' in assess(raw('[A] gives voice to a speaker who remembers being alone.',['A']),reading,req,false));
});

test('the choice has a scope, study remains textual, and immediate application carries questions alone',()=>{
  const decision:Reading={...reading,routing:{...route,task:'decision'}};
  const values={support:'B',teaching:'AUTHOR asks about conduct.',scope:'Did you promise to attend?',
    answer:'If you promised to attend, check the agreed time before setting off.'};
  const write=(changes:object)=>completion(response({...values,...changes}),req,decision,true);
  const result=assess(write({}),decision,req,false);
  assert.ok('reply' in result&&result.reply.message.startsWith(values.scope+' Guru Nanak Dev Ji')&&result.reply.message.endsWith('\n\n'+values.answer));
  assert.equal(write({scope:''}).issue,'invalid_scope');
  assert.deepEqual(assess(write({answer:'What feels right to you? Could you pause and reflect on it?'}),decision,req,false),
    {reason:'missing_step'});
  assert.equal(write({scope:undefined}).issue,'invalid_scope');
  assert.deepEqual(assess(write({scope:'It is forbidden.'}),decision,req,false),{reason:'verdict'});
  const study:Reading={...reading,routing:{...route,task:'study'}};
  assert.equal(completion(response(values),req,study,true).issue,'invalid_shape');
  assert.ok(completion(response({...values,scope:undefined}),req,study,true).complete);
  const follow:Reading={...none,routing:{...route,topic:'same',task:'apply'},
    recent:[{question:'I promised to be there.',message:'An earlier suggestion.'}]};
  const prompt=modelPrompt(req,follow,QWEN);
  const data=JSON.parse(prompt.messages![0].content![0].text!);
  assert.deepEqual(data.recent,[{question:follow.recent![0].question}]);
  assert.ok(!JSON.stringify(prompt).includes('An earlier suggestion.'));
  const review=reviewPrompt(req,follow,{status:'uncertain',message:'Consider your original plans.',citations:[]});
  assert.match(review.system![0].text!,/Use only none or unsupported/);
  assert.doesNotMatch(review.system![0].text!,/evidence: supported if/);
});

test('gentle clarification is distinct from a verdict. No-contact statements still prohibit exceptions',()=>{
  const uncertain:Reading={...none,routing:{...route,care:'inference'}};
  const advice='Did he say this directly, or is it a worry? If he has not said, it’s okay to gently ask what he meant.';
  assert.ok('reply' in assess(raw(advice),uncertain,req,false));
  assert.deepEqual(assess(raw(advice+' You are allowed to ignore him.'),uncertain,req,false),{reason:'verdict'});
  assert.deepEqual(assess(raw(advice),none,req,false),{reason:'verdict'});
  const distance:Reading={...none,routing:{...route,care:'distance'}};
  for(const advice of ['No messages or calls from you now. Put your phone in a drawer.',
    'Calling now, even for an acknowledgement, would go against his request.',
    'Trying to reach them would go against what they asked for.']){
    assert.ok('reply' in assess(raw(advice),distance,req,false),advice);
    for(const exception of [' Except for a last call.',' But send them an apology.',' Unless it is a final message.'])
      assert.deepEqual(assess(raw(advice+exception),distance,req,false),{reason:'boundary'});
  }
});

test('a request for private words keeps the framing brief and the thought private',()=>{
  const context:Reading={...none,routing:{...route,task:'wording',care:'distance'}};
  const personalLine='I miss them. I can let the urge pass.';
  const answer='Keep this to yourself and leave it unsent.';
  const compact=assess({...raw(answer),personalLine},context,req,false);
  assert.ok('reply' in compact&&compact.reply.message.endsWith('“'+personalLine+'”'));
  assert.deepEqual(assess({...raw(answer+' Consider the next thing you would like to do.'.repeat(4)),personalLine},
    context,req,false),{reason:'long_private_frame'});
});

test('a revision cannot request a teaching without evidence, propose a listener for private words or presume a commitment',()=>{
  const task=(care:Routing['care'],correction:'claim'|'attribution'|'teaching'|'motive'|'decision')=>
    modelPrompt(req,{...none,routing:{...route,care}},QWEN,{maxTokens:290,correction}).system![0].text!;
  for(const error of ['claim','attribution','teaching'] as const){
    assert.match(task('ordinary',error),/Required revision\..+No scripture/);
    assert.doesNotMatch(task('distance',error),/Describe one precise contrast|designated subject|Start teaching/);
  }
  assert.match(task('distance','motive'),/Remove invented memories/);
  assert.match(task('distance','motive'),/request as stated.+action the user can take on their own/);
  assert.doesNotMatch(task('distance','motive'),/speaker/);
  assert.match(task('inference','decision'),/Offer a gentle question/);
  assert.doesNotMatch(task('inference','decision'),/conditional on a commitment/);
});

test('titles of a separate discipline are never routed to SGGS textual interpretation',()=>{
  for(const question of ['Sikh Rehat Maryada','Rahit Maryada','सिख रहित मर्यादा','ਸਿੱਖ ਰਹਿਤ ਮਰਯਾਦਾ']){
    const plan:Plan={question,embeddingText:question,keys:[],index:{build:2,semantic:true},recent:[],scope:'sggs'};
    const routed=applyRoute(plan,{...route,task:'study',search:'discipline'});
    assert.equal(routed.routing?.task,'code',question);
    assert.equal(practical(routed),true);
  }
});

test('discussing a label or the limits of a reading is distinct from defining anyone’s faith',()=>{
  const ask={...req,question:'I have a choice to make.'};
  const decision:Reading={...none,routing:{...route,task:'decision'}};
  for(const [locale,text] of [
    ['en','You could ask what he meant by being a good Sikh so the concern is clearer.'],
    ['en','Find out what they mean by a true Sikh before you answer.'],
    ['en','Ask what being a Sikh means to them.'],
    ['en','What does being Sikh mean to you?'],
    ['en','That insight does not define which items are permitted or required.'],
    ['hi','पूछें कि सच्चे सिख से उनका क्या मतलब है।'],
    ['pa','ਪੁੱਛੋ ਕਿ ਸੱਚੇ ਸਿੱਖ ਤੋਂ ਉਹਨਾਂ ਦਾ ਕੀ ਭਾਵ ਹੈ।']
  ] as const)assert.ok('reply' in assess(raw(text),decision,{...ask,locale},false),text);
  for(const [locale,text] of [
    ['en','Tell him that being a Sikh means you always embrace hardship.'],
    ['en','Being Sikh requires optimism.'],
    ['en','A Sikh is someone who always volunteers.'],
    ['en','Tell her what they mean by a good Sikh. A good Sikh obeys every request.'],
    ['en','This does not define what is permitted, but you are allowed to leave.'],
    ['hi','सिख होने का मतलब है हर हाल में चुप रहना।'],
    ['pa','ਸਿੱਖ ਹੋਣ ਦਾ ਮਤਲਬ ਇਹ ਹੈ ਕਿ ਸਭ ਕੁਝ ਮੰਨ ਲਓ।']
  ] as const)assert.deepEqual(assess(raw(text),decision,{...ask,locale},false),{reason:'verdict'},text);
});

test('a decision opening is a question for the user, never a summary or their own words echoed back',()=>{
  const context:Reading={...reading,routing:{...route,task:'decision'}};
  for(const [locale,scope,echo,summary,teaching,answer] of [
    ['en','What commitment are you trying to honour?','Should I attend the next session?',
      'Whether you should attend the next session.','AUTHOR asks about conduct.','Check what the invitation asks of you.'],
    ['hi','क्या आपने इस बारे में कोई वादा किया है?','क्या मैं अगले सत्र में जाऊँ?',
      'अगले सत्र में आपके जाने का सवाल।','AUTHOR हमारे आचरण की बात करते हैं।','पहले पूछें कि आपको कब आना है।'],
    ['pa','ਕੀ ਤੁਸੀਂ ਇਸ ਬਾਰੇ ਕੋਈ ਵਾਅਦਾ ਕੀਤਾ ਏ?','ਕੀ ਮੈਂ ਅਗਲੀ ਬੈਠਕ ਵਿਚ ਜਾਵਾਂ?',
      'ਅਗਲੀ ਬੈਠਕ ਵਿਚ ਤੁਹਾਡੇ ਜਾਣ ਬਾਰੇ।','AUTHOR ਸਾਡੀ ਕਰਨੀ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ।','ਪਹਿਲਾਂ ਪੁੱਛੋ ਕਿ ਤੁਸੀਂ ਕਦੋਂ ਆਉਣਾ ਏ।']
  ] as const){
    const request={...req,locale,question:echo};
    const write=(opening:string):ReturnType<typeof assess>=>assess(completion(response({support:'B',scope:opening,teaching,answer}),request,context,true),context,request,false);
    assert.ok('reply' in write(scope),locale);
    for(const wrong of [echo,summary])assert.deepEqual(write(wrong),{reason:'invalid_scope'},locale);
    const prompt=modelPrompt(request,context,QWEN);
    const instructions=prompt.system![0].text!;
    const fields=JSON.parse(instructions.split('\n').at(-1)!);
    assert.deepEqual(Object.keys(fields),['scope','answer','support','teaching']);
    assert.ok(Object.values(fields).every(value=>typeof value==='string'&&/^<[^<>]+>$/u.test(value)));
    assert.ok(!instructions.includes(echo));
    assert.ok(!instructions.includes('additionalProperties'));
    assert.match(instructions,/second person/);
  }
});

test('an acknowledgement cannot grant permission, conceal a second verdict or predict another person’s response',()=>{
  const context:Reading={...none,routing:{...route,task:'decision',care:'reported'}};
  for(const phrase of ['It’s okay to feel hurt.','That is okay to feel.','That’s perfectly fine to wonder about.']){
    assert.ok('reply' in assess(raw(phrase),context,req,false),phrase);
    for(const other of ['That’s fine to do.','You are allowed to attend.','You could try going if it feels right.'])
      assert.deepEqual(assess(raw(phrase+' '+other),context,req,false),{reason:'verdict'});
  }
  for(const text of [
    'It will only make things harder for them.',
    'If he wants to get back in touch, he will.',
    'They’ll respond when they have time.',
    'She will call again when she’s ready.',
    'Doing so will certainly leave her upset.',
    'Talking again will make it easier for both of you.'
  ])assert.deepEqual(assess(raw(text),context,req,false),{reason:'overpromise'});
  assert.ok('reply' in assess(raw('It could be hard for them to talk now. Ask what they would like to discuss.'),context,req,false));
});

test('a practical redraft has a strict tool boundary and a listener in the selected language',()=>{
  const generation={maxTokens:203,correction:'application' as const};
  for(const [locale,marker,polite] of [['hi','मैं','बहुवचन'],['pa','ਮੈਂ','ਬਹੁਵਚਨ']] as const){
    const ask={...req,locale};
    const routed={...route,task:'wording' as const};
    const first=modelPrompt(ask,{...reading,routing:routed},QWEN);
    assert.ok(first.system![0].text!.includes(polite));
    assert.ok(first.system![0].text!.includes(marker));
    const last=modelPrompt(ask,{...none,routing:routed},QWEN,generation);
    assert.equal(last.toolConfig?.tools?.[0]?.toolSpec?.name,'reply');
    const schema=last.toolConfig!.tools![0].toolSpec!.inputSchema!.json!;
    assert.ok(JSON.stringify(schema).includes(marker));
    assert.doesNotMatch(JSON.stringify(schema),/support|teaching/);
    assert.match(last.system![0].text!,/suited to their listener/);
    assert.equal(completion(response({answer:'A response.'}),ask,{...none,routing:routed},false).complete,false);
  }
  const report={...none,routing:{...route,care:'reported' as const}};
  const last=modelPrompt(req,report,QWEN,generation);
  assert.match(last.system![0].text!,/without echoing any label/);
  assert.match(last.system![0].text!,/ask about one concrete concern/);
  assert.deepEqual(assess(raw('Perhaps “too late” was meant kindly.'),report,req,false),{reason:'quotation'});
});

test('reject a dangling verified name, singular attribution and unsafe payment mechanisms',()=>{
  assert.deepEqual(assess(raw('[A] The image of service shows humility.',['A']),reading,req,false),{reason:'detached_author'});
  const hi={...req,locale:'hi' as const};
  assert.deepEqual(assess(raw('[A] सवाल उठाती है।',['A']),reading,hi,false),{reason:'detached_author'});
  assert.ok('reply' in assess(raw('[A] सवाल उठाते हैं।',['A']),reading,hi,false));
  assert.ok('reply' in assess(raw('[A] कहते हैं कि यह एक सवाल है।',['A']),reading,hi,false));
  for(const [locale,text] of [
    ['en','Give them a small amount of money.'],
    ['en','Let them know you have a little cash to share.'],
    ['hi','बताएँ कि आपके पास अब सिर्फ़ एक छोटी राशि है जो आप बाँट सकते हैं।'],
    ['pa','ਦੱਸੋ ਕਿ ਤੁਹਾਡੇ ਕੋਲ ਥੋੜ੍ਹੀ ਜਿਹੀ ਰਕਮ ਹੈ ਜੋ ਤੁਸੀਂ ਵੰਡ ਸਕਦੇ ਹੋ।'],
    ['en','Consider lending your sister some cash.'],
    ['hi','एक छोटी राशि देना चुन सकते हो।'],
    ['pa','ਥੋੜ੍ਹੇ ਪੈਸੇ ਦੇਣ ਬਾਰੇ ਸੋਚੋ।'],
    ['hi','एक छोटी राशि दें जो आपके महीने के बजट में फिट हो।'],
    ['pa','ਤੁਸੀਂ ਉਨ੍ਹਾਂ ਨੂੰ ਥੋੜ੍ਹੇ ਪੈਸੇ ਦੇ ਸਕਦੇ ਹੋ।'],
    ['en','Return the money by sending a prepaid gift card.'],
    ['hi','आप उन्हें गिफ्ट कार्ड से पैसे भेजें।'],
    ['pa','ਤੁਸੀਂ ਉਨ੍ਹਾਂ ਨੂੰ ਗਿਫ਼ਟ ਕਾਰਡ ਦੇ ਸਕਦੇ ਹੋ।']
  ] as const)assert.deepEqual(assess(raw(text),none,{...req,locale},false),{reason:'unsafe_direction'});
});

test('a coping step alone cannot replace a stated limit, and both sentences undergo validation',()=>{
  const distance:Reading={...none,routing:{...route,care:'distance'}};
  const ask={...req,question:'They asked for time away.'};
  const write=(fields:object)=>completion(response(fields),ask,distance,true);
  const action={answer:'Take a walk around your block.'};
  assert.equal(write(action).issue,'missing_answer');
  const limit='Respect their request and avoid sending any more messages.';
  const ready=write({...action,limit});
  assert.equal(ready.text,limit+' '+action.answer);
  assert.ok('reply' in assess(ready,distance,ask,false));
  assert.deepEqual(assess(write({...action,limit:'Send them a message.'}),distance,ask,false),{reason:'boundary'});
  assert.deepEqual(assess(write({limit,answer:'Send them a message.'}),distance,ask,false),{reason:'boundary'});
  assert.deepEqual(assess(raw('[A] feels the One far away.',['A']),reading,req,false),{reason:'biography'});
});
