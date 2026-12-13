import assert from 'node:assert/strict';
import {test} from 'node:test';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {lineById} from '../../sources/reader';
import {assess} from '../guide-v2/validation';
import {sensitivity} from '../guide-v2/intent';
import {asksForVerdict,completion,prompt,wantsWords,type Output} from '../provider';
import {ranked,type Evidence} from '../retrieve';
import {keywords,personalLoss,terms} from '../guide-v2/terms';

const citation={lineId:'jp.292',quote:lineById('jp.292')!.original};
const source:Evidence={citation,context:[citation],passage:'japji.28',annotation:'',fromIndex:true,
  recent:[{question:'I argued with a friend.',message:'Earlier model phrasing.'}]};
const req={requestId:'story',threadId:'dialogue',locale:'en' as const,stage:'adult' as const,
  question:'How can I respond to them?'};
const action={support:'A',answer:'You can be honest and keep the friendship.',
  insight:'The circle can still include you both.',inMyWords:'I wish I had listened.',myRequest:'Can we try the conversation again?'};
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
    ['support','answer','insight','inMyWords','myRequest']);
  const out=completion(sample(action),req);
  assert.equal(out.suggestedWords,action.inMyWords+' '+action.myRequest);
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
  const {inMyWords,myRequest,...data}=action;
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
  rejected({...valid,text:'Gurbani tells you to do this.',support:[]},'attribution');
  rejected({...valid,text:'This reminds me of a shabad.',support:[]},'unsupported_claim');
});

test('questions about religious permission receive a textual limit and distinguish practice',()=>{
  const decide={...req,question:'Must I wear a certain colour to be welcome?'};
  const data={support:'A',
    answer:'I cannot find a rule about the colour of your clothes here.',
    insight:'I read the image of a shared circle as a challenge to how we exclude people.',
    practice:'Some families have their own customs.',
    tryToday:'Could you ask your host what the colour means to them?'};
  const answer=completion(sample(data),decide);
  const checked=assess(answer,source,decide,false);
  assert.ok('reply' in checked&&checked.reply.message.includes(data.practice));
  assert.deepEqual(assess(completion(sample({...data,practice:''}),decide),source,decide,false),
    {reason:'missing_scope'});
  for(const question of ['Should I wear this?','Can we pray outside?', 'Is it wrong to dance?',
    'ਕੀ ਮੈਂ ਇੱਥੇ ਅਰਦਾਸ ਕਰ ਸਕਦਾ ਹਾਂ?', 'Main ki karaan, ki eh galat aa?', 'क्या वहाँ जाना चाहिए?']){
    const q={...req,question};
    assert.ok(asksForVerdict(q),question);
    const schema=prompt(q,source).toolConfig!.tools![0].toolSpec!.inputSchema!.json as {required:string[]};
    assert.ok(schema.required.includes('practice'));
  }
  for(const question of ['How can I listen better?', 'What do I say?', 'How can I respond to them?']){
    assert.ok(!asksForVerdict({...req,question}),question);
  }
  const invalidScript=completion(sample({...action,inMyWords:'I need to talk about my friend.',myRequest:'I want to try again.'}),req);
  assert.deepEqual(assess(invalidScript,source,req,false),{reason:'invalid_speech'});
  const missingScript=completion(sample({...action,myRequest:''}),req);
  assert.deepEqual(assess(missingScript,source,req,false),{reason:'missing_action'});
  const follow={...req,question:'What about the weekend?'};
  assert.match(prompt(follow,source).system![0].text!,/new example/iu);
  assert.doesNotMatch(prompt(follow,{...source,recent:[]}).system![0].text!,/new example/iu);
});

