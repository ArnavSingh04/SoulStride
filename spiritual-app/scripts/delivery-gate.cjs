// Read-only preconditions shared by release and installer verification.
// Never print native command arguments, their stderr or temporary reader access.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {spawnSync}=require('node:child_process');
const operator=path.resolve(__dirname,'..');
const root=process.env.SS_RELEASE_SOURCE?fs.realpathSync(process.env.SS_RELEASE_SOURCE):operator;
const dir=path.join(process.env.LOCALAPPDATA,'SoulStride');
const awsRegion='ap-southeast-2';
const digest=body=>crypto.createHash('sha256').update(body).digest('hex');
const domain='d6w0lpuwq0qbh.cloudfront.net';
const time=seconds=>new Date(seconds*1000).toLocaleString('en-AU',{timeZone:'Australia/Sydney',
  year:'numeric',month:'long',day:'numeric',hour:'numeric',minute:'2-digit',second:'2-digit',timeZoneName:'short'});
function run(cmd,args,cwd=root,env=process.env){
  const out=spawnSync(cmd,args,{cwd,env,encoding:'utf8',windowsHide:true,timeout:180000,maxBuffer:1024*1024*4});
  if(out.status!==0)throw Error('Failed release gate for '+path.basename(cmd));
  return out.stdout.trim();
}
const aws=(...args)=>run('aws.exe',['--profile','soulstride','--region',awsRegion,'--no-cli-pager',...args]);
function inspect(build){
  return JSON.parse(run('py.exe',['-3.12','-B','scripts/inspect-preview.py',String(build)]));
}
// A packaging fix can be applied without rebuilding or relabelling a signed
// binary. All inspections and course checks still run on its clean original
// commit. Reject any difference to inputs of the mobile build.
function verifyOperator(commit){
  if(root===operator)return;
  const git=(here,...args)=>run('git',args,here);
  const common=['rev-parse','--path-format=absolute','--git-common-dir'];
  if(git(root,...common)!==git(operator,...common)||
     git(operator,'status','--porcelain','--untracked-files=normal'))
    throw Error('Expected a clean operator checkout in the same repository');
  git(operator,'merge-base','--is-ancestor',commit,'HEAD');
  const changed=git(operator,'diff','--name-only','--no-renames',commit,'HEAD');
  if(changed&&changed.split(/\r?\n/).some(file=>
    !/^spiritual-app\/(?:platform\/|evidence\/|scripts\/(?:delivery-gate|private-release|check-install)\.cjs$)/.test(file)))
    throw Error('Changes beyond the service, evidence or installer tools');
  console.log('Verified packaging tools',git(operator,'rev-parse','HEAD'),'against APK source',commit);
}
// The API stack completed a rollback on 14 December. Allow ONLY that
// completed operation, with a separately qualified, single-version alias.
// A later stack event or change to its target requires a new review.
function verifyRecovery(name){
  if(name!=='soulstride-staging-api')throw Error('Unexpected stack state');
  const event=JSON.parse(aws('cloudformation','describe-stack-events','--stack-name',name,
    '--max-items','1','--query','StackEvents[0].[LogicalResourceId,ResourceStatus,Timestamp]','--output','json'));
  if(event[0]!==name||event[1]!=='UPDATE_ROLLBACK_COMPLETE'||event[2]!=='2026-12-14T10:41:49.831000+00:00')
    throw Error('Unreviewed stack event');
  const pin=process.env.SS_QUALIFIED_API;
  if(!pin||!/^\d+:[a-f0-9]{64}$/.test(pin))throw Error('Expected a verified API version and archive hash');
  const [version,hash]=pin.split(':');
  const alias=JSON.parse(aws('lambda','get-alias','--function-name',name,'--name','preview','--output','json'));
  const conf=JSON.parse(aws('lambda','get-function-configuration','--function-name',name,'--qualifier',version,
    '--query','[FunctionName,Version,State,CodeSha256,Runtime]','--output','json'));
  if(alias.FunctionVersion!==version||Object.keys(alias.RoutingConfig?.AdditionalVersionWeights??{}).length||
     conf[0]!==name||conf[1]!==version||conf[2]!=='Active'||conf[4]!=='nodejs22.x'||
     conf[3]!==Buffer.from(hash,'hex').toString('base64'))throw Error('Unverified API version');
  return version;
}
let recovered;
function stack(name){
  const stack=JSON.parse(aws('cloudformation','describe-stacks','--stack-name',name,'--query','Stacks[0]','--output','json'));
  if(stack.StackName!==name||!stack.StackId.includes(':ap-southeast-2:056235108029:'))throw Error('Unexpected staging stack');
  if(stack.StackStatus==='UPDATE_ROLLBACK_COMPLETE')recovered=verifyRecovery(name);
  else if(!['CREATE_COMPLETE','UPDATE_COMPLETE'].includes(stack.StackStatus))throw Error('Unexpected staging stack');
  return Object.fromEntries(stack.Outputs.map(x=>[x.OutputKey,x.OutputValue]));
}
function secure(bucket){
  const config=JSON.parse(aws('s3api','get-public-access-block','--bucket',bucket,'--output','json')).PublicAccessBlockConfiguration;
  if(!['BlockPublicAcls','IgnorePublicAcls','BlockPublicPolicy','RestrictPublicBuckets'].every(k=>config[k])||
      aws('s3api','get-bucket-location','--bucket',bucket,'--query','LocationConstraint','--output','text')!==awsRegion)
    throw Error('Storage protection or region');
}
// The hosted teaching edition normally equals the APK's bundled seed. With
// SS_HOSTED_EDITION=<manifest sha256> the active edition may be a successor
// (e.g. 2.10.0 built in dist/next) that the APK must accept over its seed,
// checked with the same validator the device runs.
function hostedEdition(info){
  const hosted=process.env.SS_HOSTED_EDITION??info.edition;
  if(!/^[a-f0-9]{64}$/.test(hosted))throw Error('SS_HOSTED_EDITION must be a manifest SHA-256');
  return hosted;
}
function acceptOverSeed(m,info){
  require('tsx/cjs');
  const {validateManifest}=require('../shared/v2.ts');
  const seed=JSON.parse(fs.readFileSync(path.join(root,'dist','v2','seed.json'),'utf8'));
  if(seed.digest!==info.edition||seed.manifest.version!==info.course)throw Error('Local seed differs from the APK');
  // As the device: accept over the seed, and over the published edition it
  // follows (a phone may have cached it), which is also its rollback target.
  validateManifest(m,seed.manifest);
  if(m.previous!==seed.manifest.version){
    const stored=path.join(root,'curriculum','editions',m.previous,'manifest.json');
    if(!fs.existsSync(stored))throw Error('Hosted edition follows an unstored '+m.previous);
    const prior=JSON.parse(fs.readFileSync(stored,'utf8'));
    validateManifest(m,prior);
    validateManifest(prior,m);
  }else validateManifest(seed.manifest,m);
}
async function channel(origin,info){
  const hosted=hostedEdition(info);
  const opt={redirect:'error',credentials:'omit',signal:AbortSignal.timeout(30000)};
  const access=await fetch(origin+'/v2/access',{...opt,method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
  if(!access.ok)throw Error('Guest service offline');
  const {token}=await access.json();
  if(!/^[A-Za-z0-9_-]{43}$/.test(token))throw Error('Invalid guest grant');
  const get=async key=>{
    const result=await fetch(origin+'/v2/'+key,{...opt,headers:{Authorization:'Bearer '+token}});
    if(!result.ok||!result.headers.get('content-type')?.includes('application/json'))throw Error('Content request failed');
    return Buffer.from(await result.arrayBuffer());
  };
  const classic=JSON.parse(await get('current'));
  if(classic.sha256!=='5d973899ec5bff58e6d5e06b6e60f712f6b340d2513ce995f4225c347f4f55ef')throw Error('115 channel drift');
  const d=JSON.parse(await get('teaching'));
  if(d.sha256!==hosted)throw Error('Course version mismatch');
  const bytes=await get('objects/'+d.sha256);
  if(bytes.length!==d.bytes||digest(bytes)!==hosted)throw Error('Damaged hosted manifest');
  const m=JSON.parse(bytes);
  if(m.schema!==2||m.teaching?.schema!==1)throw Error('Unsupported edition');
  if(hosted===info.edition){if(m.version!==info.course)throw Error('Unsupported edition')}
  else acceptOverSeed(m,info);
  for(const key of ['ang.1','ang.1429',...['en','hi','pa'].map(x=>'lesson.0.'+x+'.young')]){
    const part=m.chunks[key];
    const raw=await get('objects/'+part.sha256);
    if(raw.length!==part.bytes||digest(raw)!==part.sha256)throw Error('Damaged hosted object');
  }
  console.log('Private guest channel verified',m.version,m.catalog.length,'objectives',d.sha256);
}
async function gate(build,commit){
  if(!/^[1-9]\d{2,9}$/.test(build)||!/^[a-f0-9]{40}$/.test(commit)||Number(build)<=108||
     run('git',['rev-parse','HEAD'])!==commit||run('git',['status','--porcelain','--untracked-files=normal']))
    throw Error('Release from a clean worktree at the pinned source commit');
  verifyOperator(commit);
  const info=inspect(build);
  if(info.lab||info.build!==Number(build))throw Error('Wrong release build');
  if(aws('sts','get-caller-identity','--query','Account','--output','text')!=='056235108029')throw Error('Wrong account');
  const outputs=stack('soulstride-staging-releases'),api=stack('soulstride-staging-api');
  const origin=fs.readFileSync(path.join(dir,'rail','origin'),'utf8').replace(/^\uFEFF/,'').trim();
  if(outputs.Domain!==domain||!outputs.Signer||!/^soulstride-staging-releases-releases-[a-z0-9]+$/.test(outputs.Bucket)||
    !/^https:\/\/[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$/.test(origin)||api.BaseUrl!==origin||
    !api.PackBucket||!fs.existsSync(path.join(dir,'edge.dpapi')))throw Error('Wrong deployment target');
  for(const b of new Set([outputs.Bucket,api.PackBucket]))secure(b);
  const alias=aws('lambda','get-alias','--function-name','soulstride-staging-api','--name','preview','--query','FunctionVersion','--output','text');
  if(!/^[1-9]\d*$/.test(alias)||Number(alias)<4||(recovered&&alias!==recovered))throw Error('Check staging API version');
  const env={...process.env,AWS_PROFILE:'soulstride',AWS_REGION:awsRegion,SS_PACK_BUCKET:api.PackBucket,
    SS_TARGET:'soulstride-staging',SS_STAGE_CONFIG:path.join(dir,'staging-secrets','migration.json')};
  const hosted=hostedEdition(info);
  run(process.execPath,['--import','tsx','course-admin.ts','verify',hosted],path.join(root,'platform'),
    hosted===info.edition?env:{...env,SS_COURSE_BUILD:'next'});
  await channel(origin,info);
  if(recovered&&verifyRecovery('soulstride-staging-api')!==alias)throw Error('API target changed');
  console.log('Signed APK, active edition and private content match',info.bytes,'bytes. API',alias);
  return {outputs,info,alias};
}
module.exports={dir,aws,gate,time,domain,inspect};
