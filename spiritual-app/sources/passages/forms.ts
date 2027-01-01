import type {Localized} from '../../shared/v1';

// Editorial form ranges begin with the rubric or invocation and end at a
// closing group. A later shabad need not repeat its section's full heading.
// The IDs below refer to the unmodified Reader groups, never Ang offsets.
export const forms:Record<string,string>={
  asht:'G6Z:70K 2YH:J8M XCE:3LH 4KC:N1Y 777 BWM:ZWE 9S0:49R D1Y:997 DNH:UN1 8RA:UKL K57:VR6 7XV:0TH 4CJ 6QP:VDW 58Y:AQX 1CB:0L3 9BC:GPR 3TN:LDZ UP6:FUC 7PA:FGR L4D:687 NAR:L6D 0RY:WBT MVK:LWK',
  chhant:'8AB:H29 8VS:1L8 31R:CWK D6G:ULT 1P0:TVT G10:B33 9KD:N0J Q1Y:5WE NCC:K9P NCT:NP2 B8T:Z6G XSJ 67X TCQ JS6',
  vaar:'F07:F22 JD2:6U5 KNU:E0X 4HF:HWG GK0:3GL D6V:66T EUW:LXJ SVL:K4E M85:4QJ M2C:BTB D3J:DZ3 DY5:9Z3 F6Y:A0B FNK:406 147:12T 5KD:P3M MM0:H2Y 6AR:0JW CAZ:DM7 XP1:8RM 4F3:8H4',
  pahare:'GY8:NPD', vanjara:'VWL', barah:'FME:1Z7 4CY:DQS', day:'ZEQ', karhale:'PKF:GZG',
  bavan:'K26:YLS', sukhmani:'J9V:HVA', tithi:'WNH:QTH', kabir:'D91', tithik:'W2W 0A5',
  week:'BQM 0QS', birhare:'EQ4', patti:'8KZ:YGD', alahania:'UMY:HTF', anand:'TUY',
  sadd:'D30', ruti:'7N1:CH7', oankar:'TNM', sidh:'G51:5HE', tithib:'D8X',
  anjuli:'BTM:CT8 BRN:9HB', solhe:'2UF:MLK', basant:'QMT', mund:'A3M', rag:'FD3'
};
export const sectionForms:Record<string,string>={
  VF9S:'salok', SQST:'salok', X63C:'salok', SO3P:'salok', '2XNR':'salok',
  LYER:'gatha', L9BG:'phunhe', CZHO:'chaubole', QVE4:'savaiya', '59E0':'savaiya',
  BSCY:'savaiya', N5P1:'savaiya', SMWM:'savaiya', Z1AF:'savaiya'
};
const t=(en:string,hi:string,pa:string):Localized=>({en,hi,pa});
export const labels:Record<string,Localized>={
  opening:t('Opening','आरंभ','ਆਰੰਭ'), closing:t('Closing salok','अंतिम सलोक','ਅੰਤਲਾ ਸਲੋਕ'),
  pauri:t('Pauri #','पौड़ी #','ਪਉੜੀ #'),
  suniai:t('Pauris 8–11 · Suniai','पौड़ियाँ 8–11 · सुणिऐ','ਪਉੜੀਆਂ 8–11 · ਸੁਣਿਐ'),
  mannai:t('Pauris 12–15 · Mannai','पौड़ियाँ 12–15 · मंनै','ਪਉੜੀਆਂ 12–15 · ਮੰਨੈ'),
  shabad:t('Shabad #','शबद #','ਸ਼ਬਦ #'), chhant:t('Chhant #','छंत #','ਛੰਤ #'),
  asht:t('Ashtapadi #','अष्टपदी #','ਅਸ਼ਟਪਦੀ #'), pahare:t('Pahare #','पहरे #','ਪਹਰੇ #'),
  vanjara:t('Vanjara · #','वणजारा · #','ਵਣਜਾਰਾ · #'), barah:t('Barah Maha · #','बारह माहा · #','ਬਾਰਹ ਮਾਹਾ · #'),
  day:t('Din Rain','दिन रैण','ਦਿਨ ਰੈਣ'),karhale:t('Karhale #','करहले #','ਕਰਹਲੇ #'),
  bavan:t('Bavan Akhri · Pauri #','बावन अखरी · पौड़ी #','ਬਾਵਨ ਅਖਰੀ · ਪਉੜੀ #'),
  bavanOpen:t('Bavan Akhri · Opening salok','बावन अखरी · आरंभ का सलोक','ਬਾਵਨ ਅਖਰੀ · ਆਰੰਭ ਦਾ ਸਲੋਕ'),
  bavanEnd:t('Bavan Akhri · Closing salok','बावन अखरी · अंतिम सलोक','ਬਾਵਨ ਅਖਰੀ · ਅੰਤਲਾ ਸਲੋਕ'),
  sukhmani:t('Sukhmani · Ashtapadi #','सुखमनी · अष्टपदी #','ਸੁਖਮਨੀ · ਅਸ਼ਟਪਦੀ #'),
  tithi:t('Thiti · Pauri #','थिती · पौड़ी #','ਥਿਤੀ · ਪਉੜੀ #'),
  kabir:t('Bavan Akhri · Kabir Ji · #','बावन अखरी · कबीर जी · #','ਬਾਵਨ ਅਖਰੀ · ਕਬੀਰ ਜੀ · #'),
  tithik:t('Thiti · Kabir Ji · #','थिती · कबीर जी · #','ਥਿਤੀ · ਕਬੀਰ ਜੀ · #'),
  tithiOpen:t('Thiti · Salok','थिती · सलोक','ਥਿਤੀ · ਸਲੋਕ'),
  tithib:t('Thiti · #','थिती · #','ਥਿਤੀ · #'),week:t('Days of the week · #','सप्ताह के दिन · #','ਹਫ਼ਤੇ ਦੇ ਦਿਨ · #'),
  birhare:t('Birhare #','बिरहड़े #','ਬਿਰਹੜੇ #'),patti:t('Patti #','पटी #','ਪਟੀ #'),
  alahania:t('Alahania #','अलाहणियाँ #','ਅਲਾਹਣੀਆਂ #'),anand:t('Anand Sahib · Pauris #','आनंद साहिब · पौड़ियाँ #','ਅਨੰਦ ਸਾਹਿਬ · ਪਉੜੀਆਂ #'),
  sadd:t('Ramkali Sadd','रामकली सद','ਰਾਮਕਲੀ ਸੱਦ'),ruti:t('Ruti · Chhant #','रुती · छंत #','ਰੁਤੀ · ਛੰਤ #'),
  oankar:t('Dakhani Oankar · #','दखणी ओअंकार · #','ਦਖਣੀ ਓਅੰਕਾਰ · #'),
  sidh:t('Sidh Gosht · #','सिध गोष्टि · #','ਸਿਧ ਗੋਸਟਿ · #'),
  anjuli:t('Anjuli #','अंजुली #','ਅੰਜੁਲੀ #'), solhe:t('Solha #','सोलहा #','ਸੋਲਹਾ #'),
  basant:t('Basant Ki Vaar','बसंत की वार','ਬਸੰਤ ਕੀ ਵਾਰ'),mund:t('Mundavani','मुंदावणी','ਮੁੰਦਾਵਣੀ'),
  salok:t('Salok #','सलोक #','ਸਲੋਕ #'),saloks:t('Saloks #','सलोक #','ਸਲੋਕ #'),
  gatha:t('Gatha · #','गाथा · #','ਗਾਥਾ · #'),phunhe:t('Phunhe · #','फुनहे · #','ਫੁਨਹੇ · #'),
  chaubole:t('Chaubole','चउबोले','ਚਉਬੋਲੇ'), savaiya:t('Savaiya #','सवैया #','ਸਵੱਈਆ #'),
  rag1:t('Bhairav & Malkaus','भैरव और मालकौंस','ਭੈਰਵ ਤੇ ਮਾਲਕੌਂਸ'),
  rag2:t('Hindol & Deepak','हिंडोल और दीपक','ਹਿੰਡੋਲ ਤੇ ਦੀਪਕ'),
  rag3:t('Siree Raag & Megh','सिरी राग और मेघ','ਸਿਰੀ ਰਾਗ ਤੇ ਮੇਘ'),
  pause:t('Rahao','रहाउ','ਰਹਾਉ'),
  verse:t('Stanza #','पद #','ਬੰਦ #'),intro:t('Salok','सलोक','ਸਲੋਕ'),
  dakhna:t('Dakhna','डखणा','ਡਖਣਾ'),couplet:t('Chhant','छंत','ਛੰਤ'),
  body:t('Shabad','शबद','ਸ਼ਬਦ'),
  // Vaar counters restart with each named Vaar in the same Raag.
  vaarSalok:t('Vaar # · Salok','वार # · सलोक','ਵਾਰ # · ਸਲੋਕ'),
  vaarPauri:t('Vaar # · Pauri','वार # · पौड़ी','ਵਾਰ # · ਪਉੜੀ'),
  vaarDakhna:t('Vaar # · Dakhna','वार # · डखणा','ਵਾਰ # · ਡਖਣਾ')
};
