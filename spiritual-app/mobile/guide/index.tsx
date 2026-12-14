import React,{useCallback,useEffect,useRef,useState} from 'react';
import {ActivityIndicator,AppState,Keyboard,Pressable,ScrollView,TextInput,View,useWindowDimensions} from 'react-native';
import {randomUUID} from 'expo-crypto';
import Ionicons from '@expo/vector-icons/Ionicons';
import type {Device} from '../device';
import type {Open} from '../Library';
import {allowedProse,hideOriginal} from '../layers';
import {profile} from '../model';
import {locate} from '../reading';
import {Bar,Aa,Link} from '../Controls';
import {Divider,Item,Sheet,Tool} from '../reader/controls';
import {Button,T,font,useUI} from '../ui';
import {client,expired,type Turn,type Fault} from './client';
import {CloudChoice,Invitation,Notice,fault} from './Account';
import {readDraft,writeDraft} from './session';
import {guideCitation} from './citation';

type Props={device:Device;open:Open;openAa:()=>void;settings:()=>void;toRead:()=>void;visible:boolean;keyboard:boolean};
type Exchange=Turn&{id:string};
type Work={controller:AbortController;thread:string;request:string};
export function Guide({device,open,openAa,settings,toRead,visible,keyboard}:Props){
  const {s,session}=device;
  const {t,lang,p}=useUI();
  const [sheet,set]=useState<'invitation'|'cloud'|'clear'>();
  const [draft,write]=useState('');
  const [turns,add]=useState<Exchange[]>([]);
  const [busy,wait]=useState(false);
  const [issue,warn]=useState<Fault>();
  const [failed,retry]=useState<string>();
  const scroll=useRef<ScrollView>(null);
  const focusReply=useRef<string|undefined>(undefined);
  const current=useRef<Work|undefined>(undefined);
  const thread=useRef(randomUUID());
  const usingDraft=useRef(false);
  const alive=useRef(true);
  const managed=!!session?.managed||s.stage==='child';
  const signed=!!session&&!expired(session);
  const allowed=signed&&session.cloud&&(!managed||session.managed)&&s.consent===2&&!s.revocationPending;
  const {fontScale,height}=useWindowDimensions();
  const compact=keyboard||height/fontScale<480;
  const clearLabel=t('Clear conversation','बातचीत हटाएँ','ਗੱਲਬਾਤ ਹਟਾਓ');
  const composer=t('Ask a question…','सवाल पूछें…','ਸਵਾਲ ਪੁੱਛੋ…');
  const stop=useCallback(()=>{
    const pending=current.current;
    if(!pending)return;
    current.current=undefined;
    pending.controller.abort();
    // A managed profile has suggestions instead of a composer. Aborting
    // its very first question must leave a way to ask another one.
    if(alive.current){wait(false);retry(undefined)}
    if(session)void client.cancel(session,pending.thread,pending.request).catch(()=>{});
  },[session]);
  useEffect(()=>{
    alive.current=true;
    const handler=AppState.addEventListener('change',v=>{if(v!=='active')stop()});
    return ()=>{alive.current=false;handler.remove();stop()};
  },[stop]);
  useEffect(()=>{
    if(!session||managed||!allowed)return;
    let active=true;
    readDraft(session).then(v=>{if(active&&!usingDraft.current)write(v)}).catch(()=>{});
    return ()=>{active=false};
  },[session,managed,allowed]);
  useEffect(()=>{if(!visible)Keyboard.dismiss()},[visible]);
  useEffect(()=>{
    if(!allowed){stop();thread.current=randomUUID();usingDraft.current=false;add([]);write('');retry(undefined);warn(undefined)}
  },[allowed,stop]);
  function update(text:string){
    usingDraft.current=true;
    write(text);
    if(session&&!managed)void writeDraft(session,text).catch(()=>{if(alive.current)warn('storage')});
  }
  const ask=async(raw:string)=>{
    const question=raw.trim();
    if(!question||busy||current.current)return;
    if(!session||expired(session)){set('invitation');return}
    if(!allowed){set('cloud');return}
    const request=randomUUID(),controller=new AbortController();
    current.current={controller,thread:thread.current,request};
    warn(undefined);retry(question);wait(true);Keyboard.dismiss();
    if(!managed)update(question);
    try{
      const recent=managed?undefined:turns.slice(-3).map(({message,question})=>({message,question}));
      const response=await client.send(session,{...profile(s),dailyMinutes:undefined,hideOriginal:hideOriginal(s),
        requestId:request,threadId:thread.current,question,remember:false,scope:'sggs',recent},controller.signal);
      if(!alive.current||controller.signal.aborted)return;
      if(response.turn){
        focusReply.current=request;
        const fresh:Exchange={...response.turn,id:request};
        add(items=>[...items.slice(-19),fresh]);retry(undefined);
        if(!managed)update('');
      }else warn(response.failure);
    }catch(e){if(alive.current&&!controller.signal.aborted)warn(fault(e))}
    finally{if(current.current?.request===request){current.current=undefined;if(alive.current)wait(false)}}
  };
  const erase=async()=>{
    set(undefined);stop();
    const id=thread.current;
    thread.current=randomUUID();warn(undefined);retry(undefined);add([]);update('');
    if(signed)try{await client.erase(session,id)}catch(e){if(alive.current)warn(fault(e))}
  };
  const options=managed?[
    t('What helps when I feel jealous?','मुझे जलन हो तो क्या करूँ?','ਜਦੋਂ ਮੈਨੂੰ ਸਾੜਾ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?'),
    t('What can I do when I worry?','चिंता हो तो क्या करूँ?','ਜਦੋਂ ਮੈਨੂੰ ਫ਼ਿਕਰ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?'),
    ...(turns.length?[t('Tell me more','और समझाएँ','ਹੋਰ ਸਮਝਾਓ')]:[])
  ]:[
    t('How can I stop comparing myself?','दूसरों से अपनी तुलना कैसे कम करूँ?','ਦੂਜਿਆਂ ਨਾਲ ਆਪਣੀ ਤੁਲਨਾ ਕਿਵੇਂ ਘਟਾਵਾਂ?'),
    t('What does it mean to listen well?','ध्यान से सुनने का क्या अर्थ है?','ਧਿਆਨ ਨਾਲ ਸੁਣਨ ਦਾ ਕੀ ਭਾਵ ਹੈ?'),
    t('I’m worried about work','मुझे काम की चिंता है','ਮੈਨੂੰ ਕੰਮ ਦੀ ਫ਼ਿਕਰ ਹੈ')
  ];
  const suggest=<View style={{gap:4}}>
    {options.map((line,i)=><Item key={line} id={'suggest-'+i} label={line} icon="chatbubble-outline" right="arrow-forward" onPress={()=>void ask(line)}/>)}
  </View>;
  const bubble=(text:string)=><View style={{alignSelf:'flex-end',maxWidth:'90%',borderRadius:18,borderBottomRightRadius:5,
    paddingHorizontal:14,paddingVertical:10,backgroundColor:p.mint}}><T size={16}>{text}</T></View>;
  const send=t('Send','भेजें','ਭੇਜੋ');
  const cancel=t('Stop reply','जवाब रोकें','ਜਵਾਬ ਰੋਕੋ');
  return <View style={{flex:1}}>
    <Bar title={t('Guide','मार्गदर्शन','ਸੇਧ')}>
      <Aa onPress={openAa}/>
      {(!!turns.length||!!draft||!!issue)&&<Tool id="clear-chat" label={clearLabel} icon="trash-outline" onPress={()=>set('clear')}/>}
      <Tool id="guide-settings" label={t('Settings','सेटिंग्स','ਸੈਟਿੰਗਾਂ')} icon="settings-outline" onPress={settings}/>
    </Bar>
    <Divider inset={0}/>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled"
      onContentSizeChange={()=>{if(!focusReply.current&&(busy||issue))scroll.current?.scrollToEnd({animated:false})}}
      onLayout={()=>{if(!focusReply.current&&busy)scroll.current?.scrollToEnd({animated:false})}}
      contentContainerStyle={{paddingHorizontal:16,paddingVertical:12,gap:16,flexGrow:1}}>
      {!turns.length&&!busy&&(!failed||managed)&&<View style={{gap:compact?6:14,paddingVertical:compact?2:8}}>
        {!compact&&<View style={{width:56,height:56,alignItems:'center',justifyContent:'center',borderRadius:22,backgroundColor:p.warm}}>
          <Ionicons name="sunny-outline" size={30} color={p.deep}/>
        </View>}
        <T heading size={compact?19:22}>{t('What’s on your mind?','आपके मन में क्या है?','ਮਨ ਵਿੱਚ ਕੀ ਚੱਲ ਰਿਹਾ ਹੈ?')}</T>
        {!compact&&<T size={16} color={p.soft}>{t('Explore a question through Sri Guru Granth Sahib Ji. Tap a reference to read the passage in context.',
          'श्री गुरु ग्रंथ साहिब जी के साथ अपने सवाल पर विचार करें। संदर्भ पर टैप करके पूरा अंश पढ़ें।',
          'ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੀ ਰੌਸ਼ਨੀ ਵਿੱਚ ਵਿਚਾਰ ਕਰੋ। ਪੂਰਾ ਅੰਸ਼ ਪੜ੍ਹਨ ਲਈ ਹਵਾਲਾ ਛੂਹੋ।')}</T>}
        {keyboard&&!!draft&&<T size={14} color={p.soft}>{t('Leave out names and personal details.','नाम और निजी जानकारी न लिखें।','ਨਾਂ ਅਤੇ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਨਾ ਲਿਖੋ।')}</T>}
        {allowed&&(!keyboard||!draft)&&suggest}
      </View>}
      {turns.map(exchange=><View key={exchange.id} style={{gap:12}} onLayout={event=>{
        if(focusReply.current!==exchange.id)return;
        const y=Math.max(0,event.nativeEvent.layout.y-6);
        requestAnimationFrame(()=>{
          if(focusReply.current!==exchange.id)return;
          scroll.current?.scrollTo({y,animated:false});focusReply.current=undefined;
        });
      }}>
        {bubble(exchange.question)}
        <T size={16} linespace={1.55} live>{allowedProse(exchange.message,s)?exchange.message:
          t('This earlier reply uses a hidden script.','पिछले उत्तर में छिपाई लिपि है।','ਪਿਛਲੇ ਜਵਾਬ ਵਿੱਚ ਲੁਕਾਈ ਲਿਪੀ ਹੈ।')}</T>
        {exchange.lines.map((line,i)=>{
          const {reference,preview,label}=guideCitation(line,s,lang);
          return <Pressable testID={'citation-'+i} key={line.id} accessibilityRole="button"
            accessibilityHint={t('Opens this line in context','पूरे अंश में यह पंक्ति खोलें','ਪੂਰੇ ਪ੍ਰਸੰਗ ਵਿਚ ਇਹ ਪੰਕਤੀ ਖੋਲ੍ਹੋ')}
            onPress={()=>{Keyboard.dismiss();open(locate(line.id))}} style={({pressed})=>({backgroundColor:pressed?p.mint:p.card,
              borderRadius:14,padding:12,borderWidth:1,borderColor:p.edge,gap:6})}>
            <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
              <Ionicons name="book-outline" size={18} color={p.action}/>
              <View style={{flex:1}}><T heavy size={14} color={p.action}>{reference}</T></View>
              <Ionicons name="arrow-forward" size={16} color={p.action}/>
            </View>
            {!!label&&<T size={13} color={p.soft}>{label}</T>}
            {preview&&<T size={Math.min(preview.size,18)} linespace={s.gap}>{preview.text}</T>}
            {!!preview?.attribution&&<T size={13} color={p.soft}>{preview.attribution}</T>}
          </Pressable>;
        })}
      </View>)}
      {busy&&failed&&<>{bubble(failed)}<View style={{flexDirection:'row',alignItems:'center',gap:10}}>
        <ActivityIndicator color={p.action}/><T live color={p.soft}>{t('Reading the context…','संदर्भ देख रहे हैं…','ਪ੍ਰਸੰਗ ਵੇਖ ਰਹੇ ਹਾਂ…')}</T>
      </View></>}
      {issue&&<View style={{gap:6}}>
        <Notice code={issue}/>
        {failed&&!['limit','expired','blocked','conflict'].includes(issue)&&<Link id="retry" label={t('Try again','फिर कोशिश करें','ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ')} icon="refresh" action={()=>void ask(failed)}/>}
        <Link id="chat-read" label={t('Go to Read','पाठ खोलें','ਪਾਠ ਖੋਲ੍ਹੋ')} action={toRead}/>
      </View>}
      {allowed&&managed&&turns.length>0&&!busy&&suggest}
      {!allowed&&<View style={{gap:12}}>
        {!signed?<><T color={p.soft}>{t('Use your private invitation to ask. Reading and lessons are open to guests.','निजी निमंत्रण से सवाल पूछें। अतिथि पढ़ और सीख सकते हैं।','ਨਿੱਜੀ ਸੱਦੇ ਨਾਲ ਪੁੱਛੋ। ਮਹਿਮਾਨ ਪੜ੍ਹ ਤੇ ਸਿੱਖ ਸਕਦੇ ਹਨ।')}</T>
          <Button id="join" icon="key-outline" label={t('Use invitation','निमंत्रण से जुड़ें','ਸੱਦੇ ਨਾਲ ਜੁੜੋ')} action={()=>set('invitation')}/></>:
          session.cloud&&(!managed||session.managed)?<Button id="allow-cloud" icon="cloud-outline" label={s.revocationPending?t('Finish turning off questions','ऑनलाइन सवाल बंद करना पूरा करें','ਆਨਲਾਈਨ ਸਵਾਲ ਬੰਦ ਕਰਨਾ ਪੂਰਾ ਕਰੋ'):t('Set up online questions','ऑनलाइन सवाल शुरू करें','ਆਨਲਾਈਨ ਸਵਾਲ ਸ਼ੁਰੂ ਕਰੋ')} action={()=>set('cloud')}/>:<Notice code="blocked"/>}
        <Link id="guide-read" icon="book-outline" label={t('Read a passage','अंश पढ़ें','ਅੰਸ਼ ਪੜ੍ਹੋ')} action={toRead}/>
      </View>}
    </ScrollView>
    <Divider inset={0}/>
    {allowed&&(!managed||busy)&&<View style={{paddingHorizontal:12,paddingVertical:8,gap:6}}>
      {!managed&&<View style={{flexDirection:'row',alignItems:'flex-end',gap:8,padding:5,borderRadius:24,backgroundColor:p.card,borderColor:p.edge,borderWidth:1.5}}>
        <TextInput testID="question" accessibilityLabel={composer} value={busy?'':draft} editable={!busy} multiline maxLength={750}
          placeholder={composer} placeholderTextColor={p.soft} onChangeText={v=>{update(v);warn(undefined);retry(undefined)}}
          autoComplete="off" importantForAutofill="no"
          style={{flex:1,minHeight:48,maxHeight:compact?88:132,paddingLeft:12,paddingVertical:11,fontSize:16,fontFamily:font(draft||composer),color:p.ink}}/>
        <Pressable accessibilityRole="button" testID={busy?'cancel-turn':'send'} accessibilityLabel={busy?cancel:send}
          accessibilityState={{disabled:!busy&&!draft.trim()}} disabled={!busy&&!draft.trim()} onPress={()=>busy?stop():void ask(draft)}
          style={{height:48,width:48,borderRadius:24,alignItems:'center',justifyContent:'center',backgroundColor:busy||draft.trim()?p.action:p.mint}}>
          <Ionicons name={busy?'stop':'arrow-up'} size={24} color={busy||draft.trim()?p.on:p.soft}/>
        </Pressable>
      </View>}
      {managed&&busy&&<Button id="cancel-turn" icon="stop" label={cancel} action={stop}/>}
      {!compact&&<T size={12} center color={p.soft}>{t('AI reflection. Check the source.','यह एआई का विचार है। स्रोत जाँचें।','ਏਆਈ ਦਾ ਵਿਚਾਰ ਹੈ। ਸਰੋਤ ਵੇਖੋ।')}</T>}
    </View>}
    {sheet==='invitation'&&<Invitation device={device} close={()=>set(undefined)}/>}
    {sheet==='cloud'&&<CloudChoice device={device} close={()=>set(undefined)}/>}
    {sheet==='clear'&&<Sheet title={clearLabel} close={()=>set(undefined)}>
      <View style={{padding:16,gap:12}}>
        <T>{t('Remove this conversation and draft?','यह बातचीत और अधूरा सवाल हटाएँ?','ਇਹ ਗੱਲਬਾਤ ਤੇ ਅਧੂਰਾ ਸਵਾਲ ਹਟਾਉਣੇ ਹਨ?')}</T>
        <Button id="erase" icon="trash-outline" label={clearLabel} action={()=>void erase()}/>
      </View>
    </Sheet>}
  </View>;
}
