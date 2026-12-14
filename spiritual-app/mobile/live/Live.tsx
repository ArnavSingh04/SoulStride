import React,{useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react';
import {AppState,Linking,PermissionsAndroid,ScrollView,View} from 'react-native';
import {useKeepAwake} from 'expo-keep-awake';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {State} from '../model';
import {positionLabel,titleFor,type Target} from '../reading';
import type {Open} from '../Library';
import {Bar,Aa,Link,type Save} from '../Controls';
import {Item,Sheet,Tool} from '../reader/controls';
import {SearchSheet} from '../reader/SearchSheet';
import {Button,T,useUI} from '../ui';
import {audio,type Pulse} from './native';
import {FollowSession,spoken as prayer,type LiveView} from './follow';
import {ReadingWindow} from './ReadingWindow';

type Props={s:State;save:Save;open:Open;openAa:()=>void;close:()=>void;active:boolean};
const mic=PermissionsAndroid.PERMISSIONS.RECORD_AUDIO;
const lab=audio?.lab()===true;
const displayCode={empty:0,match:1,held:2,pinned:3,browsing:4,manual:5};

function StayVisible(){
  useKeepAwake('listening',{suppressDeactivateWarnings:true});
  return null;
}
export function Live(props:Props){
  // Shell keys accounts by scope. Stage changes inside that scope must also
  // start with a blank session, even if a previous Live route is underneath.
  return <LiveScreen key={String(props.s.stage)+'-'+!!props.s.managed} {...props}/>;
}

function LiveScreen({s,save,open,openAa,close,active}:Props){
  const {t,p,lang}=useUI();
  const [follow]=useState(()=>new FollowSession(audio));
  const [view,render]=useState(()=>follow.view());
  const [installed,ready]=useState(()=>!!audio?.available());
  const [afterConsent,requestDownload]=useState(false);
  const [focus,refocus]=useState(0);
  const [sheet,show]=useState<'search'|'opt'>();
  const stats=useRef<number[][]>([]);
  const history=useRef<number[][]>([]);
  const analysed=useRef([0,0,0,0,0]);
  const managed=s.stage==='child'||!!s.managed;
  const {on,status:state,seconds,current,display,mode,percent,supported}=view;
  const refresh=useCallback(()=>render(follow.view()),[follow]);
  const stop=()=>{follow.stop();refresh()};
  useLayoutEffect(()=>()=>follow.clear(),[follow]);
  useLayoutEffect(()=>{
    follow.access(active,!managed&&!!s.privateAudio);
    if(active)ready(!!audio?.available());
    if(!active||managed){show(undefined);requestDownload(false)}
    refresh();
  },[follow,refresh,active,managed,s.privateAudio]);
  useEffect(()=>{
    if(!afterConsent||!s.privateAudio)return;
    requestDownload(false);
    if(active&&!managed&&audio&&!audio.available()&&AppState.currentState==='active'){
      follow.download();refresh();
    }
  },[afterConsent,follow,refresh,active,managed,s.privateAudio]);
  useEffect(()=>{
    const process=(pulse:Pulse)=>{
      if(pulse.session<0||pulse.session!==follow.view().session)return;
      const m=follow.pulse(pulse);
      const next=follow.view();
      if(lab&&m){
        // Numeric traces in the private, prerecorded build only. Keep the
        // recogniser result separate from the held or manually pinned line.
        const {value,millis}=pulse;
        stats.current.push([value,millis,m.index,Math.round(m.score*100),Math.round(m.margin*100),m.accepted??-1]);
        history.current.push([value,next.current?.index??-1,displayCode[next.display]]);
        if(stats.current.length>90){stats.current.shift();history.current.shift()}
        const [count,hits,total,,peak]=analysed.current;
        analysed.current=[count+1,hits+Number(m.accepted!==undefined),total+millis,value,Math.max(peak,millis)];
      }
      if(next.session<0)ready(!!audio?.available());
      render(next);
    };
    const updates=audio?.addListener('update',process);
    const app=AppState.addEventListener('change',status=>{
      if(status!=='active'){follow.background();refresh()}
    });
    return ()=>{app.remove();updates?.remove()};
  },[follow,refresh]);
  useEffect(()=>{
    const ms=follow.nextTick();
    if(ms===undefined)return;
    const timer=setTimeout(()=>{follow.tick();refresh()},ms);
    return ()=>clearTimeout(timer);
  },[follow,refresh,view]);

  const listen=async()=>{
    if(!audio||managed||!active||!supported||AppState.currentState!=='active')return;
    if(!s.privateAudio){show('opt');return}
    if(!audio.available()){follow.download();refresh();return}
    const ticket=follow.ask();
    if(ticket===undefined)return;
    refresh();
    let allowed=false;
    try{
      allowed=lab||await PermissionsAndroid.check(mic)||
        await PermissionsAndroid.request(mic)===PermissionsAndroid.RESULTS.GRANTED;
    }catch{/* Permission remains off. */}
    if(follow.permit(ticket,allowed,AppState.currentState==='active')){
      stats.current=[];history.current=[];analysed.current=[0,0,0,0,0];
    }
    refresh();
  };
  const choose=(where:Target)=>{show(undefined);follow.pin(where);refresh()};
  const release=()=>{follow.release();refocus(n=>n+1);refresh()};
  const manual=()=>{if(on||pending)stop();show('search')};
  const listenLabel=current||state==='ended'||state==='interrupted'||state==='stopped'?
    t('Resume','फिर सुनें','ਫੇਰ ਸੁਣੋ'):t('Listen','सुनें','ਸੁਣੋ');
  const title=t('Follow Live','साथ पढ़ें','ਨਾਲ ਪੜ੍ਹੋ');
  const download=t('Download speech model','आवाज़ का मॉडल डाउनलोड करें','ਆਵਾਜ਼ ਦਾ ਮਾਡਲ ਡਾਊਨਲੋਡ ਕਰੋ');
  const finding=t('Finding your place…','पंक्ति खोज रहे हैं…','ਪੰਕਤੀ ਲੱਭ ਰਹੇ ਹਾਂ…');

  const pending=state==='preparing'||state==='downloading'||state==='asking';
  const icon=on?'radio':pending?'time-outline':'mic-outline';
  const messages:Partial<Record<LiveView['status'],string>>={
    listening:t('Listening on this device','फ़ोन पर सुन रहे हैं','ਫ਼ੋਨ ਉੱਤੇ ਸੁਣ ਰਹੇ ਹਾਂ'),
    stopped:t('Listening stopped','सुनना बंद है','ਸੁਣਨਾ ਬੰਦ ਹੈ'),
    ended:t('Listening ended','सुनना बंद हुआ','ਸੁਣਨਾ ਬੰਦ ਹੋ ਗਿਆ'),
    interrupted:t('Listening paused','सुनना रुका है','ਸੁਣਨਾ ਰੁਕਿਆ ਹੈ'),
    denied:t('Microphone access is off. You can still find a line by hand.','माइक्रोफ़ोन बंद है। आप ख़ुद पंक्ति खोज सकते हैं।','ਮਾਈਕ ਬੰਦ ਹੈ। ਆਪ ਪੰਕਤੀ ਲੱਭ ਸਕਦੇ ਹੋ।'),
    ready:t('Ready. Tap Listen to begin.','तैयार है। सुनें दबाएँ।','ਤਿਆਰ ਹੈ। ਸੁਣੋ ਦਬਾਓ।'),
    unsupported:t('This phone can’t run the speech model.','इस फ़ोन पर आवाज़ का मॉडल नहीं चल सकता।','ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਆਵਾਜ਼ ਦਾ ਮਾਡਲ ਨਹੀਂ ਚੱਲ ਸਕਦਾ।'),
    downloadFailed:t('Download interrupted. Check storage and Wi-Fi, then try again.','डाउनलोड रुक गया। जगह और वाई-फ़ाई जाँचें।','ਡਾਊਨਲੋਡ ਰੁਕ ਗਿਆ। ਥਾਂ ਤੇ ਵਾਈ-ਫਾਈ ਵੇਖੋ।'),
    downloading:t('Downloading','डाउनलोड','ਡਾਊਨਲੋਡ')+' · '+percent+'%',
    preparing:t('Preparing to listen…','सुनने की तैयारी…','ਸੁਣਨ ਦੀ ਤਿਆਰੀ…'),
    asking:t('Waiting for permission','अनुमति का इंतज़ार','ਇਜਾਜ਼ਤ ਦੀ ਉਡੀਕ')
  };
  const details=t('For spoken Japji Sahib. A possible line appears only after repeated matches. Check it before you follow. Singing and other prayers need manual search.',
    'बोले हुए जपुजी साहिब के लिए। बार-बार मेल होने पर संभावित पंक्ति दिखती है। पहले जाँचें। गायन और अन्य पाठ के लिए ख़ुद खोजें।',
    'ਬੋਲੇ ਜਪੁਜੀ ਸਾਹਿਬ ਲਈ। ਵਾਰ ਵਾਰ ਮੇਲ ਹੋਣ ਉੱਤੇ ਸੰਭਾਵੀ ਪੰਕਤੀ ਦਿਸੇਗੀ। ਪਹਿਲਾਂ ਵੇਖੋ। ਕੀਰਤਨ ਤੇ ਹੋਰ ਪਾਠ ਲਈ ਆਪ ਲੱਭੋ।');
  const pinLabel=t('Pin this line','पंक्ति पिन करें','ਪੰਕਤੀ ਪਿੰਨ ਕਰੋ');

  const rejoin=on?t('Follow again','फिर साथ पढ़ें','ਫੇਰ ਨਾਲ ਪੜ੍ਹੋ'):t('Release pin','पिन हटाएँ','ਪਿੰਨ ਹਟਾਓ');
  const search=on?t('Stop and search','रोकें और खोजें','ਰੋਕ ਕੇ ਲੱਭੋ'):t('Find a line by hand','ख़ुद पंक्ति खोजें','ਆਪ ਪੰਕਤੀ ਲੱਭੋ');
  const label={
    match:t('Possible match','संभावित मेल','ਸੰਭਾਵੀ ਮੇਲ'),
    held:t('Last matched','पिछला मेल','ਪਿਛਲਾ ਮੇਲ'),
    manual:t('Your place','आपकी जगह','ਤੁਹਾਡੀ ਥਾਂ'),
    pinned:t('Pinned','चुनी पंक्ति','ਚੁਣੀ ਪੰਕਤੀ'),
    browsing:t('Browsing','ख़ुद पढ़ रहे हैं','ਆਪ ਪੜ੍ਹ ਰਹੇ ਹੋ'),
    empty:''
  }[display];
  const status=managed?
    <T>{t('Listening is off for younger readers. Search and pin a line below.','बच्चों के लिए सुनना बंद है। नीचे पंक्ति खोजकर चुनें।','ਬੱਚਿਆਂ ਲਈ ਸੁਣਨਾ ਬੰਦ ਹੈ। ਹੇਠੋਂ ਪੰਕਤੀ ਲੱਭੋ।')}</T>:
    !audio?<T color={p.error}>{messages.unsupported}</T>:
    !supported?<T size={14} color={p.soft}>{t('Listening is for spoken Japji Sahib only.','केवल बोले हुए जपुजी साहिब को सुन सकते हैं।','ਸਿਰਫ਼ ਬੋਲ ਕੇ ਪੜ੍ਹੇ ਜਪੁਜੀ ਸਾਹਿਬ ਨੂੰ ਸੁਣ ਸਕਦੇ ਹਾਂ।')}</T>:
    <>
      {messages[state]&&<View style={{flexDirection:'row',gap:8,alignItems:'center'}}>
        {on&&<Ionicons name="radio" size={20} color={p.action}/>}
        <T size={current||on?14:16} live heavy color={on?p.action:p.ink} style={{flex:1}}>{messages[state]}</T>
      </View>}
      {on&&!current&&<T size={18} color={p.soft}>{finding}</T>}
      {state==='denied'&&<Link id="manage-mic" icon="settings-outline" label={t('Android settings','एंड्रॉइड सेटिंग्स','ਐਂਡਰਾਇਡ ਸੈਟਿੰਗਾਂ')} action={()=>void Linking.openSettings().catch(()=>{})}/>}
      {!installed&&!pending&&<T size={14} color={p.soft}>{t('One download · 184 MB. Your voice stays on this phone.','एक बार 184 MB डाउनलोड। आवाज़ फ़ोन पर ही रहेगी।','ਇੱਕ ਵਾਰ 184 MB ਡਾਊਨਲੋਡ। ਆਵਾਜ਼ ਫ਼ੋਨ ਉੱਤੇ ਹੀ ਰਹੇਗੀ।')}</T>}
    </>;
  const find=<Item id="correct-live" icon="search-outline" label={search} onPress={manual}/>;
  return <View style={{flex:1}}>
    <Bar title={title} onBack={()=>{follow.stop();close()}}><Aa onPress={()=>{if(on||pending)stop();openAa()}}/></Bar>
    {on&&active&&<StayVisible/>}
    {lab&&<View accessible testID="lab-summary" accessibilityLabel={JSON.stringify(analysed.current)}>
      <T size={12} center>Evaluation · {analysed.current[0]}</T>
    </View>}
    {current?<View style={{flex:1}}>
      <View style={{paddingHorizontal:16,paddingVertical:6,gap:4}}>
        {status}
        <T size={14} heavy color={display==='held'||display==='manual'?p.soft:p.action}>
          {label} · {titleFor(current,lang)} · {positionLabel(current,lang)}
        </T>
      </View>
      <ReadingWindow s={s} current={current} display={display} focus={focus} choose={choose} browse={()=>{follow.browse();refresh()}}>
        <View style={{alignItems:'center',flexDirection:'row',justifyContent:'space-between',gap:8,flexWrap:'wrap'}}>
          <Link id="open-pinned" icon="book-outline" label={t('Open in Read','पाठ में खोलें','ਪਾਠ ਵਿੱਚ ਖੋਲ੍ਹੋ')} action={()=>{if(on||pending)stop();open(current)}}/>
          {!on&&(mode==='pinned'?<Link id="rejoin" label={rejoin} action={release}/>:
            <Link id="pin" label={pinLabel} action={()=>choose(current)}/>)}
        </View>
        {find}
      </ReadingWindow>
    </View>:<ScrollView contentContainerStyle={{paddingHorizontal:16,paddingVertical:on?6:16,gap:on?10:16}}>
      {!on&&<View style={{flexDirection:'row',gap:12,alignItems:'center'}}>
        <View style={{height:54,width:54,borderRadius:21,backgroundColor:p.mint,alignItems:'center',justifyContent:'center'}}>
          <Ionicons name={icon} color={p.action} size={28}/>
        </View>
        <View style={{flex:1,gap:3}}>
          <T size={14} color={p.action} heavy>{t('Private experiment','निजी प्रयोग','ਨਿੱਜੀ ਤਜਰਬਾ')}</T>
          <T heading size={20}>{prayer.title[lang]}</T>
        </View>
      </View>}
      {!on&&!pending&&<T size={16}>{details}</T>}
      {status}
      {find}
    </ScrollView>}
    {lab&&<>
      <View accessible testID="lab-timing" accessibilityLabel={JSON.stringify(stats.current)} style={{height:2}}/>
      <View accessible testID="lab-history" accessibilityLabel={JSON.stringify(history.current)} style={{height:2}}/>
      <View accessible testID="lab-position" accessibilityLabel={JSON.stringify([view.session,current?.index??-1,displayCode[display]])} style={{height:2}}/>
    </>}
    {audio&&!managed&&supported&&<View style={{padding:16,paddingTop:8,flexDirection:'row',alignItems:'center',gap:8}}>
      {on&&mode!=='auto'&&<View style={{maxWidth:'37%'}}><Link id="rejoin" label={rejoin} action={release}/></View>}
      {on&&mode!=='pinned'&&<Tool id="pin" label={pinLabel} icon="pin-outline" disabled={!current} onPress={()=>{if(current)choose(current)}}/>}
      <View style={{flex:1}}>
        {pending||on?<Button id="stop-live" icon="stop" label={t('Stop','रोकें','ਰੋਕੋ')+(on?' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'')} action={stop}/>:
          <Button id="listen" icon={installed?'mic-outline':'download-outline'} label={installed?listenLabel:download} action={listen}/>}
      </View>
      {on&&mode!=='browsing'&&<Tool id="search-live" label={search} icon="search-outline" onPress={manual}/>}
    </View>}
    {sheet==='search'&&<SearchSheet s={s} select={choose} close={()=>show(undefined)}/>}
    {sheet==='opt'&&<Sheet title={t('Listen privately','निजी रूप से सुनें','ਨਿੱਜੀ ਤੌਰ ਤੇ ਸੁਣੋ')} close={()=>show(undefined)}>
      <ScrollView contentContainerStyle={{padding:18,gap:12}}>
        <T>{t('Download the Punjabi model from Hugging Face over Wi-Fi. Tap Listen afterwards to grant microphone access. The model runs here. No audio or transcripts are saved or sent. Stop any time. Listening also ends if you leave or after one hour.',
          'वाई-फ़ाई से Hugging Face का पंजाबी मॉडल डाउनलोड करें। फिर सुनें पर टैप करके माइक्रोफ़ोन की अनुमति दें। आवाज़ या उसके शब्द न सहेजे जाते हैं न भेजे जाते हैं। कभी भी रोकें। बाहर जाने पर या एक घंटे बाद यह रुक जाएगा।',
          'ਵਾਈ-ਫਾਈ ਉੱਤੇ Hugging Face ਤੋਂ ਪੰਜਾਬੀ ਮਾਡਲ ਲਵੋ। ਫੇਰ ਸੁਣੋ ਦਬਾ ਕੇ ਮਾਈਕ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ। ਆਵਾਜ਼ ਜਾਂ ਸ਼ਬਦ ਕਿਤੇ ਨਹੀਂ ਭੇਜੇ ਜਾਂ ਸੰਭਾਲੇ ਜਾਂਦੇ। ਕਦੇ ਵੀ ਰੋਕੋ। ਬਾਹਰ ਜਾਣ ਜਾਂ ਇੱਕ ਘੰਟੇ ਬਾਅਦ ਇਹ ਰੁਕ ਜਾਵੇਗਾ।')}</T>
        <Button id="opt-live" label={installed?t('Allow','अनुमति दें','ਇਜਾਜ਼ਤ ਦਿਓ'):download+' · 184 MB'} icon={installed?'checkmark':'download-outline'} action={async()=>{
          if(await save({...s,privateAudio:true})){
            show(undefined);
            if(!installed)requestDownload(true);
          }
        }}/>
      </ScrollView>
    </Sheet>}
  </View>;
}
