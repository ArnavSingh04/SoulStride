import React,{useEffect,useRef,useState} from 'react';
import {Pressable,ScrollView,View,useWindowDimensions} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {Variant} from '../shared/v1';
import type {Entry,CourseManifest} from '../shared/v2';
import {partLabels} from '../shared/chapters';
import {ensureAng} from '../sources/pages';
import {lineById} from '../sources/reader';
import {authorName} from '../sources/titles';
import {Aa,Layers,Link,type Save} from './Controls';
import {Divider,Sheet,Tool} from './reader/controls';
import {angOf} from './reading';
import {Button,Status,T,useUI} from './ui';
import {StoryMark} from './Art';
import {starter} from '../shared/v2';
import {loadVariant} from './segments';
import {finish,miss,profile,shuffled,type State,type Step} from './model';
import {alignStep,advanceStory,sceneNumber,nextStep,practiceTask} from './learning';

type Props={s:State;save:Save;course:CourseManifest;entry:Entry;close:()=>void;complete:()=>void;read:(id:string)=>void;openAa:()=>void};
function Context({s,course,entry,read,full,all=false}:{s:State;course:CourseManifest;entry:Entry;read:Props['read'];full?:()=>void;all?:boolean}){
  const {lang,t,p,ang}=useUI();
  const [expanded,expand]=useState(false);
  const lines=(all&&entry.focus?entry.focus.context:entry.lineIds).map(id=>lineById(id)!);
  const labels=partLabels(course.teaching,entry,lang,lines.map(l=>l.id));
  const last=lines[lines.length-1]?.ang;
  const long=lines.length>2;
  const moreSpans=!all&&entry.focus&&entry.focus.spans.length>1;
  const starts=new Set(all?[]:entry.focus?.spans.slice(1).map(span=>span[0]));
  const lastShown=expanded||all||!long&&!moreSpans?lines.length:Math.min(2,entry.focus?.spans[0].length??2);
  const first=lines[0]?.ang??entry.ang;
  const reference=ang+' '+first+(last&&last!==first?'–'+last:'');
  const source=t('Open in Read','पाठ में खोलें','ਪਾਠ ਵਿਚ ਖੋਲ੍ਹੋ');
  const n=entry.focus?.context.length??entry.lineIds.length;
  const hasMore=!all&&full&&n>lines.length;
  const fullLabel=t('Whole passage · '+n+' lines','पूरा अंश · '+n+' पंक्तियाँ','ਪੂਰਾ ਅੰਸ਼ · '+n+' ਸਤਰਾਂ');
  const extra=t('Read the rest of this selection','बाक़ी चुनी हुई पंक्तियाँ','ਬਾਕੀ ਚੁਣੀਆਂ ਸਤਰਾਂ ਪੜ੍ਹੋ');
  const location=entry.chapter[lang]+' · '+reference;
  return <View style={{gap:all?8:4}}>
    {all?<T size={14} color={p.action} heavy>{authorName(entry.author,lang)} · {location}</T>:
      <Pressable testID="open-source" onPress={()=>read(entry.lineIds[0])} accessibilityRole="button"
        accessibilityLabel={source+' · '+location} style={({pressed})=>({flexDirection:'row',gap:6,minHeight:48,
          alignItems:'center',borderRadius:10,backgroundColor:pressed?p.mint:'transparent'})}>
        <T size={14} color={p.action} heavy style={{flexShrink:1,textDecorationLine:'underline'}}>{location}</T>
        <Ionicons name="open-outline" size={16} color={p.action}/>
      </Pressable>}
    <View style={{paddingLeft:12,borderLeftWidth:3,borderColor:p.action,gap:6}}>
      {lines.slice(0,lastShown).map(line=>line&&<React.Fragment key={line.id}>
        {(starts.has(line.id)||labels.has(line.id))&&<T color={p.action} size={14} heavy>
          {labels.get(line.id)??t('Another excerpt','एक और अंश','ਇਕ ਹੋਰ ਅੰਸ਼')} · {ang} {line.ang}
        </T>}
        <Layers line={line} s={s}/>
      </React.Fragment>)}
      {s.meaning&&lines.some(l=>l?.meanings?.[s.language])&&<T size={14} color={p.soft}>{t('Provisional reading notes','समझ के लिए आरंभिक भाव','ਸਮਝ ਲਈ ਮੁੱਢਲੇ ਭਾਵ')}</T>}
    </View>
    {lastShown<lines.length&&<Link id="show-lines" icon="chevron-down" label={hasMore?extra:fullLabel} action={()=>expand(true)}/>}
    {hasMore&&<Link id="full-context" icon="book-outline" label={fullLabel} action={full}/>}
    {all&&<View style={{alignItems:'flex-start'}}>
      <Link id="open-source" icon="book-outline" label={t('Open the selected line in Read','चुनी पंक्ति पाठ में खोलें','ਚੁਣੀ ਸਤਰ ਪਾਠ ਵਿਚ ਖੋਲ੍ਹੋ')} action={()=>read(entry.lineIds[0])}/>
    </View>}
  </View>;
}
function Player({s,save,entry,course,close,complete,read,openAa,v}:{v:Variant}&Props){
  const {p,lang,t,next,motion}=useUI();
  const step=alignStep(v,s.step!,course.version);
  // Keep the interpretation in the journey. On a compact phone the
  // passage alone can fill the viewport, especially with several layers.
  const viewport=useRef({height:0,offset:0,content:0});
  const [more,setMore]=useState(false);
  const measure=(part:Partial<typeof viewport.current>)=>{
    const m=Object.assign(viewport.current,part);
    setMore(m.height>0&&m.content-m.offset-m.height>18);
  };
  const readOn=()=>{
    const m=viewport.current;
    const end=Math.max(0,m.content-m.height);
    const y=Math.min(m.offset+Math.max(1,m.height-30),end);
    // Android can coalesce the final scroll event. A second press at the
    // native limit produces no event at all. Honour the final page request
    // and keep measuring if the reader scrolls back up.
    if(y===end)measure({offset:end});
    scroll.current?.scrollTo({y,animated:motion});
  };
  const [thought,consider]=useState<number>();
  const [sheet,panel]=useState<'glossary'|'source'>();
  const [busy,wait]=useState(false);
  const scroll=useRef<ScrollView>(null);
  const {fontScale,width,height}=useWindowDimensions();
  const index=nextStep(v,step);
  const review=step.review;
  const recall=!!step.revisit;
  const count=v.exercises.length;
  const recap=!review&&!recall&&index===count+1;
  const scene=!review&&!recall&&!index&&!step.insight;
  const explain=!review&&!recall&&!index&&step.insight;
  const q=review||recall?practiceTask(v,step):v.exercises[index-1];
  const choice=q?.options.find(o=>o.id===step.choice);
  const checked=!!step.checked&&!!choice;
  const right=checked&&choice?.id===q?.correctId;
  const {current,total}=sceneNumber(v,step);
  const first=entry.id===starter;
  const prompt={
    child:t('What do you want to say before the photo?','फ़ोटो से पहले क्या कहना चाहोगे?','ਫ਼ੋਟੋ ਤੋਂ ਪਹਿਲਾਂ ਕੀ ਕਹਿਣਾ ਚਾਹੇਂਗੀ?'),
    teen:t('What would sitting in the front row feel like?','आगे बैठकर कैसा लगेगा?','ਸਭ ਤੋਂ ਮੂਹਰੇ ਬੈਠ ਕੇ ਕਿਵੇਂ ਲੱਗੇਗਾ?'),
    young:t('What would you say while he’s still on the line?','फ़ोन रखने से पहले आप क्या कहेंगे?','ਫ਼ੋਨ ਰੱਖਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਸੀਂ ਕੀ ਕਹੋਗੇ?'),
    adult:t('Whose needs are on your mind in that moment?','उस पल आपको किस-किस की चिंता होगी?','ਉਸ ਪਲ ਤੁਹਾਨੂੰ ਕਿਸ ਕਿਸ ਦਾ ਫ਼ਿਕਰ ਹੋਵੇਗਾ?')
  }[v.stage];
  const title=t('Go deeper','और समझें','ਹੋਰ ਜਾਣੋ');
  const refLabel=t('Read the source','मूल अंश पढ़ें','ਸਰੋਤ ਪੜ੍ਹੋ');
  const tight=width/fontScale<285;
  const questionId=q?.id;
  useEffect(()=>{
    if(checked)setTimeout(()=>scroll.current?.scrollToEnd({animated:motion}),60);
  },[checked,motion]);
  const store=async(mod:Partial<Step>,base:State={...s,step})=>{
    if(busy)return false;
    wait(true);
    const ok=await save({...base,step:{...base.step!,questionId,revision:course.version,...mod}});
    wait(false);
    return ok;
  };
  const move=async()=>{
    if(busy)return;
    if(recap||review&&right){
      wait(true);
      if(await save(finish({...s,step:{...step,index:review?1:count+1}},review?1:count)))complete();
      else wait(false);
      return;
    }
    if(scene||explain){await store(advanceStory(v,step));return}
    if(q&&!checked){
      if(!choice)return;
      await store({checked:true},choice.id===q.correctId?{...s,step}:miss({...s,step},q.id));
      return;
    }
    if(q&&!right){await store({choice:undefined,checked:false});return}
    await store(advanceStory(v,step));
  };
  const readLabel=entry.lineIds.length===1?t('Read the line','पंक्ति पढ़ें','ਪੰਕਤੀ ਪੜ੍ਹੋ'):t('Read the passage','अंश पढ़ें','ਅੰਸ਼ ਪੜ੍ਹੋ');
  const action=recap||review&&right?t('Finish','पूरा करें','ਪੂਰਾ ਕਰੋ'):
    scene&&v.beforeReading?next:scene||v.beforeReading&&index===1&&right?readLabel:explain?t('Try it','आज़माएँ','ਅਜ਼ਮਾਓ'):
    checked?right?next:t('Try again','फिर कोशिश करें','ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ'):t('Check','जाँचें','ਜਾਂਚੋ');
  const heading=review?t('A little later','कुछ समय बाद','ਕੁਝ ਸਮੇਂ ਬਾਅਦ'):recall?t('One more try','एक और मौका','ਇੱਕ ਹੋਰ ਵਾਰ'):
    q?.kind==='application'?t('A choice to make','एक फ़ैसला','ਇੱਕ ਫ਼ੈਸਲਾ'):
    q?.id==='transfer'?t('A new situation','नई परिस्थिति','ਨਵੀਂ ਸਥਿਤੀ'):t('Look closely','ग़ौर करें','ਧਿਆਨ ਦਿਓ');
  const progress=current+' / '+total;
  const stepKey=[index,review,recall,scene,recap].join('-');
  const where=(id:string)=>{panel(undefined);read(id)};
  const reachable=!!v.glossary?.length;
  const closeLabel=t('Close and resume later','बंद करें और बाद में जारी रखें','ਬੰਦ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਜਾਰੀ ਰੱਖੋ');
  return <View style={{flex:1}}>
    <View style={{minHeight:54,paddingHorizontal:4,alignItems:'center',flexDirection:'row'}}>
      <Tool id="close-lesson" label={closeLabel} icon="close" onPress={close} disabled={busy}/>
      <View accessibilityRole="progressbar" accessible accessibilityValue={{min:0,max:total,now:current,text:progress}}
        style={{flex:1,gap:4,marginHorizontal:8}}>
        <View style={{height:7,backgroundColor:p.edge,borderRadius:6}}>
          <View style={{height:7,backgroundColor:p.action,borderRadius:6,width:(current/total*100+'%') as `${number}%`}}/>
        </View>
      </View>
      {!tight&&<T size={14} heavy color={p.soft}>{progress}</T>}
      {reachable&&<Tool id="glossary" label={title} icon="language-outline" onPress={()=>panel('glossary')}/>}
      <Tool id="lesson-source" icon="book-outline" label={refLabel} onPress={()=>panel('source')}/>
      <Aa onPress={openAa}/>
    </View>
    <Divider inset={0}/>
    <ScrollView key={stepKey} ref={scroll} style={{flex:1}}
      onLayout={explain?e=>measure({height:e.nativeEvent.layout.height}):undefined}
      onContentSizeChange={explain?(_,h)=>measure({content:h}):undefined}
      onScroll={explain?e=>measure({offset:e.nativeEvent.contentOffset.y}):undefined} scrollEventThrottle={16}
      onMomentumScrollEnd={explain?e=>measure({offset:e.nativeEvent.contentOffset.y}):undefined}
      onScrollEndDrag={explain?e=>measure({offset:e.nativeEvent.contentOffset.y}):undefined}
      contentContainerStyle={{paddingHorizontal:16,paddingTop:explain?2:16,gap:explain?9:14,paddingBottom:22}}>
      {scene&&<>
        <T color={p.action} size={14} heavy>{entry.chapter[lang]}</T>
        {first&&fontScale<=1.3&&height>520&&<StoryMark stage={v.stage}/>}
        <T heading size={22}>{v.title}</T>
        <T size={18} linespace={1.56}>{v.scene}</T>
        {v.pause?<View style={{gap:8}}>
          <T size={14} heavy color={p.action}>{t('Just for you · optional','सिर्फ़ आपके लिए · चाहें तो','ਸਿਰਫ਼ ਤੁਹਾਡੇ ਲਈ · ਜੇ ਚਾਹੋ')}</T>
          <T size={17} heavy>{v.pause.prompt}</T>
          {v.pause.choices.map((o,i)=><Pressable testID={'reflect-'+i} accessibilityRole="button" key={o.text}
            accessibilityState={{expanded:thought===i}} onPress={()=>consider(thought===i?undefined:i)}
            style={{padding:13,minHeight:48,borderRadius:14,gap:7,borderWidth:1,borderColor:thought===i?p.action:p.edge,
              backgroundColor:thought===i?p.mint:p.card}}>
            <T heavy color={p.action} size={16}>{o.text}</T>
            {thought===i&&<T live size={16}>{o.response}</T>}
          </Pressable>)}
        </View>:first&&!entry.focus?<View style={{borderLeftWidth:3,borderColor:p.amber,paddingLeft:12}}>
          <T size={16} heavy color={p.deep}>{prompt}</T>
        </View>:!entry.focus&&<View style={{gap:8,paddingTop:10}}>
          <Divider inset={0}/>
          <T size={14} heavy color={p.action}>{t('As you read','पढ़ते हुए','ਪੜ੍ਹਦਿਆਂ')}</T>
          <T size={16} color={p.soft}>{v.goal}</T>
        </View>}
      </>}
      {explain&&<>
        <T color={p.action} size={15} heavy>{authorName(entry.author,lang)}</T>
        <Context course={course} entry={entry} s={s} read={read} full={()=>panel('source')}/>
        <T heading size={19}>{t('One way to read it','समझने का एक नज़रिया','ਸਮਝਣ ਦਾ ਇੱਕ ਤਰੀਕਾ')}</T>
        <T size={16} linespace={1.5}>{v.explanation}</T>
      </>}
      {!!q&&<>
        <T color={p.action} size={14} heavy>{heading}</T>
        {(review||recall)&&q.kind!=='recall'&&<T size={16} linespace={1.5}>{v.scene}</T>}
        {!!q.situation&&<T size={17} linespace={1.5}>{q.situation}</T>}
        <T size={20} heading>{q.prompt}</T>
        <View style={{gap:9}}>
          {shuffled(q.options,step.seed+index*7919+(step.repeat??0)*139,step.shuffle??1).map((option,i)=>{
            const here=choice?.id===option.id;
            const ink=here?(checked&&!right?p.error:p.action):p.ink;
            const selected=checked&&here;
            const icon=selected?right?'checkmark-circle':'close-circle':here?'radio-button-on':'ellipse-outline';
            const state=selected?(right?t('Correct','सही','ਸਹੀ'):t('Reconsider','फिर सोचें','ਫੇਰ ਸੋਚੋ')):'';
            return <Pressable accessibilityRole="radio" key={option.id} testID={'answer-'+i}
              accessibilityLabel={[option.text,state].filter(Boolean).join('. ')}
              accessibilityState={{checked:here,disabled:checked||busy}} disabled={checked||busy}
              onPress={()=>void store({choice:option.id,checked:false})}
              style={({pressed})=>({paddingHorizontal:12,paddingVertical:12,minHeight:56,flexDirection:'row',gap:10,alignItems:'center',
                backgroundColor:here||pressed?selected&&!right?p.wrong:p.mint:p.card,
                borderWidth:1.5,borderColor:here?ink:p.edge,borderRadius:15})}>
              <Ionicons name={icon} color={here?ink:p.soft} size={21}/>
              <T size={16} color={ink} heavy={here} style={{flex:1}}>{option.text}</T>
            </Pressable>;
          })}
        </View>
        {checked&&choice&&<View testID="feedback" style={{gap:6,padding:14,borderRadius:16,borderWidth:1.5,
          borderColor:right?p.action:p.error,backgroundColor:right?p.mint:p.wrong}}>
          <View style={{flexDirection:'row',gap:8,alignItems:'center'}}>
            <Ionicons name={right?'checkmark-circle':'refresh-circle'} color={right?p.action:p.error} size={22}/>
            <T live heavy size={17} color={right?p.action:p.error} style={{flex:1}}>
              {right?t('That fits','सही समझा','ਗੱਲ ਬਣ ਗਈ'):t('Look again','फिर देखिए','ਫੇਰ ਵੇਖੋ')}
            </T>
          </View>
          <T live size={16} linespace={1.5}>{choice.feedback}</T>
        </View>}
        {!checked&&!(v.beforeReading&&index===1)&&<View style={{alignItems:'flex-start'}}><Link id="need-clue" icon="book-outline" label={t('Look back at the passage','अंश फिर देखें','ਅੰਸ਼ ਫੇਰ ਵੇਖੋ')} action={()=>panel('source')}/></View>}
      </>}
      {recap&&<>
        <View style={{alignSelf:'flex-start',backgroundColor:p.mint,borderRadius:20,padding:12}}>
          <Ionicons name="checkmark-done" color={p.action} size={28}/>
        </View>
        <T heading size={22}>{t('Take this with you','इसे साथ रखें','ਇਹ ਨਾਲ ਰੱਖੋ')}</T>
        <T size={17} heavy>{v.goal}</T>
        <View style={{borderLeftWidth:3,borderColor:p.amber,paddingLeft:12,gap:4}}>
          <T color={p.deep} size={14} heavy>{t('For your own reflection','अपने लिए सोचें','ਆਪਣੇ ਲਈ ਸੋਚੋ')}</T>
          <T size={16}>{v.reflection}</T>
        </View>
        <T size={14} color={p.soft}>{step.practice?t('Your earlier progress is safe.','आपकी प्रगति सुरक्षित है।','ਤਰੱਕੀ ਸੰਭਾਲੀ ਹੋਈ ਹੈ।'):
          t('A fresh question will return on your path.','रास्ते में फिर एक सवाल आएगा।','ਰਾਹ ਵਿੱਚ ਇੱਕ ਹੋਰ ਸਵਾਲ ਆਵੇਗਾ।')}</T>
      </>}
    </ScrollView>
    <View style={{paddingHorizontal:16,paddingVertical:10,gap:10,backgroundColor:p.paper,borderTopColor:p.edge,borderTopWidth:1}}>
      {explain&&more?
        <Button id="read-on" action={readOn} label={t('Keep reading','आगे पढ़ें','ਅੱਗੇ ਪੜ੍ਹੋ')} icon="arrow-down"/>:
        <Button id="advance" action={()=>void move()} label={q&&!choice?t('Choose an answer','एक जवाब चुनें','ਇੱਕ ਜਵਾਬ ਚੁਣੋ'):action} disabled={busy||!!q&&!choice}
          icon={recap||review&&right||q&&!checked?'checkmark':checked&&!right?'refresh':'arrow-forward'}/>}
    </View>
    {sheet&&<Sheet title={sheet==='glossary'?title:refLabel} close={()=>panel(undefined)}>
      <ScrollView contentContainerStyle={{paddingHorizontal:16,paddingBottom:20,gap:14}}>
        {sheet==='glossary'?v.glossary?.map(g=><View key={g.conceptId} style={{gap:4}}>
          <T color={p.action} size={17} heavy>{g.term}</T><T size={16}>{g.meaning}</T>
        </View>):<>
          <Context course={course} s={s} entry={entry} read={where} all/>
          <T>{v.explanation}</T>
          <Divider inset={0}/>
          <T heavy size={17} color={p.action}>{v.title}</T>
          <T size={16} linespace={1.5}>{v.scene}</T>
        </>}
      </ScrollView>
    </Sheet>}
  </View>;
}
export function Lesson(props:Props){
  const {s,entry,course,close}=props;
  const {t,back}=useUI();
  const {stage,locale}=profile(s);
  const key=[stage,locale,entry.id,course.version].join('/');
  const [result,set]=useState<{key:string;v?:Variant}>();
  const [attempt,retry]=useState(0);
  useEffect(()=>{
    let alive=true;
    const open=async()=>{
      const refs=entry.focus?.context??entry.lineIds;
      const pages=new Set(refs.map(angOf).filter((n):n is number=>!!n));
      const [v]=await Promise.all([loadVariant(course,entry,{locale,stage}),...Array.from(pages,ensureAng)]);
      if(!refs.every(id=>!!lineById(id)))throw Error('Missing reference');
      if(alive)set({key,v});
    };
    open().catch(()=>{if(alive)set({key})});
    return ()=>{alive=false};
  },[course,entry,locale,stage,key,attempt]);
  if(!s.step)return null;
  if(result?.key===key&&result.v)return <Player {...props} key={key} v={result.v}/>;
  return <View style={{flex:1}}>
    <View style={{alignItems:'flex-start'}}><Tool label={back} icon="close" id="close-lesson" onPress={close}/></View>
    {result?.key===key?<Status kind="offline" title={t('Connect to open this story','यह कहानी खोलने के लिए इंटरनेट चाहिए','ਇਹ ਕਹਾਣੀ ਖੋਲ੍ਹਣ ਲਈ ਇੰਟਰਨੈੱਟ ਚਾਹੀਦਾ ਹੈ')}
      body={t('Your place is saved. Check your connection and try again. Reading works offline for the daily prayers and Angs 1–13.','आपकी जगह सहेजी गई है। कनेक्शन जाँचकर फिर कोशिश करें। नित्य पाठ और अंग 1–13 ऑफ़लाइन भी पढ़ सकते हैं।','ਤੁਹਾਡੀ ਥਾਂ ਸੰਭਾਲੀ ਹੋਈ ਹੈ। ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਨਿੱਤਨੇਮ ਤੇ ਅੰਗ 1–13 ਆਫ਼ਲਾਈਨ ਵੀ ਪੜ੍ਹ ਸਕਦੇ ਹੋ।')}>
      <Button icon="refresh" id="retry-lesson" label={t('Try again','फिर कोशिश करें','ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ')} action={()=>{set(undefined);retry(n=>n+1)}}/>
    </Status>:<Status kind="loading" title={t('Opening the story…','कहानी खुल रही है…','ਕਹਾਣੀ ਖੁੱਲ੍ਹ ਰਹੀ ਹੈ…')}/>}
  </View>;
}
