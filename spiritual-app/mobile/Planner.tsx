import React,{useEffect,useMemo,useState} from 'react';
import {AppState,Linking,Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import {DateTimePickerAndroid} from '@react-native-community/datetimepicker';
import Ionicons from '@expo/vector-icons/Ionicons';
import {randomUUID} from 'expo-crypto';
import {corpus} from '../sources';
import {searchKey} from '../sources/reader';
import {Button,Chip,T,useUI} from './ui';
import {allowReminders} from './reminders';
import {active,clock,groupOf,key,minutesBefore,ordered,record,reminderOffsets,undo,updateSlot} from './routine';
import type {Occurrence,State} from './model';
import {prayerTitle,resume} from './reading';
import type {Open} from './Library';
import {Divider,Field,Item,Sheet,Tool} from './reader/controls';

type Slot=Occurrence&{offset?:number};
type Save=(s:State)=>Promise<boolean>;
const everyDay=[1,2,3,4,5,6,7];
const weekdays={
  en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
  hi:['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'],
  pa:['ਐਤ','ਸੋਮ','ਮੰਗਲ','ਬੁੱਧ','ਵੀਰ','ਸ਼ੁੱਕਰ','ਸ਼ਨੀ']
};
const fullDays={
  en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  hi:['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],
  pa:['ਐਤਵਾਰ','ਸੋਮਵਾਰ','ਮੰਗਲਵਾਰ','ਬੁੱਧਵਾਰ','ਵੀਰਵਾਰ','ਸ਼ੁੱਕਰਵਾਰ','ਸ਼ਨੀਵਾਰ']
};
function useLabels(){
  const {lang,t}=useUI();
  const title=(id:string)=>{
    const prayer=corpus.prayers.find(p=>p.id===id);
    return prayer?prayerTitle(prayer,lang):t('Paath','पाठ','ਪਾਠ');
  };
  const everyday=t('Every day','हर दिन','ਹਰ ਰੋਜ਼');
  const days=(slot:Slot)=>slot.weekdays.length===7?everyday:slot.weekdays.map(d=>weekdays[lang][d-1]).join(' · ');
  const offset=(n:number)=>n?t(n+' min before',n+' मिनट पहले',n+' ਮਿੰਟ ਪਹਿਲਾਂ'):t('At start','तय समय पर','ਉਸੇ ਵੇਲੇ');
  const bell=t('Reminder','याद दिलाएँ','ਯਾਦ ਕਰਾਓ');
  const cancel=t('Cancel','रद्द करें','ਰੱਦ ਕਰੋ');
  const saveLabel=t('Save','सहेजें','ਸੰਭਾਲੋ');
  const add=t('Add a paath','पाठ जोड़ें','ਪਾਠ ਜੋੜੋ');
  return {title,everyday,days,offset,bell,cancel,saveLabel,add};
}
function Editor({s,save,initial,exit}:{s:State;save:Save;initial:Slot;exit:()=>void}){
  const {lang,t,p}=useUI();
  const {title,everyday,days,offset,bell,cancel,saveLabel,add}=useLabels();
  const [slot,set]=useState(initial);
  const [panel,show]=useState<'main'|'prayer'|'days'|'offset'|'remove'>('main');
  const [query,type]=useState('');
  const [warning,warn]=useState('');
  const [busy,wait]=useState(false);
  const {fontScale}=useWindowDimensions();
  const editing=s.routine.some(x=>x.id===slot.id);
  const close=()=>{if(!busy)exit()};
  const back=()=>{type('');show('main')};
  const picker=()=>{
    // Use a mid-month reference day for a time-only control. The alarm is
    // scheduled from the selected wall clock values in the device time zone.
    const unavailable=()=>warn(t('Couldn’t open the clock. Try again.','घड़ी नहीं खुली। फिर कोशिश करें।','ਘੜੀ ਨਹੀਂ ਖੁੱਲ੍ਹੀ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'));
    try{
      DateTimePickerAndroid.open({
        value:new Date(2026,0,15,slot.hour,slot.minute),mode:'time',is24Hour:true,
        positiveButton:{label:t('Set','चुनें','ਚੁਣੋ')},negativeButton:{label:cancel},
        onChange:(event,date)=>{
          if(event.type==='set'&&date){warn('');set({...slot,hour:date.getHours(),minute:date.getMinutes()})}
        },onError:unavailable
      });
    }catch{unavailable()}
  };
  const commit=async(remove=false)=>{
    if(busy||(!remove&&!slot.weekdays.length))return;
    wait(true);
    try{
      if(!remove&&slot.remind)await allowReminders();
      // A different prayer is a different occurrence. Preserve history for
      // the old one without accidentally completing its replacement.
      const replacement=slot.prayer!==initial.prayer&&editing;
      const routine=remove?s.routine.filter(x=>x.id!==slot.id):
        replacement?s.routine.map(x=>x.id===slot.id?{...slot,id:randomUUID()}:x):updateSlot(s.routine,slot);
      const positions={...s.positions};
      if(remove||replacement){
        delete positions['slot:'+slot.id];
        delete positions['undo:'+slot.id];
      }
      if(await save({...s,routine,positions})){exit();return}
      warn(t('Couldn’t save. Try again.','बदलाव नहीं सहेजे गए। फिर कोशिश करें।','ਬਦਲਾਅ ਸੰਭਾਲੇ ਨਹੀਂ ਗਏ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'));
    }finally{wait(false)}
  };
  const label=t('Choose a paath','पाठ चुनें','ਪਾਠ ਚੁਣੋ');
  const repeat=t('Repeat','दोहराएँ','ਦੁਹਰਾਓ');
  const time=t('Local time','स्थानीय समय','ਸਥਾਨਕ ਸਮਾਂ');
  const remove=t('Remove this paath','यह पाठ हटाएँ','ਇਹ ਪਾਠ ਹਟਾਓ');
  const footer=<View style={{flexDirection:fontScale>1.45?'column':'row',gap:8,padding:14,paddingTop:6}}>
    <View style={{flex:fontScale>1.45?undefined:1}}><Button secondary id="cancel-slot" label={cancel} icon="close" disabled={busy} action={close}/></View>
    <View style={{flex:fontScale>1.45?undefined:1}}><Button id="save-slot" label={saveLabel} icon="checkmark" disabled={!slot.weekdays.length||busy} action={()=>void commit()}/></View>
  </View>;
  if(panel==='prayer'){
    const filtered=corpus.prayers.filter(prayer=>Object.values(prayer.title).some(name=>searchKey(name).includes(searchKey(query))));
    return <Sheet title={label} back close={back} expanded>
      <View style={{paddingHorizontal:16,paddingBottom:10}}><Field testID="paath-filter" value={query}
        accessibilityLabel={label} placeholder={t('Search paaths','पाठ खोजें','ਪਾਠ ਲੱਭੋ')} onChangeText={type}/></View>
      <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        {filtered.map(prayer=><Item key={prayer.id} id={'use-'+prayer.id} label={prayerTitle(prayer,lang)}
          right={slot.prayer===prayer.id?'checkmark-circle':'ellipse-outline'} selected={slot.prayer===prayer.id}
          onPress={()=>{set({...slot,prayer:prayer.id});back()}}/>)}
        {!filtered.length&&<View style={{padding:16}}><T live color={p.soft}>
          {t('No match. Try a shorter name.','मेल नहीं मिला। छोटा नाम लिखें।','ਕੋਈ ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ। ਛੋਟਾ ਨਾਂ ਲਿਖੋ।')}
        </T></View>}
      </ScrollView>
    </Sheet>;
  }
  if(panel==='days')return <Sheet title={repeat} back close={back}
    footer={<View style={{padding:16}}><Button label={t('Done','ठीक है','ਠੀਕ ਹੈ')} id="days-done" icon="checkmark" disabled={!slot.weekdays.length} action={back}/></View>}>
    <ScrollView>
      <Item id="every-day" label={everyday} selected={slot.weekdays.length===7}
        right={slot.weekdays.length===7?'checkmark-circle':'ellipse-outline'} onPress={()=>set({...slot,weekdays:everyDay})}/>
      <Divider/>
      {[2,3,4,5,6,7,1].map(d=>{
        const chosen=slot.weekdays.includes(d);
        return <Item key={d} id={'weekday-'+d} selected={chosen} right={chosen?'checkmark-circle':'ellipse-outline'}
          label={fullDays[lang][d-1]} onPress={()=>set({...slot,weekdays:chosen?
            slot.weekdays.filter(day=>d!==day):[...slot.weekdays,d].sort()})}/>;
      })}
    </ScrollView>
  </Sheet>;
  if(panel==='offset')return <Sheet title={bell} back close={back}>
    <ScrollView>{reminderOffsets.map(n=><Item key={n} id={'offset-'+n} label={offset(n)}
      selected={minutesBefore(slot)===n} right={minutesBefore(slot)===n?'checkmark-circle':'ellipse-outline'}
      onPress={()=>{set({...slot,offset:n});back()}}/>)}</ScrollView>
  </Sheet>;
  if(panel==='remove')return <Sheet title={remove+'?'} back close={back}>
    <ScrollView contentContainerStyle={{padding:16,gap:12}}>
      <T heavy>{title(initial.prayer)} · {clock(initial)}</T>
      <T color={p.soft}>{t('Past completions will stay in your history.','पहले पूरे किए गए पाठों का रिकॉर्ड रहेगा।','ਪਹਿਲਾਂ ਕੀਤੇ ਪਾਠਾਂ ਦਾ ਰਿਕਾਰਡ ਰਹੇਗਾ।')}</T>
      {warning?<T live color={p.error}>{warning}</T>:null}
      <Button id="confirm-remove" label={remove} icon="trash-outline" disabled={busy} action={()=>void commit(true)}/>
      <Button secondary label={cancel} icon="close" disabled={busy} action={back}/>
    </ScrollView>
  </Sheet>;
  return <Sheet title={editing?t('Edit paath','पाठ बदलें','ਪਾਠ ਬਦਲੋ'):add} close={close} footer={footer}>
    <ScrollView contentContainerStyle={{paddingBottom:8}}>
      <Item id="choose-paath" icon="book-outline" label={title(slot.prayer)} onPress={()=>show('prayer')}/>
      <Divider/>
      <Item id="routine-time" icon="time-outline" label={time} accessibleText={time+' · '+clock(slot)} onPress={picker}>
        <View style={{flexShrink:1}}><T heavy size={19} color={p.action}>{clock(slot)}</T></View>
      </Item>
      <Divider/>
      <Item id="repeat" icon="repeat" label={repeat} detail={days(slot)} onPress={()=>show('days')}/>
      {!slot.weekdays.length&&<View style={{paddingHorizontal:16}}><T live color={p.error}>
        {t('Choose at least one day.','कम से कम एक दिन चुनें।','ਘੱਟੋ ਘੱਟ ਇੱਕ ਦਿਨ ਚੁਣੋ।')}
      </T></View>}
      <Divider/>
      <Item id="remind" icon={slot.remind?'notifications-outline':'notifications-off-outline'} label={t('Send a reminder','याद दिलाएँ','ਯਾਦ ਕਰਾਓ')}
        detail={t('Silent · Android may deliver it late','बिना आवाज़ · Android पर देर हो सकती है','ਬਿਨਾਂ ਆਵਾਜ਼ · Android ਉੱਤੇ ਦੇਰੀ ਹੋ ਸਕਦੀ ਹੈ')}
        selected={slot.remind} right={slot.remind?'checkmark-circle':'ellipse-outline'} onPress={()=>set({...slot,remind:!slot.remind})}/>
      {slot.remind&&<Item id="reminder-offset" icon="alarm-outline" label={offset(minutesBefore(slot))} onPress={()=>show('offset')}/>}
      {editing&&<View style={{paddingHorizontal:16,alignItems:'flex-start'}}>
        <Pressable testID="remove-slot" onPress={()=>show('remove')} accessibilityRole="button"
          style={{paddingVertical:12,minHeight:48}}><T color={p.error} heavy>{remove}</T></Pressable>
      </View>}
      {warning?<View style={{padding:16}}><T live color={p.error}>{warning}</T></View>:null}
    </ScrollView>
  </Sheet>;
}

export function Routine({s,save,open,denied}:{s:State;save:Save;open:Open;denied:boolean}){
  const {p,t}=useUI();
  const {title,days,offset,bell,add}=useLabels();
  const {fontScale,width}=useWindowDimensions();
  const [edit,start]=useState<Slot>();
  const [history,showHistory]=useState(false);
  const [now,refresh]=useState(()=>new Date());
  const [settingsError,setError]=useState(false);
  const [busy,toggleBusy]=useState(false);
  useEffect(()=>{
    const reload=()=>refresh(new Date());
    const timer=setInterval(reload,30000);
    const sub=AppState.addEventListener('change',state=>{if(state==='active')reload()});
    return ()=>{clearInterval(timer);sub.remove()};
  },[]);
  const sorted=useMemo(()=>ordered(s.routine),[s.routine]);
  const today=sorted.filter(x=>active(x,now)),other=sorted.filter(x=>!active(x,now));
  const count=today.filter(x=>s.log[key(x.id,now)]).length;
  const last=useMemo(()=>Object.entries(s.log).sort(([a],[b])=>b.localeCompare(a)).slice(0,35),[s.log]);
  const addSlot=()=>start({id:randomUUID(),prayer:corpus.prayers[0].id,hour:7,minute:0,weekdays:everyDay,remind:false});
  const pick=(slot:Slot)=>{
    const target=resume(s,slot.prayer,false,slot.id);
    if(target)open(target);
    else start(slot);
  };
  const toggle=async(slot:Slot)=>{
    if(busy)return;
    const date=new Date();
    refresh(date);
    if(!active(slot,date))return;
    toggleBusy(true);
    try{await save(s.log[key(slot.id,date)]?undo(s,slot.id,date):record(s,slot.id,date))}
    finally{toggleBusy(false)}
  };
  const groups=[
    ['morning',t('Morning','सुबह','ਸਵੇਰ')],
    ['afternoon',t('Afternoon','दोपहर','ਦੁਪਹਿਰ')],
    ['evening',t('Evening','शाम','ਸ਼ਾਮ')],
    ['other',t('Other days','बाकी दिन','ਹੋਰ ਦਿਨ')]
  ];
  const name=t('Routine','दिनचर्या','ਨੇਮ');
  const stacked=width/fontScale<290;
  const entry=(slot:Slot)=>{
    const i=s.routine.indexOf(slot);
    const activeToday=active(slot,now),done=!!s.log[key(slot.id,now)];
    const time=clock(slot),prayer=title(slot.prayer);
    const status=slot.remind?(denied?t('Blocked','अनुमति नहीं','ਇਜਾਜ਼ਤ ਨਹੀਂ'):offset(minutesBefore(slot))):t('Off','बंद','ਬੰਦ');
    const action=done?t('Undo','वापस लें','ਵਾਪਸ ਲਓ'):t('Mark complete','पूरा दर्ज करें','ਪੂਰਾ ਦਰਜ ਕਰੋ');
    return <View key={slot.id}>
      <View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:4}}>
        {activeToday?<Pressable onPress={()=>void toggle(slot)} accessibilityRole="checkbox" testID={'done-'+i}
          accessibilityState={{checked:done,disabled:busy}} disabled={busy}
          accessibilityLabel={action+' · '+prayer+' · '+time} style={({pressed})=>({width:48,minHeight:56,justifyContent:'center',alignItems:'center',opacity:pressed?0.6:1})}>
          <Ionicons name={done?'checkmark-circle':'ellipse-outline'} size={26} color={done?p.action:p.soft}/>
        </Pressable>:<View style={{width:48,alignItems:'center'}}><Ionicons name="calendar-outline" color={p.soft} size={22}/></View>}
        <Pressable onPress={()=>pick(slot)} testID={'slot-'+i} accessibilityRole="button"
          accessibilityLabel={[prayer,time,bell,status,days(slot)].join('. ')}
          style={({pressed})=>({flex:1,minHeight:62,borderRadius:12,paddingVertical:8,paddingHorizontal:4,justifyContent:'center',backgroundColor:pressed?p.mint:'transparent'})}>
          <View style={{flexDirection:stacked?'column':'row',alignItems:stacked?'flex-start':'center',gap:4}}>
            <View style={{flex:stacked?undefined:1}}><T size={16} heavy>{prayer}</T></View>
            <T size={16} color={p.action} heavy>{time}</T>
          </View>
          <View style={{flexDirection:'row',alignItems:'center',gap:5}}>
            <Ionicons name={slot.remind&&!denied?'notifications-outline':'notifications-off-outline'} size={15} color={p.soft}/>
            <T size={13} color={p.soft} style={{flexShrink:1}}>{status}{' · '}{days(slot)}</T>
          </View>
        </Pressable>
        <Tool id={'edit-'+i} label={t('Edit','बदलें','ਬਦਲੋ')+' · '+prayer+' · '+time} icon="create-outline" onPress={()=>start(slot)}/>
      </View>
      <Divider inset={14}/>
    </View>;
  };
  return <View style={{flex:1}}>
    <View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:16,paddingVertical:4,gap:8}}>
      <View style={{flex:1}}><T heading size={23}>{name}</T></View>
      <Pressable testID="add-slot" accessibilityLabel={add} accessibilityRole="button" onPress={addSlot}
        style={({pressed})=>({minHeight:48,minWidth:48,flexDirection:'row',gap:4,borderRadius:16,alignItems:'center',
          justifyContent:'center',paddingHorizontal:12,backgroundColor:p.action,opacity:pressed?0.8:1})}>
        <Ionicons name="add" size={21} color={p.on}/><T size={15} heavy color={p.on}>{t('Add','जोड़ें','ਜੋੜੋ')}</T>
      </Pressable>
    </View>
    <ScrollView contentContainerStyle={{paddingBottom:24}}>
      {denied&&s.routine.some(r=>r.remind)&&<View style={{margin:16,marginBottom:4,gap:8}}>
        <T live color={p.error}>{t('Your times are saved. Allow notifications in Android settings for reminders.',
          'समय सहेजे गए हैं। याद दिलाने के लिए Android सेटिंग्स में सूचनाएँ चालू करें।',
          'ਸਮਾਂ ਸੰਭਾਲਿਆ ਗਿਆ ਹੈ। ਯਾਦ ਕਰਾਉਣ ਲਈ Android ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਸੂਚਨਾਵਾਂ ਚਾਲੂ ਕਰੋ।')}</T>
        {!settingsError&&<Chip id="reminder-settings" label={t('Open settings','सेटिंग्स खोलें','ਸੈਟਿੰਗਾਂ ਖੋਲ੍ਹੋ')}
          action={()=>{Linking.openSettings().catch(()=>setError(true))}}/>}
      </View>}
      {today.length>0?<View style={{backgroundColor:p.mint,marginHorizontal:16,paddingHorizontal:16,paddingVertical:14,borderRadius:16,marginVertical:8,gap:8}}>
        <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
          <View style={{flex:1}}><T heavy color={p.action}>{count===today.length?
            t('All done today','आज के पाठ पूरे हुए','ਅੱਜ ਦੇ ਪਾਠ ਪੂਰੇ ਹੋਏ'):t('Today','आज','ਅੱਜ')}</T></View>
          <T size={15} heavy color={p.action}>{count} / {today.length}</T>
        </View>
        <View style={{height:5,borderRadius:4,backgroundColor:p.card,overflow:'hidden',flexDirection:'row'}}>
          <View style={{flex:count,backgroundColor:p.action}}/><View style={{flex:today.length-count}}/>
        </View>
      </View>:<View style={{marginHorizontal:16,padding:18,marginTop:12,backgroundColor:p.mint,borderRadius:18,gap:10}}>
        <Ionicons name="sunny-outline" size={28} color={p.action}/>
        <T size={18} heavy>{other.length?t('No paath scheduled today','आज कोई पाठ तय नहीं है','ਅੱਜ ਕੋਈ ਪਾਠ ਤੈਅ ਨਹੀਂ ਹੈ'):
          t('Choose a time to read','पाठ का समय चुनें','ਪਾਠ ਲਈ ਸਮਾਂ ਚੁਣੋ')}</T>
        <T color={p.soft}>{t('Add a paath and choose the days. For a second sitting, add it again.',
          'एक पाठ जोड़ें और दिन चुनें। दिन में दो बार पढ़ने के लिए इसे दोबारा जोड़ें।',
          'ਇੱਕ ਪਾਠ ਜੋੜੋ ਤੇ ਦਿਨ ਚੁਣੋ। ਦਿਨ ਵਿੱਚ ਦੋ ਵਾਰ ਪੜ੍ਹਨ ਲਈ ਇਸ ਨੂੰ ਫੇਰ ਜੋੜੋ।')}</T>
        <View style={{alignItems:'flex-start'}}><Chip action={addSlot} label={add} id="first-paath"/></View>
      </View>}
      {groups.map(([id,label])=>{
        const slots=id==='other'?other:today.filter(x=>groupOf(x.hour)===id);
        if(!slots.length)return null;
        return <View key={id}>
          <View style={{paddingHorizontal:16,paddingTop:14,paddingBottom:2}}><T size={15} heavy color={p.action}>{label}</T></View>
          {slots.map(entry)}
        </View>;
      })}
      {!!last.length&&<Item id="paath-history" icon="time-outline" label={t('Recent paaths','पिछले पाठ','ਹਾਲ ਦੇ ਪਾਠ')}
        right={history?'chevron-up':'chevron-down'} onPress={()=>showHistory(!history)}/>}
      {history&&last.map(([k,id])=><View key={k} style={{paddingHorizontal:16,paddingVertical:5}}>
        <T size={14} color={p.soft}>{k.split('|')[0]} · {title(id)}</T>
      </View>)}
    </ScrollView>
    {edit&&<Editor s={s} save={save} initial={edit} exit={()=>start(undefined)}/>}
  </View>;
}
