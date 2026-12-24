import React,{useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react';
import {AppState,Linking,PermissionsAndroid,ScrollView,Share,View} from 'react-native';
import {useKeepAwake} from 'expo-keep-awake';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {State} from '../model';
import {angLabel,pageOf,positionLabel,titleFor,type Target} from '../reading';
import type {Open} from '../Library';
import {Bar,Aa,Link,type Save} from '../Controls';
import {Item,Sheet,Tool} from '../reader/controls';
import {SearchSheet} from '../reader/SearchSheet';
import {Button,T,useUI} from '../ui';
import {ensureAng} from '../../sources/pages';
import {lineById} from '../../sources/reader';
import {audio,type Pulse} from './native';
import {FollowSession,type LiveView} from './follow';
import {ReadingWindow} from './ReadingWindow';
import {cloudProvider} from './cloud';
import {releaseMatcher,sourceOf} from './sggs';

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
  const [sheet,show]=useState<'search'|'opt'|'review'>();
  const [verdicts,judge]=useState<Record<number,'right'|'wrong'|'unsure'>>({});
  const [cloudReady,offerCloud]=useState(false);
  const [page,setPage]=useState<{ang:number;state:'loading'|'ready'|'missing'}>();
  const stats=useRef<number[][]>([]);
  const history=useRef<number[][]>([]);
  const analysed=useRef([0,0,0,0,0]);
  const managed=s.stage==='child'||!!s.managed;
  const {on,status:state,seconds,current,display,mode,percent,supported,route,reconnecting,tentative}=view;
  const refresh=useCallback(()=>render(follow.view()),[follow]);
  const stop=()=>{follow.stop();refresh()};
  useLayoutEffect(()=>()=>{follow.clear();releaseMatcher()},[follow]);
  useLayoutEffect(()=>{
    follow.access(active,!managed&&!!(s.privateAudio||s.cloudAudio));
    if(active)ready(!!audio?.available());
    if(!active||managed){show(undefined);requestDownload(false)}
    refresh();
  },[follow,refresh,active,managed,s.privateAudio,s.cloudAudio]);
  // Cloud listening is offered only when this build can upload, a grant
  // provider exists and the server says the service is actually available.
  useEffect(()=>{
    const provider=cloudProvider();
    if(!active||managed||!audio?.listenCloud||!provider){offerCloud(false);return}
    let live=true;
    provider.available().then(ok=>{if(live)offerCloud(ok)},()=>{if(live)offerCloud(false)});
    return ()=>{live=false};
  },[active,managed]);
  useEffect(()=>{
    if(!afterConsent||!s.privateAudio)return;
    requestDownload(false);
    if(active&&!managed&&audio&&!audio.available()&&AppState.currentState==='active'){
      follow.download();refresh();
    }
  },[afterConsent,follow,refresh,active,managed,s.privateAudio]);
  // A matched SGGS line opens on its Ang. The Reader fetches and verifies the
  // page; until then the screen names the place but shows no guessed text.
  const ang=current&&pageOf(current.seq);
  useEffect(()=>{
    if(!ang)return;
    let live=true;
    if(lineById(current!.id)){setPage({ang,state:'ready'});return}
    setPage({ang,state:'loading'});
    ensureAng(ang).then(()=>{if(live){setPage({ang,state:lineById(current!.id)?'ready':'missing'})}},
      ()=>{if(live)setPage({ang,state:'missing'})});
    return ()=>{live=false};
  },[ang,current]);
  useEffect(()=>{
    const process=(pulse:Pulse)=>{
      if(pulse.session<0||pulse.session!==follow.view().session)return;
      const m=follow.pulse(pulse);
      const next=follow.view();
      if(lab&&m){
        // Numeric traces in the private, prerecorded build only. Keep the
        // recogniser result separate from the held or manually pinned line.
        const {value,millis}=pulse;
        stats.current.push([value,millis,m.index,m.state==='locked'?2:m.state==='tentative'?1:0,0,m.accepted??-1]);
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

  const useCloud=!!s.cloudAudio&&cloudReady&&!installed;
  const listen=async()=>{
    if(!audio||managed||!active||!supported||AppState.currentState!=='active')return;
    if(!s.privateAudio&&!s.cloudAudio){show('opt');return}
    if(!useCloud&&!audio.available()){
      if(s.privateAudio){follow.download();refresh()}else show('opt');
      return;
    }
    const ticket=follow.ask();
    if(ticket===undefined)return;
    refresh();
    let allowed=false;
    try{
      allowed=lab||await PermissionsAndroid.check(mic)||
        await PermissionsAndroid.request(mic)===PermissionsAndroid.RESULTS.GRANTED;
    }catch{/* Permission remains off. */}
    let grant;
    if(allowed&&useCloud){
      try{grant=await cloudProvider()?.grant()}catch{/* No grant, no cloud session. */}
      if(!grant){follow.permit(ticket,true,false);refresh();return}
    }
    if(follow.permit(ticket,allowed,AppState.currentState==='active',grant)){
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
  const finding=t('Listening anywhere in Sri Guru Granth Sahib Ji…','श्री गुरु ग्रंथ साहिब जी में कहीं भी सुन रहे हैं…','ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਕਿਤੇ ਵੀ ਸੁਣ ਰਹੇ ਹਾਂ…');

  const pending=state==='preparing'||state==='downloading'||state==='asking';
  const icon=on?'radio':pending?'time-outline':'mic-outline';
  const messages:Partial<Record<LiveView['status'],string>>={
    listening:route==='cloud'?t('Listening · speech service','सुन रहे हैं · आवाज़ सेवा','ਸੁਣ ਰਹੇ ਹਾਂ · ਆਵਾਜ਼ ਸੇਵਾ'):
      t('Listening on this device','फ़ोन पर सुन रहे हैं','ਫ਼ੋਨ ਉੱਤੇ ਸੁਣ ਰਹੇ ਹਾਂ'),
    stopped:t('Listening stopped','सुनना बंद है','ਸੁਣਨਾ ਬੰਦ ਹੈ'),
    ended:t('Listening ended','सुनना बंद हुआ','ਸੁਣਨਾ ਬੰਦ ਹੋ ਗਿਆ'),
    interrupted:t('Listening paused','सुनना रुका है','ਸੁਣਨਾ ਰੁਕਿਆ ਹੈ'),
    limit:t('Listening through the speech service is used up for this month. You can still search and read.',
      'इस महीने आवाज़ सेवा से सुनना पूरा हो गया। आप फिर भी खोजकर पढ़ सकते हैं।','ਇਸ ਮਹੀਨੇ ਆਵਾਜ਼ ਸੇਵਾ ਨਾਲ ਸੁਣਨਾ ਪੂਰਾ ਹੋ ਗਿਆ। ਤੁਸੀਂ ਫਿਰ ਵੀ ਲੱਭ ਕੇ ਪੜ੍ਹ ਸਕਦੇ ਹੋ।'),
    refused:t('Listening through the speech service is off for this profile.','इस प्रोफ़ाइल के लिए आवाज़ सेवा बंद है।','ਇਸ ਪ੍ਰੋਫ਼ਾਈਲ ਲਈ ਆਵਾਜ਼ ਸੇਵਾ ਬੰਦ ਹੈ।'),
    denied:t('Microphone access is off. You can still find a line by hand.','माइक्रोफ़ोन बंद है। आप ख़ुद पंक्ति खोज सकते हैं।','ਮਾਈਕ ਬੰਦ ਹੈ। ਆਪ ਪੰਕਤੀ ਲੱਭ ਸਕਦੇ ਹੋ।'),
    ready:t('Ready. Tap Listen to begin.','तैयार है। सुनें दबाएँ।','ਤਿਆਰ ਹੈ। ਸੁਣੋ ਦਬਾਓ।'),
    unsupported:t('This phone can’t run the speech model.','इस फ़ोन पर आवाज़ का मॉडल नहीं चल सकता।','ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਆਵਾਜ਼ ਦਾ ਮਾਡਲ ਨਹੀਂ ਚੱਲ ਸਕਦਾ।'),
    downloadFailed:t('Download interrupted. Check storage and Wi-Fi, then try again.','डाउनलोड रुक गया। जगह और वाई-फ़ाई जाँचें।','ਡਾਊਨਲੋਡ ਰੁਕ ਗਿਆ। ਥਾਂ ਤੇ ਵਾਈ-ਫਾਈ ਵੇਖੋ।'),
    downloading:t('Downloading','डाउनलोड','ਡਾਊਨਲੋਡ')+' · '+percent+'%',
    preparing:t('Preparing to listen…','सुनने की तैयारी…','ਸੁਣਨ ਦੀ ਤਿਆਰੀ…'),
    asking:t('Waiting for permission','अनुमति का इंतज़ार','ਇਜਾਜ਼ਤ ਦੀ ਉਡੀਕ')
  };
  const details=t('Start anywhere in Sri Guru Granth Sahib Ji, spoken or sung. A place opens only after several lines agree, and a refrain shared by many shabads waits for the next line. Check it before you follow. Recognition is experimental.',
    'श्री गुरु ग्रंथ साहिब जी में कहीं से भी शुरू करें, पाठ या कीर्तन। कई पंक्तियों के मेल के बाद ही जगह खुलती है। कई शबदों में आने वाली पंक्ति अगली पंक्ति तक रुकती है। पहले जाँचें। पहचान प्रायोगिक है।',
    'ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਕਿਤੋਂ ਵੀ ਸ਼ੁਰੂ ਕਰੋ, ਪਾਠ ਜਾਂ ਕੀਰਤਨ। ਕਈ ਪੰਕਤੀਆਂ ਦੇ ਮੇਲ ਤੋਂ ਬਾਅਦ ਹੀ ਥਾਂ ਖੁੱਲ੍ਹਦੀ ਹੈ। ਕਈ ਸ਼ਬਦਾਂ ਵਿੱਚ ਆਉਣ ਵਾਲੀ ਪੰਕਤੀ ਅਗਲੀ ਪੰਕਤੀ ਤੱਕ ਉਡੀਕਦੀ ਹੈ। ਪਹਿਲਾਂ ਵੇਖੋ। ਪਛਾਣ ਤਜਰਬਾ ਹੈ।');
  const pinLabel=t('Pin this line','पंक्ति पिन करें','ਪੰਕਤੀ ਪਿੰਨ ਕਰੋ');

  const rejoin=on?t('Follow again','फिर साथ पढ़ें','ਫੇਰ ਨਾਲ ਪੜ੍ਹੋ'):t('Release pin','पिन हटाएँ','ਪਿੰਨ ਹਟਾਓ');
  const search=on?t('Stop and search','रोकें और खोजें','ਰੋਕ ਕੇ ਲੱਭੋ'):t('Find a line by hand','ख़ुद पंक्ति खोजें','ਆਪ ਪੰਕਤੀ ਲੱਭੋ');
  const label={
    match:t('Following','साथ पढ़ रहे हैं','ਨਾਲ ਪੜ੍ਹ ਰਹੇ ਹਾਂ'),
    held:t('Last matched','पिछला मेल','ਪਿਛਲਾ ਮੇਲ'),
    manual:t('Your place','आपकी जगह','ਤੁਹਾਡੀ ਥਾਂ'),
    pinned:t('Pinned','चुनी पंक्ति','ਚੁਣੀ ਪੰਕਤੀ'),
    browsing:t('Browsing','ख़ुद पढ़ रहे हैं','ਆਪ ਪੜ੍ਹ ਰਹੇ ਹੋ'),
    empty:''
  }[display];
  const source=current&&page?.state!=='loading'?sourceOf(lineById(current.id),lang):undefined;
  const where=current&&[label,source?.raag??titleFor(current,lang),source?.author,positionLabel(current,lang)].filter(Boolean).join(' · ');
  const status=managed?
    <T>{t('Listening is off for younger readers. Search and pin a line below.','बच्चों के लिए सुनना बंद है। नीचे पंक्ति खोजकर चुनें।','ਬੱਚਿਆਂ ਲਈ ਸੁਣਨਾ ਬੰਦ ਹੈ। ਹੇਠੋਂ ਪੰਕਤੀ ਲੱਭੋ।')}</T>:
    !audio?<T color={p.error}>{messages.unsupported}</T>:
    !supported?<T size={14} color={p.soft}>{t('Listening follows Sri Guru Granth Sahib Ji. Read this prayer by hand.','सुनना श्री गुरु ग्रंथ साहिब जी के साथ चलता है। यह पाठ ख़ुद पढ़ें।','ਸੁਣਨਾ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਨਾਲ ਚੱਲਦਾ ਹੈ। ਇਹ ਪਾਠ ਆਪ ਪੜ੍ਹੋ।')}</T>:
    <>
      {messages[state]&&<View style={{flexDirection:'row',gap:8,alignItems:'center'}}>
        {on&&<Ionicons name={reconnecting?'cloud-offline-outline':'radio'} size={20} color={reconnecting?p.soft:p.action}/>}
        <T size={current||on?14:16} live heavy color={on&&!reconnecting?p.action:p.ink} style={{flex:1}}>
          {reconnecting?t('Reconnecting… the text stays here','फिर से जुड़ रहे हैं… पाठ यहीं रहेगा','ਮੁੜ ਜੁੜ ਰਹੇ ਹਾਂ… ਪਾਠ ਇੱਥੇ ਹੀ ਰਹੇਗਾ'):messages[state]}
        </T>
      </View>}
      {on&&!current&&<T size={18} color={p.soft}>{finding}</T>}
      {on&&!current&&tentative&&<T size={14} color={p.soft} live>
        {t('Possible place','संभावित जगह','ਸੰਭਾਵੀ ਥਾਂ')+' · '+(pageOf(tentative.seq)?angLabel(pageOf(tentative.seq)!,lang):positionLabel(tentative,lang))+' · '+
          t('checking','जाँच रहे हैं','ਜਾਂਚ ਰਹੇ ਹਾਂ')}
      </T>}
      {state==='denied'&&<Link id="manage-mic" icon="settings-outline" label={t('Android settings','एंड्रॉइड सेटिंग्स','ਐਂਡਰਾਇਡ ਸੈਟਿੰਗਾਂ')} action={()=>void Linking.openSettings().catch(()=>{})}/>}
      {!installed&&!useCloud&&!pending&&<T size={14} color={p.soft}>{t('One download · 184 MB. Your voice stays on this phone.','एक बार 184 MB डाउनलोड। आवाज़ फ़ोन पर ही रहेगी।','ਇੱਕ ਵਾਰ 184 MB ਡਾਊਨਲੋਡ। ਆਵਾਜ਼ ਫ਼ੋਨ ਉੱਤੇ ਹੀ ਰਹੇਗੀ।')}</T>}
    </>;
  const find=<Item id="correct-live" icon="search-outline" label={search} onPress={manual}/>;
  const report=follow.report();
  const review=!on&&!pending&&!managed&&report.moments.length>0&&
    <Item id="review-live" icon="checkmark-done-outline" label={t('Help test: check this session','परीक्षण में मदद: यह सत्र जाँचें','ਟੈਸਟ ਵਿੱਚ ਮਦਦ: ਇਹ ਸੈਸ਼ਨ ਜਾਂਚੋ')}
      onPress={()=>{judge({});show('review')}}/>;
  const reading=current&&(page?.state==='loading'||page?.state==='missing')&&page.ang===ang?
    <View style={{padding:16,gap:8}}>
      <T size={16}>{page.state==='loading'?t('Opening','खोल रहे हैं','ਖੋਲ੍ਹ ਰਹੇ ਹਾਂ')+' '+angLabel(page.ang,lang)+'…':
        t('This Ang isn’t on the phone yet. Connect to the internet to show the text.','यह अंग अभी फ़ोन पर नहीं है। पाठ दिखाने के लिए इंटरनेट से जुड़ें।','ਇਹ ਅੰਗ ਹਾਲੇ ਫ਼ੋਨ ਉੱਤੇ ਨਹੀਂ ਹੈ। ਪਾਠ ਵੇਖਣ ਲਈ ਇੰਟਰਨੈੱਟ ਨਾਲ ਜੁੜੋ।')}</T>
      {find}
    </View>:null;
  return <View style={{flex:1}}>
    <Bar title={title} onBack={()=>{follow.stop();close()}}><Aa onPress={()=>{if(on||pending)stop();openAa()}}/></Bar>
    {on&&active&&<StayVisible/>}
    {lab&&<View accessible testID="lab-summary" accessibilityLabel={JSON.stringify(analysed.current)}>
      <T size={12} center>Evaluation · {analysed.current[0]}</T>
    </View>}
    {current?<View style={{flex:1}}>
      <View style={{paddingHorizontal:16,paddingVertical:6,gap:4}}>
        {status}
        <T size={14} heavy color={display==='held'||display==='manual'||reconnecting?p.soft:p.action}>{where}</T>
      </View>
      {reading??<ReadingWindow s={s} current={current} display={reconnecting&&display==='match'?'held':display} focus={focus} choose={choose} browse={()=>{follow.browse();refresh()}}>
        <View style={{alignItems:'center',flexDirection:'row',justifyContent:'space-between',gap:8,flexWrap:'wrap'}}>
          <Link id="open-pinned" icon="book-outline" label={t('Open in Read','पाठ में खोलें','ਪਾਠ ਵਿੱਚ ਖੋਲ੍ਹੋ')} action={()=>{if(on||pending)stop();open(current)}}/>
          {!on&&(mode==='pinned'?<Link id="rejoin" label={rejoin} action={release}/>:
            <Link id="pin" label={pinLabel} action={()=>choose(current)}/>)}
        </View>
        {find}
        {review}
      </ReadingWindow>}
    </View>:<ScrollView contentContainerStyle={{paddingHorizontal:16,paddingVertical:on?6:16,gap:on?10:16}}>
      {!on&&<View style={{flexDirection:'row',gap:12,alignItems:'center'}}>
        <View style={{height:54,width:54,borderRadius:21,backgroundColor:p.mint,alignItems:'center',justifyContent:'center'}}>
          <Ionicons name={icon} color={p.action} size={28}/>
        </View>
        <View style={{flex:1,gap:3}}>
          <T size={14} color={p.action} heavy>{t('Private experiment','निजी प्रयोग','ਨਿੱਜੀ ਤਜਰਬਾ')}</T>
          <T heading size={20}>{t('Sri Guru Granth Sahib Ji','श्री गुरु ग्रंथ साहिब जी','ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ')}</T>
        </View>
      </View>}
      {!on&&!pending&&<T size={16}>{details}</T>}
      {status}
      {find}
      {review}
    </ScrollView>}
    {lab&&<>
      <View accessible testID="lab-timing" accessibilityLabel={JSON.stringify(stats.current)} style={{height:2}}/>
      <View accessible testID="lab-history" accessibilityLabel={JSON.stringify(history.current)} style={{height:2}}/>
      <View accessible testID="lab-position" accessibilityLabel={JSON.stringify([view.session,current?.index??-1,displayCode[display],current?.id??''])} style={{height:2}}/>
    </>}
    {audio&&!managed&&supported&&<View style={{padding:16,paddingTop:8,flexDirection:'row',alignItems:'center',gap:8}}>
      {on&&mode!=='auto'&&<View style={{maxWidth:'37%'}}><Link id="rejoin" label={rejoin} action={release}/></View>}
      {on&&mode!=='pinned'&&<Tool id="pin" label={pinLabel} icon="pin-outline" disabled={!current} onPress={()=>{if(current)choose(current)}}/>}
      <View style={{flex:1}}>
        {pending||on?<Button id="stop-live" icon="stop" label={t('Stop','रोकें','ਰੋਕੋ')+(on?' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'')} action={stop}/>:
          <Button id="listen" icon={installed||useCloud?'mic-outline':'download-outline'} label={installed||useCloud||!s.privateAudio?listenLabel:download} action={listen}/>}
      </View>
      {on&&mode!=='browsing'&&<Tool id="search-live" label={search} icon="search-outline" onPress={manual}/>}
    </View>}
    {sheet==='search'&&<SearchSheet s={s} select={choose} close={()=>show(undefined)}/>}
    {sheet==='review'&&<Sheet title={t('Check this session','यह सत्र जाँचें','ਇਹ ਸੈਸ਼ਨ ਜਾਂਚੋ')} close={()=>show(undefined)}>
      <ScrollView contentContainerStyle={{padding:18,gap:12}}>
        <T>{t('Were these places right? Sharing sends only line IDs, times and your answers through the app you choose. No audio or words.',
          'क्या ये जगहें सही थीं? साझा करने पर केवल पंक्ति ID, समय और आपके उत्तर जाते हैं। आवाज़ या शब्द नहीं।',
          'ਕੀ ਇਹ ਥਾਵਾਂ ਸਹੀ ਸਨ? ਸਾਂਝਾ ਕਰਨ ਨਾਲ ਸਿਰਫ਼ ਪੰਕਤੀ ID, ਸਮਾਂ ਤੇ ਤੁਹਾਡੇ ਜਵਾਬ ਜਾਂਦੇ ਹਨ। ਆਵਾਜ਼ ਜਾਂ ਸ਼ਬਦ ਨਹੀਂ।')}</T>
        {report.moments.map((m,i)=>{
          const line=lineById(m.id);
          const when=Math.floor(m.at/60)+':'+String(Math.floor(m.at%60)).padStart(2,'0');
          const where=[line?.ang?angLabel(line.ang,lang):m.id,sourceOf(line,lang)?.raag].filter(Boolean).join(' · ');
          return <View key={i} style={{gap:6}}>
            <T size={15} heavy>{when+' · '+where+(m.kind==='pin'?' · '+t('your pin','आपका पिन','ਤੁਹਾਡਾ ਪਿੰਨ'):'')}</T>
            <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
              {(['right','wrong','unsure'] as const).map(v=><Tool key={v} id={'verdict-'+i+'-'+v} chosen={verdicts[i]===v}
                label={v==='right'?t('Right','सही','ਸਹੀ'):v==='wrong'?t('Wrong','ग़लत','ਗ਼ਲਤ'):t('Not sure','पता नहीं','ਪਤਾ ਨਹੀਂ')}
                icon={v==='right'?'checkmark':v==='wrong'?'close':'help'} onPress={()=>judge(x=>({...x,[i]:v}))}/>)}
            </View>
          </View>;
        })}
        <Button id="share-review" icon="share-outline" label={t('Share numbers','संख्याएँ साझा करें','ਅੰਕੜੇ ਸਾਂਝੇ ਕਰੋ')} action={()=>{
          void Share.share({message:JSON.stringify({...report,verdicts:report.moments.map((_,i)=>verdicts[i]??null),
            stage:s.stage,locale:lang})}).catch(()=>{});
        }}/>
      </ScrollView>
    </Sheet>}
    {sheet==='opt'&&<Sheet title={t('Listen and follow','सुनें और साथ पढ़ें','ਸੁਣੋ ਤੇ ਨਾਲ ਪੜ੍ਹੋ')} close={()=>show(undefined)}>
      <ScrollView contentContainerStyle={{padding:18,gap:12}}>
        <T>{t('While you choose Listen, the microphone hears the room and the app looks for the matching line in Sri Guru Granth Sahib Ji. It shows only the verified text, never a guess of the words. Listening stops when you tap Stop, leave this screen or after one hour.',
          'सुनें चुनने पर माइक्रोफ़ोन कमरे की आवाज़ सुनता है और ऐप श्री गुरु ग्रंथ साहिब जी में मिलती पंक्ति खोजता है। यह केवल प्रमाणित पाठ दिखाता है, शब्दों का अनुमान नहीं। रोकें दबाने, यह स्क्रीन छोड़ने या एक घंटे बाद सुनना बंद हो जाता है।',
          'ਸੁਣੋ ਚੁਣਨ ਉੱਤੇ ਮਾਈਕ ਕਮਰੇ ਦੀ ਆਵਾਜ਼ ਸੁਣਦਾ ਹੈ ਤੇ ਐਪ ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਵਿੱਚ ਮਿਲਦੀ ਪੰਕਤੀ ਲੱਭਦੀ ਹੈ। ਇਹ ਸਿਰਫ਼ ਪ੍ਰਮਾਣਿਤ ਪਾਠ ਵਿਖਾਉਂਦੀ ਹੈ, ਸ਼ਬਦਾਂ ਦਾ ਅੰਦਾਜ਼ਾ ਨਹੀਂ। ਰੋਕੋ ਦਬਾਉਣ, ਇਹ ਸਕਰੀਨ ਛੱਡਣ ਜਾਂ ਇੱਕ ਘੰਟੇ ਬਾਅਦ ਸੁਣਨਾ ਬੰਦ ਹੋ ਜਾਂਦਾ ਹੈ।')}</T>
        <T size={15} heavy>{t('On this phone','इसी फ़ोन पर','ਇਸੇ ਫ਼ੋਨ ਉੱਤੇ')}</T>
        <T size={15}>{t('Download the Punjabi model (184 MB) from Hugging Face over Wi-Fi. Audio and recognised words stay on the phone and are never saved.',
          'वाई-फ़ाई से Hugging Face का पंजाबी मॉडल (184 MB) डाउनलोड करें। आवाज़ और पहचाने शब्द फ़ोन पर ही रहते हैं और सहेजे नहीं जाते।',
          'ਵਾਈ-ਫਾਈ ਉੱਤੇ Hugging Face ਤੋਂ ਪੰਜਾਬੀ ਮਾਡਲ (184 MB) ਲਵੋ। ਆਵਾਜ਼ ਤੇ ਪਛਾਣੇ ਸ਼ਬਦ ਫ਼ੋਨ ਉੱਤੇ ਹੀ ਰਹਿੰਦੇ ਹਨ ਤੇ ਸੰਭਾਲੇ ਨਹੀਂ ਜਾਂਦੇ।')}</T>
        <Button id="opt-live" label={installed?t('Allow on this phone','इस फ़ोन पर अनुमति दें','ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਇਜਾਜ਼ਤ ਦਿਓ'):download+' · 184 MB'} icon={installed?'checkmark':'download-outline'} action={async()=>{
          if(await save({...s,privateAudio:true})){
            show(undefined);
            if(!installed)requestDownload(true);
          }
        }}/>
        {cloudReady&&<>
          <T size={15} heavy>{t('Without a download','बिना डाउनलोड','ਬਿਨਾਂ ਡਾਊਨਲੋਡ')}</T>
          <T size={15}>{t('Send audio in short pieces to the SoulStride speech service (Amazon Transcribe, Sydney) only while you listen. SoulStride does not save audio or words. Uses mobile data and this month’s shared allowance.',
            'सुनते समय ही आवाज़ छोटे टुकड़ों में SoulStride आवाज़ सेवा (Amazon Transcribe, सिडनी) को भेजें। SoulStride आवाज़ या शब्द नहीं सहेजता। मोबाइल डेटा और इस महीने की साझा सीमा लगती है।',
            'ਸੁਣਨ ਵੇਲੇ ਹੀ ਆਵਾਜ਼ ਛੋਟੇ ਟੁਕੜਿਆਂ ਵਿੱਚ SoulStride ਆਵਾਜ਼ ਸੇਵਾ (Amazon Transcribe, ਸਿਡਨੀ) ਨੂੰ ਭੇਜੋ। SoulStride ਆਵਾਜ਼ ਜਾਂ ਸ਼ਬਦ ਨਹੀਂ ਸੰਭਾਲਦਾ। ਮੋਬਾਈਲ ਡਾਟਾ ਤੇ ਇਸ ਮਹੀਨੇ ਦੀ ਸਾਂਝੀ ਹੱਦ ਲੱਗਦੀ ਹੈ।')}</T>
          <Button id="opt-cloud" secondary label={t('Allow the speech service','आवाज़ सेवा की अनुमति दें','ਆਵਾਜ਼ ਸੇਵਾ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ')} icon="cloud-outline" action={async()=>{
            if(await save({...s,cloudAudio:true}))show(undefined);
          }}/>
        </>}
      </ScrollView>
    </Sheet>}
  </View>;
}
