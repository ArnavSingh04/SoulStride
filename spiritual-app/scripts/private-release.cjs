// Publish only a verified Android package. This helper never changes content.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const QRCode=require('qrcode-terminal/vendor/QRCode');
const L=require('qrcode-terminal/vendor/QRCode/QRErrorCorrectLevel').L;
const {dir,aws,gate,time}=require('./delivery-gate.cjs');
function publish(b,src,key,type,sha) {
  const digest=crypto.createHash('sha256').update(fs.readFileSync(src)).digest('hex');
  const base64=Buffer.from(digest,'hex').toString('base64');
  const api=['--bucket',b,'--key',key];
  const existing=JSON.parse(aws('s3api','list-objects-v2','--bucket',b,'--prefix',key)).Contents?.some(o=>o.Key===key);
  if(!existing)aws('s3api','put-object',...api,'--body',src,'--checksum-sha256',base64,'--if-none-match','*','--server-side-encryption','AES256','--content-type',type,'--metadata','commit='+sha);
  const head=JSON.parse(aws('s3api','head-object',...api,'--checksum-mode','ENABLED'));
  if(head.Metadata?.commit!==sha||head.ServerSideEncryption!=='AES256')throw Error('Object encryption verification failed');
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

async function release(){
  const [build,sha,mode]=process.argv.slice(2);
  if(mode!==undefined&&mode!=='--check')throw Error('Use --check for read-only verification');
  const {outputs,info,alias}=await gate(build,sha);
  if(mode)return;
  const file='SoulStride-'+build+'.apk';
  const target=path.join(dir,file),key='previews/'+sha+'/'+file;
  const digest=publish(outputs.Bucket,target,key,'application/vnd.android.package-archive',sha);
  if(digest!==info.sha256)throw Error('File changed after acceptance');
  const expires=Math.floor(Date.now()/1000)+7*24*3600;
  const url=require('./edge.cjs').signed(outputs.Domain,outputs.Signer,key,expires);
  const opt={credentials:'omit',redirect:'error',signal:AbortSignal.timeout(45000)};
  const unsecured=await fetch(url.split('?')[0],{...opt,method:'HEAD'});
  if(unsecured.status!==403)throw Error('Unexpected public access');
  const res=await fetch(url,{...opt,headers:{range:'bytes=0-3'}});
  if(res.status!==206||Buffer.from(await res.arrayBuffer()).toString('hex')!=='504b0304')throw Error('Private download rejected');
  const qr=new QRCode(-1,L);
  qr.addData(url);qr.make();
  const size=qr.moduleCount+8;
  let d='';
  for(let y=0;y<qr.moduleCount;y++)for(let x=0;x<qr.moduleCount;x++)if(qr.isDark(y,x))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1Z';
  const out=path.join(dir,'Install-SoulStride-'+build+'.html');
  const html=`<!doctype html>
<html lang="en-AU"><head><meta charset="utf-8">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>SoulStride · Preview ${build}</title>
<style>
*{box-sizing:border-box}body{font:17px/1.5 system-ui,sans-serif;background:#fbf8ed;color:#123c37;margin:auto;padding:26px 20px 44px;max-width:700px;text-align:center}
header{color:#97520b;font-size:13px;font-weight:750;letter-spacing:.17em;text-transform:uppercase}h1{font:clamp(31px,6vw,43px)/1.2 Georgia,serif;margin:10px 0}
a{display:inline-block;background:#08584e;color:white;font-weight:700;padding:14px 24px;border-radius:14px;text-decoration:none}
a:focus-visible,summary:focus-visible{outline:3px solid #97520b;outline-offset:5px}
svg{display:block;width:min(100%,440px);height:auto;margin:15px auto 20px;border-radius:12px}
p{margin:10px auto;max-width:540px}small,details{color:#435e57;font-size:14px;overflow-wrap:anywhere}details{margin:24px auto;text-align:left;border-top:1px solid #ccd8d1;padding:14px 0}
summary{font-weight:bold;cursor:pointer}strong{font-weight:650}
</style></head><body>
<header>Private family preview · Android</header>
<h1>SoulStride · Preview ${build}</h1>
<p>Scan with your Android camera or use the button on your phone. Keep this link private.</p>
<svg role="img" aria-label="Private APK download" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="${d}"/></svg>
<a href="${url.replaceAll('&','&amp;')}">Download Android APK · ${(info.bytes/1000000).toFixed(1)} MB</a>
<p><strong>Choose Update to keep your progress.</strong> Leave your current SoulStride Preview installed. The original SoulStride app stays separate.</p>
<p>Connect to the internet for new lessons and Angs. The optional Listen model downloads separately over Wi-Fi.</p>
<small>Link expires ${time(expires)} in Sydney. You can keep using the installed app.</small>
<details><summary>Verify this release</summary>
Package ${info.package}<br>Android 7 or later · ${info.abis.join(' + ')} · build ${build}<br>
Commit ${sha}<br>SHA-256 ${digest}<br>Certificate SHA-256 ${info.cert}<br>
Staging API ${alias}<br>Lessons ${info.course}<br>Edition SHA-256 ${info.edition}</details></body></html>`;
  const tmp=out+'.'+crypto.randomUUID()+'.part';
  try{
    fs.writeFileSync(tmp,html,{flag:'wx'});
    fs.renameSync(tmp,out);
  }finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
  console.log('Private handoff',out,'expires',time(expires));
}
release().catch(e=>{
  const msg=String(e?.message||'');
  console.error(/^[A-Za-z ._-]{1,95}$/.test(msg)?msg:'Private release check failed');
  process.exitCode=1;
});
