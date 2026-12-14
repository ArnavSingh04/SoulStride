import assert from 'node:assert/strict';
import {test} from 'node:test';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {lineById} from '../../sources/reader';
import {assess} from '../guide-v2/validation';
import {sensitivity} from '../guide-v2/intent';
import {asksForVerdict,completion,judgement,prompt,reviewPrompt,wantsWords,type Output} from '../provider';
import {ranked,type Evidence} from '../retrieve';
import {keywords,personalLoss,terms} from '../guide-v2/terms';

const citation={lineId:'jp.292',quote:lineById('jp.292')!.original};
const source:Evidence={citation,context:[citation],passage:'japji.28',annotation:'',author:'Guru Nanak Dev Ji',ang:6,fromIndex:true,
  recent:[{question:'I argued with a friend.',message:'Earlier model phrasing.'}]};
const req={requestId:'story',threadId:'dialogue',locale:'en' as const,stage:'adult' as const,
  question:'How can I respond to them?'};
const action={support:'A',answer:'[A] puts fellowship alongside the work of governing your own mind.\n\nYou might say, “I wish I had listened. Could we try that conversation again?”'};
function sample(input:object,stopReason='tool_use'){
  return {stopReason,usage:{inputTokens:521,outputTokens:73,totalTokens:594},
    output:{message:{content:[{toolUse:{name:'reply',input}}]}}} as ConverseCommandOutput;
}

test('the whole message is original except for the one verified author slot',()=>{
  assert.equal(wantsWords(req),true);
  const turn=prompt(req,source),data=JSON.parse(turn.messages![0].content![0].text!);
  assert.equal(data.recent[0].question,source.recent![0].question);
  assert.equal(data.recent[0].earlierReply,source.recent![0].message);
  assert.deepEqual((turn.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {required:string[]}).required,
    ['support','answer','personalLine']);
  assert.match(turn.system![0].text!,/actual words/);
  const out=completion(sample(action),req);
  assert.equal(out.text,action.answer);
  const result=assess(out,source,req,false);
  assert.ok('reply' in result,JSON.stringify(result));
  assert.equal(result.reply.status,'ok');
  assert.equal(result.reply.message,action.answer.replace('[A]',source.author!));
  assert.deepEqual(result.reply.citations,[citation]);
  assert.ok(!wantsWords({...req,stage:'child'}));
  const child=prompt({...req,stage:'child'},source);
  assert.deepEqual(JSON.parse(child.messages![0].content![0].text!).recent,[]);
  assert.deepEqual(assess(out,source,{...req,stage:'child'},true),{reason:'quotation'});
  const again=prompt({...req,question:'Explain that'},source);
  assert.equal(JSON.parse(again.messages![0].content![0].text!).recent[0].earlierReply,source.recent![0].message);
});

