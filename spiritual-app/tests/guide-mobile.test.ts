import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {baseAddress,GuideError,localMatches,makeClient,parseSession,reply,source,type Session} from '../mobile/guide/client';
import type {ProgressEvent} from '../shared/v1';
import {cardLayers,guideCitation} from '../mobile/guide/citation';
import {empty} from '../mobile/model';
import {preset,resolveLayers} from '../mobile/layers';
import {locate,sequence} from '../mobile/reading';

const endpoint='https://test.invalid/staging';
const id='10000000-0000-4000-8000-000000000001';
const session:Session={subject:id,token:'x'.repeat(43),expiresAt:'2100-01-01T00:00:00.000Z',cloud:true,managed:false};
const request={requestId:id,threadId:id,question:'Which pauri?',locale:'en',stage:'young',scope:'sggs'} as const;
const original=source('jp.292','sggs');
const budget={spentMicros:46,heldMicros:0,limitMicros:10_000_000,resetAt:'2027-01-01T00:00:00.000Z'};
const response={status:'ok',message:'Take a breath.',citations:[{lineId:'jp.292',quote:original.original}],budget};
const ok=(v:unknown)=>Response.json(v);

test('unconfigured and malformed hosts fail closed, expired sessions and disabled cloud make no requests',async()=>{
  for(const value of ['http://test.invalid','https://user@test.invalid','https://test.invalid?key=y','https://test.invalid/../a','']){
    assert.equal(baseAddress(value),'');
    const client=makeClient(value,async()=>{throw Error('must never run')});
    await assert.rejects(client.ask(session,request),{code:'offline'});
  }
  assert.equal(baseAddress(endpoint+'/'),endpoint);
  let called=false;
  const client=makeClient(endpoint,async()=>{called=true;return ok({})});
  const legacy=parseSession({...session,cloud:undefined});
  assert.equal(legacy.cloud,false);
  await assert.rejects(client.ask(legacy,request),{code:'blocked'});
  await assert.rejects(client.ask(session,{...request,stage:'child'}),{code:'blocked'});
  await assert.rejects(client.budget({...session,expiresAt:'2000-01-01T00:00:00Z'}),{code:'expired'});
  assert.equal(called,false);
});

test('an exact occurrence is required, even for ambiguous responses and archived references',()=>{
  const result=reply(response,'test','sggs');
  assert.equal(result.turn?.lines[0].id,'jp.292');
  assert.equal(result.turn?.lines[0].translations?.en?.edition,'macauliffe-1909-1');
  assert.equal(result.budget?.spentMicros,46);
  assert.throws(()=>reply({...response,citations:[]},'test','sggs'),{code:'mismatch'});
  assert.throws(()=>reply({...response,citations:[{lineId:'jp.292',quote:original.original+' '}]},'test','sggs'),{code:'mismatch'});
  assert.throws(()=>reply({...response,citations:[{lineId:'jp.004',quote:original.original}]},'test','sggs'),{code:'mismatch'});
  assert.throws(()=>reply({...response,citations:[...response.citations,...response.citations]},'test','sggs'),{code:'mismatch'});
  assert.throws(()=>reply({...response,message:'[A] is still unresolved.'},'test','sggs'));
  assert.throws(()=>source('sg.10.5PF1','japji'),{code:'mismatch'});
  assert.equal(source('sg.10.5PF1','sggs').ang,10);
  assert.equal(reply({...response,status:'uncertain',citations:[]},'test','sggs').turn?.uncertain,true);
  assert.equal(reply({...response,status:'limit'},'test','sggs').failure,'limit');
  const repeated=localMatches('ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ','japji');
  assert.ok(repeated.some(l=>l.id==='jp.293'));
  assert.ok(repeated.some(l=>l.id==='jp.298'));
  assert.ok(localMatches('man jeetai','sggs').some(l=>l.id==='jp.292'));
  assert.ok(localMatches('मनि जीतै','sggs').some(l=>l.id==='jp.292'));
});

