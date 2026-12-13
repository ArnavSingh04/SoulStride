import React,{useState} from 'react';
import {TextInput,View} from 'react-native';
import {randomUUID} from 'expo-crypto';
import {corpus} from '../sources';
import {Button,Chip,Label,Panel,Row,T,useUI} from './ui';
import {allowReminders} from './reminders';
import {clock,key,record,updateSlot} from './routine';
import type {Occurrence,State} from './model';
import {resume} from './reading';
import type {Open} from './Library';

export function Routine({s,save,open,denied}:{s:State;save:(s:State)=>Promise<boolean>;open:Open;denied:boolean}){
  const {lang,t,p}=useUI();
  const [edit,setEdit]=useState<Occurrence>();
  const [time,setTime]=useState('');
  const [warning,warn]=useState(false);
  const [remove,confirm]=useState(false);
  const [busy,wait]=useState(false);
  const start=(slot:Occurrence)=>{setEdit(slot);setTime(clock(slot));confirm(false);warn(false)};
  const now=new Date();
  const weekdays={en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],hi:['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'],pa:['ਐਤ','ਸੋਮ','ਮੰਗਲ','ਬੁੱਧ','ਵੀਰ','ਸ਼ੁੱਕਰ','ਸ਼ਨੀ']}[lang];
  const title=(id:string)=>corpus.prayers.find(x=>x.id===id)?.title[lang]??id;
  const valid=/^([01]?\d|2[0-3]):[0-5]\d$/.test(time)&&!!edit?.weekdays.length;
  const send=async()=>{
    if(!edit||!valid||busy)return;
    wait(true);
    try{
      const [hour,minute]=time.split(':').map(Number);
      const remind=edit.remind&&await allowReminders();
      const changed=s.routine.some(x=>x.id===edit.id&&x.prayer!==edit.prayer);
      const replace=changed?{...edit,id:randomUUID()}:edit;
      const routine=changed?s.routine.map(x=>x.id===edit.id?{...replace,hour,minute,remind}:x):updateSlot(s.routine,{...edit,hour,minute,remind});
      if(await save({...s,routine})){
        warn(edit.remind&&!remind);setEdit(undefined);
      }
    }finally{wait(false)}
  };
  const reorder=(id:string)=>{
    const list=[...s.routine],i=list.findIndex(x=>x.id===id);
    if(i<1)return;
    [list[i-1],list[i]]=[list[i],list[i-1]];
    save({...s,routine:list});
  };
  const cancel=t('Cancel','रद्द करें','ਰੱਦ ਕਰੋ');
  const heading=t('My routine','मेरी दिनचर्या','ਮੇਰਾ ਨੇਮ');
  if(edit)return <>
    <T heading size={28}>{heading}</T>
    <Label>{t('Choose a paath','पाठ चुनें','ਪਾਠ ਚੁਣੋ')}</Label>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>{corpus.prayers.map(prayer=>
      <Chip id={'use-'+prayer.id} key={prayer.id} label={prayer.title[lang]} chosen={edit.prayer===prayer.id} action={()=>setEdit({...edit,prayer:prayer.id})}/>)}</View>
    <Label>{t('Local time · 24 hours','स्थानीय समय · 24 घंटे','ਸਥਾਨਕ ਸਮਾਂ · 24 ਘੰਟੇ')}</Label>
    <TextInput testID="routine-time" accessibilityLabel={t('Time','समय','ਸਮਾਂ')} style={{color:p.ink,fontSize:23,backgroundColor:p.card,padding:14,borderWidth:1,borderColor:p.edge,borderRadius:14}} value={time}
      maxLength={5} placeholder="07:00" placeholderTextColor={p.soft} onChangeText={x=>setTime(x.length===4&&/^\d{4}$/.test(x)?x.slice(0,2)+':'+x.slice(2):x)}/>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>{weekdays.map((name,i)=>{
      const d=i+1,on=edit.weekdays.includes(d);
      return <Chip key={d} label={name} chosen={on} action={()=>setEdit({...edit,weekdays:on?edit.weekdays.filter(x=>x!==d):[...edit.weekdays,d].sort()})}/>;
    })}</View>
    {!valid&&<T live color={p.error}>{t('Enter a time like 07:30 and select a day.','07:30 जैसा समय डालें और दिन चुनें।','07:30 ਵਰਗਾ ਸਮਾਂ ਭਰੋ ਤੇ ਦਿਨ ਚੁਣੋ।')}</T>}
    <Row id="remind" label={t('Quiet reminder','शांत रिमाइंडर','ਬਿਨਾਂ ਆਵਾਜ਼ ਯਾਦ ਕਰਾਓ')} icon="notifications-outline" chosen={edit.remind} right={edit.remind?'checkmark-circle':'ellipse-outline'} action={()=>setEdit({...edit,remind:!edit.remind})}/>
    <Button id="save-slot" label={t('Save','सहेजें','ਸੰਭਾਲੋ')} disabled={!valid||busy} icon="checkmark" action={send}/>
    <Button secondary label={cancel} icon="close" action={()=>setEdit(undefined)}/>
    {s.routine.some(x=>x.id===edit.id)&&<Button secondary icon="trash-outline" label={remove?t('Confirm removal','हटाने की पुष्टि करें','ਹਟਾਉਣ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ'):t('Remove from routine','दिनचर्या से हटाएँ','ਨੇਮ ਵਿੱਚੋਂ ਹਟਾਓ')}
      action={async()=>{if(!remove){confirm(true);return}if(await save({...s,routine:s.routine.filter(x=>x.id!==edit.id)}))setEdit(undefined)}}/>}
  </>;
  const history=Object.entries(s.log).sort(([a],[b])=>b.localeCompare(a));
  return <>
    <T heading size={30}>{heading}</T>
    {(warning||denied)&&<T live color={p.error}>{t('Your routine is saved. Check notification permissions before turning reminders back on.','दिनचर्या सहेजी गई। रिमाइंडर के लिए सूचना की अनुमति जाँचें।','ਨੇਮ ਸੰਭਾਲਿਆ ਗਿਆ। ਯਾਦ ਕਰਾਉਣ ਲਈ ਸੂਚਨਾਵਾਂ ਦੀ ਇਜਾਜ਼ਤ ਵੇਖੋ।')}</T>}
    <Button id="add-slot" label={t('Add a paath','पाठ जोड़ें','ਪਾਠ ਸ਼ਾਮਲ ਕਰੋ')} icon="add" action={()=>start({id:randomUUID(),prayer:corpus.prayers[0].id,hour:7,minute:0,weekdays:[1,2,3,4,5,6,7],remind:false})}/>
    {!s.routine.length&&<T color={p.soft}>{t('Choose a prayer, the days you read it and an optional reminder. Add it again for a second sitting.','पाठ, दिन और चाहें तो रिमाइंडर चुनें। दोबारा पढ़ने के लिए वही पाठ फिर जोड़ें।','ਪਾਠ ਤੇ ਦਿਨ ਚੁਣੋ। ਚਾਹੋ ਤਾਂ ਯਾਦ ਕਰਾਉਣ ਦਾ ਸਮਾਂ ਰੱਖੋ। ਦੁਬਾਰਾ ਪੜ੍ਹਨ ਲਈ ਉਹੀ ਪਾਠ ਫੇਰ ਜੋੜੋ।')}</T>}
    {s.routine.map((x,i)=>{
      const done=!!s.log[key(x.id,now)];
      const today=x.weekdays.includes(now.getDay()+1);
      return <Panel key={x.id}>
        <Label>{clock(x)} · {x.weekdays.map(d=>weekdays[d-1]).join(' ')}</Label>
        <Row id={'slot-'+i} label={title(x.prayer)} icon={done?'checkmark-circle':'book-outline'} detail={x.remind?t('Quiet reminder on','शांत रिमाइंडर चालू','ਬਿਨਾਂ ਆਵਾਜ਼ ਯਾਦ ਕਰਾਉਣਾ ਚਾਲੂ'):undefined}
          action={()=>{const target=resume(s,x.prayer,false,x.id);if(target)open(target);else start(x)}}/>
        <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
          {today&&<Chip id={'done-'+i} chosen={done} label={done?t('Done today','आज पूरा हुआ','ਅੱਜ ਪੂਰਾ ਹੋਇਆ'):t('Mark complete','पूरा दर्ज करें','ਪੂਰਾ ਦਰਜ ਕਰੋ')} action={()=>save(record(s,x.id,new Date()))}/>}
          <Chip id={'edit-'+i} label={t('Edit','बदलें','ਬਦਲੋ')} action={()=>start(x)}/>
          {i>0&&<Chip label={t('Move up','ऊपर करें','ਉੱਪਰ ਕਰੋ')} action={()=>reorder(x.id)}/>}
        </View>
      </Panel>;
    })}
    {!!history.length&&<Label>{t('Recent completions','पूरे किए पाठ','ਕੀਤੇ ਪਾਠ')}</Label>}
    {history.slice(0,35).map(([k,id])=><T key={k}>{k.split('|')[0]} · {title(id)}</T>)}
  </>;
}
