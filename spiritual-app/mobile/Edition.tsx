import React,{useState} from 'react';
import {TextInput} from 'react-native';
import {Button,Panel,Row,T,useUI} from './ui';
import {releaseHash} from './updates';

export function Edition({version,apply}:{version:string;apply:(link:string)=>Promise<string>}){
  const {t,p}=useUI();
  const [expanded,expand]=useState(false),[link,edit]=useState(''),[busy,wait]=useState(false);
  const [result,show]=useState('');
  const submit=async()=>{
    if(busy)return;
    wait(true);
    try{
      releaseHash(link.trim());
      const installed=await apply(link);
      show(installed===version?t('These lessons are already installed.','ये पाठ पहले से मौजूद हैं।','ਇਹ ਪਾਠ ਪਹਿਲਾਂ ਹੀ ਮੌਜੂਦ ਹਨ।'):
        t('Lessons updated','पाठ बदल गए हैं','ਪਾਠ ਅੱਪਡੇਟ ਹੋ ਗਏ ਹਨ')+' · '+installed);
    }catch{
      show(t('Update unavailable. Check the link or connection. Your lessons are still here.','अपडेट नहीं हो सका। लिंक या इंटरनेट जाँचें। आपके पाठ सुरक्षित हैं।','ਅੱਪਡੇਟ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਲਿੰਕ ਜਾਂ ਇੰਟਰਨੈੱਟ ਜਾਂਚੋ। ਤੁਹਾਡੇ ਪਾਠ ਸੁਰੱਖਿਅਤ ਹਨ।'));
    }finally{edit('');wait(false)}
  };
  const label=t('Private lesson link','पाठ का निजी लिंक','ਪਾਠ ਦਾ ਨਿੱਜੀ ਲਿੰਕ');
  return <>
    <Row id="edition" icon="download-outline" label={t('Lesson updates','पाठ अपडेट करें','ਪਾਠ ਅੱਪਡੇਟ ਕਰੋ')} detail={t('Course','कोर्स','ਕੋਰਸ')+' · '+version}
      action={()=>{if(!busy){expand(!expanded);edit('');show('')}}}/>
    {expanded&&<Panel>
      <T>{t('Paste a family update link. Lessons change for everyone on this device. Progress stays saved.','परिवार के लिए मिला लिंक चिपकाएँ। इस डिवाइस पर सभी के पाठ बदलेंगे। प्रगति सुरक्षित रहेगी।','ਪਰਿਵਾਰ ਲਈ ਮਿਲਿਆ ਲਿੰਕ ਪੇਸਟ ਕਰੋ। ਇਸ ਡਿਵਾਈਸ ਉੱਤੇ ਸਾਰਿਆਂ ਦੇ ਪਾਠ ਬਦਲਣਗੇ। ਤਰੱਕੀ ਸੁਰੱਖਿਅਤ ਰਹੇਗੀ।')}</T>
      <TextInput testID="edition-url" value={link} accessibilityLabel={label} placeholder={label} placeholderTextColor={p.soft}
        style={{padding:12,minHeight:54,color:p.ink,backgroundColor:p.paper,borderRadius:12}} maxLength={800} editable={!busy}
        secureTextEntry autoComplete="off" autoCapitalize="none" autoCorrect={false} onChangeText={v=>{edit(v);show('')}}/>
      <Button id="install-lessons" disabled={!link.trim()||busy} label={busy?t('Checking…','जाँच जारी है…','ਜਾਂਚ ਜਾਰੀ ਹੈ…'):t('Verify and install','जाँचें और सहेजें','ਜਾਂਚੋ ਤੇ ਸਾਂਭੋ')} action={submit}/>
      {!!result&&<T live>{result}</T>}
    </Panel>}
  </>;
}
