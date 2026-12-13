import React,{useCallback,useEffect,useRef,useState} from 'react';
import {ActivityIndicator,AppState,BackHandler,Image,Pressable,ScrollView,View,useColorScheme,useWindowDimensions} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import {useFonts} from 'expo-font';
import {locales,stages,variantFor,type Objective} from '../shared/v1';
import {changeProfile,profile,reviewQueue,start,type State} from './model';
import {Button,Chip,Dawn,Label,Panel,Row,T,UI,day,night,languages,useUI,type Icon} from './ui';
import {sample,passage,byId} from './content';
import {useDevice} from './device';
import {Guide} from './guide';
import {Lesson,ReadAhead} from './Lesson';
import {Edition} from './Edition';
import {Library,Reading} from './Library';
import {locate,remember,resume as resumeReading,type Target} from './reading';
import {Routine} from './Planner';
import {reconcile,listenReminders} from './reminders';
import {clock,nextSlot} from './routine';
import {corpus} from '../sources';
import {courseGroups} from './sections';
import notices from './font-notices.json';

type Page='language'|'stage'|'course'|'home'|'learn'|'reader'|'settings'|'lesson'|'ahead'|'finished'|'line'|'notices'|'routine'|'live'|'guide';
const fonts={
  Body:require('@expo-google-fonts/manrope/500Medium/Manrope_500Medium.ttf'),
  Strong:require('@expo-google-fonts/manrope/700Bold/Manrope_700Bold.ttf'),
  Lora:require('@expo-google-fonts/lora/600SemiBold/Lora_600SemiBold.ttf'),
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
  const system=useColorScheme();
  const dark=s?.theme==='dark'||(s?.theme!=='light'&&system==='dark');
  const p=dark?night:day;
  return <UI.Provider value={{p,lang:s?.locale??'en'}}>
    <SafeAreaView style={{backgroundColor:p.paper,flex:1}}>
      <StatusBar style={dark?'light':'dark'}/>
      {s&&(loaded||fontError)?<Shell key={device.scope} {...device} s={s}/>:<View style={{flex:1,justifyContent:'center',padding:24}}>
        {failure?<><T>Couldn’t open your progress. डेटा नहीं खुला। ਡਾਟਾ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ।</T><Button action={restore} label="Retry · फिर से · ਮੁੜ ਕੋਸ਼ਿਸ਼"/></>:<ActivityIndicator color={p.action}/>}
      </View>}
    </SafeAreaView>
  </UI.Provider>;
}
function Shell({s,save,failure,session,setSession,scope,pack,apply,synchronize,canClaim,syncStatus}:ReturnType<typeof useDevice>&{s:State}){
  const ui=useUI(),{p,t,lang,back,stages:stageLabels,learn,settings,read,home}=ui;
  const [stack,navigate]=useState<Page[]>([s.ready?'home':'language']);
  const page=stack[stack.length-1];
  const [focus,setFocus]=useState<Target>();
  const [section,pickSection]=useState<number>();
  const [ahead,preview]=useState<{id:string;previous:string}>();
  const [denied,setDenied]=useState(false);
  const reminder=useRef<(id:string)=>void>(()=>{});
  const {ready,routine,locale}=s;
  useEffect(()=>{
    if(!ready)return;
    const refresh=()=>reconcile({routine,locale},scope).then(()=>setDenied(false),()=>setDenied(true));
    refresh();
    const sub=AppState.addEventListener('change',state=>{if(state==='active')refresh()});
    return ()=>sub.remove();
  },[ready,routine,locale,scope]);
  useEffect(()=>listenReminders((owner,id)=>{if(owner===scope)reminder.current(id)}),[scope]);
  const [result,showResult]=useState('');
  const scroll=useRef<ScrollView>(null);
  const {height,fontScale,width}=useWindowDimensions();
  const compact=height/fontScale<595;
  const go=(to:Page)=>navigate(prev=>[...prev,to]);
  const replace=(to:Page)=>navigate([to]);
  const pop=useCallback(()=>{
    if(stack.length>1)navigate(stack.slice(0,-1));
    else if(page!=='home'&&s.ready)navigate(['home']);
    else return false;
    return true;
  },[stack,page,s.ready]);
  useEffect(()=>{
    const sub=BackHandler.addEventListener('hardwareBackPress',pop);
    return ()=>sub.remove();
  },[pop]);
  const routineLabel=t('Routine','दिनचर्या','ਨੇਮ');
  const tabs:[Page,Icon,string][]=[['home','home-outline',home],['learn','school-outline',learn],['reader','book-outline',read],['routine','calendar-outline',routineLabel],['settings','settings-outline',settings]];
  const tab=tabs.some(([id])=>page===id);
  const current=profile(s);
  const list=pack.objectives;
  const objective=(id?:string)=>list.find(x=>x.id===id);
  const due=reviewQueue(s).map(objective).find(Boolean);
  const featured=objective(s.step?.id)??due??(s.done[sample]?list.find(x=>!s.done[x.id]&&x.prerequisites.every(k=>s.done[k])):objective(sample))??list[0];
  const lesson=objective(s.step?.id);
  const launch=async(o:Objective,review=false)=>{
    if(await save(start(s,o,review)))go('lesson');
  };
  const openTarget=async(target?:Target)=>{
    if(!target)return;
    if(await save(remember(s,target))){
      setFocus(target);
      if(page!=='line')go('line');
      else scroll.current?.scrollTo({y:0,animated:false});
    }
  };
  const open=(id:string)=>openTarget(locate(id));
  const next=nextSlot(s,new Date());
  reminder.current=(id)=>{
    const slot=s.routine.find(x=>x.id===id);
    if(slot&&s.ready)openTarget(resumeReading(s,slot.prayer,false,id));
  };
  const pick=async(patch:Partial<State>,next:Page)=>{
    if(await save(changeProfile(s,patch))){
      if(s.ready)pop();else go(next);
    }
  };
  const done=list.filter(o=>!!s.done[o.id]).length;
  const lead=variantFor(featured,current)!;
  const endAng=byId.get(featured.lineIds[featured.lineIds.length-1])?.ang;
  const stageTitle=t('Life stage','जीवन का पड़ाव','ਜ਼ਿੰਦਗੀ ਦਾ ਪੜਾਅ');
  const course=t('Sri Guru Granth Sahib Ji','श्री गुरु ग्रंथ साहिब जी','ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ');
  const japji=t('Japji Sahib','जपुजी साहिब','ਜਪੁਜੀ ਸਾਹਿਬ');
  const groups=courseGroups(list,lang);
  const pathTitle=[japji,...groups.map(g=>g.title)].join(' · ');
  const resume=t('Resume lesson','आगे सीखें','ਅੱਗੇ ਸਿੱਖੋ');
  const review=t('Review','दोहराएँ','ਦੁਹਰਾਓ');
  const startLabel=t('Start lesson','पाठ शुरू करें','ਪਾਠ ਸ਼ੁਰੂ ਕਰੋ');
  const doneText=t('Completed','पूरा हुआ','ਪੂਰਾ ਹੋਇਆ');
  const replay=t('Revisit lesson','फिर से पढ़ें','ਫੇਰ ਪੜ੍ਹੋ');
  const label=(o:Objective)=>s.step?.id===o.id?resume:due?.id===o.id?review:s.done[o.id]?replay:startLabel;
  const brand=<View style={{flexDirection:'row',alignItems:'center',gap:10}}>
    <Image accessible={false} source={require('../assets/dawn.png')} style={{width:36,height:36,borderRadius:12}}/>
    <T size={width/fontScale<265?18:23} heading>SoulStride</T>
  </View>;
  const row=(o:Objective,shortcut=false)=>{
    const v=variantFor(o,current)!;
    const active=s.step?.id===o.id;
    const before=objective(o.prerequisites.find(k=>!s.done[k]));
    const locked=before&&!s.done[o.id]&&!active;
    const status=locked?t('Read ahead','झलक देखें','ਝਲਕ ਵੇਖੋ'):active?resume:due?.id===o.id?review:s.done[o.id]?doneText:'';
    return <Row key={(shortcut?'shortcut-':'')+o.id} label={v.title} detail={[passage(o.passageId)?.title[lang],status].filter(Boolean).join(' · ')}
      chosen={active||(!shortcut&&o===featured)} right={locked?'eye-outline':'chevron-forward'}
      id={(shortcut?'recent-':'lesson-')+o.id} icon={s.done[o.id]?'checkmark-circle':active?'play-circle':'book-outline'}
      action={()=>{
        if(locked&&before){preview({id:o.id,previous:variantFor(before,current)!.title});go('ahead')}
        else launch(o,active?s.step!.review:due?.id===o.id);
      }}/>;
  };
  const goal=<>
    <Label>{t('Daily goal · optional','रोज़ का लक्ष्य · वैकल्पिक','ਰੋਜ਼ ਦਾ ਟੀਚਾ · ਤੁਹਾਡੀ ਮਰਜ਼ੀ')}</Label>
    <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
      {[5,10,15].map(n=><Chip key={n} chosen={s.dailyMinutes===n} label={n+' '+t('min','मिनट','ਮਿੰਟ')} action={()=>save({...s,dailyMinutes:s.dailyMinutes===n?undefined:n})}/>)}
    </View>
  </>;
  const content=()=>{
    switch(page){
      case 'language':return <>
        {!s.ready&&!compact&&<Dawn height={Math.min(196,height*.22)}/>}
        <T heading size={compact?26:30}>{s.ready?ui.language:'Choose your language'}</T>
        {!s.ready&&<T color={p.soft} size={16}>भाषा चुनें   ·   ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ</T>}
        {locales.map(l=><Row id={'lang-'+l} key={l} badge={{en:'A',hi:'अ',pa:'ਅ'}[l]} chosen={s.locale===l} label={languages[l]} action={()=>pick({locale:l},'stage')}/>)}
      </>;
      case 'stage':return <>
        <T heading size={30}>{t('Which stage fits you?','कौन सा पड़ाव आपके लिए सही है?','ਤੁਹਾਡੇ ਲਈ ਕਿਹੜਾ ਪੜਾਅ ਢੁਕਵਾਂ ਹੈ?')}</T>
        <T color={p.soft}>{t('This shapes the stories you’ll read. You can change it anytime.','कहानियाँ आपकी पसंद के हिसाब से होंगी। इसे कभी भी बदल सकते हैं।','ਕਹਾਣੀਆਂ ਤੁਹਾਡੀ ਚੋਣ ਮੁਤਾਬਕ ਹੋਣਗੀਆਂ। ਤੁਸੀਂ ਕਦੇ ਵੀ ਬਦਲ ਸਕਦੇ ਹੋ।')}</T>
        {stages.map((stage,i)=><Row key={stage} id={'stage-'+stage} icon={(['leaf-outline','school-outline','compass-outline','people-outline'] as Icon[])[i]}
          label={stageLabels[stage][0]} detail={stageLabels[stage][1]} chosen={s.stage===stage} action={()=>pick({stage},'course')}/>)}
      </>;
      case 'course':return <>
        <T heading size={30}>{t('Your first course','आपका पहला कोर्स','ਤੁਹਾਡਾ ਪਹਿਲਾ ਕੋਰਸ')}</T>
        <Panel>
          <Dawn height={125}/>
          <Label>{course}</Label><T size={26} heading>{pathTitle}</T>
          <T color={p.soft}>{t('Short lessons, ready offline. Start with a story from Pauri 28.','छोटे पाठ ऑफ़लाइन भी पढ़ें। शुरुआत पौड़ी २८ की एक कहानी से करें।','ਛੋਟੇ ਪਾਠ ਔਫਲਾਈਨ ਵੀ ਪੜ੍ਹੋ। ਪਉੜੀ ੨੮ ਦੀ ਕਹਾਣੀ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ।')}</T>
        </Panel>{goal}
        <Button label={t('Choose this course','यह कोर्स चुनें','ਇਹ ਕੋਰਸ ਚੁਣੋ')} id="course" action={async()=>{if(await save({...s,ready:true}))replace('home')}}/>
      </>;
      case 'home':return <>
        {!compact&&<Dawn height={Math.min(142,height*.17)}/>}
        <Label>{passage(featured.passageId)?.title[lang]}   ·   {ui.ang} {featured.ang}{endAng&&endAng!==featured.ang?'–'+endAng:''}</Label>
        <T heading size={compact?26:29}>{lead.title}</T>
        <T color={p.soft} size={16}>{lead.goal}</T>
        <Button id="start" label={label(featured)} action={()=>launch(featured,s.step?.review??due?.id===featured.id)}/>
        <Row icon="checkmark-circle-outline" id="progress" label={done+' / '+list.length+' '+t('lessons complete','पाठ पूरे','ਪਾਠ ਪੂਰੇ')} detail={pathTitle+'   ·   '+(done*25)+' XP'} action={()=>replace('learn')}/>
        {next&&<Row icon="calendar-outline" label={corpus.prayers.find(x=>x.id===next.slot.prayer)?.title[lang]??next.slot.prayer} detail={next.date.toLocaleDateString(lang)+' · '+clock(next.slot)} action={()=>reminder.current(next.slot.id)}/>}
        {s.lastLine&&<Row icon="bookmark-outline" label={t('Continue reading','पढ़ना जारी रखें','ਅੱਗੇ ਪੜ੍ਹੋ')} detail={s.lastLine} action={()=>openTarget(s.lastSequence?resumeReading(s,s.lastSequence,false,s.lastOccurrence):locate(s.lastLine!))}/>}
        <Row id="guide" icon="chatbubbles-outline" label={t('Spiritual Guide','आध्यात्मिक मार्गदर्शन','ਆਤਮਕ ਮਾਰਗਦਰਸ਼ਨ')} action={()=>go('guide')}/>
        <Row id="live" icon="musical-notes-outline" label={t('Follow Live','साथ पढ़ें','ਨਾਲ ਪੜ੍ਹੋ')} detail={t('Manual · no microphone','मैनुअल · माइक बंद','ਹੱਥੀਂ · ਮਾਈਕ ਬੰਦ')} action={()=>go('live')}/>
      </>;
      case 'learn':{
        const recent=Object.entries(s.done).sort(([,a],[,b])=>b.at.localeCompare(a.at)).map(([id])=>objective(id)).find(Boolean);
        const parts=[
          [0,7,t('Opening – 7','आरंभ – ७','ਆਰੰਭ – ੭')],
          [8,15,'8 – 15'],[16,23,'16 – 23'],[24,31,'24 – 31'],
          [32,39,t('32 – Salok','३२ – सलोक','੩੨ – ਸਲੋਕ')]
        ] as const;
        const sections=parts.map(([first,last,title])=>({first,title,items:list.filter(o=>{
          if(!o.passageId.startsWith('japji.'))return false;
          const number=o.passageId==='japji.salok'?39:Number(o.passageId.split('.')[1])||0;
          return number>=first&&number<=last;
        })})).filter(x=>x.items.length);
        const available=[...sections,...groups];
        const selected=available.find(x=>x.first===section)??available.find(x=>x.items.includes(featured))??available[0];
        return <>
        <Label>{course}</Label>
        <T heading size={32}>{pathTitle}</T>
        <T color={p.soft}>{done} / {list.length} {doneText}</T>
        {recent&&<><Label>{t('Last completed','पिछला पूरा पाठ','ਪਿਛਲਾ ਪੂਰਾ ਕੀਤਾ ਪਾਠ')}</Label>{row(recent,true)}</>}
        <Label>{t('Browse sections','भाग देखें','ਭਾਗ ਵੇਖੋ')}</Label>
        <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
          {available.map(x=><Chip key={x.first} id={'section-'+x.first} label={x.title} chosen={x===selected} action={()=>pickSection(x.first)}/>)}
        </View>
        {selected.items.map(o=>row(o))}
        {s.legacyXp!==undefined&&<T>{t('Previous activity','पिछली गतिविधि','ਪਿਛਲੀ ਸਰਗਰਮੀ')} · {s.legacyXp} XP</T>}
      </>;
      }
      case 'ahead':{
        const view=objective(ahead?.id);
        return view&&ahead?<ReadAhead s={s} lesson={view} previous={ahead.previous} read={open} back={pop}/>:null;
      }
      case 'lesson':return lesson?<Lesson s={s} lesson={lesson} save={save} read={open}
        scroll={()=>setTimeout(()=>scroll.current?.scrollToEnd({animated:false}),120)}
        complete={()=>{showResult(lesson.id);replace('finished')}}/>:null;
      case 'finished':return <>
        <Dawn height={144}/>
        <T size={30} heading>{t('Lesson complete','पाठ पूरा हुआ','ਪਾਠ ਪੂਰਾ ਹੋਇਆ')}</T>
        <T size={19} heavy>{variantFor(objective(result)!,current)!.title}</T>
        <Panel><Label>{done*25} XP · {done} / {list.length} {doneText}</Label>
          <T>{t('Saved on this device.','इस डिवाइस पर सहेजा गया।','ਇਸ ਡਿਵਾਈਸ ਉੱਤੇ ਸੰਭਾਲਿਆ ਗਿਆ।')}</T>
          {!s.done[result]?.reviewed&&<T color={p.soft}>{review} · {s.done[result]?.due}</T>}</Panel>
        <Button id="return-home" label={home} icon="home-outline" action={()=>replace('home')}/>
        <Button secondary label={learn} icon="school-outline" action={()=>replace('learn')}/>
      </>;
      case 'settings':return <>
        <T size={31} heading>{settings}</T>
        <Row id="language" label={ui.language} detail={languages[lang]} icon="language-outline" action={()=>go('language')}/>
        <Row id="stage" label={stageTitle} detail={stageLabels[current.stage][0]} icon="people-outline" action={()=>go('stage')}/>
        {goal}
        <Label>{t('Appearance','रंग','ਰੰਗ')}</Label>
        <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
          {(['system','light','dark'] as const).map((theme,i)=><Chip key={theme} label={[t('System','सिस्टम','ਸਿਸਟਮ'),t('Light','हल्का','ਹਲਕਾ'),t('Dark','गहरा','ਗੂੜ੍ਹਾ')][i]} chosen={s.theme===theme} action={()=>save({...s,theme})}/>)}
        </View>
        {!session?<T color={p.soft}>{t('Guest · progress stays on this device','अतिथि · प्रगति इस डिवाइस पर रहती है','ਮਹਿਮਾਨ · ਤਰੱਕੀ ਇਸ ਡਿਵਾਈਸ ਉੱਤੇ ਰਹਿੰਦੀ ਹੈ')}</T>:<>
          <Row label={t('Private account','निजी खाता','ਨਿੱਜੀ ਖਾਤਾ')} icon="person-circle-outline" action={()=>go('guide')}/>
          {session.cloud&&<Button secondary action={()=>synchronize()} icon="sync" label={syncStatus==='saved'?t('Progress synced','प्रगति सहेजी गई','ਤਰੱਕੀ ਸੰਭਾਲੀ ਗਈ'):syncStatus==='blocked'?t('Check sign-in and consent','प्रवेश और अनुमति जाँचें','ਖਾਤਾ ਤੇ ਇਜਾਜ਼ਤ ਵੇਖੋ'):t('Sync lesson progress','पाठ की प्रगति मिलाएँ','ਪਾਠ ਦੀ ਤਰੱਕੀ ਮਿਲਾਓ')}/>}
          {canClaim&&<Button secondary action={()=>synchronize(true)} icon="download-outline" label={t('Import guest lessons once','अतिथि के पाठ एक बार जोड़ें','ਮਹਿਮਾਨ ਦੇ ਪਾਠ ਇੱਕ ਵਾਰੀ ਜੋੜੋ')}/>}
        </>}
        {s.stage!=='child'&&!session?.managed&&<Edition version={pack.version} apply={apply}/>}
        <T color={p.soft} size={13}>SoulStride · {pack.version}</T>
        <Row label={t('Font licences','फ़ॉन्ट लाइसेंस','ਫੌਂਟ ਲਾਇਸੈਂਸ')} icon="document-text-outline" action={()=>go('notices')}/>
      </>;
      case 'notices':return notices.map((text,i)=><T size={13} key={i}>{text}</T>);
      case 'routine':return <Routine s={s} save={save} open={openTarget} denied={denied}/>;
      case 'reader':case 'live':return <Library s={s} open={openTarget} live={page==='live'} routine={()=>replace('routine')}/>;
      case 'line':return focus&&<Reading key={focus.seq+focus.index} s={s} save={save} open={openTarget} at={focus} correct={pop}/>;
    }
  };
  return <View style={{flex:1,width:'100%',maxWidth:680,alignSelf:'center'}}>
    <View style={{paddingHorizontal:22,minHeight:66,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:10}}>
      {tab||(!s.ready&&page==='language')?brand:<Pressable testID="back" accessibilityRole="button" accessibilityLabel={back} style={{alignItems:'center',minHeight:48,flexDirection:'row',gap:6}} onPress={pop}>
        <Ionicons name="arrow-back" size={22} color={p.ink}/><T heavy>{back}</T></Pressable>}
      {!s.ready?<T heavy size={14} color={p.soft}>{['language','stage','course'].indexOf(page)+1} / 3</T>:
      <T size={14} color={p.action} heavy>{done*25} XP</T>}
    </View>
    {failure&&<T live color={p.error}>{t('Couldn’t save. Free some space and retry.','सहेज नहीं पाए। जगह ख़ाली करके फिर कोशिश करें।','ਸੰਭਾਲ ਨਹੀਂ ਸਕੇ। ਥਾਂ ਖਾਲੀ ਕਰਕੇ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।')}</T>}
    {stack.includes('guide')&&<ScrollView style={{display:page==='guide'?'flex':'none'}} keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:15,padding:22}}>
      <Guide s={s} open={open} pack={pack} session={session} setSession={setSession}/>
    </ScrollView>}
    {page!=='guide'&&<ScrollView key={page+(page==='lesson'?s.step?.index:'')} ref={scroll} keyboardShouldPersistTaps="handled"
      contentContainerStyle={{gap:15,paddingHorizontal:22,paddingTop:8,paddingBottom:36}}>
      {content()}
    </ScrollView>}
    {tab&&<View style={{flexDirection:'row',borderTopColor:p.edge,borderTopWidth:1,backgroundColor:p.card,paddingVertical:6}}>
      {tabs.map(([to,icon,title])=><Pressable key={to} testID={'tab-'+to} accessibilityRole="tab" accessibilityState={{selected:page===to}} accessibilityLabel={title} onPress={()=>replace(to)}
        style={{flex:1,alignItems:'center',gap:3,minHeight:58,paddingVertical:4}}>
        <View style={{borderRadius:18,backgroundColor:page===to?p.mint:p.card,paddingVertical:3,paddingHorizontal:16}}>
          <Ionicons name={icon} size={23} color={page===to?p.action:p.soft}/></View>
        <T heavy center size={12} color={page===to?p.action:p.soft}>{title}</T>
      </Pressable>)}
    </View>}
  </View>;
}
