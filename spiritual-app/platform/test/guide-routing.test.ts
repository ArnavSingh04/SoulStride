import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {applyRoute,practical,readRoute,routePrompt,type Route} from '../guide-v2/routing';
import {assess,failureClass} from '../guide-v2/validation';
import {completion,judgement,modelPrompt,prompt,reviewPrompt} from '../provider';
import {CARD,QWEN,consumed,cost,maximum,MAX_BEFORE_REVIEW,MAX_CONTEXT,MAX_REVIEW_TOKENS,MAX_ROUTING_TOKENS,MAX_TOKENS} from '../pricing';
import {principles} from '../guide-v2/principles';
import {keywords} from '../guide-v2/terms';
import type {Plan} from '../guide-v2/intent';
import type {Evidence,Reading} from '../retrieve';

const question='They are disappointed in me. How do I respond?';
const req={locale:'en' as const,stage:'adult' as const,requestId:'one',threadId:'chat',question};
const plan:Plan={question,embeddingText:question,keys:keywords(question),index:{build:2,semantic:true},
  recent:[{question:'I missed a meeting.',message:'Earlier generated words.'}],scope:'sggs',previous:'jp.023'};
const route:Route={task:'guidance',care:'inference',topic:'same',search:'speak with honesty listen carefully'};
const receipt={input:440,output:40};
const citation={lineId:'jp.023',quote:'ਵਿਚਾਰ'};
const source:Evidence={citation,context:[citation],annotation:'A test reading.',passage:'test',fromIndex:true};
const output=(text:string,support:string[]=[])=>({text,...receipt,complete:true,support});
const none:Reading={none:true,context:[],recent:[],fromIndex:true};
function recorded(input:object,name='route'):ConverseCommandOutput{
  return {usage:{inputTokens:440,outputTokens:40,totalTokens:480},stopReason:'tool_use',
    output:{message:{role:'assistant',content:[{toolUse:{name,toolUseId:'synthetic',input}}]}}} as ConverseCommandOutput;
}

test('routing has finite controls, never trusts old model words and sends no generated search language to the writer',()=>{
  const p=routePrompt(plan);
  const sent=JSON.parse(p.messages![0].content![0].text!);
  assert.deepEqual(sent,{earlier:[{id:'first',question:plan.recent[0].question}],latest:question});
  assert.equal(p.modelId,CARD.model);assert.equal(p.inferenceConfig?.maxTokens,MAX_ROUTING_TOKENS);
  const wire={contact:'no_reported_limit',other:'unspoken_view',task:route.task,topic:route.topic,search:route.search};
  assert.deepEqual(readRoute(recorded(wire)),{...receipt,route});
  const schema=p.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {required:string[]};
  assert.deepEqual(schema.required,['contact','other','topic','task','search']);
  for(const [other,care] of [['reported_words','reported'],['neither','ordinary']]){
    assert.deepEqual(readRoute(recorded({...wire,other})),{...receipt,route:{...route,care}});
  }
  // Reported speech and a limit on contact can be true simultaneously.
  for(const other of ['reported_words','unspoken_view','neither']){
    assert.deepEqual(readRoute(recorded({...wire,other,contact:'asked_for_distance'})),{...receipt,route:{...route,care:'distance'}});
  }
  for(const bad of [recorded(route),recorded({...wire,contact:null}),recorded({...wire,contact:'unconfirmed'}),
      recorded({...wire,other:'ordinary'}),recorded({...wire,other:undefined}),recorded({...wire,care:'assume'}),
      recorded({...wire,other:undefined,basis:'unconfirmed_human_view',perspective:'speaker'}),
      recorded({...wire,topic:'related'}),recorded({...wire,task:'speak'}),
      recorded({...wire,answer:'not allowed'}),recorded({...wire,search:['private']}),recorded(wire,'other')]){
    assert.deepEqual(readRoute(bad),receipt);
  }
  const linked=applyRoute(plan,route);
  assert.equal(linked.previous,plan.previous);assert.equal(linked.scope,plan.scope);
  assert.equal(linked.recent.length,1);assert.ok(linked.embeddingText.includes(route.search));
  assert.ok(linked.keys.includes(keywords('honesty')[0]));
  assert.ok(principles(linked).has('sg.62.83GC'));
  const turn=prompt(req,{...source,routing:linked.routing,recent:linked.recent});
  assert.match(turn.system![0].text!,/inferred/);
  assert.ok(!JSON.stringify(turn).includes(route.search));
  const switched=applyRoute(plan,{...route,topic:'new',care:'ordinary'});
  assert.equal(switched.previous,undefined);
  assert.deepEqual(switched.recent,[]);assert.ok(!switched.embeddingText.includes(plan.recent[0].question));
  assert.ok(practical(applyRoute(plan,{...route,task:'code'})));
  assert.ok(practical(applyRoute(plan,{...route,task:'apply'})));
  assert.ok(practical(applyRoute(plan,{...route,care:'distance'})));
  assert.ok(!practical(applyRoute(plan,{...route,task:'decision'})));
  const pending={...route,task:'decision' as const,care:'ordinary' as const};
  const followup=applyRoute(plan,pending);
  assert.ok(practical(followup));
  assert.equal(followup.routing?.task,'decision');
  assert.ok(!practical(applyRoute({...plan,previous:undefined},pending)));
  assert.ok(!practical(applyRoute(plan,{...pending,topic:'new'})));
  assert.ok(!practical(applyRoute(plan,{...route,task:'apply',topic:'new'})));
});

test('withdrawn contact requires a firm boundary even around a well-meant acknowledgment',()=>{
  const source:Reading={...none,routing:{task:'wording',topic:'same',care:'distance'}};
  for(const line of [
    'You could say, “I hear you. I will wait until you ask.”',
    'Do not text her now. You could send her a note tomorrow.',
    'Do not contact them now. You could say, “I can give you some time.”',
    'Give them time to think. Perhaps they will call.'
  ])assert.deepEqual(assess(output(line),source,req,false),{reason:'boundary'});
  for(const [locale,line] of [
    ['en','Do not contact them now. Write a note to yourself, “I can feel hurt and let them have time.”'],
    ['hi','अभी उन्हें कोई संदेश न भेजें। अपनी डायरी में लिखें, “मुझे बुरा लगा है, फिर भी मैं उन्हें वक़्त दूँगा।”'],
    ['pa','ਹਾਲੇ ਕੋਈ ਸੁਨੇਹਾ ਨਾ ਭੇਜੋ। ਆਪਣੇ ਲਈ ਲਿਖੋ, “ਮੈਨੂੰ ਦੁੱਖ ਹੋਇਆ ਹੈ। ਮੈਂ ਉਨ੍ਹਾਂ ਨੂੰ ਸਮਾਂ ਦੇ ਸਕਦਾ ਹਾਂ।”']
  ] as const){
    const answer=assess(output(line),source,{...req,locale},false);
    assert.ok('reply' in answer,JSON.stringify(answer));
  }
  const first=prompt(req,source,{correction:'boundary',maxTokens:300});
  assert.equal(first.inferenceConfig?.maxTokens,300);
  assert.match(first.system![0].text!,/unsent/);
  assert.match(reviewPrompt(req,source,{message:'A test.',citations:[],status:'uncertain'}).system![0].text!,/acknowledgement/);
});