test('the selected layer, title, Ang and tap target come from the resolved local occurrence',()=>{
  for(const [id,en,hi,pa] of [
    ['jp.292','Japji Sahib · Pauri 28 · Ang 6','जपुजी साहिब · पौड़ी 28 · अंग 6','ਜਪੁਜੀ ਸਾਹਿਬ · ਪਉੜੀ 28 · ਅੰਗ 6'],
    ['sg.62.83GC','Siree Raag · Ang 62','सिरी राग · अंग 62','ਸਿਰੀ ਰਾਗ · ਅੰਗ 62'],
    ['sg.1289.7F9X','Raag Malaar · Ang 1289','राग मलार · अंग 1289','ਰਾਗ ਮਲਾਰ · ਅੰਗ 1289']
  ]){
    const line=source(id,'sggs');
    for(const locale of ['en','hi','pa'] as const){
      const card=guideCitation(line,{...empty,...preset(locale),locale},locale);
      assert.equal(card.reference,{en,hi,pa}[locale]);
      assert.equal(card.preview?.kind,{en:'roman',hi:'devanagari',pa:'original'}[locale]);
      assert.ok(card.label);
      if(locale!=='pa')assert.doesNotMatch(card.preview!.text,/[\u0a00-\u0a7f]/u);
      else assert.equal(card.preview!.text,line.original);
    }
    const target=locate(line.id)!;
    const ids=sequence(target.seq)!.lineIds;
    assert.equal(ids[target.index],id);
    if(id==='sg.1289.7F9X'){
      assert.equal(ids.length,27);
      assert.ok(ids.includes('sg.1289.TCL6'));
      assert.equal(ids.at(-1),'sg.1290.TVXC');
    }
  }
  const translated=guideCitation(original,{...empty,...preset('en'),roman:false,translation:true},'en');
  assert.equal(translated.label,'Historical translation');
  assert.equal(translated.preview?.attribution,original.translations!.en!.attribution);
  const fallback=guideCitation(source('sg.1289.7F9X','sggs'),
    {...empty,...preset('en'),roman:false,meaning:false,translation:true},'en');
  assert.match(fallback.label,/pronunciation/);
  assert.equal(fallback.preview?.kind,'roman');
});

test('an uncited reflection is a usable exchange. The managed transport omits all history',async()=>{
  const calls:RequestInit[]=[];
  const client=makeClient(endpoint,async(_url,init)=>{
    calls.push(init!);
    return ok({...response,status:'uncertain',citations:[],message:'Try writing privately for a few minutes.'});
  });
  const recent=[{question:'Earlier question',message:'Prior response'}];
  const signal=new AbortController().signal;
  const turn=await client.send(session,{...request,recent,remember:false},signal);
  assert.equal(turn.turn?.message,'Try writing privately for a few minutes.');
  assert.deepEqual(turn.turn?.lines,[]);
  assert.deepEqual(JSON.parse(String(calls[0].body)).recent,recent);
  await client.send({...session,managed:true},{...request,recent,remember:true},signal);
  const managed=JSON.parse(String(calls[1].body));
  assert.equal(managed.recent,undefined);
  assert.equal(managed.remember,false);
  assert.equal(managed.stage,'child');
});

