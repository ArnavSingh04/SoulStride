import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {applyRoute,practical,readRoute,routePrompt,type Route} from '../guide-v2/routing';
import {assess,failureClass} from '../guide-v2/validation';
import {completion,judgement,modelPrompt,prompt,reviewPrompt} from '../provider';
import {CARD,QWEN,consumed,cost,maximum,MAX_BEFORE_REVIEW,MAX_CONTEXT,MAX_ROUTING_TOKENS,MAX_TOKENS} from '../pricing';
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
  assert.deepEqual(sent,{earlier:[plan.recent[0].question],latest:question});
  assert.equal(p.modelId,CARD.model);assert.equal(p.inferenceConfig?.maxTokens,MAX_ROUTING_TOKENS);
  assert.deepEqual(readRoute(recorded(route)),{...receipt,route});
  for(const bad of [recorded({...route,care:'assume'}),recorded({...route,topic:'related'}),recorded({...route,task:'speak'}),
    recorded({...route,answer:'not allowed'}),recorded({...route,search:['private']}),recorded(route,'other')]){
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
    {draftReview:{input:2,output:17}},{draft:undefined}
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
    assert.ok(!JSON.stringify(changed.toolConfig).includes('personalLine'));
  }
  assert.equal(judgement(finished('CONTACT')).result,'boundary');
  assert.equal(judgement(finished('OK')).result,'ok');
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
  const response=completion(recorded({answer:'[A] connects fellowship with practice. You could ask your friend.',support:'A',personalLine:line},'reply'),words,open);
  const accepted=assess(response,open,words,false);
  assert.ok('reply' in accepted&&accepted.reply.message.endsWith('“'+line+'”'));
  assert.deepEqual(accepted.reply.citations,[citation]);
});

test('only a requested Qwen correction can return one flat, unique-key object instead of a tool call',()=>{
  const first=modelPrompt(writing,wording,QWEN);
  assert.ok(first.toolConfig);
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
    'reflects on care. She said she was disappointed. Let her be.'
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
