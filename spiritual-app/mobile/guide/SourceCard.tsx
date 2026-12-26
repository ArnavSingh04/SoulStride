import React,{useState} from 'react';
import {Keyboard,Pressable,View} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {Line} from '../../shared/v1';
import {authorName} from '../../sources/titles';
import {resolveLayers} from '../layers';
import type {State} from '../model';
import {locate} from '../reading';
import {T,useUI} from '../ui';
import {cardLayers,guideCitation} from './citation';

// A concise source card under a Guide answer. Collapsed it shows the place
// and the first reading layer the learner chose. Expanded it shows the
// author and every chosen layer for this exact line, then opens the Reader
// at the same occurrence. Back from the Reader restores this conversation.
// Secondary text never drops below 15 so it stays readable at default size.
export function SourceCard({line,s,index,open}:{line:Line;s:State;index:number;open:(target:ReturnType<typeof locate>)=>void}){
  const {p,lang,t}=useUI();
  const [expanded,expand]=useState(false);
  const {reference,preview,label}=guideCitation(line,s,lang);
  const layers=cardLayers(resolveLayers(line,s),lang);
  const author=line.author?authorName(line.author,lang):'';
  const read=()=>{Keyboard.dismiss();open(locate(line.id))};
  const more=layers.length>1||!!author;
  return <View testID={'citation-'+index} style={{backgroundColor:p.card,borderRadius:14,borderWidth:1,borderColor:p.edge,overflow:'hidden'}}>
    <Pressable testID={'citation-toggle-'+index} accessibilityRole="button" accessibilityState={{expanded}}
      accessibilityLabel={reference} accessibilityHint={more?t('Shows more about this source','इस स्रोत के बारे में और दिखाता है','ਇਸ ਸਰੋਤ ਬਾਰੇ ਹੋਰ ਵਿਖਾਉਂਦਾ ਹੈ'):
        t('Opens this line in context','पूरे अंश में यह पंक्ति खोलें','ਪੂਰੇ ਪ੍ਰਸੰਗ ਵਿਚ ਇਹ ਪੰਕਤੀ ਖੋਲ੍ਹੋ')}
      onPress={more?()=>expand(v=>!v):read}
      style={({pressed})=>({padding:14,gap:8,minHeight:48,backgroundColor:pressed?p.mint:p.card})}>
      <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
        <Ionicons name="book-outline" size={20} color={p.action}/>
        <View style={{flex:1}}><T heavy size={15} color={p.action}>{reference}</T></View>
        <Ionicons name={more?(expanded?'chevron-up':'chevron-down'):'arrow-forward'} size={20} color={p.action}/>
      </View>
      {!!label&&<T size={15} color={p.soft}>{label}</T>}
      {preview&&<T size={Math.max(17,Math.min(preview.size,22))} linespace={s.gap}>{preview.text}</T>}
      {!expanded&&!!preview?.attribution&&<T size={15} color={p.soft}>{preview.attribution}</T>}
    </Pressable>
    {expanded&&<View style={{paddingHorizontal:14,paddingBottom:14,gap:10}}>
      {!!author&&<T size={15} color={p.soft}>{author}</T>}
      {layers.slice(1).map(layer=><View key={layer.kind} style={{gap:2}}>
        <T size={15} heavy color={p.soft}>{layer.label}</T>
        <T size={Math.max(16,Math.min(layer.size,20))} linespace={s.gap}>{layer.text}</T>
        {!!layer.attribution&&<T size={15} color={p.soft}>{layer.attribution}</T>}
      </View>)}
      <Pressable testID={'citation-open-'+index} accessibilityRole="button" onPress={read}
        accessibilityLabel={t('Read in context','पूरा अंश पढ़ें','ਪੂਰਾ ਅੰਸ਼ ਪੜ੍ਹੋ')}
        style={({pressed})=>({flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,minHeight:48,borderRadius:12,
          backgroundColor:pressed?p.edge:p.mint})}>
        <T size={16} heavy color={p.action}>{t('Read in context','पूरा अंश पढ़ें','ਪੂਰਾ ਅੰਸ਼ ਪੜ੍ਹੋ')}</T>
        <Ionicons name="arrow-forward" size={18} color={p.action}/>
      </Pressable>
    </View>}
  </View>;
}
