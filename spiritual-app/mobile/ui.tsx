import React,{createContext,useContext,type ReactNode} from 'react';
import {ActivityIndicator,Pressable,Text,View,type TextStyle} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {Locale,Stage} from '../shared/v1';
import {colors,radius,schemes,shownSize,space,target,type as scale,type Colors,type PaletteName} from './theme';

// Earlier exports, kept for screens and tests that import them directly.
export const day:Colors=schemes.teal.day;
export const night:Colors=schemes.teal.night;
export function palette(dark:boolean,high?:boolean,name?:PaletteName){return colors(name,dark,high)}
export type Theme={p:Colors;lang:Locale;dark:boolean;palette:PaletteName;motion:boolean;scale:number};
export const UI=createContext<Theme>({p:day,lang:'en',dark:false,palette:'teal',motion:true,scale:1});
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
const indic=/[\u0900-\u0A7F]/;
export {shownSize};
export function T({children,size=scale.body,color,heavy=false,heading=false,style,center=false,linespace=1.45,live=false,lines}:{
  children:ReactNode; size?:number; color?:string; heavy?:boolean; heading?:boolean; style?:TextStyle; center?:boolean; linespace?:number;live?:boolean;lines?:number
}){
  const {p,scale:fontScale}=useUI();
  const str=React.Children.toArray(children).join('');
  const segments=str.split(/([\u0A00-\u0A7F]+(?:[ \u0964\u0965]+[\u0A00-\u0A7F]+)*)/g);
  const bilingual=segments.length>1&&/[\u0900-\u0963\u0966-\u097F]/.test(str);
  // A long reading line can otherwise wrap its closing danda onto an
  // empty line. Balance verse breaks without changing text or copy/paste.
  const verse=/[॥।][॥।०-९੦-੯0-9 ]*$/u.test(str)&&size>=16;
  const px=shownSize(str,size);
  const indicLine=indic.test(str)?Math.max(1.57,linespace):heading?1.32:linespace;
  // Android keeps the measured box of an unchanged text when the system font
  // size changes while the app is open, so a label grows and is clipped.
  // Apply the system scale here: a new scale is a new size and a new layout.
  return <Text allowFontScaling={false} numberOfLines={lines} textBreakStrategy={verse?'balanced':'highQuality'} accessibilityLiveRegion={live?'polite':'none'} accessibilityRole={heading?'header':undefined}
    style={[{color:color??p.ink,fontFamily:font(str,heading?'display':heavy?'bold':'body'),fontSize:px*fontScale,
      lineHeight:Math.ceil(px*indicLine*fontScale),textAlign:center?'center':'left'},style]}>{bilingual?segments.map((run,i)=>i%2?<Text allowFontScaling={false} key={i} style={{fontFamily:font(run,heavy||heading?'bold':'body')}}>{run}</Text>:run):children}</Text>;
}
export function Button({label,action,icon='arrow-forward',id,secondary=false,disabled=false}:{
  label:string;action:()=>void;icon?:Icon;id?:string;secondary?:boolean;disabled?:boolean;
}){
  const {p}=useUI(),color=disabled?p.soft:secondary?p.action:p.on;
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled} testID={id}
    onPress={action} style={({pressed})=>({flexDirection:'row',alignItems:'center',justifyContent:'center',gap:space.sm,backgroundColor:disabled?p.paper:secondary?p.mint:p.action,
      borderWidth:disabled||secondary?1:0,borderColor:disabled?p.line:p.action+'55',minHeight:52,borderRadius:radius.md+1,paddingHorizontal:space.lg,paddingVertical:9,opacity:pressed&&!disabled?0.75:1})}>
    <T size={scale.body} heavy color={color} style={{flexShrink:1}}>{label}</T>{!disabled&&<Ionicons name={icon} size={20} color={color}/>}
  </Pressable>;
}
export function Row({label,detail,icon,action,id,chosen=false,disabled=false,right,badge}:{
  label:string;detail?:string;icon?:Icon;action:()=>void;id?:string;chosen?:boolean;disabled?:boolean;right?:Icon;badge?:string
}){
  const {p}=useUI();
  return <Pressable accessibilityRole="button" testID={id} accessibilityState={{selected:chosen,disabled}}
    accessibilityLabel={[label,detail].filter(Boolean).join('. ')} onPress={action} disabled={disabled}
    style={({pressed})=>({flexDirection:'row',alignItems:'center',gap:space.md,borderWidth:chosen?2:1,borderColor:chosen?p.action:p.edge,backgroundColor:chosen||pressed?p.mint:p.card,minHeight:60,paddingHorizontal:14,paddingVertical:10,borderRadius:radius.lg-2,opacity:disabled?0.7:1})}>
    {(icon||badge)&&<View style={{height:36,minWidth:36,borderRadius:radius.md,justifyContent:'center',alignItems:'center',backgroundColor:chosen?p.card:p.mint}}>
      {icon?<Ionicons size={22} color={p.action} name={icon}/>:<T size={19} color={p.action} heavy>{badge}</T>}</View>}
    <View style={{flex:1}}><T heavy size={scale.body}>{label}</T>{!!detail&&<T color={p.soft} size={scale.caption}>{detail}</T>}</View>
    <Ionicons name={right??(chosen?'checkmark-circle':disabled?'lock-closed-outline':'chevron-forward')} color={chosen?p.action:p.soft} size={21}/>
  </Pressable>;
}
export function Chip({label,action,chosen,id,icon,count}:{label:string;action:()=>void;chosen?:boolean;id?:string;icon?:Icon;count?:string}){
  const {p}=useUI();
  return <Pressable testID={id} accessibilityRole="button" accessibilityState={{selected:!!chosen}} accessibilityLabel={[label,count].filter(Boolean).join(' · ')}
    style={({pressed})=>({minHeight:target,flexDirection:'row',alignItems:'center',gap:6,justifyContent:'center',paddingVertical:6,paddingHorizontal:14,borderRadius:radius.pill,
      borderWidth:1,borderColor:chosen?p.action:p.line,backgroundColor:chosen?p.action:pressed?p.mint:p.card})} onPress={action}>
    {icon&&<Ionicons name={icon} size={17} color={chosen?p.on:p.action}/>}
    <T color={chosen?p.on:p.ink} heavy size={scale.label}>{label}</T>
    {!!count&&<T color={chosen?p.on:p.soft} size={scale.caption}>{count}</T>}
  </Pressable>;
}
export function Panel({children,warm=false}:{children:ReactNode;warm?:boolean}){
  const {p}=useUI();
  return <View style={{backgroundColor:warm?p.warm:p.card,padding:space.lg,borderRadius:radius.lg-1,gap:10,borderColor:warm?p.warm:p.edge,borderWidth:1}}>{children}</View>;
}
export function Label({children}:{children:ReactNode}){
  const {p}=useUI(); return <T color={p.action} size={scale.caption} heavy style={{letterSpacing:0.3}}>{children}</T>;
}
// A thin, labelled progress bar. The visible count is the non-colour status.
export function Meter({done,total,label,thick=false,track}:{done:number;total:number;label?:string;thick?:boolean;track?:string}){
  const {p}=useUI();
  const share=total?Math.min(1,done/total):0;
  return <View accessible accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{min:0,max:total,now:done,text:done+' / '+total}}
    style={{height:thick?8:5,borderRadius:4,backgroundColor:track??p.edge,overflow:'hidden'}}>
    <View style={{width:(share*100+'%') as `${number}%`,height:'100%',borderRadius:4,backgroundColor:p.action}}/>
  </View>;
}
// One shape for loading, empty, offline and error states. Status is carried
// by the icon and the words, never by colour alone.
export function Status({kind,title,body,children}:{kind:'loading'|'empty'|'offline'|'error';title:string;body?:string;children?:ReactNode}){
  const {p}=useUI();
  const icon:Icon=kind==='offline'?'cloud-offline-outline':kind==='error'?'alert-circle-outline':'leaf-outline';
  return <View style={{padding:space.xl,gap:space.md,flex:1,justifyContent:'center'}}>
    {kind==='loading'?<ActivityIndicator color={p.action} size="large"/>:
      <View style={{alignSelf:'flex-start',padding:10,borderRadius:radius.md,backgroundColor:kind==='error'?p.wrong:p.mint}}>
        <Ionicons name={icon} size={26} color={kind==='error'?p.error:p.action}/>
      </View>}
    <T live heading size={scale.heading} center={kind==='loading'}>{title}</T>
    {!!body&&<T color={p.soft} center={kind==='loading'}>{body}</T>}
    {children}
  </View>;
}