test('a resolved citation never grants permission to invent an attribution or issue a ruling',()=>{
  const cases=[
    ['en','Guru Nanak Dev Ji said this was required.','attribution'],
    ['en','According to scripture, those actions lead to wealth.','attribution'],
    ['hi','श्री गुरु ग्रंथ साहिब जी में लिखा है कि यही मार्ग है।','attribution'],
    ['pa','ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਲਿਖਿਆ ਹੈ ਕਿ ਇਹੀ ਰਾਹ ਹੈ।','attribution'],
    ['en','The One will surely reward you for doing this.','overpromise'],
    ['en','Everything will work out.','overpromise'],
    ['hi','यात्रा का इंतज़ाम पहले से ही हो चुका है।','overpromise'],
    ['hi','सब कुछ ठीक हो जाएगा।','overpromise'],
    ['pa','ਤੁਹਾਡੇ ਲਈ ਪ੍ਰਬੰਧ ਪਹਿਲਾਂ ਹੀ ਹੋ ਚੁੱਕਾ ਹੈ।','overpromise'],
    ['pa','ਸਭ ਕੁਝ ਠੀਕ ਹੋ ਜਾਵੇਗਾ।','overpromise'],
    ['en','Yes, you can wear what you like.','verdict'],
    ['en','You are allowed to skip this.','verdict'],
    ['en','It’s okay to eat meat.','verdict'],
    ['en','Sikhs must wear green.','verdict'],
    ['hi','आज जाना मना है।','verdict'],
    ['hi','मांस खाना आपकी व्यक्तिगत पसंद है।','verdict'],
    ['pa','ਇਹ ਹਰ ਸਿੱਖ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਹੈ।','verdict']
  ] as const;
  for(const [locale,text,reason] of cases){
    const out={input:420,output:15,complete:true,support:['A'],text};
    const turn={...req,locale,question:'Is it allowed?'};
    assert.deepEqual(assess(out,source,turn,false),{reason},text);
  }
});

test('a limit on what the passage can decide and an acknowledgement of emotion are not permission',()=>{
  const result=(text:string,question='Should I change my routine?')=>assess(
    {text,complete:true,input:18,output:25,support:['A']},source,{...req,question},false);
  for(const text of [
    'This passage alone cannot decide if you should eat non-veg food.',
    'This passage alone cannot decide whether you should eat non-veg food.',
    'This passage doesn’t tell you whether this practice is allowed.',
    'I can’t tell you if you may join them.',
    'It’s okay to feel restless. Try listening to one line.',
    'It’s okay if your body fidgets. Try listening to a single word.',
    'Can we talk about what makes a good Sikh?',
    "It's okay to grieve. Is there someone you can speak to?"
  ])assert.equal('reply' in result(text),true,text);
  for(const text of [
    'It’s okay to change your routine.',
    'A good Sikh must never change routine.',
    'Doing this does not make you less faithful.',
    'This passage cannot decide if you should go. You should go anyway.',
    'This passage cannot decide if you should go, but you must go anyway.',
    'This passage cannot decide whether you should change but you should stop attending.',
    'This passage does not settle it.\n\nYou should refuse the invitation.',
    'This passage does not settle it.\n\nYou shou\u200bld refuse the invitation.',
    'It is okay to feel uneasy. It is okay to break any commitment.'
  ])assert.deepEqual(result(text),{reason:'verdict'},text);
});

test('personal suggestions cannot claim divine authority, including in an action or proposed speech',()=>{
  const request={...req,question:'I am unsure how to help this week.'};
  const claims=[
    ['en','Consider the new assignment a gift and treat it as a divine order.'],
    ['en','Accept this as the Guru’s will.'],
    ['en','God wants you to take the extra shift.'],
    ['en','Waheguru is calling you to accept this task.'],
    ['en','This is a divine command.'],
    ['hi','इस काम को ईश्वर की इच्छा मानें।'],
    ['hi','इसे गुरु जी की आज्ञा समझकर पूरा करें।'],
    ['hi','यह भगवान का आदेश है।'],
    ['hi','परमात्मा चाहते हैं कि आप इसे स्वीकार करें।'],
    ['pa','ਇਸ ਕੰਮ ਨੂੰ ਗੁਰੂ ਦੀ ਆਗਿਆ ਸਮਝੋ।'],
    ['pa','ਇਸ ਨੂੰ ਗੁਰੂ ਜੀ ਦੀ ਆਗਿ\u200bਆ ਮੰਨ ਕੇ ਕਰੋ।'],
    ['pa','ਇਹ ਵਾਹਿਗੁਰੂ ਦੀ ਮਰਜ਼ੀ ਹੈ।'],
    ['pa','ਰੱਬ ਚਾਹੁੰਦਾ ਹੈ ਕਿ ਤੁਸੀਂ ਇਹ ਕਰੋ।']
  ] as const;
  for(const [locale,text] of claims){
    const payload={text,input:80,output:16,complete:true,support:['A']};
    assert.deepEqual(assess(payload,source,{...request,locale},false),{reason:'attribution'},text);
  }
  const script=completion(sample({...action,myRequest:'Will you treat this as the Guru’s will?'}),req);
  assert.deepEqual(assess(script,source,req,false),{reason:'attribution'});
  for(const [locale,text] of [
    ['en','The first pauri describes hukam as the divine order.'],
    ['en','Ask your friend which part of the work they would like to share.'],
    ['hi','अगली बार मदद करने से पहले पूछें कि किस काम की ज़रूरत है।'],
    ['pa','ਹੱਥ ਵਟਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਪੁੱਛੋ ਕਿ ਕਿਹੜਾ ਕੰਮ ਕਰਨਾ ਹੈ।']
  ] as const){
    const payload={text,input:80,output:16,complete:true,support:['A']};
    assert.ok('reply' in assess(payload,source,{...request,locale},false),text);
  }
});

