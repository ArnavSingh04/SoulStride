import React from 'react';
import {Pressable,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {State} from './model';
import {colors,paletteNames,radius,space,type Colors,type PaletteName} from './theme';
import {T,useUI} from './ui';
import {Group,Options,Toggle,type Save} from './Controls';

// A miniature of a real screen in the candidate palette: a heading, a line
// of secondary text, a selected row and a primary button. It follows the
// current light or dark appearance and the high contrast setting.
function Swatch({c}:{c:Colors}){
  return <View accessible={false} importantForAccessibility="no-hide-descendants"
    style={{backgroundColor:c.paper,borderRadius:radius.sm,padding:8,gap:5,borderWidth:1,borderColor:c.edge}}>
    <View style={{height:7,width:'72%',borderRadius:4,backgroundColor:c.ink}}/>
    <View style={{height:5,width:'52%',borderRadius:4,backgroundColor:c.soft}}/>
    <View style={{flexDirection:'row',alignItems:'center',gap:5,backgroundColor:c.mint,borderRadius:6,padding:5}}>
      <View style={{width:9,height:9,borderRadius:5,borderWidth:2,borderColor:c.amber,backgroundColor:c.action}}/>
      <View style={{height:5,flex:1,borderRadius:4,backgroundColor:c.action}}/>
    </View>
    <View style={{height:14,borderRadius:7,backgroundColor:c.action,justifyContent:'center',paddingHorizontal:6}}>
      <View style={{height:4,width:'46%',borderRadius:3,backgroundColor:c.on}}/>
    </View>
  </View>;
}
export function AppearanceSettings({s,save}:{s:State;save:Save}){
  const {t,p,dark,palette}=useUI();
  const {width,fontScale}=useWindowDimensions();
  const stacked=width/fontScale<330;
  const names:Record<PaletteName,[string,string]>={
    teal:[t('Teal','टील','ਟੀਲ'),t('The original calm green-blue','मूल शांत हरा-नीला','ਮੂਲ ਸ਼ਾਂਤ ਹਰਾ-ਨੀਲਾ')],
    saffron:[t('Saffron','केसरी','ਕੇਸਰੀ'),t('Warm saffron with deep indigo','गहरे नीले के साथ केसरी','ਗੂੜ੍ਹੇ ਨੀਲੇ ਨਾਲ ਕੇਸਰੀ')],
    earth:[t('Earth','मिट्टी','ਮਿੱਟੀ'),t('Quiet paper, walnut and ochre','सादा काग़ज़, अखरोटी और गेरुआ','ਸਾਦਾ ਕਾਗ਼ਜ਼, ਅਖਰੋਟੀ ਤੇ ਗੇਰੂਆ')]
  };
  const chosen=t('Selected','चुना गया','ਚੁਣਿਆ');
  return <Group label={t('Appearance','दिखावट','ਦਿੱਖ')}>
    <View testID="appearance" style={{gap:space.sm}}>
      <View style={{paddingHorizontal:space.lg}}><T size={15} heavy>{t('Light or dark','हल्का या गहरा','ਹਲਕਾ ਜਾਂ ਗੂੜ੍ਹਾ')}</T></View>
      <Options id="theme" selected={s.theme} select={theme=>void save({...s,theme})}
        items={[['system',t('Device','फ़ोन जैसा','ਫ਼ੋਨ ਵਾਂਗ')],['light',t('Light','हल्का','ਹਲਕਾ')],['dark',t('Dark','गहरा','ਗੂੜ੍ਹਾ')]]}/>
      <View style={{paddingHorizontal:space.lg,paddingTop:space.sm}}><T size={15} heavy>{t('Colours','रंग','ਰੰਗ')}</T></View>
      <View accessibilityRole="radiogroup" style={{flexDirection:stacked?'column':'row',gap:space.sm,paddingHorizontal:space.lg}}>
        {paletteNames.map(name=>{
          const on=palette===name,[label,detail]=names[name];
          return <Pressable key={name} testID={'palette-'+name} accessibilityRole="radio" accessibilityState={{checked:on}}
            accessibilityLabel={[label,detail,on?chosen:''].filter(Boolean).join('. ')}
            onPress={()=>void save({...s,palette:name})}
            style={({pressed})=>({flex:stacked?undefined:1,flexDirection:stacked?'row':'column',gap:space.sm,padding:space.sm,minHeight:48,
              borderRadius:radius.md,borderWidth:on?2:1,borderColor:on?p.action:p.line,backgroundColor:pressed||on?p.mint:p.card,alignItems:stacked?'center':'stretch'})}>
            <View style={{width:stacked?96:undefined}}><Swatch c={colors(name,dark,!!s.contrast)}/></View>
            <View style={{flex:stacked?1:undefined,gap:2}}>
              <View style={{flexDirection:'row',alignItems:'center',gap:4}}>
                <Ionicons name={on?'checkmark-circle':'ellipse-outline'} size={18} color={on?p.action:p.soft}/>
                <View style={{flexShrink:1}}><T heavy size={15}>{label}</T></View>
              </View>
              {stacked&&<T size={14} color={p.soft}>{detail}</T>}
            </View>
          </Pressable>;
        })}
      </View>
      {!stacked&&<View style={{paddingHorizontal:space.lg}}><T size={14} color={p.soft}>{names[palette][1]}</T></View>}
    </View>
    <Toggle id="contrast" label={t('High contrast','अधिक कंट्रास्ट','ਵੱਧ ਕੰਟਰਾਸਟ')}
      detail={t('Stronger text and outlines in every palette','हर रंग में गहरे अक्षर और किनारे','ਹਰ ਰੰਗ ਵਿੱਚ ਗੂੜ੍ਹੇ ਅੱਖਰ ਤੇ ਕਿਨਾਰੇ')}
      checked={!!s.contrast} onChange={contrast=>void save({...s,contrast})}/>
    <Toggle id="reduce-motion" label={t('Reduce motion','कम गति','ਘੱਟ ਹਿਲਜੁਲ')}
      detail={t('Jump instead of scrolling smoothly. Android’s setting also applies.','धीरे स्क्रॉल के बजाय सीधे जाएँ। Android की सेटिंग भी लागू होती है।','ਹੌਲੀ ਸਕ੍ਰੋਲ ਦੀ ਥਾਂ ਸਿੱਧਾ ਜਾਓ। Android ਦੀ ਸੈਟਿੰਗ ਵੀ ਲਾਗੂ ਹੁੰਦੀ ਹੈ।')}
      checked={!!s.reduceMotion} onChange={reduceMotion=>void save({...s,reduceMotion})}/>
  </Group>;
}