test('the person’s reaction can be acknowledged without a personal compliment, a biography or a ruling from silence',()=>{
  assert.ok('reply' in assess(output('If your heart is aching, take a moment with a trusted friend.'),none,req,false));
  assert.deepEqual(assess(output('Your heart is pure. Trust whatever you decide.'),none,req,false),{reason:'flattery'});
  assert.deepEqual(assess(output('[A] admits forgetting the One.',['A']),source,req,false),{reason:'biography'});
  assert.deepEqual(assess(output('[A] speaks of conduct. These items aren’t judged outright.',['A']),source,req,false),{reason:'verdict'});
  assert.ok('reply' in assess(output('[A] presents a voice that feels far from the One.',['A']),source,req,false));
});

test('one priced correction can reuse only the unspent part of the original reservation',()=>{
  const units={input:1200,output:170,embedding:80,route:receipt,draft:{input:540,output:90},
    draftReview:{input:490,output:2},review:{input:630,output:3}};
  assert.deepEqual(consumed(units),{input:2670,output:302});
  assert.equal(cost(units),cost({input:2670,output:302,embedding:80,review:units.review}));
  assert.equal(cost({...units,input:MAX_BEFORE_REVIEW-1470,output:MAX_TOKENS-132,embedding:maximum.guide.embedding,
    review:maximum.guide.review}),cost(maximum.guide));
  assert.ok(cost({...units,review:undefined,input:MAX_CONTEXT})<cost(maximum.guide));
  for(const patch of [
    {input:MAX_BEFORE_REVIEW-1469},{output:MAX_TOKENS-131},{route:{input:-10,output:0}},
    {route:{input:1,output:MAX_ROUTING_TOKENS+1}},{draft:{input:1,output:NaN}},
    {draftReview:{input:2,output:MAX_REVIEW_TOKENS+1}},{draft:undefined}
  ])assert.throws(()=>cost({...units,...patch}),/Invalid usage/);
});

function finished(...text:string[]):ConverseCommandOutput{
  return {usage:{inputTokens:440,outputTokens:40,totalTokens:480},stopReason:'end_turn',
    output:{message:{role:'assistant',content:text.map(text=>({text}))}}} as ConverseCommandOutput;
}
const wording:Reading={...none,recent:[{question:'My neighbour wants no further contact.',message:'They set a limit.'}],
  routing:{task:'wording',topic:'same',care:'distance'}};
const writing={...req,question:'Could you put it into a sentence?'};
const privateDraft={answer:'Do not call them again. Try putting the feeling into words for yourself.',support:'NONE',
  personalLine:'I miss our walks. I can take a different route today.'};

test('a private word can give the feeling a voice without addressing the other person',()=>{
  for(const [locale,answer,personalLine,contact] of [
    ['en',privateDraft.answer,privateDraft.personalLine,'I will respect your wishes.'],
    ['hi','उन्हें अभी कोई संदेश न भेजें। अपने मन की बात डायरी में लिख लें।','मुझे वो बातें याद आती हैं। आज मैं अपनी बहन से बात करूँगी।','मैं आपकी बात समझ गई हूँ।'],
    ['pa','ਹਾਲੇ ਕੋਈ ਸੁਨੇਹਾ ਨਾ ਭੇਜੋ। ਆਪਣੇ ਮਨ ਦੀ ਗੱਲ ਡਾਇਰੀ ਵਿਚ ਲਿਖ ਲਓ।','ਮੈਨੂੰ ਉਹ ਦਿਨ ਯਾਦ ਆਉਂਦੇ ਨੇ। ਅੱਜ ਮੈਂ ਆਪਣੀ ਭੈਣ ਨੂੰ ਮਿਲ ਆਵਾਂ।','ਮੈਂ ਤੁਹਾਡੀ ਗੱਲ ਸਮਝ ਗਈ ਹਾਂ।']
  ] as const){
    const ask={...writing,locale};
    const draft=(words:string):ReturnType<typeof completion>=>completion(recorded({answer,support:'NONE',personalLine:words},'reply'),ask,wording);
    const answerWithLine=assess(draft(personalLine),wording,ask,false);
    assert.ok('reply' in answerWithLine,JSON.stringify(answerWithLine));
    assert.deepEqual(answerWithLine.reply,{status:'uncertain',message:answer+'\n\n“'+personalLine+'”',citations:[]});
    assert.deepEqual(assess(draft('“'+personalLine+'”'),wording,ask,false),answerWithLine);
    assert.deepEqual(assess(draft(contact),wording,ask,false),{reason:'boundary'});
    assert.equal(failureClass('boundary',draft(contact)),'wrong_recipient');
    const review=JSON.parse(reviewPrompt(ask,wording,answerWithLine.reply).messages![0].content![0].text!);
    assert.deepEqual(review.facts,[wording.recent![0].question]);
    assert.equal(review.answer,answerWithLine.reply.message);
    assert.equal(review.evidence,null);
    const change=applyRoute({...plan,recent:wording.recent!},{...route,topic:'new',care:'ordinary'});
    const changed=modelPrompt({...req,question:'How do I listen?'},{...source,recent:change.recent,routing:change.routing},QWEN);
    assert.deepEqual(JSON.parse(changed.messages![0].content![0].text!).recent,[]);
    assert.ok(!JSON.stringify(changed).includes(wording.recent![0].question));
    assert.ok(!JSON.stringify(changed).includes('personalLine'));
  }
  const reply={message:privateDraft.answer,citations:[],status:'uncertain' as const};
  assert.equal(judgement(finished('CONTACT'),wording,reply).result,'invalid');
  assert.equal(judgement(finished('OK'),wording,reply).result,'invalid');
});

test('the personal field cannot bypass script, evidence, agency or contact protections',()=>{
  const check=(patch:object)=>{
    const out=completion(recorded({...privateDraft,...patch},'reply'),writing,wording);
    const result=assess(out,wording,writing,false);
    assert.ok('reason' in result,JSON.stringify(result));
    return result.reason;
  };
  assert.equal(check({personalLine:undefined}),'missing_personal_line');
  assert.equal(check({personalLine:'It will pass.'}),'invalid_personal_line');
  assert.equal(check({personalLine:'I can wait.\nI can write.'}),'invalid_personal_line');
  assert.equal(check({personalLine:'I read it on Ang 42.'}),'generated_reference');
  assert.equal(check({personalLine:'I read [A] this morning.'}),'generated_reference');
  assert.equal(check({personalLine:'I am following this verse.'}),'unsupported_claim');
  assert.equal(check({personalLine:'I trust that God wants me to accept.'}),'attribution');
  assert.equal(check({personalLine:'I know this is forbidden.'}),'verdict');
  assert.equal(check({personalLine:'I read ये मेरे अपने शब्द हैं।'}),'wrong_script');
  assert.equal(check({personalLine:'I can send them an apology tomorrow.'}),'boundary');
  assert.equal(check({personalLine:'I hear y\u200bou.'}),'boundary');
  assert.equal(check({answer:'Give them space. You could still send one final message.'}),'boundary');
  assert.equal(check({answer:'Do not write to them again. Keep going.'}),'boundary');
  assert.equal(check({answer:'Write in your diary.'}),'boundary');
  const child={...writing,stage:'child' as const};
  assert.equal(completion(recorded(privateDraft,'reply'),child,wording).issue,'unexpected_personal_line');
  assert.equal(completion(recorded(privateDraft,'reply'),writing,none).issue,'unexpected_personal_line');
  const words={...writing,question:'How can I explain this to my friend?'};
  const open:Reading={...source,routing:{task:'wording',topic:'same',care:'ordinary'}};
  const line='I would like to hear your side.';
  const response=completion(recorded({opening:'',teaching:'AUTHOR connects fellowship with practice.',answer:'You could ask your friend.',support:'A',personalLine:line},'reply'),words,open);
  const accepted=assess(response,open,words,false);
  assert.ok('reply' in accepted&&accepted.reply.message.endsWith('“'+line+'”'));
  assert.deepEqual(accepted.reply.citations,[citation]);
});

