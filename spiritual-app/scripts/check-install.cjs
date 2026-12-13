// Private workstation verification. Never render the URL or share the QR in CI.
const fs=require('node:fs'), path=require('node:path'),crypto=require('node:crypto');
const [build,commit,mode]=process.argv.slice(2);
if(mode!==undefined&&mode!=='--root')throw Error('Optional flag: --root');
if(!/^\d+$/.test(build)||!/^[a-f0-9]{40}$/.test(commit))throw Error('Expected preview number and full source SHA');
const root=path.join(process.env.LOCALAPPDATA,'SoulStride');
const jsQR=require(path.join(root,'qr-verify','node_modules','jsqr'));
const html=fs.readFileSync(path.join(root,'Install-SoulStride-'+build+'.html'),'utf8');
const side=Number(html.match(/viewBox="0 0 (\d+) \d+"/)?.[1]);
if(!Number.isInteger(side)||side<29||side>185)throw Error('Unexpected QR size');
const scale=6, width=side*scale;
const pixels=new Uint8ClampedArray(4*width*width).fill(255);
for(const m of html.matchAll(/M(\d+) (\d+)h1v1h-1Z/g)){
  const x=Number(m[1])*scale,y=Number(m[2])*scale;
  for(let row=0;row<scale;row++)for(let col=0;col<scale;col++){
    const idx=4*((y+row)*width+x+col);
    pixels.fill(0,idx,idx+3);
  }
}
const decoded=jsQR(pixels,width,width,{inversionAttempts:'dontInvert'})?.data;
if(!decoded||decoded!==html.match(/<a href="([^"]+)"/)?.[1]?.replaceAll('&amp;','&'))
  throw Error('QR and download button must resolve to the same address');
const base='https://d6w0lpuwq0qbh.cloudfront.net/previews/'+commit+'/SoulStride-'+build+'.apk';
if(!decoded.startsWith(base+'?')||!html.includes('Commit '+commit))throw Error('Unexpected origin, commit or target');
const digest=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'SoulStride-'+build+'.apk'))).digest('hex');
if(!html.includes('SHA-256 '+digest))throw Error('Local package mismatch');
if(Number(build)>108){
  const {inspect,time}=require('./delivery-gate.cjs');
  const info=inspect(build);
  const exp=Number(new URL(decoded).searchParams.get('Expires'));
  if(!Number.isSafeInteger(exp)||exp<=Date.now()/1000||exp>Date.now()/1000+7*86400||
    !html.includes('Link expires '+time(exp)+' in Sydney')||info.lab||info.sha256!==digest||
    !html.includes('Package '+info.package)||!html.includes('build '+build+'<br>')||
    !html.includes('Certificate SHA-256 '+info.cert)||!html.includes('Lessons '+info.course)||
    !html.includes('Edition SHA-256 '+info.edition)||!html.includes('Preview '+build+'</h1>'))
    throw Error('Wrong installer metadata or expiry');
  console.log('Checked package, certificate, edition and expiry',time(exp));
}
if(mode==='--root'){
  const repo=path.resolve(__dirname,'../..');
  const apk=fs.readdirSync(repo).filter(name=>name.toLowerCase().endsWith('.apk'));
  if(apk.length!==1)throw Error('Expected exactly one installer APK in the project root');
  if(crypto.createHash('sha256').update(fs.readFileSync(path.join(repo,apk[0]))).digest('hex')!==digest)
    throw Error('Root APK differs from the verified private release');
  if(fs.readFileSync(path.join(repo,'Install-SoulStride.html'),'utf8')!==html)
    throw Error('Root installer page and private QR page differ');
  console.log('Root APK and QR page match build',build);
}
async function check(){
  const opt={redirect:'error',credentials:'omit',signal:AbortSignal.timeout(120000)};
  if((await fetch(base,{...opt,method:'HEAD'})).status!==403)throw Error('Expected private download');
  if((await fetch(base,{...opt,headers:{range:'bytes=0-3'}})).status!==403)throw Error('Expected unsigned GET denial');
  const response=await fetch(decoded,opt);
  if(response.status!==200||!response.body)throw Error('Signed request failed');
  let bytes=0;
  const hash=crypto.createHash('sha256');
  for await(const chunk of response.body){hash.update(chunk);bytes+=chunk.length}
  if(bytes!==fs.statSync(path.join(root,'SoulStride-'+build+'.apk')).size||hash.digest('hex')!==digest)throw Error('Downloaded bytes differ from local package');
  console.log('Verified QR, button, unsigned denial and signed APK',build,bytes,digest);
}
check().catch(()=>{console.error('Could not verify the private download. Check expiry, connectivity and deployment.');process.exitCode=1});
