import React,{useState} from 'react';
import {ScrollView} from 'react-native';
import type {GuideAccess} from '../device';
import {Button,T,useUI} from '../ui';
import {Link} from '../Controls';
import {Field,Item,Sheet} from '../reader/controls';
import {client,type Fault,type ReportReason} from './client';
import {Notice,fault} from './Account';

// Report a generated Guide answer (Google Play AI-generated content policy).
// Sends the answer as shown, its cited line IDs, a reason and an optional
// note. Never the question, conversation, name or device details.
export type Reported={id:string;message:string;lines:{id:string}[]};
export function ReportAnswer({guide,answer,close}:{guide:GuideAccess;answer:Reported;close:()=>void}){
  const {p,t,lang}=useUI();
  const [reason,choose]=useState<ReportReason>();
  const [note,write]=useState('');
  const [busy,wait]=useState(false);
  const [sent,done]=useState(false);
  const [problem,warn]=useState<Fault>();
  const title=t('Report this answer','इस जवाब की शिकायत करें','ਇਸ ਜਵਾਬ ਦੀ ਸ਼ਿਕਾਇਤ ਕਰੋ');
  const reasons:[ReportReason,string][]=[
    ['harmful',t('Harmful or unsafe','हानिकारक या असुरक्षित','ਨੁਕਸਾਨਦੇਹ ਜਾਂ ਅਸੁਰੱਖਿਅਤ')],
    ['incorrect',t('Wrong or misleading','गलत या भ्रामक','ਗ਼ਲਤ ਜਾਂ ਗੁਮਰਾਹਕੁਨ')],
    ['source',t('The source doesn’t fit','स्रोत मेल नहीं खाता','ਸਰੋਤ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ')],
    ['offensive',t('Offensive or disrespectful','आपत्तिजनक या अपमानजनक','ਇਤਰਾਜ਼ਯੋਗ ਜਾਂ ਨਿਰਾਦਰ ਭਰਿਆ')],
    ['other',t('Something else','कुछ और','ਕੁਝ ਹੋਰ')]
  ];
  const noteLabel=t('Add a note (optional). Leave out personal details.','टिप्पणी जोड़ें (वैकल्पिक)। निजी जानकारी न लिखें।','ਟਿੱਪਣੀ ਜੋੜੋ (ਚੋਣਵੀਂ)। ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਨਾ ਲਿਖੋ।');
  const send=async()=>{
    if(!reason||busy)return;
    wait(true);warn(undefined);
    try{
      const s=await guide.fresh();
      await client.report(s,{reason,locale:lang,answer:answer.message.slice(0,2000),lineIds:answer.lines.map(l=>l.id).slice(0,8),
        requestId:answer.id,note:note.trim()?note.trim().slice(0,500):undefined});
      done(true);
    }catch(e){warn(fault(e))}
    finally{wait(false)}
  };
  return <Sheet title={title} close={busy?()=>{}:close}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:12,padding:18,paddingTop:4}}>
      {sent?<>
        <T live>{t('Thank you. Every report is reviewed, and answers like this help us improve Guide.','धन्यवाद। हर शिकायत की समीक्षा होती है। इससे मार्गदर्शन बेहतर होता है।','ਧੰਨਵਾਦ। ਹਰ ਸ਼ਿਕਾਇਤ ਦੀ ਪੜਤਾਲ ਹੁੰਦੀ ਹੈ। ਇਸ ਨਾਲ ਸੇਧ ਬਿਹਤਰ ਹੁੰਦੀ ਹੈ।')}</T>
        <Button id="report-done" label={t('Done','ठीक है','ਠੀਕ ਹੈ')} icon="checkmark" action={close}/>
      </>:<>
        <T color={p.soft}>{t('Only this answer, its sources and your note are sent. Your question is not.','सिर्फ़ यह जवाब, उसके स्रोत और आपकी टिप्पणी भेजी जाएगी। आपका सवाल नहीं।','ਸਿਰਫ਼ ਇਹ ਜਵਾਬ, ਇਸ ਦੇ ਸਰੋਤ ਤੇ ਤੁਹਾਡੀ ਟਿੱਪਣੀ ਭੇਜੀ ਜਾਵੇਗੀ। ਤੁਹਾਡਾ ਸਵਾਲ ਨਹੀਂ।')}</T>
        {reasons.map(([key,label])=><Item key={key} id={'report-'+key} label={label} selected={reason===key} right={null}
          icon={reason===key?'radio-button-on':'radio-button-off'} onPress={()=>choose(key)}/>)}
        <Field testID="report-note" accessibilityLabel={noteLabel} placeholder={noteLabel} multiline maxLength={500}
          autoComplete="off" importantForAutofill="no" value={note} onChangeText={write} returnKeyType="default"/>
        {problem&&<Notice code={problem}/>}
        <Button id="report-send" icon="flag-outline" label={t('Send report','शिकायत भेजें','ਸ਼ਿਕਾਇਤ ਭੇਜੋ')} disabled={!reason||busy} action={()=>void send()}/>
        <Link label={t('Cancel','रद्द करें','ਰੱਦ ਕਰੋ')} action={()=>{if(!busy)close()}}/>
      </>}
    </ScrollView>
  </Sheet>;
}
