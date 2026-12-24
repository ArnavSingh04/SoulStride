import React,{useState} from 'react';
import {Linking,ScrollView,View} from 'react-native';
import {locales,stages} from '../shared/v1';
import {corpus} from '../sources';
import type {Device} from './device';
import {changeProfile} from './model';
import {Button,T,languages,useUI} from './ui';
import {Bar,Group,languageName,Options,Toggle} from './Controls';
import {Divider,Item,Sheet} from './reader/controls';
import {CloudChoice,DeleteData,Invitation,Notice} from './guide/Account';
import {audio} from './live/native';
import notices from './font-notices.json';
import speechNotices from './speech-notices.json';

type Panel='language'|'life'|'signin'|'cloud'|'logout'|'credits'|'fonts'|'transfer'|'permit'|'delete';
type Props={device:Device;back:()=>void;openAa:()=>void;routine:()=>void;live:()=>void};
export function Settings({device,back,openAa,routine,live}:Props){
  const {s,save,session,guide,course,syncStatus,synchronize,canClaim,channelState,refresh}=device;
  const {lang,p,t,language,settings,stages:labels}=useUI();
  const [sheet,show]=useState<Panel>();
  const [warn,problem]=useState(false);
  const [installed,present]=useState(!!audio?.available());
  const close=()=>show(undefined);
  const logout=async()=>{
    if(!session)return;
    try{
      audio?.stop();
      if(!await device.signOut())problem(true);
      close();
    }catch{problem(true)}
  };
  const current=course.catalog.filter(e=>s.done[e.id]).length;
  const context=t('Story setting','कहानी का परिवेश','ਕਹਾਣੀ ਦਾ ਮਾਹੌਲ');
  const credits=t('Sources and credits','स्रोत और श्रेय','ਸਰੋਤ ਤੇ ਸਿਹਰਾ');
  const fonts=t('Font licences','फ़ॉन्ट लाइसेंस','ਫੌਂਟ ਲਾਇਸੈਂਸ');
  const invitation=t('Family invitation','परिवार निमंत्रण','ਪਰਿਵਾਰਕ ਸੱਦਾ');
  const privacy=t('Online Guide','ऑनलाइन मार्गदर्शन','ਆਨਲਾਈਨ ਸੇਧ');
  const erase=guide.kind==='member'?t('Delete account data','खाते का डेटा हटाएँ','ਖਾਤੇ ਦਾ ਡਾਟਾ ਮਿਟਾਓ'):t('Delete Guide data','मार्गदर्शन का डेटा हटाएँ','ਸੇਧ ਦਾ ਡਾਟਾ ਮਿਟਾਓ');
  const signOut=t('Sign out','साइन आउट','ਸਾਈਨ ਆਉਟ');
  const speech=t('Microphone permission','माइक्रोफ़ोन की अनुमति','ਮਾਈਕ ਦੀ ਇਜਾਜ਼ਤ');
  const transfer=t('Bring in guest lessons','अतिथि के पाठ जोड़ें','ਮਹਿਮਾਨ ਦੇ ਸਬਕ ਜੋੜੋ');
  const syncText={
    saved:t('Progress saved','प्रगति सहेजी गई','ਤਰੱਕੀ ਸੰਭਾਲੀ ਹੋਈ ਹੈ'),waiting:t('Saving…','सहेज रहे हैं…','ਸੰਭਾਲ ਰਹੇ ਹਾਂ…'),
    idle:t('Sync progress','प्रगति सुरक्षित करें','ਤਰੱਕੀ ਸੰਭਾਲੋ'),blocked:t('Sign in to sync','फिर से जुड़ें','ਫੇਰ ਜੁੜੋ'),
    offline:t('Waiting for connection · Retry','कनेक्शन चाहिए · फिर कोशिश करें','ਕਨੈਕਸ਼ਨ ਚਾਹੀਦਾ ਹੈ · ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ')
  }[syncStatus];
  const update={
    'up-to-date':t('Current','नवीनतम','ਤਾਜ਼ਾ'),idle:t('Check for updates','अपडेट जाँचें','ਅੱਪਡੇਟ ਵੇਖੋ'),loading:t('Checking…','जाँच रहे हैं…','ਵੇਖ ਰਹੇ ਹਾਂ…'),
    later:t('New stories ready at next launch','अगली बार नई कहानियाँ मिलेंगी','ਅਗਲੀ ਵਾਰ ਨਵੀਆਂ ਕਹਾਣੀਆਂ ਮਿਲਣਗੀਆਂ'),
    offline:t('Offline · Retry','ऑफ़लाइन · फिर कोशिश करें','ਆਫ਼ਲਾਈਨ · ਫੇਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ')
  }[channelState];
  const anon=t('Guest','अतिथि','ਮਹਿਮਾਨ');
  const managed=t('Parent managed','अभिभावक की देखरेख में','ਮਾਪਿਆਂ ਦੀ ਦੇਖਭਾਲ ਹੇਠ');
  const complete=t('lessons complete','पाठ पूरे','ਸਬਕ ਪੂਰੇ');
  // A usable or silently renewable invited session.
  const online=!!session&&guide.kind==='member';
  return <View style={{flex:1}}>
    <Bar title={settings} onBack={back}/>
    <ScrollView contentContainerStyle={{paddingBottom:32}}>
      <View style={{marginHorizontal:16,padding:16,borderRadius:16,backgroundColor:p.mint,gap:4}}>
        <T size={17} heavy>{session?.managed||s.stage==='child'?managed:session?t('Family profile','परिवार प्रोफ़ाइल','ਪਰਿਵਾਰ ਪ੍ਰੋਫ਼ਾਈਲ'):anon}</T>
        <T color={p.soft}>{current} / {course.catalog.length} {complete} · {Object.keys(s.done).length*25} XP</T>
        {!!s.legacyXp&&<T color={p.soft}>{t('Earlier activity','पिछली गतिविधि','ਪਿਛਲੀ ਸਰਗਰਮੀ')} · {s.legacyXp} XP</T>}
      </View>
      <Group label={t('Reading and lessons','पढ़ना और सीखना','ਪਾਠ ਤੇ ਸਿੱਖਿਆ')}>
        <Item id="reading-settings" label={t('Reading options','पढ़ने के विकल्प','ਪਾਠ ਦੀਆਂ ਸੈਟਿੰਗਾਂ')} icon="text-outline" onPress={openAa}/>
        <Item id="language" label={language} detail={languageName(lang,lang)} icon="language-outline" onPress={()=>show('language')}/>
        {!session?.managed&&<Item id="life-stage" label={context} detail={labels[s.stage!][0]} icon="people-outline" onPress={()=>show('life')}/>}
        <Item id="reminders" label={t('Routine and reminders','दिनचर्या और अनुस्मारक','ਨੇਮ ਤੇ ਯਾਦਾਂ')} icon="time-outline" onPress={routine}/>
      </Group>
      <Divider/>
      <Group label={t('Appearance','दिखावट','ਦਿੱਖ')}>
        <Options id="theme" selected={s.theme} select={theme=>void save({...s,theme})}
          items={[['system',t('Device','फ़ोन','ਫ਼ੋਨ')],['light',t('Light','हल्का','ਹਲਕਾ')],['dark',t('Dark','गहरा','ਗੂੜ੍ਹਾ')]]}/>
        <Toggle id="contrast" label={t('High contrast','अधिक कंट्रास्ट','ਵੱਧ ਕੰਟਰਾਸਟ')} checked={!!s.contrast} onChange={contrast=>void save({...s,contrast})}/>
        <Toggle id="reduce-motion" label={t('Reduce motion','कम गति','ਘੱਟ ਹਿਲਜੁਲ')} checked={!!s.reduceMotion} onChange={reduceMotion=>void save({...s,reduceMotion})}/>
        <Toggle id="path-list" label={t('Show lessons as a list','पाठों की सूची दिखाएँ','ਸਬਕ ਸੂਚੀ ਵਿਚ ਵੇਖੋ')} checked={!!s.linear} onChange={linear=>void save({...s,linear})}/>
      </Group>
      <Divider/>
      <Group label={t('Account and privacy','खाता और गोपनीयता','ਖਾਤਾ ਤੇ ਨਿੱਜਤਾ')}>
        {guide.kind!=='restricted'&&<Item id="cloud-choice" label={privacy} icon="chatbubble-outline" detail={guide.pending?t('Off · Waiting to clear online','बंद · ऑनलाइन हटाना बाकी','ਬੰਦ · ਆਨਲਾਈਨ ਹਟਾਉਣਾ ਬਾਕੀ'):guide.consent?t('On','चालू','ਚਾਲੂ'):t('Off','बंद','ਬੰਦ')} onPress={()=>show('cloud')}/>}
        {(guide.kind==='member'||guide.kind==='anonymous'&&(!!guide.session||guide.blocked))&&
          <Item id="delete-data" label={erase} icon="trash-outline" onPress={()=>show('delete')}/>}
        {online&&session?.cloud&&<>
          <Item id="sync" label={syncText} icon="sync-outline" onPress={()=>void synchronize()}/>
          {canClaim&&<Item id="transfer" label={transfer} icon="cloud-upload-outline" onPress={()=>show('transfer')}/>}
        </>}
        {!online&&<Item id="account" label={invitation} detail={t('Optional','वैकल्पिक','ਚੋਣਵਾਂ')} icon="key-outline" onPress={()=>show('signin')}/>}
        {session&&<Item id="sign-out" label={signOut} icon="log-out-outline" onPress={()=>show('logout')}/>}
        <Item id="microphone" icon="mic-outline" label={speech} onPress={()=>show('permit')}/>
        {!s.managed&&<Item id="live-choices" icon="radio-outline" label={t('Follow Live','साथ पढ़ें','ਨਾਲ ਪੜ੍ਹੋ')} onPress={live}/>}
        {installed&&<Item id="remove-speech" icon="trash-outline" label={t('Remove speech model','आवाज़ का मॉडल हटाएँ','ਆਵਾਜ਼ ਦਾ ਮਾਡਲ ਹਟਾਓ')} detail="184 MB"
          onPress={()=>{audio?.removeModel();present(false);void save({...s,privateAudio:false,cloudAudio:false})}}/>}
      </Group>
      <Divider/>
      <Group label={t('About SoulStride','SoulStride के बारे में','SoulStride ਬਾਰੇ')}>
        <Item id="check-course" label={t('Lesson edition','पाठ संस्करण','ਸਬਕਾਂ ਦਾ ਸੰਸਕਰਨ')+' '+course.version} detail={update} icon="refresh-outline" onPress={()=>void refresh()}/>
        <Item id="sources" label={credits} icon="library-outline" onPress={()=>show('credits')}/>
        <Item id="fonts" label={fonts} icon="document-text-outline" onPress={()=>show('fonts')}/>
      </Group>
      {warn&&<View style={{padding:16}}><Notice code="storage"/></View>}
    </ScrollView>
    {sheet==='signin'&&<Invitation device={device} close={close}/>}
    {sheet==='cloud'&&<CloudChoice device={device} close={close}/>}
    {sheet==='delete'&&<DeleteData device={device} close={close}/>}
    {sheet==='language'&&<Sheet title={language} close={close}><ScrollView>
      {locales.map(locale=><Item key={locale} id={'lang-'+locale} label={languages[locale]+(lang===locale?'':' · '+languageName(locale,lang))} selected={lang===locale}
        onPress={async()=>{if(await save(changeProfile(s,{locale})))close()}}/>)}
      <View style={{padding:16}}><T color={p.soft}>{t('Your reading layers stay the same.','पढ़ने के विकल्प वही रहेंगे।','ਪਾਠ ਦੀਆਂ ਚੋਣਾਂ ਉਹੀ ਰਹਿਣਗੀਆਂ।')}</T></View>
    </ScrollView></Sheet>}
    {sheet==='life'&&<Sheet title={context} close={close}><ScrollView>
      {stages.map(stage=><Item key={stage} id={'stage-'+stage} label={labels[stage][0]} detail={labels[stage][1]} selected={s.stage===stage}
        onPress={async()=>{
          if(stage==='child')audio?.stop();
          if(await save({...changeProfile(s,{stage}),managed:stage==='child',consent:stage==='child'?0:s.consent,privateAudio:false,cloudAudio:false}))close();
        }}/>)}
    </ScrollView></Sheet>}
    {sheet==='logout'&&<Sheet title={signOut} close={close}>
      <View style={{padding:16,gap:12}}>
        <T>{t('Return to your separate guest profile on this phone. Your account lessons will be here next time.','इस फ़ोन पर अतिथि प्रोफ़ाइल पर लौटें। खाते के पाठ अगली बार मिलेंगे।','ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਮਹਿਮਾਨ ਪ੍ਰੋਫ਼ਾਈਲ ਵਿੱਚ ਜਾਓ। ਖਾਤੇ ਦੇ ਸਬਕ ਅਗਲੀ ਵਾਰ ਮਿਲਣਗੇ।')}</T>
        <Button id="confirm-out" label={signOut} action={()=>void logout()} icon="log-out-outline"/>
      </View>
    </Sheet>}
    {sheet==='transfer'&&<Sheet title={transfer} close={close}>
      <View style={{padding:16,gap:12}}>
        <T>{t('Add completed guest lessons to this account once. Your local guest profile stays separate.','अतिथि के पूरे हुए पाठ एक बार इस खाते में जोड़ें। अतिथि प्रोफ़ाइल अलग रहेगी।','ਮਹਿਮਾਨ ਦੇ ਪੂਰੇ ਸਬਕ ਇੱਕ ਵਾਰ ਖਾਤੇ ਵਿੱਚ ਜੋੜੋ। ਮਹਿਮਾਨ ਪ੍ਰੋਫ਼ਾਈਲ ਵੱਖ ਰਹੇਗੀ।')}</T>
        <Button id="confirm-transfer" label={transfer} action={()=>{void synchronize(true);close()}}/>
      </View>
    </Sheet>}
    {sheet==='permit'&&<Sheet title={speech} close={close}>
      <ScrollView contentContainerStyle={{padding:16,gap:14}}>
        <T>{t('Listening stops when you leave Live. Audio stays on this device. You can withdraw permission in Android settings.',
          'इस स्क्रीन से बाहर जाने पर सुनना बंद होता है। आवाज़ फ़ोन पर रहती है। एंड्रॉइड में अनुमति हटा सकते हैं।',
          'ਸਕ੍ਰੀਨ ਛੱਡਦਿਆਂ ਸੁਣਨਾ ਬੰਦ ਹੋ ਜਾਂਦਾ ਹੈ। ਆਵਾਜ਼ ਇਸ ਫ਼ੋਨ ਉੱਤੇ ਰਹਿੰਦੀ ਹੈ। ਐਂਡਰਾਇਡ ਵਿੱਚ ਇਜਾਜ਼ਤ ਵਾਪਸ ਲੈ ਸਕਦੇ ਹੋ।')}</T>
        {(s.privateAudio||s.cloudAudio)&&<Button id="withdraw" secondary label={t('Turn off listening','सुनना बंद करें','ਸੁਣਨਾ ਬੰਦ ਕਰੋ')}
          action={()=>{audio?.stop();void save({...s,privateAudio:false,cloudAudio:false});close()}}/>}
        <Button id="open-system" icon="settings-outline" label={t('Android settings','एंड्रॉइड सेटिंग्स','ਐਂਡਰਾਇਡ ਸੈਟਿੰਗਾਂ')}
          action={()=>{audio?.stop();void Linking.openSettings().catch(()=>problem(true));close()}}/>
      </ScrollView>
    </Sheet>}
    {(sheet==='fonts'||sheet==='credits')&&<Sheet title={sheet==='fonts'?fonts:credits} close={close} expanded>
      <ScrollView contentContainerStyle={{padding:16,gap:12}}>
        {sheet==='fonts'?notices.map((v,i)=><T key={i} size={14}>{v}</T>):<>
          <T>{t('Scripture is reproduced from the named editions. Pronunciation is approximate. The original SoulStride reading aids offer one interpretation. They are provisional and await community review.',
            'मूल पाठ नीचे दिए संस्करणों से है। उच्चारण संकेत मात्र है। SoulStride के सरल भाव एक नज़रिया हैं। सामुदायिक समीक्षा बाकी है।',
            'ਮੂਲ ਪਾਠ ਹੇਠਲੀਆਂ ਛਾਪਾਂ ਤੋਂ ਹੈ। ਉਚਾਰਨ ਅਨੁਮਾਨ ਹੈ। SoulStride ਦੇ ਸੌਖੇ ਭਾਵ ਇੱਕ ਨਜ਼ਰੀਆ ਹਨ। ਸੰਗਤ ਦੀ ਪੜਤਾਲ ਬਾਕੀ ਹੈ।')}</T>
          {corpus.editions.map(e=><View key={e.id} style={{gap:4}}><T heavy>{e.name}</T><T color={p.soft} size={14}>{e.source}</T></View>)}
          <T>{t('Rehras follows the named Shabad OS order. Your family’s sequence may differ.',
            'रहरास का क्रम Shabad OS से है। आपके परिवार का क्रम अलग हो सकता है।','ਰਹਰਾਸਿ ਦਾ ਕ੍ਰਮ Shabad OS ਤੋਂ ਹੈ। ਪਰਿਵਾਰ ਦਾ ਕ੍ਰਮ ਵੱਖ ਹੋ ਸਕਦਾ ਹੈ।')}</T>
          <T heavy>IndicConformer Punjabi CTC</T>
          {speechNotices.map((value,i)=><T key={i} size={14}>{value}</T>)}
        </>}
      </ScrollView>
    </Sheet>}
  </View>;
}
