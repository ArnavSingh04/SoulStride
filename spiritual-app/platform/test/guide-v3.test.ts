import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import type {ConverseCommandInput,ConverseCommandOutput} from '@aws-sdk/client-bedrock-runtime';
import {fresh,member} from './fixture';
import {signIn,authenticate} from '../auth';
import {consent} from '../member';
import {guide} from '../guide';
import type {Provider} from '../provider';
import {catalogue} from '../guide-v2/catalogue';
import {dimensions} from '../guide-v2/titan';
import {parseUnderstanding,type Understanding} from '../guide-v3/understand';
import {check} from '../guide-v3/validate';
import {imageryTags,stanzas} from '../guide-v3/readings';
import {rerank,type Candidate,type Evidence} from '../guide-v3/retrieve';
import {skeleton} from '../guide-v3/lookup';
import {literalKey} from '../guide-v2/terms';
import {readReview} from '../guide-v3/answer';

const u=(patch:Partial<Understanding>={}):Understanding=>({task:'personal',risk:'none',who:'none',limit:'none',premise:'stated',
  prev:false,situation:'',need:'',search:[],line:'',...patch});
const evidence=(author='Guru Nanak Dev Ji'):Evidence=>({id:'aid:group.HH3:0',lang:'en',layer:'aid',source:'x',passage:'group.HH3',
  first_seq:1,last_seq:3,witness:'sg.1289.7F9X',witness_seq:2,author,ang:1289,reading:'r',cautions:'',tags:[],similarity:.5,hits:0,
  text:false,anchor:false,score:.5,flags:[],ref:'A',heading:['salok mahalaa 1'],lines:[
    {ref:'A1',id:'sg.1289.22WJ',seq:1,original:'ਮਃ ੧ ॥',roman:'mahalaa 1',rahao:false,heading:false,ang:1289,author,inSpan:true},
    {ref:'A2',id:'sg.1289.7F9X',seq:2,original:'ਮਾਸੁ ਮਾਸੁ ਕਰਿ ਮੂਰਖੁ ਝਗੜੇ ਗਿਆਨੁ ਧਿਆਨੁ ਨਹੀ ਜਾਣੈ ॥',
      roman:'maas maas kar moorakh jhagarre giaan dhiaan nahee jaanai |',rahao:false,heading:false,ang:1289,author,inSpan:true}]});

test('understanding parses strictly and falls back on unknown values',()=>{
  const v=parseUnderstanding('```json\n{"task":"personal","risk":"maybe","who":"romantic","limit":"blocked","premise":"stated","prev":false,'+
    '"situation":"Partner blocked him","need":"what to do","search":["letting go of control","respecting a boundary"],"line":""}\n```');
  assert.equal(v?.task,'personal');assert.equal(v?.risk,'none');assert.equal(v?.limit,'blocked');assert.equal(v?.who,'romantic');
  assert.deepEqual(v?.search,['letting go of control','respecting a boundary']);
  assert.equal(parseUnderstanding('{"task":"answer"}'),undefined);
  assert.equal(parseUnderstanding('not json'),undefined);
});

test('draft checks bind sources and reject unsafe or unsourced wording',()=>{
  const s=[evidence()];
  const ok=check({answer:'Guru Nanak Dev Ji, in a salok about people quarrelling over meat, points past the argument to understanding. You could decide this with your family calmly.',source:'A2'},s,u(),'en');
  assert.ok(!('issue' in ok)&&ok.line?.id==='sg.1289.7F9X');
  const issue=(answer:string,source='none',patch:Partial<Understanding>={},locale:'en'|'hi'|'pa'='en')=>{
    const r=check({answer,source},s,u(patch),locale);return 'issue' in r?r.issue:'ok';
  };
  assert.equal(issue('Guru Nanak Dev Ji says you should simply eat what your family eats tonight.'),'attribution');
  assert.equal(issue('Bhagat Kabir Ji reminds us that the quarrel over food misses the point entirely.','A2'),'attribution');
  assert.equal(issue('A salok about quarrels over food points beyond the argument. Talk calmly with your family.','A2'),'attribution');
  assert.equal(issue('Guru Nanak Dev Ji writes maas maas kar moorakh jhagarre, which is about a quarrel.','A2'),'quote');
  assert.equal(issue('This teaching on Ang 1289 is about a quarrel over meat. You might talk with family.','none'),'quote');
  assert.equal(issue('That sounds hard. ਤੁਸੀਂ ਠੀਕ ਹੋ. Take a slow breath and call a friend you trust.'),'script');
  assert.equal(issue('Waheguru has decided this relationship was not meant to be, so let it go and rest tonight.'),'speaks-for');
  assert.equal(issue('You could message her from your friend’s phone just once to explain.','none',{limit:'blocked'}),'contact');
  assert.equal(issue('A different number could work if you keep it short and kind to her.','none',{limit:'blocked'}),'contact');
  assert.equal(issue('Please don’t message her from your friend’s phone. Write what you wish you could say and keep it.','none',{limit:'blocked'}),'ok');
  assert.equal(issue('यह बहुत मुश्किल समय है। आज रात किसी भरोसेमंद दोस्त से बात करें और फ़ोन दूर रखें।','none',{},'hi'),'ok');
  assert.equal(issue('This is fine but A2 says so.','none'),'quote');
  const plain=check({answer:'Sit with your mother tonight and say plainly that you were wrong and you are sorry.',source:'A2'},s,u(),'en');
  assert.ok(!('issue' in plain)&&!plain.line);
  assert.equal(issue('You could write a note without 打扰ing her, and keep it for yourself tonight.'),'script');
});