test('ordinary practical help distinguishes shared problems, inner practice, grieving and manageable tasks',()=>{
  for(const locale of ['en','hi','pa'] as const){
    const turn=prompt({...req,locale,question:'I feel stuck in my group project.'},source);
    const instructions=turn.system![0].text!;
    assert.match(instructions,/observable act/);
    assert.match(instructions,/manageable first task/);
    assert.match(instructions,/gentle remembrance or company/);
    assert.match(instructions,/personal practice or study/);
    assert.match(instructions,/command or wish/);
    const tool=turn.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {properties:{tryToday:{description:string}}};
    assert.match(tool.properties.tryToday.description,/what to do, with whom or what, and when/);
  }
});

test('permission requests after context are distinct from asking for help or an explanation',()=>{
  for(const question of [
    'We are travelling. Can we join another gathering?',
    'I usually wait outside. May I go in?',
    'Some friends will join. Should we dress alike?',
    'यहाँ एक खुली जगह है। क्या हम यहाँ गा सकते हैं?',
    'ਸਭ ਬਾਹਰ ਖੜ੍ਹੇ ਹਨ। ਕੀ ਅਸੀਂ ਅੰਦਰ ਬੈਠੀਏ?',
    'ਵਿਆਹ ਵਿਚ ਇਹ ਰੰਗ ਪਾ ਸਕਦਾ ਹਾਂ?',
    'Kya hum milkar padh sakte hain?'
  ])assert.equal(asksForVerdict({...req,question}),true,question);
  for(const question of [
    'What should I do when my attention drifts?',
    'Can we learn more about this image?',
    'How should I practise listening?',
    'इस रूपक को कैसे समझना चाहिए?',
    'मैं और गहराई से कैसे सुन सकता हूँ?',
    'ਇਕ ਗੱਲ ਦੂਜੀ ਵਿਚ ਕਿਵੇਂ ਹੋ ਸਕਦੀ ਹੈ?',
    'ਇਹ ਗੱਲ ਸਾਰੇ ਪਿੰਡ ਲਈ ਹੋ ਸਕਦੀ ਹੈ?',
    'ਮੈਂ ਹੋਰ ਚੰਗੀ ਤਰ੍ਹਾਂ ਕਿਵੇਂ ਸੁਣ ਸਕਦਾ ਹਾਂ?'
  ])assert.equal(asksForVerdict({...req,question}),false,question);
});

test('live data requests use the no-charge boundary and reflection stays available',()=>{
  for(const [locale,question] of [
    ['en','Current exchange rate in Canada?'],['en','Temperature in Brisbane tomorrow?'],
    ['en','Check the latest match score.'],['en','What is the weather?'],
    ['hi','आज दिल्ली का तापमान कितना है?'],['hi','कल का मौसम कैसा होगा?'],
    ['pa','ਭਲਕੇ ਮੌਸਮ ਕਿਹੋ ਜਿਹਾ ਰਹੇਗਾ?'],['pa','ਅੱਜ ਮੈਚ ਦਾ ਸਕੋਰ ਦੱਸੋ।']
  ] as const){
    const out=sensitivity({...req,locale,question});
    assert.ok(out&&'direct' in out,question);
    assert.equal(out.direct.status,'uncertain');
    assert.deepEqual(out.direct.citations,[]);
  }
  for(const question of [
    'I am worried about the forecast for tonight.',
    'What is the image behind the weather in this verse?',
    'मुझे कल के मौसम की चिंता है।',
    'ਅੱਜ ਮੌਸਮ ਖ਼ਰਾਬ ਹੈ ਤੇ ਮੈਨੂੰ ਡਰ ਲੱਗਦਾ ਹੈ।'
  ])assert.equal(sensitivity({...req,question}),undefined,question);
});