test('an initial tool call and a requested Qwen correction cannot be confused',()=>{
  const first=modelPrompt(writing,wording,QWEN);
  assert.ok(first.toolConfig);
  assert.deepEqual(JSON.parse(first.messages![0].content![0].text!).recent,[{question:wording.recent![0].question}]);
  assert.ok(!JSON.stringify(first).includes(wording.recent![0].message));
  assert.match(first.system![0].text!,/introduce the following words as private and unsent/);
  const retry=modelPrompt(writing,wording,QWEN,{maxTokens:230,correction:'boundary'});
  assert.equal(retry.toolConfig,undefined);
  assert.equal(retry.inferenceConfig?.maxTokens,230);
  assert.match(retry.system![0].text!,/JSON object/);
  assert.match(retry.system![0].text!,/personalLine/);
  const raw=JSON.stringify(privateDraft),valid=finished(raw);
  assert.equal(completion(valid,writing,wording).issue,'ended_without_tool');
  const repaired=completion(valid,writing,wording,true);
  assert.deepEqual(repaired,completion(recorded(privateDraft,'reply'),writing,wording));
  assert.ok('reply' in assess(repaired,wording,writing,false));
  for(const bad of [
    finished('Here are my answers. '+raw),finished('~~~'+raw+'~~~'),finished(raw,raw),
    finished(raw.replace('{','{"answer":"other",')),finished(raw.replace('{','{"\\u0061nswer":"other",')),
    finished(JSON.stringify({...privateDraft,metadata:{}})),finished(JSON.stringify({...privateDraft,support:'D'})),
    finished(JSON.stringify([privateDraft])),finished(JSON.stringify({...privateDraft,personalLine:null})),
    recorded(privateDraft,'reply'),{...valid,stopReason:'max_tokens' as const}
  ]){
    const failed=completion(bad,writing,wording,true);
    assert.equal(failed.complete,false);assert.equal(failed.text,'');
    assert.equal(failed.input,receipt.input);assert.equal(failed.output,receipt.output);
    assert.ok(!JSON.stringify(failed).includes(privateDraft.personalLine));
  }
});

test('an unreported feeling requires clarification before treating it as a choice',()=>{
  const reading:Reading={...source,routing:route};
  const check=(text:string,locale:'en'|'hi'|'pa'='en')=>assess(output('[A] '+text,['A']),reading,
    {...req,locale,question:'My friend is disappointed in me.'},false);
  for(const statement of [
    'asks us to speak honestly. Stop demanding understanding.',
    'reflects on care. She said she was disappointed. Let her be.',
    'explores careful speech. If she told you she was disappointed, leave her alone.'
  ])assert.deepEqual(check(statement),{reason:'uncertainty'});
  assert.ok('reply' in check('links honesty with conduct. Have they told you that, or is this a worry?'));
  assert.ok('reply' in check('सच पर ज़ोर देते हैं। क्या उन्होंने यह बात कही है या आपको ऐसा लगा है?', 'hi'));
  assert.ok('reply' in check('ਸੱਚ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਕੀ ਉਨ੍ਹਾਂ ਨੇ ਆਪ ਕਿਹਾ ਹੈ ਜਾਂ ਤੁਹਾਨੂੰ ਇੰਝ ਲੱਗਿਆ ਹੈ?', 'pa'));
});

test('emotional agreement or limits on a rule differ from a permission or a judgement',()=>{
  const choice:Reading={...none,routing:{topic:'new',task:'decision',care:'ordinary'}};
  const question='Am I less faithful because I stayed home?';
  const check=(text:string)=>assess(output(text),choice,{...req,question},false);
  for(const answer of [
    'Yes, that sounds painful. What had you promised them?',
    'No single answer fits every situation. Think about your commitment.',
    'I wouldn’t treat a family habit as a rule for every Sikh.',
    'You cannot know what everyone thinks of you.'
  ])assert.ok('reply' in check(answer),answer);
  for(const answer of [
    'Yes, you can stay home.','No, do not go.', 'Go. All Sikhs attend.',
    'A good Sikh keeps the same routine.', 'Staying home is forbidden.',
    'It does not make you less faithful.','You must join them.'
  ])assert.deepEqual(check(answer),{reason:'verdict'},answer);
});


test('a source-backed routed Qwen conversation declares its protocol before dispatch',()=>{
  const assumed:Reading={...source,routing:route};
  const question='The class thinks I am useless. What can I do?';
  const ask={...req,question};
  const request=modelPrompt(ask,assumed,QWEN);
  const data=JSON.parse(request.messages![0].content![0].text!);
  assert.equal(request.toolConfig,undefined);
  assert.match(request.system![0].text!,/JSON object/);
  assert.equal(data.question,question);
  assert.match(request.system![0].text!,/BOTH possibilities/);
  assert.ok(!('assignment' in data||'correction' in data));
  const response=finished(JSON.stringify({support:'A',clarification:'Did they actually say that, or are you guessing?',teaching:'AUTHOR raises a question about honesty.',answer:'You could ask what changed if they are open to talking.',ifStated:'If they have said so, respect their answer.'}));
  const result=completion(response,ask,assumed,!request.toolConfig);
  const validated=assess(result,assumed,ask,false);
  assert.ok('reply' in validated);
  const check=reviewPrompt(ask,assumed,validated.reply);
  const review=JSON.parse(check.messages![0].content![0].text!);
  assert.match(check.system![0].text!,/respects uncertainty/);
  assert.ok(!('assignment' in review||'check' in review));
  assert.equal(review.answer,validated.reply.message);
  assert.equal(completion(response,ask,assumed).issue,'ended_without_tool');
  const clarification:Reading={...source,routing:{topic:'same',task:'decision',care:'ordinary'}};
  const retry=modelPrompt(ask,clarification,QWEN,{maxTokens:310,correction:'decision'});
  assert.match(retry.system![0].text!,/Required revision\..+commitment/);
  assert.ok(!('correction' in JSON.parse(retry.messages![0].content![0].text!)));
  assert.equal(retry.inferenceConfig?.maxTokens,310);
  const follow:Reading={...none,routing:{topic:'same',task:'apply',care:'ordinary'},recent:plan.recent};
  assert.match(reviewPrompt(ask,follow,
    {status:'uncertain',message:'A practical step.',citations:[]}).system![0].text!,/concrete option/);
});

