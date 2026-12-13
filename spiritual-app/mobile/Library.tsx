import React,{useEffect,useRef,useState} from 'react';
import {TextInput,View,ActivityIndicator} from 'react-native';
import {corpus} from '../sources';
import {compositions,lineById} from '../sources/reader';
import {eligible,type Line} from '../shared/v1';
import {Button,Chip,Label,Panel,Row,T,languages,useUI} from './ui';
import {locate,lookup,occurrence,pageSize,ref,remember,resume,sequence,type Target} from './reading';
import {localDay,type State} from './model';
import {record} from './routine';

export type Open=(target:Target|undefined)=>void;
type Props={s:State;save:(s:State)=>Promise<boolean>;open:Open};
export function Library({s,open,live=false,routine}:{s:State;open:Open;live?:boolean;routine:()=>void}){
  const {lang,t,p,ang,read}=useUI();
  const [query,setQuery]=useState('');
  const [initials,setInitials]=useState(false);
  const [results,show]=useState<Line[]>();
  const [busy,wait]=useState(false);
  const [sections,expand]=useState(false);
  const revision=useRef(0);
  useEffect(()=>()=>{revision.current++},[]);
  function reset(){revision.current++;show(undefined);wait(false)}
  async function search(){
    const input=query.trim();
    const number=Number(input);
    if(!live&&Number.isInteger(number)&&number>=1&&number<=1430){
      open(occurrence('ang:'+number,0));return;
    }
    if(!input)return;
    const token=++revision.current;
    wait(true);
    const found=await lookup(input,initials,()=>revision.current!==token);
    if(revision.current===token){show(found);wait(false)}
  }
  const hint=live?t('Words or first letters','शब्द या पहले अक्षर','ਸ਼ਬਦ ਜਾਂ ਪਹਿਲੇ ਅੱਖਰ'):t('Ang 1–1430 or words','अंग 1–1430 या शब्द','ਅੰਗ 1–1430 ਜਾਂ ਸ਼ਬਦ');
  const saved=s.lastSequence?resume(s,s.lastSequence,live,s.lastOccurrence):s.lastLine?locate(s.lastLine,live):undefined;
  return <>
    <T size={30} heading>{live?t('Follow Live','साथ पढ़ें','ਨਾਲ ਪੜ੍ਹੋ'):read}</T>
    <T color={p.soft}>{live?t('Follow manually. Find a line, confirm the passage and move at your own pace. The microphone is off.','हाथ से पंक्ति खोजें और पाठ की पुष्टि करें। अपनी गति से आगे बढ़ें। माइक बंद है।','ਆਪ ਪੰਕਤੀ ਲੱਭੋ ਤੇ ਪਾਠ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ। ਆਪਣੀ ਰਫ਼ਤਾਰ ਨਾਲ ਅੱਗੇ ਵਧੋ। ਮਾਈਕ ਬੰਦ ਹੈ।'):t('Sri Guru Granth Sahib Ji · 1,430 Angs offline','श्री गुरु ग्रंथ साहिब जी · 1,430 अंग ऑफ़लाइन','ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ · 1,430 ਅੰਗ ਔਫਲਾਈਨ')}</T>
    <TextInput accessibilityLabel={hint} testID="search-field" value={query} placeholder={hint} onChangeText={q=>{reset();setQuery(q)}}
      placeholderTextColor={p.soft} returnKeyType="search" onSubmitEditing={search}
      style={{minHeight:58,color:p.ink,borderRadius:16,backgroundColor:p.card,borderColor:p.edge,borderWidth:1,fontSize:18,padding:14}}/>
    <View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
      <Chip id="initials" label={t('First letters','पहले अक्षर','ਪਹਿਲੇ ਅੱਖਰ')} chosen={initials} action={()=>{reset();setInitials(!initials)}}/>
      <Chip id="search" label={t('Search','खोजें','ਖੋਜੋ')} chosen action={search}/>
      {query!==''&&<Chip label={t('Clear','हटाएँ','ਹਟਾਓ')} action={()=>{reset();setQuery('')}}/>}
    </View>
    {busy?<ActivityIndicator color={p.action}/>:results?<>{!results.length?<T live>{t('No match. Try fewer words or use the original script.','कोई मेल नहीं मिला। कम शब्द या गुरमुखी आज़माएँ।','ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ। ਘੱਟ ਸ਼ਬਦ ਜਾਂ ਗੁਰਮੁਖੀ ਵਰਤੋ।')}</T>:
      <Label>{t('Choose the occurrence','सही स्थान चुनें','ਸਹੀ ਥਾਂ ਚੁਣੋ')} · {results.length}{results.length>=40?'+':''}</Label>}
      {results.map(l=><Row id={'hit-'+l.id} key={l.id} label={l.original} detail={ref(l,lang)} action={()=>open(locate(l.id,live))}/>)}</>:
      <>
        {saved&&<Row id="resume-reading" icon="bookmark-outline" label={t('Resume reading','आगे पढ़ें','ਅੱਗੇ ਪੜ੍ਹੋ')} detail={ref(lineById(saved.id)!,lang)} action={()=>open(saved)}/>}
        <Label>{t('Daily prayers','नित्य पाठ','ਨਿੱਤ ਦੇ ਪਾਠ')}</Label>
        {corpus.prayers.filter(b=>b.complete).map(b=><Row key={b.id} id={b.id} icon="book-outline" label={b.title[lang]}
          detail={b.lineIds.length+' '+t('lines','पंक्तियाँ','ਪੰਕਤੀਆਂ')+(b.id==='rehraas-sahib'?' · Shabad OS':'')} action={()=>open(resume(s,b.id,live))}/>)}
        {!live&&<Button secondary label={t('Plan your routine','दिनचर्या बनाएँ','ਨੇਮ ਬਣਾਓ')} id="plan" icon="calendar-outline" action={routine}/>}
        {!!s.bookmarks.length&&<Label>{t('Bookmarks','बुकमार्क','ਨਿਸ਼ਾਨ')}</Label>}
        {s.bookmarks.map(id=><Row key={id} icon="bookmark" label={lineById(id)?.original??id} action={()=>open(locate(id,live))}/>)}
        <Row label={t('Browse by section','भाग के अनुसार पढ़ें','ਭਾਗ ਅਨੁਸਾਰ ਪੜ੍ਹੋ')} icon="list-outline" action={()=>expand(!sections)}/>
        {sections&&compositions.filter(c=>c.id.startsWith('section.')).map(c=><Row key={c.id} label={c.title[lang]} action={()=>open(resume(s,c.id,live))}/>)}
        <Label>{t('Japji Sahib by passage','जपुजी साहिब के अंश','ਜਪੁਜੀ ਸਾਹਿਬ ਦੇ ਭਾਗ')}</Label>
        {corpus.passages.map(c=><Row key={c.id} label={c.title[lang]} detail={ang+' '+lineById(c.lineIds[0])?.ang} action={()=>open(occurrence(c.id,0,live))}/>)}
      </>}
  </>;
}