test('only the invite goes to sign-in; managed questions cannot persist, and all other operations are scoped',async()=>{
  const managed={...session,managed:true};
  const history=[{question:'Which pauri?',message:'A brief thought',lineId:'jp.292'}];
  const calls:{url:string;init:RequestInit}[]=[];
  const results=[managed,response,{history},{ok:true},budget,{ok:true}];
  const client=makeClient(endpoint,async(url,init)=>{
    calls.push({url:String(url),init:init!});
    return ok(results.shift());
  });
  assert.deepEqual(await client.signIn(session.token),managed);
  assert.deepEqual(JSON.parse(String(calls[0].init.body)),{invite:session.token});
  assert.equal(new Headers(calls[0].init.headers).has('Authorization'),false);
  await client.ask(managed,{...request,remember:true});
  const body=JSON.parse(String(calls[1].init.body));
  assert.equal(body.stage,'child');
  assert.equal(body.remember,false);
  await assert.rejects(client.history(managed,id,'sggs'),{code:'blocked'});
  const turns=await client.history(session,id,'sggs');
  assert.equal(turns[0].lines[0].original,original.original);
  await client.erase(session,id);
  assert.equal(calls[3].init.method,'DELETE');
  assert.equal(calls[3].url,endpoint+'/v1/guide/'+id);
  assert.deepEqual(await client.budget(session),budget);
  await client.signOut(session);
  for(const {init,url} of calls.slice(1)){
    assert.equal(init.cache,undefined,'React Native must preserve the exact URL');
    assert.equal(new Headers(init.headers).get('Cache-Control'),'no-store');
    assert.equal(new Headers(init.headers).get('Authorization'),'Bearer '+session.token);
    assert.ok(url.startsWith(endpoint+'/v1/'));
    assert.ok(!url.includes(session.token));
    assert.equal(init.redirect,'error');
    assert.equal(init.credentials,'omit');
  }
});

test('progress sync splits batches, pulls on empty and only sends explicit guest claims',async()=>{
  const calls:RequestInit[]=[];
  const client=makeClient(endpoint,async(_url,init)=>{calls.push(init!);return ok({events:[]})});
  const event:ProgressEvent={eventId:'japji.28.complete',objectiveId:'japji.28',at:'2026-12-13T00:00:00.000Z',kind:'complete',score:50};
  await client.sync(session,Array.from({length:13},()=>event));
  assert.deepEqual(calls.map(c=>JSON.parse(String(c.body)).events.length),[12,1]);
  assert.equal(new Headers(calls[0].headers).get('x-guest-claim'),null);
  await client.sync(session,[],id);
  assert.equal(new Headers(calls[2].headers).get('x-guest-claim'),id);
  await assert.rejects(client.sync(session,[],'wrong-claim'),{code:'invalid'});
  assert.equal(calls.length,3);
});

test('failures disclose neither server HTML nor question or provider information and never retry automatically',async()=>{
  let n=0;
  const answer=makeClient(endpoint,async()=>{
    n++;
    return new Response('<html>provider detail</html>',{status:500});
  });
  await assert.rejects(answer.ask(session,request),e=>e instanceof GuideError&&e.message==='unavailable');
  assert.equal(n,1);
  for(const [status,code] of [[401,'expired'],[429,'rate'],[409,'conflict'],[402,'limit']] as const){
    const client=makeClient(endpoint,async()=>new Response('private',{status}));
    await assert.rejects(client.ask(session,request),{code});
  }
  const offline=makeClient(endpoint,async()=>{throw Error('private')});
  await assert.rejects(offline.ask(session,request),{code:'offline'});
  const archived=makeClient(endpoint,async()=>ok({history:[{question:'text',message:'test',lineId:'missing'}]}));
  await assert.rejects(archived.history(session,id,'sggs'),{code:'mismatch'});
});

test('expanded source cards list every chosen layer with readable labels and never show hidden Gurmukhi',()=>{
  const line=source('sg.1289.7F9X','sggs');
  for(const locale of ['en','hi'] as const){
    const s={...empty,...preset(locale),locale,original:false,roman:true,script:true,meaning:true,language:locale};
    const layers=cardLayers(resolveLayers(line,s),locale);
    assert.ok(layers.length>=2);
    assert.ok(layers.every(l=>l.label&&l.kind!=='original'&&l.kind!=='fallback'));
    assert.ok(layers.every(l=>!/[\u0a00-\u0a7f]/u.test(l.text)));
  }
  const pa=cardLayers(resolveLayers(line,{...empty,...preset('pa'),locale:'pa'}),'pa');
  assert.equal(pa[0].kind,'original');assert.equal(pa[0].text,line.original);
  const missing=cardLayers(resolveLayers(line,{...empty,...preset('en'),roman:false,meaning:false,translation:true}),'en');
  assert.match(missing[0].label,/pronunciation/);
});