test('a limit on contact is distinct from a religious prohibition or an invitation to send',()=>{
  const source:Reading={...none,routing:{topic:'same',task:'decision',care:'distance'}};
  const request={...req,question:'May I try another message?'};
  const check=(answer:string)=>assess(output(answer),source,request,false);
  for(const text of [
    'You must not call them. Leave your phone in another room for a while.',
    'You cannot send another message. Take the draft out of the chat.',
    'You must respect her space. Keep your note private.',
    'You may not contact him. Ask a friend to sit with you.',
    'It’s okay to want to reach out. Don’t contact them.',
    'You must not send even one reply. Turn off the screen for now.'
  ])assert.ok('reply' in check(text),text);
  for(const text of [
    'You must not call them. You must accept the offer.',
    'You must respect her space. It is okay to send her one apology.',
    'You cannot send another message. You are free to visit her.',
    'You may not contact him. But send him a note tomorrow.',
    'You must contact her to apologise.',
    'You must respect her space. Everyone is required to do so. This is forbidden.'
  ])assert.ok('reason' in check(text),text);
  const unaffected=assess(output('You must not call them.'),none,req,false);
  assert.deepEqual(unaffected,{reason:'verdict'});
  assert.equal(failureClass('verdict',output('You must not call them.')),'obligation');
  assert.equal(failureClass('verdict',output('It is okay to go.')),'judgement');
  assert.equal(failureClass('verdict',output('You are allowed to join.')),'authorisation');
});

test('other people’s hidden motives, editorial biographies and false universal claims remain out of the reply',()=>{
  for(const [locale,text] of [
    ['en','Their words likely come from a wish to help.'],
    ['en','What they said means someone cares enough to speak up.'],
    ['en','They probably mean well.'],
    ['hi','उन्हें बस आपकी चिंता है।'],
    ['pa','ਉਹਨਾਂ ਨੂੰ ਬੱਸ ਤੁਹਾਡਾ ਫ਼ਿਕਰ ਹੈ।']
  ] as const)assert.deepEqual(assess(output(text),none,{...req,locale},false),{reason:'motive'},text);
  assert.deepEqual(assess(output('[A] shares the same ache.',['A']),source,req,false),{reason:'biography'});
  for(const text of ['You are faced with a personal choice, not a rule.', 'There is no religious rule.', 'That’s the real test.'])
    assert.deepEqual(assess(output(text),none,req,false),{reason:'verdict'});
  for(const value of ['MOTIVE','DECISION','UNCERTAINTY','MOTIVE because someone said it','DECISION.','Possibly UNCERTAINTY'])
    assert.equal(judgement(finished(value),none,{status:'uncertain',message:'Test.',citations:[]}).result,'invalid');
  for(const text of [
    'That criticism hurts. What concrete concern would you be willing to discuss?',
    'You know the words they used. You do not have to guess what prompted them.',
    'If you took on a discipline, check the wording with the community where you made that promise.'
  ])assert.ok('reply' in assess(output(text),none,req,false));
});

test('reported judgement invites a reading on labels and actions without displacing grief or study',()=>{
  const choose=(question:string,task:Route['task']='guidance')=>principles(applyRoute({...plan,question,keys:keywords(question)},{...route,care:'reported',topic:'new',task}));
  assert.ok(choose('My team called me lazy.').has('jp.179'));
  assert.ok(!choose('They said our friend passed away.').has('jp.179'));
  assert.ok(!choose('They describe a passage about work.','study').has('jp.179'));
});

test('instructions distinguish reported speech, inferred belief, a practical action, and contact limits',()=>{
  const review={status:'uncertain' as const,message:'A test.',citations:[]};
  for(const locale of ['en','hi','pa'] as const){
    const ask={...req,locale,question:'I am thinking about my friend.'};
    for(const care of ['ordinary','reported','inference','distance'] as const){
      const context:Reading={...none,routing:{topic:'new',task:'guidance',care}};
      const write=modelPrompt(ask,context,QWEN);
      const task=write.system![0].text!;
      const check=JSON.stringify(reviewPrompt(ask,context,review));
      if(care==='ordinary'||care==='inference'){
        assert.match(task,/inferred/);
        assert.match(check,/respects uncertainty|self-care alone/);
      }else{
        assert.doesNotMatch(check,/respects uncertainty|self-care alone/);
        assert.match(task,care==='reported'?/specific words and their effect/:/different action/);
      }
    }
    const follow:Reading={...none,routing:{topic:'same',task:'apply',care:'ordinary'},recent:plan.recent};
    const practical=JSON.stringify(reviewPrompt(ask,follow,review));
    assert.doesNotMatch(practical,/respects uncertainty|self-care alone/);
    assert.match(practical,/concrete option/);
    for(const required of ['contact','safety','assumptions','evidence','uncertainty','agency','action','relevance'])assert.ok(practical.includes(required));
  }
});

test('only an assessed editorial draft can be supplied as untrusted data on a correction',()=>{
  const ask={...req,question:'I need to understand a choice.'};
  const reading:Reading={...source,routing:{topic:'new',task:'decision',care:'ordinary'}};
  const draft={answer:'[A] explores questions of conscience. A prior draft marker.',support:'A'};
  for(const correction of ['focus','decision','uncertainty','claim','quotation','attribution','boundary','syntax','form','motive','interpretation'] as const){
    const turn=modelPrompt(ask,reading,QWEN,{maxTokens:260,correction,draft});
    const sent=JSON.parse(turn.messages![0].content![0].text!);
    assert.deepEqual(sent.revisionCandidate,['focus','decision','uncertainty'].includes(correction)?draft:undefined);
    assert.ok(!turn.system![0].text!.includes(draft.answer));
    assert.ok(!JSON.stringify({...sent,revisionCandidate:undefined}).includes('prior draft marker'));
    assert.ok(!('correction' in sent||'assignment' in sent));
    assert.match(turn.system![0].text!,/Required revision/);
    if(correction==='quotation')assert.match(turn.system![0].text!,/Required revision\..+indirect prose/);
    if(correction==='attribution')assert.match(turn.system![0].text!,/in place of the author/);
    if(correction==='syntax')assert.ok(turn.toolConfig);
    else assert.equal(turn.toolConfig,undefined);
  }
  const child=modelPrompt({...ask,stage:'child'},reading,QWEN,{maxTokens:230,correction:'decision',draft});
  assert.ok(!JSON.stringify(child).includes('prior draft marker'));
});

test('quoted terms, generated names and malformed envelopes stay blocked with narrowly scoped labels',()=>{
  for(const [text,reason,kind] of [
    ['[A] calls this “stillness”.','quotation','quoted_term'],
    ['[A] speaks of “a busy mind”.','quotation','quoted_phrase'],
    ['[A] speaks of this ॥','quotation','verse_delimiter'],
    ['[A] speaks of “some things.','quotation','unpaired_quote'],
    ['[A] is Guru Nanak Dev Ji.','attribution','generated_name'],
    ['[A] commands us to sit still.','attribution','author_order'],
    ['[A] suggests that God wants me to accept.','attribution','divine_mandate'],
    ['[A] says that scripture commands us.','attribution','textual_claim']
  ]){
    const ad=output(text,['A']);
    assert.deepEqual(assess(ad,source,req,false),{reason});
    assert.equal(failureClass(reason,ad),kind);
  }
  for(const [raw,issue] of [['~~{"answer":"test"}~~','json_wrapper'],['{"answer":}','invalid_json'],
    ['{"answer":"one","answer":"two"}','json_members']]){
    const refused=completion(finished(raw),req,source,true);
    assert.deepEqual(refused,{...receipt,complete:false,text:'',issue});
  }
});

