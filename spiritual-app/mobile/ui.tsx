import React,{createContext,useContext,type ReactNode} from 'react';
import {Pressable,Text,View,type TextStyle} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {Locale,Stage} from '../shared/v1';

export const day={paper:'#FCFCF9',card:'#FFFFFF',ink:'#102D33',soft:'#4D6268',edge:'#DCE5E4',mint:'#E2F3F0',action:'#006960',on:'#FFFFFF',amber:'#FFBE65',warm:'#FFF0D9',deep:'#7D420A',error:'#9A3C28',wrong:'#FFEBE4'};
export const night:typeof day={paper:'#0C1C22',card:'#152A30',ink:'#F2F7F5',soft:'#B7CACE',edge:'#355056',mint:'#163D41',action:'#76E0CC',on:'#063532',amber:'#FFCF82',warm:'#49321B',deep:'#FFE2AE',error:'#FFB8A1',wrong:'#512723'};
export function palette(dark:boolean,high?:boolean){
  const p=dark?night:day;
  if(!high)return p;
  return dark?{...p,paper:'#000000',ink:'#FFFFFF',soft:'#F1F7F8',edge:'#9EB9BC',action:'#A4FFDF'}
    :{...p,paper:'#FFFFFF',ink:'#07181B',soft:'#182F33',edge:'#617C80',action:'#00493D'};
}
export const UI=createContext({p:day,lang:'en' as Locale});
export function useUI(){
  const ui=useContext(UI);
  const t=(en:string,hi:string,pa:string)=>({en,hi,pa}[ui.lang]);
  return {...ui,t,back:t('Back','वापस','ਵਾਪਸ'),next:t('Continue','आगे बढ़ें','ਅੱਗੇ ਚੱਲੋ'),
    ang:t('Ang','अंग','ਅੰਗ'),read:t('Read','पाठ','ਪਾਠ'),learn:t('Learn','सीखें','ਸਿੱਖੋ'),
    settings:t('Settings','सेटिंग्स','ਸੈਟਿੰਗਾਂ'),home:t('Home','होम','ਘਰ'),language:t('Language','भाषा','ਭਾਸ਼ਾ'),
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
  return mode==='body'?'Body':'Strong';
}
export function T({children,size=15,color,heavy=false,heading=false,style,center=false,linespace=1.45,live=false}:{
  children:ReactNode; size?:number; color?:string; heavy?:boolean; heading?:boolean; style?:TextStyle; center?:boolean; linespace?:number;live?:boolean
}){
  const {p}=useUI();
  const str=React.Children.toArray(children).join('');
  const segments=str.split(/([\u0A00-\u0A7F]+(?:[ \u0964\u0965]+[\u0A00-\u0A7F]+)*)/g);
  const bilingual=segments.length>1&&/[\u0900-\u0963\u0966-\u097F]/.test(str);
  // A long reading line can otherwise wrap its closing danda onto an
  // empty line. Balance verse breaks without changing text or copy/paste.
  const verse=/[॥।][॥।०-९੦-੯0-9 ]*$/u.test(str)&&size>=16;
  return <Text textBreakStrategy={verse?'balanced':'highQuality'} accessibilityLiveRegion={live?'polite':'none'} accessibilityRole={heading?'header':undefined}
    style={[{color:color??p.ink,fontFamily:font(str,heading?'display':heavy?'bold':'body'),fontSize:size,
      lineHeight:Math.ceil(size*(/[\u0900-\u0A7F]/.test(str)?Math.max(1.57,linespace):heading?1.32:linespace)),textAlign:center?'center':'left'},style]}>{bilingual?segments.map((run,i)=>i%2?<Text key={i} style={{fontFamily:font(run,heavy||heading?'bold':'body')}}>{run}</Text>:run):children}</Text>;
}
export function Button({label,action,icon='arrow-forward',id,secondary=false,disabled=false}:{
  label:string;action:()=>void;icon?:Icon;id?:string;secondary?:boolean;disabled?:boolean;
}){
  const {p}=useUI(),color=disabled?p.soft:secondary?p.action:p.on;
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled} testID={id}
    onPress={action} style={({pressed})=>({flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,backgroundColor:disabled?p.paper:secondary?p.mint:p.action,borderWidth:disabled?1:0,borderColor:p.edge,minHeight:50,borderRadius:15,paddingHorizontal:15,paddingVertical:9,opacity:pressed&&!disabled?0.75:1})}>
    <T size={16} heavy color={color} style={{flexShrink:1}}>{label}</T>{!disabled&&<Ionicons name={icon} size={20} color={color}/>}
  </Pressable>;
}
export function Row({label,detail,icon,action,id,chosen=false,disabled=false,right,badge}:{
  label:string;detail?:string;icon?:Icon;action:()=>void;id?:string;chosen?:boolean;disabled?:boolean;right?:Icon;badge?:string
}){
  const {p}=useUI();
  return <Pressable accessibilityRole="button" testID={id} accessibilityState={{selected:chosen,disabled}}
    accessibilityLabel={[label,detail].filter(Boolean).join('. ')} onPress={action} disabled={disabled}
    style={({pressed})=>({flexDirection:'row',alignItems:'center',gap:12,borderWidth:chosen?1.5:1,borderColor:chosen?p.action:p.edge,backgroundColor:chosen||pressed?p.mint:p.card,minHeight:60,paddingHorizontal:14,paddingVertical:10,borderRadius:16,opacity:disabled?0.7:1})}>
    {(icon||badge)&&<View style={{height:36,minWidth:36,borderRadius:14,justifyContent:'center',alignItems:'center',backgroundColor:chosen?p.card:p.mint}}>
      {icon?<Ionicons size={22} color={p.action} name={icon}/>:<T size={19} color={p.action} heavy>{badge}</T>}</View>}
    <View style={{flex:1}}><T heavy size={16}>{label}</T>{!!detail&&<T color={p.soft} size={14}>{detail}</T>}</View>
    <Ionicons name={right??(chosen?'checkmark-circle':disabled?'lock-closed-outline':'chevron-forward')} color={chosen?p.action:p.soft} size={21}/>
  </Pressable>;
}
export function Chip({label,action,chosen,id}:{label:string;action:()=>void;chosen?:boolean;id?:string}){
  const {p}=useUI();
  return <Pressable testID={id} accessibilityRole="button" accessibilityState={{selected:!!chosen}} accessibilityLabel={label}
    style={({pressed})=>({minHeight:48,justifyContent:'center',paddingVertical:6,paddingHorizontal:12,borderRadius:20,borderWidth:1,borderColor:chosen?p.action:p.edge,backgroundColor:chosen?p.action:pressed?p.mint:p.card})} onPress={action}>
    <T color={chosen?p.on:p.ink} heavy size={15}>{label}</T></Pressable>;
}
export function Panel({children,warm=false}:{children:ReactNode;warm?:boolean}){
  const {p}=useUI();
  return <View style={{backgroundColor:warm?p.warm:p.card,padding:16,borderRadius:17,gap:10,borderColor:warm?p.warm:p.edge,borderWidth:1}}>{children}</View>;
}
export function Label({children}:{children:ReactNode}){
  const {p}=useUI(); return <T color={p.action} size={13} heavy style={{letterSpacing:0.5}}>{children}</T>;
}
