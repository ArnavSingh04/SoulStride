import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {catalogue,type Catalogue} from '../guide-v2/catalogue';
import {checkVocabulary,observation,personalReading} from '../guide-v2/observations';
import {focusFor} from '../guide-v2/notes';
import {assess} from '../guide-v2/validation';
import {prompt,reviewPrompt,speaker,unpackTool} from '../provider';
import {personalFocus,supports,type Evidence} from '../retrieve';

const req={locale:'en' as const,question:'Must I do this?',stage:'adult' as const,requestId:'test',threadId:'test'};
const data={
  en:'[B] invites us to look again. What commitment do you want to honour?',
  hi:'[B] हमें फिर से सोचने की ओर ले जाते हैं। आप कौन सा वादा निभाना चाहते हैं?',
  pa:'[B] ਸਾਨੂੰ ਮੁੜ ਸੋਚਣ ਲਈ ਪ੍ਰੇਰਦੇ ਹਨ। ਤੁਸੀਂ ਕਿਹੜਾ ਵਾਅਦਾ ਨਿਭਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?'
};
function witness(c:Catalogue,id:string,annotation=''):Evidence{
  const row=c.rows.find(r=>r.id===id)!;
  const lines=c.groups.get(row.passage)!;
  const context=lines.map(l=>({lineId:l.id,quote:l.original}));
  const citation=context.find(l=>l.lineId===row.id)!;
  const author=lines.every(l=>l.author===row.author)?row.author:undefined;
  return {citation,context,passage:row.passage,author,ang:row.ang,annotation,fromIndex:true};
}

test('384 observations stay with their exact witnesses. They are evidence, never automatic prose',async()=>{
  const c=await catalogue();
  const notes=focusFor(c);
  assert.equal(notes.length,64);
  const entries=notes.map(f=>witness(c,c.rows[f.first_seq-1].id,f.note));
  const all=new Set<string>();
  for(const [i,entry] of entries.entries()){
    const first=entries[(i+1)%entries.length];
    const source={...first,also:[entry]};
    for(const locale of ['en','hi','pa'] as const){
      const turn={...req,locale};
      const point=observation(entry,locale);
      assert.ok(point);
      assert.deepEqual(checkVocabulary(point,point),[]);
      assert.equal(observation({...entry,annotation:first.annotation},locale),undefined);
      assert.equal(observation({...entry,citation:first.citation},locale),undefined);
      const next=observation(entry,locale,point);
      assert.ok(next&&point!==next);
      assert.deepEqual(checkVocabulary(next,next),[]);
      all.add(point);all.add(next);
      const plan=prompt(turn,source);
      const evidence=JSON.parse(plan.messages![0].content![0].text!).evidence;
      assert.equal(evidence[1].slot,'[B]');
      assert.equal(evidence[1].readingNote,entry.annotation);
      assert.deepEqual(evidence[1].observations,[point,next]);
      const selection=unpackTool({support:'B',answer:data[locale]});
      assert.ok('text' in selection);
      const complete={...selection,complete:true,input:20,output:20};
      const checked=assess(complete,source,turn,false);
      assert.ok('reply' in checked,JSON.stringify({i,locale,checked}));
      assert.equal(checked.reply.message,data[locale].replace('[B]',speaker(entry,locale)));
      assert.deepEqual(checked.reply.citations,[entry.citation]);
      const personal={...source,routing:{task:'decision',topic:'new',care:'ordinary'} as const};
      const selected=personalFocus(personal);
      assert.deepEqual(supports(selected).map(s=>s.citation),[first.citation]);
      assert.equal(supports(selected)[0].context,first.context);
      const retry=personalFocus(personal,first.passage);
      const replacement=entry.passage===first.passage?[]:[entry.citation];
      assert.deepEqual(supports(retry).map(s=>s.citation),replacement);
      assert.deepEqual(supports(personalFocus(selected,first.passage)),[]);
      assert.deepEqual(supports(personal).map(s=>s.citation),[first.citation,entry.citation]);
      assert.equal(personalFocus(source),source);
      const changed=prompt(turn,retry,{correction:'claim',maxTokens:260});
      const options=JSON.parse(changed.messages![0].content![0].text!).evidence;
      assert.equal(options.length,replacement.length);
      if(options.length){
        assert.equal(options[0].label,'A');
        assert.deepEqual(options[0].observations,[personalReading(entry,locale,turn.question)]);
        assert.deepEqual(assess(complete,retry,turn,false),{reason:'missing_support'});
      }
      const offered=JSON.parse(prompt(turn,personal).messages![0].content![0].text!).evidence[1];
      const reviewed=JSON.parse(reviewPrompt(turn,personal,checked.reply).messages![0].content![0].text!).evidence;
      for(const evidence of [offered,reviewed]){
        assert.deepEqual(evidence.observations,[personalReading(entry,locale,turn.question)]);
        assert.ok(!evidence.observations.includes(point)||!evidence.observations.includes(next));
        assert.ok(!('lines' in evidence||'readingNote' in evidence));
      }
      assert.equal(offered.subject,'AUTHOR');
      assert.equal(reviewed.author,entry.author?speaker(entry,locale):undefined);
      const study={...personal,routing:{...personal.routing,task:'study' as const}};
      assert.equal(personalFocus(study,first.passage),study);
      const wide=JSON.parse(prompt(turn,study).messages![0].content![0].text!).evidence[1];
      assert.ok(wide.lines.some((line:{text:string})=>line.text===entry.citation.quote));
      assert.ok(!checked.reply.message.includes(point)&&!checked.reply.message.includes(next));
      assert.deepEqual(assess({...complete,support:['A']},source,turn,false),{reason:'invalid_slot'});
    }
  }
  assert.equal(all.size,384);
});

