import React from 'react';
import {Pressable,ScrollView,Text,View} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {corpus} from '../../sources';
import {authorName} from '../../sources/titles';
import {prayerCatalog} from '../../sources/prayers';
import {availability,resolveLayers} from '../layers';
import type {State} from '../model';
import {lineLabel,marker,pageOf,positionLabel,ref,titleFor} from '../reading';
import {Button,font,T,useUI} from '../ui';
import {Sheet} from './controls';
import {minRowHeight,type ReadRow} from './window';

type Props={row:ReadRow;s:State};
export function LineDetails({row,s,toggle,close}:{toggle:()=>void;close:()=>void}&Props){
  const {p,t,lang}=useUI();
  const {at,line}=row;
  const saved=s.bookmarks.includes(line.id);
  const label=saved?t('Remove bookmark','बुकमार्क हटाएँ','ਨਿਸ਼ਾਨ ਹਟਾਓ'):t('Bookmark this line','पंक्ति सहेजें','ਪੰਕਤੀ ਸੰਭਾਲੋ');
  const part=positionLabel(at,lang);
  const info=availability(line,s);
  const reference=ref(line,lang);
  const credit=authorName(line.author,lang);
  const edition=corpus.editions.find(e=>e.id===line.edition);
  const prayer=prayerCatalog.find(entry=>entry.id===at.seq);
  const sequence=prayer?.key==='BNCP'?t('Benti Chaupai','बेनती चौपई','ਬੇਨਤੀ ਚੌਪਈ'):
    prayer?.key==='TPSS'?t('Sravag Sudh','स्रावग सुध','ਸ੍ਰਾਵਗ ਸੁਧ'):
    prayer?.key==='ANND'?t('Full Anand · 40 pauris','पूरा आनंद · 40 पौड़ियाँ','ਪੂਰਾ ਅਨੰਦ · 40 ਪਉੜੀਆਂ'):
    prayer?.key==='ARDS'?t('Dasam opening and Panthic prayer','दसम की आरंभिक पौड़ी और पंथक अरदास','ਦਸਮ ਦੀ ਪਹਿਲੀ ਪਉੜੀ ਤੇ ਪੰਥਕ ਅਰਦਾਸ'):'';
  const titles={
    original:t('Original','मूल पाठ','ਮੂਲ ਪਾਠ'),roman:t('Roman pronunciation','रोमन उच्चारण','ਰੋਮਨ ਉਚਾਰਨ'),
    devanagari:t('Devanagari pronunciation','देवनागरी उच्चारण','ਦੇਵਨਾਗਰੀ ਉਚਾਰਨ'),
    meaning:t('Reading aid','सरल भाव','ਸੌਖਾ ਭਾਵ'),
    translation:line.translations?.[s.language]?.edition!=='macauliffe-1909-1'?t('Working translation','प्रारंभिक अनुवाद','ਮੁੱਢਲਾ ਅਨੁਵਾਦ'):t('Historical translation','ऐतिहासिक अनुवाद','ਇਤਿਹਾਸਕ ਅਨੁਵਾਦ'),
    fallback:t('Reading options','पढ़ने के विकल्प','ਪਾਠ ਦੀਆਂ ਸੈਟਿੰਗਾਂ')
  };
  return <Sheet title={part} close={close}>
    <ScrollView contentContainerStyle={{padding:16,paddingTop:2,gap:12}}>
      <Button id="bookmark-line" secondary={saved} icon={saved?'bookmark':'bookmark-outline'} label={label} action={toggle}/>
      <T size={14} color={p.soft}>{[titleFor(at,lang),part===reference?'':reference,lineLabel(at.index,lang)].filter(Boolean).join(' · ')}</T>
      {resolveLayers(line,s).map(layer=><View key={layer.kind} style={{gap:4}}>
        <T size={14} heavy color={p.action}>{titles[layer.kind]}</T>
        <Text selectable style={{color:p.ink,fontFamily:font(layer.text),fontSize:layer.size,lineHeight:Math.ceil(layer.size*Math.max(1.65,s.gap))}}>{layer.text}</Text>
        {layer.attribution&&<T color={p.soft} size={13}>{layer.attribution}</T>}
      </View>)}
      {info.noNote&&<T size={14} color={p.soft}>{t('There’s no reading note for this line yet.','इस पंक्ति का सरल भाव अभी नहीं है।','ਇਸ ਪੰਕਤੀ ਦਾ ਸੌਖਾ ਭਾਵ ਹਾਲੇ ਨਹੀਂ ਹੈ।')}</T>}
      {info.noTranslation&&<T size={14} color={p.soft}>{t('No translation is available for this line in your selected language.','चुनी भाषा में इस पंक्ति का अनुवाद उपलब्ध नहीं है।','ਚੁਣੀ ਭਾਸ਼ਾ ਵਿਚ ਇਸ ਪੰਕਤੀ ਦਾ ਅਨੁਵਾਦ ਨਹੀਂ ਮਿਲਿਆ।')}</T>}
      {credit?<T heavy>{credit}</T>:null}
      {edition&&<T color={p.soft} size={14}>{[edition.source,prayer?.key,sequence].filter(Boolean).join(' · ')}</T>}
      {at.seq==='rehraas-sahib'&&<T size={14} color={p.soft}>{t('Shabad OS Rehras Sahib (S.). Your family’s order may differ.',
        'Shabad OS रहरास साहिब (स.)। आपके परिवार का क्रम अलग हो सकता है।',
        'Shabad OS ਰਹਰਾਸਿ ਸਾਹਿਬ (ਸ.)। ਤੁਹਾਡੇ ਪਰਿਵਾਰ ਦਾ ਕ੍ਰਮ ਵੱਖਰਾ ਹੋ ਸਕਦਾ ਹੈ।')}</T>}
      <T size={14} color={p.soft}>{t('Pronunciation guides are approximate. The plain-language notes are one possible reading.',
        'उच्चारण केवल मदद के लिए है। सरल भाव समझने का एक नज़रिया है।',
        'ਉਚਾਰਨ ਸਿਰਫ਼ ਮਦਦ ਲਈ ਹੈ। ਸੌਖਾ ਭਾਵ ਸਮਝਣ ਦਾ ਇੱਕ ਨਜ਼ਰੀਆ ਹੈ।')}</T>
    </ScrollView>
  </Sheet>;
}

