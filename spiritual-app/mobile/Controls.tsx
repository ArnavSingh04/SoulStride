import React,{type ReactNode} from 'react';
import {Pressable,ScrollView,StyleSheet,Switch,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {lineById} from '../sources/reader';
import {locales,type Locale,type Line} from '../shared/v1';
import {type ReadingPrefs,preset,prefs,readable,resolveLayers} from './layers';
import type {State} from './model';
import {useUI,T,Button,type Icon} from './ui';
import {Sheet,Tool,Divider,Item} from './reader/controls';

export type Save=(next:State)=>Promise<boolean>;
export function Bar({title,onBack,children,id='back'}:{title:string;onBack?:()=>void;children?:ReactNode;id?:string}){
  const {back}=useUI();
  return <View style={{flexDirection:'row',alignItems:'center',minHeight:56,gap:4,paddingLeft:onBack?4:16,paddingRight:6,paddingVertical:3}}>
    {onBack&&<Tool id={id} label={back} icon="arrow-back" onPress={onBack}/>}
    <View style={{flex:1}}><T size={onBack?19:23} heading>{title}</T></View>
    {children}
  </View>;
}
export function Aa({onPress}:{onPress:()=>void}){
  const {t}=useUI();
  return <Tool id="layers" label={t('Reading options','पढ़ने के विकल्प','ਪਾਠ ਦੀਆਂ ਸੈਟਿੰਗਾਂ')} onPress={onPress}/>;
}
export function Link({label,id,action,icon,disabled=false}:{label:string;id?:string;action:()=>void;icon?:Icon;disabled?:boolean}){
  const {p}=useUI();
  return <Pressable accessibilityRole="button" accessibilityLabel={label} testID={id} onPress={action}
    accessibilityState={{disabled}} disabled={disabled}
    style={({pressed})=>({paddingHorizontal:4,minHeight:48,justifyContent:'center',alignItems:'center',
      flexDirection:'row',gap:6,borderRadius:12,backgroundColor:pressed?p.mint:'transparent',opacity:disabled?0.55:1})}>
    {icon&&<Ionicons name={icon} size={19} color={p.action}/>}
    <T heavy size={15} color={p.action} style={{flexShrink:1}}>{label}</T>
  </Pressable>;
}
export function Group({label,children}:{label:string;children:ReactNode}){
  const {p}=useUI();
  return <View style={{marginTop:12}}>
    <View style={{paddingHorizontal:16,paddingVertical:6}}><T size={14} color={p.action} heavy>{label}</T></View>
    {children}
  </View>;
}
export function Toggle({label,detail,id,checked,onChange,disabled=false}:{label:string;detail?:string;id:string;checked:boolean;onChange:(next:boolean)=>void;disabled?:boolean}){
  const {p}=useUI();
  return <Pressable accessibilityRole="switch" accessibilityState={{checked,disabled}} accessibilityLabel={[label,detail].filter(Boolean).join('. ')}
    testID={id} style={({pressed})=>({paddingHorizontal:16,paddingVertical:8,gap:10,minHeight:52,alignItems:'center',
      flexDirection:'row',backgroundColor:pressed?p.mint:'transparent',opacity:disabled?0.62:1})}
    disabled={disabled} onPress={()=>onChange(!checked)}>
    <View style={{flex:1}}><T heavy size={15}>{label}</T>{detail&&<T size={14} color={p.soft}>{detail}</T>}</View>
    <View pointerEvents="none" importantForAccessibility="no-hide-descendants">
      <Switch value={checked} thumbColor={checked?p.on:p.card} trackColor={{false:p.soft,true:p.action}}/>
    </View>
  </Pressable>;
}
export function Options<T extends string>({items,selected,select,id}:{items:readonly (readonly [T,string])[];selected:T;select:(key:T)=>void;id:string}){
  const {p}=useUI();
  const {fontScale,width}=useWindowDimensions();
  const stack=width/fontScale<260;
  const pair=!stack&&items.length===4&&width/fontScale<385;
  return <View style={{marginHorizontal:16,borderRadius:15,backgroundColor:p.mint,padding:3,flexDirection:stack?'column':'row',flexWrap:pair?'wrap':'nowrap',gap:2}}>
    {items.map(([key,label])=><Pressable key={key} testID={id+'-'+key} onPress={()=>select(key)}
      accessibilityRole="radio" accessibilityLabel={label} accessibilityState={{checked:key===selected}}
      style={({pressed})=>({flex:stack||pair?undefined:items.length===4&&key==='deva'?1.45:1,
        width:pair?'48%':undefined,flexGrow:pair?1:undefined,justifyContent:'center',minHeight:48,backgroundColor:key===selected?p.action:pressed?p.card:'transparent',
        borderRadius:12,paddingVertical:6,paddingHorizontal:3})}>
      <T size={14} center heavy color={key===selected?p.on:p.ink}>{label}</T>
    </Pressable>)}
  </View>;
}
export function languageName(l:Locale,display:Locale){
  return ({en:{en:'English',hi:'Hindi',pa:'Punjabi'},hi:{en:'अंग्रेज़ी',hi:'हिन्दी',pa:'पंजाबी'},pa:{en:'ਅੰਗਰੇਜ਼ੀ',hi:'ਹਿੰਦੀ',pa:'ਪੰਜਾਬੀ'}}[display])[l];
}

export function Layers({s,line,credit=false}:{s:State;line:Line;credit?:boolean}){
  const {p}=useUI();
  return <View style={{gap:4}}>
    {resolveLayers(line,s).map((l,i)=><View key={l.kind} style={{gap:3}}>
      <T size={l.size} linespace={l.kind==='fallback'?1.38:i===0?s.gap:Math.max(1.45,s.gap-.13)}
        color={l.kind==='fallback'?p.soft:i===0?p.ink:l.kind==='meaning'||l.kind==='translation'?p.soft:p.action}>{l.text}</T>
      {!!l.attribution&&(credit||l.attribution.includes('Macauliffe'))&&<T size={13} color={p.soft}>{l.attribution}</T>}
    </View>)}
  </View>;
}
function Scale({label,value,set,min,max,id}:{label:string;value:number;min:number;max:number;set:(n:number)=>void;id:string}){
  const {p,t}=useUI();
  return <View style={{flexDirection:'row',alignItems:'center',paddingLeft:16,paddingRight:8,minHeight:54}}>
    <View style={{flex:1}}><T heavy>{label}</T></View>
    <Tool id={id+'-minus'} label={label+' · '+t('Smaller','छोटा','ਛੋਟਾ')} icon="remove" onPress={()=>set(Math.max(min,value-1))} disabled={value<=min}/>
    <T size={16} heavy color={p.action}>{value}</T>
    <Tool id={id+'-plus'} label={label+' · '+t('Larger','बड़ा','ਵੱਡਾ')} icon="add" onPress={()=>set(Math.min(max,value+1))} disabled={value>=max}/>
  </View>;
}
export function AaSheet({s,save,close,full}:{s:State;save:Save;close:()=>void;full?:()=>void}){
  const {p,t,lang,settings}=useUI();
  const [draft,set]=React.useState<ReadingPrefs>(()=>prefs(s));
  const {fontScale,height}=useWindowDimensions();
  const compact=height/fontScale<430||s.size*fontScale>36;
  const [expanded,expand]=React.useState(false);
  const [busy,wait]=React.useState(false);
  const [bad,warn]=React.useState(false);
  const valid=readable(draft);
  const change=(x:Partial<ReadingPrefs>)=>set(old=>({...old,...x}));
  const apply=async(after?:()=>void)=>{
    if(!valid||busy)return;
    wait(true);
    if(await save({...s,...draft})){close();after?.()}else{warn(true);wait(false)}
  };
  const tab=draft.roman&&draft.script?'both':draft.roman?'roman':draft.script?'deva':'off';
  const translated=draft.translation;
  const spacing=draft.gap>1.8?'wide':draft.gap>1.5?'regular':'close';
  const footer=<View style={{paddingHorizontal:16,paddingBottom:12,paddingTop:6,gap:4,borderTopColor:p.edge,borderTopWidth:StyleSheet.hairlineWidth}}>
    {!valid&&<T live color={p.error}>{t('Choose at least one way to read.','पढ़ने का कम से कम एक विकल्प चुनें।','ਪੜ੍ਹਨ ਦੀ ਘੱਟੋ ਘੱਟ ਇੱਕ ਚੋਣ ਕਰੋ।')}</T>}
    {bad&&<T live color={p.error}>{t('Couldn’t save. Try again.','फिर से सहेजें।','ਫੇਰ ਸੰਭਾਲੋ।')}</T>}
    <View style={{flexDirection:'row',gap:14,alignItems:'center'}}>
      <Link id="reset-layers" label={t('Reset','रीसेट','ਮੁੜ ਸੈੱਟ')} action={()=>set(preset(lang))}/>
      <View style={{flex:1}}><Button id="apply-layers" label={t('Apply','लागू करें','ਲਾਗੂ ਕਰੋ')} icon="checkmark" disabled={!valid||busy} action={()=>void apply()}/></View>
    </View>
  </View>;
  return <Sheet title={t('Reading options','पढ़ने के विकल्प','ਪਾਠ ਦੀਆਂ ਸੈਟਿੰਗਾਂ')} close={close} expanded footer={footer}>
    <ScrollView contentContainerStyle={{paddingBottom:18}}>
      {compact&&<Item id="show-sample" icon="eye-outline" right={expanded?'chevron-up':'chevron-down'}
        label={expanded?t('Hide sample','उदाहरण छिपाएँ','ਮਿਸਾਲ ਲੁਕਾਓ'):t('Show sample','उदाहरण देखें','ਮਿਸਾਲ ਵੇਖੋ')}
        onPress={()=>expand(!expanded)}/>}
      {(!compact||expanded)&&<View style={{margin:16,marginTop:3,padding:12,borderRadius:14,backgroundColor:p.mint}}>
        <T color={p.action} size={14} heavy>{translated?t('Sample · Japji Sahib, Pauri 8','उदाहरण · जपुजी साहिब, पौड़ी 8','ਮਿਸਾਲ · ਜਪੁਜੀ ਸਾਹਿਬ, ਪਉੜੀ 8'):
          t('Sample · Japji Sahib, opening','उदाहरण · जपुजी साहिब, आरंभ','ਮਿਸਾਲ · ਜਪੁਜੀ ਸਾਹਿਬ, ਆਰੰਭ')}</T>
        {valid?<Layers s={{...s,...draft}} line={lineById(translated?'jp.061':'jp.003')!}/>:<T>{t('Select a layer below','नीचे से एक विकल्प चुनें','ਹੇਠੋਂ ਇੱਕ ਚੋਣ ਕਰੋ')}</T>}
      </View>}
      <Toggle label={t('Original Gurmukhi','मूल गुरमुखी','ਮੂਲ ਗੁਰਮੁਖੀ')} id="original" checked={draft.original} onChange={original=>change({original})}/>
      <View style={{paddingHorizontal:16,paddingBottom:6,paddingTop:4}}><T heavy>{t('Pronunciation','उच्चारण','ਉਚਾਰਨ')}</T></View>
      <Options id="pronounce" selected={tab} select={v=>change({roman:v==='roman'||v==='both',script:v==='deva'||v==='both'})}
        items={[['off',t('Off','बंद','ਬੰਦ')],['roman',t('Roman','रोमन','ਰੋਮਨ')],['deva',t('Devanagari','देवनागरी','ਦੇਵਨਾਗਰੀ')],['both',t('Both','दोनों','ਦੋਵੇਂ')]]}/>
      <Toggle id="meaning" label={t('Plain-language notes','सरल भाव','ਸੌਖਾ ਭਾਵ')} detail={t('One possible reading, where available.','जहाँ उपलब्ध हैं, समझने का एक नज़रिया।','ਜਿੱਥੇ ਮਿਲੇ, ਸਮਝਣ ਦਾ ਇੱਕ ਨਜ਼ਰੀਆ।')}
        checked={draft.meaning} onChange={meaning=>change({meaning})}/>
      <Toggle id="translation" label={t('Translation','अनुवाद','ਅਨੁਵਾਦ')}
        detail={t('Provisional translations on selected lines.','चुनिंदा पंक्तियों के प्रारंभिक अनुवाद।','ਚੋਣਵੀਆਂ ਪੰਕਤੀਆਂ ਦੇ ਮੁੱਢਲੇ ਅਨੁਵਾਦ।')}
        checked={draft.translation} onChange={translation=>change({translation})}/>
      <Group label={t('Language for notes and translation','भाव और अनुवाद की भाषा','ਭਾਵ ਅਤੇ ਅਨੁਵਾਦ ਦੀ ਭਾਸ਼ਾ')}>
        <Options id="meaning-language" selected={draft.language} items={locales.map(l=>[l,languageName(l,lang)] as const)} select={language=>change({language})}/>
      </Group>
      <View style={{height:14}}/><Divider/>
      <Scale id="script-size" min={16} max={42} value={draft.size} set={size=>change({size})} label={t('Main text','मुख्य पाठ','ਮੁੱਖ ਪਾਠ')}/>
      <Scale id="aid-size" min={14} max={36} value={draft.companion} set={companion=>change({companion})} label={t('Companion text','साथ का पाठ','ਨਾਲ ਦਾ ਪਾਠ')}/>
      <Group label={t('Line spacing','पंक्ति की दूरी','ਪੰਕਤੀਆਂ ਵਿਚ ਫ਼ਾਸਲਾ')}>
        <Options id="spacing" selected={spacing} select={k=>change({gap:k==='wide'?2.05:k==='close'?1.39:1.56})}
          items={[['close',t('Close','कम','ਘੱਟ')],['regular',t('Regular','सामान्य','ਆਮ')],['wide',t('Wide','अधिक','ਵੱਧ')]]}/>
      </Group>
      <View style={{padding:16}}><T size={14} color={p.soft}>{t('Only selected layers appear. Some lines have no translation or note yet. Tap a line for credits.',
        'केवल चुने हुए विकल्प दिखेंगे। कुछ पंक्तियों का अनुवाद या भाव अभी उपलब्ध नहीं है। स्रोत के लिए पंक्ति छुएँ।',
        'ਸਿਰਫ਼ ਚੁਣੀਆਂ ਪਰਤਾਂ ਦਿਸਣਗੀਆਂ। ਕੁਝ ਪੰਕਤੀਆਂ ਦਾ ਅਨੁਵਾਦ ਜਾਂ ਭਾਵ ਅਜੇ ਨਹੀਂ ਹੈ। ਸਰੋਤ ਲਈ ਪੰਕਤੀ ਛੂਹੋ।')}</T></View>
      {full&&<Item id="all-settings" icon="settings-outline" label={settings} onPress={()=>void apply(full)}/>}
    </ScrollView>
  </Sheet>;
}
