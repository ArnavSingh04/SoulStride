import React,{createContext,useCallback,useContext,useEffect,useLayoutEffect,useMemo,useRef,useState,type ComponentProps} from 'react';
import {AccessibilityInfo,ActivityIndicator,FlatList,View,type FlatListProps,type NativeScrollEvent,type NativeSyntheticEvent} from 'react-native';
import {ensureAng} from '../../sources/pages';
import type {State} from '../model';
import {pageOf,type Target} from '../reading';
import {Button,Chip,T,useUI} from '../ui';
import {Verse} from './Verse';
import {atScroll,boundary,eagerRows,extend,growTowards,initialRows,measuredY,rowKey,type ItemBounds,type ReadRow} from './window';

type Move=NativeSyntheticEvent<NativeScrollEvent>;
type Dir=-1|1;
type CellProps=ComponentProps<NonNullable<FlatListProps<ReadRow>['CellRendererComponent']>>;
type Measure=(key:string,frame?:ItemBounds)=>void;
const Frames=createContext<Measure>(()=>{});

// FlatList's cell, rather than its content, has the true y in scroll space.
// Forward the list's layout/focus events and retain only mounted bounds.
function Cell({item,children,onLayout,onFocusCapture,style}:CellProps){
  const measure=useContext(Frames);
  const key=item.key;
  const latest=useRef(measure);
  latest.current=measure;
  useLayoutEffect(()=>()=>latest.current(key),[key]);
  // View's public types omit RN's bubbling focus capture prop.
  const focusEvents={onFocusCapture};
  return <View collapsable={false} style={style} {...focusEvents} onLayout={event=>{
    onLayout?.(event);
    const {y,height}=event.nativeEvent.layout;
    measure(key,{y,height});
  }}>{children}</View>;
}
type CanvasProps={
  s:State;at:Target;highlight?:string;
  details:(r:ReadRow)=>void;move:(at:Target)=>void;settled:()=>void;
  done:boolean;complete?:()=>void;
};
function Edge({busy,failed,retry}:{busy:boolean;failed:boolean;retry:()=>void}){
  const {t,p}=useUI();
  if(busy)return <View style={{padding:16}}><ActivityIndicator color={p.action}/></View>;
  if(failed)return <View style={{padding:16,gap:8,alignItems:'flex-start'}}>
    <T live color={p.soft}>{t('Couldn’t load the adjoining Ang. Your place is saved.',
      'पास वाला अंग नहीं खुला। आपकी जगह सहेजी गई है।','ਨਾਲ ਦਾ ਅੰਗ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ। ਤੁਹਾਡੀ ਥਾਂ ਸੰਭਾਲੀ ਗਈ ਹੈ।')}</T>
    <Chip label={t('Try again','फिर कोशिश करें','ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ')} action={retry}/>
  </View>;
  return null;
}
const maintain={minIndexForVisible:0};
const keyExtractor=(r:ReadRow)=>r.key;

