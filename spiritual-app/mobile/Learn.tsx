import React,{useEffect,useMemo,useRef,useState} from 'react';
import {FlatList,Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {Entry,CourseManifest,Topic} from '../shared/v2';
import {topics} from '../shared/v2';
import {profile,reviewQueue,type State} from './model';
import {loadVariant} from './segments';
import {linkEntry,pathProbe} from './pathProbe';
import {chapterTitles} from '../shared/chapters';
import {available,recommend,resumeNumber,strandTitle,studyKey,theme,titleForLesson,unmet,type Plan} from './learning';
import {outline,locate,unitOf,type Composition,type Section} from './outline';
import {Bar,Link,type Save} from './Controls';
import {Divider,Field,Item,Sheet,Tool} from './reader/controls';
import {Button,Chip,Meter,T,useUI,type Icon} from './ui';
import {radius,space} from './theme';

type Props={linked?:string;testPath?:boolean;course:CourseManifest;s:State;save:Save;entries:Entry[];today:string;study:(p:Plan)=>void;read:(entry:Entry)=>void;active:boolean};
function useTopicNames(){
  const {t}=useUI();
  return {
    listen:t('Listening','सुनना','ਸੁਣਨਾ'),trust:t('Trust','भरोसा','ਭਰੋਸਾ'),belong:t('Belonging','अपनापन','ਅਪਣੱਤ'),
    praise:t('Praise','स्तुति','ਸਿਫ਼ਤ'),wonder:t('Wonder','विस्मय','ਅਸਚਰਜ'),practice:t('Daily practice','रोज़ का अभ्यास','ਰੋਜ਼ ਦਾ ਅਭਿਆਸ'),
    courage:t('Fear and courage','डर और साहस','ਡਰ ਤੇ ਹਿੰਮਤ'),humble:t('Ego and humility','अहंकार और नम्रता','ਹਉਮੈ ਤੇ ਨਿਮਰਤਾ'),
    giving:t('Giving and receiving','देना और पाना','ਦੇਣਾ ਤੇ ਲੈਣਾ'),time:t('Our time here','जीवन का समय','ਜੀਵਨ ਦਾ ਸਮਾਂ'),
    truth:t('Living truthfully','सच्चा आचरण','ਸੱਚਾ ਆਚਰਨ')
  } as Record<Topic,string>;
}
// Search and study order are secondary. They live in one sheet behind the
// search control so the main screen stays a short table of contents.
function Picker({entries,tree,s,choose,focus,close}:{entries:Entry[];tree:Composition[];s:State;choose:(strand?:string)=>void;focus:(e:Entry)=>void;close:()=>void}){
  const {t,lang,p}=useUI();
  const names=useTopicNames();
  const [query,type]=useState('');
  const [topic,filter]=useState<Topic>();
  const search=studyKey(query);
  const found=search||topic?entries.filter(e=>(!topic||theme(e)===topic)&&(!search||[titleForLesson(e,s),...chapterTitles(e.chapter[lang]),...chapterTitles(e.chapter.en),names[theme(e)]??'']
    .some(v=>studyKey(v).includes(search)))):[];
  const q=t('Find a story, Pauri or Shabad','कहानी, पौड़ी या शबद खोजें','ਕਹਾਣੀ, ਪਉੜੀ ਜਾਂ ਸ਼ਬਦ ਲੱਭੋ');
  const count=(rows:number[])=>rows.filter(i=>s.done[entries[i].id]).length+' / '+rows.length;
  const used=topics.filter(k=>entries.some(e=>theme(e)===k));
  return <Sheet expanded title={t('Find and choose','खोजें और चुनें','ਲੱਭੋ ਤੇ ਚੁਣੋ')} close={close}>
    <View style={{gap:space.sm,paddingHorizontal:space.lg,paddingBottom:6}}>
      <Field testID="path-search" accessibilityLabel={q} placeholder={q} value={query} onChangeText={type} maxLength={160}/>
      {topic&&<View style={{alignItems:'flex-start'}}><Link id="clear-topic" label={names[topic]+' · '+t('Clear','हटाएँ','ਹਟਾਓ')} icon="close" action={()=>filter(undefined)}/></View>}
    </View>
    {search||topic?<FlatList keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" data={found} keyExtractor={e=>e.id}
      ItemSeparatorComponent={()=> <Divider/>}
      ListEmptyComponent={<View style={{padding:20}}><T color={p.soft}>{t('No stories found. Try a different word.','कोई कहानी नहीं मिली। दूसरे शब्द से खोजें।','ਕੋਈ ਕਹਾਣੀ ਨਹੀਂ ਮਿਲੀ। ਹੋਰ ਲਫ਼ਜ਼ ਨਾਲ ਲੱਭੋ।')}</T></View>}
      renderItem={({item:e,index})=><Item id={'found-'+index} label={titleForLesson(e,s)} detail={e.chapter[lang]+(s.done[e.id]?' · '+t('Completed','पूरा','ਪੂਰਾ'):'')} onPress={()=>focus(e)}/>}/>:
    <ScrollView keyboardShouldPersistTaps="handled">
      <View style={{paddingHorizontal:space.lg,paddingTop:space.sm,paddingBottom:4}}><T size={14} heavy color={p.action}>{t('Study order','पढ़ने का क्रम','ਪੜ੍ਹਨ ਦਾ ਕ੍ਰਮ')}</T></View>
      <Item id="all-strands" selected={!s.strand} icon="trail-sign-outline" onPress={()=>choose()} right={!s.strand?'checkmark-circle':'ellipse-outline'}
        label={t('Main journey','मुख्य यात्रा','ਮੁੱਖ ਸਫ਼ਰ')} detail={t('Every composition in course order','सभी रचनाएँ क्रम से','ਸਾਰੀਆਂ ਰਚਨਾਵਾਂ ਕ੍ਰਮ ਨਾਲ')}/>
      {tree.map(c=><Item key={c.strand} id={'order-'+c.strand} label={c.title} detail={count(c.rows)} selected={s.strand===c.strand}
        right={s.strand===c.strand?'checkmark-circle':'ellipse-outline'} onPress={()=>choose(c.strand)}/>)}
      <View style={{paddingHorizontal:space.lg,paddingTop:space.lg,paddingBottom:space.sm}}><T size={14} heavy color={p.action}>{t('Themes','विषय','ਵਿਸ਼ੇ')}</T></View>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:space.sm,paddingHorizontal:space.lg,paddingBottom:space.xl}}>
        {used.map(k=><Chip key={k} id={'topic-'+k} label={names[k]} count={String(entries.filter(e=>theme(e)===k).length)} action={()=>filter(k)}/>)}
      </View>
    </ScrollView>}
  </Sheet>;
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
    {copy===undefined?<T size={16} color={p.soft}>{t('Loading the preview…','झलक खुल रही है…','ਝਲਕ ਖੁੱਲ੍ਹ ਰਹੀ ਹੈ…')}</T>:
      copy?<T size={16}>{copy}</T>:<View style={{flexDirection:'row',gap:space.sm,alignItems:'center'}}>
        <Ionicons name="cloud-offline-outline" size={18} color={p.soft}/>
        <View style={{flex:1}}><T size={15} color={p.soft}>{t('Connect to read the preview. Your path and progress stay on this phone.','झलक के लिए इंटरनेट से जुड़ें। आपका रास्ता और प्रगति इसी फ़ोन पर रहते हैं।','ਝਲਕ ਲਈ ਇੰਟਰਨੈੱਟ ਨਾਲ ਜੁੜੋ। ਤੁਹਾਡਾ ਰਾਹ ਤੇ ਤਰੱਕੀ ਇਸੇ ਫ਼ੋਨ ਉੱਤੇ ਰਹਿੰਦੇ ਹਨ।')}</T></View>
      </View>}
  </View>;
}
export function Learn(props:Props){
  return props.testPath?<PathLab {...props}/>:<Journey {...props}/>;
}
function PathLab({course,s,...props}:Props){
  const [n,visit]=useState(347);
  const lab=useMemo(()=>pathProbe(course.catalog,n),[course.catalog,n]);
  return <View style={{flex:1}}>
    <T center size={13}>Synthetic path · 500</T>
    <Journey {...props} entries={lab.entries} course={course} s={{...lab.s,locale:s.locale,stage:s.stage}}
      save={async()=>false} read={()=>{}} study={plan=>visit(lab.entries.indexOf(plan.entry))}/>
  </View>;
}
type Row={kind:'composition';c:Composition}|{kind:'section';c:Composition;sec:Section}|{kind:'lesson';i:number;nested:boolean;first:boolean;last:boolean};
function Journey({course,s,save,entries,today,study,read,active,linked,testPath}:Props){
  const {p,t,lang,learn,next,motion}=useUI();
  const {fontScale,width}=useWindowDimensions();
  const narrow=width/fontScale<300;
  const [picker,toggle]=useState(false);
  const [preview,peek]=useState<Entry>();
  const [distant,setDistant]=useState(false);
  const header=useRef(0);
  const list=useRef<FlatList<Row>>(null);
  useEffect(()=>{
    const target=linkEntry(linked,entries);
    if(target)peek(target);
  },[linked,entries]);
  const strand=s.strand&&entries.some(e=>e.strand===s.strand)?s.strand:undefined;
  const plan=recommend(s,entries,strand,today);
  const tree=useMemo(()=>outline(entries,lang),[entries,lang]);
  const current=Math.max(0,entries.indexOf(plan.entry));
  const here=locate(tree,current);
  const [open,setOpen]=useState<Set<string>>(()=>new Set(here?[here.composition.strand,here.section.key]:[]));
  const hereKey=here?here.composition.strand+'|'+here.section.key:'';
  useEffect(()=>{
    if(!hereKey)return;
    const [c,sec]=hereKey.split('|');
    setOpen(old=>old.has(c)&&old.has(sec)?old:new Set([...old,c,sec]));
  },[hereKey]);
  const flip=(key:string)=>setOpen(old=>{const n=new Set(old);if(n.has(key))n.delete(key);else n.add(key);return n});
  const done=(rows:number[])=>rows.filter(i=>s.done[entries[i].id]).length;
  const complete=entries.filter(e=>s.done[e.id]).length;
  const due=reviewQueue(s,today).length;
  const rows=useMemo(()=>{
    const out:Row[]=[];
    for(const c of tree){
      out.push({kind:'composition',c});
      if(!open.has(c.strand))continue;
      c.sections.forEach((sec,k)=>{
        if(sec.rows.length===1){
          out.push({kind:'lesson',i:sec.rows[0],nested:false,first:!k||c.sections[k-1].rows.length>1,last:k===c.sections.length-1||c.sections[k+1].rows.length>1});
          return;
        }
        out.push({kind:'section',c,sec});
        if(open.has(sec.key))sec.rows.forEach((i,j)=>out.push({kind:'lesson',i,nested:true,first:!j,last:j===sec.rows.length-1}));
      });
    }
    return out;
  },[tree,open]);
  const status=plan.review?t('Review','दोहराएँ','ਦੁਹਰਾਓ'):plan.resume?t('Resume','जारी रखें','ਅੱਗੇ ਚੱਲੋ'):
    plan.again?t('Practise','अभ्यास करें','ਅਭਿਆਸ ਕਰੋ'):next;
  const kicker=plan.review?t('Time to revisit','दोहराने का समय','ਦੁਹਰਾਉਣ ਦਾ ਸਮਾਂ'):plan.resume?t('Pick up where you left off','जहाँ छोड़ा था वहीं से','ਜਿੱਥੇ ਛੱਡਿਆ ਸੀ ਉੱਥੋਂ'):
    complete?t('Up next','आगे','ਅਗਲਾ'):t('Your first story','आपकी पहली कहानी','ਤੁਹਾਡੀ ਪਹਿਲੀ ਕਹਾਣੀ');
  const number=resumeNumber(s,plan,course.version);
  const view=(e:Entry)=>{
    if(e===plan.entry){study(plan);return}
    if(s.done[e.id]||!available(s,entries,e))peek(e);
    else study({entry:e,review:false,resume:!!s.parked?.[e.id+'/study'],again:false});
  };
  const choose=async(chosen?:string)=>{
    if(await save({...s,strand:chosen})){toggle(false);toTop()}
  };
  // Android can coalesce the last scroll event of a fling or a programmatic
  // scroll, so also settle the sticky bar when movement ends.
  const track=(y:number)=>setDistant(y>header.current-24);
  const toTop=()=>{list.current?.scrollToOffset({offset:0,animated:motion});setDistant(false)};
  const card=<View onLayout={e=>{header.current=e.nativeEvent.layout.height}} style={{paddingHorizontal:space.lg,paddingBottom:space.sm,gap:space.md}}>
    <View testID="unit" style={{padding:space.lg,borderRadius:radius.xl,backgroundColor:p.mint,gap:6}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:6}}>
        <Ionicons name={plan.review?'refresh':'sparkles-outline'} size={16} color={p.action}/>
        <View style={{flex:1}}><T size={14} heavy color={p.action}>{kicker}</T></View>
      </View>
      <T heading size={20}>{titleForLesson(plan.entry,s)}</T>
      <T size={14} color={p.soft}>{[plan.entry.chapter[lang],number?t('Step ','चरण ','ਕਦਮ ')+number:''].filter(Boolean).join(' · ')}</T>
      <View style={{marginTop:6}}><Button id="learn-continue" label={status} icon={plan.review?'refresh':'arrow-forward'} action={()=>study(plan)}/></View>
      {due>1&&<T size={14} color={p.soft}>{t(due+' stories are ready to revisit. They come one at a time.',due+' कहानियाँ दोहराने के लिए तैयार हैं। एक-एक करके आएँगी।',due+' ਕਹਾਣੀਆਂ ਦੁਹਰਾਉਣ ਲਈ ਤਿਆਰ ਹਨ। ਇੱਕ-ਇੱਕ ਕਰਕੇ ਆਉਣਗੀਆਂ।')}</T>}
    </View>
    <View style={{gap:6,paddingHorizontal:4}}>
      <View style={{flexDirection:narrow?'column':'row',alignItems:narrow?'flex-start':'center'}}>
        <View style={{flex:narrow?undefined:1}}><T size={14} heavy>{t('Your path','आपका रास्ता','ਤੁਹਾਡਾ ਰਾਹ')}</T></View>
        <T size={14} color={p.soft}>{t(complete+' of '+entries.length+' stories',entries.length+' में से '+complete+' कहानियाँ',entries.length+' ਵਿੱਚੋਂ '+complete+' ਕਹਾਣੀਆਂ')}</T>
      </View>
      <Meter done={complete} total={entries.length} label={t('Stories completed','पूरी हुई कहानियाँ','ਪੂਰੀਆਂ ਕਹਾਣੀਆਂ')}/>
      {strand&&<T size={14} color={p.soft}>{t('Following','क्रम','ਕ੍ਰਮ')}: {tree.find(c=>c.strand===strand)?.title}</T>}
    </View>
  </View>;
  const node=(i:number,first:boolean,last:boolean,nested:boolean)=>{
    const e=entries[i],finished=!!s.done[e.id],isHere=i===current,ready=available(s,entries,e);
    const title=titleForLesson(e,s);
    const label=isHere?status:finished?t('Completed','पूरा','ਪੂਰਾ'):ready?t('Ready','तैयार','ਤਿਆਰ'):t('Locked','बंद','ਬੰਦ');
    const icon:Icon=isHere?(plan.review?'refresh':'play'):finished?'checkmark':ready?'play-outline':'lock-closed-outline';
    const unit=unitOf(e,lang).unit;
    const size=isHere?40:32;
    const before=i!==current&&finished;
    return <Pressable testID={'node-'+i} onPress={()=>view(e)} accessibilityRole="button" accessibilityState={{selected:isHere}}
      accessibilityLabel={[label,title,e.chapter[lang]].join('. ')}
      style={({pressed})=>({flexDirection:'row',alignItems:'center',gap:space.md,minHeight:isHere?72:60,paddingLeft:nested?space.xl+4:space.lg,paddingRight:space.lg,
        backgroundColor:pressed?p.mint:isHere?p.card:'transparent'})}>
      <View style={{width:40,alignSelf:'stretch',alignItems:'center',justifyContent:'center'}}>
        <View style={{position:'absolute',top:first?'50%':0,bottom:last?'50%':0,width:3,borderRadius:2,backgroundColor:before?p.action:p.edge}}/>
        <View style={{width:size,height:size,borderRadius:size/2,alignItems:'center',justifyContent:'center',
          backgroundColor:isHere?p.action:finished?p.mint:p.card,borderWidth:isHere?3:1.5,borderColor:isHere?p.amber:finished||ready?p.action:p.line}}>
          <Ionicons name={icon} size={isHere?20:16} color={isHere?p.on:finished||ready?p.action:p.soft}/>
        </View>
      </View>
      <View style={{flex:1,paddingVertical:8,gap:1}}>
        {isHere&&<T size={14} heavy color={p.action}>{t('Up next','आगे','ਅਗਲਾ')}</T>}
        <T size={isHere?17:16} heavy={isHere||ready} color={ready||finished?p.ink:p.soft}>{title}</T>
        <T size={14} color={p.soft}>{unit+' · '+label}</T>
      </View>
    </Pressable>;
  };
  const renderRow=({item}:{item:Row})=>{
    if(item.kind==='lesson')return node(item.i,item.first,item.last,item.nested);
    if(item.kind==='composition'){
      const {c}=item,expanded=open.has(c.strand),n=done(c.rows),following=strand===c.strand;
      const progress=n+' / '+c.rows.length;
      return <View>
        <Divider inset={0}/>
        <Pressable testID={'strand-'+c.strand} onPress={()=>flip(c.strand)} accessibilityRole="button" accessibilityState={{expanded}}
          accessibilityLabel={[c.title,t(n+' of '+c.rows.length+' completed',c.rows.length+' में से '+n+' पूरे',c.rows.length+' ਵਿੱਚੋਂ '+n+' ਪੂਰੇ'),following?t('Following','क्रम','ਕ੍ਰਮ'):''].filter(Boolean).join('. ')}
          style={({pressed})=>({paddingHorizontal:space.lg,paddingVertical:space.md,minHeight:64,gap:6,backgroundColor:pressed?p.mint:'transparent'})}>
          <View style={{flexDirection:'row',alignItems:'center',gap:space.sm}}>
            <View style={{flex:1}}><T size={18} heading>{c.title}</T></View>
            {following&&<View style={{paddingHorizontal:8,paddingVertical:2,borderRadius:radius.pill,borderWidth:1,borderColor:p.action}}>
              <T size={13} heavy color={p.action}>{t('Following','क्रम','ਕ੍ਰਮ')}</T></View>}
            <T size={14} heavy color={n===c.rows.length?p.action:p.soft}>{progress}</T>
            <Ionicons name={expanded?'chevron-up':'chevron-down'} size={20} color={p.soft}/>
          </View>
          <Meter done={n} total={c.rows.length}/>
        </Pressable>
      </View>;
    }
    const {sec}=item,expanded=open.has(sec.key),n=done(sec.rows),hasHere=sec.rows.includes(current),all=n===sec.rows.length;
    return <Pressable testID={'section-'+sec.key} onPress={()=>flip(sec.key)} accessibilityRole="button" accessibilityState={{expanded}}
      accessibilityLabel={[sec.title,t(n+' of '+sec.rows.length+' completed',sec.rows.length+' में से '+n+' पूरे',sec.rows.length+' ਵਿੱਚੋਂ '+n+' ਪੂਰੇ'),hasHere?t('Up next is here','अगला पाठ यहाँ है','ਅਗਲਾ ਸਬਕ ਇੱਥੇ ਹੈ'):''].filter(Boolean).join('. ')}
      style={({pressed})=>({flexDirection:'row',alignItems:'center',gap:space.md,minHeight:52,paddingHorizontal:space.lg,backgroundColor:pressed?p.mint:'transparent'})}>
      <View style={{width:40,alignItems:'center'}}>
        <Ionicons name={all?'checkmark-done':hasHere?'radio-button-on':'albums-outline'} size={20} color={all||hasHere?p.action:p.soft}/>
      </View>
      <View style={{flex:1}}><T size={16} heavy>{sec.title}</T></View>
      <T size={14} color={p.soft}>{n} / {sec.rows.length}</T>
      <Ionicons name={expanded?'chevron-up':'chevron-down'} size={18} color={p.soft}/>
    </Pressable>;
  };
  const required=preview?unmet(s,entries,preview):[];
  const accessible=preview&&!required.length;
  const finished=preview&&!!s.done[preview.id];
  const more=t('Find a story or choose the order','कहानी खोजें या क्रम चुनें','ਕਹਾਣੀ ਲੱਭੋ ਜਾਂ ਕ੍ਰਮ ਚੁਣੋ');
  return <View style={{flex:1}}>
    <Bar title={learn}>
      <Tool id="choose-study" icon="search-outline" label={more} onPress={()=>toggle(true)}/>
    </Bar>
    <FlatList ref={list} data={rows} extraData={[s.done,s.step,current,lang]} testID="journey" keyExtractor={r=>r.kind==='lesson'?'l'+r.i:r.kind==='section'?'s'+r.sec.key:'c'+r.c.strand}
      ListHeaderComponent={card} renderItem={renderRow} initialNumToRender={14} maxToRenderPerBatch={12} windowSize={9}
      onScroll={({nativeEvent:e})=>track(e.contentOffset.y)} scrollEventThrottle={120}
      onScrollEndDrag={({nativeEvent:e})=>track(e.contentOffset.y)} onMomentumScrollEnd={({nativeEvent:e})=>track(e.contentOffset.y)}
      ListFooterComponent={<View style={{height:space.xl}}/>}/>
    {distant&&<View style={{paddingHorizontal:space.lg,paddingTop:space.sm,paddingBottom:10,borderTopWidth:1,borderColor:p.edge,flexDirection:narrow?'column':'row',gap:space.sm}}>
      <View style={{flex:narrow?undefined:1}}><Button id="return-current" secondary icon="arrow-up" action={toTop} label={t('Up next','आगे','ਅਗਲਾ')}/></View>
      <View style={{flex:narrow?undefined:1}}><Button id="learn-continue-sticky" label={status} icon={plan.review?'refresh':'arrow-forward'} action={()=>study(plan)}/></View>
    </View>}
    {active&&picker&&<Picker s={s} entries={entries} tree={tree} choose={v=>void choose(v)} focus={e=>{toggle(false);peek(e)}} close={()=>toggle(false)}/>}
    {active&&preview&&<Sheet title={preview.chapter[lang]} close={()=>peek(undefined)}>
      <ScrollView contentContainerStyle={{paddingHorizontal:18,paddingBottom:20,gap:12}}>
        <T heading size={20}>{titleForLesson(preview,s)}</T>
        {!testPath&&<Preview key={preview.id} s={s} entry={preview} course={course} recap={finished===true}/>}
        {!accessible&&!finished&&<><T color={p.soft}>{t('First, finish','पहले ये पूरे करें','ਪਹਿਲਾਂ ਇਹ ਪੂਰੇ ਕਰੋ')}</T>
          {required.map(e=><Item key={e.id} label={titleForLesson(e,s)} detail={e.chapter[lang]} icon="lock-open-outline" onPress={()=>{peek(undefined);view(e)}}/>)}</>}
        <View style={{alignItems:'flex-start'}}><Link id="preview-source" icon="book-outline" action={()=>read(preview)} label={t('Read the passage','अंश पढ़ें','ਅੰਸ਼ ਪੜ੍ਹੋ')}/></View>
        {(accessible||finished)&&<Button id="preview-start" action={()=>{peek(undefined);study({entry:preview,review:false,again:!!finished,resume:false})}}
          label={finished?t('Revisit this story','कहानी फिर देखें','ਕਹਾਣੀ ਫੇਰ ਵੇਖੋ'):t('Start lesson','पाठ शुरू करें','ਸਬਕ ਸ਼ੁਰੂ ਕਰੋ')}/>}
        {preview.strand!==strand&&<Button id="view-strand" secondary icon="trail-sign-outline"
          label={t('Study '+strandTitle(preview,lang)+' in order',strandTitle(preview,lang)+' क्रम से पढ़ें',strandTitle(preview,lang)+' ਕ੍ਰਮ ਨਾਲ ਪੜ੍ਹੋ')}
          action={()=>{void choose(preview.strand);peek(undefined)}}/>}
      </ScrollView>
    </Sheet>}
  </View>;
}
