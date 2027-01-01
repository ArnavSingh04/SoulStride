import {draw,journeys,openUnit,type Cursor} from './journeys';
import type {ReadingUnit} from './passages';
import {PassageReader} from './reader/PassageReader';
import {lineById} from '../sources/reader';
import React,{useCallback,useEffect,useMemo,useRef,useState,type ReactNode} from 'react';
import {AccessibilityInfo,Alert,AppState,Appearance,BackHandler,Keyboard,KeyboardAvoidingView,Pressable,StyleSheet,View,useColorScheme,useWindowDimensions} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useLocalSearchParams} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import {useFonts} from 'expo-font';
import {type Entry} from '../shared/v2';
import {localDay} from './model';
import {wallClock} from './calendar';
import {Button,Status,T,UI,useUI,type Icon,type Theme} from './ui';
import {colors,isPalette} from './theme';
import {systemBars} from './bars';
import {useDevice,type Device} from './device';
import {Guide} from './guide';
import {Lesson} from './Lesson';
import {Library,Reading,type Open} from './Library';
import {locate,remember,resume,type Target} from './reading';
import {Routine} from './Planner';
import {reconcile,listenReminders} from './reminders';
import {Welcome} from './Welcome';
import {Settings} from './Settings';
import {Learn} from './Learn';
import {startStory,type Plan} from './learning';
import {AaSheet} from './Controls';
import {Home,type Tab} from './Home';
import {dailyTarget} from './daily';
import {Live} from './live/Live';
import {audio} from './live/native';
import {linkEntry} from './pathProbe';

