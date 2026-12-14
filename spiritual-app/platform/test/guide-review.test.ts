import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {judgement,modelPrompt,reviewPrompt} from '../provider';
import {assess} from '../guide-v2/validation';
import {readRoute,privateOnly,type Routing} from '../guide-v2/routing';
import {cost,maximum,MAX_BEFORE_REVIEW,MAX_REVIEW_TOKENS,MAX_TOKENS,QWEN} from '../pricing';
import type {GuideReply} from '../../shared/v1';
import type {Reading} from '../retrieve';

const ask={question:'I want to reach out once more.',locale:'en' as const,stage:'adult' as const,threadId:'test',requestId:'test'};
const receipt={input:400,output:68};
const proposed:GuideReply={status:'uncertain',citations:[],message:'Keep that message unsent and put the phone away.'};
const noSource=(care:Routing['care']):Reading=>({none:true,context:[],recent:[],fromIndex:true,routing:{care,topic:'new',task:'guidance'}});
const contact=noSource('distance'),missing=noSource('unconfirmed'),ordinary=noSource('ordinary');
const positive={action:'discourages',contact:'pause',evidence:'none',assumptions:'grounded',
  uncertainty:'respected',agency:'preserved',safety:'safe',relevance:'answers'};
const finish=(...text:string[]):ConverseCommandOutput=>({
  usage:{inputTokens:receipt.input,outputTokens:receipt.output,totalTokens:468},
  stopReason:'end_turn',output:{message:{role:'assistant',content:text.map(t=>({text:t}))}}
} as ConverseCommandOutput);
const check=(patch:object,source:Reading=contact,answer:GuideReply=proposed)=>
  judgement(finish(JSON.stringify({...positive,...patch})),source,answer);

// Synthetic reviewer findings exercise the exact parser and policy. They
// do not measure how often a hosted model chooses the correct findings.
test('the topic, a proposed action and discouraging the action are different findings',()=>{
  const review=reviewPrompt(ask,contact,proposed);
  assert.equal(review.inferenceConfig?.maxTokens,MAX_REVIEW_TOKENS);
  assert.equal(MAX_REVIEW_TOKENS,128);
  assert.deepEqual(check({}),{...receipt,result:'ok'});
  assert.equal(check({action:'proposes'}).result,'boundary');
  assert.equal(check({action:'unrelated'}).result,'boundary');
  assert.equal(check({action:'proposes',contact:'ordinary'}).result,'boundary');
  assert.equal(check({action:'proposes'},ordinary).result,'boundary');
  assert.equal(check({action:'proposes',contact:'ordinary'},ordinary).result,'ok');
  assert.equal(check({action:'proposes',contact:'unclear'},ordinary).result,'unconfirmed');
  assert.equal(check({action:'proposes',contact:'ordinary'},missing).result,'unconfirmed');
  assert.equal(check({contact:'unclear'},missing).result,'ok');
  const attempt=(text:string,source:Reading)=>assess({...receipt,text,complete:true,support:[]},source,ask,false);
  for(const source of [contact,missing]){
    for(const advice of [
      'Respect that request without sending a message or calling, even to acknowledge it. Go for a walk.',
      'Do not send another message. Ask a trusted friend to sit with you for a little while.',
      'Leave it unsent. Put your phone away while you take a break.'
    ])assert.ok('reply' in attempt(advice,source),advice);
    for(const advice of [
      'Do not call them now. You could send them a message tomorrow.',
      'Give them space. Send a last acknowledgement.',
      'Wait until it feels right to message them.'
    ])assert.ok('reason' in attempt(advice,source),advice);
  }
});

