import type {Locale} from '../../shared/v1';

// Additional unseen themes outside *every* editorial focus passage.
// Each triplet asks about the same image in three natural languages.
// Score canonical passage retrieval separately from exact occurrence IDs.
const probes:[string,string,string,string][]=[
  ['sg.345.PE7P',
    'What is the dream of Begam Pura in Ravidas’s city without sorrow?',
    'रविदास के बेगम पुरा में लोगों के लिए क्या बदलता है?',
    'ਰਵਿਦਾਸ ਜੀ ਦੇ ਬੇਗਮ ਪੁਰਾ ਵਿਚ ਲੋਕ ਕਿਵੇਂ ਰਹਿੰਦੇ ਹਨ?'],
  ['sg.485.DBP1',
    'What are Namdev’s golden needle and silver thread doing in a prayer?',
    'नामदेव सोने की सुई और चाँदी के धागे की बात क्यों करते हैं?',
    'ਨਾਮਦੇਵ ਜੀ ਨੇ ਸੋਨੇ ਦੀ ਸੂਈ ਤੇ ਚਾਂਦੀ ਦੇ ਧਾਗੇ ਦੀ ਮਿਸਾਲ ਕਿਉਂ ਦਿੱਤੀ?'],
  ['sg.644.88YZ',
    'How is the wandering musk deer like a person searching for the divine?',
    'कस्तूरी ढूँढते हुए हिरन से हमारी तुलना क्यों की गई है?',
    'ਕਸਤੂਰੀ ਦੀ ਭਾਲ ਵਿਚ ਭਟਕਦਾ ਮਿਰਗ ਸਾਡੇ ਵਰਗਾ ਕਿਵੇਂ ਹੈ?'],
  ['sg.1382.0568',
    'Why does Farid ask a crow to spare the two eyes?',
    'फ़रीद कौए से अपनी आँखें बचाने को क्यों कहते हैं?',
    'ਫ਼ਰੀਦ ਜੀ ਕਾਂ ਨੂੰ ਦੋਵੇਂ ਅੱਖਾਂ ਛੱਡ ਦੇਣ ਲਈ ਕਿਉਂ ਕਹਿੰਦੇ ਹਨ?']
];
export const unannotated=probes.flatMap(([lineId,...questions])=>questions.map((question,n)=>({
  lineId,locale:['en','hi','pa'][n] as Locale,question
})));
