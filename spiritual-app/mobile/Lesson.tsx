import React,{useState} from 'react';
import {Pressable,View} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {variantFor,type Objective,type Variant} from '../shared/v1';
import {Button,Label,Panel,T,useUI} from './ui';
import {finish,miss,profile,shuffled,type State} from './model';
import {authorName} from '../sources/titles';
import {byId,passage} from './content';

type ReadingProps={s:State;lesson:Objective;read:(id:string)=>void};

function Source({s,lesson,read}:ReadingProps){
  const {p,t,lang,ang}=useUI();
  const source=passage(lesson.passageId)?.title[lang]??lesson.author;
  const parts=lesson.lineIds.map(id=>byId.get(id)!);
  const lastAng=parts[parts.length-1]?.ang;
  const open=t('Open in Reader','पाठ में खोलें','ਪਾਠ ਵਿੱਚ ਖੋਲ੍ਹੋ');
  return <Panel warm>
    <T size={14} heavy color={p.deep}>{source} · {ang} {lesson.ang}{lastAng&&lastAng!==lesson.ang?'–'+lastAng:''}</T>
    <T size={23} color={p.deep} linespace={1.7}>{lesson.quote}</T>
    {s.roman&&parts.every(l=>l.roman)&&<T color={p.deep}>{parts.map(l=>l.roman).join(' ')}</T>}
    <T color={p.deep} size={14}>{authorName(lesson.author,lang)}</T>
    <Pressable accessibilityRole="button" testID="open-source" onPress={()=>read(lesson.lineIds[0])} style={{minHeight:48,justifyContent:'center'}}>
      <T color={p.deep} heavy>{open} ↗</T>
    </Pressable>
  </Panel>;
}

function Story({v,...props}:ReadingProps&{v:Variant}){
  const {t}=useUI();
  return <>
    <T heading size={30}>{v.title}</T>
    <T size={18}>{v.scene}</T>
    <Source {...props}/>
    <Label>{t('Lesson explanation','पाठ की व्याख्या','ਪਾਠ ਦੀ ਵਿਆਖਿਆ')}</Label>
    <T size={17}>{v.explanation}</T>
  </>;
}

// Reading ahead neither replaces a saved question nor awards completion.
export function ReadAhead({previous,back,...props}:ReadingProps&{previous:string[];back:()=>void}){
  const {t,p}=useUI();
  const v=variantFor(props.lesson,profile(props.s))!;
  return <>
    <Label>{t('Read ahead','आगे के पाठ की झलक','ਅਗਲੇ ਪਾਠ ਦੀ ਝਲਕ')}</Label>
    {previous.length===1
      ? <T size={15} color={p.soft}>{t('Practice opens after “'+previous[0]+'”.','“'+previous[0]+'” के बाद अभ्यास खुलेगा।','“'+previous[0]+'” ਮਗਰੋਂ ਅਭਿਆਸ ਖੁੱਲ੍ਹੇਗਾ।')}</T>
      : <View style={{gap:4}}>
        <T size={15} heavy color={p.soft}>{t('Finish these lessons to unlock practice','अभ्यास के लिए पहले ये पाठ पूरे करें','ਅਭਿਆਸ ਲਈ ਪਹਿਲਾਂ ਇਹ ਪਾਠ ਪੂਰੇ ਕਰੋ')}</T>
        {previous.map((title,i)=><T key={i} size={15} color={p.soft}>• {title}</T>)}
      </View>}
    <Story {...props} v={v}/>
    <Button id="back-to-path" secondary icon="arrow-back" action={back} label={t('Back to lessons','पाठों पर लौटें','ਪਾਠਾਂ ਵੱਲ ਮੁੜੋ')}/>
  </>;
}