export const Verse=React.memo(function Verse({s,row,saved,highlight,show,label}:{label?:string;saved:boolean;highlight:boolean;show:(row:ReadRow)=>void}&Props){
  const {lang,p,t}=useUI();
  const {at,line}=row;
  const layers=resolveLayers(line,s);
  const location=[label,marker(at,lang)].filter(Boolean).join(' · ');
  const details=t('Source and bookmark','स्रोत और बुकमार्क','ਸਰੋਤ ਤੇ ਨਿਸ਼ਾਨ');
  const status=saved?t('Bookmarked','सहेजी गई','ਸੰਭਾਲੀ ਹੋਈ'):'';
  const focus=highlight?t('Selected line','चुनी पंक्ति','ਚੁਣੀ ਪੰਕਤੀ'):'';
  const spoken=[location,focus,...layers.map(l=>l.kind==='translation'?t('Translation','अनुवाद','ਅਨੁਵਾਦ')+'. '+l.text:l.kind==='meaning'?t('Meaning','भाव','ਭਾਵ')+'. '+l.text:l.text),status].filter(Boolean).join('. ');
  const page=pageOf(at.seq);
  const testID='reader-line-'+(page?page+'-':'')+(at.index+1);
  return <Pressable testID={testID} accessible accessibilityRole="button" accessibilityLabel={spoken} accessibilityHint={details} onPress={()=>show(row)}
    style={({pressed})=>({minHeight:minRowHeight,backgroundColor:pressed||highlight?p.mint:'transparent',
      paddingTop:location?16:10,paddingBottom:12,paddingHorizontal:18,gap:6})}>
    {highlight&&<View style={{position:'absolute',left:0,top:2,bottom:2,width:3,backgroundColor:p.action}}/>}
    {location&&<View style={{flexDirection:'row',gap:12,alignItems:'center',marginBottom:4}}>
      <T size={14} heavy color={p.action} style={{flexShrink:1}}>{location}</T>
      <View style={{height:1,flex:1,backgroundColor:p.edge}}/>
    </View>}
    {layers.map((layer,index)=>{
      const first=index===0;
      const tone=layer.kind==='fallback'?p.soft:first?p.ink:layer.kind==='roman'||layer.kind==='devanagari'?p.action:p.soft;
      const label=s.translation&&s.meaning&&(layer.kind==='translation'||layer.kind==='meaning')
        ?layer.kind==='translation'?t('Translation','अनुवाद','ਅਨੁਵਾਦ'):t('Meaning','भाव','ਭਾਵ')
        :undefined;
      return <View key={layer.kind} style={{gap:4}}>
        {label&&<T heavy size={13} color={p.action}>{label}</T>}
        <T color={tone} size={layer.size} linespace={layer.kind==='original'||first?s.gap:Math.max(1.45,s.gap-0.15)}>
          {layer.text}
        </T>
        {layer.kind==='translation'&&layer.attribution?.includes('Macauliffe')&&<T color={p.soft} size={13}>{layer.attribution}</T>}
      </View>;
    })}
    {saved&&<View style={{position:'absolute',right:2,top:11}}><Ionicons name="bookmark" size={14} color={p.action}/></View>}
  </Pressable>;
});