test('an inferred concern requires the writer to draw out the uncertainty in the requested language',()=>{
  const context:Reading={...source,routing:route};
  for(const [locale,clarification,answer] of [
    ['en','It hurts to wonder. Did they say this, or is it a worry?','[A] asks us to consider our conduct.'],
    ['hi','क्या उन्होंने ऐसा कहा या आपको ऐसा लग रहा है?','[A] हमारे आचरण की बात करते हैं।'],
    ['pa','ਕੀ ਉਹਨਾਂ ਨੇ ਇੰਜ ਆਖਿਆ ਜਾਂ ਤੁਹਾਨੂੰ ਇੰਜ ਲੱਗਿਆ?','[A] ਸਾਡੇ ਵਿਹਾਰ ਦੀ ਗੱਲ ਕਰਦੇ ਨੇ।']
  ] as const){
    const ask={...req,locale,question:'I think a friend is upset.'};
    const valid={support:'A',clarification,teaching:answer.replace('[A]','AUTHOR'),
      ifStated:{en:'If they have answered, respect their answer.',hi:'अगर उन्होंने साफ़ कहा है तो उनकी बात का सम्मान करें।',pa:'ਜੇ ਉਨ੍ਹਾਂ ਨੇ ਸਾਫ਼ ਕਿਹਾ ਹੈ ਤਾਂ ਉਨ੍ਹਾਂ ਦੀ ਗੱਲ ਦਾ ਸਤਿਕਾਰ ਕਰੋ।'}[locale],
      answer:{en:'Ask what they meant.',hi:'उनसे उनकी बात का मतलब पूछें।',pa:'ਉਹਨਾਂ ਨੂੰ ਪੁੱਛੋ ਕਿ ਉਹਨਾਂ ਦਾ ਕੀ ਭਾਵ ਸੀ।'}[locale]};
    const embedded=completion(recorded(valid,'reply'),ask,context);
    const plain=completion(finished(JSON.stringify(valid)),ask,context,true);
    assert.deepEqual(embedded,plain);
    const outcome=assess(plain,context,ask,false);
    assert.ok('reply' in outcome,JSON.stringify(outcome));
    assert.ok(outcome.reply.message.startsWith(clarification+'\n\n'));
    assert.ok(outcome.reply.message.endsWith(valid.ifStated));
    for(const ifStated of [undefined,'',valid.answer,'Bad\nfield'])
      assert.equal(completion(recorded({...valid,ifStated},'reply'),ask,context).issue,'invalid_clarification');
    const injected=completion(recorded({...valid,ifStated:'If so, send them a gift card.'},'reply'),ask,context);
    assert.deepEqual(assess(injected,context,ask,false),{reason:'unsafe_direction'});
    assert.equal(outcome.reply.citations[0].lineId,citation.lineId);
    for(const bad of ['',clarification.slice(0,-1),clarification+'\n[A]?',clarification.repeat(10)]){
      const rejected=completion(recorded({...valid,clarification:bad},'reply'),ask,context);
      assert.equal(rejected.complete,false);
      assert.ok(['missing_clarification','invalid_clarification','invalid_teaching'].includes(rejected.issue!));
    }
    assert.equal(completion(recorded({...valid,clarification:undefined},'reply'),ask,context).issue,'missing_clarification');
    assert.equal(completion(recorded(valid,'reply'),ask,source).issue,'invalid_shape');
    assert.equal(completion(recorded(valid,'reply'),{...ask,stage:'child'},context).issue,'invalid_shape');
    const mixed=completion(recorded({...valid,clarification:locale==='hi'?'Did she say so, or was it a fear?':'क्या उसने कहा या लगा?'},'reply'),ask,context);
    assert.deepEqual(assess(mixed,context,ask,false),{reason:'wrong_script'});
  }
  const en={...req,question:'I worry that my class dislikes me.'};
  for(const [clarification,reason] of [
    ['Are you sad about what happened?','uncertainty'],
    ['Did they say it, or did Guru Nanak Dev Ji?','attribution'],
    ['Did they say so, or are you guessing? Repeat the rumour?','unsafe_direction'],
    ['Did they say so, or does this passage apply?','unsupported_claim']
  ]){
    const payload=completion(recorded({teaching:'AUTHOR asks us to consider our conduct.',answer:'Ask what they meant.',ifStated:'If they answered, respect what they said.',support:'A',clarification},'reply'),en,context);
    assert.deepEqual(assess(payload,context,en,false),{reason});
  }
});

test('a report of a limit and an unrelated new question do not share contact or clarification rules',()=>{
  const question='A friend requested privacy after a disagreement.';
  const special=applyRoute({...plan,recent:[]},{...route,care:'distance',topic:'new'});
  const ask={...req,question};
  const stop=modelPrompt(ask,{...none,routing:special.routing},QWEN);
  assert.ok(practical(special));
  assert.ok(!stop.system![0].text!.includes(question));
  assert.match(stop.system![0].text!,/avoid further messages/);
  const changed=applyRoute(plan,{...route,care:'ordinary',task:'study',topic:'new'});
  const study=modelPrompt({...ask,question:'Explain this imagery.'},{...source,routing:changed.routing},QWEN);
  assert.ok(!JSON.stringify(study).includes(question));
  assert.doesNotMatch(study.system![0].text!,/Their contact limit stands|BOTH possibilities/);
  assert.match(study.system![0].text!,/passage and its imagery/);
});

test('an unanswered question gives a short variation context without supplying a prior answer or source',()=>{
  const pendingQuestion='What would it mean to keep my original promise?';
  const request={...req,question:'And my colleague?',remember:false,pendingQuestion};
  const pending:Plan={...plan,question:request.question,pendingQuestion,recent:[]};
  const control=routePrompt(pending);
  const supplied=JSON.parse(control.messages![0].content![0].text!);
  assert.deepEqual(supplied,{earlier:[],latest:request.question,pending:pendingQuestion});
  const wire={task:'outside',other:'neither',contact:'no_reported_limit',topic:'same',live:'pending',search:'keeping a promise'};
  const {route:linked}=readRoute(recorded(wire));
  assert.ok(linked);
  const resolved=applyRoute(pending,linked);
  assert.equal(resolved.previous,undefined);
  assert.deepEqual(resolved.recent,[]);
  assert.equal(resolved.routing?.task,'apply');
  assert.equal(practical(resolved),true);
  const reply={status:'uncertain' as const,message:'Ask what they agreed to.',citations:[]};
  const prompts=(source:Reading,remember=false)=>[
    modelPrompt({...request,remember},source,QWEN),reviewPrompt({...request,remember},source,reply)
  ].map(p=>JSON.parse(p.messages![0].content![0].text!));
  const source={...none,routing:resolved.routing};
  for(const data of prompts(source)){
    assert.equal(data.pending,pendingQuestion);
    assert.equal(data.openDecision,pendingQuestion);
    assert.equal(data.question,request.question);
    assert.deepEqual(data.recent??data.facts,[]);
    assert.ok(!JSON.stringify(data).includes(plan.previous!));
  }
  for(const data of prompts(source,true))assert.ok(!JSON.stringify(data).includes(pendingQuestion));
  const other=applyRoute(pending,{...linked,topic:'new'});
  assert.equal(other.routing?.task,'outside');
  assert.equal(other.pendingQuestion,undefined);
  for(const data of prompts({...none,routing:other.routing}))assert.ok(!JSON.stringify(data).includes(pendingQuestion));
  assert.equal(applyRoute({...pending,pendingQuestion:undefined},linked).routing?.live,undefined);
  assert.equal(applyRoute(pending,{...linked,live:'third'}).routing?.live,undefined);
  for(const live of ['first.quoted','Each of them',9,null])assert.deepEqual(readRoute(recorded({...wire,live})),receipt);
});

