import React,{useState} from 'react';
import {ScrollView} from 'react-native';
import type {Device} from '../device';
import {Button,T,useUI} from '../ui';
import {Link} from '../Controls';
import {Field,Sheet} from '../reader/controls';
import {client,expired,GuideError,type Fault} from './client';

export function Notice({code}:{code:Fault}){
  const {p,t}=useUI();
  const messages:Record<Fault,string>={
    offline:t('You’re offline. Check your connection and try again.','इंटरनेट जाँचकर फिर कोशिश करें।','ਇੰਟਰਨੈੱਟ ਵੇਖ ਕੇ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    unavailable:t('Guide couldn’t respond just now. Please try later.','अभी जवाब नहीं मिला। थोड़ी देर बाद कोशिश करें।','ਹੁਣੇ ਜਵਾਬ ਨਹੀਂ ਮਿਲਿਆ। ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    limit:t('This month’s questions are used up. Reading and lessons are still available.','इस महीने के सवाल पूरे हुए। पढ़ना और सीखना जारी रखें।','ਇਸ ਮਹੀਨੇ ਦੇ ਸਵਾਲ ਪੂਰੇ ਹੋ ਗਏ। ਪਾਠ ਤੇ ਸਿੱਖਣਾ ਜਾਰੀ ਰੱਖੋ।'),
    expired:t('Please sign in again with your invitation.','अपने निमंत्रण से फिर जुड़ें।','ਆਪਣੇ ਸੱਦੇ ਨਾਲ ਫੇਰ ਜੁੜੋ।'),
    invalid:t('Check the invitation code and try again.','निमंत्रण कोड जाँचकर फिर कोशिश करें।','ਸੱਦਾ ਕੋਡ ਵੇਖ ਕੇ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    blocked:t('Online questions are off for this profile.','इस प्रोफ़ाइल के लिए ऑनलाइन सवाल बंद हैं।','ਇਸ ਪ੍ਰੋਫ਼ਾਈਲ ਲਈ ਆਨਲਾਈਨ ਸਵਾਲ ਬੰਦ ਹਨ।'),
    conflict:t('That session has changed. Start a new conversation.','यह सत्र बदल गया है। नई बातचीत शुरू करें।','ਇਹ ਸੈਸ਼ਨ ਬਦਲ ਗਿਆ ਹੈ। ਨਵੀਂ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰੋ।'),
    storage:t('Couldn’t save on this device. Please try again.','सहेज नहीं पाए। फिर कोशिश करें।','ਸੰਭਾਲ ਨਹੀਂ ਸਕੇ। ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    reference:t('The reference didn’t load. Check your connection and try opening it again. Your question won’t be sent again.','संदर्भ नहीं खुला। इंटरनेट जाँचकर इसे फिर खोलें। सवाल दोबारा नहीं भेजा जाएगा।','ਹਵਾਲਾ ਨਹੀਂ ਖੁੱਲ੍ਹਿਆ। ਇੰਟਰਨੈੱਟ ਵੇਖ ਕੇ ਫੇਰ ਖੋਲ੍ਹੋ। ਸਵਾਲ ਦੁਬਾਰਾ ਨਹੀਂ ਭੇਜਿਆ ਜਾਵੇਗਾ।'),
    question:t('This exchange couldn’t be checked. Please try a new question.','बातचीत की जाँच नहीं हो पाई। नया सवाल पूछें।','ਗੱਲਬਾਤ ਦੀ ਪੜਤਾਲ ਨਹੀਂ ਹੋ ਸਕੀ। ਨਵਾਂ ਸਵਾਲ ਪੁੱਛੋ।'),
    mismatch:t('I couldn’t verify the passage, so I’ve held back that answer.','अंश की जाँच नहीं हो पाई। जवाब रोक दिया गया है।','ਅੰਸ਼ ਦੀ ਪੜਤਾਲ ਨਹੀਂ ਹੋਈ। ਜਵਾਬ ਰੋਕ ਦਿੱਤਾ ਹੈ।'),
    timeout:t('The reply took too long. You can try again.','जवाब में देर हो गई। फिर कोशिश करें।','ਦੇਰ ਹੋ ਗਈ। ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    rate:t('Please wait a minute before trying again.','एक मिनट बाद कोशिश करें।','ਇੱਕ ਮਿੰਟ ਬਾਅਦ ਕੋਸ਼ਿਸ਼ ਕਰੋ।')
  };
  return <T color={p.error} size={14} live>{messages[code]}</T>;
}
export const fault=(e:unknown)=>e instanceof GuideError?e.code:'unavailable' as const;
type Part=Pick<Device,'s'|'save'|'session'|'setSession'|'finishRevoke'>;
export function Invitation({device,close}:{device:Part;close:()=>void}){
  const {s,setSession}=device;
  const {p,t}=useUI();
  const [invite,write]=useState('');
  const [busy,set]=useState(false);
  const [problem,warn]=useState<Fault>();
  const label=t('Private invitation','निजी निमंत्रण','ਨਿੱਜੀ ਸੱਦਾ');
  const child=s.stage==='child';
  const login=async()=>{
    if(busy)return;
    set(true);warn(undefined);
    try{
      const fresh=await client.signIn(invite.trim());
      write('');
      if(child&&!fresh.managed){
        await client.signOut(fresh).catch(()=>{});
        throw new GuideError('blocked');
      }
      try{await setSession(fresh)}catch{
        await client.signOut(fresh).catch(()=>{});
        throw new GuideError('storage');
      }
      close();
    }catch(e){warn(fault(e));set(false)}
  };
  return <Sheet title={label} close={busy?()=>{}:close}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:14,padding:18,paddingTop:4}}>
      <T color={p.soft}>{child?t('Ask a parent to enter a managed invitation.','माता-पिता से बच्चे का निमंत्रण डालने को कहें।','ਮਾਪਿਆਂ ਨੂੰ ਬੱਚੇ ਦਾ ਸੱਦਾ ਪਾਉਣ ਲਈ ਕਹੋ।'):
        t('Enter the code you received privately. Your guest progress stays separate. This profile can sync completed lessons.',
        'आपको अलग से मिला कोड डालें। अतिथि की प्रगति अलग रहेगी। पूरे पाठ इस खाते में सहेजे जा सकते हैं।',
        'ਵੱਖਰਾ ਮਿਲਿਆ ਕੋਡ ਪਾਓ। ਮਹਿਮਾਨ ਦੀ ਤਰੱਕੀ ਵੱਖ ਰਹੇਗੀ। ਪੂਰੇ ਸਬਕ ਇਸ ਖਾਤੇ ਵਿੱਚ ਸੰਭਾਲੇ ਜਾ ਸਕਦੇ ਹਨ।')}</T>
      <Field testID="invite" accessibilityLabel={label} placeholder={label} maxLength={55} editable={!busy}
        autoComplete="off" importantForAutofill="no" secureTextEntry value={invite} onChangeText={write} returnKeyType="done" onSubmitEditing={()=>void login()}/>
      {problem&&<Notice code={problem}/>}
      <Button id="sign-in" label={t('Sign in','साइन इन','ਸਾਈਨ ਇਨ')} disabled={!invite.trim()||busy} action={()=>void login()}/>
    </ScrollView>
  </Sheet>;
}
export function CloudChoice({device,close}:{device:Part;close:()=>void}){
  const {s,session,save,finishRevoke}=device;
  const {p,t}=useUI();
  const [busy,wait]=useState(false);
  const [code,edit]=useState('');
  const [problem,warn]=useState<Fault>();
  const revoke=s.consent===2||!!s.revocationPending;
  const parent=session?.managed===true;
  const confirm=async()=>{
    if(!session||busy)return;
    wait(true);
    try{
      if(revoke){
        if(!s.revocationPending&&!await save({...s,consent:0,revocationPending:true}))throw new GuideError('storage');
        if(!await finishRevoke())throw new GuideError('offline');
      }else{
        if(!await client.consent(session,true,parent,parent?code.trim():undefined))throw new GuideError('blocked');
        if(!await save({...s,consent:2,revocationPending:false})){
          await client.consent(session,false,parent).catch(()=>{});
          throw new GuideError('storage');
        }
      }
      edit('');close();
    }catch(e){warn(fault(e));wait(false)}
  };
  const id=t('Parent invitation','अभिभावक का निमंत्रण','ਮਾਪਿਆਂ ਦਾ ਸੱਦਾ');
  return <Sheet title={t('Online Guide','ऑनलाइन मार्गदर्शन','ਆਨਲਾਈਨ ਸੇਧ')} close={busy?()=>{}:close}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:14,padding:18,paddingTop:4}}>
      <T heading size={19}>{s.revocationPending?t('Off on this phone','इस फ़ोन पर बंद','ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਬੰਦ'):revoke?t('Turn off questions?','सवाल बंद करें?','ਸਵਾਲ ਬੰਦ ਕਰਨੇ ਹਨ?'):parent?
        t('A parent decides','अभिभावक तय करें','ਮਾਪੇ ਚੋਣ ਕਰਨ'):t('Allow online questions?','ऑनलाइन सवालों की अनुमति दें?','ਆਨਲਾਈਨ ਸਵਾਲਾਂ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ?')}</T>
      <T color={p.soft}>{s.revocationPending?t('Reconnect to clear online context. We’ll try again automatically.','ऑनलाइन संदर्भ हटाने के लिए इंटरनेट से जुड़ें। हम फिर कोशिश करेंगे।','ਆਨਲਾਈਨ ਪ੍ਰਸੰਗ ਮਿਟਾਉਣ ਲਈ ਇੰਟਰਨੈੱਟ ਨਾਲ ਜੁੜੋ। ਅਸੀਂ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰਾਂਗੇ।'):revoke?t('This stops replies and clears conversation context online. Your lessons stay here.','ऑनलाइन बातचीत हट जाएगी और जवाब बंद हो जाएँगे। पाठ सुरक्षित रहेंगे।','ਆਨਲਾਈਨ ਗੱਲਬਾਤ ਹਟ ਜਾਵੇਗੀ ਤੇ ਜਵਾਬ ਬੰਦ ਹੋ ਜਾਣਗੇ। ਸਬਕ ਸੰਭਾਲੇ ਰਹਿਣਗੇ।'):
        parent?t('Only prepared questions can be sent to AWS in Sydney. No free typing or saved chat history. A parent can turn this off in Settings. Confirm with the managed invitation.',
          'सिर्फ़ तय सवाल सिडनी में AWS को भेजे जाएँगे। बच्चे अपने शब्द नहीं लिख सकते। बातचीत का इतिहास नहीं रखा जाता। सेटिंग्स से बंद करें। अभिभावक बच्चे का कोड दोबारा डालें।',
          'ਸਿਰਫ਼ ਤੈਅ ਸਵਾਲ ਸਿਡਨੀ ਵਿੱਚ AWS ਨੂੰ ਭੇਜੇ ਜਾਣਗੇ। ਬੱਚਾ ਆਪ ਟਾਈਪ ਨਹੀਂ ਕਰ ਸਕਦਾ। ਗੱਲਬਾਤ ਦਾ ਇਤਿਹਾਸ ਨਹੀਂ ਰੱਖਿਆ ਜਾਂਦਾ। ਸੈਟਿੰਗਾਂ ਤੋਂ ਬੰਦ ਕਰੋ। ਮਾਪੇ ਬੱਚੇ ਦਾ ਕੋਡ ਫੇਰ ਪਾਉਣ।'):
        t('SoulStride sends your question and up to three recent exchanges to AWS Bedrock in Sydney. Leave out identifying details. The service keeps a passage reference for 20 minutes. Your device saves your draft. You can turn this off in Settings.',
          'आपका सवाल और पिछली तीन बातों तक का संदर्भ सिडनी में AWS Bedrock को भेजा जाएगा। पहचान की जानकारी न दें। सेवा 20 मिनट तक अंश का संदर्भ रखती है। अधूरा सवाल इस फ़ोन पर रहेगा। सेटिंग्स से बंद कर सकते हैं।',
          'ਤੁਹਾਡਾ ਸਵਾਲ ਤੇ ਪਿਛਲੇ ਤਿੰਨ ਤੱਕ ਸਵਾਲ ਜਵਾਬ ਸਿਡਨੀ ਵਿੱਚ AWS Bedrock ਨੂੰ ਭੇਜੇ ਜਾਣਗੇ। ਪਛਾਣ ਦੀ ਜਾਣਕਾਰੀ ਨਾ ਦਿਓ। ਸੇਵਾ 20 ਮਿੰਟ ਲਈ ਅੰਸ਼ ਦਾ ਹਵਾਲਾ ਰੱਖਦੀ ਹੈ। ਅਧੂਰਾ ਸਵਾਲ ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਰਹੇਗਾ। ਸੈਟਿੰਗਾਂ ਤੋਂ ਬੰਦ ਕਰ ਸਕਦੇ ਹੋ।')}</T>
      {parent&&!revoke&&<Field testID="parent-approval" accessibilityLabel={id} placeholder={id} secureTextEntry importantForAutofill="no" autoComplete="off" value={code} maxLength={50} onChangeText={edit}/>}
      {problem&&<Notice code={problem}/>}
      <Button id="confirm-cloud" action={()=>void confirm()} disabled={busy||!session||expired(session)||parent&&!revoke&&!code.trim()}
        label={s.revocationPending?t('Try again','फिर कोशिश करें','ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ'):revoke?t('Turn off','बंद करें','ਬੰਦ ਕਰੋ'):t('Allow','अनुमति दें','ਇਜਾਜ਼ਤ ਦਿਓ')} icon={revoke?'cloud-offline-outline':'checkmark'}/>
      <Link label={t('Cancel','रद्द करें','ਰੱਦ ਕਰੋ')} action={()=>{if(!busy)close()}}/>
    </ScrollView>
  </Sheet>;
}