export function Lesson({s,lesson,save,read,complete,scroll}:ReadingProps&{save:(s:State)=>Promise<boolean>;complete:()=>void;scroll:()=>void}){
  const {p,t,lang,next}=useUI();
  const [selected,choose]=useState('');
  const step=s.step!;
  const v=variantFor(lesson,profile(s))!;
  const {index,review}=step;
  const exercises=review?[v.recall]:v.exercises;
  const q=exercises[review?0:index-1];
  const last=!review&&index===exercises.length+1;
  const answer=q?.options.find(x=>x.id===selected);
  const ok=answer?.id===q?.correctId;
  const source=passage(lesson.passageId)?.title[lang]??lesson.author;
  const advance=async()=>{
    if(q&&!ok)return;
    const moved={...s,step:{...step,index:index+1}};
    if(last||review){
      if(await save(finish(review?moved:s,exercises.length)))complete();
    }else if(await save(moved))choose('');
  };
  const count=review?1:exercises.length+2;
  return <>
    <View style={{flexDirection:'row',gap:6}}>{Array.from({length:count},(_,i)=><View key={i} style={{flex:1,height:6,borderRadius:6,backgroundColor:i<=index?p.action:p.edge}}/>)}</View>
    <Label>{review?t('A little later','फिर से सोचें','ਮੁੜ ਵਿਚਾਰੋ'):source}   ·   {index+1} / {count}</Label>
    {index===0&&!review&&<Story s={s} lesson={lesson} read={read} v={v}/>}
    {q&&<>
      {(q.kind==='words'||q.kind==='reading')&&<View style={{backgroundColor:p.warm,padding:17,borderRadius:20}}>
        <T color={p.deep} size={22} linespace={1.7}>{lesson.quote}</T></View>}
      <T heading size={24}>{q.prompt}</T>
      {shuffled(q.options,step.seed+index*7919).map((option,i)=>{
        const active=option.id===selected;
        return <Pressable key={option.id} testID={'choice-'+option.id} accessibilityLabel={option.text} accessibilityRole="radio" accessibilityState={{checked:active,disabled:!!answer}}
          disabled={!!answer} onPress={async()=>{
            if(option.id!==q.correctId && !await save(miss(s,q.id)))return;
            choose(option.id);scroll();
          }} style={({pressed})=>({backgroundColor:active?(ok?p.mint:p.wrong):pressed?p.mint:p.card,borderWidth:active?2:1,borderColor:active?(ok?p.action:p.error):p.edge,borderRadius:20,padding:16,minHeight:66,flexDirection:'row',gap:12,alignItems:'center'})}>
          <View style={{width:32,height:32,backgroundColor:p.paper,alignItems:'center',justifyContent:'center',borderRadius:16}}>
            {active?<Ionicons size={20} color={ok?p.action:p.error} name={ok?'checkmark':'close'}/>:<T heavy size={15}>{i+1}</T>}</View>
          <T size={q.kind==='words'?21:17} style={{flex:1}}>{option.text}</T>
        </Pressable>;
      })}
      {answer&&<View style={{borderRadius:18,padding:18,gap:6,backgroundColor:ok?p.mint:p.wrong}}>
        <T live heavy color={ok?p.action:p.error}>{ok?t('That’s it','बिल्कुल सही','ਬਿਲਕੁਲ ਠੀਕ'):t('Look again','फिर से देखें','ਫੇਰ ਵੇਖੋ')}</T>
        <T live>{answer.feedback}</T>
      </View>}
    </>}
    {last&&<>
      <T heading size={28}>{t('Take it into your week','इस हफ़्ते आज़माएँ','ਇਸ ਹਫ਼ਤੇ ਅਜ਼ਮਾਓ')}</T>
      <Panel><T size={19}>{v.reflection}</T><T color={p.soft} size={14}>{t('For you to think about. No answer needed.','यह आपके अपने विचार के लिए है। जवाब देना ज़रूरी नहीं।','ਇਹ ਤੁਹਾਡੇ ਆਪਣੇ ਵਿਚਾਰ ਲਈ ਹੈ। ਜਵਾਬ ਦੇਣਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।')}</T></Panel>
      <Source s={s} lesson={lesson} read={read}/>
    </>}
    {answer&&!ok?<Button id="retry" icon="refresh" action={()=>choose('')} label={t('Try again','फिर कोशिश करें','ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ')}/>:(!q||ok)&&
    <Button id="advance" label={last||review?t('Finish','पूरा करें','ਪੂਰਾ ਕਰੋ'):next} icon={last||review?'checkmark':'arrow-forward'} action={advance}/>}
  </>;
}