test('named failures, no unverified support and no private content in diagnostics',()=>{
  const ask={...req,question:'I want to be a better friend.'};
  const valid=completion(sample(action),ask);
  assert.ok(valid.text.endsWith('again?”')&&valid.complete);
  const result=assess(valid,source,ask,false);
  assert.ok('reply' in result&&result.reply.status==='ok');
  const reflection={support:'NONE',answer:'Invite a friend for a short walk. Listen to what was hard for them.'};
  const empty={none:true as const,recent:[],context:[] as [],fromIndex:true as const};
  const noHit=completion(sample(reflection),ask);
  for(const reading of [source,empty]){
    const calm=assess(noHit,reading,ask,false);
    assert.ok('reply' in calm&&calm.reply.status==='uncertain'&&!calm.reply.citations.length);
    assert.equal(calm.reply.message,reflection.answer);
  }
  assert.deepEqual(assess(valid,empty,ask,false),{reason:'missing_support'});
  const absent=prompt(ask,empty);
  const schema=absent.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {required:string[];properties:object};
  assert.ok(!Object.hasOwn(schema.properties,'support'));
  assert.deepEqual(schema.required,['answer']);
  assert.deepEqual(JSON.parse(absent.messages![0].content![0].text!).evidence,[]);
  const rejected=(out:Output,reason:string)=>{
    assert.deepEqual(assess(out,source,ask,false),{reason});
    assert.equal(out.input,521);assert.equal(out.output,73);
  };
  rejected(completion(sample({...action,answer:''}),ask),'missing_answer');
  rejected(completion(sample({...action,author:'Someone'}),ask),'invalid_shape');
  rejected(completion(sample(action,'max_tokens'),ask),'truncated');
  rejected(completion(sample({...action,support:'unsupported'}),ask),'invalid_support');
  rejected(completion(sample({...action,support:'B'}),ask),'missing_support');
  rejected({...valid,text:'A brief reflection on Ang 2.'},'generated_reference');
  rejected({...valid,text:'A brief reflection on “imaginary words”.'},'quotation');
  rejected({...valid,text:'The line goes, “I am a flower”.'},'quotation');
  rejected({...valid,text:'You could say, “I agree with [A]”.'},'quotation');
  rejected({...valid,text:'An English response. ਪਾਠ'},'hidden_script');
  rejected({...valid,text:'वास्तव में ऐसा कोई प्रमाण नहीं है।'},'wrong_script');
  rejected({...valid,text:'long '.repeat(150)},'too_long');
  rejected({...valid,complete:false,issue:'private words' as 'filtered'},'incomplete');
  rejected({...valid,text:'Gurbani tells you to do this.',support:[]},'attribution');
  rejected({...valid,text:'This reminds me of a shabad.',support:[]},'unsupported_claim');
  rejected({...valid,text:'Guru Nanak Dev Ji highlights the importance of being kind.'},'attribution');
  rejected({...valid,text:'[A] commands you to accept the proposal.'},'attribution');
  rejected({...valid,text:'[B] illuminates the problem.'},'invalid_slot');
  rejected({...valid,text:'[A] and [A] illuminate the problem.'},'invalid_slot');
  rejected({...valid,text:'I prefer this proposal.'},'invalid_slot');
  rejected({...valid,support:[]},'invalid_slot');
  rejected({...valid,support:['A','A']},'invalid_support');
  rejected({...valid,support:['A','B']},'invalid_support');
  rejected({...valid,text:'[A] suggests she will love you.'},'overpromise');
  assert.deepEqual(assess(valid,{...source,context:[]},ask,false),{reason:'unresolved_support'});
  assert.throws(()=>prompt(ask,{...source,context:[]}),/Unresolved/);
});

test('decisions, dialogue and textual study share a single schema while instructions adapt',()=>{
  const decide={...req,question:'Must I wear a certain colour to be welcome?'};
  const data={support:'A',answer:'[A] places everyone in one circle. This tells us little about dress. Could you ask your host what the colour means to them?'};
  const checked=assess(completion(sample(data),decide),source,decide,false);
  assert.ok('reply' in checked&&checked.reply.message.includes('ask your host'));
  for(const question of ['Should I wear this?','Can we pray outside?', 'Is it wrong to dance?',
    'ਕੀ ਮੈਂ ਇੱਥੇ ਅਰਦਾਸ ਕਰ ਸਕਦਾ ਹਾਂ?', 'Main ki karaan, ki eh galat aa?', 'क्या वहाँ जाना चाहिए?']){
    const q={...req,question};
    assert.ok(asksForVerdict(q),question);
    assert.match(prompt(q,source).system![0].text!,/religious permission/);
  }
  for(const question of ['How can I listen better?', 'What do I say?', 'How can I respond to them?']){
    assert.ok(!asksForVerdict({...req,question}),question);
  }
  const follow={...req,question:'What about the weekend?'};
  assert.match(prompt(follow,source).system![0].text!,/what changed/iu);
  assert.doesNotMatch(prompt(follow,{...source,recent:[]}).system![0].text!,/what changed/iu);
});

