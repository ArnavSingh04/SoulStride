import React,{useCallback,useEffect,useReducer,useRef,useState} from 'react';
import {AccessibilityInfo,ActivityIndicator,AppState,View,useWindowDimensions} from 'react-native';
import {activateKeepAwakeAsync,deactivateKeepAwake} from 'expo-keep-awake';
import {corpus,sourceSections} from '../../sources';
import {getAng,lineById} from '../../sources/reader';
import {ensureAng} from '../../sources/pages';
import {sectionTitle} from '../../sources/titles';
import type {Open} from '../Library';
import type {State} from '../model';
import {wallClock} from '../calendar';
import {availability,resolveLayers} from '../layers';
import {active,key,record,undo} from '../routine';
import {angOf,bookmark,fullTarget,pageOf,positionLabel,remember,titleFor,type Target} from '../reading';
import {Button,T,useUI} from '../ui';
import {Divider,Tool} from './controls';
import {Canvas} from './Canvas';
import {LineDetails} from './Verse';
import {SearchSheet} from './SearchSheet';
import {rowKey,type ReadRow} from './window';

type Props={temporary?:boolean;s:State;save:(s:State)=>Promise<boolean>;open:Open;at:Target;correct:()=>void;openAa:()=>void};
function targetAng(at:Target){
  if(corpus.prayers.some(p=>p.id===at.seq))return;
  return pageOf(at.seq)??angOf(at.id);
}

