import {useCallback,useEffect,useRef,useState} from 'react';
import {AppState} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {randomUUID} from 'expo-crypto';
import {apiBase,client,expired,syncProgress,type Session} from './guide/client';
import {loadSession,storeSession,writeDraft} from './guide/session';
import {prefix,readLocal,profile,type State} from './model';
import {mergeProgress} from './merge';
import {prefs} from './layers';
import {cachedCourse,refreshCourse,seed} from './segments';

const claimKey=prefix+'guest-claim';
const claimed=prefix+'claimed';
type Sync='idle'|'waiting'|'saved'|'blocked'|'offline';
type Channel='idle'|'loading'|'up-to-date'|'later'|'offline';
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
  const owner=useRef('guest'),latest=useRef<State|undefined>(undefined),switching=useRef(false),inflight=useRef(false);
  const queue=useRef<Promise<unknown>>(Promise.resolve());
  const restore=useCallback(()=>{
    fail(false);
    (async()=>{
      const [auth,catalog]=await Promise.all([loadSession(),cachedCourse().catch(()=>seed.manifest)]);
      const key=auth?.subject??'guest';
      const state=await readState(key);
      owner.current=key;sessionChanged(auth);setCourse(catalog);latest.current=state;set(state);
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
        if(auth.managed)state={...state,stage:'child',managed:true,privateAudio:false,consent:0};
        if(state.consent===2&&(!auth.cloud||state.revocationPending||!await client.consent(auth).catch(()=>false))){
          state={...state,consent:0};
        }
        await AsyncStorage.setItem(prefix+key,JSON.stringify(state));
      }
      await storeSession(auth);
      owner.current=key;sessionChanged(auth);latest.current=state;set(state);
      fail(false);status('idle');
    }finally{switching.current=false}
  };
  const withdrawing=useRef<{subject:string;result:Promise<boolean>}|null>(null);
  const finishRevoke=useCallback(()=>{
    if(!session||owner.current!==scope||expired(session))return Promise.resolve(false);
    if(withdrawing.current?.subject===scope)return withdrawing.current.result;
    const result=(async()=>{
      try{
        // If offline the durable pending flag blocks all new turns. The
        // request will be retried on foreground and on the next sign-in.
        await writeDraft(session,'').catch(()=>{});
        const granted=await client.consent(session,false,session.managed);
        if(granted||owner.current!==scope)return false;
        return await commit(v=>({...v,consent:0,revocationPending:false}));
      }catch{return false}
      finally{if(withdrawing.current?.subject===scope)withdrawing.current=null}
    })();
    withdrawing.current={subject:scope,result};
    return result;
  },[commit,scope,session]);
  const revoking=s?.revocationPending;
  const granted=s?.consent===2;
  useEffect(()=>{
    if(!session||expired(session)||!session.cloud||!granted&&!revoking)return;
    let active=true;
    const verify=async()=>{
      if(!active||owner.current!==scope||AppState.currentState!=='active')return;
      if(revoking){await finishRevoke();return}
      try{
        if(!await client.consent(session)&&active&&owner.current===scope){
          await commit(v=>({...v,consent:0}));
          await writeDraft(session,'');
        }
      }catch{/* A disconnected session cannot send a question. The server also checks every turn. */}
    };
    void verify();
    const listener=AppState.addEventListener('change',x=>{if(x==='active')void verify()});
    const retry=revoking?setInterval(()=>void verify(),60000):undefined;
    return ()=>{active=false;listener.remove();clearInterval(retry)};
  },[commit,finishRevoke,scope,session,revoking,granted]);
  const synchronize=useCallback(async(transfer=false)=>{
    if(!session?.cloud||!apiBase||inflight.current||owner.current!==scope||!latest.current)return;
    if(expired(session)||latest.current.stage==='child'&&!session.managed){status('blocked');return}
    inflight.current=true;
    status('waiting');
    try{
      const guest=transfer&&canClaim?await readLocal(AsyncStorage,'guest'):undefined;
      let claim:string|undefined;
      if(guest){
        claim=await AsyncStorage.getItem(claimKey)??randomUUID();
        await AsyncStorage.setItem(claimKey,claim);
      }
      const local=guest??latest.current;
      const events=await syncProgress(session,local.pending,claim);
      if(owner.current!==scope)return;
      const repeats=await client.repeats(session,local.pendingReviews??[],claim);
      if(owner.current!==scope)return;
      if(claim){await AsyncStorage.setItem(claimed,'yes');offer(false)}
      if(await commit(current=>mergeProgress(current,events,repeats)))status('saved');
    }catch{if(owner.current===scope)status('offline')}
    finally{inflight.current=false}
  },[session,scope,commit,canClaim]);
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
  return {s,save,scope,session,setSession,finishRevoke,course,refresh,channelState,restore,failure,synchronize,syncStatus,canClaim};
}
export type Device=ReturnType<typeof useDevice>&{s:State};
