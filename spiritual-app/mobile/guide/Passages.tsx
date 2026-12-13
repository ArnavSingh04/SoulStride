import React,{useState} from 'react';
import {TextInput,View} from 'react-native';
import {variantFor,type Line} from '../../shared/v1';
import {getPassage} from '../../sources/reader';
import {pack} from '../content';
import {profile,type State} from '../model';
import {Button,Chip,Label,Panel,Row,T,useUI} from '../ui';
import {localMatches,source,type Scope} from './client';

export type Trail={s:State;open:(id:string)=>void};
export function ScopePicker({scope,choose}:{scope:Scope;choose:(scope:Scope)=>void}){
  const {t}=useUI();
  return <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
    <Chip id="guide-sggs" chosen={scope==='sggs'} label={t('SGGS','गुरु ग्रंथ साहिब','ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ')} action={()=>choose('sggs')}/>
    <Chip id="guide-japji" chosen={scope==='japji'} label={t('Japji Sahib','जपुजी साहिब','ਜਪੁਜੀ ਸਾਹਿਬ')} action={()=>choose('japji')}/>
  </View>;
}

export function Reference({s,open,line,note=false}:Trail&{line:Line;note?:boolean}){
  const {t,p,lang,ang}=useUI();
  const objective=note&&pack.objectives.find(o=>o.lineIds.includes(line.id));
  const explanation=objective&&variantFor(objective,profile(s))?.explanation;
  const translation=line.translations?.[s.language];
  const passage=line.id.startsWith('jp.')?getPassage(line.id)?.title[lang]:'';
  return <Panel warm>
    <T heavy color={p.deep} size={14}>{t('Gurbani','गुरबाणी','ਗੁਰਬਾਣੀ')} · {ang} {line.ang} · {line.id}</T>
    {!!passage&&<T size={14} color={p.deep}>{passage}</T>}
    <T size={Math.max(21,s.size)} linespace={s.gap} color={p.deep}>{line.original}</T>
    {s.roman&&line.roman&&<T color={p.deep}>{line.roman}</T>}
    {s.script&&line.devanagari&&<T color={p.deep}>{line.devanagari}</T>}
    {translation&&<>
      <T size={14} heavy color={p.deep}>{t('Translation','अनुवाद','ਅਨੁਵਾਦ')} · {translation.attribution}</T>
      <T color={p.deep}>{translation.text}</T>
    </>}
    {explanation&&<>
      <T heavy color={p.deep}>{t('From the lesson','पाठ की व्याख्या','ਪਾਠ ਦੀ ਵਿਆਖਿਆ')}</T>
      <T color={p.deep}>{explanation}</T>
    </>}
    <Button id={'guide-open-'+line.id} label={t('Read in context','पूरा अंश पढ़ें','ਪੂਰਾ ਅੰਸ਼ ਪੜ੍ਹੋ')}
      action={()=>open(line.id)} icon="book-outline"/>
  </Panel>;
}

export function Passages({s,open}:Trail){
  const {t,p,ang}=useUI();
  const [scope,choose]=useState<Scope>('sggs');
  const [selected,setSelected]=useState('jp.292');
  const [query,edit]=useState('');
  const [hits,show]=useState<Line[]>();
  const [busy,wait]=useState(false);
  const [failed,fail]=useState(false);
  const prompt=t('Words from a line','पंक्ति के कुछ शब्द','ਪੰਕਤੀ ਦੇ ਕੁਝ ਸ਼ਬਦ');
  const topics=[
    ['jp.292',t('A friend’s success','दोस्त की कामयाबी','ਦੋਸਤ ਦੀ ਕਾਮਯਾਬੀ')],
    ['jp.001',t('Fear and enmity','डर और बैर','ਡਰ ਤੇ ਵੈਰ')],
    ['sg.10.5PF1',t('A worried mind','मन की चिंता','ਮਨ ਦੀ ਚਿੰਤਾ')]
  ];
  function search(){
    if(!query.trim()||busy)return;
    wait(true);fail(false);
    requestAnimationFrame(()=>{
      try{show(localMatches(query,scope))}
      catch{fail(true);show([])}
      finally{wait(false)}
    });
  }
  return <>
    <Label>{t('Explore offline','ऑफ़लाइन पढ़ें','ਔਫਲਾਈਨ ਪੜ੍ਹੋ')}</Label>
    <T size={15} color={p.soft}>{t('Choose a topic or look up a phrase on this device.','कोई विषय चुनें या इसी डिवाइस पर कुछ शब्द खोजें।','ਵਿਸ਼ਾ ਚੁਣੋ ਜਾਂ ਇਸੇ ਡਿਵਾਈਸ ਉੱਤੇ ਕੁਝ ਸ਼ਬਦ ਲੱਭੋ।')}</T>
    <ScopePicker scope={scope} choose={v=>{choose(v);show(undefined);setSelected('jp.292')}}/>
    <TextInput testID="guide-search" accessibilityLabel={prompt} value={query} onChangeText={v=>{edit(v);show(undefined)}}
      editable={!busy} autoCorrect={false} maxLength={100} returnKeyType="search" onSubmitEditing={search}
      placeholder={prompt} placeholderTextColor={p.soft}
      style={{minHeight:54,fontSize:17,color:p.ink,backgroundColor:p.card,borderRadius:16,borderWidth:1,borderColor:p.edge,padding:14}}/>
    {!!query&&<Button secondary icon="search-outline" id="guide-find" disabled={busy||!query.trim()} action={search}
      label={busy?t('Searching…','खोज जारी है…','ਖੋਜ ਜਾਰੀ ਹੈ…'):t('Find lines','पंक्तियाँ खोजें','ਪੰਕਤੀਆਂ ਲੱਭੋ')}/>}
    {hits!==undefined?<>
      <T live heavy>{failed?t('Couldn’t open search. Try again.','खोज नहीं खुली। फिर कोशिश करें।','ਖੋਜ ਨਹੀਂ ਖੁੱਲ੍ਹੀ। ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'):
        !hits.length?t('No match. Try fewer words.','मेल नहीं मिला। कम शब्दों से खोजें।','ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ। ਘੱਟ ਸ਼ਬਦ ਨਾਲ ਲੱਭੋ।'):
        t('Choose a line to open','पढ़ने के लिए पंक्ति चुनें','ਪੜ੍ਹਨ ਲਈ ਪੰਕਤੀ ਚੁਣੋ')}</T>
      {hits.map(l=><Row key={l.id} id={'guide-hit-'+l.id} label={l.original} detail={ang+' '+l.ang+' · '+l.id}
        action={()=>open(l.id)}/>)}
      <Button secondary icon="close" action={()=>{edit('');show(undefined)}} label={t('Back to topics','विषयों पर लौटें','ਵਿਸ਼ਿਆਂ ਵੱਲ ਮੁੜੋ')}/>
    </>:<>
      <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
        {topics.filter(([id])=>scope==='sggs'||id.startsWith('jp.')).map(([id,label])=>
          <Chip key={id} id={'topic-'+id} chosen={selected===id} label={label} action={()=>setSelected(id)}/>)}
      </View>
      <Reference s={s} open={open} line={source(selected,scope)} note/>
    </>}
  </>;
}
