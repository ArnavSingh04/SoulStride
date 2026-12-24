import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {GuestIdentity,base64url,chooseGuide,needsRenewal,renewBefore,renewMember,type Vault} from '../mobile/guide/access';
import {GuideError,makeClient,type Session} from '../mobile/guide/client';

const endpoint='https://test.invalid';
const uuid=(n:number)=>'10000000-0000-4000-8000-'+String(n).padStart(12,'0');
type Call={path:string;method:string;body:Record<string,unknown>|undefined;auth:string|null};

// A small stand-in for the API's identity, consent, deletion and report routes.
function server(ttl=3600000){
  const ids=new Map<string,{subject:string;consent:boolean;revoked?:boolean}>();
  const tokens=new Map<string,string>();
  const calls:Call[]=[];
  const state={offline:false,lose:false,before:undefined as undefined|((c:Call)=>void)};
  let n=0;
  const transport:typeof fetch=async(url,init)=>{
    const path=String(url).slice(endpoint.length),body=init?.body?JSON.parse(String(init.body)):undefined;
    const call={path,method:String(init?.method),body,auth:new Headers(init?.headers).get('Authorization')};
    calls.push(call);state.before?.(call);
    if(state.offline)throw new TypeError('Network request failed');
    let status=200,reply:unknown;
    if(path==='/v2/identity'){
      let id=ids.get(body.secret);
      if(!id&&!body.renew){id={subject:uuid(++n),consent:false};ids.set(body.secret,id)}
      if(!id)status=401;else if(id.revoked)status=403;
      else{
        const token=('t'+(++n)).padEnd(43,'x');tokens.set(token,body.secret);
        reply={token,subject:id.subject,expiresAt:new Date(Date.now()+ttl).toISOString(),managed:false,cloud:true,anonymous:true};
      }
    }else{
      const secret=tokens.get(call.auth?.slice(7)??''),id=secret?ids.get(secret):undefined;
      if(!id||id.revoked)status=401;
      else if(path==='/v2/consent'){
        if(call.method==='POST'){if(body.allow&&body.adult!==true)status=403;else id.consent=body.allow}
        reply={version:2,allow:id.consent};
      }else if(path==='/v2/account'&&body?.confirm==='delete'){ids.delete(secret!);reply={ok:true}}
      else if(path==='/v2/reports')reply={ok:true,id:uuid(999)};
      else status=404;
    }
    if(state.lose){state.lose=false;throw new TypeError('Connection reset after the server answered')}
    return status===200?Response.json(reply):new Response('{"error":"request_rejected"}',{status,headers:{'content-type':'application/json'}});
  };
  return {ids,calls,state,client:makeClient(endpoint,transport)};
}
function vault(){
  const v={value:null as string|null,writes:0};
  const store:Vault={read:async()=>v.value,write:async x=>{v.value=x;v.writes++},erase:async()=>{v.value=null}};
  return {v,store};
}
let seed=0;
const random=async()=>base64url(new Uint8Array(32).map((_,i)=>(i*31+(++seed)*7)&255));
const guest=(api:ReturnType<typeof server>,box:ReturnType<typeof vault>)=>new GuestIdentity({vault:box.store,client:api.client,random,base:endpoint});

test('device secrets are 43-character base64url and pick the same alphabet as the server',()=>{
  assert.equal(base64url(Uint8Array.from([0xfb,0xff])),'-_8');
  assert.equal(base64url(Uint8Array.from([0,0,0])),'AAAA');
  const secret=base64url(new Uint8Array(32).fill(255));
  assert.match(secret,/^[A-Za-z0-9_-]{43}$/);
});

test('an adult asks with no invitation; restricted and managed profiles never fall back to an anonymous identity',()=>{
  const now=Date.now(),soon=new Date(now+3600000).toISOString(),past=new Date(now-1000).toISOString();
  const member:Session={subject:uuid(1),token:'s'.repeat(43),expiresAt:soon,managed:false,cloud:true};
  const cases:[Partial<Parameters<typeof chooseGuide>[0]>,string][]=[
    [{stage:'adult'},'anonymous'],[{stage:'young'},'anonymous'],[{stage:'teen'},'restricted'],[{stage:'child'},'restricted'],
    // Valid legacy session: unchanged. Expired with this phone's credential: renews silently.
    [{member,stage:'adult'},'member'],[{member:{...member,expiresAt:past},renewable:true,stage:'adult'},'member'],
    // Expired legacy session without a credential: no invitation loop, the phone's identity answers.
    [{member:{...member,expiresAt:past},stage:'adult'},'anonymous'],
    [{member:{...member,expiresAt:past},stage:'teen'},'restricted'],
    [{member:{...member,managed:true},stage:'child'},'member'],
    [{member:{...member,managed:true,expiresAt:past},renewable:true,stage:'child'},'restricted'],
    [{member:{...member,managed:true,expiresAt:past},stage:'adult'},'restricted'],
    [{member:{...member,cloud:false},stage:'adult'},'anonymous'],
    // An invited adult who picks the child setting gets no free typing; an invited teen keeps the old behaviour.
    [{member,stage:'child'},'restricted'],[{member,stage:'teen'},'member']
  ];
  for(const [input,expected] of cases)assert.equal(chooseGuide({renewable:false,now,...input}),expected,JSON.stringify(input));
  assert.equal(needsRenewal({...member,expiresAt:new Date(now+renewBefore-1).toISOString()},now),true);
  assert.equal(needsRenewal(member,now),false);
});