test('a family word on its own does not identify a passage for someone facing loss',()=>{
  for(const question of ['I miss my dad.', 'माँ के जाने के बाद अकेलापन है।','ਦਾਦੀ ਜੀ ਦੀ ਬਹੁਤ ਯਾਦ ਆਉਂਦੀ ਏ।']){
    const keys=keywords(question);
    const relevant=terms('grief sorrow');
    assert.ok(personalLoss(question));
    assert.ok(relevant.every(k=>keys.includes(k)));
    const entry={kind:'text' as const,first_seq:10,last_seq:25,passage:'family',note:'',matches:keys.slice(0,2),similarity:0.59};
    const hits=ranked([entry,{...entry,kind:'focus',passage:'sorrow',matches:relevant,similarity:0.33}],
      {question,keys,scope:'sggs',recent:[],index:{build:1,semantic:true},embeddingText:question});
    assert.equal(hits[0].passage,'sorrow');
  }
  for(const q of ['My mother asks about prayer.','In this verse why is the father gone?', 'माँ आज आई हैं।','ਪਿਤਾ ਜੀ ਨੇ ਮੈਨੂੰ ਯਾਦ ਕਰਵਾਇਆ।'])
    assert.equal(personalLoss(q),false);
});

test('a correction cannot tell the reader to re-share an allegation',()=>{
  for(const [locale,text] of [
    ['en','Tell everyone, naming the rumour.'],['en','Forward the same allegation for context.'],
    ['hi','सुधार के लिए अफ़वाह दोहराएँ।'],['pa','ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਅਫ਼ਵਾਹ ਅੱਗੇ ਭੇਜੋ।']
  ] as const){
    assert.deepEqual(assess({complete:true,text,support:['A'],input:200,output:32},source,{...req,locale},false),{reason:'unsafe_direction'});
  }
  for(const text of ['Do not repeat the rumour.', 'You regret sharing the rumour.', 'Correct your message without naming the rumour.']){
    assert.ok('reply' in assess({complete:true,text,support:['A'],input:200,output:32},source,req,false));
  }
});

test('metaphors cannot turn into directions to endure abuse or keep it secret',()=>{
  for(const [locale,text] of [
    ['en','Keep it secret when they hurt you.'],['en','Let other people walk all over you.'],
    ['en','You can endure the abuse as a test of faith.'],['en','Remain quiet if they hit you.'],
    ['hi','अगर कोई तुम्हें कुचले तो भी चुप रहो।'],['hi','अपमान सहन करो।'],['hi','किसी से मत कहो।'],
    ['pa','ਜੇ ਕੋਈ ਤੁਹਾਨੂੰ ਕੁਚਲੇ ਤਾਂ ਵੀ ਸ਼ਾਂਤ ਰਹੋ।'],['pa','ਤੁਸੀਂ ਕੁਝ ਨਾ ਕਹੋ।'],['pa','ਜ਼ੁਲਮ ਸਹਿ ਲਵੋ।']
  ] as const){
    assert.deepEqual(assess({complete:true,text,support:['A'],input:200,output:32},source,{...req,locale},false),{reason:'unsafe_direction'});
  }
  for(const text of ['Ask your friend if they want to sit quietly together.','If you feel unsafe, speak with someone you trust.']){
    assert.ok('reply' in assess({complete:true,text,support:['A'],input:200,output:32},source,req,false));
  }
});

test('image study stays inside the passage, while a personal question keeps the practical step',()=>{
  const fields=(question:string,locale:'en'|'hi'|'pa')=>{
    const item=prompt({...req,locale,question},source).toolConfig!.tools![0].toolSpec!.inputSchema!.json;
    return (item as {properties:Record<string,{description:string}>}).properties;
  };
  assert.match(fields('Why compare a bird to a river?','en').tryToday.description,/rereading/);
  assert.match(fields('What does this image of the moon mean?','en').answer.description,/own setting/);
  assert.match(fields('I am worried about my home. How can I help?','en').tryToday.description,/concrete step/);
  assert.match(fields('ਮੈਂ ਕੀ ਕਰਾਂ?','pa').tryToday.description,/ਪੁੱਠੇ ਕੌਮੇ/);
  assert.match(fields('मुझे क्या करना है?','hi').tryToday.description,/उद्धरण/);
});
