import React,{useCallback,useDeferredValue,useEffect,useMemo,useRef,useState} from 'react';
import {FlatList,Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {topics,type Entry,type CourseManifest,type Topic} from '../shared/v2';
import {profile,type State} from './model';
import {loadVariant} from './segments';
import {linkEntry,pathProbe} from './pathProbe';
import {recommend,resumeNumber,strandTitle,theme,titleForLesson,unmet,type Plan} from './learning';
import {locate,type Composition} from './outline';
import {Bar,Link,type Save} from './Controls';
import {Divider,Field,Item,Sheet,Tool} from './reader/controls';
import {Button,Chip,Meter,T,useUI} from './ui';
import {radius,space} from './theme';
import {changeJourney,journeys,isRead,resumeUnit,type Layout,type Mode,type JourneyState} from './journeys';
import {readingById,readings,type ReadingUnit} from './passages';
import {findReadings,findStories,storyMap,passageMap,surpriseStory,listRows,listId,type Found,type JourneyMap,type LearnRow} from './learnModel';
import {Badge,PathMap,TreeMap,ViewPicker,useAnchor,useLabels,viewIcons} from './LearnMaps';

export {ViewPicker};
type Props={
  linked?:string;testPath?:boolean;course:CourseManifest;s:State;save:Save;entries:Entry[];today:string;
  study:(p:Plan)=>void;read:(entry:Entry)=>void;active:boolean;
  passage:(unit:ReadingUnit,line?:string,random?:boolean)=>void;surprise:(composition?:string)=>void;
};
type ViewState=NonNullable<JourneyState['views'][Mode]>;
type Search={query:string;topic?:Topic;index?:number};
type Menu='search'|'view'|'section'|'chapter'|'scope'|'random';
function useTopicNames(){
  const {lang}=useUI();
  return useMemo(()=>{
    const t=(en:string,hi:string,pa:string)=>({en,hi,pa})[lang];
    return {
    listen:t('Listening','सुनना','ਸੁਣਨਾ'),trust:t('Trust','भरोसा','ਭਰੋਸਾ'),belong:t('Belonging','अपनापन','ਅਪਣੱਤ'),
    praise:t('Praise','स्तुति','ਸਿਫ਼ਤ'),wonder:t('Wonder','विस्मय','ਅਸਚਰਜ'),practice:t('Daily practice','रोज़ का अभ्यास','ਰੋਜ਼ ਦਾ ਅਭਿਆਸ'),
    courage:t('Fear and courage','डर और साहस','ਡਰ ਤੇ ਹਿੰਮਤ'),humble:t('Ego and humility','अहंकार और नम्रता','ਹਉਮੈ ਤੇ ਨਿਮਰਤਾ'),
    giving:t('Giving and receiving','देना और पाना','ਦੇਣਾ ਤੇ ਲੈਣਾ'),time:t('Our time here','जीवन का समय','ਜੀਵਨ ਦਾ ਸਮਾਂ'),
    truth:t('Living truthfully','सच्चा आचरण','ਸੱਚਾ ਆਚਰਨ')
    } as Record<Topic,string>;
  },[lang]);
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

// Variable-height list rows are measured by FlatList. When returning to a
// distant result the first jump may precede measurement. Move the window
// near that item, then resolve the real offset on subsequent frames.
function useSeek<T>(start:number,count:number){
  const length=useRef(count);length.current=count;
  const list=useRef<FlatList<T>>(null);
  const tries=useRef(0),cancelled=useRef(false);
  const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const target=useRef(start);
  const seek=useCallback((index:number)=>{
    if(!cancelled.current&&index>=0&&index<length.current)list.current?.scrollToIndex({index,viewPosition:.22,animated:false});
  },[]);
  useEffect(()=>{
    cancelled.current=false;
    if(target.current>0)timer.current=setTimeout(()=>seek(target.current),36);
    // One settling pass after real row heights replace FlatList estimates.
    const settle=target.current>0?setTimeout(()=>seek(target.current),980):undefined;
    return ()=>{clearTimeout(settle);clearTimeout(timer.current)};
  },[seek]);
  return {ref:list,onScrollBeginDrag:()=>{cancelled.current=true;clearTimeout(timer.current)},
    onScrollToIndexFailed:({index,averageItemLength}:{index:number;averageItemLength:number})=>{
      if(cancelled.current||tries.current++>=26)return;
      clearTimeout(timer.current);
      // Until the far end has been measured Android clamps distant jumps
      // to the current render window. Keep advancing as more cells mount.
      const tail=index===length.current-1;
      list.current?.scrollToOffset({offset:tail?1_000_000:Math.max(0,(index-1)*(averageItemLength||66)),animated:false});
      timer.current=setTimeout(()=>seek(index),110);
    }};
}

function SearchSheet({s,map,passages,search,setSearch,choose,focus,move,close,random}:{
  s:State;map:JourneyMap;passages:boolean;search:Search;setSearch:(v:Search)=>void;
  choose:(strand?:string)=>void;focus:(item:Found)=>void;move:(c:Composition)=>void;close:()=>void;random:()=>void
}){
  const {t,lang,p}=useUI(),names=useTopicNames(),labels=useLabels();
  const {query,topic}=search;
  const deferred=useDeferredValue(query.trim());
  const filtering=!!query.trim()||!!topic;
  const all=map.nodes;
  const keys=useMemo(()=>new Map<string,string>(),[]);
  const found=useMemo(()=>!deferred&&!topic?[]:passages?findReadings(all,deferred,lang,keys):
    findStories(all,deferred,topic,e=>[theme(e),names[theme(e)]]),[all,passages,deferred,lang,topic,names,keys]);
  const q=passages?t('Find a passage or Ang','अंश या अंग खोजें','ਅੰਸ਼ ਜਾਂ ਅੰਗ ਲੱਭੋ'):
    t('Find a story, Pauri or Shabad','कहानी, पौड़ी या शबद खोजें','ਕਹਾਣੀ, ਪਉੜੀ ਜਾਂ ਸ਼ਬਦ ਲੱਭੋ');
  const count=(rows:number[])=>rows.filter(i=>map.completed.has(i)).length+' / '+rows.length;
  const seek=useSeek<Found>(Math.min(found.length-1,search.index??0),query.trim()===deferred?found.length:0);
  const term=(query:string)=>{
    seek.onScrollBeginDrag();
    setSearch({query,topic});
    seek.ref.current?.scrollToOffset({offset:0,animated:false});
  };
  return <Sheet expanded title={t('Find and choose','खोजें और चुनें','ਲੱਭੋ ਤੇ ਚੁਣੋ')} close={close}>
    <View style={{gap:space.sm,paddingHorizontal:space.lg,paddingBottom:6}}>
      <Field testID="path-search" accessibilityLabel={q} placeholder={q} value={query} onChangeText={term} maxLength={160}/>
      {topic&&<View style={{alignItems:'flex-start'}}><Link id="clear-topic" label={names[topic]+' · '+t('Clear','हटाएँ','ਹਟਾਓ')} icon="close" action={()=>setSearch({query})}/></View>}
    </View>
    {filtering?<FlatList {...seek} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
      data={query.trim()===deferred?found:[]} keyExtractor={v=>all[v.index].id}
      ItemSeparatorComponent={()=> <Divider/>}
      ListEmptyComponent={<View style={{padding:20}}><T color={p.soft}>{query.trim()!==deferred?t('Searching…','खोज रहे हैं…','ਲੱਭ ਰਹੇ ਹਾਂ…'):
        t('No matches. Try a different word.','कुछ नहीं मिला। दूसरे शब्द से खोजें।','ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ। ਹੋਰ ਲਫ਼ਜ਼ ਨਾਲ ਲੱਭੋ।')}</T></View>}
      renderItem={({item,index})=>{
        const n=all[item.index];
        return <Item id={'found-'+index} label={item.member?item.member+' · '+n.title:n.title}
          detail={n.location+' · '+labels.status(n)} onPress={()=>{setSearch({...search,index});focus(item)}}/>;
      }}/>:
    <ScrollView keyboardShouldPersistTaps="handled">
      <View style={{paddingHorizontal:space.lg,paddingTop:space.sm,paddingBottom:4}}><T size={14} heavy color={p.action}>
        {passages?t('Compositions','रचनाएँ','ਰਚਨਾਵਾਂ'):t('Study order','पढ़ने का क्रम','ਪੜ੍ਹਨ ਦਾ ਕ੍ਰਮ')}</T></View>
      {!passages&&<Item id="all-strands" selected={!s.strand} icon="trail-sign-outline" onPress={()=>choose()} right={!s.strand?'checkmark-circle':'ellipse-outline'}
        label={t('Main journey','मुख्य यात्रा','ਮੁੱਖ ਸਫ਼ਰ')} detail={t('Every composition in course order','सभी रचनाएँ क्रम से','ਸਾਰੀਆਂ ਰਚਨਾਵਾਂ ਕ੍ਰਮ ਨਾਲ')}/>}
      {map.chapters.map(c=><Item key={c.strand} id={'order-'+c.strand} label={c.title} detail={count(c.rows)}
        selected={!passages&&s.strand===c.strand} right={passages?'chevron-forward':s.strand===c.strand?'checkmark-circle':'ellipse-outline'}
        onPress={()=>passages?move(c):choose(c.strand)}/>)}
      {!passages&&<>
        <Item id="story-surprise" label={t('Surprise me','कोई कहानी चुन दें','ਕੋਈ ਕਹਾਣੀ ਚੁਣ ਦਿਓ')} icon="shuffle" onPress={random}/>
        <View style={{paddingHorizontal:space.lg,paddingTop:space.lg,paddingBottom:space.sm}}><T size={14} heavy color={p.action}>{t('Themes','विषय','ਵਿਸ਼ੇ')}</T></View>
        <View style={{flexDirection:'row',flexWrap:'wrap',gap:space.sm,paddingHorizontal:space.lg,paddingBottom:space.xl}}>
          {topics.map(k=>{
            const n=all.filter(item=>item.story&&theme(item.story)===k).length;
            return n?<Chip key={k} id={'topic-'+k} label={names[k]} count={String(n)} action={()=>setSearch({query,topic:k})}/>:null;
          })}
        </View>
      </>}
    </ScrollView>}
  </Sheet>;
}
function LearnList({map,expanded,flip,focus,view,remember,strand,anchor}:{
  map:JourneyMap;expanded:Set<string>;flip:(k:string)=>void;focus:number;view:(i:number)=>void;
  remember:(row:LearnRow)=>void;strand?:string;anchor?:string;
}){
  const {p,t}=useUI(),labels=useLabels();
  const {chapters,nodes,current,completed}=map;
  const rows=useMemo(()=>listRows(chapters,expanded),[chapters,expanded]);
  const i=anchor?rows.findIndex(r=>listId(r,nodes)===anchor):-1;
  const pos=i>=0?i:rows.findIndex(r=>r.kind==='lesson'&&r.i===focus);
  const seek=useSeek<LearnRow>(pos<=3?0:pos,rows.length);
  const watch=useAnchor<LearnRow>(remember);
  const done=(rows:number[])=>rows.filter(i=>completed.has(i)).length;
  const node=(i:number,first:boolean,last:boolean,nested:boolean)=>{
    const n=nodes[i],ready=n.status!=='locked',isHere=n.current,before=!isHere&&completed.has(i);
    return <Pressable testID={'node-'+i} onPress={()=>view(i)} accessibilityRole="button" accessibilityState={{selected:isHere}}
      accessibilityLabel={labels.spoken(n)}
      style={({pressed})=>({flexDirection:'row',alignItems:'center',gap:space.md,minHeight:isHere?72:60,paddingLeft:nested?space.xl+4:space.lg,paddingRight:space.lg,
        backgroundColor:pressed?p.mint:isHere?p.card:'transparent'})}>
      <View style={{width:40,alignSelf:'stretch',alignItems:'center',justifyContent:'center'}}>
        <View style={{position:'absolute',top:first?'50%':0,bottom:last?'50%':0,width:3,borderRadius:2,backgroundColor:before?p.action:p.edge}}/>
        <Badge node={n} size={isHere?40:32}/>
      </View>
      <View style={{flex:1,paddingVertical:8,gap:1}}>
        {isHere&&<T size={14} heavy color={p.action}>{labels.next}</T>}
        <T size={isHere?17:16} heavy={isHere||ready} color={ready?p.ink:p.soft}>{n.title}</T>
        <T size={14} color={p.soft}>{n.detail+' · '+labels.status(n)}</T>
      </View>
    </Pressable>;
  };
  const opened=expanded;
  const renderRow=({item}:{item:LearnRow})=>{
    if(item.kind==='lesson')return node(item.i,item.first,item.last,item.nested);
    if(item.kind==='composition'){
      const {c}=item,expanded=opened.has(c.strand),n=done(c.rows),following=strand===c.strand;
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
    const {sec}=item,expanded=opened.has(sec.key),n=done(sec.rows),hasHere=sec.rows.includes(current),all=n===sec.rows.length;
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

  return <FlatList {...seek} {...watch} onScrollBeginDrag={()=>{seek.onScrollBeginDrag();watch.onScrollBeginDrag()}}
    testID="journey" data={rows} keyExtractor={row=>listId(row,nodes)} renderItem={renderRow}
    initialNumToRender={14} maxToRenderPerBatch={12} windowSize={7} ListFooterComponent={<View style={{height:space.xl}}/>}/>;
}

function Journey(props:Props){
  const j=journeys(props.s);
  const [handled,consume]=useState<string>();
  const target=j.show==='passages'?undefined:linkEntry(props.linked,props.entries)?.id;
  useEffect(()=>{if(!target)consume(undefined)},[target]);
  const opening=target&&handled!==target?target:undefined;
  // A validated incoming link may show a Story preview while Both is
  // enabled. Dismissing the sheet returns to the saved journey.
  const mode=opening?'stories':j.active;
  return <ActiveJourney key={mode} {...props} linked={opening} j={j} mode={mode} consume={consume}/>;
}
function ActiveJourney({course,s,save,entries,today,study,read,active,linked,testPath,passage,surprise,j,mode,consume}:Props&{j:JourneyState;mode:Mode;consume:(id:string)=>void}){
  const {p,t,ang,lang,learn,next}=useUI(),labels=useLabels();
  const {width,height,fontScale}=useWindowDimensions();
  const [actual,resize]=useState(width);
  const tight=height/fontScale<545||actual/fontScale<312;
  const veryShort=height<440;
  const passages=mode==='passages',layout=j[mode];
  const view=j.views[mode]??{};
  const strand=!passages&&s.strand&&entries.some(e=>e.strand===s.strand)?s.strand:undefined;
  const stories=useMemo(()=>passages?undefined:storyMap(entries,s,today,recommend(s,entries,strand,today),lang),[passages,s,entries,strand,today,lang]);
  const {covered}=j;
  const resume=passages?resumeUnit(j):undefined;
  const passageData=useMemo(()=>resume?passageMap(readings(),resume,u=>isRead({covered},u),lang,ang):undefined,
    [lang,ang,resume,covered]);
  const map=stories??passageData!;
  const {nodes,chapters,current,completed}=map,now=nodes[current];
  const [menu,show]=useState<Menu>();
  const [search,setSearch]=useState<Search>({query:''});
  const [preview,setPreview]=useState<string>();
  const peek=(id?:string)=>{if(!id&&linked)consume(linked);setPreview(id)};
  const [epoch,jump]=useState(0);
  const previewIndex=preview?nodes.findIndex(n=>n.id===preview):-1;
  const selected=nodes[previewIndex];
  const here=locate(chapters,current)!;
  const anchorIndex=view.anchor?nodes.findIndex(n=>n.id===view.anchor):-1;
  const focusId=view.selected??now.id;
  const focusIndex=nodes.findIndex(n=>n.id===focusId);
  const focus=anchorIndex>=0?anchorIndex:focusIndex>=0?focusIndex:current;
  const spot=locate(chapters,focus)!;
  const chapter=spot.composition,section=spot.section;
  const expanded=useMemo(()=>new Set(view.expanded??[here.composition.strand,here.section.key]),[view.expanded,here.composition.strand,here.section.key]);
  const progress=completed.size+' / '+nodes.length;
  const count=(rows:number[])=>rows.filter(i=>completed.has(i)).length+' / '+rows.length;
  const revise=(patch:Partial<JourneyState>)=>save(changeJourney(s,patch));
  const withView=(patch:ViewState)=>({views:{...j.views,[mode]:{...view,...patch}}});
  const position=(i:number)=>{
    const at=locate(chapters,i)!;
    return {anchor:nodes[i].id,composition:at.composition.strand,section:at.section.key,offset:0};
  };
  const destination=(i:number)=>{
    const at=position(i);
    return {...at,selected:nodes[i].id,expanded:[...new Set([...expanded,at.composition,at.section])]};
  };
  const moveTo=async(i:number)=>{
    if(await revise(withView(destination(i)))||testPath){show(undefined);peek(undefined);jump(n=>n+1)}
  };
  const move=(c:Composition)=>void moveTo(c.rows.includes(current)?current:c.rows[0]);
  const flip=(k:string)=>{
    const keys=new Set(expanded);
    if(keys.has(k))keys.delete(k);else keys.add(k);
    void revise(withView({expanded:[...keys]}));
  };
  const remember=(i:number)=>{
    if(i!==undefined&&nodes[i].id!==view.anchor)void revise(withView(position(i)));
  };
  const rememberList=(r:LearnRow)=>{
    if(r.kind==='lesson'){remember(r.i);return}
    const group=r.kind==='section'?r.sec:r.c;
    const at=position(group.rows[0]);
    void revise(withView({...at,anchor:listId(r,nodes),selected:nodes[group.rows[0]].id}));
  };
  const change=(to:Layout)=>{
    const patch=layout==='list'&&to!=='list'?withView(position(focus)):
      layout!=='list'&&to==='list'?withView(destination(focus)):{};
    void revise({...patch,[mode]:to}).then(ok=>{if(ok)show(undefined)});
  };
  const choose=async(chosen?:string)=>{
    const target=entries.indexOf(recommend({...s,strand:chosen},entries,chosen,today).entry);
    if(await save({...changeJourney(s,withView(destination(target))),strand:chosen})){
      show(undefined);peek(undefined);jump(n=>n+1);
    }
  };
  const studyNode=(i:number,line?:string)=>{
    const n=nodes[i];
    if(n.unit){passage(n.unit,line);return}
    if(n.plan){
      void revise(withView(destination(i)));
      study(n.plan);
    }
  };
  const open=(i:number,preview=false)=>{
    const n=nodes[i];
    if(preview||(!n.current&&n.story&&(n.status==='done'||n.status==='locked'))){
      peek(n.id);void revise(withView(destination(i)));
    }else studyNode(i);
  };
  useEffect(()=>{if(linked)setPreview(linked)},[linked]);
  const prior=useRef(now.id);
  useEffect(()=>{
    if(!active||prior.current===now.id)return;
    prior.current=now.id;
    // A search result may have changed the resume point. Keep its query,
    // selected row and result list alive until the user closes search.
    void revise(withView(destination(current))).then(ok=>{if(ok||testPath)jump(n=>n+1)});
  });
  const mapKey=[layout,lang,s.stage,course.version,actual,fontScale,epoch].join('/');
  const plan=now.plan;
  const status=plan?.review?labels.due:plan?.resume?t('Resume','जारी रखें','ਅੱਗੇ ਚੱਲੋ'):
    plan?.again?t('Practise','अभ्यास करें','ਅਭਿਆਸ ਕਰੋ'):next;
  const step=plan&&resumeNumber(s,plan,course.version);
  // Fruit numbers count items in this composition, not scripture stanzas.
  const ordinal=(from:number,to=from)=>{
    const many=from!==to;
    const unit=passages?t(many?'Readings':'Reading','अंश','ਅੰਸ਼'):t(many?'Stories':'Story',many?'कहानियाँ':'कहानी',many?'ਕਹਾਣੀਆਂ':'ਕਹਾਣੀ');
    return unit+' '+from+(many?'–'+to:'');
  };
  const treeLabel=(i:number,label:string)=>{
    if(layout!=='tree')return label;
    const c=locate(chapters,i)!.composition;
    return ordinal(c.rows.indexOf(i)+1)+' · '+label;
  };
  const location=treeLabel(current,now.location)+(step?' · '+t('Step ','चरण ','ਕਦਮ ')+step:'');
  const caption=passages?t('Passages','अंश','ਅੰਸ਼'):t('Stories','कहानियाँ','ਕਹਾਣੀਆਂ');
  const randomText=t('Surprise me','कोई अंश चुन दें','ਕੋਈ ਅੰਸ਼ ਚੁਣ ਦਿਓ');
  const all=t('Whole SGGS','पूरे ग्रंथ से','ਸਾਰੇ ਗ੍ਰੰਥ ਵਿੱਚੋਂ');
  const scopeChapter=passages&&j.scope?chapters.find(c=>c.strand===j.scope||c.sections.some(sec=>sec.key===j.scope)):undefined;
  const scopeLabel=scopeChapter?.sections.find(sec=>sec.key===j.scope)?.title??scopeChapter?.title??all;
  const random=passages&&j.random?readingById(j.random.id):undefined;
  const goRandom=()=>surprise(j.scope);
  const scopeOptions:[string|undefined,string][]=[[undefined,all],[chapter.strand,chapter.title],[section.key,chapter.title+' · '+section.title]];
  const surpriseActions=<View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:12,gap:6}}>
    <View style={{flex:1,alignItems:'flex-start'}}><Link id="surprise" action={goRandom} label={randomText} icon="shuffle"/></View>
    {random&&<Tool id="random-menu" icon="pause-circle-outline" label={t('Paused random reading','रुका हुआ अंश','ਰੁਕਿਆ ਹੋਇਆ ਅੰਸ਼')} onPress={()=>show('random')}/>}
    <Pressable testID="surprise-scope" onPress={()=>show('scope')} accessibilityRole="button"
      accessibilityLabel={t('Choose from','यहाँ से चुनें','ਇੱਥੋਂ ਚੁਣੋ')+'. '+scopeLabel}
      style={({pressed})=>({alignItems:'center',flexDirection:'row',gap:4,minHeight:48,minWidth:48,maxWidth:'48%',padding:6,borderRadius:14,backgroundColor:pressed?p.mint:p.paper})}>
      <T size={14} color={p.soft} style={{flexShrink:1}}>{scopeLabel}</T>
      <Ionicons name="chevron-down" color={p.soft} size={16}/>
    </Pressable>
  </View>;
  const modes=<View accessibilityRole="tablist" style={{flexDirection:'row',marginHorizontal:space.lg,gap:4,marginBottom:6}}>
    {(['stories','passages'] as Mode[]).map(m=>{
      const selected=mode===m,label=m==='stories'?t('Stories','कहानियाँ','ਕਹਾਣੀਆਂ'):t('Passages','अंश','ਅੰਸ਼');
      return <Pressable key={m} testID={'mode-'+m} accessibilityRole="tab" accessibilityState={{selected}} accessibilityLabel={label}
        onPress={()=>{if(!selected)void revise({active:m})}}
        style={({pressed})=>({flex:1,minHeight:48,borderBottomWidth:selected?3:1,borderColor:selected?p.action:p.edge,
          alignItems:'center',justifyContent:'center',paddingHorizontal:4,paddingVertical:4,backgroundColor:pressed?p.mint:'transparent'})}>
        <T heavy={selected} size={15} color={selected?p.action:p.soft} center>{label}</T>
      </Pressable>;
    })}
  </View>;
  const prompt=<View testID="unit" style={{paddingHorizontal:space.lg,marginBottom:passages?0:6}}>
    <Pressable testID="learn-continue" accessibilityRole="button"
      accessibilityLabel={[status,now.title,location,caption+' '+progress].join('. ')} onPress={()=>studyNode(current)}
      style={({pressed})=>({backgroundColor:p.mint,borderRadius:radius.lg,paddingVertical:10,paddingHorizontal:14,
        opacity:pressed?.78:1,flexDirection:'row',gap:8,alignItems:'center',minHeight:56})}>
      <View style={{flex:1,gap:2}}>
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
          <T size={14} color={p.action} heavy>{status}</T>
          <T size={14} color={p.soft}>{progress}</T>
        </View>
        <T heading size={17}>{now.title}</T>
        <T size={14} color={p.soft}>{location}</T>
      </View>
      <View style={{height:36,width:36,borderRadius:18,alignItems:'center',justifyContent:'center',backgroundColor:p.action}}>
        <Ionicons name={plan?.review?'refresh':'arrow-forward'} size={20} color={p.on}/>
      </View>
    </Pressable>
  </View>;
  const mapProps={map,c:chapter,width:actual,focus,open,remember,move};
  const previewStory=selected?.story;
  const required=previewStory?unmet(s,entries,previewStory):[];
  const finished=selected?.status==='done'||selected?.status==='due';
  const chooseChapter=t('Choose a composition','रचना चुनें','ਰਚਨਾ ਚੁਣੋ');
  const chooseSection=t('Jump to a section','भाग चुनें','ਭਾਗ ਚੁਣੋ');
  const jumpHere=()=>void moveTo(current);
  const scopeAction=(scope?:string)=>void revise({scope}).then(ok=>{if(ok)show(undefined)});
  const close=()=>show(undefined);
  const mapHeader=<View style={{flexDirection:'row',paddingHorizontal:8,alignItems:'center'}}>
    <Pressable testID="choose-composition" accessibilityRole="button"
      accessibilityLabel={[chooseChapter,chapter.title,count(chapter.rows)].join('. ')} onPress={()=>show('chapter')}
      style={({pressed})=>({flex:1,flexDirection:'row',alignItems:'center',gap:5,minHeight:48,paddingHorizontal:8,borderRadius:12,backgroundColor:pressed?p.mint:'transparent'})}>
      <T size={16} heavy style={{flexShrink:1}}>{chapter.title}</T>
      <Ionicons name="chevron-down" color={p.action} size={16}/>
      {!tight&&<T size={14} color={p.soft}>{count(chapter.rows)}</T>}
    </Pressable>
    <Tool id="choose-section" label={chooseSection+'. '+section.title} icon="albums-outline" onPress={()=>show('section')}/>
    <Tool id="return-current" label={labels.focus} icon="locate-outline" onPress={jumpHere}/>
  </View>;
  return <View style={{flex:1}} onLayout={e=>resize(e.nativeEvent.layout.width)}>
    <Bar title={learn}>
      {layout==='list'&&!veryShort&&<Tool id="return-current" label={labels.focus} icon="locate-outline" onPress={jumpHere}/>}
      <Tool id="choose-study" icon="search-outline" label={passages?t('Find a passage','अंश खोजें','ਅੰਸ਼ ਲੱਭੋ'):
        t('Find a story or choose the order','कहानी खोजें या क्रम चुनें','ਕਹਾਣੀ ਲੱਭੋ ਜਾਂ ਕ੍ਰਮ ਚੁਣੋ')} onPress={()=>show('search')}/>
      <Tool id="learn-view" icon={viewIcons[layout]} label={t('Change view','दिखावट बदलें','ਦਿੱਖ ਬਦਲੋ')+'. '+labels[layout]} onPress={()=>show('view')}/>
    </Bar>
    {j.show==='both'&&!veryShort&&modes}
    {!tight?<>{prompt}{passages&&surpriseActions}</>:
      <View style={{flexDirection:'row',gap:2,alignItems:'center',paddingHorizontal:8}}>
        {veryShort&&j.show==='both'&&<Tool id={'mode-'+(passages?'stories':'passages')} icon="swap-horizontal" label={caption}
          onPress={()=>void revise({active:passages?'stories':'passages'})}/>}
        <View style={{flex:1}}><Pressable testID="learn-continue" accessibilityRole="button" accessibilityLabel={[status,now.title,location,progress].join('. ')}
          onPress={()=>studyNode(current)} style={{backgroundColor:p.mint,minHeight:48,borderRadius:12,alignItems:'center',justifyContent:'center',padding:4}}>
          <T size={14} heavy center color={p.action}>{status}</T></Pressable></View>
        {passages&&<>
          <Tool id="surprise" icon="shuffle" label={randomText} onPress={goRandom}/>
          <Tool id="surprise-scope" icon="options-outline" label={scopeLabel} onPress={()=>show('scope')}/>
          {random&&<Tool id="random-menu" icon="pause-circle-outline" label={random.title[lang]} onPress={()=>show('random')}/>}
        </>}
        {layout==='list'&&veryShort&&<Tool id="return-current" label={labels.focus} icon="locate-outline" onPress={jumpHere}/>}
      </View>}
    {layout!=='list'&&mapHeader}
    <Divider inset={0}/>
    {layout==='list'?<LearnList key={mapKey} map={map} expanded={expanded} flip={flip} focus={focus} view={i=>open(i)}
      anchor={view.anchor} remember={rememberList} strand={strand}/>:
      layout==='path'?<PathMap key={mapKey+'/'+chapter.strand} {...mapProps}/>:<TreeMap key={mapKey+'/'+chapter.strand} {...mapProps}/>}
    {active&&!selected&&menu==='view'&&<ViewPicker value={layout} select={change} close={close}/>}
    {active&&!selected&&menu==='search'&&<SearchSheet s={s} map={map} passages={passages} search={search} setSearch={setSearch}
      choose={v=>void choose(v)} focus={f=>passages?studyNode(f.index,f.line):open(f.index,true)}
      move={move} random={()=>{const plan=surpriseStory(map,strand);if(plan){close();study(plan)}}} close={close}/>}
    {active&&menu==='chapter'&&<Sheet title={chooseChapter} close={close}>
      <FlatList data={chapters} keyExtractor={c=>c.strand} renderItem={({item:c})=><Item id={'map-'+c.strand}
        label={c.title} detail={count(c.rows)} selected={c.strand===chapter.strand} onPress={()=>move(c)}/>}/>
    </Sheet>}
    {active&&menu==='section'&&<Sheet title={chapter.title} close={close}>
      <FlatList data={chapter.sections} keyExtractor={sec=>sec.key} renderItem={({item:sec})=>{
        const start=chapter.rows.indexOf(sec.rows[0])+1,end=start+sec.rows.length-1;
        return <Item id={'jump-'+sec.key} label={sec.title} selected={sec.key===section.key} onPress={()=>void moveTo(sec.rows[0])}
          detail={[layout==='tree'?ordinal(start,end):'',count(sec.rows)+' '+labels.done].filter(Boolean).join(' · ')}/>;
      }}/>
    </Sheet>}
    {active&&menu==='scope'&&<Sheet title={t('Choose from','यहाँ से चुनें','ਇੱਥੋਂ ਚੁਣੋ')} close={close}>
      <ScrollView>{scopeOptions.map(([id,label],i)=><Item key={i} id={'scope-'+i} label={label} selected={j.scope===id}
        right={j.scope===id?'checkmark-circle':'ellipse-outline'} onPress={()=>scopeAction(id)}/>)}</ScrollView>
    </Sheet>}
    {active&&menu==='random'&&random&&<Sheet title={random.title[lang]} close={close}>
      <ScrollView>
        <Item id="resume-random" label={t('Resume random reading','चुना हुआ अंश आगे पढ़ें','ਚੁਣਿਆ ਹੋਇਆ ਅੰਸ਼ ਅੱਗੇ ਪੜ੍ਹੋ')} detail={random.chapter[lang]} icon="book-outline"
          onPress={()=>{close();passage(random,j.random?.line,true)}}/>
        <Item id="dismiss-random" label={t('Dismiss','हटाएँ','ਹਟਾਓ')} icon="close" onPress={()=>{void revise({random:undefined});close()}}/>
      </ScrollView>
    </Sheet>}
    {active&&selected&&<Sheet title={treeLabel(previewIndex,selected.location)} close={()=>peek(undefined)}>
      <ScrollView contentContainerStyle={{paddingHorizontal:18,paddingBottom:20,gap:12}}>
        <T heading size={20}>{selected.title}</T>
        <T size={14} heavy color={p.action}>{labels.status(selected)}</T>
        {previewStory&&!testPath&&<Preview key={previewStory.id} s={s} entry={previewStory} course={course} recap={finished}/>}
        {testPath&&<Button id="probe-jump" label="Jump to row" action={()=>void moveTo(previewIndex)}/>}
        {!!required.length&&!finished&&<><T color={p.soft}>{t('First, finish','पहले ये पूरे करें','ਪਹਿਲਾਂ ਇਹ ਪੂਰੇ ਕਰੋ')}</T>
          {required.map(e=><Item key={e.id} label={titleForLesson(e,s)} detail={e.chapter[lang]} icon="lock-open-outline"
            onPress={()=>{peek(undefined);open(entries.indexOf(e))}}/>)}</>}
        {previewStory&&<View style={{alignItems:'flex-start'}}><Link id="preview-source" icon="book-outline"
          action={()=>read(previewStory)} label={t('Read the passage','अंश पढ़ें','ਅੰਸ਼ ਪੜ੍ਹੋ')}/></View>}
        {(selected.plan||selected.unit)&&<Button id="preview-start" action={()=>{peek(undefined);studyNode(previewIndex)}}
          label={selected.unit?t('Open passage','अंश खोलें','ਅੰਸ਼ ਖੋਲ੍ਹੋ'):selected.plan?.review?labels.due:selected.plan?.resume?next:
            finished?t('Revisit this story','कहानी फिर देखें','ਕਹਾਣੀ ਫੇਰ ਵੇਖੋ'):t('Start lesson','पाठ शुरू करें','ਸਬਕ ਸ਼ੁਰੂ ਕਰੋ')}/>}
        {selected.unit&&selected.unit.anchors.length>1&&selected.unit.anchors.map(a=><Item key={a.id} id={'anchor-'+a.id} label={a.title[lang]}
          onPress={()=>{peek(undefined);studyNode(previewIndex,a.id)}}/>)}
        {previewStory&&previewStory.strand!==strand&&<Button id="view-strand" secondary icon="trail-sign-outline"
          label={t('Study '+strandTitle(previewStory,lang)+' in order',strandTitle(previewStory,lang)+' क्रम से पढ़ें',strandTitle(previewStory,lang)+' ਕ੍ਰਮ ਨਾਲ ਪੜ੍ਹੋ')}
          action={()=>void choose(previewStory.strand)}/>}
      </ScrollView>
    </Sheet>}
  </View>;
}