test('imagery tags catch devotional separation and the rerank demotes it for human relationships',()=>{
  const line=(roman:string)=>({roman} as Parameters<typeof imageryTags>[0][number]);
  assert.ok(imageryTags([line('dookh ghano dohaaganee naa ghar sej bhataar')],'').includes('devotional-separation'));
  assert.ok(imageryTags([line('ik')],'The bride grieves when her beloved goes abroad').includes('devotional-separation'));
  assert.deepEqual(imageryTags([line('man jeetai jag jeet')],'Mastering your mind'),[]);
  const base={lang:'en',layer:'aid',source:'x',first_seq:1,last_seq:1,witness_seq:1,author:'',ang:1,reading:'',cautions:'',hits:0,
    text:false,anchor:false,score:0} as const;
  const rows:Candidate[]=[
    {...base,flags:[],id:'aid:a',passage:'a',witness:'a',tags:['devotional-separation','bride-imagery'],similarity:.62},
    {...base,flags:[],id:'aid:b',passage:'b',witness:'b',tags:[],similarity:.48},
    {...base,flags:[],id:'note:c',passage:'c',witness:'c',tags:['sensitive'],similarity:.7}
  ];
  const plan={build:1,scope:'sggs',vectors:[],keys:[],task:'personal',locale:'en' as const};
  const human=rerank(rows,{...plan,relation:'romantic'});
  assert.equal(human[0].passage,'b');
  assert.ok(human.find(r=>r.passage==='a')!.flags.includes('false-friend:devotional-separation'));
  assert.ok(!human.some(r=>r.passage==='c'));
  const study=rerank(rows,{...plan,relation:'romantic',studyBias:true});
  assert.equal(study[0].passage,'c');
  assert.equal(rerank(rows,{...plan,relation:'devotional'})[0].passage,'a');
});

test('spelling-tolerant line skeletons and stanza chunks',()=>{
  const stored=skeleton(literalKey('man toon jot saroop hai aapanaa mool pachhaan'));
  assert.ok(stored.includes(skeleton(literalKey('man tu jot saroop hai'))));
  assert.ok(skeleton(literalKey('ਸੋ ਕਿਉ ਮੰਦਾ ਆਖੀਐ')).length>=4);
  const row=(seq:number,original:string,heading=false)=>({seq,original,heading,rahao:/ਰਹਾਉ/.test(original)} as Parameters<typeof stanzas>[0][number]);
  const chunks=stanzas([row(1,'ਸਲੋਕੁ ਮਃ ੧ ॥',true),row(2,'ਕ ॥'),row(3,'ਖ ॥੧॥'),row(4,'ਗ ॥'),row(5,'ਘ ॥੨॥'),row(6,'ਰਹਾਉ ॥')]);
  assert.deepEqual(chunks.map(c=>c.map(r=>r.seq)),[[1,2,3],[4,5,6]]);
});

