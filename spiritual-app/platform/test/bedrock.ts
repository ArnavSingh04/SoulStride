// Manual, opt-in smoke against the real provider through the same API handler.
// Only a synthetic public fixture. Never run this from CI, editorial or import tools.
import {strict as assert} from 'node:assert';
import type {GuideReply} from '../../shared/v1';
import {fixture} from './integration';
import {bedrock} from '../provider';
import {CARD} from '../pricing';
if(process.env.SS_BEDROCK_SMOKE!=='once'||process.env.AWS_PROFILE!=='soulstride'||process.env.AWS_REGION!==CARD.region)throw Error('Explicit Sydney smoke approval required.');
const {call,db,source}=await fixture(bedrock(),()=>new Date());
try{
  const start=Date.now();
  const result=await call('POST','/v1/guide',{requestId:'public-smoke',threadId:'public',
    stage:'young',locale:'en',question:'How can I respond kindly to a friend when I feel envy?'});
  const answer=JSON.parse(result.body) as GuideReply;
  const {rows}=await db.query('SELECT service,status,units,actual,hold FROM soul.usage');
  console.log({http:result.statusCode,model:CARD.model,status:answer.status,line:answer.citations?.[0]?.lineId,ms:Date.now()-start,charges:JSON.stringify(rows)});
  assert.equal(answer.status,'ok');assert.equal(rows.length,1);
  assert.deepEqual(answer.citations,[{lineId:'jp.292',quote:source.lineById('jp.292')!.original}]);
  console.log('Application only',answer.message);
}finally{await db.close()}
