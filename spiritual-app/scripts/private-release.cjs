// Run on a trusted Windows workstation. Never print a presigned URL to a CI log.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const QRCode=require('qrcode-terminal/vendor/QRCode');
const L=require('qrcode-terminal/vendor/QRCode/QRErrorCorrectLevel').L;
const dir=path.join(process.env.LOCALAPPDATA,'SoulStride');
const [build,sha]=process.argv.slice(2);
if(!/^(?:\d+|pack)$/.test(build)||!/^[a-f0-9]{40}$/.test(sha))throw Error('Provide local build number or pack and full SHA');
const aws=(...args)=>execFileSync('aws.exe',['--profile','soulstride','--region','ap-southeast-2','--no-cli-pager',...args],{encoding:'utf8',windowsHide:true}).trim();
const stack=JSON.parse(aws('cloudformation','describe-stacks','--stack-name','soulstride-staging-releases','--query','Stacks[0].Outputs','--output','json'));
const outputs=Object.fromEntries(stack.map(x=>[x.OutputKey,x.OutputValue]));
const b=outputs.Bucket;
if(!/^soulstride-staging-releases-releases-[a-z0-9]+$/.test(b))throw Error('Unexpected release target');
const protection=JSON.parse(aws('s3api','get-public-access-block','--bucket',b)).PublicAccessBlockConfiguration;
if(!['BlockPublicAcls','IgnorePublicAcls','BlockPublicPolicy','RestrictPublicBuckets'].every(k=>protection[k]))throw Error('Release target is not protected');
const file='SoulStride-'+build+'.apk';
const target=path.join(dir,file);
function publish(src,key,type) {
  const digest=crypto.createHash('sha256').update(fs.readFileSync(src)).digest('hex');
  const base64=Buffer.from(digest,'hex').toString('base64');
  const api=['--bucket',b,'--key',key];
  const existing=JSON.parse(aws('s3api','list-objects-v2','--bucket',b,'--prefix',key)).Contents?.some(o=>o.Key===key);
  if(!existing)aws('s3api','put-object',...api,'--body',src,'--checksum-sha256',base64,'--if-none-match','*','--server-side-encryption','AES256','--content-type',type,'--metadata','commit='+sha);
  const head=JSON.parse(aws('s3api','head-object',...api,'--checksum-mode','ENABLED'));
  if(head.ServerSideEncryption!=='AES256')throw Error('Object encryption verification failed');
  if(head.ChecksumSHA256!==base64){
    // SDK uploads may carry a provider CRC instead. Verify the full immutable bytes.
    if(!existing||head.ChecksumSHA256||head.ContentLength!==fs.statSync(src).size)throw Error('Object verification failed');
    const temp=path.join(dir,crypto.randomUUID()+'.check');
    try{
      aws('s3api','get-object',...api,'--if-match',head.ETag,temp);
      if(crypto.createHash('sha256').update(fs.readFileSync(temp)).digest('hex')!==digest)throw Error('Object mismatch');
    }finally{if(fs.existsSync(temp))fs.unlinkSync(temp)}
  }
  console.log(key,digest,head.ContentLength);
  return digest;
}
const manifest=JSON.parse(fs.readFileSync('dist/packs/manifest.json','utf8'));
if(!/^\d+\.\d+\.\d+$/.test(manifest.version)||manifest.url!==manifest.sha256+'.json'||!/^[a-f0-9]{64}$/.test(manifest.sha256))throw Error('Invalid manifest');
const key='previews/'+sha+'/'+file;
async function release(){
  const digest=build==='pack'?undefined:publish(target,key,'application/vnd.android.package-archive');
  if(publish('dist/packs/'+manifest.url,'preview/v1/'+manifest.url,'application/json')!==manifest.sha256)throw Error('Pack digest mismatch');
  publish('dist/packs/manifest.json','packs/'+manifest.version+'/manifest.json','application/json');
  const edge=outputs.Domain&&outputs.Signer;
  const expires=Math.floor(Date.now()/1000)+7*24*3600;
  if(edge){
    const link=require('./edge.cjs').signed(outputs.Domain,outputs.Signer,'preview/v1/'+manifest.url,expires);
    const plain=await fetch(link.split('?')[0],{method:'HEAD'});
    const signed=await fetch(link);
    if(plain.status!==403||!signed.ok||crypto.createHash('sha256').update(Buffer.from(await signed.arrayBuffer())).digest('hex')!==manifest.sha256)
      throw Error('Private pack link failed verification');
    const out=path.join(dir,'Lessons-'+manifest.version+'.txt');
    fs.writeFileSync(out,link);
    console.log('Verified private pack, unsigned 403 and signed full digest',out,new Date(expires*1000).toISOString());
  }
  if(build==='pack')return;
  const url=edge?require('./edge.cjs').signed(outputs.Domain,outputs.Signer,key,expires):
    aws('s3','presign','s3://'+b+'/'+key,'--expires-in','21600');
  if(!edge&&!url.startsWith('https://'+b+'.s3.'))throw Error('Unexpected region or protocol');
  const unsecured=await fetch(url.split('?')[0],{method:'HEAD'});
  if(unsecured.status!==403)throw Error('Unexpected unsigned response '+unsecured.status);
  const res=await fetch(url,{headers:{range:'bytes=0-3'}});
  if(res.status!==206||Buffer.from(await res.arrayBuffer()).toString('hex')!=='504b0304')throw Error('Download check failed '+res.status);
  const ticket=edge?{}:JSON.parse(aws('configure','export-credentials','--format','process'));
  const expiry=new Date(edge?expires*1000:Math.min(Date.now()+21590000,ticket.Expiration?Date.parse(ticket.Expiration):Infinity));
  const qr=new QRCode(-1,L);
  qr.addData(url);qr.make();
  const size=qr.moduleCount+8;
  let d='';
  for(let y=0;y<qr.moduleCount;y++)for(let x=0;x<qr.moduleCount;x++)if(qr.isDark(y,x))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1Z';
  const out=path.join(dir,'Install-SoulStride-'+build+'.html');
  fs.writeFileSync(out,`<!doctype html><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SoulStride · Private Android preview</title><style>body{font:17px/1.55 system-ui;background:#fbf9f1;color:#123d37;margin:1.5rem auto;max-width:680px;text-align:center;padding:0 20px}h1{font:36px Georgia,serif}a{background:#08584e;color:white;font-weight:bold;padding:12px 22px;border-radius:14px;display:inline-block;text-decoration:none}svg{display:block;width:min(95%,540px);margin:auto}small{overflow-wrap:anywhere;color:#49635f}</style>
  <h1>SoulStride · Preview ${build}</h1><p>Scan with your Android camera. Keep this family link private.</p>
  <svg viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="${d}"/></svg>
  <a href="${url.replaceAll('&','&amp;')}">Download Android APK</a>
  <p>Link valid until at most ${expiry.toLocaleString('en-AU',{timeZone:'Australia/Sydney'})} Sydney time. Your installed app works offline after expiry.</p>
  <p>Keep the original SoulStride installed. Look for SoulStride Preview. When updating this preview, install over the earlier build to keep your progress.</p>
  <small>Commit ${sha}<br>SHA-256 ${digest}</small>`);
  console.log('Verified unsigned 403 and signed range GET. Private handoff',out,'until at most',expiry.toISOString());
}
release().catch(e=>{console.error(e.message?.includes('http')?'Download failed':e.message);process.exitCode=1});
