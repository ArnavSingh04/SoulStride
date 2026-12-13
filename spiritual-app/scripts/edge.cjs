// Private key is protected by Windows DPAPI on the release machine.
const {generateKeyPairSync,createPublicKey,sign}=require('node:crypto');
const {join}=require('node:path');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const file=join(process.env.LOCALAPPDATA,'SoulStride','edge.dpapi');
function dpapi(input,op){
  const cmd=`Add-Type -AssemblyName System.Security
  $stream=New-Object IO.MemoryStream
  [Console]::OpenStandardInput().CopyTo($stream)
  $out=[Security.Cryptography.ProtectedData]::${op}($stream.ToArray(),$null,'CurrentUser')
  [Console]::OpenStandardOutput().Write($out,0,$out.Length)`;
  return execFileSync('powershell.exe',['-NoProfile','-Command',cmd],{windowsHide:true,input});
}
function key(){return dpapi(fs.readFileSync(file),'Unprotect')}
if(require.main===module){
  if(!fs.existsSync(file)){
    const pair=generateKeyPairSync('rsa',{modulusLength:2048});
    fs.writeFileSync(file,dpapi(pair.privateKey.export({format:'pem',type:'pkcs8'}),'Protect'),{flag:'wx'});
  }
  const publicKey=createPublicKey(key()).export({type:'spki',format:'pem'});
  fs.mkdirSync('dist',{recursive:true});
  fs.writeFileSync('dist/public-parameters.json',JSON.stringify([{ParameterKey:'SigningPublicKey',ParameterValue:publicKey}]));
}
exports.signed=(domain,id,path,expires)=>{
  if(!/^[a-z0-9]+\.cloudfront\.net$/.test(domain)||!/^previews\/[a-f0-9]{40}\/SoulStride-\d+\.apk$|^preview\/v1\/[a-f0-9]{64}\.json$/.test(path))throw Error('Invalid preview location');
  const url='https://'+domain+'/'+path;
  const policy=JSON.stringify({Statement:[{Resource:url,Condition:{DateLessThan:{'AWS:EpochTime':expires}}}]});
  const signature=sign('RSA-SHA1',Buffer.from(policy),key()).toString('base64').replace(/\+/g,'-').replace(/\//g,'~').replace(/=/g,'_');
  return url+'?Expires='+expires+'&Signature='+signature+'&Key-Pair-Id='+id;
};
