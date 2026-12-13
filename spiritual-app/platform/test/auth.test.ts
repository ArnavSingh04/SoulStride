import {strict as assert} from 'node:assert';
import {randomUUID} from 'node:crypto';
import {test} from 'node:test';
import {fresh,member,date} from './fixture';
import {authenticate,signIn,sync} from '../auth';
import {manifest,publish,rollback} from '../publication';
import type {Pack} from '../../shared/v1';
import {digest} from '../db';

test('bearer scope, expiry, reinstalls, guest transfer and conflicting upload',async t=>{
  const db=await fresh();t.after(()=>db.close());
  const a=await member(db),b=await member(db);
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
});