export function Canvas({s,at,highlight,details,move,settled,done,complete}:CanvasProps){
  const {t,p}=useUI();
  const start=useRef(at).current;
  const [rows,setRows]=useState(()=>initialRows(start));
  const [ready,show]=useState(false);
  const [busy,setBusy]=useState<Dir>();
  const [failure,fail]=useState<Dir>();
  const [viewport,size]=useState(0);
  const [endingHeight,ending]=useState(0);
  const list=useRef<FlatList<ReadRow>>(null);
  const frames=useRef(new Map<string,ItemBounds>());
  const aligned=useRef(false),active=useRef(true),moving=useRef(false);
  const loading=useRef(false);
  const gesture=useRef(false),assistive=useRef(false),lastOffset=useRef(0);
  const resident=useRef(rows);
  resident.current=rows;
  const pendingFrame=useRef<number|undefined>(undefined);
  const last=rows[rows.length-1];
  const final=last&&boundary(last,1);
  const endingKey=final?last.key:undefined;
  const measured=useCallback<Measure>((key,frame)=>{
    const bounds=frames.current;
    if(!frame){bounds.delete(key);return}
    bounds.set(key,frame);
    if(key===endingKey)ending(frame.height);
  },[endingKey]);

  useEffect(()=>{
    active.current=true;
    void AccessibilityInfo.isScreenReaderEnabled().then(enabled=>{assistive.current=enabled});
    const mode=AccessibilityInfo.addEventListener('screenReaderChanged',enabled=>{assistive.current=enabled});
    return ()=>{
      mode.remove();
      active.current=false;
      if(pendingFrame.current!==undefined)cancelAnimationFrame(pendingFrame.current);
    };
  },[]);

  const align=useCallback(()=>{
    if(aligned.current||pendingFrame.current!==undefined||!viewport)return;
    // Wait until both the native viewport and target have measured. The last
    // line can be placed at the top even at large font sizes.
    pendingFrame.current=requestAnimationFrame(()=>{
      pendingFrame.current=undefined;
      if(!active.current||aligned.current)return;
      const bounds=frames.current.get(rowKey(start));
      if(!bounds)return;
      const offset=measuredY(bounds,start.offset);
      lastOffset.current=offset;
      list.current?.scrollToOffset({offset,animated:false});
      aligned.current=true;
      show(true);
      requestAnimationFrame(()=>{if(active.current)moving.current=true});
    });
  },[start,viewport]);
  const measure=useCallback<Measure>((key,frame)=>{
    measured(key,frame);
    if(frame&&key===rowKey(start))align();
  },[align,measured,start]);
  useLayoutEffect(align,[align]);

  const grow=useCallback(async(dir:Dir,force=false)=>{
    if(resident.current!==rows||loading.current||!aligned.current||!rows.length||(!force&&failure===dir))return;
    const edge=dir===1?rows[rows.length-1]:rows[0];
    if(boundary(edge,dir))return;
    const added=extend(rows,dir);
    if(added!==rows){resident.current=added;setRows(added);return}
    const a=pageOf(edge.at.seq);
    if(!a)return;
    const next=Math.min(1430,Math.max(1,a+dir));
    loading.current=true;
    setBusy(dir);
    if(failure===dir)fail(undefined);
    try{
      await ensureAng(next);
      if(!active.current||resident.current!==rows)return;
      const expanded=extend(rows,dir);
      if(expanded===rows)throw Error('Missing adjoining content');
      resident.current=expanded;
      setRows(expanded);
    }catch{if(active.current)fail(dir)}
    finally{
      loading.current=false;
      if(active.current)setBusy(undefined);
    }
  },[rows,failure]);

  const onScroll=(event:Move,finish=false)=>{
    if(!active.current||!aligned.current||resident.current!==rows)return;
    const {contentOffset,contentSize,layoutMeasurement}=event.nativeEvent;
    const y=Math.max(0,contentOffset.y);
    const previous=lastOffset.current;
    lastOffset.current=y;
    const userScrolled=moving.current&&(gesture.current||assistive.current);
    // A seek is already persisted by the caller. Never overwrite its bookmark
    // or request earlier pages because of layout/scrollToOffset callbacks.
    if(!userScrolled)return;
    const target=atScroll(rows,frames.current,y);
    if(target)move(target);
    if(finish)settled();
    const dir=growTowards(previous,y,layoutMeasurement.height,contentSize.height,userScrolled);
    if(dir)void grow(dir);
  };
  const header=useMemo(()=><Edge busy={busy===-1} failed={failure===-1} retry={()=>void grow(-1,true)}/>,[busy,failure,grow]);
  const footer=final?<View style={{paddingHorizontal:16,paddingTop:14,gap:12,paddingBottom:28,minHeight:Math.max(100,viewport-endingHeight)}}>
    <View style={{height:1,backgroundColor:p.edge}}/>
    <T size={15} color={p.soft} center>{t('End of this reading','पाठ समाप्त','ਪਾਠ ਸਮਾਪਤ')}</T>
    {complete&&<Button id="complete-paath" icon={done?'arrow-undo':'checkmark'} secondary={done} action={complete}
      label={done?t('Done today · Undo','आज पूरा हुआ · वापस लें','ਅੱਜ ਪੂਰਾ ਹੋਇਆ · ਵਾਪਸ ਲਓ'):
        t('Mark paath complete','पाठ पूरा दर्ज करें','ਪਾਠ ਪੂਰਾ ਦਰਜ ਕਰੋ')}/>}
  </View>:<Edge busy={busy===1} failed={failure===1} retry={()=>void grow(1,true)}/>;
  return <View style={{flex:1}} onLayout={event=>size(event.nativeEvent.layout.height)}>
    <Frames.Provider value={measure}>
      <FlatList ref={list} testID="continuous-text" data={rows} style={{opacity:ready?1:0}}
        keyExtractor={keyExtractor} CellRendererComponent={Cell} removeClippedSubviews={false}
        maintainVisibleContentPosition={maintain} ListHeaderComponent={header} ListFooterComponent={footer}
        initialNumToRender={eagerRows} maxToRenderPerBatch={10} windowSize={9} updateCellsBatchingPeriod={24}
        scrollEventThrottle={16} onContentSizeChange={align}
        onScrollBeginDrag={()=>{gesture.current=true;moving.current=true}}
        onScroll={event=>onScroll(event)} onScrollEndDrag={event=>onScroll(event,true)}
        onMomentumScrollEnd={event=>onScroll(event,true)}
        renderItem={({item})=><Verse row={item} s={s} show={details} highlight={highlight===item.key}/>}/>
    </Frames.Provider>
    {!ready&&<View style={{position:'absolute',left:0,right:0,top:32}}><ActivityIndicator color={p.action}/></View>}
  </View>;
}
