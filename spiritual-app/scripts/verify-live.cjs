#!/usr/bin/env node
'use strict';
/*
 * SoulStride live baseline verifier. Staging only, read-only by construction.
 *
 * What it does
 *   aws   describe/get/list calls only (allowlisted) for the API and release stacks, the Lambda
 *         alias and published versions, the HTTP API integrations, Bedrock model access and
 *         invocation logging, and Transcribe reachability. Always ap-southeast-2.
 *   db    one TLS connection with default_transaction_read_only=on, a REPEATABLE READ READ ONLY
 *         transaction with statement, lock and idle timeouts, SELECT/WITH statements only, and a
 *         final ROLLBACK. Aggregates over content tables only. It never reads members, sessions,
 *         progress, repeats, claims, threads, usage, consent, limits or guest grants.
 *   http  the anonymous client path in mobile/delivery.ts: POST /v2/access, GET /v2/teaching,
 *         GET /v2/current and the content-addressed objects. Opt-in, because the service stores a
 *         hashed 900-second guest grant and a rate-limit counter for each POST /v2/access, exactly
 *         as an app launch does. No member session is created and no member route is called.
 *
 * Output is aggregate. Tokens, database URLs, the API origin, secret ARNs and download domains
 * are never printed. Exit code 0 = every expectation held, 1 = mismatch, 2 = configuration error.
 *
 * Environment (paths must be absolute; nothing secret belongs in this file)
 *   SS_TARGET=soulstride-staging          required for any remote section
 *   AWS_PROFILE=soulstride                required for aws/http (origin comes from the stack output)
 *   SS_STAGE_CONFIG=<abs json>            {url, ca, hostname?} for the dedicated Railway staging DB
 *   SS_VERIFY_SECTIONS=aws,db,http        default aws,db
 *   SS_VERIFY_HTTP=anonymous              required acknowledgement for the http section
 *   SS_API_ORIGIN_FILE=<abs file>         optional; compared with the stack output, used if aws is off
 *   SS_EXPECT_API=<version>:<sha256>      optional; e.g. the recorded qualified alias and archive
 *   SS_EXPECT_GUIDE=<64-hex revision>     optional; expected active Guide revision
 *   SS_VERIFY_DIST=<abs dir>              local build of the active edition (default <app>/dist/v2)
 *   SS_VERIFY_FALLBACK_DIST=<abs dir>     optional local build of the fallback edition
 *   SS_VERIFY_FULL=teaching|all           objects to download (default teaching current+fallback)
 *   SS_VERIFY_RATE=<1..3>                 object requests per second (default 2; reader limit 144/min)
 *   SS_VERIFY_OUT=<abs json>              optional aggregate JSON report
 *
 * Run from spiritual-app:  node scripts/verify-live.cjs
 */
const {execFileSync}=require('node:child_process');
const {createHash,randomBytes}=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');

