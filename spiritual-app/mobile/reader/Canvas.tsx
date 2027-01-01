import React,{createContext,useCallback,useContext,useEffect,useLayoutEffect,useMemo,useRef,useState,type ComponentProps} from 'react';
import {AccessibilityInfo,ActivityIndicator,Dimensions,FlatList,View,type FlatListProps,type NativeScrollEvent,type NativeSyntheticEvent} from 'react-native';
import {ensureAng} from '../../sources/pages';
import type {State} from '../model';
import {pageOf,type Target} from '../reading';
import {Button,Chip,T,useUI} from '../ui';
import {Verse} from './Verse';
import {atScroll,boundary,extend,footerSpace,growTowards,initialBatch,initialRows,openingEdges,placement,rowKey,type ItemBounds,type ReadRow} from './window';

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
  passage?:{rows:ReadRow[];labels:Map<string,string>;footer:React.ReactNode};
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

export function Canvas({s,at,highlight,details,move,settled,done,complete,passage}:CanvasProps){
  const {t,p}=useUI();
  // The keyboard can temporarily shrink the app window during a jump.
  const height=Dimensions.get('screen').height;
  const start=useRef(at).current;
  const startKey=rowKey(start);
  const [rows,setRows]=useState(()=>passage?.rows??initialRows(start));
  const [batch]=useState(()=>initialBatch(rows.findIndex(r=>r.key===startKey),height));
  const [edges]=useState(()=>passage?{before:undefined,after:undefined}:openingEdges(rows,start,height));
  const warming=useRef(new Set<Dir>());
  // Reading gives Canvas a fresh key for each layer, size and language
  // change. Scrolling and saves leave the content of existing rows intact.
  const rendering=useRef(s).current;
  const bookmarks=s.bookmarks;
  const labels=passage?.labels;
  const verse=useCallback(({item}:{item:ReadRow})=><Verse row={item} label={labels?.get(item.at.id)} s={rendering} show={details}
    saved={bookmarks.includes(item.at.id)} highlight={highlight===item.key}/>,[rendering,bookmarks,details,highlight,labels]);
  const [ready,show]=useState(false);
  const [busy,setBusy]=useState<Dir>();
  const [failure,fail]=useState<Dir>();
  const [viewport,size]=useState(0);
  const visibleHeight=useRef(0),contentHeight=useRef(0),placedAtHeight=useRef(0);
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
  const final=!!passage||last&&boundary(last,1);
  const endsAtCache=!!last&&last.key===edges.after;
  const endingKey=final||endsAtCache?last.key:undefined;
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
    if(gesture.current||pendingFrame.current!==undefined)return;
    // The first native content size can exclude rows or the end spacer.
    // Wait until it can actually fit the requested position. A numeric
    // jump can also close the keyboard and enlarge the viewport mid-seek.
    pendingFrame.current=requestAnimationFrame(()=>{
      pendingFrame.current=undefined;
      if(!active.current||gesture.current||!list.current)return;
      const visible=visibleHeight.current;
      const offset=placement(frames.current.get(startKey),start.offset,visible,contentHeight.current);
      if(offset===undefined)return;
      if(aligned.current&&placedAtHeight.current===visible&&Math.abs(lastOffset.current-offset)<=1)return;
      lastOffset.current=offset;
      placedAtHeight.current=visible;
      list.current.scrollToOffset({offset,animated:false});
      aligned.current=true;
      show(true);
      requestAnimationFrame(()=>{if(active.current)moving.current=true});
    });
  },[start,startKey]);
  const measure=useCallback<Measure>((key,frame)=>{
    measured(key,frame);
    if(frame&&key===startKey)align();
  },[align,measured,startKey]);
  const measureContent=useCallback((_width:number,next:number)=>{
    contentHeight.current=next;
    align();
  },[align]);

  const grow=useCallback(async(dir:Dir,force=false)=>{
    if(passage||resident.current!==rows||loading.current||!aligned.current||!rows.length||(!force&&failure===dir))return;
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
  },[rows,failure,passage]);

  useEffect(()=>{
    if(!ready||busy||loading.current)return;
    // At most one warm-up per side of the initial SGGS cache boundary.
    // No automatic prepend on a paath, or on later viewport changes.
    for(const dir of [1,-1] as const){
      if((dir>0?edges.after:edges.before)&&!warming.current.has(dir)){
        warming.current.add(dir);
        void grow(dir);
        break;
      }
    }
  },[ready,busy,grow,edges]);

  const onScroll=(event:Move,finish=false)=>{
    if(!active.current||!aligned.current||resident.current!==rows)return;
    const {contentOffset,contentSize,layoutMeasurement}=event.nativeEvent;
    const y=Math.max(0,contentOffset.y);
    const previous=lastOffset.current;
    lastOffset.current=y;
    const userScrolled=moving.current&&(gesture.current||assistive.current&&Math.abs(y-previous)>1);
    // A seek is already persisted by the caller. Never overwrite its bookmark
    // or request earlier pages because of layout/scrollToOffset callbacks.
    if(!userScrolled){
      if(Math.abs(y-previous)>1)align();
      return;
    }
    gesture.current=true;
    const target=atScroll(rows,frames.current,y);
    if(target)move(target);
    if(finish)settled();
    const dir=growTowards(previous,y,layoutMeasurement.height,contentSize.height,userScrolled);
    if(dir)void grow(dir);
  };
  const header=useMemo(()=><Edge busy={busy===-1} failed={failure===-1} retry={()=>void grow(-1,true)}/>,[busy,failure,grow]);
  const tail=footerSpace(viewport,endingHeight,endingKey===startKey?start.offset:0);
  const footer=passage?<View style={{minHeight:tail,paddingBottom:28}}>{passage.footer}</View>:final?<View style={{paddingHorizontal:16,paddingTop:14,gap:12,paddingBottom:28,minHeight:tail}}>
    <View style={{height:1,backgroundColor:p.edge}}/>
    <T size={15} color={p.soft} center>{t('End of this reading','पाठ समाप्त','ਪਾਠ ਸਮਾਪਤ')}</T>
    {complete&&<Button id="complete-paath" icon={done?'arrow-undo':'checkmark'} secondary={done} action={complete}
      label={done?t('Done today · Undo','आज पूरा हुआ · वापस लें','ਅੱਜ ਪੂਰਾ ਹੋਇਆ · ਵਾਪਸ ਲਓ'):
        t('Mark paath complete','पाठ पूरा दर्ज करें','ਪਾਠ ਪੂਰਾ ਦਰਜ ਕਰੋ')}/>}
  </View>:<View style={endsAtCache?{minHeight:tail}:undefined}>
    <Edge busy={busy===1} failed={failure===1} retry={()=>void grow(1,true)}/>
  </View>;
  return <View style={{flex:1}} pointerEvents={ready?'auto':'none'} onLayout={event=>{
    visibleHeight.current=event.nativeEvent.layout.height;
    size(visibleHeight.current);
    align();
  }}>
    <Frames.Provider value={measure}>
      <FlatList ref={list} testID="continuous-text" data={rows} style={{opacity:ready?1:0}}
        keyExtractor={keyExtractor} CellRendererComponent={Cell} removeClippedSubviews={false}
        maintainVisibleContentPosition={maintain} ListHeaderComponent={header} ListFooterComponent={footer}
        initialNumToRender={batch} maxToRenderPerBatch={10} windowSize={7} updateCellsBatchingPeriod={24}
        scrollEventThrottle={16} onContentSizeChange={measureContent}
        onScrollBeginDrag={()=>{gesture.current=true;moving.current=true}}
        onScroll={event=>onScroll(event)} onScrollEndDrag={event=>onScroll(event,true)}
        onMomentumScrollEnd={event=>onScroll(event,true)}
        renderItem={verse}/>
    </Frames.Provider>
    {!ready&&<View style={{position:'absolute',left:0,right:0,top:32}}><ActivityIndicator color={p.action}/></View>}
  </View>;
}
