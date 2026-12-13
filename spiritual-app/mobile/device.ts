import {useCallback,useEffect,useRef,useState} from 'react';
import {AppState} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as fs from 'expo-file-system/legacy';
import {digestStringAsync,CryptoDigestAlgorithm,randomUUID} from 'expo-crypto';
import {apiBase,loadSession,storeSession,syncProgress,type Session} from './guide';
import {readPack,installPack,packLimit} from './packs';
import {editionStorage} from './packStorage';
import {pack as bundled} from './content';
import {prefix,readLocal,profile,type State} from './model';
import {mergeProgress} from './merge';
import {corpus} from '../sources';
import type {Manifest} from '../shared/v1';
import {downloadEdition} from './updates';

const hash=(s:string)=>digestStringAsync(CryptoDigestAlgorithm.SHA256,s);
const file=(id:string)=>fs.documentDirectory+'lessons-'+id+'.json';
const editions=fs.documentDirectory?editionStorage(AsyncStorage,{
  async read(id){
    const info=await fs.getInfoAsync(file(id));
    return info.exists&&info.size<=packLimit?fs.readAsStringAsync(file(id)):null;
  },
  async write(id,raw){
    // Install verifies the entire file before committing the pointer.
    await fs.writeAsStringAsync(file(id),raw);
  },
  remove:id=>fs.deleteAsync(file(id),{idempotent:true})
}):AsyncStorage;
const claimKey=prefix+'guest-claim';
const claimed=prefix+'claimed';
async function refreshPack(session:Session){
  if(!apiBase||!session.cloud)return;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),18000);
  const request=async(url:string)=>{
    const res=await fetch(url,{headers:{Authorization:'Bearer '+session.token},signal:controller.signal,redirect:'error'});
    if(!res.ok||res.url&&res.url!==url)throw Error('No pack');
    return res;
  };
  try{
    const manifest:Manifest=await (await request(apiBase+'/v1/manifest')).json();
    if(!/^[a-zA-Z0-9._-]{1,80}$/.test(manifest.version)||manifest.url!==apiBase+'/v1/packs/'+manifest.version)return;
    const old=await readPack(editions,hash,bundled,corpus);
    if(manifest.version===old.version)return;
    const response=await request(manifest.url);
    if(Number(response.headers.get('content-length'))>packLimit)throw Error('Oversize');
    const body=await response.text();
    await installPack(editions,hash,bundled,corpus,manifest,body);
    // Activate on next launch. A retry or a download never replaces a lesson in flight.
  }finally{clearTimeout(timer)}
}
export function useDevice(){
  const [s,set]=useState<State>();
  const [pack,setPack]=useState(bundled);
  const [session,sessionChanged]=useState<Session>();
  const [failure,fail]=useState(false);
  const [syncStatus,status]=useState<'idle'|'waiting'|'saved'|'blocked'>('idle');
  const [canClaim,offer]=useState(false);
  const owner=useRef('guest'),latest=useRef<State|undefined>(undefined),lock=useRef(false),inflight=useRef(false);
  const restore=useCallback(()=>{
    fail(false);
    (async()=>{
      const auth=await loadSession();
      const key=auth?.subject??'guest';
      const state=await readLocal(AsyncStorage,key);
      const saved=await readPack(editions,hash,bundled,corpus).catch(()=>bundled);
      const loaded=state.step&&!saved.objectives.some(o=>o.id===state.step!.id)?{...state,step:undefined}:state;
      owner.current=key;sessionChanged(auth);setPack(saved);latest.current=loaded;set(loaded);
    })().catch(()=>fail(true));
  },[]);
  useEffect(restore,[restore]);
  const scope=session?.subject??'guest';
  const save=useCallback(async(next:State)=>{
    if(lock.current||owner.current!==scope)return false;
    lock.current=true;
    try{
      await AsyncStorage.setItem(prefix+scope,JSON.stringify(next));
      latest.current=next;set(next);fail(false);return true;
    }catch{fail(true);return false}finally{lock.current=false}
  },[scope]);
  const setSession=async(auth?:Session)=>{
    if(lock.current||!s)throw Error('Device busy');
    lock.current=true;
    try{
      const key=auth?.subject??'guest';
      let state=await readLocal(AsyncStorage,key);
      if(auth&&!state.ready){
        state={...state,...profile(s),stage:auth.managed?'child':profile(s).stage,ready:true};
        await AsyncStorage.setItem(prefix+key,JSON.stringify(state));
      }
      await storeSession(auth);
      owner.current=key;sessionChanged(auth);latest.current=state;set(state);
      fail(false);status('idle');
    }finally{lock.current=false}
  };
  const synchronize=useCallback(async(transfer=false)=>{
    if(!session||!session.cloud||!apiBase||inflight.current||owner.current!==scope||!latest.current)return;
    if(Date.parse(session.expiresAt)<=Date.now()){status('blocked');return}
    if(latest.current.stage==='child'&&!session.managed){status('blocked');return}
    inflight.current=true;
    status('waiting');
    try{
      const guest=transfer&&canClaim?await readLocal(AsyncStorage,'guest'):undefined;
      let claim:string|undefined;
      if(guest){
        claim=await AsyncStorage.getItem(claimKey)??randomUUID();
        await AsyncStorage.setItem(claimKey,claim);
      }
      const events=await syncProgress(session,guest?.pending??latest.current.pending,claim);
      if(owner.current!==scope)return;
      if(claim){await AsyncStorage.setItem(claimed,'yes');offer(false)}
      if(await save(mergeProgress(latest.current,events)))status('saved');
    }catch{if(owner.current===scope)status('waiting')}
    finally{inflight.current=false}
  },[session,scope,save,canClaim]);
  useEffect(()=>{
    offer(false);
    if(!session?.cloud)return;
    let active=true;
    if(!session.managed)Promise.all([AsyncStorage.getItem(claimed),readLocal(AsyncStorage,'guest')])
      .then(([done,guest])=>{if(active&&!done&&guest.pending.length&&guest.stage!=='child')offer(true)}).catch(()=>{});
    if(Date.parse(session.expiresAt)>Date.now())refreshPack(session).catch(()=>{});
    return ()=>{active=false};
  },[session]);
  const pending=!!s?.pending.length;
  useEffect(()=>{
    if(!session?.cloud)return;
    const trySync=()=>{if(AppState.currentState==='active')void synchronize()};
    const delayed=setTimeout(trySync,1800);
    const interval=setInterval(()=>{if(latest.current?.pending.length)trySync()},60000);
    const sub=AppState.addEventListener('change',x=>{if(x==='active')trySync()});
    return ()=>{sub.remove();clearInterval(interval);clearTimeout(delayed)};
  },[session,synchronize,pending]);
  const apply=async(link:string)=>{
    if(!s||lock.current)throw Error('Device busy');
    const next=await downloadEdition(link,editions,hash,bundled,corpus);
    // Never interrupt an active exercise. Defer activation until the next app start
    // if navigation or the signed-in profile changed during this download.
    if(owner.current!==scope||latest.current!==s)return next.version;
    if(s.step&&!next.objectives.some(o=>o.id===s.step!.id)){
      latest.current={...s,step:undefined};set(latest.current);
    }
    setPack(next);
    return next.version;
  };
  return {s,save,scope,session,setSession,pack,apply,restore,failure,synchronize,syncStatus,canClaim};
}
