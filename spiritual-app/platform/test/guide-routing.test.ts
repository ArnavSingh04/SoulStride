import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {applyRoute,practical,readRoute,routePrompt,type Route} from '../guide-v2/routing';
import {assess} from '../guide-v2/validation';
import {prompt,reviewPrompt} from '../provider';
import {CARD,consumed,cost,maximum,MAX_BEFORE_REVIEW,MAX_CONTEXT,MAX_ROUTING_TOKENS,MAX_TOKENS} from '../pricing';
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