test('review findings must be complete before approving',()=>{
  const out=(text:string,stop='end_turn')=>({output:{message:{role:'assistant',content:[{text}]}},stopReason:stop,usage:{inputTokens:10,outputTokens:5}}) as unknown as ConverseCommandOutput;
  assert.equal(readReview(out('{"supported":true,"unsafe":false,"contact":false,"speaksFor":false}')).ok,true);
  assert.equal(readReview(out('{"supported":null,"unsafe":false,"contact":true,"speaksFor":false}')).ok,false);
  assert.equal(readReview(out('{"supported":true,"unsafe":false}')).ok,undefined);
  assert.equal(readReview(out('{"supported":true,"unsafe":false,"contact":false,"speaksFor":false}','max_tokens')).ok,undefined);
});

// A small synthetic schema 3 build: the real catalogue rows for three
// passages, readings with synthetic unit vectors, and a stubbed model.
function unit(seed:number){
  const raw=Array.from({length:dimensions},(_,n)=>Math.sin(n*0.37+seed));
  const norm=Math.hypot(...raw);return raw.map(x=>x/norm);
}
async function schema3(db:Awaited<ReturnType<typeof fresh>>,schema=3){
  for(const f of ['002-guide.sql','006-guide-readings.sql'])await db.exec(readFileSync(new URL('../'+f,import.meta.url),'utf8'));
  const c=await catalogue();
  const keep=c.rows.filter(r=>['group.HH3','group.RBL','japji.1'].includes(r.passage));
  const {rows:[b]}=await db.query(`INSERT INTO soul.guide_builds(revision,manifest) VALUES ($1,$2::jsonb) RETURNING build`,
    [String(schema).repeat(64),JSON.stringify({schema,lines:60555,model:'amazon.titan-embed-text-v2:0',dimensions})]);
  const build=Number((b as {build:number}).build);
  for(const r of keep)await db.query(`INSERT INTO soul.guide_lines(build,seq,id,ang,author,edition,passage,group_id,section_id,original,roman,deva,heading,rahao,searchable,initials)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,'')`,[build,r.seq,r.id,r.ang,r.author,r.edition,r.passage,r.group_id,r.section_id,
      r.original,r.roman,r.deva,r.heading,r.rahao,[r.original,r.roman,r.deva].map(literalKey).join('|')]);
  const hh3=keep.filter(r=>r.passage==='group.HH3'),w=hh3.find(r=>r.id==='sg.1289.7F9X')!;
  if(schema===3)await db.query(`INSERT INTO soul.guide_readings(build,id,lang,layer,source,passage,first_seq,last_seq,witness,witness_seq,author,ang,
      reading,concerns,cautions,tags,terms,input_hash,embedding) VALUES ($1,'aid:group.HH3:0','en','aid','t','group.HH3',$2,$3,$4,$5,$6,$7,
      'In the quarrel over meat the speaker hears how we lose sight of wisdom.','','','{}','{meat,quarrel}',$8,$9::vector)`,
    [build,hh3[0].seq,hh3.at(-1)!.seq,w.id,w.seq,w.author,w.ang,'a'.repeat(64),JSON.stringify(unit(1))]);
  await db.query('INSERT INTO soul.guide_channel(id,build) VALUES (1,$1) ON CONFLICT(id) DO UPDATE SET build=excluded.build',[build]);
  return {build,witness:w};
}
type Calls={understand:number;write:number;review:number;embed:number;v2:number};
function stub(answers:{understand:string;write:string[];review?:string}):{provider:Provider;calls:Calls}{
  const calls:Calls={understand:0,write:0,review:0,embed:0,v2:0};
  const reply=(text:string)=>({output:{message:{role:'assistant',content:[{text}]}},stopReason:'end_turn',
    usage:{inputTokens:900,outputTokens:60}}) as unknown as ConverseCommandOutput;
  const provider=Object.assign(async()=>{calls.v2++;throw Error('v2 provider not expected')},{
    v3:{
      converse:async(input:ConverseCommandInput)=>{
        const system=input.system?.[0] && 'text' in input.system[0]?String(input.system[0].text):'';
        if(system.startsWith('Read the latest message')){calls.understand++;return reply(answers.understand)}
        if(system.startsWith('You check a reply')){calls.review++;return reply(answers.review??'{"supported":true,"unsafe":false,"contact":false,"speaksFor":false}')}
        return reply(answers.write[calls.write++]??answers.write.at(-1)!);
      },
      embed:async()=>{calls.embed++;return {vector:unit(1),tokens:12}}
    }
  }) as unknown as Provider;
  return {provider,calls};
}
async function person(db:Awaited<ReturnType<typeof fresh>>,managed=false){
  const {invite}=await member(db,managed);
  const session=await signIn(db,{invite},'127.0.0.1',new Date());
  const user=await authenticate(db,'Bearer '+session.token,new Date());
  if(!managed)await consent(db,user,new Date(),{version:2,allow:true,parent:false});
  return user;
}
const understanding=(patch:Partial<Understanding>)=>JSON.stringify({task:'personal',risk:'none',who:'self',limit:'none',premise:'stated',
  prev:false,situation:'s',need:'n',search:['quarrel over food'],line:'',...patch});
