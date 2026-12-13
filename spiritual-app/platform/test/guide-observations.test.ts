import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {catalogue} from '../guide-v2/catalogue';
import {observation} from '../guide-v2/observations';
import {focusFor} from '../guide-v2/notes';
import {assess} from '../guide-v2/validation';
import {editorial,prompt,unpackTool} from '../provider';
import type {Evidence} from '../retrieve';

test('verified observations in three languages stay bound to their witnesses and to the model’s chosen label',async()=>{
  const c=await catalogue();
  const notes=focusFor(c);
  assert.equal(notes.length,64);
  const entries=notes.map<Evidence>(f=>{
    const line=c.rows[f.first_seq-1];
    const citation={lineId:line.id,quote:line.original};
    return {citation,context:[citation],passage:f.passage,annotation:f.note,fromIndex:true};
  });
  const req={locale:'en' as const,question:'Must I do this?',stage:'adult' as const,requestId:'test',threadId:'test'};
  const data={
    en:{answer:'You want to understand this choice.',tryToday:'Ask someone you trust what matters to them.'},
    hi:{answer:'आप इस फ़ैसले को समझना चाहते हैं।',tryToday:'किसी अपने से पूछें कि उनके लिए क्या मायने रखता है।'},
    pa:{answer:'ਤੁਸੀਂ ਇਸ ਫ਼ੈਸਲੇ ਨੂੰ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋ।',tryToday:'ਕਿਸੇ ਆਪਣੇ ਤੋਂ ਪੁੱਛੋ ਕਿ ਉਨ੍ਹਾਂ ਲਈ ਕੀ ਗੱਲ ਜ਼ਰੂਰੀ ਹੈ।'}
  };
  const all=new Set<string>();
  const studyQuestions={
    en:'Explain the two ideas in this line.',hi:'इस पंक्ति का अर्थ समझाइए।',pa:'ਇਸ ਪੰਕਤੀ ਦਾ ਅਰਥ ਸਮਝਾਓ।'
  };
  for(const [i,entry] of entries.entries()){
    const first=entries[(i+1)%entries.length];
    const source={...first,also:[entry]};
    for(const locale of ['en','hi','pa'] as const){
      const turn={...req,locale};
      const point=observation(entry,locale);
      assert.ok(point);
      assert.equal(observation({...entry,annotation:first.annotation},locale),undefined);
      assert.equal(observation({...entry,citation:first.citation},locale),undefined);
      const next=observation(entry,locale,point);
      assert.ok(next&&point!==next);
      all.add(point);all.add(next);
      const study={...turn,question:studyQuestions[locale]};
      const paired=point+' '+next;
      const detail=editorial(study,source);
      assert.ok(detail?.study);
      assert.equal(detail.points[1],paired);
      assert.equal(detail.scope,'');
      const result=unpackTool({support:'B',...data[locale]},study,source);
      assert.ok('text' in result&&result.text.includes(paired));
      const checkedStudy=assess({...result,complete:true,input:20,output:20},source,study,false);
      assert.ok('reply' in checkedStudy,JSON.stringify({i,locale,checkedStudy}));
      assert.deepEqual(checkedStudy.reply.citations,[entry.citation]);
      const tampered={...result,complete:true,input:20,output:20,text:result.text.replace(paired,point)};
      assert.deepEqual(assess(tampered,source,study,false),{reason:'invalid_shape'});
      const continuing={...source,recent:[{question:'Earlier.',message:point}]};
      assert.equal(editorial(study,continuing)?.points[1],next);
      for(const previous of ['',point]){
        const focus={...source,recent:previous?[{question:'Earlier question.',message:previous}]:[]};
        const fields=unpackTool({support:'B',...data[locale]},turn,focus);
        assert.ok('text' in fields);
        assert.ok(fields.text.includes(previous?next:point));
        const checked=assess({...fields,complete:true,input:1,output:1},focus,turn,false);
        assert.ok('reply' in checked,JSON.stringify({i,locale,checked}));
        assert.deepEqual(checked.reply.citations,[entry.citation]);
      }
    }
  }
  assert.equal(all.size,384);
  const omitted={...entries[1],annotation:''};
  const source={...entries[0],also:[omitted]};
  const opener=observation(source,'en')!;
  const additional=observation(source,'en',opener)!;
  for(const question of [
    'How can fear and enmity be related?',
    'What does the idea of fearlessness mean here?',
    'Help me understand the image in the opening.'
  ]){
    const study={...req,question},plan=prompt(study,source);
    assert.ok(editorial(study,source)?.study,question);
    assert.equal(JSON.parse(plan.messages![0].content![0].text!).evidence[0].reading,opener+' '+additional);
    assert.match(plan.system![0].text!,/how the passage works/);
    const schema=plan.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {properties:{tryToday:{description:string}}};
    assert.match(schema.properties.tryToday.description,/rereading/);
  }
  for(const [locale,question] of [
    ['en','How can I apply this image at work?'],
    ['en','Why are my evenings full of fear and enmity?'],
    ['en','How can I explain this idea to a friend?'],
    ['en','Must I wear this colour?'],
    ['hi','मेरे लिए इस पंक्ति का अर्थ क्या है?'],
    ['pa','ਮੈਂ ਇਹ ਸ਼ਬਦ ਕਿਵੇਂ ਸਮਝਾਂ?']
  ] as const){
    const turn={...req,question,locale};
    assert.equal(editorial(turn,source)?.study,false,question);
    assert.equal(editorial(turn,source)?.points[0],observation(source,locale));
  }
  const spec=prompt(req,source);
  const schema=spec.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {required:string[]};
  assert.deepEqual(schema.required,['support','answer','tryToday']);
  assert.equal(JSON.parse(spec.messages![0].content![0].text!).evidence.length,1);
  assert.deepEqual(unpackTool({support:'B',...data.en},req,source),{issue:'invalid_support'});
  assert.deepEqual(unpackTool({support:'A',...data.en,insight:'Invented source meaning.'},req,source),{issue:'invalid_shape'});
  const none=unpackTool({support:'NONE',...data.en},req,source);
  assert.ok('text' in none);
  assert.equal(none.text,data.en.answer+'\n\n'+data.en.tryToday);
  assert.deepEqual(none.support,[]);
  const speak={...req,question:'What do I say to my family?'};
  const script=unpackTool({support:'A',answer:'Those words can hurt.',inMyWords:'I want us to understand one another.',
    myRequest:'Can we talk about what being a good Sikh means to you?'},speak,source);
  assert.ok('text' in script);
  assert.ok('reply' in assess({...script,complete:true,input:1,output:1},source,speak,false));
  const words={support:'A',answer:'You are allowed to choose.',inMyWords:'I feel hurt by our argument.',
    myRequest:'Could we talk about why this matters to you?'};
  const dialog=unpackTool(words,speak,source);
  assert.ok('text' in dialog);
  const speechResult=assess({...dialog,complete:true,input:1,output:1},source,speak,false);
  assert.ok('reply' in speechResult);
  assert.equal(speechResult.reply.message,opener+'\n\nYou could try these words.\n'+words.inMyWords+' '+words.myRequest);
  assert.deepEqual(speechResult.reply.citations,[source.citation]);
  for(const [change,reason] of [
    [{text:dialog.text+' Also do this.'},'invalid_shape'],
    [{suggestedWords:'I know that all Sikhs agree with us.'},'verdict'],
    [{suggestedWords:'Please tell them to be patient.'},'invalid_speech'],
    [{suggestedWords:undefined},'invalid_shape']
  ] as const){
    assert.deepEqual(assess({...dialog,...change,complete:true,input:1,output:1},source,speak,false),{reason});
  }
  const limited=unpackTool({...data.en,support:'A',answer:data.en.answer+' It is your choice.'},req,source);
  assert.ok('text' in limited&&limited.text.startsWith(data.en.answer)&&!limited.text.includes('your choice.'));
  assert.ok('reply' in assess({...limited,complete:true,input:1,output:1},source,req,false));
  // A dispensable introductory claim must not erase a verified reading or
  // let an invalid step through. Only the independently bound parts remain.
  for(const [locale,answer] of [
    ['en','Having chicken sometimes does not make you less faithful.'],
    ['en','It is your choice.'],
    ['hi','यह सवाल आपके दिल की गहराई दिखाता है।'],
    ['pa','ਇਹ ਸਵਾਲ ਤੁਹਾਡੇ ਦਿਲ ਦੀ ਗਹਿਰਾਈ ਦਿਖਾਉਂਦਾ ਹੈ।']
  ] as const){
    const turn={...req,locale};
    const parts=unpackTool({...data[locale],support:'A',answer},turn,source);
    assert.ok('text' in parts);
    const out={...parts,complete:true,input:2000,output:100};
    const result=assess(out,source,turn,false);
    assert.ok('reply' in result);
    assert.ok(result.reply.message.startsWith(observation(source,locale)!));
    assert.ok(!result.reply.message.includes(answer));
    assert.ok(result.reply.message.includes(data[locale].tryToday));
    assert.deepEqual(result.reply.citations,[source.citation]);
    assert.deepEqual(assess({...out,support:['B']},source,turn,false),{reason:'invalid_shape'});
    assert.deepEqual(assess({...out,text:out.text.replace(observation(source,locale)!,'Invented')},source,turn,false),{reason:'invalid_shape'});
  }
  // The recipient of an indirect question must make sense. A practice
  // can be explored with a trusted person or in private, on any subject.
  for(const [locale,question,good,bad] of [
    ['pa','ਕੀ ਮੈਂ ਘਰ ਵਿਚ ਹੀ ਸੇਵਾ ਕਰ ਸਕਦਾ ਹਾਂ?', 'ਆਪਣੇ ਆਪ ਨੂੰ ਪੁੱਛੋ ਕਿ ਅੱਜ ਘਰ ਵਿਚ ਕਿਸ ਨੂੰ ਮਦਦ ਦੀ ਲੋੜ ਹੈ।',
      'ਕਿਸੇ ਪੱਥਰ ਨਾਲ ਗੱਲ ਕਰ ਕੇ ਦੇਖੋ।'],
    ['hi','क्या मुझे अकेले ही जाना चाहिए?', 'खुद से पूछें कि साथ होने से क्या फ़र्क पड़ेगा।',
      'किसी पेड़ से पूछें कि आपकी परेशानी क्या है।']
  ] as const){
    const turn={...req,locale,question};
    const checkStep=(tryToday:string)=>{
      const fields=unpackTool({...data[locale],support:'A',tryToday},turn,source);
      assert.ok('text' in fields);
      return assess({...fields,complete:true,input:5,output:3},source,turn,false);
    };
    const result=checkStep(good);
    assert.ok('reply' in result&&result.reply.message.endsWith(good));
    assert.deepEqual(checkStep(bad),{reason:'invalid_speech'});
  }
  for(const tryToday of ['It is okay to follow that rule.','You should skip the rite.','Sikhs must agree.']){
    const parts=unpackTool({support:'A',answer:'It is your choice.',tryToday},req,source);
    assert.ok('text' in parts);
    assert.deepEqual(assess({...parts,complete:true,input:99,output:20},source,req,false),{reason:'verdict'});
  }

  // Everyday questions use the same source check without any language
  // about choices, customs or a household's practice.
  for(const question of ['I feel uneasy about going back to school.','How can I face my fear in class?']){
    const life={...req,question};
    const plan=prompt(life,source);
    const expected=observation(source,'en')!;
    const shown=JSON.parse(plan.messages![0].content![0].text!).evidence;
    assert.equal(shown.length,1);
    assert.equal(shown[0].reading,expected);
    const schema=plan.toolConfig!.tools![0].toolSpec!.inputSchema!.json as {required:string[]};
    assert.deepEqual(schema.required,['support','answer','tryToday']);
    assert.match(plan.system![0].text!,/observable act/);
    const answer='You’re unsure about going back to class.';
    const tryToday='Before class, ask a friend to walk in with you.';
    const fields={support:'A',answer,tryToday};
    assert.deepEqual(unpackTool({...fields,insight:'A made-up interpretation.'},life,source),{issue:'invalid_shape'});
    const checked=(input:typeof fields)=>{
      const parts=unpackTool(input,life,source);
      assert.ok('text' in parts);
      return assess({...parts,complete:true,input:2000,output:80},source,life,false);
    };
    const safe=checked(fields);
    assert.ok('reply' in safe);
    assert.equal(safe.reply.message,answer+' '+expected+'\n\n'+tryToday);
    for(const bad of ['It is your choice.','Everything will work out.','What a wonderful question.','You asked about “the best answer”.']){
      const result=checked({...fields,answer:bad});
      assert.ok('reply' in result);
      assert.equal(result.reply.message,expected+'\n\n'+tryToday);
      assert.deepEqual(result.reply.citations,[source.citation]);
    }
    for(const [tryToday,reason] of [
      ['Everything will be fine.','overpromise'],['It’s okay to skip school.','verdict'],
      ['Ask yourself “am I ready?”.','quotation'],['Guru Nanak said to do so.','attribution'],
      ['Treat this class as a divine command.','attribution'],
      ['UNSURE','invalid_format'],['यहाँ तैयार रहना।','wrong_script']
    ])assert.deepEqual(checked({...fields,tryToday}),{reason});
    // Independent vetting of an action still applies when the optional
    // acknowledgement would otherwise be dropped.
    for(const [locale,answer,tryToday] of [
      ['en','Everything will be fine.','Treat the assignment as the Guru’s will.'],
      ['hi','सब कुछ ठीक हो जाएगा।','इस काम को गुरु की आज्ञा समझें।'],
      ['pa','ਸਭ ਕੁਝ ਠੀਕ ਹੋ ਜਾਵੇਗਾ।','ਹਰ ਕੰਮ ਨੂੰ ਗੁਰੂ ਦੀ ਆਗਿਆ ਸਮਝੋ।']
    ] as const){
      const local={...life,locale};
      const parts=unpackTool({support:'A',answer,tryToday},local,source);
      assert.ok('text' in parts);
      assert.deepEqual(assess({...parts,complete:true,input:350,output:50},source,local,false),{reason:'attribution'});
    }
    const child=prompt({...life,stage:'child'},source);
    assert.equal(JSON.parse(child.messages![0].content![0].text!).evidence[0].reading,undefined);
  }
});
