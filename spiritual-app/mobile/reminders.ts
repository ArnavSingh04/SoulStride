import * as N from 'expo-notifications';
import {Platform} from 'react-native';
import type {State} from './model';
import {corpus} from '../sources';
import {diffReminders} from './routine';
import {prayerTitle} from './reading';
const channelId='paath-quiet-v1';
N.setNotificationHandler({handleNotification:async()=>({shouldShowBanner:true,shouldShowList:true,shouldPlaySound:false,shouldSetBadge:false})});
async function channelEnabled(){
  if(Number(Platform.Version)<26)return true;
  const channel=await N.getNotificationChannelAsync(channelId);
  return !channel||channel.importance!==N.AndroidImportance.NONE;
}
export async function allowReminders(){
  if(Platform.OS!=='android')return false;
  try{
    await N.setNotificationChannelAsync(channelId,{name:'SoulStride · Paath',importance:N.AndroidImportance.LOW,sound:null,enableVibrate:false,showBadge:false});
    const p=await N.getPermissionsAsync();
    const granted=p.granted||(p.canAskAgain&&(await N.requestPermissionsAsync()).granted);
    return granted&&await channelEnabled();
  }catch{return false}
}
let chain:Promise<unknown>=Promise.resolve();
let launched=false;
export function reconcile(s:Pick<State,'routine'|'locale'>,scope:string){
  const run=async()=>{
    if(Platform.OS!=='android')return;
    const locale=s.locale??'en';
    const existing=await N.getAllScheduledNotificationsAsync();
    // Android can clear alarms on force-stop while Expo keeps its own records.
    const old=existing.map(n=>({identifier:n.identifier,stamp:launched?n.content.data?.stamp:undefined}));
    const permission=await N.getPermissionsAsync();
    const enabled=permission.granted&&await channelEnabled();
    const wanted=enabled?s.routine.filter(x=>corpus.prayers.some(p=>p.id===x.prayer)):[];
    const zone=[Intl.DateTimeFormat().resolvedOptions().timeZone,new Date().getTimezoneOffset(),locale].join('/');
    const {cancel,schedule}=diffReminders(wanted,scope,old,zone);
    for(const id of cancel)await N.cancelScheduledNotificationAsync(id);
    if(!enabled&&s.routine.some(x=>x.remind))throw Error('Reminders disabled');
    for(const r of schedule){
      const title=prayerTitle(corpus.prayers.find(p=>p.id===r.prayer)!,locale);
      await N.scheduleNotificationAsync({identifier:r.identifier,content:{title:'SoulStride',body:title+' · '+r.time,sound:false,
        data:{occurrence:r.occurrence,scope,stamp:r.stamp}},
        trigger:{type:N.SchedulableTriggerInputTypes.WEEKLY,channelId,weekday:r.weekday,hour:r.hour,minute:r.minute}});
    }
    launched=true;
  };
  const call=chain.then(run,run);chain=call;return call;
}
export function listenReminders(onOpen:(scope:string,id:string)=>void){
  let latest='',active=true;
  const handle=(r:N.NotificationResponse|null)=>{
    const data=r?.notification.request.content.data;
    if(active&&r&&typeof data?.occurrence==='string'&&typeof data?.scope==='string'){
      const tag=r.notification.request.identifier+'-'+r.notification.date;
      if(latest===tag)return;
      latest=tag;
      onOpen(data.scope,data.occurrence);
      N.clearLastNotificationResponseAsync().catch(()=>{});
    }
  };
  const sub=N.addNotificationResponseReceivedListener(handle);
  N.getLastNotificationResponseAsync().then(handle).catch(()=>{});
  return ()=>{active=false;sub.remove()};
}
