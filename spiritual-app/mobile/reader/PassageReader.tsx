import React,{useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {ActivityIndicator,AppState,View,useWindowDimensions} from 'react-native';
import {Aa,Link,type Save} from '../Controls';
import {changeJourney,completeUnit,isRead,journeys,openUnit,recordPick} from '../journeys';
import {prefs} from '../layers';
import type {State} from '../model';
import {readingAtOrder,type ReadingUnit} from '../passages';
import {angLabel,bookmark,type Target} from '../reading';
import {Button,T,useUI} from '../ui';
import {Canvas} from './Canvas';
import {Divider,Tool} from './controls';
import {passageAnchor,passageWindow} from './passageWindow';
import {useWake} from './Reading';
import {LineDetails} from './Verse';
import type {ReadRow} from './window';

type Props={
  unit:ReadingUnit;random:boolean;s:State;save:Save;close:()=>void;inspect:(t:Target)=>void;
  replace:(u:ReadingUnit)=>void;another:()=>void;openAa:()=>void;
};

export function PassageReader(props:Props){
  const {unit,close}=props;
  const {p,t,back}=useUI();
  const [rows,loaded]=useState<ReadRow[]>();
  const [failed,fail]=useState(false);
  const [attempt,retry]=useState(0);
  useEffect(()=>{
    let stale=false;
    void passageWindow(unit,()=>stale).then(value=>{if(!stale)loaded(value)},()=>{if(!stale)fail(true)});
    return ()=>{stale=true};
  },[unit,attempt]);
  if(rows)return <Page {...props} rows={rows}/>;
  return <View style={{flex:1,padding:18,justifyContent:'center',gap:16}}>
    {failed?<>
      <T live heavy>{t('Couldn’t load this reading. Your place is saved.','यह अंश नहीं खुला। आपकी जगह सहेजी गई है।','ਇਹ ਅੰਸ਼ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ। ਤੁਹਾਡੀ ਥਾਂ ਸੰਭਾਲੀ ਹੈ।')}</T>
      <Button id="retry-passage" label={t('Try again','फिर कोशिश करें','ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ')} icon="refresh" action={()=>{fail(false);retry(n=>n+1)}}/>
    </>:<ActivityIndicator color={p.action}/>}
    <Link icon="arrow-back" label={back} action={close}/>
  </View>;
}

function Page({unit:u,rows,s,random,save,replace,close,another,openAa,inspect}:Props&{rows:ReadRow[]}){
  const {p,t,lang,back}=useUI();
  const {width,fontScale}=useWindowDimensions();
  const j=journeys(s),channel=random?'random':'cursor';
  const [point,setPoint]=useState(()=>passageAnchor(rows,j[channel]));
  const current=useRef(point),pending=useRef(false),leaving=useRef(false);
  const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const api=useRef({s,save});
  api.current={s,save};
  const [detail,show]=useState<ReadRow>();
  const [finished,finish]=useState(false);
  const wake=useWake();
  const remember=useCallback((initial=false)=>{
    if(timer.current)clearTimeout(timer.current);
    timer.current=undefined;
    if(leaving.current||(!pending.current&&!initial))return;
    const {s:state,save:store}=api.current,at=current.current;
    const c=journeys(state)[channel];
    if(c?.id!==u.id)return;
    const row=rows.find(r=>r.line.id===at.id);
    if(!row)return;
    pending.current=false;
    let next=changeJourney(state,{[channel]:{id:u.id,line:at.id,order:row.line.order,offset:at.offset??0}});
    if(initial&&random)next=recordPick(next,u.id);
    void store(next).then(ok=>{if(!ok)pending.current=true});
  },[u,rows,channel,random]);
  useEffect(()=>{
    remember(true);
    const sub=AppState.addEventListener('change',status=>{if(status!=='active')remember()});
    return ()=>{sub.remove();remember()};
  },[remember]);
  const move=useCallback((at:Target)=>{
    wake();
    if(at.id!==current.current.id)setPoint(at);
    current.current=at;
    pending.current=true;
    if(!timer.current)timer.current=setTimeout(remember,400);
  },[wake,remember]);
  const labels=useMemo(()=>new Map(u.anchors.map(a=>[a.id,a.title[lang]])),[u,lang]);
  const layout=JSON.stringify([width,fontScale,lang,prefs(s)]);
  const prev=readingAtOrder(u.start-1),next=readingAtOrder(u.end+1);
  const transition=async(state:State,to?:ReadingUnit)=>{
    if(leaving.current)return;
    leaving.current=true;
    if(!await save(state)){leaving.current=false;return}
    if(to)replace(to);
    else if(random)finish(true);
    else close();
  };
  const go=(to:ReadingUnit)=>void transition(openUnit(s,to,false),to);
  const mark=()=>{
    const result=completeUnit(s,u,random);
    if(result.state!==s)void transition(result.state,result.next);
  };
  const leave=()=>{remember();close()};
  const saved=s.bookmarks.includes(point.id);
  const toggle=async(at:Target)=>{
    if(await save(bookmark(s,at)))show(undefined);
  };
  const read=isRead(j,u);
  const footer=<View style={{padding:16,gap:10}}>
    <Divider inset={0}/>
    {read&&<T center live heavy color={p.action}>{t('Read','पढ़ लिया','ਪੜ੍ਹ ਲਿਆ')}</T>}
    {!finished&&<Button id="passage-complete" icon="checkmark" action={mark}
      label={random?t('Mark read','पढ़ लिया','ਪੜ੍ਹ ਲਿਆ'):next?t('Mark read & continue','पढ़ लिया और आगे बढ़ें','ਪੜ੍ਹ ਲਿਆ ਤੇ ਅੱਗੇ ਵਧੋ'):
        t('Mark read & finish','पढ़ लिया और समाप्त करें','ਪੜ੍ਹ ਲਿਆ ਤੇ ਸਮਾਪਤ ਕਰੋ')}/>}
    {random?<Button id="another-passage" secondary icon="shuffle" label={t('Pick another','कोई और चुनें','ਕੋਈ ਹੋਰ ਚੁਣੋ')} action={another}/>:
      <View style={{flexDirection:width/fontScale<260?'column':'row',justifyContent:'space-evenly'}}>
        {prev&&<Link id="previous-passage" icon="arrow-back" label={t('Previous','पिछला','ਪਿਛਲਾ')} action={()=>go(prev)}/>}
        {next&&<Link id="next-passage" icon="arrow-forward" label={t('Next','अगला','ਅਗਲਾ')} action={()=>go(next)}/>}
      </View>}
    <Link id="passage-return" label={t('Back to my journey','मेरी यात्रा पर लौटें','ਆਪਣੇ ਸਫ਼ਰ ’ਤੇ ਮੁੜੋ')} action={leave}/>
  </View>;
  const pos=rows.findIndex(r=>r.at.id===point.id);
  const title=u.title[lang],where=angLabel(rows[pos].line.ang!,lang);
  return <View style={{flex:1}}>
    <View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:4}}>
      <Tool id="passage-back" label={back} icon="arrow-back" onPress={leave}/>
      <View style={{flex:1,paddingVertical:5}} accessible accessibilityRole="header" accessibilityLabel={[title,where,(pos+1)+' / '+rows.length].join('. ')}>
        <T heavy size={15}>{title}</T>
        <T size={14} color={p.soft}>{where} · {pos+1} / {rows.length}</T>
      </View>
      <Aa onPress={()=>{remember();openAa()}}/>
      <Tool id="passage-bookmark" icon={saved?'bookmark':'bookmark-outline'} chosen={saved}
        label={saved?t('Remove bookmark','बुकमार्क हटाएँ','ਨਿਸ਼ਾਨ ਹਟਾਓ'):t('Bookmark','बुकमार्क','ਨਿਸ਼ਾਨ')} onPress={()=>void toggle(current.current)}/>
      <Tool id="passage-reader" icon="book-outline" label={t('Open in Reader','रीडर में खोलें','ਰੀਡਰ ਵਿਚ ਖੋਲ੍ਹੋ')} onPress={()=>{remember();inspect(current.current)}}/>
    </View>
    {random&&<View style={{backgroundColor:p.mint,paddingHorizontal:12,paddingVertical:4}}><T size={14} color={p.action}>
      {t('Random reading · Your usual place is saved','अचानक चुना अंश · आपकी जगह सुरक्षित है','ਚੁਣਿਆ ਅੰਸ਼ · ਤੁਹਾਡੀ ਥਾਂ ਸੰਭਾਲੀ ਹੈ')}
    </T></View>}
    <Divider inset={0}/>
    <Canvas key={layout} s={s} at={current.current} details={show} move={move} settled={remember} done={false} passage={{rows,labels,footer}}/>
    {detail&&<LineDetails row={detail} s={s} toggle={()=>void toggle(detail.at)} close={()=>show(undefined)}/>}
  </View>;
}
