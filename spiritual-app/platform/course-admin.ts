import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {digestPattern} from '../shared/v2';
import {withStaging} from './guide-v2/operator';
import {activateCourse,activateEdition,files,stageCourse,status} from './course';
import {contentStore} from './packs';
import {pathFor} from './content';

const [command,sha,target,expected]=process.argv.slice(2);
// SS_TEACHING_MAJOR=3 operates the 3.x edition channel and reads the
// successor build in dist/next/v2. Without it every command is unchanged.
const major=process.env.SS_TEACHING_MAJOR?Number(process.env.SS_TEACHING_MAJOR):undefined;
async function main(){
  if(major!==undefined&&major!==3)throw Error('Unsupported teaching major');
  const dir=fileURLToPath(new URL(major?'../dist/next/v2/':'../dist/v2/',import.meta.url));
  const activeChannel=(q:Parameters<typeof status>[0])=>status(q,true,major);
  if(!['plan','stage','activate','status','migrate','migrate-edition','verify'].includes(command))throw Error('Choose command');
  if(command==='plan'){
    const c=files(dir);
    console.log({version:c.catalog.version,previous:c.catalog.previous,sha:c.sha,objects:c.data.size,
      bytes:[...c.data.values()].reduce((n,v)=>n+v.length,0)});
    return;
  }
  await withStaging(async db=>{
    if(command==='migrate'){
      const before=await status(db);
      if(before.version!=='2.7.0'||before.digest!=='5d973899ec5bff58e6d5e06b6e60f712f6b340d2513ce995f4225c347f4f55ef')throw Error('Archive changed');
      await db.query(readFileSync(new URL('./004-teaching.sql',import.meta.url),'utf8'));
      const {rows:[caps]}=await db.query(`SELECT
        has_table_privilege('soulstride_runtime','soul.guest_access','INSERT') AS guest,
        has_table_privilege('soulstride_runtime','soul.course_objects','SELECT') AS reader,
        has_table_privilege('soulstride_runtime','soul.teaching_channel','UPDATE') AS publisher,
        has_table_privilege('soulstride_runtime','soul.repeats','UPDATE') AS rewrite`);
      if(!caps?.guest||!caps.reader||caps.publisher||caps.rewrite)throw Error('Grant check');
      console.log(caps);
    }
    if(command==='migrate-edition'){
      await db.query(readFileSync(new URL('./005-edition.sql',import.meta.url),'utf8'));
      const {rows:[caps]}=await db.query(`SELECT
        has_table_privilege('soulstride_runtime','soul.edition_channel','SELECT') AS reader,
        has_table_privilege('soulstride_runtime','soul.edition_channel','UPDATE') AS publisher`);
      if(!caps?.reader||caps.publisher)throw Error('Grant check');
      console.log(caps);
    }
    if(command==='verify'){
      const c=files(dir),bucket=process.env.SS_PACK_BUCKET,active=await activeChannel(db);
      if(!c.catalog.teaching||c.sha!==sha||!bucket||!/^[a-z0-9.-]{3,63}$/.test(bucket)||process.env.AWS_PROFILE!=='soulstride'||
         process.env.AWS_REGION!=='ap-southeast-2'||active.digest!==sha||active.version!==c.catalog.version||
         (major!==undefined&&Number(c.catalog.version.split('.')[0])!==major)||
         active.objects!==c.data.size||active.previous!==c.catalog.previous)throw Error('Unexpected active course');
      const store=contentStore(bucket),jobs=[...c.data];
      const {rows}=await db.query('SELECT digest,bytes FROM soul.course_objects WHERE version=$1',[active.version]);
      if(rows.length!==c.data.size||rows.some(r=>c.data.get(String(r.digest))?.length!==r.bytes))throw Error('Registration mismatch');
      await Promise.all(Array.from({length:5},async()=>{
        for(let pair=jobs.pop();pair;pair=jobs.pop()){
          if(!pair[1].equals(await store.get(pathFor(pair[0]))))throw Error('Unexpected private object');
        }
      }));
      if((await activeChannel(db)).digest!==sha)throw Error('Channel changed');
      console.log('Verified all private course objects and registrations',c.data.size);
    }
    if(command==='stage'||command==='activate'){
      if(!digestPattern.test(sha)||process.env.SS_COURSE!=='verified')throw Error('Pin digest and opt in');
      const active=await activeChannel(db);
      console.log('Before',active);
      if(command==='stage'){
        const c=files(dir),bucket=process.env.SS_PACK_BUCKET;
        if(!c.catalog.teaching||c.sha!==sha||!bucket||!/^[a-z0-9.-]{3,63}$/.test(bucket)||process.env.AWS_PROFILE!=='soulstride'||
           process.env.AWS_REGION!=='ap-southeast-2')throw Error('Target check');
        await stageCourse(db,contentStore(bucket),c,(n,m)=>{if(n%30===0||n===m)console.log('Verified',n,m)});
        if((await activeChannel(db)).version!==active.version)throw Error('Pointer moved');
        console.log('Staged',c.catalog.version,c.sha);
      }else{
        if(major)await activateEdition(db,major,target,expected,sha);
        else await activateCourse(db,target,expected,sha,true);
      }
    }
    console.log('Archive',await status(db),'Teaching',await status(db,true),...(major?['Edition '+major,await activeChannel(db)]:[]));
  });
}
main().catch(()=>{console.error('Course operation failed. Verify TLS, deployment, schema, expected digest and active pointer.');process.exitCode=1});