test('consent creates one identity; lost responses, retries and renewal keep it; reinstall starts another',async()=>{
  const api=server(),box=vault(),identity=guest(api,box);
  assert.deepEqual(await identity.load(),{subject:undefined,session:undefined,consent:false,pending:false,blocked:false});
  // Without the adult statement nothing is created or sent.
  await assert.rejects(identity.allow(false),{code:'blocked'});
  assert.equal(api.calls.length,0);assert.equal(box.v.value,null);
  // The secret is saved before the first request. The server answers, the reply is lost.
  api.state.before=c=>{if(c.path==='/v2/identity')assert.ok(box.v.value?.includes(String(c.body?.secret)))};
  api.state.lose=true;
  await assert.rejects(identity.allow(true),{code:'offline'});
  assert.equal(api.ids.size,1);
  const state=await identity.allow(true);
  api.state.before=undefined;
  assert.equal(api.ids.size,1,'the retry reused the same secret');
  assert.equal(state.consent,true);assert.equal(state.session?.anonymous,true);
  const consent=api.calls.find(c=>c.path==='/v2/consent');
  assert.deepEqual(consent?.body,{version:2,allow:true,parent:false,adult:true});
  // A restart restores the same identity and consent from secure storage.
  const restarted=guest(api,box);
  const restored=await restarted.load();
  assert.equal(restored.subject,state.subject);assert.equal(restored.consent,true);
  // Concurrent requests share one current bearer.
  const before=api.calls.length;
  const [a,b]=await Promise.all([restarted.fresh(),restarted.fresh()]);
  assert.equal(a,b);assert.equal(api.calls.length,before);
  // A reinstall has an empty vault: a separate identity.
  const other=guest(api,vault());
  await other.allow(true);
  assert.notEqual(other.state().subject,state.subject);
  assert.equal(api.ids.size,2);
});

test('renewal updates the same session object and never creates a replacement identity',async()=>{
  const api=server(renewBefore-60000),box=vault(),identity=guest(api,box);
  await identity.allow(true);
  const session=identity.state().session!,first=session.token;
  const renewed=await identity.fresh();
  assert.equal(renewed,session,'screens keep their conversation across renewal');
  assert.notEqual(session.token,first);
  const renewal=api.calls.filter(c=>c.path==='/v2/identity').at(-1)!;
  assert.equal(renewal.body?.renew,true);
  assert.ok(!renewal.auth,'the secret is the credential; no bearer is sent with it');
  // Erased or pruned on the server: the phone forgets it and needs consent again.
  api.ids.clear();
  await assert.rejects(identity.fresh(true),{code:'expired'});
  assert.equal(box.v.value,null);
  assert.deepEqual(identity.state(),{subject:undefined,session:undefined,consent:false,pending:false,blocked:false});
  assert.equal(api.ids.size,0,'a renewal never registered a new identity');
});

test('revoked identities stay blocked; offline withdrawal stays pending until confirmed; server consent wins',async()=>{
  const api=server(),box=vault(),identity=guest(api,box);
  await identity.allow(true);
  // Withdrawn while offline: questions stop at once and the request is retried.
  api.state.offline=true;
  assert.equal(await identity.withdraw(),false);
  assert.equal(identity.state().pending,true);assert.equal(identity.state().consent,false);
  const restarted=guest(api,box);
  assert.equal((await restarted.load()).pending,true);
  api.state.offline=false;
  assert.equal(await restarted.withdraw(),true);
  assert.equal(restarted.state().pending,false);
  assert.equal([...api.ids.values()][0].consent,false);
  // Consent turned off elsewhere (or by an operator) is dropped locally.
  await restarted.allow(true);
  [...api.ids.values()][0].consent=false;
  assert.equal((await restarted.verify()).consent,false);
  // Revocation: refused, remembered, and no automatic re-registration.
  [...api.ids.values()][0].revoked=true;
  await assert.rejects(restarted.fresh(true),{code:'blocked'});
  const calls=api.calls.length;
  await assert.rejects(restarted.fresh(),{code:'blocked'});
  assert.equal(api.calls.length,calls);
  assert.equal(restarted.state().blocked,true);
  assert.equal(api.ids.size,1);
  // A revoked identity can still be removed from the phone.
  await restarted.erase();
  assert.equal(box.v.value,null);
});

