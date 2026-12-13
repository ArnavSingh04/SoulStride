import * as SecureStore from 'expo-secure-store';
import type { Locale } from '../../shared/v1';
import { apiBase, parseSession, type Scope, type Session } from './client';

// Bind the token to the build's endpoint, including any API stage.
const key='soulstride.guide.v1';
const options={keychainAccessible:SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY};
export async function storeSession(session:Session|undefined):Promise<void>{
  if(!session)return SecureStore.deleteItemAsync(key,options);
  await SecureStore.setItemAsync(key,JSON.stringify({base:apiBase,session:parseSession(session)}),options);
}
export async function loadSession():Promise<Session|undefined>{
  if(!apiBase)return;
  const raw=await SecureStore.getItemAsync(key,options);
  if(!raw)return;
  try{
    const value=JSON.parse(raw);
    // Keep the account's local progress accessible offline. Expired tokens cannot make requests.
    if(value.base===apiBase)return parseSession(value.session);
  }catch{return}
}
export type Saved={threadId:string; scope:Scope};
const pointer=(s:Session,locale:Locale)=>key+'.'+s.subject+'.'+locale;
export async function readPointer(s:Session,locale:Locale):Promise<Saved|undefined>{
  if(s.managed)return;
  const raw=await SecureStore.getItemAsync(pointer(s,locale),options);
  if(!raw)return;
  const value=JSON.parse(raw);
  if(value.base===apiBase&&typeof value.threadId==='string'&&/^[0-9a-f-]{36}$/i.test(value.threadId)
      &&(value.scope==='sggs'||value.scope==='japji'))return value;
}
export async function setPointer(s:Session,locale:Locale,saved?:Saved){
  if(s.managed)return;
  if(saved)return SecureStore.setItemAsync(pointer(s,locale),JSON.stringify({...saved,base:apiBase}),options);
  await SecureStore.deleteItemAsync(pointer(s,locale),options);
}

const draftKey=(s:Session)=>key+'.draft.'+s.subject;
let writing=Promise.resolve();
export async function readDraft(s:Session){
  if(s.managed)return '';
  await writing;
  return (await SecureStore.getItemAsync(draftKey(s),options)??'').slice(0,750);
}
export function writeDraft(s:Session,text:string){
  if(s.managed)return Promise.resolve();
  writing=writing.catch(()=>{}).then(()=>text?
    SecureStore.setItemAsync(draftKey(s),text.slice(0,750),options):SecureStore.deleteItemAsync(draftKey(s),options));
  return writing;
}