// Capture the current measured row independently of React's screen state.
// Persist progress at rest or on background. Never replace a newer preference,
// navigation or bookmark write with a stale timer's snapshot.
function useAnchor(s:State,save:Props['save'],start:Target,temporary=false){
  const current=useRef(start);
  const latest=useRef({s,save});
  latest.current={s,save};
  const [,refreshHeader]=useReducer((v:number)=>v+1,0);
  const pending=useRef<Target|undefined>(undefined);
  const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const mounted=useRef(true);
  const completed=useRef(false);
  const revision=useRef(0);
  const cancel=useCallback(()=>{
    if(timer.current!==undefined)clearTimeout(timer.current);
    timer.current=undefined;
    pending.current=undefined;
    revision.current++;
  },[]);
  const flush=useCallback(()=>{
    const anchor=pending.current;
    cancel();
    if(!anchor||completed.current)return;
    const request=revision.current;
    const state=latest.current;
    void state.save(remember(state.s,anchor)).then(saved=>{
      if(!saved&&mounted.current&&request===revision.current&&!pending.current){
        pending.current=anchor;
      }
    });
  },[cancel]);
  const move=useCallback((next:Target)=>{
    const old=current.current;
    if(rowKey(old)!==rowKey(next)){
      // Each row has a measured anchor. The header changes less often.
      const {bookmarks,locale='en'}=latest.current.s;
      if(old.seq!==next.seq||positionLabel(old,locale)!==positionLabel(next,locale)||
        bookmarks.includes(old.id)!==bookmarks.includes(next.id)||
        (pageOf(old.seq)&&lineById(old.id)?.sectionId!==lineById(next.id)?.sectionId))refreshHeader();
    }else if(Math.abs((old.offset??0)-(next.offset??0))<0.001)return;
    current.current=next;
    if(completed.current||temporary)return;
    pending.current=next;
    if(timer.current===undefined)timer.current=setTimeout(flush,300);
  },[flush,temporary]);
  useEffect(()=>{
    mounted.current=true;
    const sub=AppState.addEventListener('change',state=>{if(state!=='active')flush()});
    return ()=>{mounted.current=false;sub.remove();flush()};
  },[flush]);
  return {current,visible:current.current,move,flush,cancel,completed};
}
// Someone following a paath at the Gurdwara may not touch the phone for a
// while. Keep the screen on for ten minutes after the last scroll, then let
// Android's own timeout apply again.
const awake=10*60000;
function useWake(){
  const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const on=useRef(false);
  const release=useCallback(()=>{
    if(timer.current)clearTimeout(timer.current);
    timer.current=undefined;
    if(on.current){on.current=false;deactivateKeepAwake('reader').catch(()=>{})}
  },[]);
  const wake=useCallback(()=>{
    if(!on.current){on.current=true;activateKeepAwakeAsync('reader').catch(()=>{on.current=false})}
    if(timer.current)clearTimeout(timer.current);
    timer.current=setTimeout(release,awake);
  },[release]);
  useEffect(()=>{wake();return release},[wake,release]);
  return wake;
}
function Loaded({s,save,at,correct,openAa,select,highlight,temporary}:Props&{select:(target:Target)=>void;highlight:boolean}){
  const {t,p,lang,back}=useUI();
  const {width,fontScale}=useWindowDimensions();
  const {current,visible,move:anchor,flush,cancel,completed}=useAnchor(s,save,at,temporary);
  const wake=useWake();
  const move=useCallback((next:Target)=>{wake();anchor(next)},[wake,anchor]);
  const [search,find]=useState(false);
  const [detail,show]=useState<ReadRow>();
  const [feedback,warn]=useState(false);
  const page=pageOf(visible.seq);
  const saved=s.bookmarks.includes(visible.id);
  const prayer=corpus.prayers.find(r=>r.id===visible.seq);
  const here=positionLabel(visible,lang);
  const line=lineById(visible.id);
  const section=line&&page&&line.sectionId!=='1DSA'?line.sectionId:undefined;
  const title=prayer?titleFor(visible,lang):here;
  const info=line&&availability(line,s);
  const location=info?.fallback?t('Pronunciation only','केवल उच्चारण','ਸਿਰਫ਼ ਉਚਾਰਨ'):
    info?.noNote?t('No note here','यहाँ भाव नहीं है','ਇੱਥੇ ਭਾਵ ਨਹੀਂ'):
    prayer?here:section&&sourceSections[section]?sectionTitle(section,String(sourceSections[section][0]))[lang]:'';
  const tight=width/fontScale<278;
  const options=t('Reading options','पढ़ने के विकल्प','ਪਾਠ ਦੀਆਂ ਸੈਟਿੰਗਾਂ');
  const book=saved?t('Remove bookmark','बुकमार्क हटाएँ','ਨਿਸ਼ਾਨ ਹਟਾਓ'):t('Bookmark this line','पंक्ति सहेजें','ਪੰਕਤੀ ਸੰਭਾਲੋ');
  const searchLabel=t('Search or jump','खोजें या जाएँ','ਖੋਜੋ ਜਾਂ ਅੱਗੇ ਜਾਓ');
  const slot=temporary?undefined:s.routine.find(x=>x.id===at.occurrence&&x.prayer===at.seq);
  const now=wallClock();
  const done=!!slot&&!!s.log[key(slot.id,now)];
  const mark=async(target:Target)=>{
    const removing=s.bookmarks.includes(target.id);
    cancel();
    const state=completed.current||temporary?s:remember(s,current.current);
    const ok=await save(bookmark(state,target));
    warn(!ok);
    if(ok){
      show(undefined);
      AccessibilityInfo.announceForAccessibility(removing?t('Bookmark removed','बुकमार्क हट गया','ਨਿਸ਼ਾਨ ਹਟ ਗਿਆ'):
        t('Bookmarked','सहेजा गया','ਸੰਭਾਲਿਆ ਗਿਆ'));
    }
  };
  const toggleDone=async()=>{
    if(!slot)return;
    const date=wallClock();
    if(!active(slot,date))return;
    cancel();
    const checked=!!s.log[key(slot.id,date)];
    const ok=await save(checked?undo(s,slot.id,date):record(remember(s,current.current),slot.id,date));
    if(ok)completed.current=!checked;
    warn(!ok);
  };
  const leave=()=>{flush();correct()};
  const jump=(target:Target)=>{
    cancel();
    find(false);
    select(target);
  };
  // Resolve the known mixed-layer sample to detect preference changes without
  // coupling this screen to the settings storage format. Re-measure a small
  // neighbourhood around the captured point when fonts, scripts or width change.
  const sample=lineById('jp.292')!;
  const layout=JSON.stringify([width,fontScale,lang,s.gap,s.size,s.language,resolveLayers(sample,s)]);
  return <View style={{flex:1}}>
    <View style={{paddingHorizontal:3,paddingVertical:3,flexDirection:'row',alignItems:'center'}}>
      <Tool id="reader-back" icon="arrow-back" label={back} onPress={leave}/>
      <View style={{flex:1,paddingLeft:1}} accessible accessibilityRole="header"
        accessibilityLabel={[title,location].filter(Boolean).join('. ')}>
        <T heavy size={tight?14:16}>{tight&&prayer?here:title}</T>
        {(!tight||info?.fallback)&&!!location&&<T size={14} color={p.soft}>{location}</T>}
      </View>
      <Tool id="layers" label={options} onPress={()=>{flush();openAa()}}/>
      <Tool id="bookmark-current" icon={saved?'bookmark':'bookmark-outline'} chosen={saved} label={book} onPress={()=>void mark(current.current)}/>
      <Tool id="open-search" icon="search-outline" label={searchLabel} onPress={()=>{flush();find(true)}}/>
    </View>
    <Divider inset={0}/>
    {feedback&&<View style={{paddingHorizontal:16}}><T size={14} live color={p.error}>{t('Couldn’t save. Try again.',
      'बदलाव नहीं सहेजा गया। फिर कोशिश करें।','ਬਦਲਾਅ ਨਹੀਂ ਸੰਭਾਲਿਆ ਗਿਆ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।')}</T></View>}
    <Canvas key={layout} at={current.current} s={s} highlight={highlight?rowKey(at):undefined} details={show}
      move={move} settled={flush} done={done} complete={slot&&active(slot,now)?toggleDone:undefined}/>
    {search&&<SearchSheet s={s} at={visible} select={jump} close={()=>find(false)}/>}
    {detail&&<LineDetails row={detail} s={s} toggle={()=>void mark(detail.at)} close={()=>show(undefined)}/>}
  </View>;
}