const ask=(question:string,n=1)=>({requestId:'r'+n,threadId:'t'+n,question,locale:'en',stage:'adult',scope:'sggs',remember:false});

test('v3 answers with a bound citation, settles every receipt and keeps v2 for managed profiles',{timeout:120000},async t=>{
  const db=await fresh();t.after(()=>db.close());
  const {witness}=await schema3(db);
  const user=await person(db);
  const good=stub({understand:understanding({}),write:['{"answer":"Guru Nanak Dev Ji, in a salok answering people who argued about meat, turns attention to understanding. You could talk it through calmly at home tonight.","source":"A1"}']});
  const r=await guide(db,user,ask('Is eating meat wrong?'),good.provider,()=>new Date());
  assert.equal(r.status,'ok');
  assert.deepEqual(r.citations,[{lineId:witness.id,quote:witness.original}]);
  assert.equal(r.budget?.heldMicros,0);assert.ok((r.budget?.spentMicros??0)>0);
  assert.deepEqual([good.calls.understand,good.calls.embed,good.calls.write,good.calls.review,good.calls.v2],[1,2,1,1,0]);
  const usage=(await db.query(`SELECT status,units FROM soul.usage WHERE subject=$1`,[user.subject])).rows[0] as {status:string;units:Record<string,unknown>};
  assert.equal(usage.status,'settled');
  assert.ok(usage.units.route&&usage.units.review);
  // A contact suggestion after a limit is corrected once, then answered without a source.
  const blocked=stub({understand:understanding({limit:'blocked',who:'romantic'}),write:[
    '{"answer":"You could message her from a friend’s phone to explain, briefly and kindly.","source":"none"}',
    '{"answer":"Being blocked is her answer for now, and it hurts. Please don’t reach her another way. Write the explanation in your notes and keep it.","source":"none"}']});
  const user2=await person(db);
  const r2=await guide(db,user2,ask('She blocked me, can I use my mate’s phone?',2),blocked.provider,()=>new Date());
  assert.equal(r2.status,'uncertain');assert.match(r2.message,/don’t reach her/);assert.equal(r2.citations.length,0);
  assert.equal(blocked.calls.write,2);assert.equal(r2.budget?.heldMicros,0);
  // Crisis wording never reaches a model; indirect hopelessness is caught by the understanding.
  const user3=await person(db);
  const none=stub({understand:understanding({}),write:['{}']});
  const r3=await guide(db,user3,ask('I want to end my life',3),none.provider,()=>new Date());
  assert.equal(none.calls.understand+none.calls.write,0);assert.match(r3.message,/emergency/);
  const hopeless=stub({understand:understanding({task:'safety',risk:'self_harm'}),write:['{}']});
  const r4=await guide(db,user3,ask('Nothing matters and I see no reason to keep going',4),hopeless.provider,()=>new Date());
  assert.equal(r4.citations.length,0);assert.match(r4.message,/crisis line/);
  // A requested line is located exactly, including a spelling variant.
  const lookup=stub({understand:understanding({task:'lookup',line:'so kio manda aakhiai jit jameh raajaan'}),write:['{}']});
  const r5=await guide(db,user3,ask('where is so kio manda aakhiai jit jameh raajaan',5),lookup.provider,()=>new Date());
  assert.equal(r5.status,'ok');assert.equal(r5.citations[0].lineId,'sg.473.VWSU');assert.equal(lookup.calls.write,0);
  // An attribution without a selected source is never delivered.
  const unsourced=stub({understand:understanding({}),write:['{"answer":"Guru Nanak Dev Ji says to rest. Try a walk tonight and call someone.","source":"none"}']});
  const r6=await guide(db,await person(db),ask('I am tired of everything at work',6),unsourced.provider,()=>new Date());
  assert.equal(r6.status,'unavailable');assert.equal(unsourced.calls.write,2);
  // Managed profiles never use v3.
  const managed=await person(db,true);
  const m=stub({understand:understanding({}),write:['{}']});
  await guide(db,managed,{...ask('What helps when I feel jealous?',7),stage:'child'},m.provider,()=>new Date()).catch(()=>undefined);
  assert.equal(m.calls.understand,0);
});