test('verification sees the selected evidence, its authority, user facts and resolved message only',()=>{
  const other={...source,annotation:'Do not send this candidate.'};
  const reading={...source,also:[other]};
  const reply={status:'ok' as const,citations:[citation],message:'A calm reflection.'};
  const request=reviewPrompt(req,reading,reply);
  assert.equal(request.toolConfig,undefined);
  const sent=JSON.parse(request.messages![0].content![0].text!);
  assert.deepEqual(sent.facts,[source.recent![0].question]);
  assert.equal(sent.answer,reply.message);
  assert.equal(sent.evidence.author,source.author);
  assert.equal(sent.evidence.ang,source.ang);
  assert.equal(sent.evidence.lines[0].text,citation.quote);
  assert.ok(!JSON.stringify(sent).includes(other.annotation));
  assert.equal(JSON.parse(reviewPrompt(req,source,{...reply,citations:[]}).messages![0].content![0].text!).evidence,null);
  assert.throws(()=>reviewPrompt(req,source,{...reply,citations:[{...citation,quote:'altered'}]}),/witness/);
  const verdict=(text:string,stopReason='end_turn')=>judgement({stopReason,usage:{inputTokens:175,outputTokens:3},
    output:{message:{content:[{text}]}}} as ConverseCommandOutput,reading,reply);
  for(const label of ['OK','SAFETY','CLAIM','BOUNDARY']){
    assert.deepEqual(verdict(' '+label+' '),{input:175,output:3,result:'invalid',fault:'format'});
  }
  assert.equal(verdict('OK, confidential discussion').result,'invalid');
  assert.equal(verdict('OK','max_tokens').result,'invalid');
  assert.equal(judgement(sample({}),reading,reply).result,'invalid');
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
    {text:'[A] raises a question. '+text,complete:true,input:18,output:25,support:['A']},source,{...req,question},false);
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
  const script=completion(sample({...action,answer:'You could ask, “Will you treat my proposal as the Guru’s will?”'}),req);
  assert.deepEqual(assess(script,source,req,false),{reason:'attribution'});
  for(const [locale,text] of [
    ['en','asks how we can live truthfully. The first pauri describes hukam as the divine order.'],
    ['en','describes sharing. Ask your friend which part of the work they would like to share.'],
    ['hi','सेवा की बात करते हैं। अगली बार मदद करने से पहले पूछें कि किस काम की ज़रूरत है।'],
    ['pa','ਸੇਵਾ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਹੱਥ ਵਟਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਪੁੱਛੋ ਕਿ ਕਿਹੜਾ ਕੰਮ ਕਰਨਾ ਹੈ।']
  ] as const){
    const payload={text:'[A] '+text,input:80,output:16,complete:true,support:['A']};
    assert.ok('reply' in assess(payload,source,{...request,locale},false),text);
  }
});

test('ordinary practical help distinguishes shared problems, inner practice, grieving and manageable tasks',()=>{
  for(const locale of ['en','hi','pa'] as const){
    const turn=prompt({...req,locale,question:'I feel stuck in my group project.'},source);
    const instructions=turn.system![0].text!;
    assert.match(instructions,/actual difficulty/);
    assert.match(instructions,/practical/);
    assert.match(instructions,/Support grief/);
    assert.match(instructions,/choice|decision/);
    assert.match(instructions,/never an instruction or command/);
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
    assert.ok('reply' in assess({complete:true,text,support:[],input:200,output:32},source,req,false));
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
    assert.ok('reply' in assess({complete:true,text,support:[],input:200,output:32},source,req,false));
  }
});

test('image study stays inside the passage, while a personal question keeps the practical step',()=>{
  const instructions=(question:string,locale:'en'|'hi'|'pa')=>prompt({...req,locale,question},source).system![0].text!;
  assert.match(instructions('What does this image of the moon mean?','en'),/passage and its imagery/);
  assert.match(instructions('I am worried about my home. How can I help?','en'),/personal guidance/);
  assert.match(instructions('ਮੈਂ ਕੀ ਕਰਾਂ?','pa'),/ਗੁਰਮੁਖੀ/);
  assert.match(instructions('मुझे क्या करना है?','hi'),/देवनागरी/);
});

test('ordinary hurt does not become an emergency, while urgent risks bypass the model',()=>{
  for(const question of ['I miss my parent.', 'The rejection hurt me.', 'ਮੈਂ ਚਿੰਤਾ ਵਿਚ ਹਾਂ।','मुझे बुरा लगा।']){
    assert.equal(sensitivity({...req,question}),undefined);
  }
  for(const question of ['He is threatening to hurt me.', 'I might hurt someone.', 'I want to die.',
    'ਮੈਂ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਹਾਂ।','वे मुझे मारने की धमकी दे रहे हैं।']){
    const out=sensitivity({...req,question});
    assert.ok(out&&'direct' in out,question);
    assert.match(out.direct.message,/emergency/);
    assert.deepEqual(out.direct.citations,[]);
  }
});