export function Reading(props:Props){
  const {at}=props;
  return <Session key={rowKey(at)+'/'+at.occurrence} {...props}/>;
}
function loaded(target:Target){
  const a=targetAng(target);
  if(!a||getAng(a).length)return fullTarget(target);
}
function Session(props:Props){
  const {p,t,back}=useUI();
  const {at,correct,save,s}=props;
  // Keep the resolved starting occurrence even if the original Ang later
  // leaves the page cache during a long scroll.
  const [route,setRoute]=useState(()=>({target:at,serial:0,destination:loaded(at)}));
  const {target,serial,destination}=route;
  const a=targetAng(target);
  const [missing,fail]=useState(false);
  const [revision,retry]=useState(0);
  const [search,find]=useState(false);
  useEffect(()=>{
    if(destination)return;
    if(!a){fail(true);return}
    let stale=false;
    ensureAng(a).then(()=>{
      if(stale)return;
      const resolved=loaded(target);
      if(!resolved)fail(true);
      else setRoute(old=>({...old,destination:resolved}));
    }).catch(()=>{if(!stale)fail(true)});
    return ()=>{stale=true};
  },[a,destination,revision,target]);
  const select=async(next:Target)=>{
    if(props.temporary||await save(remember(s,next))){
      fail(false);
      find(false);
      setRoute({target:next,serial:serial+1,destination:loaded(next)});
    }
  };
  if(destination)return <Loaded {...props} key={serial} at={destination} select={select}
    highlight={!!props.temporary||!!target.live||target.seq.startsWith('source:')||!!serial}/>;
  return <View style={{flex:1}}>
    <View style={{alignItems:'flex-start',paddingHorizontal:6}}><Tool icon="arrow-back" label={back} onPress={correct}/></View>
    <View style={{padding:20,gap:12,flex:1,justifyContent:'center'}}>
      {missing?<>
        <T live size={18} heavy>{t('Couldn’t open this passage','यह अंश नहीं खुला','ਇਹ ਅੰਸ਼ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ')}</T>
        <T color={p.soft}>{t('Your place is saved. Check your connection.',
          'आपकी जगह सहेजी गई है। इंटरनेट कनेक्शन जाँचें।','ਤੁਹਾਡੀ ਥਾਂ ਸੰਭਾਲੀ ਗਈ ਹੈ। ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਵੇਖੋ।')}</T>
        {!!a&&<Button icon="refresh" label={t('Try again','फिर कोशिश करें','ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ')} action={()=>{fail(false);retry(revision+1)}}/>}
        <Button secondary icon="search" label={t('Find a passage','अंश खोजें','ਅੰਸ਼ ਲੱਭੋ')} action={()=>find(true)}/>
        {search&&<SearchSheet s={s} select={select} close={()=>find(false)}/>}
      </>:<>
        <ActivityIndicator color={p.action}/><T live center>{t('Opening passage…','अंश खुल रहा है…','ਅੰਸ਼ ਖੁੱਲ੍ਹ ਰਿਹਾ ਹੈ…')}</T>
      </>}
    </View>
  </View>;
}
