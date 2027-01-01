import {rebaseJourney} from './journeys';
import {useCallback,useEffect,useRef,useState} from 'react';
import {AppState} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {randomUUID} from 'expo-crypto';
import {apiBase,client,expired,GuideError,syncProgress,type Session} from './guide/client';
import {deviceSecret,identityVault,loadSession,readMemberDevice,storeSession,writeDraft,writeMemberDevice} from './guide/session';
import {GuestIdentity,adultStage,chooseGuide,needsRenewal,renewMember,type Choice,type GuestState} from './guide/access';
import {prefix,readLocal,profile,type State} from './model';
import {mergeProgress} from './merge';
import {prefs} from './layers';
import {cachedCourse,refreshCourse,seed} from './segments';

const claimKey=prefix+'guest-claim';
const claimed=prefix+'claimed';
type Sync='idle'|'waiting'|'saved'|'blocked'|'offline';
type Channel='idle'|'loading'|'up-to-date'|'later'|'offline';
type MemberDevice={secret:string;bound:boolean};
// What the Guide may use right now. `session` is stable for one owner: a
// renewal updates its token in place. An anonymous identity appears only after
// the reader turns questions on, so nothing is registered for people who never ask.
export type GuideAccess={
  kind:Choice; session?:Session; usable:boolean; consent:boolean; pending:boolean; blocked:boolean;
  fresh:(force?:boolean)=>Promise<Session>;
  allow:(choice:{adult:boolean;approval?:string})=>Promise<void>;
  withdraw:()=>Promise<boolean>;
  erase:()=>Promise<void>;
};
async function readState(key:string){
  const state=await readLocal(AsyncStorage,key);
  // Persist the migration once, separately per local identity. Never clear an
  // active step simply because a newly rolled back catalogue lacks its ID.
  if(state.ready||state.legacyXp!==undefined){
    const raw=await AsyncStorage.getItem(prefix+key);
    if(!raw||JSON.parse(raw).preferencesVersion!==2)await AsyncStorage.setItem(prefix+key,JSON.stringify(state));
  }
  return state;
}
export function useDevice(){
  const [s,set]=useState<State>();
  const [course,setCourse]=useState(seed.manifest);
  const [channelState,channel]=useState<Channel>('idle');
  const [session,sessionChanged]=useState<Session>();
  const [failure,fail]=useState(false);
  const [syncStatus,status]=useState<Sync>('idle');
  const [canClaim,offer]=useState(false);
  const [memberDevice,setMemberDevice]=useState<MemberDevice>();
  const guest=useRef<GuestIdentity|undefined>(undefined);
  guest.current??=new GuestIdentity({vault:identityVault,client,random:deviceSecret,base:apiBase});
  const [guestState,setGuest]=useState<GuestState>({consent:false,pending:false,blocked:false});
  const [,redraw]=useState(0);
  const owner=useRef('guest'),latest=useRef<State|undefined>(undefined),switching=useRef(false),inflight=useRef(false);
  const queue=useRef<Promise<unknown>>(Promise.resolve());
  const restore=useCallback(()=>{
    fail(false);
    (async()=>{
      const [auth,catalog]=await Promise.all([loadSession(),cachedCourse().catch(()=>seed.manifest)]);
      const key=auth?.subject??'guest';
      const state=await readState(key);
      const bound=auth?await readMemberDevice(auth.subject).catch(()=>undefined):undefined;
      const anonymous=apiBase?await guest.current!.load().catch(()=>undefined):undefined;
      owner.current=key;sessionChanged(auth);setMemberDevice(bound);setCourse(catalog);latest.current=state;set(state);
      if(anonymous)setGuest(anonymous);
    })().catch(()=>fail(true));
  },[]);
  useEffect(restore,[restore]);
  const scope=session?.subject??'guest';
  const commit=useCallback((transform:(state:State)=>State)=>{
    const run=async()=>{
      if(owner.current!==scope||!latest.current)return false;
      try{
        const next=transform(latest.current);
        await AsyncStorage.setItem(prefix+scope,JSON.stringify(next));
        if(owner.current!==scope)return false;
        latest.current=next;set(next);fail(false);return true;
      }catch{fail(true);return false}
    };
    if(switching.current||owner.current!==scope)return Promise.resolve(false);
    const task=queue.current.then(run,run);
    queue.current=task;
    return task;
  },[scope]);
  const save=useCallback((next:State)=>{
    const base=s;
    return commit(current=>{
      if(!base||base===current)return next;
      // Rebase only the caller's changed fields. A delayed read anchor cannot
      // replace a newer bookmark, consent setting or synchronisation result.
      const patch=Object.fromEntries(Object.keys({...next,...base}).filter(key=>{
        const k=key as keyof State;
        return next[k]!==base[k];
      }).map(k=>[k,next[k as keyof State]]));
      if(patch.journey&&base.journey&&current.journey&&next.journey)patch.journey=rebaseJourney(base.journey,current.journey,next.journey);
      if('pendingReviews' in patch)patch.pendingReviews=[...(current.pendingReviews??[]),...(next.pendingReviews??[]).filter(e=>!(base.pendingReviews??[]).includes(e)&&!current.pendingReviews?.some(x=>x.objectiveId===e.objectiveId&&x.round===e.round))];
      if('done' in patch)patch.done={...current.done,...Object.fromEntries(Object.entries(next.done).filter(([id,d])=>base.done[id]!==d))};
      if('pending' in patch)patch.pending=[...current.pending,...next.pending.filter(e=>!base.pending.includes(e)&&!current.pending.some(x=>x.eventId===e.eventId))];
      return {...current,...patch};
    });
  },[commit,s]);
  const setSession=async(auth?:Session)=>{
    if(switching.current||!s)throw Error('Device busy');
    switching.current=true;
    try{
      await queue.current;
      const key=auth?.subject??'guest';
      let state=await readState(key);
      if(auth&&!state.ready){
        state={...state,...profile(s),...prefs(s),theme:s.theme,palette:s.palette,contrast:s.contrast,reduceMotion:s.reduceMotion,
          stage:auth.managed?'child':profile(s).stage,managed:auth.managed,ready:true};
        await AsyncStorage.setItem(prefix+key,JSON.stringify(state));
      }
      if(auth){
        // A managed approval is bound to exactly one token. A fresh sign-in
        // never inherits that visit's approval or a grant from another device.
        if(auth.managed)state={...state,stage:'child',managed:true,privateAudio:false,cloudAudio:false,consent:0};
        if(state.consent===2&&(!auth.cloud||state.revocationPending||!await client.consent(auth).catch(()=>false))){
          state={...state,consent:0};
        }
        await AsyncStorage.setItem(prefix+key,JSON.stringify(state));
      }
      await storeSession(auth);
      const bound=auth?await readMemberDevice(auth.subject).catch(()=>undefined):undefined;
      owner.current=key;sessionChanged(auth);setMemberDevice(bound);latest.current=state;set(state);
      fail(false);status('idle');
    }finally{switching.current=false}
  };
  // An invited adult's phone binds its own credential once, while the
  // invitation session is still valid. Later sessions renew silently.
  const binding=useRef<string|undefined>(undefined);
  useEffect(()=>{
    if(!session||session.managed||!session.cloud||!apiBase||memberDevice?.bound||expired(session))return;
    if(binding.current===session.subject)return;
    binding.current=session.subject;
    const subject=session.subject;
    (async()=>{
      const value=memberDevice??{secret:await deviceSecret(),bound:false};
      if(!memberDevice)await writeMemberDevice(subject,value);
      await client.bind(session,value.secret);
      const bound={...value,bound:true};
      await writeMemberDevice(subject,bound);
      if(owner.current===subject)setMemberDevice(bound);
    })().catch(()=>{/* Retried at the next launch while the session is valid. */})
      .finally(()=>{if(binding.current===subject)binding.current=undefined});
  },[session,memberDevice]);
  const renewing=useRef<Promise<Session>|undefined>(undefined);
  const freshMember=useCallback((force=false):Promise<Session>=>{
    const current=session;
    if(!current)return Promise.reject(new GuideError('expired'));
    if(!force&&!needsRenewal(current,Date.now()))return Promise.resolve(current);
    if(!memberDevice?.bound)return expired(current)?Promise.reject(new GuideError('expired')):Promise.resolve(current);
    const secret=memberDevice.secret;
    renewing.current??=(async()=>{
      const renewed=await renewMember(client,current,secret);
      if(!renewed){
        // Revoked, deleted or signed out elsewhere. The Guide falls back to
        // this phone's anonymous identity; the profile and its lessons stay.
        await writeMemberDevice(current.subject).catch(()=>undefined);
        if(owner.current===current.subject)setMemberDevice(undefined);
        throw new GuideError('expired');
      }
      await storeSession(renewed).catch(()=>undefined);
      redraw(n=>n+1);
      return renewed;
    })().finally(()=>{renewing.current=undefined});
    return renewing.current;
  },[session,memberDevice]);
  const withdrawing=useRef<{subject:string;result:Promise<boolean>}|null>(null);
  const finishRevoke=useCallback(()=>{
    if(!session||owner.current!==scope||expired(session)&&!memberDevice?.bound)return Promise.resolve(false);
    if(withdrawing.current?.subject===scope)return withdrawing.current.result;
    const result=(async()=>{
      try{
        // If offline the durable pending flag blocks all new turns. The
        // request will be retried on foreground and on the next sign-in.
        await writeDraft(session,'').catch(()=>{});
        const live=await freshMember();
        const granted=await client.consent(live,false,live.managed);
        if(granted||owner.current!==scope)return false;
        return await commit(v=>({...v,consent:0,revocationPending:false}));
      }catch{return false}
      finally{if(withdrawing.current?.subject===scope)withdrawing.current=null}
    })();
    withdrawing.current={subject:scope,result};
    return result;
  },[commit,scope,session,memberDevice,freshMember]);
  const revoking=s?.revocationPending;
  const granted=s?.consent===2;
  useEffect(()=>{
    if(!session||expired(session)&&!memberDevice?.bound||!session.cloud||!granted&&!revoking)return;
    let active=true;
    const verify=async()=>{
      if(!active||owner.current!==scope||AppState.currentState!=='active')return;
      if(revoking){await finishRevoke();return}
      try{
        const live=await freshMember();
        if(!await client.consent(live)&&active&&owner.current===scope){
          await commit(v=>({...v,consent:0}));
          await writeDraft(session,'');
        }
      }catch{/* A disconnected session cannot send a question. The server also checks every turn. */}
    };
    void verify();
    const listener=AppState.addEventListener('change',x=>{if(x==='active')void verify()});
    const retry=revoking?setInterval(()=>void verify(),60000):undefined;
    return ()=>{active=false;listener.remove();clearInterval(retry)};
  },[commit,finishRevoke,freshMember,scope,session,memberDevice,revoking,granted]);
  // The anonymous identity: confirm consent on foreground, finish an offline
  // withdrawal, and withdraw if the profile becomes a teen or child setting.
  const guestConsent=guestState.consent,guestPending=guestState.pending,stage=s?.stage;
  useEffect(()=>{
    const identity=guest.current!;
    if(!apiBase||!guestConsent&&!guestPending)return;
    let active=true;
    const check=async()=>{
      if(!active||AppState.currentState!=='active')return;
      if(guestPending||!adultStage(stage))await identity.withdraw().catch(()=>false);
      else await identity.verify().catch(()=>undefined);
      if(active)setGuest(identity.state());
    };
    void check();
    const listener=AppState.addEventListener('change',x=>{if(x==='active')void check()});
    const retry=guestPending?setInterval(()=>void check(),60000):undefined;
    return ()=>{active=false;listener.remove();clearInterval(retry)};
  },[guestConsent,guestPending,stage]);
  const synchronize=useCallback(async(transfer=false)=>{
    if(!session?.cloud||!apiBase||inflight.current||owner.current!==scope||!latest.current)return;
    if(latest.current.stage==='child'&&!session.managed){status('blocked');return}
    inflight.current=true;
    status('waiting');
    try{
      let live:Session;
      try{live=await freshMember()}catch{if(owner.current===scope)status('blocked');return}
      const guest=transfer&&canClaim?await readLocal(AsyncStorage,'guest'):undefined;
      let claim:string|undefined;
      if(guest){
        claim=await AsyncStorage.getItem(claimKey)??randomUUID();
        await AsyncStorage.setItem(claimKey,claim);
      }
      const local=guest??latest.current;
      const events=await syncProgress(live,local.pending,claim);
      if(owner.current!==scope)return;
      const repeats=await client.repeats(live,local.pendingReviews??[],claim);
      if(owner.current!==scope)return;
      if(claim){await AsyncStorage.setItem(claimed,'yes');offer(false)}
      if(await commit(current=>mergeProgress(current,events,repeats)))status('saved');
    }catch{if(owner.current===scope)status('offline')}
    finally{inflight.current=false}
  },[session,scope,commit,canClaim,freshMember]);
  useEffect(()=>{
    offer(false);
    if(!session?.cloud)return;
    let active=true;
    if(!session.managed)Promise.all([AsyncStorage.getItem(claimed),readLocal(AsyncStorage,'guest')])
      .then(([done,guest])=>{if(active&&!done&&guest.pending.length&&guest.stage!=='child')offer(true)}).catch(()=>{});
    return ()=>{active=false};
  },[session]);
  const pending=!!s?.pending.length||!!s?.pendingReviews?.length;
  useEffect(()=>{
    if(!session?.cloud)return;
    const trySync=()=>{if(AppState.currentState==='active')void synchronize()};
    const delayed=setTimeout(trySync,1800);
    const interval=setInterval(()=>{if(latest.current?.pending.length||latest.current?.pendingReviews?.length)trySync()},60000);
    const sub=AppState.addEventListener('change',x=>{if(x==='active')trySync()});
    return ()=>{sub.remove();clearInterval(interval);clearTimeout(delayed)};
  },[session,synchronize,pending]);
  const updating=useRef(false);
  const refresh=useCallback(async()=>{
    if(!latest.current||updating.current||!apiBase)return;
    updating.current=true;
    channel('loading');
    try{
      const next=await refreshCourse(course,profile(latest.current));
      if(next.version===course.version)channel('up-to-date');
      else if(latest.current.step||owner.current!==scope)channel('later');
      else{setCourse(next);channel('up-to-date')}
    }catch{channel('offline')}
    finally{updating.current=false}
  },[course,scope]);
  const ready=s?.ready;
  useEffect(()=>{
    if(!ready)return;
    const task=setTimeout(()=>{void refresh()},750);
    return ()=>clearTimeout(task);
  },[ready,refresh]);
  // Signing out of an invited account also retires this phone's credential.
  const signOut=async()=>{
    const current=session;
    if(!current)return true;
    if(latest.current?.revocationPending)await finishRevoke();
    let ok=true;
    // An expired legacy session without a credential has nothing left to revoke.
    if(!expired(current)||memberDevice?.bound)try{await client.signOut(await freshMember())}catch{ok=false}
    await writeDraft(current,'').catch(()=>{});
    await writeMemberDevice(current.subject).catch(()=>{});
    await setSession();
    return ok;
  };
  const kind:Choice=s?chooseGuide({member:session,renewable:!!memberDevice?.bound,stage:s.stage,now:Date.now()}):'restricted';
  const identity=guest.current;
  const guide:GuideAccess=kind==='member'?{
    kind,session,usable:true,consent:s?.consent===2&&!s.revocationPending,pending:!!s?.revocationPending,blocked:false,
    fresh:freshMember,
    allow:async({approval})=>{
      const live=await freshMember();
      if(!await client.consent(live,true,live.managed,live.managed?approval:undefined))throw new GuideError('blocked');
      if(!await commit(v=>({...v,consent:2,revocationPending:false}))){
        await client.consent(live,false,live.managed).catch(()=>{});
        throw new GuideError('storage');
      }
    },
    withdraw:async()=>{
      if(!latest.current?.revocationPending&&!await commit(v=>({...v,consent:0,revocationPending:true})))throw new GuideError('storage');
      return finishRevoke();
    },
    erase:async()=>{
      // Deletes the invited account's server data, then this phone's copy of it.
      const live=await freshMember();
      await client.deleteAccount(live);
      await writeDraft(live,'').catch(()=>{});
      await writeMemberDevice(live.subject).catch(()=>{});
      await setSession();
      await AsyncStorage.removeItem(prefix+live.subject).catch(()=>{});
    }
  }:{
    kind,session:kind==='anonymous'?guestState.session:undefined,
    usable:kind==='anonymous'&&!!guestState.session&&!guestState.blocked,
    consent:kind==='anonymous'&&guestState.consent,pending:guestState.pending,blocked:guestState.blocked,
    fresh:async force=>{
      if(kind!=='anonymous')throw new GuideError('blocked');
      try{return await identity.fresh(force)}finally{setGuest(identity.state())}
    },
    allow:async({adult})=>{
      if(kind!=='anonymous')throw new GuideError('blocked');
      try{await identity.allow(adult)}finally{setGuest(identity.state())}
    },
    withdraw:async()=>{
      try{return await identity.withdraw()}finally{setGuest(identity.state())}
    },
    erase:async()=>{
      const before=identity.state().session;
      try{await identity.erase()}finally{setGuest(identity.state())}
      if(before)await writeDraft(before,'').catch(()=>{});
    }
  };
  return {s,save,scope,session,setSession,signOut,finishRevoke,course,refresh,channelState,restore,failure,synchronize,syncStatus,canClaim,guide};
}
export type Device=ReturnType<typeof useDevice>&{s:State};