const fonts={
  Body:require('@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ttf'),
  Strong:require('@expo-google-fonts/manrope/700Bold/Manrope_700Bold.ttf'),
  Punjab:require('@expo-google-fonts/noto-sans-gurmukhi/400Regular/NotoSansGurmukhi_400Regular.ttf'),
  PunjabBold:require('@expo-google-fonts/noto-sans-gurmukhi/600SemiBold/NotoSansGurmukhi_600SemiBold.ttf'),
  Hindi:require('@expo-google-fonts/noto-sans-devanagari/400Regular/NotoSansDevanagari_400Regular.ttf'),
  HindiBold:require('@expo-google-fonts/noto-sans-devanagari/600SemiBold/NotoSansDevanagari_600SemiBold.ttf'),
  ...Ionicons.font
};
export default function SoulStride(){
  const [loaded,fontError]=useFonts(fonts);
  const device=useDevice();
  const {s,failure,restore}=device;
  const appearance=s?.theme??'system';
  // Native dialogs (time picker, permission prompts) follow the in-app
  // appearance. 'system' hands control back to Android.
  useEffect(()=>{Appearance.setColorScheme(appearance==='system'?null:appearance)},[appearance]);
  const system=useColorScheme();
  const dark=appearance==='dark'||(appearance!=='light'&&system==='dark');
  useEffect(()=>{
    systemBars(dark);
    const sub=AppState.addEventListener('change',state=>{if(state==='active')systemBars(dark)});
    return ()=>sub.remove();
  },[dark]);
  const high=!!s?.contrast,locale=s?.locale??'en',name=isPalette(s?.palette)?s.palette:'teal';
  const [systemCalm,setCalm]=useState(false);
  useEffect(()=>{
    AccessibilityInfo.isReduceMotionEnabled().then(setCalm,()=>{});
    const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setCalm);
    return ()=>sub.remove();
  },[]);
  const {fontScale}=useWindowDimensions();
  const motion=!s?.reduceMotion&&!systemCalm;
  const theme=useMemo<Theme>(()=>({p:colors(name,dark,high),lang:locale,dark,palette:name,motion,scale:fontScale}),[name,dark,high,locale,motion,fontScale]);
  const {p}=theme;
  const current=useRef<Tab>('home');
  return <UI.Provider value={theme}>
    <SafeAreaView style={{backgroundColor:p.paper,flex:1}}>
      <StatusBar style={dark?'light':'dark'}/>
      {s&&(loaded||fontError)?s.ready?<Shell key={device.scope} device={{...device,s}} tab={current}/>:<Welcome s={s} save={device.save}/>:
        failure?<Status kind="error" title="Couldn’t open your progress." body="Nothing has been deleted. Try again.">
          <Button action={restore} label="Retry" icon="refresh"/></Status>:<Status kind="loading" title="SoulStride"/>}
    </SafeAreaView>
  </UI.Provider>;
}
function Tabs({tab,jump}:{tab:Tab;jump:(tab:Tab)=>void}){
  const {p,t,home,learn,read}=useUI();
  const {width,height,fontScale}=useWindowDimensions();
  const large=width/fontScale<248||height<460;
  const actions:[Tab,string,Icon,Icon][]=[
    ['home',home,'home-outline','home'],['learn',learn,'trail-sign-outline','trail-sign'],['reader',read,'book-outline','book'],
    ['routine',t('Routine','दिनचर्या','ਨੇਮ'),'time-outline','time'],['guide',t('Guide','मार्गदर्शन','ਸੇਧ'),'chatbubble-ellipses-outline','chatbubble-ellipses']
  ];
  const bar=<View accessibilityRole="tablist" style={{flexDirection:'row',paddingHorizontal:4,paddingVertical:5,borderTopWidth:StyleSheet.hairlineWidth,borderColor:p.edge,backgroundColor:p.paper}}>
    {actions.map(([key,label,icon,on])=>{
      const active=tab===key,color=active?p.action:p.soft;
      return <Pressable key={key} testID={'tab-'+key} accessibilityRole="tab" accessibilityState={{selected:active}} accessibilityLabel={label} onPress={()=>jump(key)}
        style={{flex:large?(active?2:1):1,paddingHorizontal:0,minWidth:48,minHeight:large?48:52,alignItems:'center',justifyContent:'center',gap:2}}>
        <View collapsable={false} style={{width:50,height:28,borderRadius:15,alignItems:'center',justifyContent:'center',backgroundColor:active?p.mint:'transparent'}}>
          <Ionicons name={active?on:icon} color={color} size={21}/>
        </View>
        {(!large||active)&&<T heavy={active} size={13} color={color} center>{label}</T>}
      </Pressable>;
    })}
  </View>;
  return bar;
}
type Route={kind:'passage';unit:ReadingUnit;random:boolean;serial:number}|{kind:'line';target:Target;temporary?:boolean}|{kind:'lesson';entry:Entry}|{kind:'settings'|'live'};
function Screen({visible,children}:{visible:boolean;children:ReactNode}){
  const {p}=useUI();
  return <View style={[StyleSheet.absoluteFill,{backgroundColor:p.paper,opacity:visible?1:0}]}
    pointerEvents={visible?'auto':'none'} accessibilityElementsHidden={!visible}
    importantForAccessibility={visible?'auto':'no-hide-descendants'}>{children}</View>;
}
function Shell({device,tab:ref}:{device:Device;tab:React.RefObject<Tab>}){
  const {s,scope,save,course,failure}=device;
  // Only accepted curriculum identifiers can open a preview. External URLs
  // cannot alter progress, opt into services, start audio or change choices.
  const params=useLocalSearchParams<{lesson?:string;fixture?:string}>();
  const testPath=audio?.lab()===true&&params.fixture==='path500';
  const linked=linkEntry(params.lesson,course.catalog)?.id;
  const opening=useRef<string|undefined>(undefined);
  const {t,p}=useUI();
  const [tab,select]=useState(ref.current);
  const [mounted,mount]=useState<Tab[]>([ref.current]);
  const [stack,navigate]=useState<Route[]>([]);
  const [aa,sheet]=useState(false);
  const [denied,setDenied]=useState(false);
  const [now,setNow]=useState(()=>wallClock());
  const [missing,error]=useState(false);
  const [keyboard,setKeyboard]=useState(false);
  const reminder=useRef<(id:string)=>void>(()=>{});
  const {routine,locale}=s;
  useEffect(()=>{
    const update=()=>setNow(wallClock());
    const timer=setInterval(update,30000);
    const refresh=()=>reconcile({routine,locale},scope).then(()=>setDenied(false),()=>setDenied(true));
    refresh();
    const sub=AppState.addEventListener('change',state=>{if(state==='active'){update();refresh()}});
    const show=Keyboard.addListener('keyboardDidShow',()=>setKeyboard(true));
    const hide=Keyboard.addListener('keyboardDidHide',()=>setKeyboard(false));
    return ()=>{clearInterval(timer);sub.remove();show.remove();hide.remove()};
  },[routine,locale,scope]);
  useEffect(()=>listenReminders((owner,id)=>{if(owner===scope)reminder.current(id)}),[scope]);
  const push=(route:Route)=>{
    Keyboard.dismiss();error(false);
    navigate(value=>[...value,route]);
  };
  const jump=useCallback((to:Tab)=>{
    Keyboard.dismiss();ref.current=to;select(to);setNow(wallClock());error(false);sheet(false);navigate([]);
    mount(old=>old.includes(to)?old:[...old,to]);
  },[ref]);
  useEffect(()=>{
    const destination=testPath?'path500':linked;
    if(destination&&opening.current!==destination)jump('learn');
    opening.current=destination;
  },[testPath,linked,jump]);
  const pop=useCallback(()=>{
    Keyboard.dismiss();error(false);
    if(aa)sheet(false);
    else if(stack.length)navigate(prev=>prev.slice(0,-1));
    else if(tab!=='home')jump('home');
    else return false;
    return true;
  },[aa,stack.length,tab,jump]);
  useEffect(()=>{
    const sub=BackHandler.addEventListener('hardwareBackPress',pop);
    return ()=>sub.remove();
  },[pop]);
  const entering=useRef(false);
  const open:Open=async target=>{
    if(!target){error(true);return}
    if(entering.current)return;
    entering.current=true;
    if(await save(remember(s,target)))push({kind:'line',target});
    entering.current=false;
  };
  // Lookups return to the question or conversation. Only intentional
  // reading from the library or a reminder replaces the saved location.
  const inspect:Open=target=>{
    if(!target){error(true);return}
    push({kind:'line',target,temporary:true});
  };
  const readToday=(lineId:string)=>inspect(dailyTarget(lineId));
  reminder.current=id=>{
    const slot=s.routine.find(o=>o.id===id);
    if(slot){sheet(false);open(resume(s,slot.prayer,false,slot.id))}
  };
  const study=async(plan:Plan)=>{
    const {entry}=plan;
    if(entering.current)return;
    entering.current=true;
    if(await save(startStory(s,plan)))push({kind:'lesson',entry});
    entering.current=false;
  };
  const serial=useRef(0);
  const routeReading=(unit:ReadingUnit,random=false,replace=false)=>{
    const route:Route={kind:'passage',unit,random,serial:++serial.current};
    Keyboard.dismiss();
    navigate(old=>replace&&old.at(-1)?.kind==='passage'?[...old.slice(0,-1),route]:[...old,route]);
  };
  const passage=async(unit:ReadingUnit,line?:string,random=false,replace=false,fresh=false)=>{
    if(entering.current||journeys(s).show==='stories')return;
    entering.current=true;
    const old=journeys(s)[random?'random':'cursor'];
    const anchor:Cursor|undefined=line&&old?.line!==line||fresh?
      {id:unit.id,line:line??unit.first,order:line&&lineById(line)?.order||unit.start,offset:0}:undefined;
    if(await save(openUnit(s,unit,random,anchor)))routeReading(unit,random,replace);
    entering.current=false;
  };
  const surprise=(scope?:string,replace=false,reread=false)=>{
    const pick=draw(journeys(s),scope,reread);
    if(pick.unit){void passage(pick.unit,undefined,true,replace,true);return}
    const cancel={text:t('Back','वापस','ਪਿੱਛੇ'),style:'cancel' as const};
    if(pick.reason==='empty')Alert.alert(t('No readings in this selection','इस चयन में कोई अंश नहीं है','ਇਸ ਚੋਣ ਵਿਚ ਕੋਈ ਅੰਸ਼ ਨਹੀਂ'),'', [cancel]);
    else Alert.alert(t('You’ve read every passage here','आप यहाँ के सभी अंश पढ़ चुके हैं','ਤੁਸੀਂ ਇੱਥੋਂ ਦੇ ਸਾਰੇ ਅੰਸ਼ ਪੜ੍ਹ ਲਏ ਹਨ'),'',[
      cancel,{text:t('Reread one','एक फिर पढ़ें','ਇਕ ਫਿਰ ਪੜ੍ਹੋ'),onPress:()=>surprise(scope,replace,true)}]);
  };
  const settings=()=>push({kind:'settings'});
  const live=()=>push({kind:'live'});
  const openAa=()=>sheet(true);
  const body=(key:Tab,visible:boolean)=>{
    switch(key){
      case 'home':return <Home passage={passage} s={s} readToday={readToday} revision={course.version} entries={course.catalog} now={now} settings={settings} jump={jump} open={open} study={study} live={live}/>;
      case 'reader':return <Library s={s} open={open} openAa={openAa} onLive={live}/>;
      case 'routine':return <Routine s={s} save={save} open={open} denied={denied}/>;
      case 'learn':return <Learn passage={passage} surprise={surprise} linked={journeys(s).show==='passages'?undefined:linked} testPath={testPath} course={course} s={s} active={visible} save={save} entries={course.catalog} study={study} today={localDay(now)} read={e=>inspect(locate(e.lineIds[0]))}/>;
      case 'guide':return <Guide key={scope+'-'+s.locale} device={device} open={inspect} openAa={openAa} settings={settings} toRead={()=>jump('reader')} visible={visible} keyboard={keyboard}/>;
    }
  };
  const overlay=(page:Route,active:boolean)=>{
    switch(page.kind){
      case 'passage':return <PassageReader key={page.serial} s={s} save={save} unit={page.unit} random={page.random}
        inspect={inspect} openAa={openAa} close={pop} replace={u=>routeReading(u,false,true)}
        another={()=>surprise(journeys(s).scope,true)}/>;
      case 'settings':return <Settings device={device} back={pop} openAa={openAa} routine={()=>jump('routine')} live={live}/>;
      case 'line':return <Reading temporary={page.temporary} s={s} save={save} open={open} at={page.target} correct={pop} openAa={openAa}/>;
      case 'lesson':return <Lesson s={s} entry={page.entry} course={course} save={save} close={pop} complete={()=>jump('learn')}
        read={id=>inspect(locate(id))} openAa={openAa}/>;
      case 'live':return <Live s={s} save={save} open={open} openAa={openAa} close={pop} active={active}/>;
    }
  };
  return <KeyboardAvoidingView behavior="height" enabled={keyboard} style={{flex:1}}>
    {(failure||missing)&&<View style={{paddingHorizontal:16,paddingVertical:6,backgroundColor:p.wrong}}><T live color={p.error}>
      {failure?t('Couldn’t save. Check your storage and try again.','सहेज नहीं पाए। जगह जाँचकर फिर कोशिश करें।','ਸੰਭਾਲ ਨਹੀਂ ਸਕੇ। ਥਾਂ ਵੇਖ ਕੇ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'):
        t('This passage is unavailable. Try another.','यह अंश उपलब्ध नहीं है।','ਇਹ ਅੰਸ਼ ਨਹੀਂ ਮਿਲਿਆ।')}
    </T></View>}
    <View style={{flex:1}}>
      {mounted.map(key=>{
        const visible=!stack.length&&tab===key;
        return <Screen key={key} visible={visible}>{body(key,visible)}</Screen>;
      })}
      {stack.map((page,i)=><Screen key={i+'-'+page.kind} visible={i===stack.length-1}>{overlay(page,i===stack.length-1)}</Screen>)}
    </View>
    {!stack.length&&!keyboard&&<Tabs tab={tab} jump={jump}/>}
    {aa&&<AaSheet s={s} save={save} close={()=>sheet(false)} full={stack.at(-1)?.kind==='settings'?undefined:settings}/>}
  </KeyboardAvoidingView>;
}
