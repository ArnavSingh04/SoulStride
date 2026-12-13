import React from 'react';
import {View} from 'react-native';
import {Button,Chip,Label,Panel,Row,T,useUI} from './ui';
import {byId,passage} from './content';
import {corpus} from '../sources';
import type {State} from './model';
export function Reader({s,save,focus,open}:{s:State;save:(s:State)=>Promise<boolean>;focus?:string;open:(id:string)=>void}){
  const {lang,t,p,read,ang}=useUI();
  if(!focus)return <>
    <T heading size={32}>{read}</T>
    <T color={p.soft}>{t('Verified excerpts · available offline','सत्यापित अंश · ऑफ़लाइन उपलब्ध','ਤਸਦੀਕ ਕੀਤੇ ਅੰਸ਼ · ਔਫਲਾਈਨ ਉਪਲਬਧ')}</T>
    {s.lastLine&&byId.has(s.lastLine)&&<Button label={t('Resume reading','आगे पढ़ें','ਅੱਗੇ ਪੜ੍ਹੋ')} action={()=>open(s.lastLine!)}/>}
    {corpus.passages.map(item=><Row key={item.id} icon="book-outline" action={()=>open(item.lineIds[0])} label={item.title[lang]} detail={ang+' '+byId.get(item.lineIds[0])?.ang}/>)}
    {!!s.bookmarks.length&&<Label>{t('Bookmarks','बुकमार्क','ਨਿਸ਼ਾਨ')}</Label>}
    {s.bookmarks.map(id=><Row key={id} icon="bookmark" action={()=>open(id)} label={byId.get(id)?.original??id}/>)}
  </>;
  const part=passage(corpus.passages.find(a=>a.lineIds.includes(focus))?.id??'');
  return <>
    <T size={25} heading>{part?.title[lang]}</T>
    <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
      <Chip chosen={s.roman} label={t('Roman','रोमन','ਰੋਮਨ')} action={()=>save({...s,roman:!s.roman})}/>
      <Chip label="A−" action={()=>save({...s,size:Math.max(18,s.size-2)})}/>
      <Chip label="A+" action={()=>save({...s,size:Math.min(42,s.size+2)})}/>
    </View>
    {part?.lineIds.map(id=>{
      const l=byId.get(id)!;
      const marked=s.bookmarks.includes(id);
      return <Panel warm={focus===id} key={id}>
        <T size={13} heavy color={focus===id?p.deep:p.soft}>{ang} {l.ang} · {id}</T>
        <T size={s.size} linespace={s.gap}>{l.original}</T>
        {s.roman&&l.roman&&<T color={p.soft}>{l.roman}</T>}
        <View style={{alignSelf:'flex-start'}}><Chip chosen={marked} label={marked?t('Saved','सहेजा','ਸੰਭਾਲਿਆ'):t('Bookmark','बुकमार्क','ਨਿਸ਼ਾਨ ਲਾਓ')} action={()=>save({...s,lastLine:id,bookmarks:marked?s.bookmarks.filter(b=>b!==id):[id,...s.bookmarks]})}/></View>
      </Panel>;
    })}
    <T color={p.soft} size={14}>{t('Original text only where a reading aid is unavailable.','जहाँ उच्चारण उपलब्ध नहीं है, वहाँ केवल मूल पाठ है।','ਜਿੱਥੇ ਉਚਾਰਨ ਉਪਲਬਧ ਨਹੀਂ, ਉੱਥੇ ਸਿਰਫ਼ ਮੂਲ ਪਾਠ ਹੈ।')}</T>
    <T size={14}>{corpus.editions[0].name}</T>
  </>;
}