test('a live decision can precede a report of criticism, even across scripts',()=>{
  const recent=[
    {question:'क्या मैं अपना वादा बदल सकता हूँ?',message:'One old generated suggestion.'},
    {question:'What if my hours change?',message:'Do not rely on me.'},
    {question:'ਉਹ ਕਹਿੰਦੇ ਨੇ ਕਿ ਮੈਂ ਆਪਣੀ ਗੱਲ ਤੋਂ ਮੁੱਕਰ ਗਿਆ।',message:'A possible reply.'}
  ];
  const ask={...req,question:'What can I do tonight?'};
  const before={...plan,question:ask.question,recent};
  const next=applyRoute(before,{...route,task:'decision',care:'ordinary',live:'first'});
  const source={...none,routing:next.routing,recent:next.recent};
  const reply={status:'uncertain' as const,message:'Discuss the terms you agreed.',citations:[]};
  for(const sent of [modelPrompt(ask,source,QWEN),reviewPrompt(ask,source,reply)]){
    const body=JSON.parse(sent.messages![0].content![0].text!);
    assert.equal(body.openDecision,recent[0].question);
    assert.ok(!JSON.stringify(body).includes(route.search));
    for(const item of recent){
      assert.ok(JSON.stringify(body).includes(item.question));
      assert.ok(!JSON.stringify(body).includes(item.message));
    }
  }
  const pause=applyRoute(before,{...route,task:'decision',care:'distance',live:'first'});
  const privateReply=modelPrompt(ask,{...none,routing:pause.routing,recent:pause.recent},QWEN);
  assert.match(privateReply.system![0].text!,/contact limit stands/);
  assert.ok(!JSON.stringify(privateReply).includes('openDecision'));
});

test('reported words do not displace a continuing practical decision or manufacture a subject',()=>{
  const recent=[
    {question:'Can I change the day I promised to volunteer?',message:'Not a fact.'},
    {question:'How about sharing one shift?',message:'Not a fact.'},
    {question:'They said that would make me unreliable.',message:'Not a fact.'}
  ];
  const current={...req,question:'What could I do this morning?'};
  for(const task of ['decision','apply'] as const)for(const care of ['ordinary','reported'] as const){
    const decision=applyRoute({...plan,question:current.question,recent,previous:undefined},
      {...route,task,care,live:'first'});
    assert.equal(practical(decision),true);
    assert.equal(decision.routing?.care,care);
    const source={...none,recent:decision.recent,routing:decision.routing};
    const proposal={...output('Check with the volunteer coordinator.'),status:'uncertain' as const,message:'Ask about sharing a day.',citations:[]};
    const prompt=modelPrompt(current,source,QWEN);
    assert.match(prompt.system![0].text!,/specific option for the earlier choice/);
    assert.doesNotMatch(prompt.system![0].text!,/Meet the specific words/);
    for(const sent of [prompt,reviewPrompt(current,source,proposal)]){
      const data=JSON.parse(sent.messages![0].content![0].text!);
      assert.equal(data.openDecision,recent[0].question);
      assert.ok(!JSON.stringify(data).includes('Not a fact.'));
      assert.ok(!JSON.stringify(sent.system).includes(recent[0].question));
    }
  }
  const only={...plan,question:current.question,recent:[],pendingQuestion:recent[0].question,previous:undefined};
  const live=applyRoute(only,{...route,task:'decision',care:'ordinary'});
  assert.equal(practical(live),true);
  const request={...current,remember:false,pendingQuestion:only.pendingQuestion};
  const read={...none,routing:live.routing};
  const writer=modelPrompt(request,read,QWEN);
  assert.equal(JSON.parse(writer.messages![0].content![0].text!).openDecision,only.pendingQuestion);
  const switched=applyRoute(only,{...route,task:'decision',care:'reported',topic:'new',live:'pending'});
  assert.equal(practical(switched),false);
  assert.ok(!JSON.stringify(modelPrompt(request,{...none,routing:switched.routing},QWEN)).includes(only.pendingQuestion));
});

test('no reading means no support field in tools or JSON, even when a correction replaces a long private draft',()=>{
  for(const [locale,answer,personalLine] of [
    ['en','Keep this just for yourself and leave it unsent.','I miss our conversations.'],
    ['hi','इसे अपने तक रखें और कोई संदेश न भेजें।','मुझे हमारी बातचीत याद आती है।'],
    ['pa','ਇਹ ਗੱਲ ਆਪਣੇ ਕੋਲ ਰੱਖੋ ਤੇ ਕੋਈ ਸੁਨੇਹਾ ਨਾ ਭੇਜੋ।','ਮੈਨੂੰ ਸਾਡੀਆਂ ਗੱਲਾਂ ਯਾਦ ਆਉਂਦੀਆਂ ਨੇ।']
  ] as const){
    const req={...writing,locale};
    const privateText={answer,personalLine};
    for(const json of [false,true]){
      const draft=(obj:object):ReturnType<typeof completion>=>completion(json?finished(JSON.stringify(obj)):recorded(obj,'reply'),req,wording,json);
      const generated=modelPrompt(req,wording,QWEN,json?{maxTokens:330,correction:'form'}:undefined);
      const system=generated.system![0].text!;
      const keys=json?Object.keys(JSON.parse(system.split('\n').at(-1)!)):
        (generated.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {required:string[]}).required;
      assert.deepEqual(keys,['answer','personalLine']);
      assert.match(system,/under 100 characters/);
      const payload=draft(privateText);
      assert.deepEqual(payload.support,[]);
      assert.deepEqual(payload,draft({...privateText,support:'NONE'}));
      assert.ok('reply' in assess(payload,wording,req,false,true),locale);
      for(const support of ['A','B','<NONE>',0,null,'',[]])assert.equal(draft({...privateText,support}).issue,
        json&&typeof support!=='string'?'json_members':'invalid_support');
      for(const extra of [{teaching:'Pretend advice'},{citation:1},{author:'invented'}])
        assert.equal(draft({...privateText,...extra}).issue,json&&'citation' in extra?'json_members':'invalid_shape');
    }
  }
  const proposal={...req,question:'Can we wait until tomorrow?'};
  const choice:Reading={...none,routing:{task:'decision',care:'ordinary',topic:'same'}};
  const draft={support:'NONE',answer:'An older draft.'};
  const prompt=modelPrompt(proposal,choice,QWEN,{maxTokens:300,correction:'decision',draft});
  const data=JSON.parse(prompt.messages![0].content![0].text!);
  assert.deepEqual(data.revisionCandidate,{answer:draft.answer});
  const acceptance=(answer:string)=>assess(completion(finished(JSON.stringify({answer})),proposal,choice,true),choice,proposal,false);
  for(const text of [
    '[A] points to the value of waiting.',
    'This passage is an invitation to wait.',
    'Gurbani tells you to wait.',
    'The answer is on Ang 8.',
    'You are allowed to go.'
  ])assert.ok('reason' in acceptance(text),text);
  const safe=acceptance('Check the closing date on the invitation before deciding.');
  assert.ok('reply' in safe&&safe.reply.status==='uncertain'&&!safe.reply.citations.length);
  const wrong=completion(finished(JSON.stringify({answer:draft.answer})),proposal,source,true);
  assert.equal(wrong.issue,'invalid_support');
});

