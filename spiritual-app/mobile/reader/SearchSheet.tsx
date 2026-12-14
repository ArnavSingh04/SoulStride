import React,{useEffect,useMemo,useRef,useState} from 'react';
import {ActivityIndicator,FlatList,Keyboard,View} from 'react-native';
import {corpus} from '../../sources';
import {compositions,getAng,lineById,nameMatches} from '../../sources/reader';
import {ensureAng,searchCorpus} from '../../sources/pages';
import type {Line} from '../../shared/v1';
import {resolveLayers} from '../layers';
import {angLabel,firstAng,japjiStart,lookup,occurrence,pageOf,positionLabel,prayerHits,prayerTitle,ref,sectionName,titleFor,type Target} from '../reading';
import type {State} from '../model';
import {Chip,T,useUI} from '../ui';
import {Field,Item,Sheet,Tool} from './controls';
import {jumpTo,numericQuery,range,type JumpMode} from './search';

type Result={id:string;label:string;detail?:string;pick:()=>void};
type Hit={line:Line;place?:Target};
type Props={s:State;at?:Target;select:(target:Target)=>void;close:()=>void};
const hitLimit=24;
export function SearchSheet({s,at,select,close}:Props){
  const {p,t,lang}=useUI();
  const prayer=at&&corpus.prayers.find(p=>p.id===at.seq);
  const all=!prayer;
  const [mode,choose]=useState<JumpMode>(all?'ang':'division');
  const [query,type]=useState('');
  const [initials,toggle]=useState(false);
  const [busy,wait]=useState(false);
  const [error,warn]=useState('');
  const [results,show]=useState<Hit[]>();
  const revision=useRef(0);
  useEffect(()=>()=>{revision.current++},[]);
  const numeric=numericQuery(query,mode);
  const jump=numeric&&jumpTo(at,numeric.mode,numeric.n);
  const hint=range(at,mode,lang);
  const retry=t('Try again','फिर कोशिश करें','ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ');
  const missing=t('Couldn’t load that part. Check your connection and try again.',
    'यह भाग नहीं खुला। इंटरनेट जाँच कर फिर कोशिश करें।','ਇਹ ਭਾਗ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ। ਇੰਟਰਨੈੱਟ ਵੇਖ ਕੇ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।');
  const label=t('Search','खोजें','ਖੋਜੋ');
  const first=t('First letters','पहले अक्षर','ਪਹਿਲੇ ਅੱਖਰ');
  const fromStart=t('From beginning','शुरू से','ਸ਼ੁਰੂ ਤੋਂ');
  const end=t('Closing salok','अंतिम सलोक','ਅੰਤਲਾ ਸਲੋਕ');
  const names=useMemo(()=>compositions.filter(c=>!initials&&(!at||c.id.startsWith('section.'))&&
    nameMatches(c,query)),[query,initials,at]);
  const reset=()=>{revision.current++;wait(false);show(undefined);warn('')};
  const finish=(target?:Target)=>{
    if(!target){warn(missing);return}
    reset();Keyboard.dismiss();select(target);
  };
  const perform=async(request:(stale:()=>boolean)=>Promise<void>)=>{
    const current=++revision.current;
    const stale=()=>current!==revision.current;
    wait(true);warn('');Keyboard.dismiss();
    try{await request(stale)}
    catch{if(!stale())warn(missing)}
    finally{if(!stale())wait(false)}
  };
  const goAng=(a:number,section?:string)=>perform(async stale=>{
    await ensureAng(a);
    if(stale())return;
    const i=section?getAng(a).findIndex(line=>line.sectionId===section):0;
    finish(occurrence('ang:'+a,i,at?.live));
  });
  const goLine=(line:Line)=>{
    if(prayer)return finish(occurrence(prayer.id,prayer.lineIds.indexOf(line.id),at?.live,at?.occurrence));
    const a=line.ang;
    if(a)return perform(async stale=>{
      await ensureAng(a);
      if(!stale())finish(occurrence('ang:'+a,getAng(a).findIndex(x=>x.id===line.id),at?.live));
    });
    const selected=corpus.prayers.find(p=>p.lineIds.includes(line.id));
    finish(selected&&occurrence(selected.id,selected.lineIds.indexOf(line.id),at?.live));
  };
  const run=()=>{
    if(busy||!query.trim())return;
    if(numeric){
      if(!jump){warn(hint);return}
      if(jump.ang)return goAng(jump.ang);
      return finish(jump.target);
    }
    if(all&&!initials){
      const exact=names.find(c=>nameMatches(c,query,true));
      if(exact){
        const a=firstAng(exact.id);
        if(exact.id.startsWith('section.')&&a)return goAng(a,exact.id.slice(8));
        return finish(occurrence(exact.id,0));
      }
    }
    void perform(async stale=>{
      if(prayer){
        const found=await lookup(query,initials,stale,hitLimit,prayer.id);
        if(!stale())show(found.map(line=>({line})));
        return;
      }
      const local:Hit[]=at?[]:(await prayerHits(query,initials,stale,hitLimit))
        .map(place=>({line:lineById(place.id)!,place}));
      if(stale())return;
      const lines:Hit[]=[];
      try{
        const ids=await searchCorpus(query.trim(),initials,hitLimit);
        if(stale())return;
        for(const id of [...new Set(ids)]){
          const line=lineById(id);
          if(line)lines.push({line});
        }
        if(ids.length&&!lines.length)throw Error('Source unavailable');
      }catch(err){
        if(stale())return;
        if(!local.length)throw err;
        warn(t('Showing prayers on this device. Full Granth search is unavailable.',
          'फ़ोन पर मौजूद पाठ दिख रहे हैं। अभी पूरे ग्रंथ में खोज नहीं हो सकी।',
          'ਫ਼ੋਨ ਉੱਤੇ ਮੌਜੂਦ ਪਾਠ ਦਿਖਾਏ ਹਨ। ਇਸ ਵੇਲੇ ਪੂਰੇ ਗ੍ਰੰਥ ਵਿੱਚ ਖੋਜ ਨਹੀਂ ਹੋ ਸਕੀ।'));
      }
      // Reserve room for both the full SGGS and the named prayer contexts.
      const first=lines.slice(0,Math.max(hitLimit-local.length,hitLimit/2));
      show([...first,...local,...lines.slice(first.length)].slice(0,hitLimit));
    });
  };
  const data:Result[]=[];
  if(numeric&&jump){
    const target=jump.target;
    const where=target?(numeric.mode==='line'?range(at,'line',lang).split(' ')[0]+' '+numeric.n:positionLabel(target,lang)):angLabel(numeric.n,lang);
    data.push({id:'go-line',label:t('Go to','यहाँ जाएँ','ਇੱਥੇ ਜਾਓ')+' · '+where,pick:run});
  }else if(!numeric&&!busy&&results){
    for(const {line,place} of results){
      const visible=resolveLayers(line,s).find(l=>l.kind!=='fallback');
      const n=prayer?.lineIds.indexOf(line.id);
      const detail=place?[titleFor(place,lang),positionLabel(place,lang),ref(line,lang)].join(' · '):
        n!==undefined&&n>=0?ref(line,lang)+' · '+(n+1)+' / '+prayer!.lineIds.length:ref(line,lang);
      data.push({id:'hit-'+(place?place.seq+'-':'')+line.id,label:visible?.text??detail,detail:visible?detail:undefined,
        pick:()=>place?finish(place):goLine(line)});
    }
  }else if(!numeric&&!busy&&all){
    if(at&&pageOf(at.seq)&&!query)data.push({id:'from-start',label:fromStart,detail:angLabel(1,lang),pick:()=>goAng(1)});
    for(const name of names){
      const a=firstAng(name.id),section=name.id.startsWith('section.');
      data.push({id:'find-'+name.id,label:prayerTitle(name,lang),detail:section&&a?angLabel(a,lang):undefined,
        pick:()=>section&&a?goAng(a,name.id.slice(8)):finish(occurrence(name.id,0))});
    }
  }else if(!numeric&&!query&&prayer&&at){
    const start=(i:number)=>finish(occurrence(prayer.id,i,at.live,at.occurrence));
    data.push({id:'from-start',label:fromStart,pick:()=>start(0)});
    if(prayer.id==='japji-sahib')data.push({id:'closing-salok',label:end,pick:()=>start(japjiStart(39)!)});
    else data.push({id:'last-line',label:t('Last line','अंतिम पंक्ति','ਅਖੀਰਲੀ ਪੰਕਤੀ'),pick:()=>start(prayer.lineIds.length-1)});
  }
  const placeholder=initials?first:t('Name or words','नाम या शब्द','ਨਾਂ ਜਾਂ ਸ਼ਬਦ');
  return <Sheet title={prayer?prayerTitle(prayer,lang):t('Find a passage','अंश खोजें','ਅੰਸ਼ ਲੱਭੋ')} close={close} expanded>
    <View style={{paddingHorizontal:16,paddingBottom:5,gap:6}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:2}}>
        <View style={{flex:1}}><Field testID="search-field" accessibilityLabel={placeholder+' · '+hint} value={query}
          onChangeText={value=>{reset();type(value)}} maxLength={160}
          placeholder={placeholder} onSubmitEditing={run}/></View>
        <Tool id="search" icon="search" label={label} disabled={busy||!query.trim()} onPress={run}/>
      </View>
      <View style={{flexDirection:'row',gap:6,flexWrap:'wrap'}}>
        {prayer&&<>
          <Chip id="jump-division" label={prayer.id==='japji-sahib'?t('Pauri','पौड़ी','ਪਉੜੀ'):sectionName(prayer.id,lang)}
            chosen={mode==='division'&&!initials} action={()=>{reset();choose('division');toggle(false)}}/>
          <Chip id="jump-line" label={t('Line','पंक्ति','ਪੰਕਤੀ')} chosen={mode==='line'&&!initials}
            action={()=>{reset();choose('line');toggle(false)}}/>
        </>}
        <Chip id="initials" label={first} chosen={initials} action={()=>{reset();toggle(!initials)}}/>
        {!prayer&&!!query&&<Chip id="clear" label={t('Clear','हटाएँ','ਹਟਾਓ')} action={()=>{reset();type('')}}/>}
      </View>
      {!initials&&<T color={numeric&&!jump?p.error:p.soft} size={14}>{hint}</T>}
      {!!error&&<T live color={p.error}>{error}</T>}
      {error===missing&&!!query&&<Chip label={retry} action={run}/>}
      {busy&&<ActivityIndicator color={p.action}/>}
      {results&&!busy&&<T live size={14} color={p.soft}>{results.length?
        t('Choose the occurrence','सही स्थान चुनें','ਸਹੀ ਥਾਂ ਚੁਣੋ')+' · '+results.length+(results.length>=hitLimit?'+':''):
        t('No match. Try fewer words.','मेल नहीं मिला। कम शब्द लिखें।','ਮੇਲ ਨਹੀਂ ਮਿਲਿਆ। ਘੱਟ ਸ਼ਬਦ ਲਿਖੋ।')}</T>}
      {!busy&&!results&&!numeric&&!!query.trim()&&<T size={14} color={p.soft}>
        {t('Tap search to find these words.','इन शब्दों के लिए खोजें दबाएँ।','ਇਹ ਸ਼ਬਦ ਲੱਭਣ ਲਈ ਖੋਜੋ ਦਬਾਓ।')}
      </T>}
    </View>
    <FlatList data={data} keyExtractor={row=>row.id} keyboardDismissMode="on-drag" keyboardShouldPersistTaps="handled"
      renderItem={({item})=><Item id={item.id} label={item.label} detail={item.detail} onPress={item.pick}/>}/>
  </Sheet>;
}