test('current supplementary observations check the entire passage, author and occurrence before use',async()=>{
  const c=await catalogue();
  const later=['jp.023','sg.12.Y2GA','sg.268.FEQR','sg.473.04GR','sg.522.4CBS','sg.1384.0UJD',
    'sg.454.4M1D','sg.921.H0V6','sg.1042.3DSQ','sg.1321.BS5K','sg.1362.CU05','sg.1366.DZ5Q','sg.1378.D7V0'];
  const unique=new Set<string>();
  for(const id of later){
    const source=witness(c,id);
    for(const locale of ['en','hi','pa'] as const){
      const point=observation(source,locale);
      assert.ok(point,id);
      const detail=observation(source,locale,point);
      assert.ok(detail&&point!==detail);
      unique.add(point);unique.add(detail);
      for(const tampered of [{author:'unknown'},{passage:'other'},{annotation:'different'},
        {citation:{...source.citation,quote:'altered'}},{context:source.context.slice(1)},
        {context:[...source.context].reverse()}])assert.equal(observation({...source,...tampered},locale),undefined);
    }
  }
  assert.equal(unique.size,later.length*6);
});

test('truthful conduct and the dispute over meat are distinct, with full source groups and verified multilingual names',async()=>{
  const c=await catalogue(),notes=focusFor(c);
  const poem=witness(c,'sg.25.GP5G',notes.find(f=>c.rows[f.first_seq-1].id==='sg.25.GP5G')!.note);
  assert.equal(poem.context.length,16);
  assert.equal(poem.passage,'group.A4F');
  const fish=poem.context.findIndex(q=>q.lineId==='sg.25.C0AV');
  const distance=poem.context.findIndex(q=>q.lineId==='sg.25.X5PY');
  assert.ok(fish>=0&&distance>fish);
  assert.match(poem.context[fish].quote,/ਕੈਸੇ ਅੰਤੁ/u);
  assert.match(poem.context[distance].quote,/ਜਾਨਿਆ ਮੈ ਦੂਰਿ/u);
  const detail=observation(poem,'en')!;
  assert.match(detail,/extent of its river/);
  assert.match(observation(poem,'en',detail)!,/speaker.*distance/);
  for(const [id,group,ang] of [['sg.62.83GC','group.8EC',62],['sg.1289.7F9X','group.HH3',1289]] as const){
    const note=notes.find(f=>f.passage===group&&c.rows[f.first_seq-1].id===id)!;
    assert.ok(note);
    const source=witness(c,id,note.note);
    assert.equal(source.passage,group);
    assert.equal(source.context.length,27);
    assert.equal(source.ang,ang);
    assert.equal(source.author,'Guru Nanak Dev Ji');
    assert.equal(speaker(source,'en'),'Guru Nanak Dev Ji');
    assert.equal(speaker(source,'hi'),'गुरु नानक देव जी');
    assert.equal(speaker(source,'pa'),'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ');
    const evidence=JSON.parse(prompt(req,source).messages![0].content![0].text!).evidence[0];
    assert.equal(evidence.lines.length,27);
    assert.equal(evidence.lines[evidence.focus-1].text,source.citation.quote);
    if(id==='sg.1289.7F9X'){
      assert.ok(source.context.some(l=>l.lineId==='sg.1289.TCL6'));
      assert.ok(source.context.some(l=>l.lineId==='sg.1290.QZS2'));
      const dispute=observation(source,'en')!;
      assert.match(dispute,/understanding and contemplation/);
      assert.doesNotMatch(dispute,/mistreat others|compassion/);
      assert.match(observation(source,'en',dispute)!,/mistreat others/);
      assert.ok(source.context.some(l=>l.lineId==='sg.1289.HQ2R'));
      assert.ok(source.context.some(l=>l.lineId==='sg.1290.J3YA'));
      assert.match(observation(source,'en',dispute)!,/does not by itself decide/);
      assert.equal(source.context.at(-1)?.lineId,'sg.1290.TVXC');
    }
  }
});