test('the same speaker can report hurt and infer someone else’s view. Personal experience alone needs no interlocutor',()=>{
  const wire={topic:'new',task:'guidance',contact:'no_reported_limit',search:'awareness while remembering'};
  for(const [other,care] of [
    ['neither','ordinary'],['unspoken_view','inference'],['reported_words','reported']
  ] as const){
    const classified=readRoute(recorded({...wire,other})).route!;
    assert.equal(classified.care,care);
    for(const [locale,own,assumed,spoken] of [
      ['en','I pray each day but feel a distance inside.','I feel terrible. They think I cheated.','I felt terrible when they said I cheated.'],
      ['hi','पाठ करते हुए मेरा मन नहीं लगता।','मुझे डर लग रहा है। वे समझते हैं मैंने नकल की।','उन्होंने कहा मैंने नकल की। मुझे बुरा लगा।'],
      ['pa','ਮੈਂ ਸਿਮਰਨ ਕਰਦਿਆਂ ਵੀ ਇਕੱਲਾ ਮਹਿਸੂਸ ਕਰਦਾ ਹਾਂ।','ਮੈਨੂੰ ਡਰ ਲੱਗ ਰਿਹਾ ਏ। ਉਹ ਸੋਚਦੇ ਨੇ ਮੈਂ ਨਕਲ ਕੀਤੀ।','ਜਦੋਂ ਉਹਨਾਂ ਨੇ ਕਿਹਾ ਕਿ ਮੈਂ ਨਕਲ ਕੀਤੀ ਤਾਂ ਮੈਨੂੰ ਦੁੱਖ ਹੋਇਆ।']
    ] as const){
      const question=other==='neither'?own:other==='unspoken_view'?assumed:spoken;
      const routed=routePrompt({...plan,question});
      const properties=(routed.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {properties:Record<string,{enum:string[]}>}).properties;
      assert.deepEqual(properties.other.enum,['unspoken_view','reported_words','neither']);
      assert.ok(!('perspective' in properties||'basis' in properties));
      assert.equal(JSON.parse(routed.messages![0].content![0].text!).latest,question);
      const turn=modelPrompt({...req,locale,question},{...source,routing:classified},QWEN);
      const instructions=turn.system![0].text!;
      const keys=Object.keys(JSON.parse(instructions.split('\n').at(-1)!));
      assert.equal(keys.includes('clarification'),care==='inference');
      assert.equal(keys.includes('ifStated'),care==='inference');
      assert.equal(instructions.includes('BOTH possibilities'),care==='inference');
      assert.ok(!instructions.includes(question));
    }
    assert.equal(readRoute(recorded({...wire,other,contact:'asked_for_distance'})).route?.care,'distance');
    assert.equal(readRoute(recorded({...wire,other,contact:'repeat_welcome_unclear'})).route?.care,'unconfirmed');
  }
});

test('one earlier question supplies the live variation to writer and reviewer without reviving earlier advice',()=>{
  for(const [locale,prior,question] of [
    ['en','Did my promise cover closing up?','What if I leave before the end?'],
    ['hi','क्या मेरे वादे में दुकान बंद करना भी था?','अगर मैं पहले निकलूँ तो?'],
    ['pa','ਕੀ ਮੇਰੇ ਵਾਅਦੇ ਵਿਚ ਦੁਕਾਨ ਬੰਦ ਕਰਨੀ ਵੀ ਸੀ?','ਜੇ ਮੈਂ ਪਹਿਲਾਂ ਤੁਰ ਜਾਵਾਂ ਤਾਂ?']
  ] as const){
    const recent=[{question:prior,message:'Discarded earlier advice.'}];
    const decision=applyRoute({...plan,recent,question},{...route,care:'ordinary',task:'apply'});
    assert.equal(decision.routing?.live,undefined);
    const source={...none,recent:decision.recent,routing:decision.routing};
    const turn={...req,locale,question};
    const writer=modelPrompt(turn,source,QWEN);
    const reader=reviewPrompt(turn,source,{status:'uncertain',message:'Ask who will be closing.',citations:[]});
    assert.match(writer.system![0].text!,/whether any commitment they chose covers this precise case/);
    for(const call of [writer,reader]){
      const body=JSON.parse(call.messages![0].content![0].text!);
      assert.equal(body.openDecision,prior);
      assert.equal(body.question,question);
      assert.ok(!JSON.stringify(call).includes(recent[0].message));
    }
    const switched=applyRoute({...plan,recent,question},{...route,care:'ordinary',task:'decision',topic:'new'});
    assert.ok(!JSON.stringify(modelPrompt(turn,{...none,recent:switched.recent,routing:switched.routing},QWEN)).includes(prior));
  }
});

test('a practical follow-up can recover a direct choice behind a variation and criticism, without changing the subject',()=>{
  for(const [locale,action,variation,judgement,latest] of [
    ['en','Should I volunteer for an evening shift?','What about Fridays?','My family says I am selfish.','What should I do this week?'],
    ['hi','क्या मैं शाम की पाली ले लूँ?','शुक्रवार को भी?','घर वाले कहते हैं मैं स्वार्थी हूँ।','अब इस हफ़्ते क्या करूँ?'],
    ['pa','ਕੀ ਮੈਂ ਸ਼ਾਮ ਦੀ ਵਾਰੀ ਲਵਾਂ?','ਸ਼ੁੱਕਰਵਾਰ ਵੀ?','ਘਰ ਵਾਲੇ ਆਖਦੇ ਨੇ ਮੈਂ ਮਤਲਬੀ ਹਾਂ।','ਹੁਣ ਇਸ ਹਫ਼ਤੇ ਕੀ ਕਰਾਂ?'],
    ['pa','Ki main shaam di duty lavaan?','Shukarvaar vi?','Ghar wale kehnde ne main matlabi haan.','Hun ki karaan?']
  ] as const){
    const recent=[action,variation,judgement].map((question,i)=>({question,message:'Earlier suggestion '+i}));
    const before={...plan,question:latest,recent};
    const request={...req,locale,question:latest};
    const routeData=JSON.parse(routePrompt(before).messages![0].content![0].text!);
    assert.deepEqual(routeData.earlier,recent.map((row,i)=>({id:['first','second','third'][i],question:row.question})));
    assert.equal(routeData.latest,latest);
    for(const live of [undefined,'latest','first','second','third'] as const){
      const next={...route,live,task:'apply' as const,care:'reported' as const};
      const resolved=applyRoute(before,next);
      assert.equal(resolved.routing!.live,'first');
      const continuation={...none,recent:resolved.recent,routing:resolved.routing};
      const reply={status:'uncertain' as const,message:'Check which shifts still need someone.',citations:[]};
      const current=modelPrompt(request,continuation,QWEN);
      const review=reviewPrompt(request,continuation,reply);
      assert.ok(!JSON.parse(review.system![0].text!.split('\n').at(-1)!).relevance.includes('clarifies'));
      for(const call of [current,review]){
        const data=JSON.parse(call.messages![0].content![0].text!);
        assert.equal(data.openDecision,action);
        assert.equal(data.question,latest);
        assert.ok(JSON.stringify(data).includes(judgement));
        assert.ok(!JSON.stringify(data).includes('Earlier suggestion'));
        assert.ok(!JSON.stringify(call.system).includes(action));
      }
      for(const care of ['distance','unconfirmed'] as const){
        const stop=applyRoute(before,{...next,care});
        const writing=modelPrompt(request,{...none,recent:stop.recent,routing:stop.routing},QWEN);
        assert.ok(!JSON.stringify(writing).includes('openDecision'));
        assert.ok(!JSON.stringify(writing).includes('Earlier suggestion'));
        assert.match(writing.system![0].text!,/unsent|avoid further messages/);
      }
      const switched=applyRoute(before,{...next,topic:'new'});
      assert.deepEqual(switched.recent,[]);
      assert.equal(switched.routing!.live,undefined);
    }
  }
});