export function Reading({s,save,open,at,correct}:{s:State;at:Target;correct:()=>void}&Props){
  const {p,t,lang,ang}=useUI();
  const [prefs,setPrefs]=useState(false);
  const [jump,input]=useState('');
  const part=sequence(at.seq);
  if(!part)return <T>{t('Passage unavailable','अंश उपलब्ध नहीं','ਅੰਸ਼ ਉਪਲਬਧ ਨਹੀਂ')}</T>;
  const {lineIds}=part;
  const current=lineById(at.id)!;
  const prayer=corpus.prayers.find(b=>b.id===at.seq);
  const count=at.live?1:pageSize;
  const rows=lineIds.slice(at.index,at.index+count);
  const edition=corpus.editions.find(e=>e.id===(prayer?.edition??current.edition));
  const end=at.index+rows.length>=lineIds.length;
  const move=(index:number)=>open(occurrence(at.seq,index,!!at.live,at.occurrence));
  const page=at.seq.startsWith('ang:')?Number(at.seq.slice(4)):0;
  const next=()=>end&&page?open(occurrence('ang:'+(page+1),0)):move(at.index+count);
  const prior=()=>at.index===0&&page>1?open(occurrence('ang:'+(page-1),0)):move(Math.max(0,at.index-count));
  const nav=<View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:6,flexWrap:'wrap'}}>
    <Chip label={t('‹ Previous','‹ पिछला','‹ ਪਿਛਲਾ')} id="previous-line" action={prior}/>
    <T heavy size={14}>{at.index+1}–{at.index+rows.length} / {lineIds.length}</T>
    {(!end||(page>0&&page<1430))&&<Chip label={t('Next ›','अगला ›','ਅਗਲਾ ›')} id="next-line" chosen action={next}/>}
  </View>;
  const hasLanguage=rows.some(id=>lineById(id)?.translations?.[s.language]||lineById(id)?.meanings?.[s.language]);
  const status=at.occurrence&&s.log[localDay(new Date())+'|'+at.occurrence];
  const confirmed=at.live;
  return <>
    <Label>{confirmed?t('Pinned · manual','तय · मैनुअल','ਚੁਣਿਆ · ਹੱਥੀਂ'):edition?.name}</Label>
    {at.seq.startsWith('source:')&&!at.id.startsWith('jp.')?<T heading size={21}>{current.ang?ang+' '+current.ang:current.author}</T>:<T heading size={24}>{part.title[lang]}</T>}
    {nav}
    {rows.map((id,offset)=>{
      const line=lineById(id);
      if(!line||!eligible(line,corpus.editions))return <T key={offset}>{t('Under review','समीक्षा जारी है','ਪੜਤਾਲ ਜਾਰੀ ਹੈ')}</T>;
      const translation=line.translations?.[s.language],meaning=line.meanings?.[s.language],marked=s.bookmarks.includes(id);
      const pin=()=>save({...remember(s,{...at,id,index:offset+at.index}),bookmarks:marked?s.bookmarks.filter(b=>b!==id):[id,...s.bookmarks]});
      return <View key={id+offset} style={{paddingBottom:16,gap:9,borderBottomWidth:1,borderBottomColor:p.edge}}>
        <T size={13} heavy color={p.soft}>{ref(line,lang)} · {line.author}</T>
        <T size={s.size} linespace={s.gap}>{line.original}</T>
        {s.roman&&<T size={Math.max(16,s.size-5)} color={p.soft}>{line.roman??t('Roman unavailable','रोमन उपलब्ध नहीं','ਰੋਮਨ ਉਪਲਬਧ ਨਹੀਂ')}</T>}
        {s.script&&<T size={s.size-3} color={p.soft}>{line.devanagari??t('Devanagari unavailable','देवनागरी उपलब्ध नहीं','ਦੇਵਨਾਗਰੀ ਉਪਲਬਧ ਨਹੀਂ')}</T>}
        {translation&&<><Label>{t('Translation','अनुवाद','ਅਨੁਵਾਦ')} · {translation.attribution}</Label><T>{translation.text}</T></>}
        {meaning&&<><Label>{t('Commentary','व्याख्या','ਵਿਆਖਿਆ')} · {meaning.attribution}</Label><T>{meaning.text}</T></>}
        <View style={{flexDirection:'row',gap:6,flexWrap:'wrap'}}>
          <Chip id={'bookmark-'+id} label={marked?t('Bookmarked','सहेजा','ਸੰਭਾਲਿਆ'):t('Bookmark','बुकमार्क','ਨਿਸ਼ਾਨ ਲਾਓ')} chosen={marked} action={pin}/>
          {!!offset&&<Chip label={t('Resume here','यहाँ से आगे','ਇੱਥੋਂ ਅੱਗੇ')} action={()=>move(at.index+offset)}/>}
        </View>
      </View>;
    })}
    {nav}
    {at.live&&<Button label={t('Find another passage','दूसरा अंश खोजें','ਹੋਰ ਅੰਸ਼ ਲੱਭੋ')} secondary icon="search" action={correct}/>}
    {at.occurrence&&end&&<Button id="complete-paath" action={()=>save(record(s,at.occurrence!,new Date()))} icon="checkmark" disabled={!!status}
      label={status?t('Recorded today','आज दर्ज हुआ','ਅੱਜ ਦਰਜ ਹੋਇਆ'):t('Mark this paath complete','पाठ पूरा दर्ज करें','ਪਾਠ ਪੂਰਾ ਦਰਜ ਕਰੋ')}/>}
    <Row id="layers" label={t('Reading options','पढ़ने के विकल्प','ਪਾਠ ਦੀਆਂ ਸੈਟਿੰਗਾਂ')} icon="options-outline" action={()=>setPrefs(!prefs)}/>
    {prefs&&<Panel>
      <View style={{flexDirection:'row',gap:6,flexWrap:'wrap'}}>
        <Chip chosen={s.roman} label={t('Roman','रोमन','ਰੋਮਨ')} action={()=>save({...s,roman:!s.roman})}/>
        <Chip chosen={s.script} label="देवनागरी" action={()=>save({...s,script:!s.script})}/>
        <Chip label="A−" action={()=>save({...s,size:Math.max(18,s.size-2)})}/>
        <Chip label="A+" action={()=>save({...s,size:Math.min(42,s.size+2)})}/>
        <Chip label={t('Wider spacing','अधिक दूरी','ਵੱਧ ਫ਼ਾਸਲਾ')} chosen={s.gap>1.8} action={()=>save({...s,gap:s.gap>1.8?1.7:2.1})}/>
      </View>
      <T color={p.soft} size={14}>{t('Roman and Devanagari help with pronunciation.','रोमन और देवनागरी उच्चारण में मदद करते हैं।','ਰੋਮਨ ਤੇ ਦੇਵਨਾਗਰੀ ਉਚਾਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਨ।')}</T>
      <Label>{t('Translation or meaning','अनुवाद या अर्थ','ਅਨੁਵਾਦ ਜਾਂ ਅਰਥ')}</Label>
      <View style={{flexDirection:'row',gap:6,flexWrap:'wrap'}}>{(['en','hi','pa'] as const).map(l=><Chip key={l} label={languages[l]} chosen={s.language===l} action={()=>save({...s,language:l})}/>)}</View>
    </Panel>}
    {!hasLanguage&&<T size={14} color={p.soft}>{t('No verified translation here in this language. Read the original or switch on a pronunciation aid.','यहाँ इस भाषा में सत्यापित अनुवाद नहीं है। मूल पाठ पढ़ें या उच्चारण का विकल्प चुनें।','ਇੱਥੇ ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ਤਸਦੀਕ ਕੀਤਾ ਅਨੁਵਾਦ ਨਹੀਂ ਹੈ। ਮੂਲ ਪਾਠ ਪੜ੍ਹੋ ਜਾਂ ਉਚਾਰਨ ਦਾ ਵਿਕਲਪ ਚੁਣੋ।')}</T>}
    <T size={14}>{edition?.source} · {at.id}</T>
    <View style={{flexDirection:'row',gap:10,alignItems:'center'}}>
      <TextInput testID="jump" accessibilityLabel={t('Line number','पंक्ति संख्या','ਪੰਕਤੀ ਨੰਬਰ')} value={jump} onChangeText={input} placeholder={'1–'+lineIds.length}
        placeholderTextColor={p.soft} keyboardType="number-pad" style={{flex:1,minHeight:54,borderWidth:1,borderColor:p.edge,borderRadius:14,padding:12,color:p.ink,fontSize:18}}/>
      <Button id="go-line" label={t('Go to line','पंक्ति पर जाएँ','ਪੰਕਤੀ ਉੱਤੇ ਜਾਓ')} disabled={!Number.isInteger(+jump)||+jump<1||+jump>lineIds.length} action={()=>move(+jump-1)}/>
    </View>
  </>;
}
