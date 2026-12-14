import React,{useEffect,useMemo,useRef,useState} from 'react';
import {FlatList,Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import Svg,{Path} from 'react-native-svg';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {Entry,CourseManifest,Topic} from '../shared/v2';
import {starter} from '../shared/v2';
import {profile,type State} from './model';
import {geometry,riverPath,type NodeBox} from './pathGeometry';
import {loadVariant} from './segments';
import {linkEntry,pathProbe} from './pathProbe';
import {chapterTitles} from '../shared/chapters';
import {available,pathway,recommend,strandTitle,studyKey,theme,titleForLesson,unmet,type Plan} from './learning';
import {Bar,Link,type Save} from './Controls';
import {Divider,Field,Item,Sheet,Tool} from './reader/controls';
import {Valley} from './Art';
import {Button,Chip,T,useUI,type Icon} from './ui';

type Props={linked?:string;testPath?:boolean;course:CourseManifest;s:State;save:Save;entries:Entry[];today:string;study:(p:Plan)=>void;read:(entry:Entry)=>void;active:boolean};
function Picker({entries,s,choose,focus,close,linear,change}:{entries:Entry[];s:State;choose:(strand?:string)=>void;focus:(e:Entry)=>void;close:()=>void;linear:boolean;change:()=>void}){
  const {t,lang}=useUI();
  const [query,type]=useState('');
  const [by,mode]=useState<'book'|'part'|'theme'>('book');
  const [topic,filter]=useState<Topic>();
  const names:Record<Topic,string>={
    listen:t('Listening','सुनना','ਸੁਣਨਾ'),trust:t('Trust','भरोसा','ਭਰੋਸਾ'),belong:t('Belonging','अपनापन','ਅਪਣੱਤ'),
    praise:t('Praise','स्तुति','ਸਿਫ਼ਤ'),wonder:t('Wonder','विस्मय','ਅਸਚਰਜ'),practice:t('Daily practice','रोज़ का अभ्यास','ਰੋਜ਼ ਦਾ ਅਭਿਆਸ'),
    courage:t('Fear and courage','डर और साहस','ਡਰ ਤੇ ਹਿੰਮਤ'),humble:t('Ego and humility','अहंकार और नम्रता','ਹਉਮੈ ਤੇ ਨਿਮਰਤਾ'),
    giving:t('Giving and receiving','देना और पाना','ਦੇਣਾ ਤੇ ਲੈਣਾ'),time:t('Our time here','जीवन का समय','ਜੀਵਨ ਦਾ ਸਮਾਂ'),
    truth:t('Living truthfully','सच्चा आचरण','ਸੱਚਾ ਆਚਰਨ')
  };
  const search=studyKey(query);
  const source=entries.filter(e=>(!topic||theme(e)===topic)&&(!search||[titleForLesson(e,s),...chapterTitles(e.chapter[lang]),...chapterTitles(e.chapter.en),names[theme(e)]].some(v=>studyKey(v).includes(search))));
  const list=search||topic?source:[...new Map([...source].reverse().map(e=>[by==='book'?e.strand:by==='part'?e.passageId:theme(e),e])).values()].reverse().sort((a,b)=>a.order-b.order);
  const q=t('Find a story or unit','कहानी या इकाई खोजें','ਕਹਾਣੀ ਜਾਂ ਇਕਾਈ ਲੱਭੋ');
  return <Sheet expanded title={t('Choose what to study','क्या सीखना है चुनें','ਕੀ ਸਿੱਖਣਾ ਹੈ ਚੁਣੋ')} close={close}>
    <View style={{gap:8,paddingHorizontal:16,paddingBottom:6}}>
      <Field testID="path-search" accessibilityLabel={q} placeholder={q} value={query} onChangeText={type} maxLength={160}/>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7}}>
        {([['book',t('Composition','रचना','ਰਚਨਾ')],['part',t('Unit','इकाई','ਇਕਾਈ')],['theme',t('Theme','विषय','ਵਿਸ਼ਾ')]] as const)
          .map(([key,name])=><Chip key={key} id={'by-'+key} chosen={by===key&&!topic} action={()=>{mode(key);filter(undefined);type('')}} label={name}/>)}
      </ScrollView>
      {topic&&<Link label={names[topic]} icon="arrow-back" action={()=>filter(undefined)}/>}
    </View>
    <FlatList key={topic??(search?'search':by)} keyboardShouldPersistTaps="handled" data={list} keyExtractor={e=>e.id} ItemSeparatorComponent={()=> <Divider/>}
      ListHeaderComponent={!search&&!topic&&by==='book'?<Item id="all-strands" selected={!s.strand} icon="trail-sign-outline" onPress={()=>choose()}
        label={t('Main journey','मुख्य यात्रा','ਮੁੱਖ ਸਫ਼ਰ')}/>:null}
      ListEmptyComponent={<View style={{padding:20}}><T>{t('No stories found. Try a different word.','दूसरे शब्द से खोजें।','ਹੋਰ ਲਫ਼ਜ਼ ਨਾਲ ਲੱਭੋ।')}</T></View>}
      renderItem={({item:e,index})=>{
        if(search||topic)return <Item id={'found-'+index} label={titleForLesson(e,s)} detail={e.chapter[lang]} onPress={()=>focus(e)}/>;
        if(by==='theme'){
          const group=entries.filter(x=>theme(x)===theme(e));
          return <Item id={'topic-'+theme(e)} label={names[theme(e)]} onPress={()=>filter(theme(e))}
            detail={group.filter(x=>s.done[x.id]).length+' / '+group.length}/>;
        }
        if(by==='part')return <Item id={'part-'+index} label={e.chapter[lang]} detail={titleForLesson(e,s)} onPress={()=>focus(e)}/>;
        const group=entries.filter(x=>x.strand===e.strand);
        return <Item id={'strand-'+e.strand} label={strandTitle(e,lang)} selected={s.strand===e.strand}
          onPress={()=>choose(e.strand)} detail={group.filter(x=>s.done[x.id]).length+' / '+group.length}/>;
      }}/>
    <Divider/>
    <Item id="linear" onPress={change} icon={linear?'git-branch-outline':'list-outline'} label={linear?t('Show the winding path','घुमावदार रास्ता दिखाएँ','ਮੋੜਾਂ ਵਾਲਾ ਰਾਹ ਵੇਖੋ'):t('Show as a list','सूची में देखें','ਸੂਚੀ ਵਿਚ ਵੇਖੋ')}/>
  </Sheet>;
}
function River({boxes,i,width,done,before}:{boxes:NodeBox[];i:number;width:number;done:boolean;before:boolean}){
  const {p}=useUI();
  const box=boxes[i],prev=boxes[i-1],next=boxes[i+1];
  const stream=(path:string,passed:boolean)=><>
    <Path d={path} fill="none" stroke={passed?p.action:p.edge} strokeWidth={passed?11:12}/>
    <Path d={path} fill="none" stroke={passed?p.on:p.mint} strokeWidth={passed?2:7} strokeOpacity={passed?.4:1}/>
  </>;
  return <View style={{position:'absolute',top:0,left:0,overflow:'hidden'}} pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants">
    <Svg height={box.length} width={width}>
      {prev&&stream(riverPath(prev,box,box),before)}
      {next&&stream(riverPath(box,next,box),done)}
    </Svg>
  </View>;
}
function Preview({s,entry,course,recap}:{s:State;entry:Entry;course:CourseManifest;recap:boolean}){
  const {p,t}=useUI();
  const {locale,stage}=profile(s);
  const [copy,set]=useState<string>();
  useEffect(()=>{
    let live=true;
    set(undefined);
    loadVariant(course,entry,{locale,stage}).then(v=>{
      if(live)set(recap?v.goal:v.scene);
    }).catch(()=>{if(live)set('')});
    return ()=>{live=false};
  },[course,entry,locale,stage,recap]);
  return <View style={{gap:4}}>
    <T size={14} color={p.action} heavy>{recap?t('Remember','याद रखें','ਯਾਦ ਰੱਖੋ'):t('In this story','इस कहानी में','ਇਸ ਕਹਾਣੀ ਵਿੱਚ')}</T>
    <T size={16}>{copy===undefined?'…':copy||t('Connect to read the preview.','झलक के लिए इंटरनेट से जुड़ें।','ਝਲਕ ਲਈ ਇੰਟਰਨੈੱਟ ਨਾਲ ਜੁੜੋ।')}</T>
  </View>;
}
export function Learn(props:Props){
  return props.testPath?<PathLab {...props}/>:<Journey {...props}/>;
}
function PathLab({course,s,...props}:Props){
  const [n,visit]=useState(347);
  const lab=useMemo(()=>pathProbe(course.catalog,n),[course.catalog,n]);
  return <View style={{flex:1}}>
    <T center size={12}>Synthetic path · 500</T>
    <Journey {...props} entries={lab.entries} course={course} s={{...lab.s,locale:s.locale,stage:s.stage}}
      save={async()=>false} read={()=>{}} study={plan=>visit(lab.entries.indexOf(plan.entry))}/>
  </View>;
}
function Journey({course,s,save,entries,today,study,read,active,linked,testPath}:Props){
  const {p,t,lang,learn,next}=useUI();
  const {width,height,fontScale}=useWindowDimensions();
  const short=height<480||height/fontScale<385;
  const [actual,resized]=useState(width);
  const [picker,toggle]=useState(false);
  const [preview,peek]=useState<Entry>();
  const [distant,setDistant]=useState(false);
  useEffect(()=>{
    const target=linkEntry(linked,entries);
    if(target)peek(target);
  },[linked,entries]);
  const list=useRef<FlatList<Entry>>(null);
  const strand=s.strand&&entries.some(e=>e.strand===s.strand)?s.strand:undefined;
  const path=useMemo(()=>pathway(entries,strand),[entries,strand]);
  const plan=recommend(s,entries,strand,today);
  const current=Math.max(0,path.indexOf(plan.entry));
  const complete=path.filter(e=>s.done[e.id]).length;
  const linear=!!s.linear||actual/fontScale<290;
  const layoutKey=[strand,linear,actual,fontScale,lang,s.stage,course.version,current].join('-');
  const [measured,setHeight]=useState<{key:string;rows:Record<number,number>}>({key:'',rows:{}});
  const boxes=useMemo(()=>geometry(path.map(e=>titleForLesson(e,s)),actual,fontScale,linear,current,
    measured.key===layoutKey?measured.rows:{}),[s,path,actual,fontScale,linear,current,layoutKey,measured]);
  const offset=(i:number)=>boxes[Math.max(0,i)]?.offset??0;
  const first=short?current:Math.max(0,current-1);
  const more=t('Choose what to study','क्या सीखना है चुनें','ਕੀ ਸਿੱਖਣਾ ਹੈ ਚੁਣੋ');
  const home=t('Back to current','अभी वाले पाठ पर','ਮੌਜੂਦਾ ਪਾਠ ਵੱਲ');
  const go=(i:number)=>list.current?.scrollToOffset({offset:offset(short?i:i-1),animated:false});
  const previous=useRef(current);
  const firstOffset=offset(first);
  useEffect(()=>{
    if(previous.current===current||!active)return;
    previous.current=current;
    list.current?.scrollToOffset({offset:firstOffset,animated:false});
  },[active,current,firstOffset]);
  const status=plan.review?t('Review','दोहराएँ','ਦੁਹਰਾਓ'):plan.resume?t('Resume','जारी रखें','ਅੱਗੇ ਚੱਲੋ'):
    plan.again?t('Practise','अभ्यास करें','ਅਭਿਆਸ ਕਰੋ'):next;
  const view=(e:Entry)=>{
    if(e===plan.entry){study(plan);return}
    if(s.done[e.id]||!available(s,entries,e))peek(e);
    else study({entry:e,review:false,resume:!!s.parked?.[e.id+'/study'],again:false});
  };
  const choose=async(chosen?:string)=>{
    if(await save({...s,strand:chosen})){toggle(false);setDistant(false);if(chosen===strand)go(current)}
  };
  const row=({item:e,index:i}:{item:Entry;index:number})=>{
    const done=!!s.done[e.id],here=i===current,open=available(s,entries,e);
    const last=i===path.length-1||path[i+1].strand!==e.strand||i>0&&i%6===0;
    const {x,length:rhythm}=boxes[i];
    const right=x<actual*.5;
    const title=titleForLesson(e,s);
    const label=here?status:done?t('Completed','पूरा','ਪੂਰਾ'):open?t('Start','शुरू करें','ਸ਼ੁਰੂ ਕਰੋ'):t('Preview','झलक','ਝਲਕ');
    const icon:Icon=here?(plan.review?'refresh':'play'):done?'checkmark':open?'play-outline':last?'flag-outline':'lock-closed-outline';
    const size=linear?46:here?68:54;
    const fill=here?p.action:done?p.mint:p.card;
    const color=here?p.on:done||open?p.action:p.soft;
    const limit=linear?68:x+size/2+12;
    const cap=linear?0:actual-x+size/2+12;
    const illustration=(last||!i||path[i-1].strand!==e.strand)&&!linear&&fontScale<=1.07;
    const valley=Math.min(48,Math.floor(Math.min(x,actual-x)-size/2)-6);
    return <Pressable testID={'node-'+i} onPress={()=>view(e)} accessibilityLabel={[label,title,e.chapter[lang]].join('. ')}
      accessibilityRole="button" accessibilityState={{selected:here}}
      style={({pressed})=>({height:rhythm,justifyContent:'center',backgroundColor:pressed?p.mint:'transparent'})}>
      {!linear?<River boxes={boxes} i={i} width={actual} done={done} before={!!i&&!!s.done[path[i-1].id]}/>:
        <View style={{position:'absolute',left:32,top:0,bottom:0,width:3,backgroundColor:p.edge}}/>}
      <View style={{position:'absolute',left:x-size/2,width:size,height:size,borderRadius:size/2,justifyContent:'center',alignItems:'center',
        backgroundColor:fill,borderWidth:here?4:2,borderColor:here?p.amber:done||open?p.action:p.edge}}>
        <Ionicons name={icon} color={color} size={here?27:23}/>
      </View>
      <View onLayout={event=>{
        const y=Math.ceil(event.nativeEvent.layout.height);
        if(y+12>rhythm)setHeight(m=>({key:layoutKey,rows:{...(m.key===layoutKey?m.rows:{}),[i]:y}}));
      }} style={{marginLeft:right?limit:14,marginRight:right?14:cap,alignItems:right?'flex-start':'flex-end',gap:3}}>
        {(here||done||last)&&<T size={13} heavy color={here||done?p.action:p.soft}>{here?(plan.review?label:t('Up next','अब आपकी बारी','ਅਗਲਾ ਕਦਮ')):done?label:t('Checkpoint','पड़ाव','ਪੜਾਅ')}</T>}
        <T size={here?16:14} heavy={here||done||open} color={open?p.ink:p.soft} linespace={1.32}
          style={{textAlign:right?'left':'right'}}>{title}</T>
      </View>
      {illustration&&valley>=30&&<View style={{position:'absolute',left:right?3:actual-valley-3,top:10}}><Valley width={valley} night={p.on!=='#FFFFFF'}/></View>}
    </Pressable>;
  };
  const required=preview?unmet(s,entries,preview):[];
  const accessible=preview&&!required.length;
  const done=preview&&!!s.done[preview.id];
  return <View style={{flex:1}} onLayout={e=>resized(e.nativeEvent.layout.width)}>
    <Bar title={learn}>
      {short&&<T color={p.action} size={13} heavy>{complete} / {path.length}</T>}
      <Tool id="choose-study" icon="options-outline" label={more} onPress={()=>toggle(true)}/>
    </Bar>
    {!short&&<View testID="unit" style={{paddingVertical:9,paddingHorizontal:14,marginHorizontal:16,backgroundColor:p.mint,borderRadius:15,gap:5}}>
      <View style={{flexDirection:'row',gap:8,alignItems:'center'}}>
        <View style={{flex:1}}><T heavy size={16}>{plan.entry.id===starter?t('Japji Sahib · Belonging','जपुजी साहिब · अपनापन','ਜਪੁਜੀ ਸਾਹਿਬ · ਅਪਣੱਤ'):plan.entry.chapter[lang]}</T></View>
        <T size={14} color={p.action} heavy>{complete} / {path.length}</T>
      </View>
      <View style={{height:4,borderRadius:4,backgroundColor:p.card}}><View style={{width:(complete/path.length*100+'%') as `${number}%`,height:4,borderRadius:4,backgroundColor:p.action}}/></View>
    </View>}
    <FlatList ref={list} key={layoutKey} data={path} keyExtractor={e=>e.id} testID="journey"
      renderItem={row} initialNumToRender={9} maxToRenderPerBatch={9} windowSize={7} initialScrollIndex={first}
      getItemLayout={(_,index)=>boxes[index]}
      onScroll={({nativeEvent:e})=>{const y=e.contentOffset.y,mid=offset(current)+boxes[current].length/2;setDistant(mid<y||mid>y+e.layoutMeasurement.height)}}
      scrollEventThrottle={100} ListFooterComponent={<View style={{height:boxes[current].length+80}}/>}/>
    <View style={{paddingHorizontal:16,paddingTop:8,paddingBottom:10,borderTopWidth:1,borderColor:p.edge}}>
      {distant?<Button id="return-current" secondary icon="locate-outline" action={()=>go(current)} label={home}/>:
        <Button id="learn-continue" label={status} action={()=>study(plan)}/>}
    </View>
    {active&&picker&&<Picker s={s} entries={entries} choose={v=>void choose(v)} linear={!!s.linear}
      change={()=>{void save({...s,linear:!s.linear});toggle(false)}} focus={e=>{toggle(false);peek(e)}} close={()=>toggle(false)}/>}
    {active&&preview&&<Sheet title={preview.chapter[lang]} close={()=>peek(undefined)}>
      <ScrollView contentContainerStyle={{paddingHorizontal:18,paddingBottom:20,gap:12}}>
        <T heading size={20}>{titleForLesson(preview,s)}</T>
        {!testPath&&<Preview key={preview.id} s={s} entry={preview} course={course} recap={done===true}/>}
        {testPath&&<Button id="probe-jump" label="Jump to row" action={()=>{peek(undefined);go(path.indexOf(preview))}}/>}
        {!accessible&&!done&&<><T color={p.soft}>{t('First, finish','पहले ये पूरे करें','ਪਹਿਲਾਂ ਇਹ ਪੂਰੇ ਕਰੋ')}</T>
          {required.map(e=><Item key={e.id} label={titleForLesson(e,s)} icon="lock-open-outline" onPress={()=>{peek(undefined);view(e)}}/>)}</>}
        <Link id="preview-source" icon="book-outline" action={()=>read(preview)} label={t('Read the passage','अंश पढ़ें','ਅੰਸ਼ ਪੜ੍ਹੋ')}/>
        {(accessible||done)&&<Button id="preview-start" action={()=>{peek(undefined);study({entry:preview,review:false,again:!!done,resume:false})}}
          label={done?t('Revisit this story','कहानी फिर देखें','ਕਹਾਣੀ ਫੇਰ ਵੇਖੋ'):t('Start lesson','पाठ शुरू करें','ਸਬਕ ਸ਼ੁਰੂ ਕਰੋ')}/>}
        <Button id="view-strand" secondary label={strandTitle(preview,lang)} action={()=>{void choose(preview.strand);peek(undefined)}}/>
      </ScrollView>
    </Sheet>}
  </View>;
}
