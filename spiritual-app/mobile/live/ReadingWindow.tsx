import React,{useRef,type ReactNode} from 'react';
import {Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {lineById} from '../../sources/reader';
import {Layers} from '../Controls';
import {resolveLayers} from '../layers';
import {adjacent,type Target} from '../reading';
import type {State} from '../model';
import {T,useUI} from '../ui';
import type {LiveView} from './follow';

type Props={
  s:State;current:Target;display:LiveView['display'];focus:number;browse:()=>void;
  choose:(at:Target)=>void;children:ReactNode;
};

// Scroll for a new occurrence or an explicit rejoin. Confidence changes,
// silence and repeated hits do not move the mounted reading surface.
export function ReadingWindow({s,current,display,focus,browse,choose,children}:Props){
  const {t,p}=useUI();
  const {height}=useWindowDimensions();
  const scroll=useRef<ScrollView>(null);
  const viewport=useRef(0);
  const focused=useRef('');
  const key=current.seq+'-'+current.index+'-'+focus;
  const line=lineById(current.id);
  const muted=display==='held'||display==='manual'||display==='browsing';
  const id=display==='match'?'matched-line':display==='held'?'previous-suggestion':
    display==='pinned'?'pinned-line':display==='browsing'?'browsing-line':'manual-line';
  // Surrounding lines follow source order, across an Ang boundary when needed.
  const step=(from:Target|undefined,direction:1|-1)=>from&&adjacent(from,direction);
  const before=step(current,-1),after=step(current,1),later=step(after,1);
  const neighbour=(at:Target|undefined,direction:1|-1)=>{
    const line=at&&lineById(at.id);
    if(!at||!line)return null;
    const label=direction<0?t('Previous line','पिछली पंक्ति','ਪਿਛਲੀ ਪੰਕਤੀ'):t('Next line','अगली पंक्ति','ਅਗਲੀ ਪੰਕਤੀ');
    // A decorative Ionicons glyph can be included in Android’s merged label
    // even when marked inaccessible. Speak only what the reader selected.
    const spoken=[label,...resolveLayers(line,s).flatMap(layer=>layer.kind==='translation'&&layer.attribution?
      [layer.text,layer.attribution]:[layer.text])].join(' · ');
    return <Pressable key={at.seq+'-'+at.index} testID={direction<0?'pin-previous':at===later?'pin-later':'pin-next'} accessibilityRole="button" accessibilityLabel={spoken}
      accessibilityHint={t('Pin this line','पंक्ति पिन करें','ਪੰਕਤੀ ਪਿੰਨ ਕਰੋ')} onPress={()=>choose(at)}
      style={({pressed})=>({minHeight:48,gap:4,paddingHorizontal:6,paddingVertical:4,borderRadius:12,backgroundColor:pressed?p.mint:'transparent'})}>
      <View style={{flexDirection:'row',alignItems:'center',gap:6}}>
        <T size={13} color={p.soft} heavy>{label}</T>
        <Ionicons accessible={false} name="pin-outline" color={p.soft} size={15}/>
      </View>
      <Layers s={s} line={line}/>
    </Pressable>;
  };
  return <ScrollView ref={scroll} testID="live-reading" onScrollBeginDrag={browse}
    onLayout={event=>{viewport.current=event.nativeEvent.layout.height}}
    contentContainerStyle={{paddingHorizontal:16,paddingVertical:6,gap:10}}>
    {neighbour(before,-1)}
    {line&&<View key={key} testID={id} onLayout={event=>{
      if(focused.current===key||display==='browsing')return;
      focused.current=key;
      const box=event.nativeEvent.layout;
      const room=(viewport.current||height-230)-box.height;
      const before=Math.max(6,room*.45);
      const y=Math.max(0,box.y-before);
      scroll.current?.scrollTo({y,animated:false});
    }} style={{padding:12,borderRadius:14,borderColor:muted?p.edge:p.mint,borderWidth:1,backgroundColor:muted?p.card:p.mint}}>
      <Layers s={s} line={line}/>
    </View>}
    {neighbour(after,1)}
    {neighbour(later,1)}
    {children}
  </ScrollView>;
}
