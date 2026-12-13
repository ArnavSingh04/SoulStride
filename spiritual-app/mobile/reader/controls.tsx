import React,{type ReactNode} from 'react';
import {Modal,Pressable,StyleSheet,TextInput,View,useWindowDimensions,type TextInputProps} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';
import {T,useUI,type Icon} from '../ui';

export function Tool({id,label,icon,onPress,chosen,disabled,caption}:{
  id?:string;label:string;icon?:Icon;onPress:()=>void;chosen?:boolean;disabled?:boolean;caption?:string;
}){
  const {p}=useUI();
  return <Pressable accessibilityRole="button" testID={id} accessibilityLabel={label} accessibilityState={{selected:chosen,disabled}}
    onPress={onPress} disabled={disabled} style={({pressed})=>({alignItems:'center',justifyContent:'center',borderRadius:16,
      paddingHorizontal:6,paddingVertical:4,minHeight:48,minWidth:48,backgroundColor:pressed?p.mint:'transparent',opacity:disabled?0.5:1})}>
    {icon?<Ionicons name={icon} size={23} color={chosen?p.action:p.ink}/>:<T size={18} color={p.action} heavy>{caption??'Aa'}</T>}
  </Pressable>;
}
export function Item({id,label,detail,onPress,icon,right='chevron-forward',selected,children,accessibleText}:{
  id?:string;label:string;detail?:string;onPress:()=>void;icon?:Icon;right?:Icon|null;selected?:boolean;children?:ReactNode;accessibleText?:string;
}){
  const {p}=useUI();
  return <Pressable accessibilityRole="button" testID={id} accessibilityLabel={accessibleText??[label,detail].filter(Boolean).join('. ')}
    accessibilityState={{selected}} onPress={onPress}
    style={({pressed})=>({minHeight:54,flexDirection:'row',gap:12,paddingVertical:10,paddingHorizontal:16,
      borderRadius:14,backgroundColor:pressed||selected?p.mint:'transparent',alignItems:'center'})}>
    {icon&&<Ionicons name={icon} color={p.action} size={21}/>}
    <View style={{flex:1}}><T size={16} heavy>{label}</T>{!!detail&&<T size={14} color={p.soft}>{detail}</T>}</View>
    {children}
    {right&&<Ionicons name={right} size={18} color={p.soft}/>}
  </Pressable>;
}
export function Divider({inset=16}:{inset?:number}){
  const {p}=useUI();
  return <View style={{marginHorizontal:inset,height:StyleSheet.hairlineWidth,backgroundColor:p.edge}}/>;
}
export function Field(props:TextInputProps){
  const {p}=useUI();
  return <TextInput autoCorrect={false} autoCapitalize="none" returnKeyType="search" placeholderTextColor={p.soft}
    style={{minHeight:50,color:p.ink,borderRadius:14,backgroundColor:p.card,borderColor:p.edge,borderWidth:1,fontSize:16,
      paddingVertical:10,paddingHorizontal:13}} {...props}/>;
}
export function Sheet({children,title,close,back=false,expanded=false,footer}:{
  children:ReactNode;title:string;close:()=>void;back?:boolean;expanded?:boolean;footer?:ReactNode;
}){
  const {p,t}=useUI();
  const {height,fontScale}=useWindowDimensions();
  const full=expanded||height/fontScale<490;
  return <Modal transparent visible onRequestClose={close} animationType="none" statusBarTranslucent navigationBarTranslucent>
    <SafeAreaProvider>
      <View style={{flex:1,backgroundColor:'#041f2480',justifyContent:'flex-end'}}>
        <Pressable accessible={false} style={StyleSheet.absoluteFill} onPress={close}/>
        <SafeAreaView edges={['top','left','right']} pointerEvents="box-none"
          style={{maxHeight:'100%',justifyContent:'flex-end',flex:full?1:undefined}}>
          <SafeAreaView edges={['bottom']} accessibilityViewIsModal
            style={{maxHeight:'100%',flex:full?1:undefined,borderTopLeftRadius:22,borderTopRightRadius:22,backgroundColor:p.paper,overflow:'hidden'}}>
            <View style={{flexDirection:'row',alignItems:'center',gap:6,paddingVertical:5,paddingHorizontal:8}}>
              {back&&<Tool id="sheet-back" icon="arrow-back" label={t('Back','वापस','ਵਾਪਸ')} onPress={close}/>}
              <View style={{flex:1,paddingLeft:back?0:10}}><T size={19} heading>{title}</T></View>
              {!back&&<Tool id="sheet-close" icon="close" label={t('Close','बंद करें','ਬੰਦ ਕਰੋ')} onPress={close}/>}
            </View>
            {children}
            {footer}
          </SafeAreaView>
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  </Modal>;
}