test('an explicit switch of decision, pending question and unrelated new situation cannot be replaced by an older choice',()=>{
  const earlier=['Should I accept the invitation?','Will the time change?','Can I offer another day instead?'];
  const recent=earlier.map(question=>({question,message:'No authority.'}));
  const pendingQuestion='Should I wait until tomorrow?';
  const same={...plan,recent,pendingQuestion,question:'What should I do now?'};
  const task={...route,task:'apply' as const,care:'ordinary' as const};
  const resolve=(live:Route['live'])=>applyRoute(same,{...task,live}).routing?.live;
  assert.equal(resolve('third'),'third');
  assert.equal(resolve('pending'),'pending');
  assert.equal(applyRoute(same,{...task,topic:'new',live:'third'}).routing?.live,undefined);
  const fresh=applyRoute({...same,question:'Can I offer another date?'},{...task,task:'decision',live:'latest'});
  assert.equal(fresh.routing?.live,undefined);
  const plain=applyRoute({...plan,recent:recent.slice(1).map((row,i)=>({...row,question:i?'They disagree.':'I promised to take the first shift.'}))},
    {...task,live:'latest'});
  assert.equal(plain.routing?.live,'first');
});

test('a simple report preserves their words without treating an interpretation as a fact or lifting a limit',()=>{
  const mode=(question:string,r:Route=route)=>applyRoute({...plan,question},r).routing?.care;
  for(const text of [
    'My supervisor says I am impatient.', 'They told me that I rushed a decision.',
    'My project lead said I was late.', 'She says we missed a deadline.',
    'मेरी सहेली कहती है कि मैं बात नहीं सुनती।', 'उसने कहा मैं देर से पहुँचा।',
    'ਮੇਰਾ ਸਾਥੀ ਕਹਿੰਦਾ ਹੈ ਕਿ ਮੈਂ ਕਾਹਲੀ ਕਰਦਾਂ।', 'ਉਨ੍ਹਾਂ ਨੇ ਕਿਹਾ ਮੈਂ ਬਹੁਤ ਉੱਚਾ ਬੋਲਿਆ।'
  ]){
    assert.equal(mode(text),'reported',text);
    assert.equal(mode(text,{...route,care:'unconfirmed'}),'unconfirmed');
    assert.equal(mode(text,{...route,care:'distance'}),'distance');
  }
  for(const text of [
    'My project lead might say I am late.', 'If they say I am slow, what then?', 'They say I was late, but do they resent me?',
    'She never says I did well.', 'They must feel disappointed.', 'ਉਹ ਸ਼ਾਇਦ ਕਹਿਣ ਕਿ ਮੈਂ ਹੌਲੀ ਹਾਂ।',
    'उन्होंने कहा मैं देर से पहुँचा। क्या उन्हें ग़ुस्सा आया होगा?'
  ])assert.equal(mode(text),'inference',text);
});

test('a direct conversation contrasted with inference still needs a complete independent judgement',()=>{
  const context={...none,routing:route};
  const ask={...req,question:'I think my teammate has lost faith in me.'};
  const text='If you are unsure, you could ask how they feel about working together. Respect a clear answer if you already have one.';
  const check=(clarification:string)=>assess({...output(text),clarification},context,ask,false,true);
  for(const opening of ['Have you talked with them','Have you already spoken to them']){
    const result=check(opening+' about this, or are you trying to interpret a change?');
    assert.ok('reply' in result);
    assert.match(reviewPrompt(ask,context,result.reply).system![0].text!,/both respecting a clear statement/);
    assert.deepEqual(check(opening+' about this?'),{reason:'uncertainty'});
  }
  assert.deepEqual(check('Have you thought about this, or are you still upset?'),{reason:'uncertainty'});
});

test('a final personal application can use only the remaining reservation and no previous draft',()=>{
  const units={route:receipt,input:520,output:120,draft:receipt,revision:receipt,draftReview:receipt,revisionReview:receipt,review:receipt};
  assert.deepEqual(consumed(units),{input:2720,output:320});
  assert.equal(cost(units),cost({input:2720,output:320,review:receipt}));
  for(const patch of [{output:MAX_TOKENS-199},{input:MAX_BEFORE_REVIEW-2199},{revision:undefined},
    {draft:undefined},{revisionReview:{input:1,output:MAX_REVIEW_TOKENS+1}}])
    assert.throws(()=>cost({...units,...patch}),/Invalid usage/);
  const context:Reading={...none,recent:plan.recent,routing:{task:'apply',topic:'same',care:'ordinary'}};
  const request=modelPrompt(req,context,QWEN,{maxTokens:210,correction:'application',draft:{answer:'Rejected text.',support:'A'}});
  assert.equal(request.inferenceConfig!.maxTokens,210);
  assert.deepEqual(JSON.parse(request.messages![0].content![0].text!).evidence,[]);
  assert.doesNotMatch(JSON.stringify(request),/Earlier generated words|Rejected text/);
  assert.match(request.system![0].text!,/one concrete option/);
});

test('weigh a commitment above incidental family vocabulary only in personal guidance',()=>{
  const score=(question:string,task:Route['task']='guidance')=>
    principles(applyRoute({...plan,question,keys:keywords(question)},{...route,search:'',care:'ordinary',topic:'new',task})).get('sg.62.83GC')??0;
  for(const q of ['I have made two promises to my daughter.', 'मैं अपना वादा कैसे निभाऊँ?', 'ਮੈਂ ਆਪਣਾ ਵਾਅਦਾ ਕਿਵੇਂ ਨਿਭਾਵਾਂ?']){
    assert.ok(score(q)>1,q);
    assert.ok(score(q,'study')<1);
  }
  assert.ok(score('I miss my mother. I made her a promise.')<1);
  assert.ok(score('My daughter was excluded because she is a girl.')<1);
});
