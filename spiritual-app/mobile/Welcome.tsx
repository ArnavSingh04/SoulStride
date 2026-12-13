import React,{useEffect,useState} from 'react';
import {BackHandler,ScrollView,View,useWindowDimensions} from 'react-native';
import {locales,stages,type Locale,type Stage} from '../shared/v1';
import {lineById} from '../sources/reader';
import {type State} from './model';
import {preset,defaultMode,type Mode} from './layers';
import {Valley} from './Art';
import {Layers,type Save} from './Controls';
import {Tool} from './reader/controls';
import {Button,Row,T,languages,useUI} from './ui';

export function Welcome({s,save}:{s:State;save:Save}){
  const {lang,t,p,next,back,stages:labels}=useUI();
  const [step,go]=useState(0);
  const [choice,select]=useState<Mode>(defaultMode(lang));
  const [busy,set]=useState(false);
  const {height,fontScale}=useWindowDimensions();
  const compact=height/fontScale<690;
  const [failure,fail]=useState(false);
  const jump=async(state:State,n:number)=>{
    if(busy)return;
    set(true);
    const ok=await save(state);
    if(ok&&n<3)go(n);
    fail(!ok);set(false);
  };
  useEffect(()=>{
    const sub=BackHandler.addEventListener('hardwareBackPress',()=>{
      if(!step)return false;
      go(step-1);return true;
    });
    return ()=>sub.remove();
  },[step]);
  const language=(locale:Locale)=>{select(defaultMode(locale));void jump({...s,locale},1)};
  const stage=(v:Stage)=>void jump({...s,stage:v,managed:v==='child'},2);
  const modes:Mode[]=[defaultMode(lang),...(['roman','devanagari','original'] as Mode[]).filter(k=>k!==defaultMode(lang))];
  const names={original:t('Gurmukhi','गुरमुखी','ਗੁਰਮੁਖੀ'),roman:t('Roman letters','रोमन अक्षर','ਰੋਮਨ ਅੱਖਰ'),
    devanagari:t('Devanagari','देवनागरी','ਦੇਵਨਾਗਰੀ')};
  const draft={...s,...preset(lang,choice)};
  return <View style={{flex:1}}>
    <View style={{minHeight:56,paddingLeft:step?4:18,paddingRight:18,alignItems:'center',flexDirection:'row',gap:8}}>
      {step>0&&<Tool id="back" label={back} icon="arrow-back" onPress={()=>go(step-1)}/>}
      <View style={{flex:1}}><T heavy color={p.action} size={19}>SoulStride</T></View>
      <T color={p.soft} size={14}>{step+1} / 3</T>
    </View>
    <ScrollView key={step} contentContainerStyle={{paddingHorizontal:20,paddingVertical:8,gap:compact&&step===2?7:10}}>
      {step===0?<React.Fragment>
        <View style={{alignItems:'center'}}><Valley width={compact?120:170} night={p.on!=='#FFFFFF'}/></View>
        <View style={{marginBottom:8,gap:6}}>
          <T heading size={23}>Choose your language</T>
          <T size={15} color={p.soft}>अपनी भाषा चुनें  ·  ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ</T>
        </View>
        {locales.map(l=><Row id={'lang-'+l} key={l} badge={{en:'A',hi:'अ',pa:'ਅ'}[l]}
          label={languages[l]+{en:'',hi:'  ·  Hindi',pa:'  ·  Punjabi'}[l]} action={()=>language(l)}/>)}
      </React.Fragment>:step===1?<React.Fragment>
        <T heading size={23}>{t('Which stories fit your life?','किस तरह की कहानियाँ आपके लिए हैं?','ਕਿਹੜੀਆਂ ਕਹਾਣੀਆਂ ਤੁਹਾਡੇ ਜੀਵਨ ਨਾਲ ਜੁੜਦੀਆਂ ਹਨ?')}</T>
        <T color={p.soft}>{t('Choose the setting that feels familiar. You can change it later.','अपने जीवन से जुड़ा विकल्प चुनें। बाद में बदल सकते हैं।','ਆਪਣੇ ਲਈ ਜਾਣੀ ਪਛਾਣੀ ਚੋਣ ਕਰੋ। ਬਾਅਦ ਵਿੱਚ ਬਦਲ ਸਕਦੇ ਹੋ।')}</T>
        {stages.map(k=><Row key={k} id={'stage-'+k} icon={({child:'sunny-outline',teen:'school-outline',young:'compass-outline',adult:'people-outline'} as const)[k]}
          label={labels[k][0]} detail={labels[k][1]} action={()=>stage(k)}/>)}
      </React.Fragment>:<>
        <T heading size={22}>{t('Which script feels easiest?','आप किस लिपि में आसानी से पढ़ते हैं?','ਤੁਹਾਨੂੰ ਕਿਹੜੀ ਲਿਪੀ ਪੜ੍ਹਨੀ ਸੌਖੀ ਹੈ?')}</T>
        <T size={14} color={p.soft}>{t('Use Aa to mix reading styles later.','एक लिपि चुनें। Aa से कभी भी और जोड़ें।','ਇੱਕ ਲਿਪੀ ਚੁਣੋ। Aa ਨਾਲ ਹੋਰ ਵੀ ਜੋੜ ਸਕਦੇ ਹੋ।')}</T>
        {modes.map(m=><Row key={m} id={'comfort-'+m} label={names[m]} chosen={choice===m}
          right={m===choice?'radio-button-on':'ellipse-outline'} action={()=>select(m)}/>)}
        <View style={{borderRadius:15,padding:compact?11:14,backgroundColor:p.mint,gap:5}}>
          <T size={13} color={p.action} heavy>{t('Japji Sahib · Opening','जपुजी साहिब · आरंभ','ਜਪੁਜੀ ਸਾਹਿਬ · ਆਰੰਭ')}</T>
          <Layers s={draft} line={lineById('jp.003')!}/>
        </View>
      </>}
      {failure&&<T live color={p.error}>{t('Couldn’t save. Try again.','फिर से सहेजें।','ਫੇਰ ਸੰਭਾਲੋ।')}</T>}
    </ScrollView>
    {step===2&&<View style={{paddingHorizontal:18,paddingVertical:12}}>
      <Button id="begin" label={next} disabled={busy} action={()=>void jump({...draft,ready:true},3)}/>
    </View>}
  </View>;
}
