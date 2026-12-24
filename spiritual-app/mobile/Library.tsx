import React,{useState} from 'react';
import {FlatList,Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {corpus} from '../sources';
import {lineById} from '../sources/reader';
import {resolveLayers} from './layers';
import type {State} from './model';
import {granthLabel,lastAng,lastTarget,markedTarget,occurrence,positionLabel,prayerTitle,resume,titleFor,type Target} from './reading';
import {T,useUI} from './ui';
import {Divider,Item,Sheet,Tool} from './reader/controls';
import {SearchSheet} from './reader/SearchSheet';
export {Reading} from './reader/Reading';

export type Open=(target:Target|undefined)=>void;
type Props={s:State;open:Open;openAa:()=>void;onLive:()=>void};
export function Library({s,open,openAa,onLive}:Props){
  const {lang,t,p,read}=useUI();
  const [panel,show]=useState<'search'|'bookmarks'>();
  const [expanded,expand]=useState(false);
  const {fontScale,width}=useWindowDimensions();
  const start=t('From beginning','शुरू से','ਸ਼ੁਰੂ ਤੋਂ');
  const again=t('Resume','आगे पढ़ें','ਅੱਗੇ ਪੜ੍ਹੋ');
  const bookmarks=t('Bookmarks','बुकमार्क','ਨਿਸ਼ਾਨ');
  const live=t('Follow Live','साथ पढ़ें','ਨਾਲ ਪੜ੍ਹੋ');
  const search=t('Find a passage','अंश खोजें','ਅੰਸ਼ ਲੱਭੋ');
  const options=t('Reading options','पढ़ने के विकल्प','ਪਾਠ ਦੀਆਂ ਸੈਟਿੰਗਾਂ');
  const saved=lastTarget(s),ang=lastAng(s);
  const prayers=corpus.prayers.filter(prayer=>prayer.complete);
  const extra=prayers.length-4;
  const toggle=expanded?t('Show fewer','कम दिखाएँ','ਘੱਟ ਦਿਖਾਓ'):
    t('More prayers','और पाठ','ਹੋਰ ਪਾਠ')+' · '+extra;
  const select=(target:Target)=>{show(undefined);open(target)};
  const stacked=width/fontScale<282;
  return <View style={{flex:1}}>
    <View style={{flexDirection:'row',alignItems:'center',paddingLeft:16,paddingRight:6,paddingVertical:4}}>
      <View style={{flex:1}}><T heading size={23}>{read}</T></View>
      <Tool id="layers" label={options} onPress={openAa}/>
      <Tool id="open-search" label={search} icon="search-outline" onPress={()=>show('search')}/>
    </View>
    <ScrollView contentContainerStyle={{paddingBottom:20}}>
      {saved&&<View style={{paddingHorizontal:12,paddingVertical:6}}>
        <Item id="resume-reading" label={again+' · '+titleFor(saved,lang)} detail={positionLabel(saved,lang)}
          icon="book-outline" right="arrow-forward" selected onPress={()=>open(saved)}/>
      </View>}
      <View style={{paddingHorizontal:16,paddingTop:10,paddingBottom:4}}>
        <T size={14} heavy color={p.action}>{t('Daily prayers','नित्य पाठ','ਨਿੱਤ ਦੇ ਪਾਠ')}</T>
      </View>
      {prayers.slice(0,expanded?prayers.length:4).map(prayer=>{
        const savedPrayer=s.positions[prayer.id]&&resume(s,prayer.id);
        const more=savedPrayer&&(savedPrayer.index||savedPrayer.offset)?savedPrayer:undefined;
        const title=prayerTitle(prayer,lang);
        return <View key={prayer.id}>
          <View style={{flexDirection:stacked?'column':'row',alignItems:stacked?'stretch':'center',paddingRight:10}}>
            <Pressable testID={prayer.id} onPress={()=>open(occurrence(prayer.id,0))} accessibilityRole="button"
              accessibilityLabel={title+' · '+start} style={({pressed})=>({flex:stacked?undefined:1,minHeight:54,paddingLeft:16,paddingRight:6,
                paddingVertical:8,flexDirection:'row',alignItems:'center',gap:10,backgroundColor:pressed?p.mint:'transparent'})}>
              <View style={{flex:1}}>
                <T size={17} heavy>{title}</T>
                {!!more&&<T size={14} color={p.soft}>{start}</T>}
              </View>
              {!more&&<Ionicons name="chevron-forward" color={p.soft} size={18}/>}
            </Pressable>
            {more&&<Pressable testID={'resume-'+prayer.id} accessibilityRole="button"
              accessibilityLabel={[again,title,positionLabel(more,lang)].join('. ')} onPress={()=>open(more)}
              style={({pressed})=>({minHeight:48,paddingHorizontal:8,marginLeft:stacked?8:0,minWidth:62,alignSelf:stacked?'flex-start':'center',
                backgroundColor:pressed?p.mint:'transparent',borderRadius:12,alignItems:'center',justifyContent:'center'})}>
              <T size={14} color={p.action} heavy>{again}</T>
            </Pressable>}
          </View>
          <Divider/>
        </View>;
      })}
      {extra>0&&<Pressable testID="more-prayers" onPress={()=>expand(!expanded)}
        accessibilityRole="button" accessibilityLabel={toggle} accessibilityState={{expanded}}
        style={({pressed})=>({minHeight:48,paddingHorizontal:16,paddingVertical:8,flexDirection:'row',gap:6,
          alignItems:'center',backgroundColor:pressed?p.mint:'transparent'})}>
        <T size={15} heavy color={p.action} style={{flexShrink:1}}>{toggle}</T>
        <Ionicons name={expanded?'chevron-up':'chevron-down'} size={18} color={p.action}/>
      </Pressable>}
      <View style={{height:8}}/>
      <Item id="granth" icon="library-outline" label={granthLabel(lang)} detail={ang?again+' · '+positionLabel(ang,lang):
        t('1,430 Angs','1,430 अंग','1,430 ਅੰਗ')} onPress={()=>open(ang??occurrence('ang:1',0))}/>
      <Item id="follow-live" icon="radio-outline" label={live} onPress={onLive}/>
      <Item id="bookmarks" icon="bookmark-outline" label={bookmarks+(s.bookmarks.length?' · '+s.bookmarks.length:'')} onPress={()=>show('bookmarks')}/>
    </ScrollView>
    {panel==='search'&&<SearchSheet s={s} select={select} close={()=>show(undefined)}/>}
    {panel==='bookmarks'&&<Sheet title={bookmarks} expanded close={()=>show(undefined)}>
      <FlatList data={s.bookmarks} keyExtractor={id=>id}
        ListEmptyComponent={<View style={{padding:18,gap:12}}>
          <Ionicons name="bookmark-outline" color={p.action} size={26}/>
          <T color={p.soft}>{t('While reading, tap a line to save it here.',
            'पढ़ते समय किसी पंक्ति को यहाँ सहेजने के लिए उस पर टैप करें।',
            'ਪੜ੍ਹਦਿਆਂ ਕਿਸੇ ਪੰਕਤੀ ਨੂੰ ਇੱਥੇ ਸੰਭਾਲਣ ਲਈ ਉਸ ਉੱਤੇ ਟੈਪ ਕਰੋ।')}</T>
        </View>}
        renderItem={({item:id,index})=>{
          const at=markedTarget(s,id);
          const line=lineById(id),sample=line&&resolveLayers(line,s).find(l=>l.kind!=='fallback');
          if(!at)return <View style={{padding:16}}><T color={p.soft}>{t('Saved passage unavailable','सहेजा अंश उपलब्ध नहीं है','ਸੰਭਾਲਿਆ ਅੰਸ਼ ਉਪਲਬਧ ਨਹੀਂ ਹੈ')}</T></View>;
          return <Item id={'saved-'+index} label={titleFor(at,lang)+' · '+positionLabel(at,lang)} detail={sample?.text} onPress={()=>select(at)}/>;
        }}/>
    </Sheet>}
  </View>;
}
