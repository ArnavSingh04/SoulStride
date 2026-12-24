import React,{useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react';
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
import {client,type Session,type ReferenceRetry,type Fault} from './client';
import {active,answerContext,canDeliver,continuation,conversation,expiresIn,offerFollowUp,received,recent,starters,withoutQuestion,type Conversation,type Exchange} from './conversation';
import {CloudChoice,Notice,Restricted,fault} from './Account';
import {ReportAnswer,type Reported} from './Report';
import {readDraft,writeDraft} from './session';
import {guideCitation} from './citation';

type Props={device:Device;open:Open;openAa:()=>void;settings:()=>void;toRead:()=>void;visible:boolean;keyboard:boolean};
type Work={controller:AbortController;owner:Session;thread:string;request:string;posted:boolean};
type Pending={thread:string;request:string;question:string;started:number;reference:ReferenceRetry};
export function Guide({device,open,openAa,settings,toRead,visible,keyboard}:Props){
  // An adult's first question uses this phone's own Guide ID, created when
  // they allow questions. A family account keeps its own renewable session.
  const {s}=device;
  const access=device.guide,session=access.session;
  const {t,lang,p}=useUI();
  const [sheet,set]=useState<'cloud'|'clear'>();
  const [reporting,report]=useState<Reported>();
  const [draft,write]=useState('');
  const [turns,add]=useState<Exchange[]>([]);
  const [busy,wait]=useState(false);
  const [issue,warn]=useState<Fault>();
  const [failed,retry]=useState<string>();
  const scroll=useRef<ScrollView>(null);
  const focusReply=useRef<string|undefined>(undefined);
  const current=useRef<Work|undefined>(undefined);
  const managed=!!session?.managed||s.stage==='child';
  const [withdrawn,lock]=useState<Session>();
  const signed=!!session&&access.usable;
  const allowed=signed&&session!==withdrawn&&session.cloud&&(!managed||session.managed)&&access.consent&&!access.pending;
  const [loading,restore]=useState(!managed&&allowed);
  const [checking,verify]=useState(false);
  const [expiredChat,notice]=useState(false);
  const gate=useRef<Session|undefined>(undefined);
  const [window,setWindow]=useState(()=>conversation(randomUUID()));
  const thread=useRef(window);
  const sourceCheck=useRef<Pending|undefined>(undefined);
  const usingDraft=useRef(false);
  const alive=useRef(true);
  const {fontScale,height}=useWindowDimensions();
  const compact=keyboard||height/fontScale<480;
  const clearLabel=t('Clear conversation','बातचीत हटाएँ','ਗੱਲਬਾਤ ਹਟਾਓ');
  const composer=t('Ask a question…','सवाल पूछें…','ਸਵਾਲ ਪੁੱਛੋ…');
  const checkLabel=t('Check reference again','संदर्भ फिर जाँचें','ਹਵਾਲਾ ਫੇਰ ਵੇਖੋ');
  const change=useCallback((context:Conversation)=>{
    thread.current=context;setWindow(context);
  },[]);
  const stop=useCallback(()=>{
    const pending=current.current;
    if(!pending)return;
    current.current=undefined;
    pending.controller.abort();
    if(alive.current){
      wait(false);verify(false);
      if(sourceCheck.current)warn('reference');
      else retry(undefined);
    }
    if(pending.posted)void client.cancel(pending.owner,pending.thread,pending.request).catch(()=>{});
  },[]);
  const reset=useCallback((expired:boolean)=>{
    stop();change(conversation(randomUUID()));
    sourceCheck.current=undefined;focusReply.current=undefined;
    wait(false);verify(false);retry(undefined);add([]);warn(undefined);notice(expired);
  },[change,stop]);
  // A response belongs to this exact session and approval. Invalidate the
  // old request before the next render can expose it under another gate.
  useLayoutEffect(()=>{
    alive.current=true;
    gate.current=allowed?session:undefined;
    usingDraft.current=false;write('');reset(false);restore(allowed&&!managed);
    return ()=>{
      alive.current=false;gate.current=undefined;sourceCheck.current=undefined;stop();
    };
  },[session,allowed,managed,reset,stop]);
  useEffect(()=>{
    if(!session||managed||!allowed)return;
    let active=true;
    readDraft(session).then(v=>{
      if(active&&gate.current===session&&!usingDraft.current)write(v);
    }).catch(()=>{if(active&&gate.current===session)warn('storage')})
      .finally(()=>{if(active&&gate.current===session)restore(false)});
    return ()=>{active=false};
  },[session,managed,allowed]);
  useEffect(()=>{if(!visible)Keyboard.dismiss()},[visible]);
  useEffect(()=>{
    const expire=()=>{
      if(window===thread.current&&!active(window,Date.now()))reset(true);
    };
    const listener=AppState.addEventListener('change',state=>{
      if(state!=='active')stop();
      else expire();
    });
    const delay=expiresIn(window,Date.now());
    const timer=delay===undefined?undefined:setTimeout(expire,delay);
    return ()=>{listener.remove();clearTimeout(timer)};
  },[reset,stop,window]);
  function update(text:string){
    sourceCheck.current=undefined;
    usingDraft.current=true;
    write(text);
    if(session&&!managed&&gate.current===session)void writeDraft(session,text)
      .catch(()=>{if(alive.current&&gate.current===session)warn('storage')});
  }
  function edit(text:string){
    // A keyboard can re-submit the same trimmed value on focus or blur.
    // Never turn a reference retry into a second paid question that way.
    if(sourceCheck.current?.question===text.trim()){write(text);return}
    if(thread.current.unanswered&&!thread.current.unanswered.include)change(withoutQuestion(thread.current));
    update(text);warn(undefined);retry(undefined);
  }
  const ask=async(raw:string,more=false)=>{
    const question=raw.trim();
    if(!question||busy||current.current||loading||access.kind==='restricted')return;
    if(!session||!allowed||gate.current!==session){set('cloud');return}
    const context=withoutQuestion(thread.current);
    const now=Date.now();
    if(!active(context,now,true)){reset(true);return}
    if(more&&!continuation(turns,context,now))return;
    const extra=answerContext(thread.current,question,managed,now);
    if(thread.current!==context)change(context);
    const pending=sourceCheck.current;
    const saved=pending&&pending.thread===context.id&&pending.question===question?pending:undefined;
    const request=saved?.request??randomUUID(),started=saved?.started??now;
    const controller=new AbortController();
    const work={controller,owner:session,thread:context.id,request,posted:!saved};
    current.current=work;
    const ready=()=>current.current===work&&canDeliver(session,gate.current,thread.current,context.id,controller.signal,Date.now());
    warn(undefined);retry(question);wait(true);verify(!!saved);Keyboard.dismiss();notice(false);
    if(!saved){
      sourceCheck.current=undefined;
      if(!managed)update(question);
    }
    try{
      // Renews the bearer in place when it is close to expiry. Same session object.
      await access.fresh();
      const response=saved?await saved.reference.verify(session,controller.signal):
        await client.send(session,{...profile(s),dailyMinutes:undefined,hideOriginal:hideOriginal(s),
          requestId:request,threadId:context.id,question,remember:false,scope:'sggs',...extra,
          recent:recent(turns,context,managed,now)},controller.signal,()=>{
          work.posted=false;
          if(ready())verify(true);
        });
      if(!ready()){
        if(current.current===work&&!active(thread.current,Date.now()))reset(true);
        return;
      }
      if(response.turn){
        sourceCheck.current=undefined;
        change(received(context,started,response.turn));
        focusReply.current=request;
        const fresh:Exchange={...response.turn,id:request,thread:context.id};
        add(items=>[...items.slice(-19),fresh]);retry(undefined);
        if(!managed)update('');
      }else{
        if('reference' in response){
          sourceCheck.current={thread:context.id,request,question,started,reference:response.reference};
          if(context.since===undefined)change({...context,since:started});
        }
        if(response.failure==='unavailable'&&!managed&&!saved){
          change(offerFollowUp(context,started,question,managed));
        }
        warn(response.failure);
      }
    }catch(e){
      if(current.current!==work||controller.signal.aborted||gate.current!==session)return;
      const problem=fault(e);
      if(problem==='blocked'){
        // The server refused the approval. Close the local gate before
        // waiting for storage. A managed user must return to parental setup.
        gate.current=undefined;sourceCheck.current=undefined;lock(session);
        const stored=access.kind==='member'?await device.save({...s,consent:0}):await access.withdraw().then(()=>true,()=>false);
        if(stored){
          try{await writeDraft(session,'')}catch{if(alive.current&&!gate.current)warn('storage');return}
          if(alive.current)lock(owner=>owner===session?undefined:owner);
        }
      }else if(problem==='expired'){
        // A bearer can be refused before the device clock says it expired.
        // Renew silently and offer a manual retry. No sign-in screen.
        sourceCheck.current=undefined;
        void access.fresh(true).catch(()=>{});
        warn('expired');
      }else if(problem==='conflict'){
        reset(false);warn('conflict');
      }else if(saved&&!['mismatch','invalid','question'].includes(problem)){
        warn('reference');
      }else{
        sourceCheck.current=undefined;warn(problem);
      }
    }finally{
      if(current.current===work){
        current.current=undefined;
        if(alive.current){wait(false);verify(false)}
      }
    }
  };
  const erase=async()=>{
    set(undefined);
    const id=thread.current.id;
    reset(false);update('');
    if(signed)try{await access.fresh();await client.erase(session,id)}
    catch(e){if(alive.current&&gate.current===session)warn(fault(e))}
  };
  const options=managed?[
    t('What helps when I feel jealous?','मुझे जलन हो तो क्या करूँ?','ਜਦੋਂ ਮੈਨੂੰ ਸਾੜਾ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?'),
    t('What can I do when I worry?','चिंता हो तो क्या करूँ?','ਜਦੋਂ ਮੈਨੂੰ ਫ਼ਿਕਰ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?'),
    ...(continuation(turns,window,Date.now())?[t('Tell me more','और समझाएँ','ਹੋਰ ਸਮਝਾਓ')]:[])
  ]:[
    t('How can I stop comparing myself?','दूसरों से अपनी तुलना कैसे कम करूँ?','ਦੂਜਿਆਂ ਨਾਲ ਆਪਣੀ ਤੁਲਨਾ ਕਿਵੇਂ ਘਟਾਵਾਂ?'),
    t('What does it mean to listen well?','ध्यान से सुनने का क्या अर्थ है?','ਧਿਆਨ ਨਾਲ ਸੁਣਨ ਦਾ ਕੀ ਭਾਵ ਹੈ?'),
    t('I’m worried about work','मुझे काम की चिंता है','ਮੈਨੂੰ ਕੰਮ ਦੀ ਫ਼ਿਕਰ ਹੈ')
  ];
  const suggest=<View style={{gap:4}}>
    {options.map((line,i)=><Item key={line} id={'suggest-'+i} label={line} icon="chatbubble-outline" right="arrow-forward" onPress={()=>void ask(line,managed&&i===2)}/>)}
  </View>;
  const bubble=(text:string)=><View style={{alignSelf:'flex-end',maxWidth:'90%',borderRadius:18,borderBottomRightRadius:5,
    paddingHorizontal:14,paddingVertical:10,backgroundColor:p.mint}}><T size={16}>{text}</T></View>;
  const send=issue==='reference'?checkLabel:t('Send','भेजें','ਭੇਜੋ');
  const aiNotice=<T size={12} center color={p.soft}>{t('AI reflection. Check the source.','यह एआई का विचार है। स्रोत जाँचें।','ਏਆਈ ਦਾ ਵਿਚਾਰ ਹੈ। ਸਰੋਤ ਵੇਖੋ।')}</T>;
  const cancel=t('Stop reply','जवाब रोकें','ਜਵਾਬ ਰੋਕੋ');
  return <View style={{flex:1}}>
    <Bar title={t('Guide','मार्गदर्शन','ਸੇਧ')}>
      <Aa onPress={openAa}/>
      {(!!turns.length||!!draft||!!issue||!!window.unanswered)&&<Tool id="clear-chat" label={clearLabel} icon="trash-outline" onPress={()=>set('clear')}/>}
      <Tool id="guide-settings" label={t('Settings','सेटिंग्स','ਸੈਟਿੰਗਾਂ')} icon="settings-outline" onPress={settings}/>
    </Bar>
    <Divider inset={0}/>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled"
      onContentSizeChange={()=>{if(!focusReply.current&&(busy||issue))scroll.current?.scrollToEnd({animated:false})}}
      onLayout={()=>{if(!focusReply.current&&busy)scroll.current?.scrollToEnd({animated:false})}}
      contentContainerStyle={{paddingHorizontal:16,paddingVertical:12,gap:16,flexGrow:1}}>
      {expiredChat&&allowed&&<T live size={14} color={p.soft}>{t('The previous conversation has ended. Start a new one here.','पिछली बातचीत पूरी हुई। यहाँ नई बातचीत शुरू करें।','ਪਿਛਲੀ ਗੱਲਬਾਤ ਮੁੱਕ ਗਈ ਹੈ। ਇੱਥੇ ਨਵੀਂ ਸ਼ੁਰੂ ਕਰੋ।')}</T>}
      {!turns.length&&!busy&&!window.unanswered&&(!failed||managed)&&<View style={{gap:compact?6:14,paddingVertical:compact?2:8}}>
        {!compact&&<View style={{width:56,height:56,alignItems:'center',justifyContent:'center',borderRadius:22,backgroundColor:p.warm}}>
          <Ionicons name="sunny-outline" size={30} color={p.deep}/>
        </View>}
        <T heading size={compact?19:22}>{t('What’s on your mind?','आपके मन में क्या है?','ਮਨ ਵਿੱਚ ਕੀ ਚੱਲ ਰਿਹਾ ਹੈ?')}</T>
        {!compact&&<T size={16} color={p.soft}>{t('Explore a question through Sri Guru Granth Sahib Ji. Tap a reference to read the passage in context.',
          'श्री गुरु ग्रंथ साहिब जी के साथ अपने सवाल पर विचार करें। संदर्भ पर टैप करके पूरा अंश पढ़ें।',
          'ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਦੀ ਰੌਸ਼ਨੀ ਵਿੱਚ ਵਿਚਾਰ ਕਰੋ। ਪੂਰਾ ਅੰਸ਼ ਪੜ੍ਹਨ ਲਈ ਹਵਾਲਾ ਛੂਹੋ।')}</T>}
        {keyboard&&!!draft&&<T size={14} color={p.soft}>{t('Leave out names and personal details.','नाम और निजी जानकारी न लिखें।','ਨਾਂ ਅਤੇ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਨਾ ਲਿਖੋ।')}</T>}
        {allowed&&starters(draft,managed,loading)&&suggest}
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
        {allowed&&<Link id={'report-'+exchange.id} icon="flag-outline" label={t('Report this answer','इस जवाब की शिकायत करें','ਇਸ ਜਵਾਬ ਦੀ ਸ਼ਿਕਾਇਤ ਕਰੋ')} action={()=>report(exchange)}/>}
      </View>)}
      {allowed&&!managed&&window.unanswered?.include&&<View style={{gap:6}}>
        {bubble(window.unanswered.question)}
        <T size={14} live color={p.soft}>{t('This question will go with your next message.','अगले संदेश के साथ यह सवाल भी जाएगा।','ਅਗਲੇ ਸੁਨੇਹੇ ਨਾਲ ਇਹ ਸਵਾਲ ਵੀ ਜਾਵੇਗਾ।')}</T>
        <Link id="omit-question" label={t('Leave it out','इसे साथ न भेजें','ਇਹ ਨਾਲ ਨਾ ਭੇਜੋ')} action={()=>change(withoutQuestion(thread.current))}/>
      </View>}
      {busy&&failed&&<>{bubble(failed)}<View style={{flexDirection:'row',alignItems:'center',gap:10}}>
        <ActivityIndicator color={p.action}/><T live color={p.soft}>{checking?t('Checking the reference…','संदर्भ जाँच रहे हैं…','ਹਵਾਲਾ ਵੇਖ ਰਹੇ ਹਾਂ…'):t('Reading the context…','संदर्भ देख रहे हैं…','ਪ੍ਰਸੰਗ ਵੇਖ ਰਹੇ ਹਾਂ…')}</T>
      </View></>}
      {issue&&<View style={{gap:6}}>
        <Notice code={issue}/>
        {failed&&!['limit','blocked','conflict','mismatch','question'].includes(issue)&&<Link id="retry" label={issue==='reference'?checkLabel:t('Try again','फिर कोशिश करें','ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ')} icon="refresh" action={()=>void ask(failed)}/>}
        {allowed&&!managed&&issue==='unavailable'&&window.unanswered&&<Link id="follow-unanswered"
          label={t('Keep this question for a follow-up','अगले सवाल के साथ यह भी भेजें','ਅਗਲੇ ਸਵਾਲ ਨਾਲ ਇਹ ਵੀ ਭੇਜੋ')}
          action={()=>{
            const context=thread.current;
            if(!context.unanswered||context.unanswered.question!==draft.trim())return;
            if(!active(context,Date.now(),true)){reset(true);return}
            change({...context,unanswered:{...context.unanswered,include:true}});
            update('');warn(undefined);retry(undefined);
          }}/>}
        <Link id="chat-read" label={t('Go to Read','पाठ खोलें','ਪਾਠ ਖੋਲ੍ਹੋ')} action={toRead}/>
      </View>}
      {allowed&&managed&&turns.length>0&&!busy&&<>{aiNotice}{suggest}</>}
      {!allowed&&<View style={{gap:12}}>
        {access.kind==='restricted'?<Restricted child={managed}/>:
          access.blocked||signed&&(session===withdrawn||!session.cloud||managed&&!session.managed)?<Notice code="blocked"/>:
          <Button id="allow-cloud" icon="cloud-outline" label={access.pending?t('Finish turning off questions','ऑनलाइन सवाल बंद करना पूरा करें','ਆਨਲਾਈਨ ਸਵਾਲ ਬੰਦ ਕਰਨਾ ਪੂਰਾ ਕਰੋ'):t('Set up online questions','ऑनलाइन सवाल शुरू करें','ਆਨਲਾਈਨ ਸਵਾਲ ਸ਼ੁਰੂ ਕਰੋ')} action={()=>set('cloud')}/>}
        <Link id="guide-read" icon="book-outline" label={t('Read a passage','अंश पढ़ें','ਅੰਸ਼ ਪੜ੍ਹੋ')} action={toRead}/>
      </View>}
    </ScrollView>
    <Divider inset={0}/>
    {allowed&&(!managed||busy)&&<View style={{paddingHorizontal:12,paddingVertical:8,gap:6}}>
      {!managed&&<View style={{flexDirection:'row',alignItems:'flex-end',gap:8,padding:5,borderRadius:24,backgroundColor:p.card,borderColor:p.edge,borderWidth:1.5}}>
        <TextInput testID="question" accessibilityLabel={composer} value={busy?'':draft} editable={!busy&&!loading} multiline maxLength={750}
          placeholder={composer} placeholderTextColor={p.soft} onChangeText={edit}
          autoComplete="off" importantForAutofill="no"
          style={{flex:1,minHeight:48,maxHeight:compact?88:132,paddingLeft:12,paddingVertical:11,fontSize:16,fontFamily:font(draft||composer),color:p.ink}}/>
        <Pressable accessibilityRole="button" testID={busy?'cancel-turn':'send'} accessibilityLabel={busy?cancel:send}
          accessibilityState={{disabled:!busy&&(loading||!draft.trim())}} disabled={!busy&&(loading||!draft.trim())} onPress={()=>busy?stop():void ask(draft)}
          style={{height:48,width:48,borderRadius:24,alignItems:'center',justifyContent:'center',backgroundColor:busy||draft.trim()?p.action:p.mint}}>
          <Ionicons name={busy?'stop':'arrow-up'} size={24} color={busy||draft.trim()?p.on:p.soft}/>
        </Pressable>
      </View>}
      {managed&&busy&&<Button id="cancel-turn" icon="stop" label={cancel} action={stop}/>}
      {!compact&&aiNotice}
    </View>}
    {sheet==='cloud'&&<CloudChoice device={device} close={()=>set(undefined)}/>}
    {reporting&&<ReportAnswer guide={access} answer={reporting} close={()=>report(undefined)}/>}
    {sheet==='clear'&&<Sheet title={clearLabel} close={()=>set(undefined)}>
      <View style={{padding:16,gap:12}}>
        <T>{t('Remove this conversation and draft?','यह बातचीत और अधूरा सवाल हटाएँ?','ਇਹ ਗੱਲਬਾਤ ਤੇ ਅਧੂਰਾ ਸਵਾਲ ਹਟਾਉਣੇ ਹਨ?')}</T>
        <Button id="erase" icon="trash-outline" label={clearLabel} action={()=>void erase()}/>
      </View>
    </Sheet>}
  </View>;
}
