import React,{useState} from 'react';
import {Pressable,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {State} from './model';
import {dailyReading} from './daily';
import {Divider} from './reader/controls';
import {T,useUI} from './ui';

type Props={s:State;now:Date;readToday:(lineId:string)=>void};

export function DailyLine({s,now,readToday}:Props){
  const reading=dailyReading(now,s);
  const {t,p}=useUI();
  const {width,fontScale}=useWindowDimensions();
  const [opened,setOpened]=useState<string>();
  if(!reading)return null;
  const {id,lead,extra,meaning,reflection,credit,fallback}=reading;
  const expanded=opened===id;
  const title=t('A line for today','आज की एक पंक्ति','ਅੱਜ ਦੀ ਇੱਕ ਪੰਕਤੀ');
  const toggle=expanded?t('Less','समेटें','ਸਮੇਟੋ'):t('Reflect','सोचें','ਵਿਚਾਰੋ');
  const label=t('Read in context','संदर्भ में पढ़ें','ਪ੍ਰਸੰਗ ਵਿਚ ਪੜ੍ਹੋ');
  const note=t('One reading','एक भाव','ਇੱਕ ਭਾਵ');
  const type={
    original:t('Original','मूल पाठ','ਮੂਲ ਪਾਠ'),
    roman:t('Roman pronunciation','रोमन उच्चारण','ਰੋਮਨ ਉਚਾਰਨ'),
    devanagari:t('Devanagari pronunciation','देवनागरी उच्चारण','ਦੇਵਨਾਗਰੀ ਉਚਾਰਨ'),
    translation:t('Historical translation','ऐतिहासिक अनुवाद','ਇਤਿਹਾਸਕ ਅਨੁਵਾਦ'),
    meaning:note,fallback:''
  };
  const spoken=[fallback,type[lead.kind],lead.text,lead.attribution,meaning&&note,meaning,credit].filter(Boolean)
    .map(v=>String(v).replace(/[.]+$/u,'')).join('. ');
  const stacked=width/fontScale<350;
  return <View style={{paddingHorizontal:4,marginTop:5}}>
    <Divider inset={0}/>
    <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
      <View style={{flex:1}}><T heading size={16}>{title}</T></View>
      <Pressable testID="today-details" accessibilityRole="button" accessibilityLabel={toggle+' · '+title}
        accessibilityState={{expanded}} onPress={()=>setOpened(expanded?undefined:id)}
        style={({pressed})=>({minHeight:48,minWidth:48,paddingHorizontal:5,borderRadius:10,flexDirection:'row',
          alignItems:'center',justifyContent:'center',gap:3,backgroundColor:pressed?p.mint:'transparent'})}>
        <T color={p.action} heavy size={14}>{toggle}</T>
        <Ionicons name={expanded?'chevron-up':'chevron-down'} color={p.action} size={16}/>
      </Pressable>
    </View>
    <View testID="today-passage" accessible accessibilityRole="text" accessibilityLabel={spoken} style={{gap:5}}>
      {fallback&&<T size={13} color={p.soft}>{fallback}</T>}
      {lead.kind==='meaning'&&<T heavy size={13} color={p.soft}>{note}</T>}
      <T size={lead.size} linespace={s.gap}>{lead.text}</T>
      {lead.kind==='translation'&&lead.attribution&&<T size={13} color={p.soft}>{lead.attribution}</T>}
      {meaning&&<T size={s.companion} color={p.soft}>{note+' · '+meaning}</T>}
      <T size={13} heavy color={p.soft}>{credit}</T>
    </View>
    {expanded&&<View testID="today-reflection" style={{marginTop:10,gap:9}}>
      <T size={s.companion} live>{reflection}</T>
      {extra.map(item=><View key={item.kind} style={{gap:3}}>
        <T size={13} color={p.soft} heavy>{type[item.kind]}</T>
        <T size={item.size} linespace={s.gap}>{item.text}</T>
        {item.attribution&&<T size={13} color={p.soft}>{item.attribution}</T>}
      </View>)}
    </View>}
    <Pressable testID="today-context" accessibilityRole="button" accessibilityLabel={label+' · '+credit}
      onPress={()=>readToday(id)} style={({pressed})=>({minHeight:48,borderRadius:10,alignSelf:'flex-start',
        paddingRight:8,flexDirection:'row',gap:6,alignItems:'center',backgroundColor:pressed?p.mint:'transparent'})}>
      <T heavy size={stacked?14:15} color={p.action} style={{flexShrink:1}}>{label}</T>
      <Ionicons name="arrow-forward" size={16} color={p.action}/>
    </Pressable>
  </View>;
}
