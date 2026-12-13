import {randomUUID} from 'expo-crypto';
import React,{useEffect,useRef,useState} from 'react';
import {TextInput,View} from 'react-native';
import type {Budget,Pack} from '../../shared/v1';
import {Button,Chip,Label,Panel,T,useUI} from '../ui';
import {apiBase,client,expired,GuideError,type Session,type Turn,type Scope,type Fault} from './client';
import {Companion} from './Companion';
import {Passages,Reference,ScopePicker,type Trail} from './Passages';
import {readPointer,setPointer,type Saved} from './session';

export {apiBase,syncProgress,type Session} from './client';
export {loadSession,storeSession} from './session';
type Props=Trail&{pack:Pack;session?:Session;setSession:(session:Session|undefined)=>Promise<void>};

function Notice({code}:{code:Fault}){
  const {t,p}=useUI();
  const messages:Record<Fault,string>={
    offline:t('No connection. You can still explore passages below.','कनेक्शन नहीं है। नीचे दिए अंश फिर भी पढ़ सकते हैं।','ਕਨੈਕਸ਼ਨ ਨਹੀਂ ਹੈ। ਹੇਠਲੇ ਅੰਸ਼ ਫਿਰ ਵੀ ਪੜ੍ਹ ਸਕਦੇ ਹੋ।'),
    timeout:t('No reply in time. Check usage before trying again.','समय पर जवाब नहीं मिला। फिर पूछने से पहले उपयोग देख लें।','ਸਮੇਂ ਸਿਰ ਜਵਾਬ ਨਹੀਂ ਮਿਲਿਆ। ਫੇਰ ਪੁੱਛਣ ਤੋਂ ਪਹਿਲਾਂ ਵਰਤੋਂ ਵੇਖ ਲਓ।'),
    unavailable:t('Guide unavailable. Try later or read a passage offline.','अभी जवाब नहीं मिल सका। बाद में पूछें या ऑफ़लाइन पढ़ें।','ਹੁਣੇ ਜਵਾਬ ਨਹੀਂ ਮਿਲ ਸਕਿਆ। ਬਾਅਦ ਵਿੱਚ ਪੁੱਛੋ ਜਾਂ ਔਫਲਾਈਨ ਪੜ੍ਹੋ।'),
    expired:t('Session expired. Sign in again with your invitation.','सत्र समाप्त हुआ। अपने कोड से फिर जुड़ें।','ਸੈਸ਼ਨ ਮੁੱਕ ਗਿਆ। ਆਪਣੇ ਕੋਡ ਨਾਲ ਫੇਰ ਜੁੜੋ।'),
    rate:t('Please wait a minute before trying again.','एक मिनट बाद फिर कोशिश करें।','ਇੱਕ ਮਿੰਟ ਬਾਅਦ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    limit:t('Monthly limit reached. Lessons and reading still work.','इस महीने की सीमा पूरी हुई। पाठ और सीखना जारी रखें।','ਇਸ ਮਹੀਨੇ ਦੀ ਹੱਦ ਪੂਰੀ ਹੋਈ। ਪਾਠ ਕਰਨਾ ਤੇ ਸਿੱਖਣਾ ਜਾਰੀ ਰੱਖੋ।'),
    conflict:t('This request was already received. Check usage before asking again.','यह अनुरोध पहले मिल चुका है। दोबारा पूछने से पहले उपयोग देखें।','ਇਹ ਬੇਨਤੀ ਪਹਿਲਾਂ ਮਿਲ ਚੁੱਕੀ ਹੈ। ਫੇਰ ਪੁੱਛਣ ਤੋਂ ਪਹਿਲਾਂ ਵਰਤੋਂ ਵੇਖੋ।'),
    invalid:t('Check what you entered and try again.','जानकारी जाँचकर फिर कोशिश करें।','ਜਾਣਕਾਰੀ ਚੈੱਕ ਕਰ ਕੇ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    blocked:t('Cloud questions are off for this profile. Ask a parent or the person who invited you.','इस प्रोफ़ाइल पर ऑनलाइन सवाल बंद हैं। माता-पिता या आमंत्रित करने वाले से पूछें।','ਇਸ ਪ੍ਰੋਫ਼ਾਈਲ ਲਈ ਆਨਲਾਈਨ ਸਵਾਲ ਬੰਦ ਹਨ। ਮਾਪਿਆਂ ਜਾਂ ਸੱਦਾ ਦੇਣ ਵਾਲੇ ਨੂੰ ਪੁੱਛੋ।'),
    mismatch:t('The citation did not match this edition. Try finding the original words below.','संदर्भ इस संस्करण से नहीं मिला। नीचे मूल शब्द खोजें।','ਹਵਾਲਾ ਇਸ ਛਾਪ ਨਾਲ ਨਹੀਂ ਮਿਲਿਆ। ਹੇਠਾਂ ਮੂਲ ਸ਼ਬਦ ਲੱਭੋ।'),
    storage:t('Couldn’t update the private settings on this device. Please retry.','निजी सेटिंग्स सहेजी नहीं गईं। फिर कोशिश करें।','ਨਿੱਜੀ ਸੈਟਿੰਗਾਂ ਸੰਭਾਲ ਨਹੀਂ ਸਕੇ। ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।')
  };
  return <T live color={p.error}>{messages[code]}</T>;
}

function currency(micros:number){
  return 'A$'+(micros>0&&micros<10000?(micros/1e6).toFixed(6):(micros/1e6).toFixed(2));
}
function Usage({budget}:{budget:Budget}){
  const {t,p}=useUI();
  return <Panel>
    <Label>{t('Guide and Follow Live · this month','मार्गदर्शन और साथ पढ़ें · इस महीने','ਮਾਰਗਦਰਸ਼ਨ ਤੇ ਨਾਲ ਪੜ੍ਹੋ · ਇਸ ਮਹੀਨੇ')}</Label>
    <T heavy>{currency(budget.spentMicros)} / {currency(budget.limitMicros)}</T>
    {budget.heldMicros>0&&<T color={p.soft}>{t('Reserved','आरक्षित','ਰਾਖਵਾਂ')} · {currency(budget.heldMicros)}</T>}
    <T color={p.soft} size={14}>{t('Resets','नई अवधि','ਨਵੀਂ ਮਿਆਦ')} · {budget.resetAt.slice(0,10)} UTC</T>
  </Panel>;
}

function fault(error:unknown):Fault{return error instanceof GuideError?error.code:'storage'}

function Chat({s,open,session,setWorking}:{session:Session;setWorking:(busy:boolean)=>void}&Trail){
  const {lang,t,p}=useUI();
  const [question,edit]=useState('');
  const [scope,choose]=useState<Scope>('sggs');
  const [thread,setThread]=useState(()=>randomUUID());
  const [turns,show]=useState<Turn[]>([]);
  const [failure,fail]=useState<Fault>();
  const [busy,wait]=useState(false);
  const [usage,report]=useState<Budget>();
  const [allowed,allow]=useState(false);
  const [remember,retain]=useState(false);
  const [loaded,ready]=useState(false);
  const [saved,mark]=useState<Saved>();
  const [confirm,check]=useState(false);
  const [earlier,expand]=useState(false);
  const [ended,flag]=useState(false);
  const request=useRef<{question:string;id:string} | null>(null);
  const lock=useRef(false);
  const child=session.managed||s.stage==='child';
  const permitted=session.cloud&&(!child||session.managed);
  useEffect(()=>{
    let active=true;
    if(!child&&permitted)readPointer(session,lang).then(pointer=>{
      if(active){mark(pointer);ready(true)}
    }).catch(()=>{if(active)fail('storage')});
    client.budget(session).then(b=>{if(active&&!lock.current)report(b)})
      .catch(error=>{if(active&&!lock.current)fail(fault(error))});
    return ()=>{active=false};
  },[session,child,permitted,lang]);
  async function run(job:()=>Promise<void>){
    if(lock.current)return;
    lock.current=true;wait(true);setWorking(true);fail(undefined);flag(false);
    try{await job()}catch(e){fail(fault(e))}
    finally{lock.current=false;wait(false);setWorking(false)}
  }
  function reset(key:Scope){
    if(lock.current)return;
    setThread(randomUUID());show([]);choose(key);edit('');retain(false);flag(false);
    check(false);fail(undefined);expand(false);request.current=null;
  }
  function ask(q:string){
    q=q.trim();
    if(!q||!allowed||!permitted)return;
    void run(async()=>{
      if(remember&&saved?.threadId!==thread){
        const next={threadId:thread,scope};
        await setPointer(session,lang,next);mark(next);
      }
      // An interrupted turn is retried under the original reservation identity.
      if(request.current?.question!==q)request.current={question:q,id:randomUUID()};
      const answer=await client.ask(session,{question:q,requestId:request.current.id,threadId:thread,
        locale:lang,stage:child?'child':s.stage??'adult',remember,scope});
      if(answer.budget)report(answer.budget);
      request.current=null;
      if(answer.failure){fail(answer.failure);return}
      const turn=answer.turn;
      if(turn){show(old=>[turn,...old]);edit('');expand(false)}
    });
  }
  function restore(){
    if(!saved)return;
    void run(async()=>{
      const history=await client.history(session,saved.threadId,saved.scope);
      if(!history.length){await setPointer(session,lang);mark(undefined);flag(true);return}
      setThread(saved.threadId);choose(saved.scope);retain(true);show(history.reverse());
      edit('');expand(false);check(false);request.current=null;
    });
  }
  function erase(){
    if(!saved)return;
    void run(async()=>{
      await client.erase(session,saved.threadId);
      await setPointer(session,lang);
      if(thread===saved.threadId){setThread(randomUUID());show([]);edit('');retain(false);request.current=null}
      mark(undefined);check(false);
    });
  }
  const prompt=t('Ask about a line or a situation','किसी पंक्ति या स्थिति के बारे में पूछें','ਕਿਸੇ ਪੰਕਤੀ ਜਾਂ ਹਾਲਾਤ ਬਾਰੇ ਪੁੱਛੋ');
  const send=t('Ask the Guide','सवाल पूछें','ਸਵਾਲ ਪੁੱਛੋ');
  const presets=[
    t('What helps when I feel jealous?','मुझे जलन हो तो क्या करूँ?','ਜਦੋਂ ਮੈਨੂੰ ਸਾੜਾ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?'),
    scope==='sggs'?t('What can I do when I worry?','चिंता हो तो क्या करूँ?','ਜਦੋਂ ਮੈਨੂੰ ਫ਼ਿਕਰ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰਾਂ?'):
      t('What does fearless mean in the opening?','शुरुआत में निर्भय का क्या अर्थ है?','ਸ਼ੁਰੂ ਵਿੱਚ ਨਿਰਭਉ ਦਾ ਕੀ ਅਰਥ ਹੈ?')
  ];
  if(turns.length)presets.push(t('Tell me more','और समझाएँ','ਹੋਰ ਸਮਝਾਓ'));
  return <>
    {!permitted?<Notice code="blocked"/>:!allowed?<Panel>
      <T heavy>{child?t('For a parent','माता-पिता के लिए','ਮਾਪਿਆਂ ਲਈ'):t('Before you ask','पूछने से पहले','ਪੁੱਛਣ ਤੋਂ ਪਹਿਲਾਂ')}</T>
      <T>{child?t('Allow preset questions this visit? They go to Amazon Bedrock. Chat history stays off.','इस बार तय सवाल पूछने दें? सवाल Amazon Bedrock को जाएँगे। चैट का इतिहास बंद रहेगा।','ਇਸ ਵਾਰ ਤੈਅ ਸਵਾਲ ਪੁੱਛਣ ਦਿਓਗੇ? ਸਵਾਲ Amazon Bedrock ਨੂੰ ਜਾਣਗੇ। ਗੱਲਬਾਤ ਦਾ ਇਤਿਹਾਸ ਬੰਦ ਰਹੇਗਾ।'):
        t('Questions go to Amazon Bedrock. Leave out names and private details. The Guide keeps a passage reference for follow-ups for 20 minutes by default.','सवाल Amazon Bedrock को भेजे जाते हैं। नाम और निजी बातें न लिखें। आगे के सवालों के लिए पाठ का संदर्भ आम तौर पर 20 मिनट रखा जाता है।','ਸਵਾਲ Amazon Bedrock ਨੂੰ ਭੇਜੇ ਜਾਂਦੇ ਹਨ। ਨਾਂ ਤੇ ਨਿੱਜੀ ਗੱਲਾਂ ਨਾ ਲਿਖੋ। ਅਗਲੇ ਸਵਾਲਾਂ ਲਈ ਪਾਠ ਦਾ ਹਵਾਲਾ ਆਮ ਤੌਰ ’ਤੇ 20 ਮਿੰਟ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।')}</T>
      <Button id="allow-guide" label={t('Allow for this visit','इस बार अनुमति दें','ਇਸ ਵਾਰ ਆਗਿਆ ਦਿਓ')} action={()=>allow(true)}/>
    </Panel>:<>
      {turns.length===0&&!remember?<ScopePicker scope={scope} choose={reset}/>:
        <Label>{scope==='sggs'?t('SGGS','गुरु ग्रंथ साहिब','ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ'):t('Japji Sahib','जपुजी साहिब','ਜਪੁਜੀ ਸਾਹਿਬ')}</Label>}
      {!child&&!saved&&loaded&&!turns.length&&<>
        <Chip chosen={remember} id="remember" label={t('Save this chat for 30 days','चैट 30 दिन सहेजें','ਗੱਲਬਾਤ 30 ਦਿਨ ਸੰਭਾਲੋ')} action={()=>{if(!busy)retain(!remember)}}/>
        {remember&&<T size={14}>{t('Questions and replies are saved on the server for 30 days from the last saved reply.','सवाल और जवाब आख़िरी सहेजे जवाब से 30 दिन तक सर्वर पर रहेंगे।','ਸਵਾਲ ਤੇ ਜਵਾਬ ਆਖ਼ਰੀ ਸੰਭਾਲੇ ਜਵਾਬ ਤੋਂ 30 ਦਿਨ ਤੱਕ ਸਰਵਰ ਉੱਤੇ ਰਹਿਣਗੇ।')}</T>}
      </>}
      {!child&&<TextInput multiline testID="guide-question" value={question} editable={!busy} onChangeText={edit} maxLength={750}
        accessibilityLabel={prompt} placeholder={prompt} placeholderTextColor={p.soft} autoComplete="off" autoCorrect={false}
        textAlignVertical="top" style={{minHeight:96,fontSize:17,color:p.ink,backgroundColor:p.card,padding:15,borderRadius:16,borderWidth:1,borderColor:p.edge}}/>}
      {!child&&<Button id="guide-ask" icon="send-outline" label={send} disabled={busy||!question.trim()} action={()=>ask(question)}/>}
      {child&&<T>{t('Tap a question to send it.','सवाल भेजने के लिए उस पर टैप करें।','ਸਵਾਲ ਭੇਜਣ ਲਈ ਉਸ ਉੱਤੇ ਦਬਾਓ।')}</T>}
      {!busy&&<View style={{gap:8}}>
        {presets.map((q,i)=><Chip key={q} id={'guide-example-'+i} label={q} action={()=>child?ask(q):edit(q)}/>)}
      </View>}
    </>}
    {busy&&<T live>{t('One moment…','एक पल…','ਇੱਕ ਪਲ…')}</T>}
    {failure&&<Notice code={failure}/>}
    {ended&&<T live>{t('No saved replies remain.','कोई सहेजा जवाब नहीं बचा।','ਕੋਈ ਸੰਭਾਲਿਆ ਜਵਾਬ ਨਹੀਂ ਰਿਹਾ।')}</T>}
    {(earlier?turns:turns.slice(0,1)).map((turn,i)=><View key={i} style={{gap:12}}>
      <Panel>
        <T color={p.soft}>{turn.question}</T>
        <Label>{turn.uncertain?t('More context needed','थोड़ी और जानकारी चाहिए','ਥੋੜ੍ਹਾ ਹੋਰ ਵੇਰਵਾ ਚਾਹੀਦਾ ਹੈ'):
          t('Guide · an idea to try','मार्गदर्शन · एक सुझाव','ਮਾਰਗਦਰਸ਼ਨ · ਇੱਕ ਸੁਝਾਅ')}</Label>
        <T live={i===0} size={18}>{turn.message}</T>
      </Panel>
      {turn.lines.map(line=><Reference key={line.id} s={s} open={open} line={line}/>)}
    </View>)}
    {turns.length>1&&<Chip chosen={earlier} label={t('Earlier replies','पिछले जवाब','ਪਹਿਲੇ ਜਵਾਬ')} action={()=>expand(!earlier)}/>}
    {allowed&&<View style={{flexDirection:'row',gap:8,flexWrap:'wrap'}}>
      <Chip label={t('New chat','नई चैट','ਨਵੀਂ ਗੱਲਬਾਤ')} action={()=>reset(scope)}/>
      <Chip label={t('Turn off questions','सवाल बंद करें','ਸਵਾਲ ਬੰਦ ਕਰੋ')} action={()=>{if(!busy){reset(scope);allow(false)}}}/>
    </View>}
    {saved&&<>
      <Label>{t('Saved chat · this language','सहेजी गई चैट · इस भाषा में','ਸੰਭਾਲੀ ਗੱਲਬਾਤ · ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ')}</Label>
      {saved.threadId!==thread&&<Button id="guide-restore" secondary disabled={busy}
        label={t('Open saved chat','सहेजी गई चैट खोलें','ਸੰਭਾਲੀ ਗੱਲਬਾਤ ਖੋਲ੍ਹੋ')} action={restore}/>}
      {!confirm?<Button id="guide-delete" secondary icon="trash-outline" disabled={busy}
        label={t('Delete saved chat','सहेजी चैट हटाएँ','ਸੰਭਾਲੀ ਗੱਲਬਾਤ ਮਿਟਾਓ')} action={()=>check(true)}/>:
        <><Button disabled={busy} action={erase} icon="trash-outline" label={t('Delete from server','सर्वर से हटाएँ','ਸਰਵਰ ਤੋਂ ਮਿਟਾਓ')}/>
        <Button disabled={busy} secondary action={()=>check(false)} label={t('Cancel','रद्द करें','ਰੱਦ ਕਰੋ')}/></>}
    </>}
    {usage&&<Usage budget={usage}/>}
    <Button secondary icon="refresh" label={t('Check usage','उपयोग देखें','ਵਰਤੋਂ ਵੇਖੋ')}
      disabled={busy} action={()=>run(async()=>report(await client.budget(session)))}/>
  </>;
}

function Account({session,setSession,s,open,pack}:Props){
  const {p,t}=useUI();
  const [invite,enter]=useState('');
  const [busy,wait]=useState(false);
  const [failure,fail]=useState<Fault>();
  const [localOnly,offer]=useState(false);
  const [working,setWorking]=useState(false);
  const [expanded,expand]=useState(false);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false}},[]);
  const stale=session&&expired(session);
  async function login(){
    if(busy)return;
    wait(true);fail(undefined);
    try{
      const next=await client.signIn(invite.trim());
      if(mounted.current)await setSession(next);
    }catch(e){fail(fault(e))}
    finally{wait(false);enter('')}
  }
  async function disconnect(){
    if(!session||busy||working)return;
    wait(true);fail(undefined);
    try{
      if(!stale&&!localOnly)await client.signOut(session);
      await setSession(undefined);
    }catch(e){
      if(e instanceof GuideError&&e.code==='expired')offer(true);
      else{offer(true);fail(fault(e))}
    }finally{wait(false)}
  }
  const invitation=t('Private invitation code','निजी आमंत्रण कोड','ਨਿੱਜੀ ਸੱਦਾ ਕੋਡ');
  return <>
    <View style={{flexDirection:'row',alignItems:'center',gap:14}}>
      <Companion working={busy||working}/>
      <View style={{flex:1}}>
        <T heading size={27}>{t('Spiritual Guide','आध्यात्मिक मार्गदर्शन','ਆਤਮਿਕ ਅਗਵਾਈ')}</T>
        <T color={p.soft} size={14}>{apiBase?t('Private preview','निजी पूर्वावलोकन','ਨਿੱਜੀ ਝਲਕ'):t('Offline edition · cloud chat is off','ऑफ़लाइन संस्करण · ऑनलाइन चैट बंद है','ਔਫਲਾਈਨ ਸੰਸਕਰਨ · ਆਨਲਾਈਨ ਗੱਲਬਾਤ ਬੰਦ ਹੈ')}</T>
      </View>
    </View>
    {stale&&<Notice code="expired"/>}
    {!!apiBase&&(!session||stale)&&<>
      <Button secondary icon="key-outline" disabled={busy} id="guide-invite"
        label={s.stage==='child'?t('Parent sign-in','माता-पिता के लिए प्रवेश','ਮਾਪਿਆਂ ਲਈ ਦਾਖ਼ਲਾ'):t('Use an invitation','आमंत्रण से जुड़ें','ਸੱਦੇ ਨਾਲ ਜੁੜੋ')}
        action={()=>expand(!expanded)}/>
      {expanded&&<Panel>
        <T>{t('Only use your own invitation. Signed-in lesson progress syncs with this account.','केवल अपना कोड इस्तेमाल करें। जुड़ने के बाद पाठ की प्रगति इस खाते में सहेजी जाएगी।','ਸਿਰਫ਼ ਆਪਣਾ ਕੋਡ ਵਰਤੋ। ਜੁੜਨ ਤੋਂ ਬਾਅਦ ਪਾਠ ਦੀ ਤਰੱਕੀ ਇਸ ਖਾਤੇ ਵਿੱਚ ਸੰਭਾਲੀ ਜਾਵੇਗੀ।')}</T>
        <TextInput testID="invite-code" value={invite} onChangeText={enter} secureTextEntry autoComplete="off" autoCorrect={false}
          editable={!busy} maxLength={70} autoCapitalize="none" accessibilityLabel={invitation} placeholder={invitation}
          placeholderTextColor={p.soft} style={{color:p.ink,borderColor:p.edge,borderWidth:1,borderRadius:14,padding:12,minHeight:54,fontSize:16}}/>
        <Button id="guide-connect" disabled={!invite.trim()||busy} label={t('Sign in','प्रवेश करें','ਦਾਖ਼ਲ ਹੋਵੋ')} action={login}/>
      </Panel>}
    </>}
    {session&&!stale&&<Chat session={session} s={s} open={open} setWorking={setWorking}/>}
    {failure&&<Notice code={failure}/>}
    {session&&<>
      {localOnly&&<T>{t('The server session may stay active until it expires.','सर्वर पर सत्र अवधि पूरी होने तक चल सकता है।','ਸਰਵਰ ਉੱਤੇ ਸੈਸ਼ਨ ਮਿਆਦ ਮੁੱਕਣ ਤੱਕ ਚੱਲ ਸਕਦਾ ਹੈ।')}</T>}
      <Button secondary disabled={busy||working} icon="log-out-outline" action={disconnect} id="guide-signout"
        label={localOnly?t('Sign out on this device','इस डिवाइस से बाहर निकलें','ਇਸ ਡਿਵਾਈਸ ਤੋਂ ਬਾਹਰ ਆਓ'):t('Sign out','साइन आउट','ਸਾਈਨ ਆਊਟ')}/>
    </>}
    <Passages s={s} open={open} pack={pack}/>
  </>;
}

export function Guide(props:Props){
  return <Account key={[props.session?.subject,props.session?.expiresAt,props.s.locale,props.s.stage].join('.')} {...props}/>;
}

export default Guide;