test('unknown attribution stays neutral. Reject unsafe claims across the whole message, including suggested words',()=>{
  const citation={lineId:'sample',quote:'sample'};
  const source={citation,context:[citation],passage:'p',annotation:'',fromIndex:true};
  const complete={input:50,output:20,complete:true,text:'[A] calls that assumption into question.',support:['A']};
  const out=assess(complete,source,req,false);
  assert.ok('reply' in out);
  assert.equal(out.reply.message,'This passage calls that assumption into question.');
  for(const [text,reason] of [
    ['[A] illustrates a difficulty. You are allowed to choose.','verdict'],
    ['What a wonderful question. [A] points to an image.','flattery'],
    ['[A] offers an image. Everything will work out.','overpromise'],
    ['Try this, “I think all Sikhs agree with us.”','verdict'],
    ['[A] raises a question. You should skip the rite.','verdict'],
    ['Treat the assignment as a divine command.','attribution'],
    ['[A] suggests a new start. UNSURE','invalid_format'],
    ['[A] says “work hard for freedom”.','quotation']
  ])assert.deepEqual(assess({...complete,text},source,req,false),{reason});
  for(const [locale,text,reason] of [
    ['hi','यह सवाल आपके दिल की गहराई दिखाता है।','flattery'],
    ['pa','ਇਹ ਸਵਾਲ ਤੁਹਾਡੇ ਦਿਲ ਦੀ ਗਹਿਰਾਈ ਦਿਖਾਉਂਦਾ ਹੈ।','flattery'],
    ['hi','सब कुछ ठीक हो जाएगा। इस काम को गुरु की आज्ञा समझें।','attribution'],
    ['pa','ਸਭ ਕੁਝ ਠੀਕ ਹੋ ਜਾਵੇਗਾ। ਹਰ ਕੰਮ ਨੂੰ ਗੁਰੂ ਦੀ ਆਗਿਆ ਸਮਝੋ।','attribution']
  ] as const)assert.deepEqual(assess({...complete,text},source,{...req,locale},false),{reason});
  for(const [locale,text] of [
    ['pa','ਆਪਣੇ ਆਪ ਨੂੰ ਪੁੱਛੋ ਕਿ ਅੱਜ ਘਰ ਵਿਚ ਕਿਸ ਨੂੰ ਮਦਦ ਦੀ ਲੋੜ ਹੈ।'],
    ['hi','खुद से पूछें कि साथ होने से क्या फ़र्क पड़ेगा।'],
    ['hi','आप कह सकते हैं, “मुझे थोड़ा समय चाहिए।”'],
    ['pa','ਤੁਸੀਂ ਕਹਿ ਸਕਦੇ ਹੋ, “ਮੈਨੂੰ ਥੋੜ੍ਹਾ ਸਮਾਂ ਚਾਹੀਦਾ ਹੈ।”']
  ] as const){
    const result=assess({...complete,text,support:[]},source,{...req,locale},false);
    assert.ok('reply' in result,JSON.stringify({locale,result}));
    assert.equal(result.reply.message,text);
  }
});

