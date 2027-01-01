import {journeys,resumeUnit} from './journeys';
import type {ReadingUnit} from './passages';
import React from 'react';
import {Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {corpus} from '../sources';
import type {Entry} from '../shared/v2';
import {starter} from '../shared/v2';
import {localDay,type State} from './model';
import {clock,nextSlot} from './routine';
import {angLabel,lastTarget,resume,occurrence,prayerTitle,titleFor,positionLabel} from './reading';
import {dayCaption,fullDays} from './calendar';
import {recommend,resumeNumber,titleForLesson,type Plan} from './learning';
import type {Open} from './Library';
import {Valley} from './Art';
import {DailyLine} from './DailyLine';
import {Divider,Tool} from './reader/controls';
import {T,useUI,type Icon} from './ui';

export type Tab='home'|'learn'|'reader'|'routine'|'guide';
export type HomeProps={passage:(unit:ReadingUnit)=>void;revision?:string;s:State;entries:Entry[];now:Date;settings:()=>void;open:Open;readToday:(lineId:string)=>void;
  jump:(tab:Tab)=>void;study:(plan:Plan)=>void;live:()=>void};
function Shortcut({icon,label,detail,id,action,hint}:{icon:Icon;label:string;detail:string;id:string;action:()=>void;hint?:string}){
  const {p}=useUI();
  return <Pressable testID={id} accessibilityRole="button" accessibilityLabel={[label,detail,hint].filter(Boolean).join('. ')} onPress={action}
    style={({pressed})=>({flexDirection:'row',alignItems:'center',minHeight:64,paddingHorizontal:4,paddingVertical:8,
      borderRadius:14,backgroundColor:pressed?p.mint:'transparent',gap:12})}>
    <View style={{width:40,height:40,alignItems:'center',justifyContent:'center',borderRadius:14,backgroundColor:p.mint}}>
      <Ionicons name={icon} size={21} color={p.action}/>
    </View>
    <View style={{flex:1,gap:1}}>
      <T size={14} color={p.soft}>{label}</T><T size={16} heavy>{detail}</T>
    </View>
    {hint&&<T color={p.action} size={15} heavy>{hint}</T>}
    <Ionicons name="chevron-forward" size={17} color={p.soft}/>
  </Pressable>;
}
export function Home({passage,s,entries,now,settings,open,readToday,jump,study,live,revision}:HomeProps){
  const {p,t,lang,next,settings:config}=useUI();
  const {width,height,fontScale}=useWindowDimensions();
  const short=height/fontScale<528;
  const compact=width/fontScale<320;
  const large=width/fontScale<250;
  const hour=now.getHours();
  const greeting=hour<5?t('Welcome','नमस्ते','ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ'):hour<12?t('Good morning','शुभ प्रभात','ਸ਼ੁਭ ਸਵੇਰ'):hour<17?t('Good afternoon','नमस्ते','ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ'):
    t('Good evening','शुभ संध्या','ਸ਼ੁਭ ਸ਼ਾਮ');
  const day=dayCaption(now,lang);
  const item=nextSlot(s,now);
  const due=item&&item.day===0&&item.slot.hour*60+item.slot.minute<=hour*60+now.getMinutes();
  const slot=item?.slot;
  const prayer=corpus.prayers.find(p=>p.id===slot?.prayer);
  const name=prayer&&prayerTitle(prayer,lang);
  const dayName=item&&fullDays[lang][item.date.getDay()];
  const when=item?.day===0?t('Today','आज','ਅੱਜ'):item?.day===1?t('Tomorrow','कल','ਕੱਲ੍ਹ'):dayName??'';
  const routine=<Shortcut id="today" icon="time-outline" label={slot?when+(due?t(' · Due now',' · अभी',' · ਹੁਣ'):''):t('Today','आज','ਅੱਜ')}
    detail={name??t('Add a paath','एक पाठ जोड़ें','ਪਾਠ ਜੋੜੋ')} hint={slot?clock(slot):undefined}
    action={()=>slot?open(resume(s,slot.prayer,false,slot.id)):jump('routine')}/>;
  const saved=lastTarget(s);
  const reading=saved??occurrence('japji-sahib',0)!;
  const plan=recommend(s,entries,s.strand,localDay(now));
  const e=plan.entry;
  const first=e.id===starter&&!s.done[starter]&&!plan.resume;
  const j=journeys(s);
  const unit=j.active==='passages'?resumeUnit(j):undefined;
  const review=unit&&j.show==='both'?recommend({...s,step:undefined,strand:undefined},entries,undefined,localDay(now)):undefined;
  const title=unit?unit.title[lang]:titleForLesson(e,s);
  const section=unit?t('Passages','अंश','ਅੰਸ਼'):plan.review?t('Time to revisit','दोहराएँ','ਦੁਹਰਾਓ'):first?t('Your first story','आपकी पहली कहानी','ਤੁਹਾਡੀ ਪਹਿਲੀ ਕਹਾਣੀ'):
    plan.again?t('Read again','फिर पढ़ें','ਫੇਰ ਪੜ੍ਹੋ'):t('Continue learning','सीखना जारी रखें','ਅੱਗੇ ਸਿੱਖੋ');
  const action=unit?t('Continue','आगे पढ़ें','ਅੱਗੇ ਪੜ੍ਹੋ'):plan.review?t('Review','दोहराएँ','ਦੁਹਰਾਓ'):plan.resume?t('Resume','जारी रखें','ਅੱਗੇ ਚੱਲੋ'):first?t('Start lesson','शुरू करें','ਸ਼ੁਰੂ ਕਰੋ'):next;
  const number=!unit&&resumeNumber(s,plan,revision);
  const detail=unit?[unit.chapter[lang],angLabel(unit.ang,lang)+(unit.ang===unit.endAng?'':'–'+unit.endAng)].join(' · '):number?t('Step ','चरण ','ਕਦਮ ')+number:e.chapter[lang];
  const lesson=<Pressable accessibilityRole="button" testID="continue" accessibilityLabel={[section,title,detail,action].join('. ')}
    onPress={()=>unit?passage(unit):study(plan)} style={({pressed})=>({padding:short?12:15,borderRadius:22,backgroundColor:p.mint,opacity:pressed?0.82:1,overflow:'hidden'})}>
    {!compact&&<View style={{position:'absolute',right:8,top:0,bottom:0,justifyContent:'center'}}><Valley width={Math.min(152,width*.319)}/></View>}
    <View style={{gap:short?2:4,paddingRight:compact?0:Math.min(142,width*.317)}}>
      <T color={p.action} size={14} heavy>{section}</T>
      <T size={compact?19:21} heading>{title}</T>
      {(!large||!number)&&<T size={14} color={p.soft}>{detail}</T>}
    </View>
    <View style={{alignSelf:'flex-start',marginTop:short?6:10,borderRadius:26,flexDirection:'row',alignItems:'center',gap:8,
      paddingHorizontal:18,minHeight:48,paddingVertical:6,backgroundColor:p.action}}>
      <T size={15} heavy color={p.on} style={{flexShrink:1}}>{large&&number?action+' · '+detail:action}</T>
      <Ionicons name="arrow-forward" color={p.on} size={18}/>
    </View>
  </Pressable>;
  const fast=(id:string,icon:Icon,label:string,go:()=>void)=><Pressable testID={id} accessibilityRole="button"
    accessibilityLabel={label} onPress={go} style={({pressed})=>({flex:large?undefined:1,flexDirection:'row',gap:8,padding:9,
      borderRadius:16,minHeight:52,alignItems:'center',justifyContent:'center',backgroundColor:pressed?p.mint:p.card,
      borderWidth:1,borderColor:p.edge})}>
    <Ionicons name={icon} size={21} color={p.action}/><T size={15} heavy style={{flexShrink:1}}>{label}</T>
  </Pressable>;
  return <ScrollView testID="home-screen" contentContainerStyle={{paddingHorizontal:16,paddingVertical:short?6:10,gap:short?4:7}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:6,marginBottom:short?1:5}}>
      <View style={{flex:1,gap:2}} accessible accessibilityRole="header" accessibilityLabel={greeting+'. '+day}>
        <T heading size={short?20:23}>{greeting}</T>
        {!short&&<T size={14} color={p.soft}>{day}</T>}
      </View>
      <View style={{backgroundColor:p.mint,borderRadius:24}}>
        <Tool id="settings" label={config} icon="person-outline" onPress={settings}/>
      </View>
    </View>
    {due&&routine}
    {lesson}
    {review?.review&&<Shortcut id="due-story" icon="refresh-outline" label={t('Story review','कहानी दोहराएँ','ਕਹਾਣੀ ਦੁਹਰਾਓ')}
      detail={titleForLesson(review.entry,s)} action={()=>study(review)}/>} 
    {!due&&routine}
    {!due&&<Divider inset={4}/>}
    <Shortcut id="keep-reading" label={saved?t('Keep reading','आगे पढ़ें','ਅੱਗੇ ਪੜ੍ਹੋ'):t('Read from the beginning','शुरू से पढ़ें','ਸ਼ੁਰੂ ਤੋਂ ਪੜ੍ਹੋ')}
      icon="book-outline" detail={[titleFor(reading,lang),saved&&positionLabel(reading,lang)].filter(Boolean).join(' · ')} action={()=>open(reading)}/>
    <View style={{flexDirection:large?'column':'row',gap:10}}>
      {fast('home-live','radio-outline',t('Follow Live','साथ पढ़ें','ਨਾਲ ਪੜ੍ਹੋ'),live)}
      {fast('ask','chatbubble-ellipses-outline',t('Ask Guide','सवाल पूछें','ਸਵਾਲ ਪੁੱਛੋ'),()=>jump('guide'))}
    </View>
    <DailyLine s={s} now={now} readToday={readToday}/>
  </ScrollView>;
}
