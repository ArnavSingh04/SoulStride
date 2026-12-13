// Dedicated staging-only operators for the private synthetic journey. Never
// use or accept an existing invitation. The marker prevents retiring a member.
import {randomUUID,randomBytes} from 'node:crypto';
import {closeSync,openSync,readFileSync,realpathSync,writeFileSync,existsSync,unlinkSync} from 'node:fs';
import {join,dirname,isAbsolute} from 'node:path';
import {withStaging} from '../guide-v2/operator';
import {digest,lock} from '../db';

const [cmd,who='adult']=process.argv.slice(2);
const file=process.env.SS_GUIDE_INVITE_FILE??'';
function check(){
  if(!isAbsolute(file)||!/^ss-test-[a-z0-9-]{3,48}\.local$/.test(file.split(/[\\/]/).at(-1)!)||
    !['adult','managed'].includes(who)||!['create','retire'].includes(cmd))throw Error();
  const root=realpathSync(dirname(file));
  if(realpathSync(dirname(process.env.SS_STAGE_CONFIG??''))!==root)throw Error();
  for(let p=root;;p=dirname(p)){
    if(existsSync(join(p,'.git')))throw Error();
    if(dirname(p)===p)break;
  }
}
async function run(){
  check();
  const marker=file+'.proof';
  await withStaging(async db=>{
    if(cmd==='create'){
      if(existsSync(file)||existsSync(marker))throw Error();
      const invite=randomBytes(32).toString('base64url'),subject=randomUUID();
      const proof=JSON.stringify({subject,hash:digest(invite),created:Date.now()});
      for(const [path,body] of [[marker,proof],[file,invite]]){
        const fd=openSync(path,'wx',0o600);
        try{writeFileSync(fd,body)}finally{closeSync(fd)}
      }
      await db.query(`INSERT INTO soul.members(subject,invite_hash,managed,cloud,expires)
        VALUES ($1,$2,$3,true,now()+interval '3 hours')`,[subject,digest(invite),who==='managed']);
      console.log('Disposable',who,'created. Expiry 3 hours. Retire immediately after the exercise.');
    }else{
      const invite=readFileSync(file,'utf8'),{hash,subject,created}=JSON.parse(readFileSync(marker,'utf8'));
      if(!created||digest(invite)!==hash)throw Error();
      await db.transaction(async tx=>{
        await lock(tx,subject);
        const {rows}=await tx.query(`UPDATE soul.members SET active=false,cloud=false
          WHERE subject=$1 AND invite_hash=$2 AND abs(extract(epoch FROM expires)-$3/1000.0-10800)<120
          RETURNING subject`,[subject,hash,created]);
        if(rows.length!==1)throw Error();
        await tx.query('DELETE FROM soul.sessions WHERE subject=$1',[subject]);
        await tx.query('DELETE FROM soul.threads WHERE subject=$1',[subject]);
      });
      unlinkSync(file);unlinkSync(marker);
      console.log('Revoked tester and removed its sessions and threads');
    }
  });
}
run().catch(()=>{console.error('Disposable account operation failed. Check staging prerequisites and protected test file.');process.exitCode=1});