const APP=path.resolve(__dirname,'..');
const REGION='ap-southeast-2';
const STACK_API='soulstride-staging-api',STACK_RELEASES='soulstride-staging-releases';
const FUNCTION='soulstride-staging-api',ALIAS='preview';
const MODELS=['qwen.qwen3-235b-a22b-2507-v1:0','amazon.titan-embed-text-v2:0','amazon.nova-lite-v1:0'];
const HEX=/^[0-9a-f]{64}$/;
const sha=b=>createHash('sha256').update(b).digest('hex');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const sydney=(d=new Date())=>d.toLocaleString('en-AU',{timeZone:'Australia/Sydney',hour12:false,year:'numeric',
  month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'})+' Sydney';

const report={tool:'scripts/verify-live.cjs',started:sydney(),sections:{},findings:[],mismatches:[],unverified:[]};
const secrets=new Set();
function scrub(value){
  let s=String(value??'');
  for(const x of secrets)if(x)s=s.split(x).join('<redacted>');
  return s.replace(/https?:\/\/[^\s"']+/g,'<url>')
    .replace(/postgres(?:ql)?:\/\/[^\s"']+/g,'<db-url>')
    .replace(/(assumed-role\/[^/\s]+\/)[^\s:"']+/g,'$1<session>')
    .replace(/(secret:)[^\s"']+/g,'$1<redacted>')
    .replace(/arn:aws:organizations::[^\s"']+/g,'<organization-policy>')
    .replace(/[a-z0-9]+\.cloudfront\.net/g,'<cloudfront>')
    .replace(/Bearer [A-Za-z0-9_-]+/g,'Bearer <redacted>');
}
const finding=(area,text)=>report.findings.push(scrub(area+': '+text));
const mismatch=(area,text)=>report.mismatches.push(scrub(area+': '+text));
const unverified=(area,text)=>report.unverified.push(scrub(area+': '+text));
const log=(...a)=>console.log(scrub(a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ')));
function expectEq(area,label,actual,expected){
  if(expected===undefined||expected===null)return true;
  if(actual!==expected){mismatch(area,`${label} is ${actual}, expected ${expected}`);return false}
  return true;
}
function configError(text){console.error(scrub('Configuration: '+text));process.exit(2)}
function absolute(name,required){
  const v=process.env[name];
  if(!v){if(required)configError(name+' is required');return undefined}
  if(!path.isAbsolute(v))configError(name+' must be an absolute path');
  return v;
}
const readJSON=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^﻿/,''));

// ---------------------------------------------------------------- local references
function ledger(){
  const file=process.env.SS_VERIFY_LEDGER||path.join(APP,'curriculum','ledger.json');
  const l=readJSON(file),t=l.courseTeaching,v=l.courseV2;
  const shaOf=(book,version)=>book.published.find(p=>p.version===version)?.sha256;
  const pub=(book,version)=>book.published.find(p=>p.version===version)||{};
  return {
    teaching:{version:t.version,sha256:t.sha256,fallback:t.previous,fallbackSha:shaOf(t,t.previous),
      lessons:pub(t,t.version).objectives,variants:pub(t,t.version).variants,
      fallbackLessons:pub(t,t.previous).objectives,fallbackVariants:pub(t,t.previous).variants},
    course:{version:v.version,sha256:v.sha256,fallback:v.previous,fallbackSha:shaOf(v,v.previous)}
  };
}
let canonicalSource;
function source(){
  if(canonicalSource)return canonicalSource;
  const dir=path.join(APP,'sources','data'),rows=[];
  for(const f of fs.readdirSync(dir).filter(f=>/^ang-\d+\.json$/.test(f)))
    for(const page of Object.values(readJSON(path.join(dir,f))))
      for(const line of String(page).split('\n'))if(line.trim())rows.push(line.split('\t'));
  rows.sort((a,b)=>Number(a[5])-Number(b[5]));
  const perAng=new Map();
  for(const r of rows)perAng.set(Number(r[6]),(perAng.get(Number(r[6]))||0)+1);
  const angs=[...perAng.keys()].sort((a,b)=>a-b);
  return canonicalSource={rows:rows.length,ids:new Set(rows.map(r=>r[0])).size,
    idOrder:sha(rows.map(r=>r[0]).join('\n')),
    angCounts:sha(angs.map(a=>a+':'+perAng.get(a)).join(',')),
    throughAng100:rows.filter(r=>Number(r[6])<=100).length,angs:angs.length,
    seqContinuous:rows.every((r,i)=>Number(r[5])===i+1)};
}
function loadClient(){
  try{
    const {register}=require(require.resolve('tsx/cjs/api',{paths:[APP]}));
    register();
    return {v2:require(path.join(APP,'shared','v2.ts')),delivery:require(path.join(APP,'mobile','delivery.ts')),
      v1:require(path.join(APP,'shared','v1.ts'))};
  }catch(e){unverified('client','could not load shared/v2.ts and mobile/delivery.ts through tsx: '+e.message);return null}
}

// ---------------------------------------------------------------- AWS (read-only allowlist)
const AWS_READ=new Set(['sts get-caller-identity','cloudformation describe-stacks','cloudformation describe-stack-events',
  'cloudformation list-stack-resources','lambda get-alias','lambda list-versions-by-function',
  'lambda get-function-concurrency','apigatewayv2 get-integrations','bedrock get-model-invocation-logging-configuration',
  'bedrock get-foundation-model-availability','transcribe list-vocabularies']);
function aws(service,op,args=[]){
  if(!AWS_READ.has(service+' '+op)||!/^(get|describe|list)-/.test(op))throw Error('Refusing non-read AWS operation');
  try{
    const out=execFileSync('aws',[service,op,'--region',REGION,'--output','json',...args],{encoding:'utf8',
      env:{...process.env,AWS_PAGER:'',AWS_REGION:REGION,AWS_DEFAULT_REGION:REGION},
      stdio:['ignore','pipe','pipe'],timeout:90000,maxBuffer:64<<20,windowsHide:true});
    return out.trim()?JSON.parse(out):{};
  }catch(e){
    const text=String(e.stderr||e.message).split('\n').find(l=>l.trim())||'failed';
    const err=Error(scrub(text.trim()));
    err.denied=/AccessDenied|not authorized|explicit deny/i.test(text);
    err.scp=/service control policy/i.test(text);
    throw err;
  }
}
const codeHex=b64=>Buffer.from(b64,'base64').toString('hex');
async function awsSection(){
  const out={};report.sections.aws=out;
  if(process.env.AWS_PROFILE!=='soulstride')configError('AWS_PROFILE must be soulstride');
  const who=aws('sts','get-caller-identity');
  out.identity={account:who.Account,role:String(who.Arn).replace(/^arn:aws:sts::\d+:assumed-role\/([^/]+)\/.*$/,'$1')};
  if(process.env.SS_EXPECT_ACCOUNT)expectEq('aws','account',who.Account,process.env.SS_EXPECT_ACCOUNT);

  const stacks={};
  for(const name of [STACK_API,STACK_RELEASES]){
    const s=aws('cloudformation','describe-stacks',['--stack-name',name]).Stacks[0];
    const events=aws('cloudformation','describe-stack-events',['--stack-name',name,'--max-items','6']).StackEvents||[];
    stacks[name]={status:s.StackStatus,lastUpdated:s.LastUpdatedTime,drift:s.DriftInformation?.StackDriftStatus,
      parameters:(s.Parameters||[]).map(p=>p.ParameterKey).sort(),outputs:(s.Outputs||[]).map(o=>o.OutputKey).sort(),
      lastEvent:events[0]&&{at:events[0].Timestamp,resource:events[0].LogicalResourceId,status:events[0].ResourceStatus},
      recentFailures:events.filter(e=>/FAILED/.test(e.ResourceStatus)).map(e=>({at:e.Timestamp,resource:e.LogicalResourceId,
        reason:scrub(e.ResourceStatusReason||'')}))};
    if(/IN_PROGRESS|FAILED$/.test(s.StackStatus)&&s.StackStatus!=='UPDATE_ROLLBACK_COMPLETE')
      mismatch('aws',`${name} is ${s.StackStatus}`);
    if(s.StackStatus==='UPDATE_ROLLBACK_COMPLETE')finding('aws',`${name} last update rolled back (UPDATE_ROLLBACK_COMPLETE)`);
    if(name===STACK_API){
      const base=(s.Outputs||[]).find(o=>o.OutputKey==='BaseUrl')?.OutputValue;
      if(base){out.origin=base.replace(/\/+$/,'');secrets.add(out.origin)}
      const bucket=(s.Parameters||[]).find(p=>p.ParameterKey==='ExistingPackBucket')?.ParameterValue;
      stacks[name].concurrentParameter=(s.Parameters||[]).find(p=>p.ParameterKey==='Concurrent')?.ParameterValue;
      stacks[name].usesReleaseBucket=!!bucket;
    }
  }
  out.stacks=stacks;

  const resources=aws('cloudformation','list-stack-resources',['--stack-name',STACK_API]).StackResourceSummaries||[];
  const versionResources=resources.filter(r=>r.ResourceType==='AWS::Lambda::Version')
    .map(r=>({logical:r.LogicalResourceId,version:String(r.PhysicalResourceId).split(':').pop()}));
  const apiId=resources.find(r=>r.ResourceType==='AWS::ApiGatewayV2::Api')?.PhysicalResourceId;
  const alias=aws('lambda','get-alias',['--function-name',FUNCTION,'--name',ALIAS]);
  const versions=aws('lambda','list-versions-by-function',['--function-name',FUNCTION]).Versions||[];
  const byVersion=new Map(versions.map(v=>[v.Version,v]));
  const latest=byVersion.get('$LATEST'),live=byVersion.get(alias.FunctionVersion);
  const templateVersion=versionResources.length===1?versionResources[0].version:null;
  const numbered=versions.filter(v=>v.Version!=='$LATEST').map(v=>Number(v.Version));
  out.lambda={alias:{name:ALIAS,version:alias.FunctionVersion,routing:alias.RoutingConfig||null,revision:alias.RevisionId},
    aliasCode:live&&codeHex(live.CodeSha256),aliasCodeBytes:live?.CodeSize,aliasModified:live?.LastModified,
    latestCode:latest&&codeHex(latest.CodeSha256),latestModified:latest?.LastModified,
    publishedVersions:numbered.length,highestVersion:Math.max(...numbered),
    templateVersionResources:versionResources,templateVersion,
    templateVersionCode:templateVersion&&byVersion.get(templateVersion)?codeHex(byVersion.get(templateVersion).CodeSha256):null,
    runtime:live&&{runtime:live.Runtime,arch:live.Architectures,memory:live.MemorySize,timeout:live.Timeout,
      model:live.Environment?.Variables?.SS_GUIDE_MODEL}};
  try{out.lambda.reservedConcurrency=aws('lambda','get-function-concurrency',['--function-name',FUNCTION]).ReservedConcurrentExecutions??null}
  catch(e){unverified('aws','function concurrency: '+e.message)}
  if(alias.RoutingConfig&&Object.keys(alias.RoutingConfig.AdditionalVersionWeights||{}).length)
    mismatch('aws','preview alias has weighted routing');
  const want=process.env.SS_EXPECT_API?.match(/^(\d+):([0-9a-f]{64})$/);
  if(process.env.SS_EXPECT_API&&!want)configError('SS_EXPECT_API must be <version>:<sha256>');
  if(want){
    expectEq('aws','preview alias version',alias.FunctionVersion,want[1]);
    expectEq('aws','preview alias CodeSha256',out.lambda.aliasCode,want[2]);
  }
  if(templateVersion&&templateVersion!==alias.FunctionVersion)
    finding('aws',`template drift: stack template's version resource is ${templateVersion} `+
      `(code ${String(out.lambda.templateVersionCode).slice(0,12)}…) but the live alias is ${alias.FunctionVersion} `+
      `(code ${String(out.lambda.aliasCode).slice(0,12)}…). A deploy of the recorded template would move the alias.`);
  if(out.lambda.latestCode!==out.lambda.aliasCode)finding('aws','$LATEST code differs from the alias version');
  if(out.lambda.highestVersion>Number(alias.FunctionVersion))
    finding('aws',`versions above the alias exist (highest ${out.lambda.highestVersion})`);
  if(apiId){
    const integrations=aws('apigatewayv2','get-integrations',['--api-id',apiId]).Items||[];
    const targets=integrations.map(i=>String(i.IntegrationUri||'').replace(/\/invocations$/,'').split(':').pop());
    out.gateway={integrations:integrations.length,targets:[...new Set(targets)]};
    if(targets.some(t=>t!==ALIAS))mismatch('aws','an HTTP API integration does not target the preview alias');
  }

  const bedrock={};
  try{
    const c=aws('bedrock','get-model-invocation-logging-configuration');
    bedrock.invocationLogging=c.loggingConfig?{text:!!c.loggingConfig.textDataDeliveryEnabled,
      s3:!!c.loggingConfig.s3Config,cloudwatch:!!c.loggingConfig.cloudWatchConfig}:'not configured';
    if(c.loggingConfig?.textDataDeliveryEnabled)finding('aws','Bedrock text invocation logging is ON');
  }catch(e){unverified('aws','Bedrock logging configuration: '+e.message)}
  bedrock.models={};
  for(const m of MODELS){
    try{
      const a=aws('bedrock','get-foundation-model-availability',['--model-id',m]);
      bedrock.models[m]={authorization:a.authorizationStatus,entitlement:a.entitlementAvailability,region:a.regionAvailability,
        agreement:a.agreementAvailability?.status};
      if(a.authorizationStatus!=='AUTHORIZED'||a.regionAvailability!=='AVAILABLE')finding('aws',`Bedrock ${m} not available/authorized`);
    }catch(e){unverified('aws',`Bedrock availability ${m}: ${e.message}`)}
  }
  out.bedrock=bedrock;
  try{aws('transcribe','list-vocabularies',['--max-results','1']);out.transcribe='reachable (list permitted)'}
  catch(e){
    out.transcribe=e.scp?'denied by an organization service control policy':e.denied?'access denied':'error';
    finding('aws','Transcribe '+out.transcribe+' for the operator role; cloud Live speech through Transcribe is blocked or unverified');
  }
  log('[aws] account',out.identity.account,'role',out.identity.role);
  log('[aws] stacks',Object.fromEntries(Object.entries(stacks).map(([k,v])=>[k,v.status+' @ '+v.lastUpdated])));
  log('[aws] alias',out.lambda.alias,'code',out.lambda.aliasCode,'template version',templateVersion,'$LATEST',out.lambda.latestCode);
  log('[aws] bedrock',bedrock,'transcribe',out.transcribe);
  return out;
}

// ---------------------------------------------------------------- Database (read-only transaction)
const CONTROL=new Set(['BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY',"SET LOCAL statement_timeout = '25s'",
  "SET LOCAL lock_timeout = '2s'","SET LOCAL idle_in_transaction_session_timeout = '120s'",
  'SAVEPOINT verify_step','RELEASE SAVEPOINT verify_step','ROLLBACK TO SAVEPOINT verify_step','ROLLBACK']);
const PRIVATE=/\bsoul\.(members|sessions|progress|claims|threads|usage|limits|repeats|guide_consent|guest_access)\b/i;
async function withReadOnly(fn){
  if(process.env.SS_TARGET!=='soulstride-staging')configError('SS_TARGET must be soulstride-staging');
  const file=absolute('SS_STAGE_CONFIG',true);
  const config=readJSON(file),url=new URL(config.url);
  if(!['postgres:','postgresql:'].includes(url.protocol)||url.search||url.hash||!config.ca||
     !url.hostname.endsWith('.proxy.rlwy.net')||url.pathname!=='/soulstride_staging'||
     !['soulstride_migration','soulstride_runtime'].includes(decodeURIComponent(url.username)))
    configError('SS_STAGE_CONFIG is not the dedicated staging database');
  secrets.add(url.hostname);secrets.add(decodeURIComponent(url.password));
  const pg=require(require.resolve('pg',{paths:[path.join(APP,'platform')]}));
  const client=new pg.Client({host:url.hostname,port:Number(url.port||5432),database:'soulstride_staging',
    user:decodeURIComponent(url.username),password:decodeURIComponent(url.password),
    ssl:{ca:config.ca,rejectUnauthorized:true,servername:config.hostname||url.hostname},
    application_name:'soulstride-verify-readonly',connectionTimeoutMillis:8000,query_timeout:30000,
    statement_timeout:25000,lock_timeout:2000,idle_in_transaction_session_timeout:120000,
    options:'-c default_transaction_read_only=on'});
  client.on('error',()=>{});
  const control=sql=>{if(!CONTROL.has(sql))throw Error('Refusing control statement');return client.query(sql)};
  const ro=async(sql,args)=>{
    const text=String(sql).trim();
    if(!/^(SELECT|WITH)\b/i.test(text)||text.includes(';')||PRIVATE.test(text))throw Error('Refusing non-aggregate or private SQL');
    await control('SAVEPOINT verify_step');
    try{const r=await client.query(text,args);await control('RELEASE SAVEPOINT verify_step');return r.rows}
    catch(e){await control('ROLLBACK TO SAVEPOINT verify_step');throw Error(scrub((e.code?e.code+' ':'')+e.message))}
  };
  await client.connect();
  try{
    await control('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
    for(const s of ["SET LOCAL statement_timeout = '25s'","SET LOCAL lock_timeout = '2s'",
      "SET LOCAL idle_in_transaction_session_timeout = '120s'"])await control(s);
    return await fn(ro,{login:decodeURIComponent(url.username)});
  }finally{
    try{await control('ROLLBACK')}catch{}
    await client.end().catch(()=>{});
  }
}
async function dbSection(){
  const out={};report.sections.db=out;
  await withReadOnly(async(ro,meta)=>{
    const [id]=await ro(`SELECT current_database() AS db,current_user AS login,
      (SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid()) AS ssl,
      (SELECT version FROM pg_stat_ssl WHERE pid=pg_backend_pid()) AS tls,
      current_setting('transaction_read_only') AS read_only,current_setting('transaction_isolation') AS isolation,
      current_setting('statement_timeout') AS statement_timeout,current_setting('lock_timeout') AS lock_timeout,
      current_setting('server_version') AS server,(SELECT extversion FROM pg_extension WHERE extname='vector') AS pgvector,
      now() AS snapshot`);
    out.identity={...id,snapshot:sydney(new Date(id.snapshot))};
    if(id.db!=='soulstride_staging'||id.login!==meta.login||!id.ssl||id.read_only!=='on')
      throw Error('Database identity, TLS or read-only check failed');
    out.tables=(await ro(`SELECT table_name FROM information_schema.tables WHERE table_schema='soul' ORDER BY 1`)).map(r=>r.table_name);

    // Course editions: the teaching channel (Preview 120+) and the older course channel (Preview 115).
    out.versions=(await ro(`SELECT v.version,v.digest,v.bytes,v.previous,v.created,count(o.digest)::int AS objects,
      coalesce(sum(o.bytes),0)::bigint::text AS object_bytes FROM soul.course_versions v
      LEFT JOIN soul.course_objects o USING(version) GROUP BY 1,2,3,4,5 ORDER BY v.created,v.version`))
      .map(r=>({...r,created:r.created&&new Date(r.created).toISOString(),object_bytes:Number(r.object_bytes)}));
    try{out.teachingVersions=(await ro('SELECT version FROM soul.teaching_versions ORDER BY 1')).map(r=>r.version)}
    catch(e){unverified('db','soul.teaching_versions not readable by '+meta.login+': '+e.message)}
    const channels=await ro(`SELECT 'teaching' AS channel,version,fallback FROM soul.teaching_channel WHERE id=1
      UNION ALL SELECT 'course',version,fallback FROM soul.course_channel WHERE id=1`);
    const v=new Map(out.versions.map(r=>[r.version,r]));
    out.channels={};
    for(const c of channels){
      const cur=v.get(c.version),fb=c.fallback?v.get(c.fallback):null;
      out.channels[c.channel]={version:c.version,digest:cur?.digest,bytes:cur?.bytes,objects:cur?.objects,objectBytes:cur?.object_bytes,
        previous:cur?.previous,fallback:c.fallback,fallbackDigest:fb?.digest,fallbackBytes:fb?.bytes,fallbackObjects:fb?.objects,
        fallbackObjectBytes:fb?.object_bytes};
    }
    const served=[...new Set(channels.flatMap(c=>[c.version,c.fallback]).filter(Boolean))];
    const objs=await ro('SELECT version,digest,bytes FROM soul.course_objects WHERE version=ANY($1::text[])',[served]);
    out.registered=new Map();
    for(const o of objs){if(!out.registered.has(o.version))out.registered.set(o.version,new Map());out.registered.get(o.version).set(o.digest,o.bytes)}
    const servedDigests=new Set(objs.map(o=>o.digest));
    out.servedObjectUnion=servedDigests.size;
    const t=out.channels.teaching;
    if(t?.fallback){
      const a=out.registered.get(t.version)||new Map(),b=out.registered.get(t.fallback)||new Map();
      out.teachingShared=[...a.keys()].filter(k=>b.has(k)).length;
      out.teachingUnion=new Set([...a.keys(),...b.keys()]).size;
    }
    // Historical v1 channel (immutable). The url column is omitted: it carries the private origin.
    try{
      out.v1=await ro(`SELECT c.channel,c.version,p.digest,p.previous,pp.digest AS previous_digest
        FROM soul.channel c JOIN soul.packs p USING(version) LEFT JOIN soul.packs pp ON pp.version=p.previous ORDER BY 1`);
      out.v1packs=(await ro('SELECT count(*)::int AS n FROM soul.packs'))[0].n;
    }catch(e){unverified('db','v1 channel: '+e.message)}

    // Guide index.
    const [g]=await ro(`SELECT c.build,c.changed,b.revision FROM soul.guide_channel c LEFT JOIN soul.guide_builds b USING(build) WHERE c.id=1`);
    out.guideChannel=g?{build:g.build,revision:g.revision,changed:g.changed&&new Date(g.changed).toISOString()}:null;
    out.guideBuilds=(await ro(`SELECT build,revision,created,manifest->>'model' AS model,manifest->'dimensions' AS dimensions,
      manifest->'spans' AS spans,manifest->'focus' AS focus,manifest->'roman' AS roman,manifest->'deva' AS deva,
      manifest->>'primary' AS primary_source,manifest->'schema' AS schema,jsonb_array_length(manifest->'batches') AS batches
      FROM soul.guide_builds ORDER BY build`)).map(r=>({...r,created:new Date(r.created).toISOString()}));
    out.guideLines=await ro(`SELECT build,count(*)::int AS rows,count(DISTINCT seq)::int AS seqs,min(seq) AS min_seq,
      max(seq) AS max_seq,count(DISTINCT id)::int AS ids,count(DISTINCT ang)::int AS angs,min(ang) AS min_ang,max(ang) AS max_ang,
      count(*) FILTER (WHERE ang<=100)::int AS through_ang_100,count(DISTINCT group_id)::int AS groups,
      count(DISTINCT passage)::int AS passages,count(DISTINCT section_id)::int AS sections,count(DISTINCT edition)::int AS editions,
      count(DISTINCT author)::int AS authors,count(*) FILTER (WHERE heading)::int AS headings,
      count(*) FILTER (WHERE rahao)::int AS rahao,count(*) FILTER (WHERE roman<>'')::int AS roman,
      count(*) FILTER (WHERE deva<>'')::int AS deva,count(*) FILTER (WHERE searchable<>'')::int AS lexical,
      count(*) FILTER (WHERE initials<>'')::int AS initials FROM soul.guide_lines GROUP BY build ORDER BY build`);
    out.guideContinuity=await ro(`SELECT build,count(*) FILTER (WHERE prev IS NOT NULL AND seq<>prev+1)::int AS seq_gaps,
      count(*) FILTER (WHERE prev_ang IS NOT NULL AND ang<prev_ang)::int AS ang_regressions,
      count(*) FILTER (WHERE prev_ang IS NOT NULL AND ang>prev_ang+1)::int AS ang_skips
      FROM (SELECT build,seq,ang,lag(seq) OVER w AS prev,lag(ang) OVER w AS prev_ang FROM soul.guide_lines
      WINDOW w AS (PARTITION BY build ORDER BY seq)) x GROUP BY build ORDER BY build`);
    out.guideSpans=await ro(`SELECT build,kind,count(*)::int AS spans,count(*) FILTER (WHERE embedding IS NULL)::int AS missing_embeddings,
      min(first_seq) AS first_seq,max(last_seq) AS last_seq,sum(last_seq-first_seq+1)::int AS covered,
      count(DISTINCT input_hash)::int AS inputs,count(*) FILTER (WHERE cardinality(terms)=0)::int AS without_terms,
      count(*) FILTER (WHERE note<>'')::int AS notes FROM soul.guide_spans GROUP BY build,kind ORDER BY build,kind`);
    out.guideTiling=await ro(`SELECT build,count(*) FILTER (WHERE prev_last IS NOT NULL AND first_seq<>prev_last+1)::int AS breaks,
      count(*) FILTER (WHERE prev_last IS NOT NULL AND first_seq<=prev_last)::int AS overlaps
      FROM (SELECT build,first_seq,lag(last_seq) OVER (PARTITION BY build ORDER BY first_seq) AS prev_last
      FROM soul.guide_spans WHERE kind='text') x GROUP BY build ORDER BY build`);
    try{out.guideBatches=await ro(`SELECT build,kind,count(*)::int AS batches,sum(records)::int AS records
      FROM soul.guide_batches GROUP BY 1,2 ORDER BY 1,2`)}
    catch(e){unverified('db','soul.guide_batches not readable by '+meta.login+': '+e.message)}
    if(g?.build){
      const [d]=await ro(`SELECT encode(sha256(convert_to(string_agg(id,chr(10) ORDER BY seq),'UTF8')),'hex') AS id_order,
        (SELECT encode(sha256(convert_to(string_agg(ang::text||':'||n::text,',' ORDER BY ang),'UTF8')),'hex')
           FROM (SELECT ang,count(*) AS n FROM soul.guide_lines WHERE build=$1 GROUP BY ang) a) AS ang_counts,
        (SELECT min(n) FROM (SELECT count(*) AS n FROM soul.guide_lines WHERE build=$1 GROUP BY ang) a)::int AS min_lines_per_ang,
        (SELECT max(n) FROM (SELECT count(*) AS n FROM soul.guide_lines WHERE build=$1 GROUP BY ang) a)::int AS max_lines_per_ang
        FROM soul.guide_lines WHERE build=$1`,[g.build]);
      out.guideActiveDigests=d;
      // Same SELECT-only reconstruction the operator uses (platform/guide-v2/publication.ts verifyIndex).
      try{
        const {register}=require(require.resolve('tsx/cjs/api',{paths:[APP]}));register();
        const [activeManifest]=await ro('SELECT manifest FROM soul.guide_builds WHERE revision=$1',[g.revision]);
        const schema=activeManifest?.manifest?.schema;
        if(schema!==2&&schema!==3)throw Error('Unrecognised Guide schema');
        const {verifyIndex}=require(path.join(APP,'platform',schema===3?'guide-v3':'guide-v2','publication.ts'));
        out.guideVerifyIndex=await verifyIndex({query:async(sql,args)=>({rows:await ro(sql,args)})},g.revision);
      }catch(e){mismatch('db','Guide verifyIndex for the active revision failed: '+e.message)}
    }
  });
  const regs=out.registered;delete out.registered;
  Object.defineProperty(out,'registeredObjects',{value:regs,enumerable:false});

  // Expectations.
  const L=ledger(),t=out.channels.teaching,c=out.channels.course;
  expectEq('db','teaching version',t?.version,L.teaching.version);
  expectEq('db','teaching digest',t?.digest,L.teaching.sha256);
  expectEq('db','teaching fallback',t?.fallback,L.teaching.fallback);
  expectEq('db','teaching fallback digest',t?.fallbackDigest,L.teaching.fallbackSha);
  expectEq('db','course (older clients) version',c?.version,L.course.version);
  expectEq('db','course (older clients) digest',c?.digest,L.course.sha256);
  expectEq('db','course fallback',c?.fallback,L.course.fallback);
  expectEq('db','course fallback digest',c?.fallbackDigest,L.course.fallbackSha);
  const s=source(),active=out.guideChannel?.build;
  if(process.env.SS_EXPECT_GUIDE)expectEq('db','active Guide revision',out.guideChannel?.revision,process.env.SS_EXPECT_GUIDE);
  const lines=out.guideLines.find(r=>r.build===active),cont=out.guideContinuity.find(r=>r.build===active);
  if(lines){
    expectEq('db','active Guide lines',lines.rows,s.rows);
    expectEq('db','active Guide unique ids',lines.ids,lines.rows);
    expectEq('db','active Guide Angs',lines.angs,s.angs);
    expectEq('db','active Guide lines through Ang 100',lines.through_ang_100,s.throughAng100);
    expectEq('db','active Guide sequence gaps',cont?.seq_gaps,0);
    expectEq('db','active Guide Ang regressions',cont?.ang_regressions,0);
    expectEq('db','active Guide id order vs sources/data',out.guideActiveDigests?.id_order,s.idOrder);
    expectEq('db','active Guide per-Ang counts vs sources/data',out.guideActiveDigests?.ang_counts,s.angCounts);
  }else if(out.guideChannel)mismatch('db','active Guide build has no lines');
  for(const sp of out.guideSpans.filter(r=>r.build===active&&r.missing_embeddings>0))
    finding('db',`active Guide build ${active} has ${sp.missing_embeddings} ${sp.kind} spans without embeddings`);
  const tile=out.guideTiling.find(r=>r.build===active);
  if(tile&&(tile.breaks||tile.overlaps))mismatch('db',`active Guide text spans do not tile (${tile.breaks} breaks, ${tile.overlaps} overlaps)`);
  log('[db] identity',{db:out.identity.db,login:out.identity.login,ssl:out.identity.ssl,tls:out.identity.tls,
    read_only:out.identity.read_only,isolation:out.identity.isolation,server:out.identity.server,pgvector:out.identity.pgvector});
  log('[db] teaching',t);log('[db] course',c);
  log('[db] guide channel',out.guideChannel,'builds',out.guideBuilds.length);
  return out;
}

// ---------------------------------------------------------------- Anonymous client path
async function httpSection(origin,db){
  const out={requests:0,accessGrants:0};report.sections.http=out;
  if(process.env.SS_VERIFY_HTTP!=='anonymous')configError('Set SS_VERIFY_HTTP=anonymous to acknowledge the guest grant');
  if(!/^https:\/\/[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$/.test(origin||''))configError('API origin unavailable or unexpected');
  secrets.add(origin);
  const rate=Math.min(3,Math.max(1,Number(process.env.SS_VERIFY_RATE||2)));
  let last=0,access;
  async function call(method,route,{token,body}={}){
    const allowed=(method==='GET'&&(/^\/health$|^\/v2\/(teaching|current)$/.test(route)||/^\/v2\/objects\/[0-9a-f]{64}$/.test(route)))||
      (method==='POST'&&route==='/v2/access'&&body==='{}');
    if(!allowed)throw Error('Refusing request outside the anonymous read path');
    for(let attempt=0;attempt<4;attempt++){
      const wait=last+1000/rate-Date.now();if(wait>0)await sleep(wait);last=Date.now();
      out.requests++;
      const r=await fetch(origin+route,{method,redirect:'error',credentials:'omit',body:method==='POST'?body:undefined,
        headers:{Accept:'application/json','Cache-Control':'no-store',...(body?{'Content-Type':'application/json'}:{}),
          ...(token?{Authorization:'Bearer '+token}:{})},signal:AbortSignal.timeout(20000)});
      if(r.status===429){await r.arrayBuffer().catch(()=>{});await sleep(30000);continue}
      return {status:r.status,headers:r.headers,body:Buffer.from(await r.arrayBuffer())};
    }
    throw Error('Rate limited');
  }
  async function grant(){
    const r=await call('POST','/v2/access',{body:'{}'});out.accessGrants++;
    const j=JSON.parse(r.body.toString('utf8'));
    if(r.status!==200||!/^[A-Za-z0-9_-]{43}$/.test(j.token)||!Number.isInteger(j.ttl))throw Error('Reader access unavailable '+r.status);
    secrets.add(j.token);out.grantTtl=j.ttl;
    access={token:j.token,until:Date.now()+1000*(j.ttl-60)};
  }
  async function reader(route){
    for(let i=0;i<2;i++){
      if(!access||access.until<Date.now())await grant();
      const r=await call('GET',route,{token:access.token});
      if(r.status===401){access=undefined;continue}
      return r;
    }
    throw Error('Reader access expired');
  }
  const health=await call('GET','/health');
  out.health={status:health.status,...JSON.parse(health.body.toString('utf8'))};
  const anon=await call('GET','/v2/teaching');
  out.anonymousTeachingStatus=anon.status;
  if(anon.status!==401)mismatch('http',`GET /v2/teaching without a grant returned ${anon.status}`);
  const teaching=await reader('/v2/teaching'),current=await reader('/v2/current');
  out.teaching=JSON.parse(teaching.body.toString('utf8'));out.current=JSON.parse(current.body.toString('utf8'));
  out.teachingHeaders={type:teaching.headers.get('content-type'),cache:teaching.headers.get('cache-control')};
  const unknown=await reader('/v2/objects/'+randomBytes(32).toString('hex'));
  out.unknownDigestStatus=unknown.status;
  if(unknown.status!==404)mismatch('http',`unknown digest returned ${unknown.status}`);

  const cache=new Map();
  out.objectHeaders={};
  async function object(d,label){
    if(cache.has(d.sha256))return cache.get(d.sha256);
    const r=await reader('/v2/objects/'+d.sha256);
    if(r.status!==200){mismatch('http',`${label} ${d.sha256.slice(0,12)}… returned ${r.status}`);return null}
    if(sha(r.body)!==d.sha256||r.body.length!==d.bytes){mismatch('http',`${label} ${d.sha256.slice(0,12)}… hash or size differs`);return null}
    if(!out.objectHeaders.type){out.objectHeaders={type:r.headers.get('content-type'),cache:r.headers.get('cache-control'),
      etagMatches:r.headers.get('etag')==='"'+d.sha256+'"'}}
    cache.set(d.sha256,r.body);return r.body;
  }
  const L=ledger(),client=loadClient();
  const dbT=db?.channels?.teaching,dbC=db?.channels?.course;
  // Descriptors: served pointer, database pointer, ledger.
  expectEq('http','/v2/teaching sha256',out.teaching.sha256,L.teaching.sha256);
  if(dbT){expectEq('http','/v2/teaching sha256 vs database',out.teaching.sha256,dbT.digest);
    expectEq('http','/v2/teaching bytes vs database',out.teaching.bytes,dbT.bytes)}
  expectEq('http','/v2/current sha256',out.current.sha256,L.course.sha256);
  if(dbC){expectEq('http','/v2/current sha256 vs database',out.current.sha256,dbC.digest);
    expectEq('http','/v2/current bytes vs database',out.current.bytes,dbC.bytes)}

  const editions=[{label:'teaching current',d:out.teaching,full:true,dist:absolute('SS_VERIFY_DIST')||path.join(APP,'dist','v2')}];
  const fbSha=dbT?.fallbackDigest||L.teaching.fallbackSha,fbBytes=dbT?.fallbackBytes;
  if(fbSha){
    let bytes=fbBytes;
    if(!bytes){const r=db?.registeredObjects;bytes=r?.get(L.teaching.fallback)?.get(fbSha)}
    if(bytes)editions.push({label:'teaching fallback',d:{sha256:fbSha,bytes},full:true,dist:absolute('SS_VERIFY_FALLBACK_DIST')});
    else unverified('http','teaching fallback size unknown without the database section');
  }
  const full=process.env.SS_VERIFY_FULL==='all';
  editions.push({label:'course current (older clients)',d:out.current,full});
  if(dbC?.fallbackDigest)editions.push({label:'course fallback (older clients)',d:{sha256:dbC.fallbackDigest,bytes:dbC.fallbackBytes},full});

  out.editions=[];
  const manifests={};
  for(const e of editions){
    const raw=await object(e.d,e.label+' manifest');
    if(!raw)continue;
    const m=JSON.parse(raw.toString('utf8'));
    manifests[e.label]={m,raw,d:e.d};
    const row={label:e.label,version:m.version,previous:m.previous,sha256:e.d.sha256,bytes:e.d.bytes,
      chunks:Object.keys(m.chunks).length,lessons:m.catalog.length,teaching:!!m.teaching};
    out.editions.push(row);
    if(client){try{client.v2.validateManifest(m);row.clientValidates=true}catch(err){row.clientValidates=false;
      mismatch('http',`${e.label} manifest fails shared/v2 validateManifest`)}}
    // Registered objects in the database must be exactly the manifest plus its chunks.
    const reg=db?.registeredObjects?.get(m.version);
    if(reg){
      const want=new Map([[e.d.sha256,e.d.bytes],...Object.values(m.chunks).map(c=>[c.sha256,c.bytes])]);
      row.registered=reg.size;
      row.registrationMatches=reg.size===want.size&&[...want].every(([k,b])=>reg.get(k)===b);
      if(!row.registrationMatches)mismatch('http',`${e.label} database registrations differ from the served manifest`);
    }
    if(!e.full)continue;
    const keys=Object.keys(m.chunks);
    let fetched=0,bytes=0;
    for(const k of keys){const b=await object(m.chunks[k],e.label+' '+k);if(b){fetched++;bytes+=b.length}}
    row.objectsVerified=fetched;row.objectBytes=bytes+raw.length;
    if(fetched!==keys.length)mismatch('http',`${e.label}: ${keys.length-fetched} objects failed`);
    // Unpack every lesson block and every Ang window with the client validators.
    if(client){
      const {locales,stages}=client.v1,{lessonKey,angKey,windowWidth,groupSize,validateBlock,validateAngs}=client.v2;
      let variants=0,exercises=0,recall=0,blocks=0,angRows=0;const ids=[];
      try{
        for(let n=0;n<m.catalog.length;n+=groupSize){
          const batch=m.catalog.slice(n,n+groupSize);
          for(const locale of locales)for(const stage of stages){
            const p={locale,stage},body=cache.get(m.chunks[lessonKey(batch[0],p)].sha256);
            const b=validateBlock(JSON.parse(body.toString('utf8')),batch,p);blocks++;
            for(const l of b.lessons){variants++;exercises+=l.variant.exercises.length;recall+=l.variant.recall?1:0}
          }
        }
        for(let a=1;a<=1430;a+=windowWidth){
          const w=validateAngs(JSON.parse(cache.get(m.chunks[angKey(a)].sha256).toString('utf8')),a);
          for(let x=a;x<Math.min(a+windowWidth,1431);x++)for(const r of w.pages[x].split('\n')){angRows++;ids.push(r.split('\t')[0])}
        }
        Object.assign(row,{lessonBlocks:blocks,variants,exercises,recall,angRows,angIdOrderMatchesSources:sha(ids.join('\n'))===source().idOrder});
        if(!row.angIdOrderMatchesSources)mismatch('http',`${e.label} Ang windows differ from sources/data`);
      }catch(err){mismatch('http',`${e.label} unpack failed: ${err.message}`)}
    }
    // Byte-for-byte comparison with a local build of the same edition.
    if(e.dist&&fs.existsSync(path.join(e.dist,'manifest.json'))){
      const local=fs.readFileSync(path.join(e.dist,'manifest.json'));
      if(sha(local)!==e.d.sha256){row.localBuild=`different edition (${sha(local).slice(0,12)}…)`;
        mismatch('http',`${e.label} local build manifest differs from the served manifest`);}
      else{
        let same=0,diff=0,missing=0;
        for(const c of Object.values(m.chunks)){
          const f=path.join(e.dist,'objects',c.sha256+'.json');
          if(!fs.existsSync(f)){missing++;continue}
          fs.readFileSync(f).equals(cache.get(c.sha256))?same++:diff++;
        }
        row.localBuild={manifestIdentical:local.equals(raw),objectsIdentical:same,different:diff,missing};
        if(diff||missing||!local.equals(raw))mismatch('http',`${e.label} differs from the local build (${diff} different, ${missing} missing)`);
      }
    }else if(e.full)unverified('http',`${e.label}: no local build supplied for a byte-for-byte comparison`);
  }
  // Ledger counts and the bundled seed.
  const cur=out.editions.find(r=>r.label==='teaching current'),fb=out.editions.find(r=>r.label==='teaching fallback');
  if(cur){expectEq('http','teaching current lessons',cur.lessons,L.teaching.lessons);
    if(cur.variants!==undefined)expectEq('http','teaching current variants',cur.variants,L.teaching.variants)}
  if(fb){expectEq('http','teaching fallback version',fb.version,L.teaching.fallback);
    expectEq('http','teaching fallback lessons',fb.lessons,L.teaching.fallbackLessons);
    if(fb.variants!==undefined)expectEq('http','teaching fallback variants',fb.variants,L.teaching.fallbackVariants)}
  const seedFile=path.join(absolute('SS_VERIFY_DIST')||path.join(APP,'dist','v2'),'seed.json');
  const C=manifests['teaching current'],F=manifests['teaching fallback'];
  if(fs.existsSync(seedFile)&&C){
    const seed=readJSON(seedFile),seedBytes=Buffer.from(JSON.stringify(seed.manifest),'utf8');
    const s={digest:seed.digest,digestMatchesServed:seed.digest===C.d.sha256,manifestBytesIdentical:seedBytes.equals(C.raw),
      bundledVariants:0,bundledVariantsIdentical:0};
    if(client){
      const {lessonKey,viewKey}=client.v2;
      for(const [id,variants] of Object.entries(seed.first||{})){
        const entry=C.m.catalog.find(e=>e.id===id);
        for(const v of variants){
          s.bundledVariants++;
          const body=entry&&cache.get(C.m.chunks[lessonKey(entry,{locale:v.locale,stage:v.stage})]?.sha256);
          const served=body&&JSON.parse(body.toString('utf8')).lessons.find(l=>l.id===id)?.variant;
          if(served&&JSON.stringify(served)===JSON.stringify(v))s.bundledVariantsIdentical++;
        }
      }
      // Exactly the client's acceptance paths: current edition, and a rollback to the fallback.
      try{client.delivery.acceptManifest(C.m,C.d.sha256,seed);s.clientAcceptsCurrent=true}catch{s.clientAcceptsCurrent=false}
      if(F){try{client.delivery.acceptManifest(F.m,F.d.sha256,seed,C.m);s.clientAcceptsFallbackRollback=true}
        catch{s.clientAcceptsFallbackRollback=false}}
      if(!s.clientAcceptsCurrent)mismatch('http','a client with this seed rejects the served current edition');
      if(F&&!s.clientAcceptsFallbackRollback)mismatch('http','a client with this seed rejects a rollback to the served fallback');
    }
    out.seed=s;
    if(!s.digestMatchesServed||!s.manifestBytesIdentical)mismatch('http','bundled seed manifest differs from the served edition');
    if(s.bundledVariants!==s.bundledVariantsIdentical)mismatch('http','bundled seed variants differ from served lesson blocks');
  }else unverified('http','no local seed.json to compare');
  log('[http] health',out.health,'teaching',out.teaching,'current',out.current,'requests',out.requests,'grants',out.accessGrants);
  for(const e of out.editions)log('[http] edition',e);
  if(out.seed)log('[http] seed',out.seed);
  return out;
}

// ---------------------------------------------------------------- main
(async()=>{
  const sections=(process.env.SS_VERIFY_SECTIONS||'aws,db').split(',').map(s=>s.trim()).filter(Boolean);
  if(sections.some(s=>!['aws','db','http'].includes(s)))configError('SS_VERIFY_SECTIONS accepts aws, db, http');
  if(process.env.SS_TARGET!=='soulstride-staging')configError('SS_TARGET must be soulstride-staging');
  let awsOut,dbOut,origin;
  const originFile=absolute('SS_API_ORIGIN_FILE');
  const fileOrigin=originFile?fs.readFileSync(originFile,'utf8').trim().replace(/\/+$/,''):undefined;
  if(fileOrigin)secrets.add(fileOrigin);
  if(sections.includes('aws')){try{awsOut=await awsSection();origin=awsOut.origin}catch(e){mismatch('aws',e.message)}}
  if(fileOrigin){
    if(origin&&origin!==fileOrigin)mismatch('aws','SS_API_ORIGIN_FILE differs from the stack BaseUrl output');
    else if(origin)report.sections.aws.originFileMatchesStack=true;
    origin??=fileOrigin;
  }
  if(sections.includes('db')){try{dbOut=await dbSection()}catch(e){mismatch('db',e.message)}}
  else unverified('db','section not run');
  if(sections.includes('http')){try{await httpSection(origin,dbOut)}catch(e){mismatch('http',e.message)}}
  else unverified('http','section not run (set SS_VERIFY_SECTIONS to include http and SS_VERIFY_HTTP=anonymous)');
  report.finished=sydney();
  if(report.sections.aws)delete report.sections.aws.origin;
  for(const f of report.findings)log('[finding]',f);
  for(const u of report.unverified)log('[unverified]',u);
  for(const m of report.mismatches)log('[MISMATCH]',m);
  log(report.mismatches.length?`FAILED with ${report.mismatches.length} mismatch(es)`:'All checked expectations held',
    '| started',report.started,'| finished',report.finished);
  const outFile=absolute('SS_VERIFY_OUT');
  if(outFile)fs.writeFileSync(outFile,scrub(JSON.stringify(report,null,1))+'\n');
  process.exitCode=report.mismatches.length?1:0;
})().catch(e=>{console.error(scrub('verify-live failed: '+e.message));process.exitCode=1});