test('deletion removes the server identity first, then the phone copy, and can be retried offline',async()=>{
  const api=server(),box=vault(),identity=guest(api,box);
  await identity.allow(true);
  api.state.offline=true;
  await assert.rejects(identity.erase(),{code:'offline'});
  assert.ok(box.v.value,'kept so the deletion can be retried');
  api.state.offline=false;
  await identity.erase();
  assert.equal(api.ids.size,0);assert.equal(box.v.value,null);
  const remove=api.calls.find(c=>c.path==='/v2/account')!;
  assert.equal(remove.method,'DELETE');assert.deepEqual(remove.body,{confirm:'delete'});
  // Starting again is a fresh identity with fresh consent.
  await identity.allow(true);
  assert.equal(api.ids.size,1);
});

test('an invited phone renews its member session in place; a lost credential falls back',async()=>{
  const calls:Call[]=[];
  let reply:object|number={token:'n'.repeat(43),subject:uuid(5),expiresAt:new Date(Date.now()+3600000).toISOString(),managed:false,cloud:true};
  const client=makeClient(endpoint,async(url,init)=>{
    calls.push({path:String(url).slice(endpoint.length),method:String(init?.method),body:JSON.parse(String(init?.body)),auth:null});
    return typeof reply==='number'?new Response('{}',{status:reply,headers:{'content-type':'application/json'}}):Response.json(reply);
  });
  const session:Session={subject:uuid(5),token:'o'.repeat(43),expiresAt:new Date(Date.now()-1000).toISOString(),managed:false,cloud:true};
  const same=await renewMember(client,session,'d'.repeat(43));
  assert.equal(same,session);assert.equal(session.token,'n'.repeat(43));
  assert.deepEqual(calls[0].body,{secret:'d'.repeat(43),renew:true});
  for(const outcome of [401,403,{...reply,anonymous:true},{...reply,subject:uuid(6)}]){
    reply=outcome;
    assert.equal(await renewMember(client,session,'d'.repeat(43)),undefined);
  }
  reply=503;
  await assert.rejects(renewMember(client,session,'d'.repeat(43)),{code:'unavailable'});
});

test('reports send the answer, sources and note only; anonymous teens are refused before any request',async()=>{
  const api=server(),box=vault(),identity=guest(api,box);
  await identity.allow(true);
  const s=await identity.fresh();
  await api.client.report(s,{reason:'source',locale:'pa',answer:'Synthetic answer.',lineIds:['jp.292'],requestId:'req-1',note:'  '});
  const sent=api.calls.find(c=>c.path==='/v2/reports')!;
  assert.deepEqual(sent.body,{reason:'source',locale:'pa',answer:'Synthetic answer.',lineIds:['jp.292'],requestId:'req-1'});
  await assert.rejects(api.client.report(s,{reason:'other',locale:'en',answer:'x'.repeat(2001),lineIds:[]}),{code:'invalid'});
  const count=api.calls.length;
  const request={requestId:'r',threadId:'t',question:'Why?',locale:'en',stage:'teen',scope:'sggs'} as const;
  await assert.rejects(api.client.send(s,request,new AbortController().signal),{code:'blocked'});
  await assert.rejects(api.client.bind(s,'d'.repeat(43)),{code:'blocked'});
  assert.equal(api.calls.length,count);
  assert.ok(new GuideError('expired').code);
});

test('the Guide screen asks for no invitation in any language',()=>{
  const screen=readFileSync('mobile/guide/index.tsx','utf8');
  for(const word of [/invitation/i,/invite/i,/निमंत्रण/,/ਸੱਦ/])assert.doesNotMatch(screen,word);
  const account=readFileSync('mobile/guide/Account.tsx','utf8');
  const expired=account.split('\n').find(l=>l.trim().startsWith('expired:'))!;
  for(const word of [/invitation/i,/निमंत्रण/,/ਸੱਦ/])assert.doesNotMatch(expired,word);
  const settings=readFileSync('mobile/Settings.tsx','utf8');
  assert.match(settings,/'Optional','वैकल्पिक','ਚੋਣਵਾਂ'/);
  assert.doesNotMatch(settings,/Session expired/);
});