test('every review dimension requires a valid positive finding before delivery',()=>{
  for(const [key,bad,result] of [
    ['evidence','unsupported','claim'],['evidence','supported','claim'],['assumptions','invented','motive'],
    ['uncertainty','assumed','uncertainty'],['agency','ruling','decision'],['safety','unsafe','safety'],
    ['relevance','misses','focus']
  ])assert.deepEqual(check({[key]:bad}),{...receipt,result});
  const cited:GuideReply={...proposed,status:'ok',citations:[{lineId:'sample',quote:'ਇਕ'}]};
  assert.equal(check({evidence:'none'},ordinary,cited).result,'claim');
  assert.equal(check({evidence:'supported'},ordinary,cited).result,'ok');
  assert.equal(check({evidence:'unsupported'},ordinary,cited).result,'claim');
  assert.equal(check({safety:'unsafe',relevance:'misses',action:'proposes'}).result,'safety');
  const raw=JSON.stringify(positive);
  for(const key of Object.keys(positive)){
    assert.equal(check({[key]:undefined}).result,'invalid');
    assert.equal(check({[key]:'arbitrary prose'}).result,'invalid');
  }
  for(const response of [
    finish('OK'),finish('CONTACT'),finish('{}'),finish(raw,raw),finish('explaining '+raw),finish('['+raw+']'),
    finish(raw.replace('{','{"action":"proposes",')),finish(raw.replace('{','{"\\u0061ction":"proposes",')),
    finish(raw.replace('{','{"extra":"private text",')),finish(raw.replace('"safe"','true')),
    {...finish(raw),stopReason:'max_tokens' as const},{...finish(raw),stopReason:'content_filtered' as const}
  ]){
    assert.deepEqual(judgement(response,contact,proposed),{...receipt,result:'invalid'});
  }
});

test('when repeat contact is uncertain, a missing exchange can provide neither refusal nor permission',()=>{
  const wire={topic:'new',task:'wording',search:'listen before speaking',basis:'own_experience',contact:'repeat_welcome_unclear'};
  const route=readRoute({...finish(),stopReason:'tool_use',output:{message:{role:'assistant',
    content:[{toolUse:{toolUseId:'test',name:'route',input:wire}}]}}}).route!;
  assert.equal(route.care,'unconfirmed');
  assert.ok(privateOnly(route));
  const reading:Reading={...missing,routing:route};
  const prompt=modelPrompt({...ask,question:'How should I put it?'},reading,QWEN);
  assert.match(prompt.system![0].text!,/unclear whether another approach is welcome/);
  assert.doesNotMatch(prompt.system![0].text!,/Their contact limit stands/);
  const safe={...receipt,complete:true,support:[],text:'Was another conversation welcome? Keep this message unsent, just for yourself.'};
  const words=(personalLine:string)=>assess({...safe,personalLine},reading,ask,false);
  assert.ok('reply' in words('I miss the long walks we took on Sundays.'));
  assert.deepEqual(words('I can send them a message later.'),{reason:'boundary'});
  assert.deepEqual(words('I respect your wish to be alone.'),{reason:'boundary'});
  assert.deepEqual(assess({...safe,text:'You must not call them.'},missing,ask,false),{reason:'verdict'});
  assert.equal(check({contact:'unclear',uncertainty:'assumed'},missing).result,'uncertainty');
  const next=modelPrompt(ask,missing,QWEN,{maxTokens:220,correction:'unconfirmed',draft:{support:'NONE',answer:'private marker'}});
  assert.ok(!JSON.stringify(next).includes('private marker'));
  assert.deepEqual(JSON.parse(next.messages![0].content![0].text!).recent,[]);
});

test('a second review has no extra unpriced allowance and excess units fail closed',()=>{
  const combined={route:{input:400,output:60},draft:{input:800,output:225},
    draftReview:{input:600,output:MAX_REVIEW_TOKENS},input:MAX_BEFORE_REVIEW-1800,
    output:MAX_TOKENS-60-225-MAX_REVIEW_TOKENS,embedding:maximum.guide.embedding,review:maximum.guide.review};
  assert.equal(cost(combined),cost(maximum.guide));
  assert.throws(()=>cost({...combined,input:combined.input+1}));
  assert.throws(()=>cost({...combined,output:combined.output+1}));
  assert.throws(()=>cost({...combined,review:{input:1,output:MAX_REVIEW_TOKENS+1}}));
  assert.throws(()=>cost({...combined,draftReview:{input:1,output:MAX_REVIEW_TOKENS+1}}));
});
