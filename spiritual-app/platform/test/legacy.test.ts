import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {readFileSync} from 'node:fs';
import {generateKeyPair,exportJWK,SignJWT} from 'jose';
import {fresh,member,date} from './fixture';
import {link} from '../link';
import {randomUUID} from 'node:crypto';

test('isolated policy rehearsal denies public writes and only exposes signed-in owner progress',async t=>{
  const db=await fresh();t.after(()=>db.close());
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated;
    CREATE SCHEMA auth;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE SQL AS $fn$
      SELECT current_setting('request.jwt.claim.sub',true)::uuid
    $fn$;
    CREATE SCHEMA legacy_preview;
    GRANT USAGE ON SCHEMA auth,legacy_preview TO anon,authenticated;`);
  const aId=randomUUID(),bId=randomUUID();
  for(const name of ['holy_books','prayers','bani_lines','prayer_lines','lessons','lesson_blocks','lesson_progress']){
    await db.exec(`CREATE TABLE legacy_preview.${name}(user_id uuid);
      ALTER TABLE legacy_preview.${name} ENABLE ROW LEVEL SECURITY;
      GRANT ALL ON legacy_preview.${name} TO anon,authenticated;
      CREATE POLICY permissive ON legacy_preview.${name} USING(true) WITH CHECK(true);
      INSERT INTO legacy_preview.${name} VALUES ('${aId}'),('${bId}')`);
  }
  await db.exec('SET ROLE anon');
  const progress='SELECT user_id FROM legacy_preview.lesson_progress';
  a.equal((await db.query(progress)).rows.length,2);
  await db.query('UPDATE legacy_preview.lessons SET user_id=$1',[aId]);
  await db.exec('RESET ROLE');
  const sql=readFileSync(new URL('../legacy-proposal.sql',import.meta.url),'utf8');
  await db.exec(sql);await db.exec(sql);
  await db.exec('SET ROLE anon');
  await a.rejects(db.query(progress));
  await a.rejects(db.query('DELETE FROM legacy_preview.lessons'));
  a.equal((await db.query('SELECT * FROM legacy_preview.lessons')).rows.length,2);
  await db.exec(`RESET ROLE;SET ROLE authenticated;SET request.jwt.claim.sub='${aId}'`);
  a.deepEqual((await db.query(progress)).rows,[{user_id:aId}]);
  await a.rejects(db.query('INSERT INTO legacy_preview.lesson_progress VALUES ($1)',[aId]));
  await a.rejects(db.query('UPDATE legacy_preview.lessons SET user_id=$1',[bId]));
});

test('signed subject and invite required for legacy link, shared email carries no authority',async t=>{
  const db=await fresh();t.after(()=>db.close());
  const {privateKey,publicKey}=await generateKeyPair('ES256');
  const keys={keys:[{...await exportJWK(publicKey),kid:'fixture'}]};
  const user=await member(db),other=await member(db);
  const jwt=(id:string)=>new SignJWT({role:'authenticated',is_anonymous:false,email:'same@example.test'})
    .setProtectedHeader({alg:'ES256',kid:'fixture'}).setIssuedAt(+date/1000)
    .setExpirationTime(+date/1000+3600).setSubject(id).setAudience('authenticated')
    .setIssuer('https://xehvbppisebbzwolyfxj.supabase.co/auth/v1').sign(privateKey);
  const id=randomUUID(),token=await jwt(id),claim={invite:user.invite,token};
  await a.rejects(link(db,claim,{keys:[]},date));
  await a.rejects(link(db,claim,keys,new Date(+date+900000)));
  await link(db,claim,keys,date);await link(db,claim,keys,date);
  await a.rejects(link(db,{...claim,invite:other.invite},keys,date));
  await a.rejects(link(db,{...claim,token:await jwt(randomUUID())},keys,date));
  a.deepEqual((await db.query('SELECT legacy_sub FROM soul.members WHERE subject=$1',[user.subject])).rows,[{legacy_sub:id}]);
});
