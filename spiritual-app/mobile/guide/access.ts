import type {Stage} from '../../shared/v1';
import {GuideError,parseSession,type Session,makeClient} from './client';

// Guide access without an invitation. Pure logic: storage, randomness and the
// network are injected so the lifecycle can be tested without a phone.
type Client=ReturnType<typeof makeClient>;
export type Vault={read:()=>Promise<string|null>;write:(value:string)=>Promise<void>;erase:()=>Promise<void>};
// The device record. `secret` is written before the first network request so
// a lost response is retried with the same secret (one identity, not two).
type Stored={base:string;secret:string;subject?:string;token?:string;expiresAt?:string;
  consent?:boolean;pending?:boolean;blocked?:boolean};
export type GuestState={subject?:string;session?:Session;consent:boolean;pending:boolean;blocked:boolean};
// Renew a bearer this long before it ends, so a 27-second Guide request
// never starts on a token that expires mid-flight.
export const renewBefore=5*60*1000;
export const needsRenewal=(s:Session|undefined,now:number)=>!s||Date.parse(s.expiresAt)-now<renewBefore;
// Free-typed Guide questions without a parent-managed invitation are for adults.
export const adultStage=(stage:Stage|undefined)=>stage==='young'||stage==='adult';

const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
// Unpadded base64url. 32 random bytes give the 43-character device secret.
export function base64url(bytes:Uint8Array){
  let out='';
  for(let i=0;i<bytes.length;i+=3){
    const n=bytes[i]<<16|(bytes[i+1]??0)<<8|(bytes[i+2]??0);
    out+=alphabet[n>>18&63]+alphabet[n>>12&63]+(i+1<bytes.length?alphabet[n>>6&63]:'')+(i+2<bytes.length?alphabet[n&63]:'');
  }
  return out;
}

export type Choice='member'|'anonymous'|'restricted';
// A usable invited session (or one this phone can renew) keeps its account.
// Otherwise an adult profile uses the phone's anonymous identity. A managed
// session is never replaced by an anonymous one.
export function chooseGuide({member,renewable,stage,now}:{member?:Session;renewable:boolean;stage?:Stage;now:number}):Choice{
  // The service answers a child setting only through a parent-managed profile.
  if(member?.cloud&&!member.managed&&stage==='child')return 'restricted';
  if(member?.cloud&&(Date.parse(member.expiresAt)>now||renewable&&!member.managed))return 'member';
  // A parent reconnects a managed profile. A teen or child has no free-typed Guide.
  if(member?.managed||!adultStage(stage))return 'restricted';
  return 'anonymous';
}

function parseStored(raw:string|null,base:string):Stored|undefined{
  if(!raw)return;
  try{
    const v=JSON.parse(raw);
    if(v?.base!==base||typeof v.secret!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(v.secret))return;
    return {base,secret:v.secret,
      ...(typeof v.subject==='string'?{subject:v.subject}:{}),
      ...(typeof v.token==='string'&&typeof v.expiresAt==='string'?{token:v.token,expiresAt:v.expiresAt}:{}),
      consent:v.consent===true,pending:v.pending===true,blocked:v.blocked===true};
  }catch{return}
}

