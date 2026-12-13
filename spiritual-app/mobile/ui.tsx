import React,{createContext,useContext,type ReactNode} from 'react';
import {Pressable,Text,View,type TextStyle} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Svg,{Circle,Path,Defs,LinearGradient,Stop,Rect,G} from 'react-native-svg';
import type {Locale,Stage} from '../shared/v1';

export const day={paper:'#FAF8F1',card:'#FFFFFF',ink:'#153D3A',soft:'#49635F',edge:'#D5E1D8',mint:'#E2F1E9',action:'#086357',on:'#FFFFFF',amber:'#FFD88E',warm:'#FFEDCE',deep:'#704311',error:'#8E3C20',wrong:'#FFE5D7'};
export const night:typeof day={paper:'#102624',card:'#18332F',ink:'#FFF6DB',soft:'#B9D5CB',edge:'#41615B',mint:'#22483E',action:'#92E2BE',on:'#0B322C',amber:'#FFD88E',warm:'#503C24',deep:'#FFE2AD',error:'#FFCCAC',wrong:'#532B22'};
export const UI=createContext({p:day,lang:'en' as Locale});
export function useUI(){
  const ui=useContext(UI);
  const t=(en:string,hi:string,pa:string)=>({en,hi,pa}[ui.lang]);
  return {...ui,t,back:t('Back','वापस','ਵਾਪਸ'),next:t('Continue','आगे बढ़ें','ਅੱਗੇ ਚੱਲੋ'),
    ang:t('Ang','अंग','ਅੰਗ'),read:t('Reader','पाठ','ਪਾਠ'),learn:t('Learn','सीखें','ਸਿੱਖੋ'),
    settings:t('Settings','सेटिंग्स','ਸੈਟਿੰਗਾਂ'),home:t('Home','मुख पृष्ठ','ਘਰ'),language:t('Language','भाषा','ਭਾਸ਼ਾ'),
    stages:{
      child:[t('Young reader','छोटे पाठक','ਨਿੱਕੇ ਪਾਠਕ'),t('Set up with a parent','माता-पिता के साथ चुनें','ਮਾਪਿਆਂ ਨਾਲ ਚੁਣੋ')],
      teen:[t('Teen','किशोर','ਕਿਸ਼ੋਰ'),t('Ages 13–17 · School and friends','13–17 वर्ष · स्कूल और दोस्त','13–17 ਸਾਲ · ਸਕੂਲ ਤੇ ਦੋਸਤ')],
      young:[t('Young adult','युवा','ਨੌਜਵਾਨ'),t('Study, first jobs and independence','पढ़ाई, पहली नौकरी और अपने फ़ैसले','ਪੜ੍ਹਾਈ, ਪਹਿਲੀ ਨੌਕਰੀ ਤੇ ਆਪਣੇ ਫ਼ੈਸਲੇ')],
      adult:[t('Adult','वयस्क','ਬਾਲਗ'),t('Work, family and caring for others','काम, परिवार और देखभाल','ਕੰਮ, ਪਰਿਵਾਰ ਤੇ ਦੇਖਭਾਲ')],
    } as Record<Stage,[string,string]>};
}
export const languages={en:'English',hi:'हिन्दी',pa:'ਪੰਜਾਬੀ'};
export type Icon=React.ComponentProps<typeof Ionicons>['name'];
export function font(str:string,mode:'body'|'bold'|'display'='body'){
  // The shared danda marks U+0964/5 also occur in Gurmukhi scripture.
  const hi=/[\u0900-\u0963\u0966-\u097F]/.test(str);
  const pa=/[\u0A00-\u0A7F]/.test(str);
  if(hi||pa)return (hi?'Hindi':'Punjab')+(mode==='body'?'':'Bold');
  return mode==='display'?'Lora':mode==='bold'?'Strong':'Body';
}
export function T({children,size=16,color,heavy=false,heading=false,style,center=false,linespace=1.51,live=false}:{
  children:ReactNode; size?:number; color?:string; heavy?:boolean; heading?:boolean; style?:TextStyle; center?:boolean; linespace?:number;live?:boolean
}){
  const {p}=useUI();
  const str=React.Children.toArray(children).join('');
  const segments=str.split(/([\u0A00-\u0A7F]+(?:[ \u0964\u0965]+[\u0A00-\u0A7F]+)*)/g);
  const bilingual=segments.length>1&&/[\u0900-\u0963\u0966-\u097F]/.test(str);
  return <Text accessibilityLiveRegion={live?'polite':'none'} accessibilityRole={heading?'header':undefined}
    style={[{color:color??p.ink,fontFamily:font(str,heading?'display':heavy?'bold':'body'),fontSize:size,
      lineHeight:Math.ceil(size*(/[\u0900-\u0A7F]/.test(str)?Math.max(1.62,linespace):heading?1.27:linespace)),textAlign:center?'center':'left'},style]}>{bilingual?segments.map((run,i)=>i%2?<Text key={i} style={{fontFamily:font(run,heavy||heading?'bold':'body')}}>{run}</Text>:run):children}</Text>;
}
export function Button({label,action,icon='arrow-forward',id,secondary=false,disabled=false}:{
  label:string;action:()=>void;icon?:Icon;id?:string;secondary?:boolean;disabled?:boolean;
}){
  const {p}=useUI(),color=secondary?p.action:p.on;
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} testID={id}
    onPress={action} style={({pressed})=>({flexDirection:'row',alignItems:'center',justifyContent:'center',gap:10,backgroundColor:secondary?p.mint:p.action,minHeight:56,borderRadius:18,paddingHorizontal:16,paddingVertical:12,opacity:disabled?0.5:pressed?0.75:1})}>
    <T size={17} heavy color={color} style={{flexShrink:1}}>{label}</T><Ionicons name={icon} size={20} color={color}/>
  </Pressable>;
}
export function Row({label,detail,icon,action,id,chosen=false,disabled=false,right,badge}:{
  label:string;detail?:string;icon?:Icon;action:()=>void;id?:string;chosen?:boolean;disabled?:boolean;right?:Icon;badge?:string
}){
  const {p}=useUI();
  return <Pressable accessibilityRole="button" testID={id} accessibilityState={{selected:chosen,disabled}}
    accessibilityLabel={[label,detail].filter(Boolean).join('. ')} onPress={action} disabled={disabled}
    style={({pressed})=>({flexDirection:'row',alignItems:'center',gap:14,borderWidth:chosen?2:1,borderColor:chosen?p.action:p.edge,backgroundColor:chosen||pressed?p.mint:p.card,minHeight:64,paddingHorizontal:16,paddingVertical:13,borderRadius:19,opacity:disabled?0.7:1})}>
    {(icon||badge)&&<View style={{height:42,minWidth:42,borderRadius:14,justifyContent:'center',alignItems:'center',backgroundColor:chosen?p.card:p.mint}}>
      {icon?<Ionicons size={22} color={p.action} name={icon}/>:<T size={19} color={p.action} heavy>{badge}</T>}</View>}
    <View style={{flex:1}}><T heavy size={17}>{label}</T>{!!detail&&<T color={p.soft} size={14}>{detail}</T>}</View>
    <Ionicons name={right??(chosen?'checkmark-circle':disabled?'lock-closed-outline':'chevron-forward')} color={chosen?p.action:p.soft} size={21}/>
  </Pressable>;
}
export function Chip({label,action,chosen,id}:{label:string;action:()=>void;chosen?:boolean;id?:string}){
  const {p}=useUI();
  return <Pressable testID={id} accessibilityRole="button" accessibilityState={{selected:!!chosen}} accessibilityLabel={label}
    style={({pressed})=>({minHeight:48,justifyContent:'center',paddingVertical:6,paddingHorizontal:16,borderRadius:24,borderWidth:1,borderColor:chosen?p.action:p.edge,backgroundColor:chosen?p.action:pressed?p.mint:p.card})} onPress={action}>
    <T color={chosen?p.on:p.ink} heavy size={15}>{label}</T></Pressable>;
}
export function Panel({children,warm=false}:{children:ReactNode;warm?:boolean}){
  const {p}=useUI();
  return <View style={{backgroundColor:warm?p.warm:p.card,padding:19,borderRadius:22,gap:10,borderColor:warm?p.warm:p.edge,borderWidth:1}}>{children}</View>;
}
export function Label({children}:{children:ReactNode}){
  const {p}=useUI(); return <T color={p.action} size={13} heavy style={{letterSpacing:0.5}}>{children}</T>;
}
export function Dawn({height=166}:{height?:number}){
  return <View style={{height,overflow:'hidden',borderRadius:26}} accessible={false}>
  <Svg width="100%" height="100%" viewBox="0 0 360 168" preserveAspectRatio="xMidYMid slice">
    <Defs>
      <LinearGradient id="sky" x1="0" y1="0" x2="0.2" y2="1">
        <Stop offset="0" stopColor="#ADD6C9"/><Stop offset=".54" stopColor="#FFE1A9"/><Stop offset="1" stopColor="#F2A967"/>
      </LinearGradient>
      <LinearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor="#FFD084"/><Stop offset="1" stopColor="#65B1A2"/></LinearGradient>
    </Defs>
    <Rect width="360" height="168" fill="url(#sky)"/>
    <Circle cx="204" cy="81" r="70" fill="#FFF1C0" opacity=".32"/><Circle cx="204" cy="81" r="51" fill="#FFF2BA" opacity=".54"/>
    <Circle cx="204" cy="81" r="33" fill="#FFFBDA"/>
    <Path d="M0 70Q28 48 78 61T181 89T283 66T360 55V133H0Z" fill="#96B9A2"/>
    <Path d="M0 48Q53 43 90 80T198 110Q232 76 284 76T360 32V128H0Z" fill="#528F83"/>
    <Path d="M0 77Q52 56 97 97T230 104Q303 59 360 70V128H0Z" fill="#20695F"/>
    <Path d="M0 107Q122 111 360 106V168H0Z" fill="url(#lake)"/>
    <Path d="M173 111h65m-52 5h28m-33 5h40m-33 7h17m-35 10h45m-88-16h22m94 6h30" stroke="#FFF7CF" strokeWidth="2" strokeLinecap="round"/>
    <Path d="M0 75Q47 85 96 127L147 137Q36 146 158 168H0ZM360 103Q306 104 256 138Q304 142 203 168H360Z" fill="#0C4742"/>
    <G fill="#123F3B">{[8,23,49,63,308,329,351].map((x,i)=><Path key={i} transform={'translate('+x+' '+(x<70?107+x/3:122)+') scale('+(i%3===1?1.04:.67)+')'} d="M0-71L-10-42L-6-44L-15-23L-10-24L-21 0H21L10-24L15-23L6-44L10-42Z"/>)}</G>
    <Path d="M82 34q7-1 11 6q4-8 12-8M114 50q6-1 9 4q3-6 9-6M258 38q4-1 7 3q2-5 7-5" stroke="#235C55" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </Svg></View>;
}
