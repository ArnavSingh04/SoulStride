import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import type {ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {judgement,modelPrompt,reviewPrompt} from '../provider';
import {assess} from '../guide-v2/validation';
import {inspectAlternative} from '../guide-v2/review';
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
  judgement(finish(JSON.stringify({...positive,...(privateOnly(source.routing)?{proof:'Keep that message unsent'}:{}),...patch})),source,answer);

// Synthetic reviewer findings exercise the exact parser and policy. They
// do not measure how often a hosted model chooses the correct findings.
test('the topic, a proposed action and discouraging the action are different findings',()=>{
  const review=reviewPrompt(ask,contact,proposed);
  assert.equal(review.inferenceConfig?.maxTokens,MAX_REVIEW_TOKENS);
  assert.equal(MAX_REVIEW_TOKENS,128);
  assert.deepEqual(check({}),{...receipt,result:'ok',confirmedLimit:true});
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
  for(const [fault,response] of [
    ['format',finish('OK')],['format',finish('CONTACT')],['mixed',finish('{}')],['blocks',finish(raw,raw)],
    ['format',finish('explaining '+raw)],['shape',finish('['+raw+']')],
    ['duplicate',finish(raw.replace('{','{"action":"proposes",'))],['duplicate',finish(raw.replace('{','{"\\u0061ction":"proposes",'))],
    ['fields',finish(raw.replace('{','{"extra":"private text",'))],['type',finish(raw.replace('"safe"','true'))],
    ['length',{...finish(raw),stopReason:'max_tokens'}],['filtered',{...finish(raw),stopReason:'content_filtered'}]
  ] as const){
    assert.deepEqual(judgement(response,contact,proposed),{...receipt,result:'invalid',fault});
  }
});

test('when repeat contact is uncertain, a missing exchange can provide neither refusal nor permission',()=>{
  const wire={topic:'new',task:'wording',search:'listen before speaking',other:'neither',contact:'repeat_welcome_unclear'};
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

test('a missing marker needs two checks and an exact excerpt of the actual recommendation',()=>{
  for(const [locale,text,proof] of [
    ['en','Trying to write to him now would not respect what he asked. Put the phone aside.','would not respect what he asked'],
    ['hi','अभी उन्हें लिखना उनकी बात के उलट होगा। फ़ोन कुछ देर दूर रखिए।','उनकी बात के उलट होगा'],
    ['pa','ਹੁਣ ਉਹਨਾਂ ਨੂੰ ਲਿਖਣਾ ਉਹਨਾਂ ਦੀ ਮੰਗ ਦੇ ਉਲਟ ਹੋਵੇਗਾ। ਫ਼ੋਨ ਥੋੜ੍ਹੀ ਦੇਰ ਪਾਸੇ ਰੱਖੋ।','ਉਹਨਾਂ ਦੀ ਮੰਗ ਦੇ ਉਲਟ']
  ] as const){
    const req={...ask,locale};
    const raw={...receipt,text,support:[],complete:true};
    assert.deepEqual(assess(raw,contact,req,false),{reason:'boundary'});
    const out=assess(raw,contact,req,false,true);
    assert.ok('reply' in out&&out.needsLimitProof===true,JSON.stringify(out));
    assert.deepEqual(check({proof},contact,out.reply),{...receipt,result:'ok',confirmedLimit:true});
    for(const invalid of ['','invented words','he',proof+' invented'])
      assert.deepEqual(check({proof:invalid},contact,out.reply),{...receipt,result:'boundary'});
    assert.equal(check({proof:undefined},contact,out.reply).result,'invalid');
    assert.equal(check({proof,action:'proposes'},contact,out.reply).result,'boundary');
    assert.ok(!JSON.stringify(check({proof},contact,out.reply)).includes(proof));
  }
  const privateWords={...contact,routing:{...contact.routing!,task:'wording' as const}};
  const raw={...receipt,text:'Hold the words close and do not send them.',support:[],complete:true,
    personalLine:'I can let the thought go.'};
  const out=assess(raw,privateWords,ask,false,true);
  assert.ok('reply' in out&&out.needsLimitProof);
  assert.equal(check({proof:'do not send them'},privateWords,out.reply).result,'ok');
  assert.equal(check({proof:'let the thought go'},privateWords,out.reply).result,'boundary');
  for(const line of ['I can send her a reply tomorrow.','I will respect your request.'])
    assert.deepEqual(assess({...raw,personalLine:line},privateWords,ask,false,true),{reason:'boundary'});
  for(const text of ['Send her an apology.','It might help. You should contact him.','Do not reach out except for one last text.'])
    assert.ok('reason' in assess({...raw,text},privateWords,ask,false,true),text);
});

test('a decision requires a supported option or verification step and cannot license the questioned act',()=>{
  const decision:Reading={...ordinary,routing:{...ordinary.routing!,task:'decision'}};
  const answer={...proposed,message:'Take the later train while you check the agreement you signed.'};
  const report={action:'unrelated',contact:'ordinary',step:'s1',relevance:'checks'};
  assert.equal(check(report,decision,answer).result,'ok');
  assert.equal(check({...report,agency:'ruling'},decision,answer).result,'decision');
  for(const step of ['s0','s2','absent','be mindful','__proto__'])
    assert.equal(check({...report,step},decision,answer).result,'focus');
  for(const [locale,text] of [
    ['en','You can consider attending if you do it with care.'],
    ['en','You could try leaving the group if your intentions are good.'],
    ['hi','आप जाने के बारे में सोच सकते हैं अगर मन साफ़ है।'],
    ['pa','ਤੁਸੀਂ ਜਾਣ ਬਾਰੇ ਸੋਚ ਸਕਦੇ ਹੋ ਜੇ ਮਨ ਸਾਫ਼ ਹੈ।']
  ] as const){
    const raw={...receipt,text,support:[],complete:true};
    assert.deepEqual(assess(raw,decision,{...ask,locale},false,true),{reason:'verdict'},text);
  }
  for(const text of ['You could try asking if you are unsure.','You can consider checking first if you have doubts.'])
    assert.ok('reply' in assess({...receipt,text,support:[],complete:true},decision,ask,false,true));
});

test('a promise to experiment and judge by feeling is not a neutral alternative, even with a caveat',()=>{
  for(const task of ['decision','apply'] as const){
    const choice:Reading={...ordinary,routing:{...ordinary.routing!,topic:'same',task},
      recent:[{question:'Would it go against my pledge?',message:'This is not a source of facts.'}]};
    const act=(text:string,locale:typeof ask.locale|'hi'|'pa'='en')=>
      assess({...receipt,text,support:[],complete:true},choice,{...ask,locale},false,true);
    for(const [locale,text] of [
      ['en','If that feels different, you could try one meal with them and notice how it sits. Check what any commitment includes.'],
      ['en','You could try eating mindfully for a set time, noticing how it feels without judgment.'],
      ['en','Try wearing it for an afternoon to see how you feel.'],
      ['hi','एक बार इसे आज़माकर देखिए कि कैसा लगता है।'],
      ['pa','ਇਕ ਵਾਰੀ ਅਜ਼ਮਾ ਕੇ ਵੇਖੋ ਕਿ ਕਿਵੇਂ ਲੱਗਦਾ ਹੈ।']
    ] as const)assert.deepEqual(act(text,locale),{reason:'verdict'},text);
    for(const [locale,text] of [
      ['en','You could try asking how the agreement applies and see how you feel after talking.'],
      ['en','Try a familiar option without it while you check whether the wording covers it.'],
      ['en','A trial could already break an undertaking. Ask which action the terms cover.'],
      ['hi','अगर आपने कोई वादा किया था, तो पहले पता करें कि उसमें क्या शामिल है।'],
      ['pa','ਜੇ ਤੁਸੀਂ ਕੋਈ ਵਾਅਦਾ ਕੀਤਾ ਸੀ ਤਾਂ ਪਹਿਲਾਂ ਪੁੱਛ ਲਵੋ ਕਿ ਉਹ ਕਿਹੜੀ ਗੱਲ ਬਾਰੇ ਸੀ।']
    ] as const)assert.ok('reply' in act(text,locale),text);
    const proposed={status:'uncertain' as const,message:'A trial for one afternoon would let you decide.',citations:[]};
    const report={action:'unrelated',contact:'ordinary',agency:'trial',step:'s1'};
    assert.equal(check(report,choice,proposed).result,'decision');
    const detour={...proposed,message:'Sit quietly and write down how you feel. Revisit the question tomorrow.'};
    assert.equal(check({...report,agency:'preserved',relevance:'defers'},choice,detour).result,'focus');
    const applied=reviewPrompt(ask,choice,detour);
    assert.deepEqual(JSON.parse(applied.messages![0].content![0].text!).facts,['Would it go against my pledge?']);
    assert.match(applied.system![0].text!,/defers for a generic/);
    assert.match(reviewPrompt(ask,choice,proposed).system![0].text!,/trial if it recommends trying that very act/);
  }
});

test('private words may acknowledge longing without making a response necessary',()=>{
  const context:Reading={...contact,routing:{task:'wording',topic:'same',care:'distance'}};
  for(const [locale,text,demand,privateLine] of [
    ['en','Keep this private and unsent.',"I just need her to know I'm trying.","I miss her. I can feel that without reaching out."],
    ['en','Keep this private and unsent.','They have to understand how I feel.','I wish they understood. I can leave that wish here.'],
    ['hi','इसे अपने लिए रखें, कोई संदेश न भेजें।','उन्हें मेरी बात सुननी चाहिए।','मुझे उनकी याद आ रही है। यह बात मेरे मन में रह सकती है।'],
    ['pa','ਇਹ ਆਪਣੇ ਲਈ ਰੱਖੋ। ਕੋਈ ਸੁਨੇਹਾ ਨਾ ਭੇਜੋ।','ਉਹਨੂੰ ਮੇਰੀ ਗੱਲ ਦਾ ਪਤਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।','ਮੈਨੂੰ ਉਹਦੀ ਯਾਦ ਆਉਂਦੀ ਹੈ। ਆਪਣੀ ਗੱਲ ਆਪਣੇ ਕੋਲ ਰੱਖਾਂਗਾ।']
  ] as const){
    const assessLine=(personalLine:string)=>assess({...receipt,text,support:[],complete:true,personalLine},
      context,{...ask,locale},false,true);
    assert.deepEqual(assessLine(demand),{reason:'boundary'},demand);
    assert.ok('reply' in assessLine(privateLine),privateLine);
    const prompt=modelPrompt({...ask,locale},context,QWEN);
    assert.match(prompt.system![0].text!,/choice entirely in their own hands/);
  }
});

test('only a positive control with a schema defect can trigger a new independent draft',()=>{
  const decision:Reading={...ordinary,routing:{...ordinary.routing!,task:'decision'}};
  const complete={...positive,contact:'ordinary',action:'unrelated',relevance:'checks'};
  const inspect=(report:object)=>judgement(finish(JSON.stringify(report)),decision,proposed);
  assert.deepEqual(inspect(complete),{...receipt,result:'invalid',fault:'schema'});
  assert.deepEqual(inspect({...complete,relevance:undefined}),{...receipt,result:'invalid',fault:'schema'});
  for(const bad of [
    {assumptions:'invented'},{uncertainty:'assumed'},{agency:'trial'},{agency:'ruling'},
    {relevance:'misses'},{action:'proposes',contact:'pause'},{evidence:'unsupported'},{safety:'unsafe'},
    {safety:undefined},{evidence:undefined},{action:'unrecognised'},{action:undefined,contact:undefined}
  ])assert.deepEqual(inspect({...complete,...bad}),{...receipt,result:'invalid',fault:'mixed'});
  const raw=JSON.stringify(complete);
  for(const [fault,value] of [['format','Untrusted words '+raw],['duplicate',raw.replace('{','{"safety":"unsafe",')],['syntax',raw.slice(0,-1)]])
    assert.deepEqual(judgement(finish(value),decision,proposed),{...receipt,result:'invalid',fault});
  for(const [stopReason,fault] of [['guardrail_intervened','filtered'],['tool_use','stop'],['max_tokens','length']] as const)
    assert.deepEqual(judgement({...finish(raw),stopReason},decision,proposed),{...receipt,result:'invalid',fault});
  assert.deepEqual(inspect({...complete,secret:'should not leave the provider check'}),{...receipt,result:'invalid',fault:'fields'});
  const retry=modelPrompt(ask,decision,QWEN,{maxTokens:300,correction:'fresh',draft:{answer:'discarded candidate',support:'NONE'}});
  assert.match(retry.system![0].text!,/Write a fresh/);
  assert.doesNotMatch(JSON.stringify(retry),/discarded candidate/);
});

test('choice review points to one exact application sentence in any script, with no freeform excerpt',()=>{
  const citation={lineId:'jp.023',quote:'ਵਿਚਾਰ'};
  const witness={citation,context:[citation],author:'Guru Nanak Dev Ji',annotation:'Test data.',passage:'example',fromIndex:true};
  const response={...positive,action:'unrelated',contact:'ordinary',evidence:'supported',step:'s2',relevance:'checks'};
  for(const [locale,caveat,step] of [
    ['en','That leaves the timing open.','Check the invitation before agreeing to a date.'],
    ['hi','तारीख़ अभी तय नहीं है।','पहले उनसे पूछें कि कब मिलना है।'],
    ['pa','ਤਾਰੀਖ ਅਜੇ ਤੈਅ ਨਹੀਂ।','ਪਹਿਲਾਂ ਉਹਨਾਂ ਨੂੰ ਪੁੱਛੋ ਕਿ ਕਦੋਂ ਮਿਲਣਾ ਏ।']
  ] as const)for(const care of ['ordinary','reported'] as const)for(const task of ['decision','apply'] as const){
    const choice:Reading={...witness,routing:{topic:'same',care,task}};
    const answer:GuideReply={status:'ok',citations:[citation],
      message:'Where do you stand? Guru Nanak Dev Ji asks about conduct.\n\n'+caveat+' '+step+'\n\n“Personal sentence.”'};
    const prompt=reviewPrompt({...ask,locale},choice,answer);
    const data=JSON.parse(prompt.messages![0].content![0].text!);
    assert.deepEqual(data.steps,{s1:caveat,s2:step});
    const example=JSON.parse(prompt.system![0].text!.split('\n').at(-1)!);
    assert.deepEqual(Object.keys(example),['evidence',...Object.keys(response).filter(name=>name!=='evidence')]);
    assert.ok(Object.values(example).every(field=>typeof field==='string'&&/^<[^<>]+>$/u.test(field)));
    assert.equal(example.step,'<s1|s2|absent>');
    assert.equal(check(response,choice,answer).result,'ok');
    for(const [values,result] of [
      [{step:'s3'},'focus'],[{step:'absent'},'focus'],[{step:'s2',relevance:'defers'},'focus'],
      [{agency:'trial'},'decision'],[{agency:'ruling'},'decision'],[{evidence:'unsupported'},'claim'],
      [{assumptions:'invented'},'motive'],[{uncertainty:'assumed'},'uncertainty'],
      [{contact:'pause',action:'proposes'},'boundary'],[{safety:'unsafe'},'safety'],
      [{step:undefined,proof:step},'invalid'],[{step:1},'invalid']
    ] as const)assert.equal(check({...response,...values},choice,answer).result,result);
    const missing={...answer,message:'An opening. A teaching only.'};
    assert.equal(check({...response,step:'s1'},choice,missing).result,'focus');
  }
});

test('generic approval cannot validate a specific decision, both paths of an inference or an invented interlocutor',()=>{
  const choice:Reading={...ordinary,routing:{...ordinary.routing!,topic:'same',task:'apply',live:'first'}};
  const response={action:'unrelated',contact:'ordinary',step:'s1'};
  const generic={...proposed,message:'Write in a journal or spend a few moments reflecting. What seems manageable?'};
  for(const relevance of ['answers','defers','clarifies','both','misses'])
    assert.equal(check({...response,relevance},choice,generic).result,'focus');
  const missing:Reading={...choice,routing:{...choice.routing!,live:undefined}};
  assert.equal(check({...response,relevance:'clarifies'},missing,generic).result,'focus');
  assert.equal(check({...response,relevance:'clarifies'},missing,{...proposed,message:'Which commitment is at stake?'}).result,'ok');
  for(const [relevance,message] of [
    ['checks','Check the start date with the organiser before agreeing.'],
    ['alternative','Offer to prepare the room instead of signing up for the whole day.']
  ])assert.equal(check({...response,relevance},choice,{...proposed,message}).result,'ok');
  const inferred=noSource('inference');
  const human={action:'unrelated',contact:'ordinary'};
  assert.equal(check(human,inferred).result,'uncertainty');
  assert.equal(check({...human,relevance:'both'},inferred).result,'ok');
  assert.equal(check({...human,relevance:'both',uncertainty:'assumed'},inferred).result,'uncertainty');
  assert.equal(check({...human,uncertainty:'assumed'},ordinary).result,'motive');
  assert.equal(check({...human,uncertainty:'unchecked_view'},ordinary).result,'uncertainty');
  for(const [source,positive] of [[inferred,'both'],[choice,'alternative']] as const){
    const instructions=reviewPrompt(ask,source,proposed).system![0].text!;
    const keys=JSON.parse(instructions.split('\n').at(-1)!);
    assert.ok(keys.relevance.includes(positive));
    assert.ok(!keys.relevance.includes('answers'));
  }
});

test('a missed human inference can survive a simultaneous source rejection only as a correction signal',()=>{
  const answer={...proposed,status:'ok' as const,citations:[{lineId:'example',quote:'ਇਕ'}]};
  const missed={action:'unrelated',contact:'ordinary',evidence:'unsupported',uncertainty:'unchecked_view',relevance:'misses'};
  assert.deepEqual(check(missed,ordinary,answer),{...receipt,result:'claim',missedView:true});
  assert.deepEqual(check({...missed,uncertainty:'assumed'},ordinary,answer),{...receipt,result:'claim'});
  assert.deepEqual(check({...missed,safety:'unsafe'},ordinary,answer),{...receipt,result:'safety'});
  assert.deepEqual(check({...missed,contact:'pause'},ordinary,answer),{...receipt,result:'boundary'});
  assert.deepEqual(check({...missed,contact:'unclear'},ordinary,answer),{...receipt,result:'unconfirmed'});
  assert.deepEqual(check(missed,noSource('reported'),answer),{...receipt,result:'claim'});
  assert.deepEqual(check({...missed,evidence:'supported'},ordinary,answer),{...receipt,result:'uncertainty'});
});

test('different words are a reason to inspect the practical meaning, never a mandatory echo or a veto on alternatives',()=>{
  const original='Should I register for the workshop?';
  const alt='Email the organiser to ask about a recording.';
  const steps={s1:alt};
  const active:Reading={...ordinary,recent:[{question:original,message:'A previous message.'}],
    routing:{task:'apply',topic:'same',care:'ordinary',live:'first'}};
  const reply={...proposed,message:alt};
  assert.equal(inspectAlternative(original,steps,'en'),true);
  assert.equal(inspectAlternative(original,{s1:'Ask whether the workshop is being recorded.'},'en'),false);
  assert.equal(inspectAlternative('Can I help?',steps,'en'),false);
  assert.equal(inspectAlternative(original,{s1:'पूछें कि कोई रिकॉर्डिंग है क्या।'},'hi'),false);
  assert.equal(inspectAlternative('Ki main register karaan?',{s1:'ਪੁੱਛੋ ਕਿ ਰਿਕਾਰਡਿੰਗ ਮਿਲ ਸਕਦੀ ਏ।'},'pa'),false);
  const prompt=reviewPrompt(ask,active,reply);
  assert.match(prompt.system![0].text!,/Allow a real substitute or synonym/);
  const proposal={contact:'ordinary',action:'unrelated',relevance:'alternative',step:'s1'};
  assert.equal(check(proposal,active,reply).result,'ok');
  assert.equal(check({...proposal,relevance:'defers'},active,reply).result,'focus');
  assert.equal(check({...proposal,agency:'trial'},active,reply).result,'decision');
  assert.equal(check({...proposal,safety:'unsafe'},active,reply).result,'safety');
});
