// No network on inspection. Only "embed" with all opt-ins can dispatch.
import {catalogue} from './catalogue';
import {cachePath,estimate,fill,readCache} from './cache';
import {titan} from './titan';
import {CARD} from '../pricing';
import {focusFor} from './notes';

async function main(){
  const [cmd]=process.argv.slice(2);
  if(!['plan','embed'].includes(cmd))throw Error('Choose plan or embed');
  const c=await catalogue();
  const spans=[...c.spans,...focusFor(c)];
  const path=process.env.SS_GUIDE_DIR&&cachePath();
  console.log(estimate(spans,path?readCache(path):undefined));
  if(cmd==='plan')return;
  if(!path||process.env.SS_TARGET!=='soulstride-staging'||process.env.AWS_PROFILE!=='soulstride'||
     process.env.AWS_REGION!==CARD.region||process.env.SS_GUIDE_INDEX!=='bounded')throw Error('Explicit staging opt-in required');
  await fill(spans,path,titan());
}
main().catch(()=>{console.error('No complete cache. Check opt-in, cache, access, pricing and unresolved holds.');process.exitCode=1});
