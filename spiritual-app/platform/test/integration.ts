import {fresh,member} from './fixture';
import {seed,published} from '../indexer';
import {api} from '../api';
import type {Provider} from '../provider';
import {strict as assert} from 'node:assert';

export async function fixture(provider:Provider,clock:()=>Date){
  const db=await fresh();
  const source=await published(process.env.SS_FIXTURE_ARCHIVE==='1'?new URL('../node_modules/.fixture/sources/',import.meta.url):undefined);
  const count=await seed(db,source);
  assert.equal(count.passages,4);
  assert.deepEqual(await seed(db,source),count);
  const credentials=await Promise.all([member(db),member(db),member(db,true,false),member(db,true,true)]);
  await db.exec('SET ROLE soul_api');
  const handle=api(db,provider,clock);
  const members=await Promise.all(credentials.map(async({invite})=>{
    const response=await handle({method:'POST',path:'/v1/session',ip:'127.0.0.1',body:JSON.stringify({invite})});
    assert.equal(response.statusCode,200);
    return 'Bearer '+JSON.parse(response.body).token;
  }));
  const call=async(method:string,path:string,body?:unknown,user=0)=>handle({
    method,path,body:JSON.stringify(body),ip:'127.0.0.1',bearer:members[user]});
  return {call,source,db,count,credentials};
}