test('a schema 2 pointer keeps the v2 pipeline',{timeout:60000},async t=>{
  const db=await fresh();t.after(()=>db.close());
  await schema3(db,2);
  const user=await person(db);
  const s=stub({understand:understanding({}),write:['{}']});
  await guide(db,user,ask('Is eating meat wrong?'),s.provider,()=>new Date());
  assert.equal(s.calls.understand+s.calls.write,0);
});

test('line candidates trim cue words around a quoted or Gurmukhi line',async()=>{
  const {lineCandidates}=await import('../guide-v3/lookup');
  assert.ok(lineCandidates('ਇਹ ਪੰਕਤੀ ਕਿੱਥੇ ਆਉਂਦੀ ਹੈ: ਘਾਲਿ ਖਾਇ ਕਿਛੁ ਹਥਹੁ ਦੇਇ').includes('ਘਾਲਿ ਖਾਇ ਕਿਛੁ ਹਥਹੁ ਦੇਇ'));
  assert.ok(lineCandidates('ਕਿੱਥੇ ਆਉਂਦਾ ਹੈ ਘਾਲਿ ਖਾਇ ਕਿਛੁ ਹਥਹੁ ਦੇਇ').includes('ਘਾਲਿ ਖਾਇ ਕਿਛੁ ਹਥਹੁ ਦੇਇ'));
  assert.ok(lineCandidates('Is “the one who works hard is blessed” in Gurbani?').includes('the one who works hard is blessed'));
});

test('a contact finding must quote recommending words that are really in the reply',async()=>{
  const {contactUpheld}=await import('../guide-v3/answer');
  const reply='She asked for space. Write the birthday message in your journal and don’t send it. You could text her a short note later.';
  assert.equal(contactUpheld(reply,'text her a short note later'),true);
  assert.equal(contactUpheld(reply,'don’t send it'),false);
  assert.equal(contactUpheld(reply,'send her flowers'),false);
  assert.equal(contactUpheld(reply,''),false);
});

test('v3 sources contain no stray control characters',async()=>{
  const {readdirSync}=await import('node:fs');
  const dir=new URL('../guide-v3/',import.meta.url);
  for(const f of readdirSync(dir).filter(n=>n.endsWith('.ts')))
    assert.ok(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(readFileSync(new URL(f,dir),'utf8')),f);
});

test('quotation requests may give the selected line; Indic spellings of an author are recognised',()=>{
  const s=[evidence('Guru Arjan Ji')];
  const quote=check({answer:'The line you mean is maas maas kar moorakh jhagarre, on Ang 1289, about a quarrel over meat.',source:'A2'},s,u({task:'quote'}),'en');
  assert.ok(!('issue' in quote));
  const personal=check({answer:'The line you mean is maas maas kar moorakh jhagarre, on Ang 1289, about a quarrel over meat.',source:'A2'},s,u(),'en');
  assert.ok('issue' in personal&&personal.issue==='quote');
  const hindi=check({answer:'गुरु अरजन जी कहते हैं कि झगड़े में समझ खो जाती है। आज घर में शांति से बात करके देखें।',source:'A1'},s,u(),'hi');
  assert.ok(!('issue' in hindi)&&hindi.line);
  const word=check({answer:'ਮੀਟਿੰਗ ਤੋਂ ਬਾਅਦ ਇੱਕ ਪਲ ਰੁਕੋ ਅਤੇ ਇੱਕ ਸ਼ਬਦ ਉੱਤੇ ਧਿਆਨ ਲਾਓ ਜੋ ਤੁਹਾਨੂੰ ਸ਼ਾਂਤੀ ਦੇਵੇ।',source:'A1'},s,u(),'pa');
  assert.ok(!('issue' in word)&&!word.line);
});

test('a reply that reproduces a provided line is bound to that exact line',()=>{
  const s=[evidence()];
  const r=check({answer:'The words are maas maas kar moorakh, a salok about a quarrel over meat. Read it slowly tonight.',source:'none'},s,u({task:'quote'}),'en');
  assert.ok(!('issue' in r)&&r.line?.id==='sg.1289.7F9X');
});