export class GuestIdentity{
  private record?:Stored;
  private live?:Session;
  private queue:Promise<unknown>=Promise.resolve();
  constructor(private deps:{vault:Vault;client:Client;random:()=>Promise<string>;base:string;now?:()=>number;
    integrity?:(secret:string)=>Promise<string|undefined>}){}
  private get now(){return (this.deps.now??Date.now)()}
  // One operation at a time: two screens can never renew or register twice.
  private serial<T>(fn:()=>Promise<T>):Promise<T>{
    const run=this.queue.then(fn,fn);
    this.queue=run.catch(()=>undefined);
    return run;
  }
  private async save(){if(this.record)await this.deps.vault.write(JSON.stringify(this.record))}
  state():GuestState{
    const r=this.record;
    return {subject:r?.subject,session:r?.subject?this.live:undefined,consent:!!r?.consent&&!r.pending,pending:!!r?.pending,blocked:!!r?.blocked};
  }
  load(){
    return this.serial(async()=>{
      this.record=parseStored(await this.deps.vault.read(),this.deps.base);
      const r=this.record;
      if(r?.subject&&r.token&&r.expiresAt){
        try{this.live=parseSession({subject:r.subject,token:r.token,expiresAt:r.expiresAt,managed:false,cloud:true,anonymous:true})}
        catch{this.live=undefined}
      }
      return this.state();
    });
  }
  // A current bearer for this phone's identity, registering it the first time.
  // The returned object is the same one across renewals.
  fresh(force=false){return this.serial(()=>this.renew(force))}
  private async renew(force:boolean):Promise<Session>{
    if(this.record?.blocked)throw new GuideError('blocked');
    if(!force&&this.live&&this.record?.subject&&!needsRenewal(this.live,this.now))return this.live;
    if(!this.record){
      this.record={base:this.deps.base,secret:await this.deps.random()};
      await this.save();
    }
    const r=this.record;
    let grant:Session;
    try{
      // A known identity only ever renews. The first registration may create.
      grant=r.subject?await this.deps.client.identity(r.secret,{renew:true}):
        await this.deps.client.identity(r.secret,{integrity:await this.deps.integrity?.(r.secret).catch(()=>undefined)});
    }catch(error){
      if(error instanceof GuideError&&error.code==='blocked'){r.blocked=true;this.live=undefined;await this.save()}
      if(error instanceof GuideError&&error.code==='invalid'&&r.subject){
        // Erased or pruned on the server. Start over only with fresh consent.
        this.record=undefined;this.live=undefined;await this.deps.vault.erase();
        throw new GuideError('expired');
      }
      throw error;
    }
    if(!grant.anonymous||r.subject&&grant.subject!==r.subject)throw new GuideError('mismatch');
    Object.assign(r,{subject:grant.subject,token:grant.token,expiresAt:grant.expiresAt});
    await this.save();
    if(this.live?.subject===grant.subject){this.live.token=grant.token;this.live.expiresAt=grant.expiresAt}
    else this.live={...grant};
    return this.live;
  }
  // Turning questions on needs the reader's own adult statement.
  allow(adult:boolean){
    return this.serial(async()=>{
      if(!adult)throw new GuideError('blocked');
      const s=await this.renew(false);
      if(!await this.deps.client.consent(s,true,false,undefined,true))throw new GuideError('blocked');
      Object.assign(this.record!,{consent:true,pending:false});
      try{await this.save()}
      catch{
        await this.deps.client.consent(s,false).catch(()=>undefined);
        throw new GuideError('storage');
      }
      return this.state();
    });
  }
  // Withdrawal is recorded on the phone first. If offline, it stays pending,
  // blocks new questions and is retried until the server confirms.
  withdraw(){
    return this.serial(async()=>{
      const r=this.record;
      if(!r?.subject)return true;
      if(!r.pending){r.pending=true;r.consent=false;await this.save()}
      try{
        const s=await this.renew(false);
        if(await this.deps.client.consent(s,false))return false;
      }catch(error){
        // An identity that no longer exists has nothing left to withdraw.
        if(!(error instanceof GuideError&&error.code==='expired'))return false;
        return true;
      }
      r.pending=false;await this.save();
      return true;
    });
  }
  // Server consent is the source of truth. A local grant is dropped if the
  // service no longer holds it.
  verify(){
    return this.serial(async()=>{
      const r=this.record;
      if(!r?.subject||!r.consent||r.pending)return this.state();
      try{
        const s=await this.renew(false);
        if(!await this.deps.client.consent(s)){r.consent=false;await this.save()}
      }catch(error){if(error instanceof GuideError&&error.code==='blocked'){r.consent=false;await this.save()}}
      return this.state();
    });
  }
  // Deletes the identity and its server data, then the phone's record. A
  // revoked identity cannot obtain a bearer: only the phone's copy is removed.
  erase(){
    return this.serial(async()=>{
      const r=this.record;
      if(r?.subject&&!r.blocked){
        try{await this.deps.client.deleteAccount(await this.renew(false))}
        catch(error){if(!(error instanceof GuideError&&error.code==='expired'))throw error}
      }
      this.record=undefined;this.live=undefined;
      await this.deps.vault.erase();
      return this.state();
    });
  }
}

// An invited adult's phone renews its member session with its own secret.
// Returns undefined when the credential is gone; the caller then forgets it.
export async function renewMember(client:Client,session:Session,secret:string){
  let grant:Session;
  try{grant=await client.identity(secret,{renew:true})}
  catch(error){
    if(error instanceof GuideError&&(error.code==='invalid'||error.code==='blocked'))return;
    throw error;
  }
  if(grant.anonymous||grant.subject!==session.subject)return;
  session.token=grant.token;session.expiresAt=grant.expiresAt;
  return session;
}
