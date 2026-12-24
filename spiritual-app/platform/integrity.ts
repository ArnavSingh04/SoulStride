import {compactDecrypt,compactVerify,importSPKI} from 'jose';
import {Denied,digest} from './db';

// App integrity for new anonymous identities. A verified Play Integrity
// verdict places a new identity in the larger 'anonymous' pool. Without one,
// a sideloaded preview lands in the smaller 'preview' pool, or is refused
// when integrity is required (a Play listing). Verification is local: the
// token is decrypted and its signature checked with the response keys
// downloaded from Play Console, so no Google credential is held here.
export type IntegrityMode='off'|'optional'|'required';
export type IntegrityConfig={
  mode:IntegrityMode;
  packageName:string;
  // Web-safe base64 SHA-256 digests of signing certificates, as Play reports them.
  playCertificates:string[];
  // A signed sideload preview is UNRECOGNIZED_VERSION to Play. It is only
  // accepted with the preview signer's certificate on a genuine device.
  previewCertificates:string[];
  decryptionKey?:string; verificationKey?:string;
  maxAgeMs?:number;
};
export type Pool='anonymous'|'preview';
type Verdict={
  requestDetails?:{requestPackageName?:string;requestHash?:string;timestampMillis?:string|number};
  appIntegrity?:{appRecognitionVerdict?:string;packageName?:string;certificateSha256Digest?:string[]};
  deviceIntegrity?:{deviceRecognitionVerdict?:string[]};
};

// Binds a verdict to the device secret being registered without revealing it.
export const integrityHash=(secret:string)=>digest('soulstride-identity:'+secret);

export function integrityConfig(env:Record<string,string|undefined>=process.env,keys?:{decryptionKey?:string;verificationKey?:string}):IntegrityConfig{
  const mode=(env.SS_INTEGRITY??'optional') as IntegrityMode;
  const list=(v?:string)=>(v??'').split(',').map(s=>s.trim()).filter(Boolean);
  return {
    // An unknown mode fails closed.
    mode:['off','optional','required'].includes(mode)?mode:'required',
    packageName:env.SS_PLAY_PACKAGE??'com.soulstride.spiritualapp.preview',
    playCertificates:list(env.SS_PLAY_CERTIFICATES),
    previewCertificates:list(env.SS_PREVIEW_CERTIFICATES),
    ...keys
  };
}

async function decode(token:string,config:IntegrityConfig):Promise<Verdict>{
  if(!config.decryptionKey||!config.verificationKey)throw new Denied(403);
  const aes=Buffer.from(config.decryptionKey,'base64');
  if(aes.length!==32)throw new Denied(503);
  const {plaintext}=await compactDecrypt(token,new Uint8Array(aes),
    {keyManagementAlgorithms:['A256KW'],contentEncryptionAlgorithms:['A256GCM']});
  const body=Buffer.from(config.verificationKey,'base64').toString('base64').match(/.{1,64}/g)!.join('\n');
  const key=await importSPKI('-----BEGIN PUBLIC KEY-----\n'+body+'\n-----END PUBLIC KEY-----','ES256');
  const {payload}=await compactVerify(new TextDecoder().decode(plaintext),key,{algorithms:['ES256']});
  return JSON.parse(new TextDecoder().decode(payload)) as Verdict;
}

export async function checkIntegrity(config:IntegrityConfig,token:string|undefined,secret:string,now:Date):Promise<Pool>{
  if(config.mode==='off')return 'preview';
  if(token===undefined){
    if(config.mode==='required')throw new Denied(403);
    return 'preview';
  }
  // A token that is present but cannot be verified is refused, never downgraded.
  let verdict:Verdict;
  try{verdict=await decode(token,config)}
  catch(error){throw error instanceof Denied?error:new Denied(403)}
  const request=verdict.requestDetails, app=verdict.appIntegrity;
  const stamp=Number(request?.timestampMillis);
  const age=now.valueOf()-stamp, maxAge=config.maxAgeMs??300000;
  const certs=app?.certificateSha256Digest??[];
  const device=verdict.deviceIntegrity?.deviceRecognitionVerdict??[];
  const recognised=app?.appRecognitionVerdict==='PLAY_RECOGNIZED'&&certs.some(c=>config.playCertificates.includes(c));
  const preview=app?.appRecognitionVerdict==='UNRECOGNIZED_VERSION'&&certs.length>0&&
    certs.every(c=>config.previewCertificates.includes(c));
  if(request?.requestPackageName!==config.packageName||app?.packageName!==config.packageName||
     request?.requestHash!==integrityHash(secret)||!Number.isFinite(stamp)||age<-60000||age>maxAge||
     !device.includes('MEETS_DEVICE_INTEGRITY')||!(recognised||preview))throw new Denied(403);
  return 'anonymous';
}
