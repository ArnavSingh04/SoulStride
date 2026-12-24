import React,{useState} from 'react';
import {ScrollView} from 'react-native';
import type {Device} from '../device';
import {Button,T,useUI} from '../ui';
import {Link,Toggle} from '../Controls';
import {Field,Sheet} from '../reader/controls';
import {client,GuideError,type Fault} from './client';

export function Notice({code}:{code:Fault}){
  const {p,t}=useUI();
  const messages:Record<Fault,string>={
    offline:t('You’re offline. Check your connection and try again.','इंटरनेट जाँचकर फिर कोशिश करें।','ਇੰਟਰਨੈੱਟ ਵੇਖ ਕੇ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    unavailable:t('Guide couldn’t respond just now. Please try later.','अभी जवाब नहीं मिला। थोड़ी देर बाद कोशिश करें।','ਹੁਣੇ ਜਵਾਬ ਨਹੀਂ ਮਿਲਿਆ। ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    // A personal monthly allowance and the shared service ceiling read the same.
    limit:t('Guide has reached its limit for now and will be back later. Reading, lessons and your routine still work.',
      'मार्गदर्शन अभी अपनी सीमा तक पहुँच गया है और बाद में फिर मिलेगा। पढ़ना, पाठ और दिनचर्या चलते रहेंगे।',
      'ਸੇਧ ਹੁਣੇ ਆਪਣੀ ਹੱਦ ਤੱਕ ਪਹੁੰਚ ਗਈ ਹੈ ਤੇ ਬਾਅਦ ਵਿੱਚ ਫੇਰ ਮਿਲੇਗੀ। ਪਾਠ, ਸਬਕ ਤੇ ਨੇਮ ਚੱਲਦੇ ਰਹਿਣਗੇ।'),
    expired:t('Couldn’t confirm this phone just now. Please try again.','अभी इस फ़ोन की पुष्टि नहीं हो पाई। फिर कोशिश करें।','ਹੁਣੇ ਇਸ ਫ਼ੋਨ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋ ਸਕੀ। ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'),
    // Only the optional family invitation sheet can produce this.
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
// Shown instead of the composer for a teen or child setting without a
// parent-managed profile. Nothing is sent and nothing is registered.
export function Restricted({child}:{child:boolean}){
  const {p,t}=useUI();
  return <T color={p.soft}>{child?t('A parent can turn on prepared questions in Settings with a family invitation. Reading and lessons are open to everyone.',
    'अभिभावक सेटिंग्स में परिवार निमंत्रण से तय सवाल चालू कर सकते हैं। पढ़ना और सीखना सबके लिए खुला है।',
    'ਮਾਪੇ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਪਰਿਵਾਰਕ ਸੱਦੇ ਨਾਲ ਤਿਆਰ ਸਵਾਲ ਚਾਲੂ ਕਰ ਸਕਦੇ ਹਨ। ਪਾਠ ਤੇ ਸਿੱਖਿਆ ਸਭ ਲਈ ਖੁੱਲ੍ਹੇ ਹਨ।'):
    t('Online questions are for adults. Reading and lessons are open to everyone.',
      'ऑनलाइन सवाल वयस्कों के लिए हैं। पढ़ना और सीखना सबके लिए खुला है।',
      'ਆਨਲਾਈਨ ਸਵਾਲ ਬਾਲਗਾਂ ਲਈ ਹਨ। ਪਾਠ ਤੇ ਸਿੱਖਿਆ ਸਭ ਲਈ ਖੁੱਲ੍ਹੇ ਹਨ।')}</T>;
}
export const fault=(e:unknown)=>e instanceof GuideError?e.code:'unavailable' as const;
type Part=Pick<Device,'s'|'setSession'|'guide'>;
// Optional. Only for someone who already has a family invitation (an
// existing member or a parent setting up a managed child profile).
export function Invitation({device,close}:{device:Part;close:()=>void}){
  const {s,setSession}=device;
  const {p,t}=useUI();
  const [invite,write]=useState('');
  const [busy,set]=useState(false);
  const [problem,warn]=useState<Fault>();
  const label=t('Family invitation','परिवार निमंत्रण','ਪਰਿਵਾਰਕ ਸੱਦਾ');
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
        t('Only if you were given a family invitation. Guide, reading and lessons work without one. Your guest progress stays separate.',
        'सिर्फ़ अगर आपको परिवार निमंत्रण मिला है। मार्गदर्शन, पढ़ना और सीखना इसके बिना भी चलते हैं। अतिथि की प्रगति अलग रहेगी।',
        'ਸਿਰਫ਼ ਜੇ ਤੁਹਾਨੂੰ ਪਰਿਵਾਰਕ ਸੱਦਾ ਮਿਲਿਆ ਹੈ। ਸੇਧ, ਪਾਠ ਤੇ ਸਿੱਖਿਆ ਇਸ ਤੋਂ ਬਿਨਾਂ ਵੀ ਚੱਲਦੇ ਹਨ। ਮਹਿਮਾਨ ਦੀ ਤਰੱਕੀ ਵੱਖ ਰਹੇਗੀ।')}</T>
      <Field testID="invite" accessibilityLabel={label} placeholder={label} maxLength={55} editable={!busy}
        autoComplete="off" importantForAutofill="no" secureTextEntry value={invite} onChangeText={write} returnKeyType="done" onSubmitEditing={()=>void login()}/>
      {problem&&<Notice code={problem}/>}
      <Button id="sign-in" label={t('Sign in','साइन इन','ਸਾਈਨ ਇਨ')} disabled={!invite.trim()||busy} action={()=>void login()}/>
    </ScrollView>
  </Sheet>;
}
export function CloudChoice({device,close}:{device:Part;close:()=>void}){
  const {guide}=device;
  const {p,t}=useUI();
  const [busy,wait]=useState(false);
  const [code,edit]=useState('');
  const [adult,confirmAdult]=useState(false);
  const [problem,warn]=useState<Fault>();
  const revoke=guide.consent||guide.pending;
  const anonymous=guide.kind==='anonymous';
  const parent=guide.kind==='member'&&guide.session?.managed===true;
  const confirm=async()=>{
    if(busy||guide.kind==='restricted')return;
    wait(true);
    try{
      if(revoke){if(!await guide.withdraw())throw new GuideError('offline')}
      else await guide.allow({adult,approval:parent?code.trim():undefined});
      edit('');close();
    }catch(e){warn(fault(e));wait(false)}
  };
  const id=t('Parent invitation','अभिभावक का निमंत्रण','ਮਾਪਿਆਂ ਦਾ ਸੱਦਾ');
  return <Sheet title={t('Online Guide','ऑनलाइन मार्गदर्शन','ਆਨਲਾਈਨ ਸੇਧ')} close={busy?()=>{}:close}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:14,padding:18,paddingTop:4}}>
      <T heading size={19}>{guide.pending?t('Off on this phone','इस फ़ोन पर बंद','ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਬੰਦ'):revoke?t('Turn off questions?','सवाल बंद करें?','ਸਵਾਲ ਬੰਦ ਕਰਨੇ ਹਨ?'):parent?
        t('A parent decides','अभिभावक तय करें','ਮਾਪੇ ਚੋਣ ਕਰਨ'):t('Allow online questions?','ऑनलाइन सवालों की अनुमति दें?','ਆਨਲਾਈਨ ਸਵਾਲਾਂ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ?')}</T>
      <T color={p.soft}>{guide.pending?t('Reconnect to clear online context. We’ll try again automatically.','ऑनलाइन संदर्भ हटाने के लिए इंटरनेट से जुड़ें। हम फिर कोशिश करेंगे।','ਆਨਲਾਈਨ ਪ੍ਰਸੰਗ ਮਿਟਾਉਣ ਲਈ ਇੰਟਰਨੈੱਟ ਨਾਲ ਜੁੜੋ। ਅਸੀਂ ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰਾਂਗੇ।'):revoke?t('This stops replies and clears conversation context online. Your lessons stay here.','ऑनलाइन बातचीत हट जाएगी और जवाब बंद हो जाएँगे। पाठ सुरक्षित रहेंगे।','ਆਨਲਾਈਨ ਗੱਲਬਾਤ ਹਟ ਜਾਵੇਗੀ ਤੇ ਜਵਾਬ ਬੰਦ ਹੋ ਜਾਣਗੇ। ਸਬਕ ਸੰਭਾਲੇ ਰਹਿਣਗੇ।'):
        parent?t('Only prepared questions can be sent to AWS in Sydney. No free typing or saved chat history. A parent can turn this off in Settings. Confirm with the managed invitation.',
          'सिर्फ़ तय सवाल सिडनी में AWS को भेजे जाएँगे। बच्चे अपने शब्द नहीं लिख सकते। बातचीत का इतिहास नहीं रखा जाता। सेटिंग्स से बंद करें। अभिभावक बच्चे का कोड दोबारा डालें।',
          'ਸਿਰਫ਼ ਤੈਅ ਸਵਾਲ ਸਿਡਨੀ ਵਿੱਚ AWS ਨੂੰ ਭੇਜੇ ਜਾਣਗੇ। ਬੱਚਾ ਆਪ ਟਾਈਪ ਨਹੀਂ ਕਰ ਸਕਦਾ। ਗੱਲਬਾਤ ਦਾ ਇਤਿਹਾਸ ਨਹੀਂ ਰੱਖਿਆ ਜਾਂਦਾ। ਸੈਟਿੰਗਾਂ ਤੋਂ ਬੰਦ ਕਰੋ। ਮਾਪੇ ਬੱਚੇ ਦਾ ਕੋਡ ਫੇਰ ਪਾਉਣ।'):
        anonymous?t('SoulStride sends your question and up to three recent exchanges to AWS Bedrock in Sydney. No account is needed: this phone gets its own private Guide ID. Leave out names and identifying details. The service keeps a passage reference for 20 minutes and saves no chat history. You can turn this off or delete the Guide ID in Settings.',
          'आपका सवाल और पिछली तीन बातों तक का संदर्भ सिडनी में AWS Bedrock को भेजा जाएगा। कोई खाता नहीं चाहिए: इस फ़ोन को अपनी अलग, निजी पहचान मिलती है। नाम और पहचान की जानकारी न लिखें। सेवा 20 मिनट तक अंश का संदर्भ रखती है और बातचीत का इतिहास नहीं सहेजती। सेटिंग्स से इसे बंद कर सकते हैं या यह पहचान हटा सकते हैं।',
          'ਤੁਹਾਡਾ ਸਵਾਲ ਤੇ ਪਿਛਲੇ ਤਿੰਨ ਤੱਕ ਸਵਾਲ ਜਵਾਬ ਸਿਡਨੀ ਵਿੱਚ AWS Bedrock ਨੂੰ ਭੇਜੇ ਜਾਣਗੇ। ਕੋਈ ਖਾਤਾ ਨਹੀਂ ਚਾਹੀਦਾ: ਇਸ ਫ਼ੋਨ ਨੂੰ ਆਪਣੀ ਵੱਖਰੀ, ਨਿੱਜੀ ਪਛਾਣ ਮਿਲਦੀ ਹੈ। ਨਾਂ ਤੇ ਪਛਾਣ ਦੀ ਜਾਣਕਾਰੀ ਨਾ ਲਿਖੋ। ਸੇਵਾ 20 ਮਿੰਟ ਲਈ ਅੰਸ਼ ਦਾ ਹਵਾਲਾ ਰੱਖਦੀ ਹੈ ਤੇ ਗੱਲਬਾਤ ਦਾ ਇਤਿਹਾਸ ਨਹੀਂ ਸੰਭਾਲਦੀ। ਸੈਟਿੰਗਾਂ ਤੋਂ ਇਹ ਬੰਦ ਕਰ ਸਕਦੇ ਹੋ ਜਾਂ ਇਹ ਪਛਾਣ ਮਿਟਾ ਸਕਦੇ ਹੋ।'):
        t('SoulStride sends your question and up to three recent exchanges to AWS Bedrock in Sydney. Leave out identifying details. The service keeps a passage reference for 20 minutes. Your device saves your draft. You can turn this off in Settings.',
          'आपका सवाल और पिछली तीन बातों तक का संदर्भ सिडनी में AWS Bedrock को भेजा जाएगा। पहचान की जानकारी न दें। सेवा 20 मिनट तक अंश का संदर्भ रखती है। अधूरा सवाल इस फ़ोन पर रहेगा। सेटिंग्स से बंद कर सकते हैं।',
          'ਤੁਹਾਡਾ ਸਵਾਲ ਤੇ ਪਿਛਲੇ ਤਿੰਨ ਤੱਕ ਸਵਾਲ ਜਵਾਬ ਸਿਡਨੀ ਵਿੱਚ AWS Bedrock ਨੂੰ ਭੇਜੇ ਜਾਣਗੇ। ਪਛਾਣ ਦੀ ਜਾਣਕਾਰੀ ਨਾ ਦਿਓ। ਸੇਵਾ 20 ਮਿੰਟ ਲਈ ਅੰਸ਼ ਦਾ ਹਵਾਲਾ ਰੱਖਦੀ ਹੈ। ਅਧੂਰਾ ਸਵਾਲ ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਰਹੇਗਾ। ਸੈਟਿੰਗਾਂ ਤੋਂ ਬੰਦ ਕਰ ਸਕਦੇ ਹੋ।')}</T>
      {anonymous&&!revoke&&<Toggle id="adult-confirm" checked={adult} onChange={confirmAdult}
        label={t('I am 18 or older','मेरी उम्र 18 साल या उससे ज़्यादा है','ਮੇਰੀ ਉਮਰ 18 ਸਾਲ ਜਾਂ ਵੱਧ ਹੈ')}/>}
      {parent&&!revoke&&<Field testID="parent-approval" accessibilityLabel={id} placeholder={id} secureTextEntry importantForAutofill="no" autoComplete="off" value={code} maxLength={50} onChangeText={edit}/>}
      {problem&&<Notice code={problem}/>}
      <Button id="confirm-cloud" action={()=>void confirm()} disabled={busy||guide.kind==='restricted'||anonymous&&!revoke&&!adult||parent&&!revoke&&!code.trim()}
        label={guide.pending?t('Try again','फिर कोशिश करें','ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ'):revoke?t('Turn off','बंद करें','ਬੰਦ ਕਰੋ'):t('Allow','अनुमति दें','ਇਜਾਜ਼ਤ ਦਿਓ')} icon={revoke?'cloud-offline-outline':'checkmark'}/>
      <Link label={t('Cancel','रद्द करें','ਰੱਦ ਕਰੋ')} action={()=>{if(!busy)close()}}/>
    </ScrollView>
  </Sheet>;
}
// In-app deletion. An anonymous Guide ID is deleted with its server data.
// An invited account's server data is deleted and the invitation retired.
export function DeleteData({device,close}:{device:Part;close:()=>void}){
  const {guide}=device;
  const {p,t}=useUI();
  const [busy,wait]=useState(false);
  const [problem,warn]=useState<Fault>();
  const member=guide.kind==='member';
  const title=member?t('Delete account data','खाते का डेटा हटाएँ','ਖਾਤੇ ਦਾ ਡਾਟਾ ਮਿਟਾਓ'):t('Delete Guide data','मार्गदर्शन का डेटा हटाएँ','ਸੇਧ ਦਾ ਡਾਟਾ ਮਿਟਾਓ');
  const confirm=async()=>{
    if(busy)return;
    wait(true);warn(undefined);
    try{await guide.erase();close()}
    catch(e){warn(fault(e));wait(false)}
  };
  return <Sheet title={title} close={busy?()=>{}:close}>
    <ScrollView contentContainerStyle={{gap:14,padding:18,paddingTop:4}}>
      <T>{member?t('This deletes your family account’s saved progress, reviews and Guide data on the server and removes the account from this phone. The invitation will stop working. This can’t be undone.',
        'इससे सर्वर पर आपके परिवार खाते की सहेजी प्रगति, दोहराव और मार्गदर्शन का डेटा हट जाएगा और खाता इस फ़ोन से हट जाएगा। निमंत्रण काम करना बंद कर देगा। इसे वापस नहीं किया जा सकता।',
        'ਇਸ ਨਾਲ ਸਰਵਰ ਉੱਤੇ ਤੁਹਾਡੇ ਪਰਿਵਾਰਕ ਖਾਤੇ ਦੀ ਸੰਭਾਲੀ ਤਰੱਕੀ, ਦੁਹਰਾਈ ਤੇ ਸੇਧ ਦਾ ਡਾਟਾ ਮਿਟ ਜਾਵੇਗਾ ਅਤੇ ਖਾਤਾ ਇਸ ਫ਼ੋਨ ਤੋਂ ਹਟ ਜਾਵੇਗਾ। ਸੱਦਾ ਕੰਮ ਕਰਨਾ ਬੰਦ ਕਰ ਦੇਵੇਗਾ। ਇਹ ਵਾਪਸ ਨਹੀਂ ਹੋ ਸਕਦਾ।'):
        t('This deletes this phone’s Guide ID, its permission and any online conversation context. Your lessons and reading on this phone stay. You can turn questions on again later.',
        'इससे इस फ़ोन की मार्गदर्शन पहचान, उसकी अनुमति और ऑनलाइन बातचीत का संदर्भ हट जाएगा। इस फ़ोन पर आपके पाठ और पढ़ाई बनी रहेगी। बाद में सवाल फिर चालू कर सकते हैं।',
        'ਇਸ ਨਾਲ ਇਸ ਫ਼ੋਨ ਦੀ ਸੇਧ ਪਛਾਣ, ਉਸ ਦੀ ਇਜਾਜ਼ਤ ਤੇ ਆਨਲਾਈਨ ਗੱਲਬਾਤ ਦਾ ਪ੍ਰਸੰਗ ਮਿਟ ਜਾਵੇਗਾ। ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਤੁਹਾਡੇ ਸਬਕ ਤੇ ਪਾਠ ਬਣੇ ਰਹਿਣਗੇ। ਬਾਅਦ ਵਿੱਚ ਸਵਾਲ ਫੇਰ ਚਾਲੂ ਕਰ ਸਕਦੇ ਹੋ।')}</T>
      <T color={p.soft} size={14}>{t('Usage records that contain no text are kept for up to 13 months to enforce limits.',
        'बिना किसी लिखत वाले उपयोग के रिकॉर्ड सीमाएँ लागू करने के लिए अधिकतम 13 महीने रखे जाते हैं।',
        'ਬਿਨਾਂ ਕਿਸੇ ਲਿਖਤ ਵਾਲੇ ਵਰਤੋਂ ਦੇ ਰਿਕਾਰਡ ਹੱਦਾਂ ਲਾਗੂ ਕਰਨ ਲਈ ਵੱਧ ਤੋਂ ਵੱਧ 13 ਮਹੀਨੇ ਰੱਖੇ ਜਾਂਦੇ ਹਨ।')}</T>
      {problem&&<Notice code={problem}/>}
      <Button id="confirm-delete" icon="trash-outline" label={title} disabled={busy} action={()=>void confirm()}/>
      <Link label={t('Cancel','रद्द करें','ਰੱਦ ਕਰੋ')} action={()=>{if(!busy)close()}}/>
    </ScrollView>
  </Sheet>;
}
