import {strict as assert} from 'node:assert';
import {randomUUID} from 'node:crypto';
import {test} from 'node:test';
import {fresh,member,date} from './fixture';
import {authenticate,signIn,sync} from '../auth';
import {manifest,publish,rollback} from '../publication';
import type {Pack} from '../../shared/v1';
import {type DB,digest} from '../db';

test('bearer scope, expiry, reinstalls, guest transfer and conflicting upload',async t=>{
  const db=await fresh();t.after(()=>db.close());
  const a=await member(db),b=await member(db),restricted=await member(db,false,false),child=await member(db,true,true);
  const req={invite:a.invite};
  await assert.rejects(signIn(db,{invite:'a'.repeat(43)},'test',date),{code:401});
  const first=await signIn(db,req,'test',date);
  const other=await signIn(db,req,'test',date);
  assert.equal(first.cloud,true);assert.equal(first.managed,false);assert.notEqual(first.token,other.token);assert.equal(first.subject,other.subject);
  const token='Bearer '+first.token;
  await assert.rejects(authenticate(db,token,new Date(first.expiresAt)),{code:401});
  const user=await authenticate(db,token,date);
  assert.equal(user.subject,a.subject);
  const claim=randomUUID();
  const event={eventId:'o.complete',objectiveId:'o',kind:'complete',at:date.toISOString(),score:50};
  const upload={events:[event]};
  await db.exec('SET ROLE soul_api');
  await assert.rejects(sync(db,restricted.subject,upload),{code:403});
  await assert.rejects(sync(db,child.subject,upload,claim),{code:403});
  assert.deepEqual(await sync(db,user.subject,upload,claim),upload);
  assert.deepEqual(await sync(db,user.subject,upload,claim),upload);
  assert.deepEqual(await sync(db,user.subject,{events:[{...event,eventId:'new',score:100}]}),upload);
  await assert.rejects(sync(db,b.subject,{...upload,subject:a.subject}));
  await assert.rejects(sync(db,b.subject,upload,claim),{code:409});
  assert.deepEqual(await sync(db,b.subject,{events:[]}),{events:[]});
  await assert.rejects(db.query('UPDATE soul.members SET cloud=true'));
  await assert.rejects(db.query('UPDATE soul.evidence SET original=$1',['bad']));
  await db.exec('RESET ROLE');
  await db.query('UPDATE soul.members SET active=false WHERE subject=$1',[a.subject]);
  await assert.rejects(authenticate(db,token,date),{code:401});
  for(let i=0;i<5;i++)await assert.rejects(signIn(db,req,'test',date),{code:401});
  await assert.rejects(signIn(db,req,'test',date),{code:429});
});
test('100 progress events take the same query count as one, with stable ordering on retry',async t=>{
  const db=await fresh();t.after(()=>db.close());
  const {subject}=await member(db);
  await db.exec('SET ROLE soul_api');
  let count=0;
  const counted:DB={
    query:(sql,args)=>db.query(sql,args),
    transaction:fn=>db.transaction(tx=>fn({query:(sql,args)=>{count++;return tx.query(sql,args)}}))
  };
  const events=Array.from({length:100},(_,i)=>({
    eventId:'event.'+i,objectiveId:'lesson.'+i,kind:'complete',score:i,
    at:new Date(+date-i*1000).toISOString()
  }));
  const expected={events:[...events].reverse()};
  assert.deepEqual(await sync(counted,subject,{events}),expected);
  const full=count;
  count=0;
  assert.deepEqual(await sync(counted,subject,{events:[events[0]]}),expected);
  assert.equal(full,count);
  assert.equal(full,3);
  assert.deepEqual(await sync(counted,subject,{events:events.map(e=>({...e,score:100}))}),expected);
});
test('first progress per objective and kind wins, reused IDs roll back the upload and guest claim',async t=>{
  const db=await fresh();t.after(()=>db.close());
  const a=await member(db),b=await member(db);
  await db.exec('SET ROLE soul_api');
  const first={eventId:'a',objectiveId:'lesson',kind:'complete',score:60,at:date.toISOString()};
  const retry={...first,eventId:'b',score:100,at:new Date(+date-1000).toISOString()};
  const review={...first,eventId:'c',kind:'review'};
  const saved={events:[first,review]};
  assert.deepEqual(await sync(db,a.subject,{events:[first,retry,first,review]}),saved);
  const claim=randomUUID(),next={...first,eventId:'d',objectiveId:'next'};
  await assert.rejects(sync(db,a.subject,{events:[next,{...first,kind:'review'}]},claim),{code:409});
  assert.deepEqual(await sync(db,a.subject,{events:[]}),saved);
  assert.deepEqual(await sync(db,b.subject,{events:[first]},claim),{events:[first]});
  await assert.rejects(sync(db,a.subject,{events:[next,{...next,objectiveId:'elsewhere'}]}),{code:409});
  assert.deepEqual(await sync(db,a.subject,{events:[]}),saved);
});
test('manifest refuses corrupt, incompatible, out-of-order and overwritten releases, permits rollback',async t=>{
  const db=await fresh();t.after(()=>db.close());
  const release={schema:1,review:'verified',rights:{bundle:'allowed',offline:'allowed'},
    version:'1.0.0',previous:null,objectives:[{id:'o'}]} as Pack;
  const put=(p:Pack,wrong=false)=>{
    const bytes=Buffer.from(JSON.stringify(p));
    return publish(db,p,'https://content.example/'+p.version+'.json',bytes,wrong?'x':digest(bytes));
  };
  await assert.rejects(put(release,true),{code:422});
  await assert.rejects(put({...release,schema:3} as unknown as Pack));
  await put(release);await put(release);
  await assert.rejects(put({...release,sourceIds:['changed']}),{code:409});
  await assert.rejects(put({...release,version:'2'}),{code:409});
  await put({...release,version:'2',previous:release.version});
  assert.equal((await manifest(db)).previous,release.version);
  await rollback(db,'2');
  assert.equal((await manifest(db)).version,release.version);
  await assert.rejects(rollback(db,'2'),{code:409});
  await put({...release,version:'2',previous:release.version});
  assert.equal((await manifest(db)).version,'2');
});