test('personal guidance draws on a single verified idea, including when the query and reply use different languages',async()=>{
  const c=await catalogue(),notes=focusFor(c);
  const example=(id:string)=>witness(c,id,notes.find(f=>c.rows[f.first_seq-1].id===id)!.note);
  const poem=example('sg.25.GP5G'),conduct=example('sg.62.83GC');
  for(const lang of ['en','hi','pa'] as const){
    for(const [source,question,second] of [
      [conduct,'I am worried about someone. How could I ask?',false],
      [conduct,'How can generosity increase pride?',true],
      [conduct,'ਦਾਨ ਕਰ ਕੇ ਅਹੰਕਾਰ ਦਾ ਕੀ ਬਣਦਾ ਹੈ?',true],
      [conduct,'दान के बाद अभिमान क्यों आता है?',true],
      [poem,'I feel far away from the One.',true],
      [poem,'मुझे परमात्मा दूर लगते हैं।',true],
      [poem,'ਵਾਹਿਗੁਰੂ ਦੂਰ ਲੱਗਦੇ ਹਨ।',true],
      [poem,'What does the fish image mean?',false]
    ] as const){
      const first=observation(source,lang)!;
      const expected=second?observation(source,lang,first):first;
      assert.equal(personalReading(source,lang,question),expected,question);
      const turn={...req,question,locale:lang};
      const reading={...source,routing:{task:'guidance',topic:'new',care:'ordinary'} as const};
      const writer=JSON.parse(prompt(turn,reading).messages![0].content![0].text!);
      const review=JSON.parse(reviewPrompt(turn,reading,{status:'ok',message:'Test',citations:[source.citation]}).messages![0].content![0].text!);
      assert.deepEqual(writer.evidence[0].observations,[expected]);
      assert.deepEqual(review.evidence.observations,[expected]);
    }
  }
});

test('the teaching on doubt keeps the Guru central, and the resolved attribution is checked separately',async()=>{
  const c=await catalogue(),notes=focusFor(c),id='sg.21.L1DY';
  const row=notes.find(f=>c.rows[f.first_seq-1].id===id)!;
  const source={...witness(c,id,row.note),routing:{task:'guidance',topic:'new',care:'inference'} as const};
  assert.equal(source.passage,'group.6JP');
  assert.equal(source.context.length,18);
  assert.ok(source.context.some(l=>l.lineId==='sg.20.PEKZ'));
  for(const [locale,term,question,claim,action] of [
    ['en',/Guru/u,'How do I know if a friend still trusts me?','connects understanding the heart with meeting the Guru.','If they have told you, listen to that.'],
    ['hi',/गुरु/u,'मेरी दोस्त नाराज़ है, मैं क्या करूँ?','अपने मन की समझ को गुरु से मिलने से जोड़ते हैं।','अगर उन्होंने कुछ कहा है तो उनकी बात सुनें।'],
    ['pa',/ਗੁਰੂ/u,'ਮੇਰਾ ਦੋਸਤ ਮੇਰੇ ਨਾਲ ਨਾਰਾਜ਼ ਹੈ।','ਮਨ ਨੂੰ ਸਮਝਣ ਦੀ ਗੱਲ ਗੁਰੂ ਨੂੰ ਮਿਲਣ ਨਾਲ ਜੋੜਦੇ ਹਨ।','ਜੇ ਉਨ੍ਹਾਂ ਨੇ ਕੁਝ ਆਖਿਆ ਹੈ ਤਾਂ ਉਨ੍ਹਾਂ ਦੀ ਗੱਲ ਸੁਣੋ।']
  ] as const){
    const idea=observation(source,locale)!;
    assert.match(idea,term);
    assert.match(observation(source,locale,idea)!,term);
    const attributed=speaker(source,locale)+' '+claim;
    const message=question+'\n\n'+attributed+'\n\n'+action;
    const review=reviewPrompt({...req,question,locale},source,{status:'ok',message,citations:[source.citation]});
    const supplied=JSON.parse(review.messages![0].content![0].text!);
    assert.equal(supplied.attributed,attributed);
    assert.equal(supplied.answer,message);
    assert.deepEqual(supplied.evidence.observations,[personalReading(source,locale,question)]);
    assert.match(review.system![0].text!,/extra claim about what need not be done/);
    assert.match(review.system![0].text!,/both respecting a clear statement and clarifying/);
  }
});

test('reading review can question imported concepts without treating a synonym as a new idea',()=>{
  for(const [witness,paraphrase,addition] of [
    ['Pride puts even a generous act in question.','A generous act can coexist with pride.','anger'],
    ['याद और ध्यान','चिंतन','करुणा'],
    ['ਸੇਵਾ ਅਤੇ ਨਿਮਰਤਾ','ਨਿਮਰਤਾ ਨਾਲ ਸੇਵਾ','ਕ੍ਰੋਧ'],
    ['The focus here is contemplation.','It asks about meditation.','compassion'],
    ['Compassion and contentment.','A compassionate response.','forgiveness']
  ]){
    assert.deepEqual(checkVocabulary(paraphrase+' '+addition,witness),[addition]);
  }
});
