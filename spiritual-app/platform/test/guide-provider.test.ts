import assert from 'node:assert/strict';
import {test} from 'node:test';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {lineById} from '../../sources/reader';
import {assess} from '../guide-v2/validation';
import {completion,prompt,wantsWords,type Output} from '../provider';
import type {Evidence} from '../retrieve';

const citation={lineId:'jp.292',quote:lineById('jp.292')!.original};
const source:Evidence={citation,context:[citation],passage:'japji.28',annotation:'',fromIndex:true,
  recent:[{question:'I argued with a friend.',message:'Earlier model phrasing.'}]};
const req={requestId:'story',threadId:'dialogue',locale:'en' as const,stage:'adult' as const,
  question:'How can I respond to them?'};
const action={support:'A',answer:'You can be honest and keep the friendship.',
  insight:'The circle can still include you both.',inMyWords:'Can we try the conversation again?'};
function sample(input:object,stopReason='tool_use'){
  return {stopReason,usage:{inputTokens:521,outputTokens:73,totalTokens:594},
    output:{message:{content:[{toolUse:{name:'reply',input}}]}}} as ConverseCommandOutput;
}

test('spoken suggestions have a distinct role and the model does not inherit earlier phrasing by default',()=>{
  assert.equal(wantsWords(req),true);
  const turn=prompt(req,source),data=JSON.parse(turn.messages![0].content![0].text!);
  assert.equal(data.recent[0].question,source.recent![0].question);
  assert.ok(!JSON.stringify(data).includes(source.recent![0].message));
  assert.deepEqual((turn.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {required:string[]}).required,
    ['support','answer','insight','inMyWords']);
  const out=completion(sample(action),req);
  assert.equal(out.suggestedWords,action.inMyWords);
  const result=assess(out,source,req,false);
  assert.ok('reply' in result);
  assert.equal(result.reply.status,'ok');
  assert.ok(result.reply.message.includes(action.inMyWords));
  assert.deepEqual(result.reply.citations,[citation]);
  assert.ok(!wantsWords({...req,stage:'child'}));
  const again=prompt({...req,question:'Explain that'},source);
  assert.equal(JSON.parse(again.messages![0].content![0].text!).recent[0].earlierReply,source.recent![0].message);
});

test('one bounded practical step, named failures and no unverified support or content in diagnostics',()=>{
  const ask={...req,question:'I want to be a better friend.'};
  const {inMyWords,...data}=action;
  const fields={...data,tryToday:'Invite a friend for a short walk today.'};
  const valid=completion(sample(fields),ask);
  assert.ok(valid.text.endsWith(fields.tryToday)&&valid.complete);
  const result=assess(valid,source,ask,false);
  assert.ok('reply' in result&&result.reply.status==='ok');
  const noHit=completion(sample({...fields,support:'NONE',insight:''}),ask);
  const calm=assess(noHit,source,ask,false);
  assert.ok('reply' in calm&&calm.reply.status==='uncertain'&&!calm.reply.citations.length);
  const rejected=(out:Output,reason:string)=>{
    assert.deepEqual(assess(out,source,ask,false),{reason});
    assert.equal(out.input,521);assert.equal(out.output,73);
  };
  rejected(completion(sample(data),ask),'missing_action');
  rejected(completion(sample(fields,'max_tokens'),ask),'truncated');
  rejected(completion(sample({...fields,support:'unsupported'}),ask),'invalid_support');
  rejected(completion(sample({...fields,support:'B'}),ask),'missing_support');
  rejected({...valid,text:'A brief reflection on Ang 2.'},'generated_reference');
  rejected({...valid,text:'A brief reflection on “imaginary words”.'},'quotation');
  rejected({...valid,text:'An English response. ਪਾਠ'},'hidden_script');
  rejected({...valid,text:'वास्तव में ऐसा कोई प्रमाण नहीं है।'},'wrong_script');
  rejected({...valid,text:'long '.repeat(150)},'too_long');
  rejected({...valid,complete:false,issue:'private words' as 'filtered'},'incomplete');
  rejected({...valid,text:'Gurbani tells you to do this.',support:[]},'unsupported_claim');
});
