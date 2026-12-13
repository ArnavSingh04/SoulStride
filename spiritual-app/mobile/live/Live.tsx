import React,{useCallback,useEffect,useRef,useState} from 'react';
import {AppState,Linking,PermissionsAndroid,ScrollView,View} from 'react-native';
import {useKeepAwake} from 'expo-keep-awake';
import Ionicons from '@expo/vector-icons/Ionicons';
import {corpus} from '../../sources';
import {lineById} from '../../sources/reader';
import type {State} from '../model';
import {occurrence,positionLabel,titleFor,type Target} from '../reading';
import type {Open} from '../Library';
import {Bar,Aa,Layers,Link,type Save} from '../Controls';
import {Item,Sheet,Tool} from '../reader/controls';
import {SearchSheet} from '../reader/SearchSheet';
import {Button,T,useUI} from '../ui';
import {Alignment} from './alignment';
import {audio,type Pulse,type AudioStatus} from './native';

type Status=AudioStatus|'denied'|'idle'|'asking';
type Props={s:State;save:Save;open:Open;openAa:()=>void;close:()=>void;active:boolean};
const prayer=corpus.prayers[0];
const mic=PermissionsAndroid.PERMISSIONS.RECORD_AUDIO;
const lab=audio?.lab()===true;

function StayVisible(){
  useKeepAwake('listening',{suppressDeactivateWarnings:true});
  return null;
}
export function Live({s,save,open,openAa,close,active}:Props){
  const {t,p,lang}=useUI();
  const [state,set]=useState<Status>('idle');
  const [percent,progress]=useState(0);
  const [installed,ready]=useState(()=>!!audio?.available());
  const [sheet,show]=useState<'search'|'opt'>();
  const [possible,suggest]=useState<{index:number;at:number;past:boolean}>();
  const [pinned,pin]=useState<Target>();
  const [seconds,tick]=useState(0);
  const session=useRef(-1);
  const visible=useRef(active);
  const generation=useRef(0);
  const aligner=useRef<Alignment|undefined>(undefined);
  const stats=useRef<number[][]>([]);
  const analysed=useRef([0,0,0,0,0]);
  const scroll=useRef<ScrollView>(null);
  const managed=s.stage==='child'||!!s.managed;
  const stop=useCallback(()=>{
    generation.current++;
    session.current=-1;
    audio?.stop();
    aligner.current=undefined;
  },[]);
  const end=useCallback((status:Status='idle')=>{
    stop();set(status);suggest(undefined);tick(0);
  },[stop]);
  useEffect(()=>{
    visible.current=active;
    if(!active||managed)end();
    if(active)ready(!!audio?.available());
  },[active,managed,end]);
  useEffect(()=>{
    const process=(pulse:Pulse)=>{
      if(!visible.current||pulse.session!==session.current)return;
      const {status,value,cue,millis}=pulse;
      if(status==='cue'){
        const m=aligner.current?.match(cue,value);
        if(lab&&m){
          // Only the test build can supply metrics. Keep a small numeric ring
          // for ADB collection, never a microphone buffer or recognized text.
          stats.current.push([value,millis,m.index,Math.round(m.score*100),Math.round(m.margin*100),m.accepted??-1]);
          if(stats.current.length>90)stats.current.shift();
          const [count,hits,total,,peak]=analysed.current;
          analysed.current=[count+1,hits+Number(m.accepted!==undefined),total+millis,value,Math.max(peak,millis)];
        }
        // Keep the last line briefly for orientation, explicitly marked as
        // past. A weak window can never move the highlight to a different line.
        if(m?.accepted!==undefined)suggest({index:m.accepted,at:value,past:false});
        else suggest(last=>last&&value-last.at<=2000?{...last,past:true}:undefined);
        tick(Math.floor(value/1000));
        return;
      }
      if(status==='downloading')progress(value);
      if(status==='ready')ready(true);
      if(status==='listening')tick(0);
      if(status==='ended'||status==='interrupted'||status==='unsupported'||status==='ready'||status==='downloadFailed'){
        session.current=-1;aligner.current=undefined;suggest(undefined);
      }
      if(status==='downloadFailed'||status==='interrupted')ready(!!audio?.available());
      set(status);
    };
    const updates=audio?.addListener('update',process);
    const app=AppState.addEventListener('change',value=>{
      if(value!=='active'&&session.current!==-1)end('interrupted');
    });
    return ()=>{app.remove();updates?.remove();stop()};
  },[stop,end]);
  const listen=async()=>{
    if(!audio||managed||!visible.current)return;
    if(!s.privateAudio){show('opt');return}
    if(!audio.available()){
      set('downloading');progress(0);session.current=audio.download();return;
    }
    const seq=++generation.current;
    set('asking');
    try{
      const allowed=lab||await PermissionsAndroid.check(mic)||
        await PermissionsAndroid.request(mic)===PermissionsAndroid.RESULTS.GRANTED;
      if(seq!==generation.current||!visible.current)return;
      if(AppState.currentState!=='active'){end('interrupted');return}
      if(!allowed){set('denied');return}
      aligner.current=new Alignment(prayer.lineIds.map(id=>lineById(id)!.original));
      if(pinned?.seq===prayer.id)aligner.current.reset(pinned.index);
      suggest(undefined);stats.current=[];analysed.current=[0,0,0,0,0];tick(0);set('preparing');session.current=audio.listen();
    }catch{end('interrupted')}
  };
  const choose=(where:Target)=>{
    show(undefined);
    pin({...where,live:true});suggest(undefined);
    aligner.current?.reset(where.seq===prayer.id?where.index:-1);
  };
  const match=possible!==undefined?occurrence(prayer.id,possible.index,true):undefined;
  const past=!pinned&&!!possible?.past;
  const current=pinned??match;
  const reading=current&&lineById(current.id);
  const manual=()=>{end();show('search')};
  const listenLabel=t('Listen','सुनें','ਸੁਣੋ');
  const title=t('Follow Live','साथ पढ़ें','ਨਾਲ ਪੜ੍ਹੋ');
  const download=t('Download speech model','आवाज़ का मॉडल डाउनलोड करें','ਆਵਾਜ਼ ਦਾ ਮਾਡਲ ਡਾਊਨਲੋਡ ਕਰੋ');
  const finding=t('Finding your place…','पंक्ति खोज रहे हैं…','ਪੰਕਤੀ ਲੱਭ ਰਹੇ ਹਾਂ…');
  const on=state==='listening';
  useEffect(()=>{
    if(on&&!pinned)scroll.current?.scrollTo({y:0,animated:false});
  },[on,possible?.index,pinned]);
  const pending=state==='preparing'||state==='downloading'||state==='asking';
  const icon=on?'radio':pending?'time-outline':'mic-outline';
  const messages:Partial<Record<Status,string>>={
    listening:t('Listening on this device','फ़ोन पर सुन रहे हैं','ਫ਼ੋਨ ਉੱਤੇ ਸੁਣ ਰਹੇ ਹਾਂ'),
    ended:t('Listening ended','सुनना बंद हुआ','ਸੁਣਨਾ ਬੰਦ ਹੋ ਗਿਆ'),
    interrupted:t('Listening paused. Check your microphone and try again.','सुनना रुक गया। माइक्रोफ़ोन जाँचकर फिर कोशिश करें।','ਸੁਣਨਾ ਰੁਕ ਗਿਆ। ਮਾਈਕ ਵੇਖ ਕੇ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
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
  const rejoin=t('Release pin','पिन हटाएँ','ਪਿੰਨ ਹਟਾਓ');
  const release=()=>{pin(undefined);suggest(undefined);aligner.current?.reset()};
  const openPrivacy=()=>{
    if(!managed&&!s.privateAudio)show('opt');else void listen();
  };
  return <View style={{flex:1}}>
    <Bar title={title} onBack={()=>{stop();close()}}><Aa onPress={()=>{end();openAa()}}/></Bar>
    {on&&active&&<StayVisible/>}
    {lab&&<View accessible testID="lab-summary" accessibilityLabel={JSON.stringify(analysed.current)}>
      <T size={12} center>Evaluation · {analysed.current[0]}</T>
    </View>}
    <ScrollView ref={scroll} contentContainerStyle={{paddingHorizontal:16,paddingVertical:on?6:16,gap:on?10:16}}>
      {!on&&!current&&<View style={{flexDirection:'row',gap:12,alignItems:'center'}}>
        <View style={{height:54,width:54,borderRadius:21,backgroundColor:on?p.warm:p.mint,alignItems:'center',justifyContent:'center'}}>
          <Ionicons name={icon} color={on?p.deep:p.action} size={28}/>
        </View>
        <View style={{flex:1,gap:3}}>
          <T size={14} color={p.action} heavy>{t('Private experiment','निजी प्रयोग','ਨਿੱਜੀ ਤਜਰਬਾ')}</T>
          <T heading size={20}>{prayer.title[lang]}</T>
        </View>
      </View>}
      {!on&&!pending&&!current&&<T size={16}>{details}</T>}
      {managed?<T>{t('Listening is off for younger readers. Search and pin a line below.','बच्चों के लिए सुनना बंद है। नीचे पंक्ति खोजकर चुनें।','ਬੱਚਿਆਂ ਲਈ ਸੁਣਨਾ ਬੰਦ ਹੈ। ਹੇਠੋਂ ਪੰਕਤੀ ਲੱਭੋ।')}</T>:
        !audio?<T color={p.error}>{messages.unsupported}</T>:
        <>
          {messages[state]&&<View style={{flexDirection:'row',gap:8,alignItems:'center'}}>
            {on&&<Ionicons name="radio" size={20} color={p.action}/>}
            <T size={on?14:16} live heavy color={on?p.action:p.ink} style={{flex:1}}>{messages[state]}</T>
          </View>}
          {on&&(!current||past)&&<T size={18} color={p.soft}>{finding}</T>}
          {state==='denied'&&<Link id="manage-mic" icon="settings-outline" label={t('Android settings','एंड्रॉइड सेटिंग्स','ਐਂਡਰਾਇਡ ਸੈਟਿੰਗਾਂ')} action={()=>void Linking.openSettings().catch(()=>{})}/>}
          {!installed&&!pending&&<T size={14} color={p.soft}>{t('One download · 184 MB. Your voice stays on this phone.','एक बार 184 MB डाउनलोड। आवाज़ फ़ोन पर ही रहेगी।','ਇੱਕ ਵਾਰ 184 MB ਡਾਊਨਲੋਡ। ਆਵਾਜ਼ ਫ਼ੋਨ ਉੱਤੇ ਹੀ ਰਹੇਗੀ।')}</T>}
        </>}
      {current&&reading&&<View style={{gap:12}}>
        <T size={14} heavy color={past?p.soft:p.action}>{pinned?t('Pinned','चुनी पंक्ति','ਚੁਣੀ ਪੰਕਤੀ'):
          past?t('Last suggestion','पिछला सुझाव','ਪਿਛਲਾ ਸੁਝਾਅ'):t('Possible match','संभावित मेल','ਸੰਭਾਵੀ ਮੇਲ')} · {titleFor(current,lang)} · {positionLabel(current,lang)}</T>
        <View testID={past?'previous-suggestion':'matched-line'} style={{padding:14,borderRadius:14,backgroundColor:past?p.card:p.mint}}>
          <Layers s={s} line={reading}/>
        </View>
        <View style={{alignItems:'center',flexDirection:'row',justifyContent:'space-between',gap:8,flexWrap:'wrap'}}>
          <Link id="open-pinned" icon="book-outline" label={t('Open in Read','पाठ में खोलें','ਪਾਠ ਵਿੱਚ ਖੋਲ੍ਹੋ')} action={()=>{end();open(current)}}/>
          {!on&&(pinned?<Link id="rejoin" label={rejoin} action={release}/>:
            <Link id="pin" label={pinLabel} action={()=>choose(current)}/>)}
        </View>
        {[1,-1].map(i=>{
          const at=occurrence(current.seq,current.index+i);
          const line=at&&lineById(at.id);
          return line?<View key={i} style={{gap:4}}>
            <T size={13} color={p.soft} heavy>{i===1?t('Next line','अगली पंक्ति','ਅਗਲੀ ਪੰਕਤੀ'):t('Previous line','पिछली पंक्ति','ਪਿਛਲੀ ਪੰਕਤੀ')}</T>
            <Layers s={s} line={line}/>
          </View>:null;
        })}
      </View>}
      <Item id="correct-live" icon="search-outline" label={t('Find a line by hand','ख़ुद पंक्ति खोजें','ਆਪ ਪੰਕਤੀ ਲੱਭੋ')} onPress={manual}/>
    </ScrollView>
    {lab&&<View accessible testID="lab-timing" accessibilityLabel={JSON.stringify(stats.current)} style={{height:4}}/>}
    {audio&&!managed&&<View style={{padding:16,paddingTop:8,flexDirection:'row',alignItems:'center',gap:8}}>
      {on&&(pinned?<Tool id="rejoin" label={rejoin} icon="play-skip-forward" onPress={release}/>:
        <Tool id="pin" label={pinLabel} icon="pin-outline" disabled={!current} onPress={()=>{if(current)choose(current)}}/>)}
      <View style={{flex:1}}>
      {(pending||on)?<Button id="stop-live" icon="stop" label={t('Stop','रोकें','ਰੋਕੋ')+(on?' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'')} action={()=>end()}/>:
        <Button id="listen" icon={installed?'mic-outline':'download-outline'} label={installed?listenLabel:download} action={openPrivacy}/>}
      </View>
      {on&&<Tool id="search-live" label={t('Find a line by hand','ख़ुद पंक्ति खोजें','ਆਪ ਪੰਕਤੀ ਲੱਭੋ')} icon="search-outline" onPress={manual}/>}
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
            if(!installed&&audio&&visible.current){set('downloading');progress(0);session.current=audio.download()}
          }
        }}/>
      </ScrollView>
    </Sheet>}
  </View>;
}
