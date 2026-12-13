// Synthetic test text only. No user-supplied prompt or invite argument.
// Reuse the exact same durable cap and cache as the one-time corpus run.
import {holdout} from './holdout';
import {development} from './development';
import {unannotated} from './unannotated';
import {cachePath,estimate,fill,readCache} from './cache';
import {inputDigest,titan} from './titan';
import {CARD} from '../pricing';
async function main(){
  const [cmd,suite='holdout']=process.argv.slice(2);
  if(!['plan','embed'].includes(cmd))throw Error('Choose plan or embed');
  if(!['holdout','development','unannotated'].includes(suite))throw Error('Unknown test suite');
  const prior=new Map<string,string>();
  const extras=suite==='development'?development:unannotated;
  const jobs=suite!=='holdout'?extras.map(({question:input})=>({input,input_hash:inputDigest(input)})):holdout.map(t=>{
    const earlier=t.thread&&prior.get(t.thread);
    if(t.thread)prior.set(t.thread,t.question);
    const input=earlier&&!/^Change of subject\./u.test(t.question)?t.question+'\n'+earlier:t.question;
    return {input,input_hash:inputDigest(input)};
  });
  if(jobs.length!==(suite==='development'?40:suite==='holdout'?38:12))throw Error('Unreviewed evaluation size');
  const path=process.env.SS_GUIDE_DIR&&cachePath();
  console.log(estimate(jobs,path?readCache(path):undefined));
  if(cmd==='plan')return;
  if(!path||process.env.SS_TARGET!=='soulstride-staging'||process.env.AWS_PROFILE!=='soulstride'||
     process.env.AWS_REGION!==CARD.region||process.env.SS_GUIDE_INDEX!=='bounded')throw Error('Explicit staging opt-in required');
  await fill(jobs,path,titan());
}
main().catch(()=>{console.error('Evaluation incomplete. Check opt-in, cache, access and unresolved holds.');process.exitCode=1});
