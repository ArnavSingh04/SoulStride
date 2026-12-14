// Brief, original readings of the provisional notes in notes.ts. These are
// interpretive observations, never scripture or canonical translations.
// Keys identify note content and its exact original witness. Nothing here selects a topic or passage.
// The second angle helps a continuing conversation avoid repeating itself.
import {digest} from '../db';
import {broadTerm,concept,keywords,reviewConcept} from './terms';
import type {Locale} from '../../shared/v1';
import type {Context} from '../retrieve';

type Entry=[key:string,en:string,hi:string,pa:string];
const entries:Entry[]=[
  ['4ff13c9c1442c2c9b485f8e6152aef466bd0373c2d9ceb028d9b52ab7ea490c3',
    'The opening describes the One as free of fear and enmity.|Fearlessness here describes the One. It needn’t become a test of your courage.',
    'शुरुआत में एक परमात्मा का ज़िक्र है, जिसे न डर है, न किसी से बैर।|यहाँ निर्भय होना परमात्मा का गुण है। इससे अपने साहस को तौलना ज़रूरी नहीं।',
    'ਸ਼ੁਰੂ ਵਿਚ ਇਕ ਪਰਮਾਤਮਾ ਦੀ ਗੱਲ ਹੈ ਜਿਸ ਨੂੰ ਨਾ ਡਰ ਹੈ ਨਾ ਕਿਸੇ ਨਾਲ ਵੈਰ।|ਇੱਥੇ ਨਿਰਭਉ ਪਰਮਾਤਮਾ ਦਾ ਗੁਣ ਹੈ। ਇਸ ਨਾਲ ਆਪਣੀ ਹਿੰਮਤ ਮਾਪਣ ਦੀ ਲੋੜ ਨਹੀਂ।'],
  ['c393764077d4bd87e6ab77da471d1e55c42f73abe540686a244916cb99b9637b',
    'The lines reach from the beginning through the ages to speak of enduring truth.|The same truth is affirmed in the present and in what lies ahead.',
    'ये पंक्तियाँ शुरुआत से युगों तक बने रहने वाले सच की बात करती हैं।|वही सच आज और आने वाले समय में भी है।',
    'ਇਨ੍ਹਾਂ ਪੰਕਤੀਆਂ ਵਿਚ ਮੁੱਢ ਤੋਂ ਜੁਗਾਂ ਤੱਕ ਕਾਇਮ ਸੱਚ ਦੀ ਗੱਲ ਹੈ।|ਉਹੀ ਸੱਚ ਅੱਜ ਵੀ ਹੈ ਤੇ ਅੱਗੇ ਵੀ ਰਹੇਗਾ।'],
  ['e3c06f748730e36128da1d1c2ab04fd419784f5d374ac167df6edc8124ca613b',
    'The first pauri asks how much silence can do when the mind is still busy.|The pauri goes on to ask how we can live truthfully.',
    'पहली पौड़ी पूछती है कि मन में हलचल हो तो बाहर की चुप्पी कितनी मदद करेगी।|आगे इसी पौड़ी में सवाल उठता है कि सच्चाई से कैसे जिएँ।',
    'ਪਹਿਲੀ ਪਉੜੀ ਪੁੱਛਦੀ ਹੈ ਕਿ ਅੰਦਰ ਹਲਚਲ ਹੋਵੇ ਤਾਂ ਬਾਹਰ ਦੀ ਚੁੱਪ ਕਿੰਨੀ ਕੁ ਸਹਾਈ ਹੈ।|ਇਸੇ ਪਉੜੀ ਵਿਚ ਅੱਗੇ ਸਵਾਲ ਹੈ ਕਿ ਸਚਿਆਰ ਕਿਵੇਂ ਬਣੀਏ।'],
  ['cd1c3d1772818c58b09e256d4bb14f78dd18dcb8f50e089a97361d1b684be9ea',
    'The image of plenty beside an unsatisfied hunger questions how much is enough.|Having more to draw on can still leave us wanting more.',
    'बहुत कुछ होने पर भी भूख बचे तो सवाल उठता है कि कितना काफ़ी होगा।|भंडार भर जाने पर भी मन की चाह बची रह सकती है।',
    'ਢੇਰਾਂ ਵਿਚ ਵੀ ਭੁੱਖ ਰਹਿ ਜਾਵੇ ਤਾਂ ਸਵਾਲ ਉੱਠਦਾ ਹੈ ਕਿ ਕਿੰਨਾ ਕੁ ਬਥੇਰਾ ਹੈ।|ਭੰਡਾਰੇ ਭਰ ਜਾਣ ਤੇ ਵੀ ਮਨ ਦੀ ਚਾਹ ਰਹਿ ਸਕਦੀ ਹੈ।'],
  ['1c929f2afa7fa481c8b4be7fca0eaca8fe5896094ffeef36677abe1a52006c29',
    'The first pauri asks how to live truthfully and points to walking in hukam, the divine order.|The image of a barrier of falsehood turns our attention to the way we live.',
    'पहली पौड़ी सच से जीने का रास्ता पूछती है और हुकम यानी ईश्वरीय विधान के साथ चलने की ओर ले जाती है।|झूठ की दीवार की छवि हमें अपने जीने के ढंग पर ध्यान देने को कहती है।',
    'ਪਹਿਲੀ ਪਉੜੀ ਸਚਿਆਰ ਹੋਣ ਦਾ ਰਾਹ ਪੁੱਛ ਕੇ ਹੁਕਮ ਵਿਚ ਤੁਰਨ ਵੱਲ ਲੈ ਜਾਂਦੀ ਹੈ।|ਕੂੜ ਦੀ ਕੰਧ ਦੀ ਤਸਵੀਰ ਸਾਡਾ ਧਿਆਨ ਜੀਣ ਦੇ ਢੰਗ ਵੱਲ ਮੋੜਦੀ ਹੈ।'],
  ['0d32be2a07a50384e409aaff07a05bd7f2cf101379868b36efdbd0172c4e44ca',
    'This pauri places all of us within hukam, the divine order.|The closing lines connect understanding hukam with a loosening of pride.',
    'इस पौड़ी में सबके हुकम यानी ईश्वरीय विधान के भीतर होने की बात है।|अंत में हुकम की समझ को अहंकार कम होने से जोड़ा गया है।',
    'ਇਸ ਪਉੜੀ ਵਿਚ ਸਾਰਿਆਂ ਦੇ ਹੁਕਮ ਅੰਦਰ ਹੋਣ ਦੀ ਗੱਲ ਹੈ।|ਅਖ਼ੀਰ ਵਿਚ ਹੁਕਮ ਦੀ ਸਮਝ ਦਾ ਨਾਤਾ ਹਉਮੈ ਘਟਣ ਨਾਲ ਜੁੜਦਾ ਹੈ।'],
  ['473c9c57af86a16709fc2a6680288507ff60d6a6b30dc8a3987874c12bf1c572',
    'Here the early morning is a time to remember the true Name and dwell on divine greatness.|The question behind this practice is what we can offer the One who gives us everything.',
    'यहाँ भोर का समय सच्चे नाम और प्रभु की महिमा पर ध्यान देने से जुड़ा है।|इस अभ्यास के पीछे सवाल है कि सब कुछ देने वाले को हम क्या अर्पित करें।',
    'ਇੱਥੇ ਅੰਮ੍ਰਿਤ ਵੇਲਾ ਸੱਚੇ ਨਾਮ ਤੇ ਵਡਿਆਈ ਦੀ ਵਿਚਾਰ ਨਾਲ ਜੁੜਦਾ ਹੈ।|ਪਿੱਛੇ ਸਵਾਲ ਇਹ ਹੈ ਕਿ ਸਭ ਕੁਝ ਦੇਣ ਵਾਲੇ ਅੱਗੇ ਅਸੀਂ ਕੀ ਭੇਟ ਰੱਖੀਏ।'],
  ['c0ae24397e3c457a4381d056b8eb88fe2d6f46ed8b3ec3692145e9a5194bc2e4',
    'Singing and listening here go with keeping love in mind.|The line draws attention to what we hold inside as we sing or listen.',
    'यहाँ गाने और सुनने के साथ मन में प्रेम रखने की बात है।|गाते या सुनते वक़्त मन में क्या है, इस ओर भी ध्यान जाता है।',
    'ਇੱਥੇ ਗਾਉਣ ਤੇ ਸੁਣਨ ਦੇ ਨਾਲ ਮਨ ਵਿਚ ਪਿਆਰ ਰੱਖਣ ਦੀ ਗੱਲ ਹੈ।|ਗਾਉਂਦਿਆਂ ਜਾਂ ਸੁਣਦਿਆਂ ਮਨ ਵਿਚ ਕੀ ਹੈ, ਧਿਆਨ ਉਸ ਪਾਸੇ ਵੀ ਜਾਂਦਾ ਹੈ।'],
  ['8c7e30b5fa5eae205d66929ffca5dcfa2f7224531e4d687725ce08a0d9cd1e28',
    'The pauri asks what a ritual bath can achieve on its own.|The next image locates treasure in a mind open to the Guru’s teaching.',
    'यह पौड़ी सवाल उठाती है कि केवल तीर्थ में स्नान से क्या हासिल होगा।|आगे ख़ज़ाने की छवि उस मन के लिए आती है जो गुरु की सीख सुने।',
    'ਪਉੜੀ ਵਿਚ ਸਵਾਲ ਹੈ ਕਿ ਤੀਰਥ ਦਾ ਇਸ਼ਨਾਨ ਇਕੱਲਾ ਕੀ ਕਰ ਸਕਦਾ ਹੈ।|ਅੱਗੇ ਗੁਰੂ ਦੀ ਸਿੱਖਿਆ ਮੰਨਣ ਵਾਲੇ ਮਨ ਵਿਚ ਰਤਨਾਂ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।'],
  ['83a901984232bd6e7ad966570c815f620899f689de905d2c1b72cbd6e679f30b',
    'Even the praise of the whole world cannot secure grace in this pauri.|The image of a long and famous life invites us to question the hold of public approval.',
    'इस पौड़ी में पूरी दुनिया की तारीफ़ भी कृपा की गारंटी नहीं देती।|लंबी उम्र और शोहरत की छवि पूछती है कि लोगों की राय का हम पर कितना असर है।',
    'ਇਸ ਪਉੜੀ ਵਿਚ ਸਾਰੇ ਜਗ ਦੀ ਵਡਿਆਈ ਵੀ ਮਿਹਰ ਦੀ ਗਰੰਟੀ ਨਹੀਂ।|ਲੰਮੀ ਉਮਰ ਤੇ ਸ਼ੋਹਰਤ ਦੀ ਤਸਵੀਰ ਪੁੱਛਦੀ ਹੈ ਕਿ ਲੋਕਾਂ ਦੀ ਰਾਏ ਨੇ ਸਾਨੂੰ ਕਿੰਨਾ ਕੁ ਬੰਨ੍ਹਿਆ ਹੈ।'],
  ['fb4930f59cf1b665e5a89acaf3ef15c195c2d069cdfe29490145fafe4244ea1e',
    'Listening here is connected with truthfulness, contentment and understanding.|The sequence invites us to notice how listening changes what we do.',
    'यहाँ सुनने का संबंध सच, संतोष और समझ से है।|इन पंक्तियों से ध्यान जाता है कि सुनने पर हमारे काम कैसे बदलते हैं।',
    'ਇੱਥੇ ਸੁਣਨ ਦਾ ਨਾਤਾ ਸੱਚ, ਸੰਤੋਖ ਤੇ ਸਮਝ ਨਾਲ ਹੈ।|ਇਨ੍ਹਾਂ ਪੰਕਤੀਆਂ ਨਾਲ ਧਿਆਨ ਜਾਂਦਾ ਹੈ ਕਿ ਸੁਣਨ ਨਾਲ ਸਾਡੇ ਕੰਮ ਕਿਵੇਂ ਬਦਲਦੇ ਹਨ।'],
  ['98cdf0c4c8ade64dda04684b61da4e615e8865c9b042442ea4aefc2be3c1a98c',
    'Taking a teaching to heart is linked here with learning to discern.|This inward experience is hard for someone else to measure.',
    'यहाँ सीख को मन में उतारने का नाता परखने की समझ से है।|अंदर के इस अनुभव को किसी दूसरे के लिए मापना कठिन है।',
    'ਇੱਥੇ ਸਿੱਖਿਆ ਨੂੰ ਮਨ ਵਿਚ ਵਸਾਉਣ ਦਾ ਨਾਤਾ ਪਰਖ ਕਰਨ ਦੀ ਸੂਝ ਨਾਲ ਹੈ।|ਅੰਦਰਲੇ ਇਸ ਅਨੁਭਵ ਨੂੰ ਕਿਸੇ ਹੋਰ ਲਈ ਮਾਪਣਾ ਔਖਾ ਹੈ।'],
  ['12211bafce7b86d583ff50256cbc40f784426f6c0346d24b57a3b2b4f177610c',
    'The picture of what holds up the world links dharam to compassion and contentment.|The questions that follow ask us to look beyond a literal picture of support.',
    'जगत को सहारा देने वाली छवि में धर्म का रिश्ता दया और संतोष से है।|आगे के सवाल इस छवि की गहराई में जाने को बुलाते हैं।',
    'ਜਗਤ ਨੂੰ ਆਸਰਾ ਦੇਣ ਵਾਲੀ ਤਸਵੀਰ ਵਿਚ ਧਰਮ ਦਾ ਰਿਸ਼ਤਾ ਦਇਆ ਤੇ ਸੰਤੋਖ ਨਾਲ ਹੈ।|ਅਗਲੇ ਸਵਾਲ ਇਸ ਤਸਵੀਰ ਦੇ ਡੂੰਘੇ ਅਰਥ ਵੱਲ ਲੈ ਜਾਂਦੇ ਹਨ।'],
  ['e84167b8762d0634ca02f32b6a6448eb71b896ad25f5ba95d5d01fbe3e453b03',
    'The pauri notices how much we can do through letters, from singing to sharing knowledge.|Even the words we rely on have limits when we try to describe the One.',
    'पौड़ी में गायन से लेकर ज्ञान बाँटने तक अक्षरों की भूमिका दिखती है।|एक परमात्मा का वर्णन करने में हमारे शब्दों की भी सीमा है।',
    'ਪਉੜੀ ਵਿਚ ਗਾਉਣ ਤੋਂ ਲੈ ਕੇ ਗਿਆਨ ਵੰਡਣ ਤੱਕ ਅੱਖਰਾਂ ਦੀ ਥਾਂ ਦਿਸਦੀ ਹੈ।|ਇਕ ਪਰਮਾਤਮਾ ਦਾ ਵਰਣਨ ਕਰਨ ਵਿਚ ਸਾਡੇ ਲਫ਼ਜ਼ਾਂ ਦੀ ਵੀ ਹੱਦ ਹੈ।'],
  ['2793a16942ea57c353c5861e70ba917a06d02e57b372d0f932c68a1428ed3b8d',
    'Water and soap clean skin or clothing. For the mind, the image turns to Naam.|The change of image asks what helps a mind marked by harmful actions.',
    'पानी और साबुन शरीर या कपड़े साफ़ करते हैं। मन की बात आती है तो ध्यान नाम पर जाता है।|बदलती छवि पूछती है कि बुरे कर्मों का असर मन से कैसे धुले।',
    'ਪਾਣੀ ਤੇ ਸਾਬਣ ਸਰੀਰ ਜਾਂ ਕੱਪੜੇ ਸਾਫ਼ ਕਰਦੇ ਹਨ। ਮਨ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ ਤਾਂ ਧਿਆਨ ਨਾਮ ਵੱਲ ਜਾਂਦਾ ਹੈ।|ਬਦਲਦੀ ਮਿਸਾਲ ਪੁੱਛਦੀ ਹੈ ਕਿ ਮਾੜੇ ਕਰਮਾਂ ਦੀ ਮੈਲ ਮਨ ਤੋਂ ਕਿਵੇਂ ਲਹੇ।'],
  ['216baffb44f33665d414bdb2dec1e4e4e123a3ce099c150481f5805021a2da83',
    'The pauri shifts attention from the labels people give us to what we keep doing.|The image of sowing and reaping asks what our repeated actions are growing.',
    'यह पौड़ी ध्यान लोगों के दिए नामों से हटाकर बार बार किए गए कामों पर लाती है।|बोने और काटने की छवि पूछती है कि हमारे रोज़ के कामों से क्या उग रहा है।',
    'ਇਹ ਪਉੜੀ ਲੋਕਾਂ ਦੇ ਲਾਏ ਠੱਪਿਆਂ ਤੋਂ ਧਿਆਨ ਹਟਾ ਕੇ ਵਾਰ ਵਾਰ ਕੀਤੇ ਕੰਮਾਂ ਵੱਲ ਲਿਆਉਂਦੀ ਹੈ।|ਬੀਜਣ ਤੇ ਵੱਢਣ ਦੀ ਮਿਸਾਲ ਪੁੱਛਦੀ ਹੈ ਕਿ ਸਾਡੇ ਰੋਜ਼ ਦੇ ਕੰਮਾਂ ਤੋਂ ਕੀ ਉੱਗ ਰਿਹਾ ਹੈ।'],
  ['74311ff879910a7cd35fce800d9289d220b745234080918b14450053cd56db64',
    'Giving and pilgrimage appear alongside the inner work of listening, acceptance and love.|The pauri raises a question about what a public act of devotion can earn.',
    'दान और तीर्थ के साथ सुनने, मानने और प्रेम करने की भीतरी यात्रा भी है।|यह पौड़ी पूछती है कि बाहर दिखने वाली भक्ति से क्या कमाया जा सकता है।',
    'ਦਾਨ ਤੇ ਤੀਰਥ ਦੇ ਨਾਲ ਸੁਣਨ, ਮੰਨਣ ਤੇ ਪਿਆਰ ਕਰਨ ਦੀ ਅੰਦਰਲੀ ਯਾਤਰਾ ਵੀ ਹੈ।|ਇਹ ਪਉੜੀ ਪੁੱਛਦੀ ਹੈ ਕਿ ਬਾਹਰ ਦਿਸਦੀ ਭਗਤੀ ਨਾਲ ਕੀ ਖੱਟਿਆ ਜਾ ਸਕਦਾ ਹੈ।'],
  ['b5ec3899b8a0a0869ada44e463120f0a2b4385b93dbf0427adb2d05f84eebe5d',
    'Questions about when creation began bring us to the limits of human knowledge.|The pauri leaves knowledge of that beginning with the Creator.',
    'सृष्टि की शुरुआत के सवाल मनुष्य के ज्ञान की सीमा तक ले जाते हैं।|यह पौड़ी उस शुरुआत का ज्ञान रचने वाले के पास छोड़ती है।',
    'ਸ੍ਰਿਸ਼ਟੀ ਦੇ ਮੁੱਢ ਬਾਰੇ ਸਵਾਲ ਮਨੁੱਖੀ ਗਿਆਨ ਦੀ ਹੱਦ ਤੱਕ ਲੈ ਜਾਂਦੇ ਹਨ।|ਇਹ ਪਉੜੀ ਉਸ ਮੁੱਢ ਦਾ ਗਿਆਨ ਸਿਰਜਣਹਾਰ ਕੋਲ ਛੱਡਦੀ ਹੈ।'],
  ['df24b948b468ecd94f7019dea7e71e956ff511498e2152464b29928bd7ea724a',
    'The signs of a yogi become reminders of inward practices such as contentment.|The images put contentment beside effort and attention.',
    'योगी की निशानियाँ संतोष जैसे मन के अभ्यास याद दिलाती हैं।|इन छवियों में संतोष के साथ मेहनत और ध्यान भी हैं।',
    'ਜੋਗੀ ਦੀਆਂ ਨਿਸ਼ਾਨੀਆਂ ਸੰਤੋਖ ਵਰਗੇ ਮਨ ਦੇ ਅਭਿਆਸ ਯਾਦ ਕਰਾਉਂਦੀਆਂ ਹਨ।|ਇਹ ਤਸਵੀਰਾਂ ਸੰਤੋਖ ਨਾਲ ਉੱਦਮ ਤੇ ਧਿਆਨ ਨੂੰ ਵੀ ਜੋੜਦੀਆਂ ਹਨ।'],
  ['a64b5cda3e2d6ad9efb35862c3369a1dbb2a5f5b09b508c47a187a93579f422f',
    'Here friendship with everyone sits beside the challenge of mastering our own mind.|That pairing leaves room to work on ourselves while keeping someone else in the circle.',
    'सबके साथ अपनापन और अपने मन को जीतने की चुनौती यहाँ साथ आती हैं।|इस तरह अपने मन पर काम करते हुए भी दूसरे के लिए जगह बनी रहती है।',
    'ਸਭ ਨਾਲ ਸਾਂਝ ਤੇ ਆਪਣੇ ਮਨ ਨੂੰ ਜਿੱਤਣ ਦੀ ਚੁਣੌਤੀ ਇੱਥੇ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ।|ਇਉਂ ਆਪਣੇ ਮਨ ਨੂੰ ਸੰਭਾਲਦਿਆਂ ਦੂਜੇ ਲਈ ਵੀ ਥਾਂ ਬਣੀ ਰਹਿੰਦੀ ਹੈ।'],
  ['47171f617b33a096bfc0ccf665711f6f771d2aadc195a0fbeaf716acf443e0c9',
    'In the picture of a shared meal, wisdom is the food and compassion serves it.|The pauri turns attention away from extraordinary powers and towards compassion.',
    'भोजन की इस छवि में ज्ञान खाना है और दया उसे परोसती है।|पौड़ी ध्यान असाधारण शक्तियों से हटाकर दया की ओर लाती है।',
    'ਭੋਜਨ ਦੀ ਇਸ ਮਿਸਾਲ ਵਿਚ ਗਿਆਨ ਖਾਣਾ ਹੈ ਤੇ ਦਇਆ ਵਰਤਾਉਂਦੀ ਹੈ।|ਪਉੜੀ ਧਿਆਨ ਕਰਾਮਾਤੀ ਤਾਕਤਾਂ ਤੋਂ ਹਟਾ ਕੇ ਦਇਆ ਵੱਲ ਮੋੜਦੀ ਹੈ।'],
  ['19103836ba62092bf5befbb438a8add1ac6e865b48a035d6c2880f73020b98d3',
    'The pauri imagines countless repetitions of the Name before turning to grace.|The growing numbers in this image give no guarantee of a result at a particular count.',
    'पौड़ी नाम के अनगिनत जाप की कल्पना से कृपा की ओर मुड़ती है।|इस छवि में बढ़ती गिनती किसी तय संख्या पर फल की गारंटी नहीं देती।',
    'ਪਉੜੀ ਨਾਮ ਦੇ ਅਣਗਿਣਤ ਜਾਪ ਦੀ ਕਲਪਨਾ ਤੋਂ ਮਿਹਰ ਵੱਲ ਮੁੜਦੀ ਹੈ।|ਇਸ ਮਿਸਾਲ ਦੀ ਵਧਦੀ ਗਿਣਤੀ ਕਿਸੇ ਤੈਅ ਅੰਕ ਤੇ ਫਲ ਦੀ ਗਰੰਟੀ ਨਹੀਂ ਦਿੰਦੀ।'],
  ['7bc2e752a862a578414767485eccab495924255db9a30dba2cf0c74f1bb27545',
    'Life and death appear here among the things outside our personal control.|The close of this pauri questions our habit of ranking people above one another.',
    'यहाँ जीवन और मृत्यु उन बातों में आते हैं जो अकेले हमारे बस में नहीं।|पौड़ी का अंत लोगों को ऊँचा नीचा मानने की हमारी आदत पर सवाल उठाता है।',
    'ਇੱਥੇ ਜੀਵਨ ਤੇ ਮੌਤ ਉਨ੍ਹਾਂ ਗੱਲਾਂ ਵਿਚ ਆਉਂਦੇ ਹਨ ਜੋ ਇਕੱਲੇ ਸਾਡੇ ਵੱਸ ਵਿਚ ਨਹੀਂ।|ਪਉੜੀ ਦਾ ਅੰਤ ਲੋਕਾਂ ਨੂੰ ਉੱਚਾ ਨੀਵਾਂ ਮੰਨਣ ਦੀ ਸਾਡੀ ਆਦਤ ਤੇ ਸਵਾਲ ਕਰਦਾ ਹੈ।'],
  ['7003deb46e47115f304a4d348b03aa42ecfd5225780a9f71154a6cf406b858de',
    'In the workshop of this pauri, patience has the goldsmith’s job.|The picture brings effort, discernment and love together and ends with grace.',
    'इस पौड़ी की कार्यशाला में सुनार का काम धीरज करता है।|इस छवि में मेहनत, परख और प्रेम साथ आते हैं और अंत में कृपा की बात है।',
    'ਇਸ ਪਉੜੀ ਦੀ ਘਾੜਤ ਵਿਚ ਸੁਨਿਆਰੇ ਦਾ ਕੰਮ ਧੀਰਜ ਕਰਦਾ ਹੈ।|ਇਸ ਤਸਵੀਰ ਵਿਚ ਉੱਦਮ, ਪਰਖ ਤੇ ਪਿਆਰ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ ਤੇ ਅੰਤ ਵਿਚ ਮਿਹਰ ਦੀ ਗੱਲ ਹੈ।'],
  ['bb6d4de16b9ca5001985180a4e960330156ccf79e8963c3bbe99dada959e7483',
    'The closing salok gives air, water and earth the places of teacher, father and mother.|Day and night join this picture of a world that cares for us.',
    'अंत के सलोक में हवा को गुरु, पानी को पिता और धरती को माँ का स्थान मिला है।|दिन और रात भी हमारी देखभाल करती इस दुनिया की छवि में जुड़ते हैं।',
    'ਅਖ਼ੀਰਲੇ ਸਲੋਕ ਵਿਚ ਹਵਾ ਨੂੰ ਗੁਰੂ, ਪਾਣੀ ਨੂੰ ਪਿਤਾ ਤੇ ਧਰਤੀ ਨੂੰ ਮਾਂ ਦੀ ਥਾਂ ਮਿਲਦੀ ਹੈ।|ਦਿਨ ਤੇ ਰਾਤ ਵੀ ਸਾਡੀ ਸੰਭਾਲ ਕਰਦੇ ਇਸ ਸੰਸਾਰ ਦੀ ਤਸਵੀਰ ਵਿਚ ਜੁੜਦੇ ਹਨ।'],
  ['f0f8ecf4cdda18db7a43807ffdb90e0f9290d4e8d1f83ff3197801dedf118925',
    'The closing salok gives weight to each person’s deeds.|The closing image also includes others who go free alongside those who remember the Name and work.',
    'अंत के सलोक में हर व्यक्ति के कर्मों का महत्व है।|अंत में नाम याद रखने और मेहनत करने वालों के साथ औरों के भी मुक्त होने की छवि है।',
    'ਅੰਤਲੇ ਸਲੋਕ ਵਿਚ ਹਰੇਕ ਦੇ ਕਰਮਾਂ ਦਾ ਭਾਰ ਹੈ।|ਅਖ਼ੀਰ ਵਿਚ ਨਾਮ ਜਪਣ ਤੇ ਮਿਹਨਤ ਕਰਨ ਵਾਲਿਆਂ ਦੇ ਨਾਲ ਹੋਰਾਂ ਦੇ ਵੀ ਮੁਕਤ ਹੋਣ ਦੀ ਤਸਵੀਰ ਹੈ।'],
  ['f72975ddefee711525d3b682aa7e28840d7dfe30ad0d61c44bf8365dd5669966',
    'The shabad speaks to a mind worried about how to provide for others.|The images of tiny creatures and young birds make room for trust alongside effort.',
    'यह शबद उस मन से बात करता है जिसे रोज़ी की चिंता है।|छोटे जीवों और चिड़ियों के बच्चों की छवियों में मेहनत के साथ भरोसे की भी जगह है।',
    'ਇਹ ਸ਼ਬਦ ਉਸ ਮਨ ਨਾਲ ਗੱਲ ਕਰਦਾ ਹੈ ਜਿਸ ਨੂੰ ਰੋਜ਼ੀ ਦਾ ਫ਼ਿਕਰ ਹੈ।|ਨਿੱਕੇ ਜੀਵਾਂ ਤੇ ਪੰਛੀਆਂ ਦੇ ਬੱਚਿਆਂ ਦੀਆਂ ਮਿਸਾਲਾਂ ਵਿਚ ਉੱਦਮ ਨਾਲ ਭਰੋਸੇ ਦੀ ਵੀ ਥਾਂ ਹੈ।'],
  ['f0805f9ceb549b1e5b69e7c38b5d406b80cbab9b24bc9a3d2508be4370caff4a',
    'So Purakh pictures the One present in every heart.|This prayer holds both the person who gives and the person who asks in that same presence.',
    'सो पुरख में एक परमात्मा हर हृदय में बसा है।|इस अरदास में देने और माँगने वाले दोनों उसी उपस्थिति में आते हैं।',
    'ਸੋ ਪੁਰਖ ਵਿਚ ਇਕ ਪਰਮਾਤਮਾ ਹਰ ਹਿਰਦੇ ਵਿਚ ਵੱਸਦਾ ਹੈ।|ਇਸ ਬੇਨਤੀ ਵਿਚ ਦੇਣ ਵਾਲਾ ਤੇ ਮੰਗਣ ਵਾਲਾ ਦੋਵੇਂ ਉਸੇ ਹਜ਼ੂਰੀ ਵਿਚ ਹਨ।'],
  ['13f7924dcaad6d7b1fbff7ae2ab705188eed1ab26b66638ab66deabc398fb2ac',
    'The sky becomes the worship tray, with the sun and moon as lamps.|The movement from the sky to light in everyone brings worship close to the people around us.',
    'आकाश आरती का थाल बनता है और सूरज और चाँद उसके दीप।|आकाश से सबके भीतर की ज्योति तक आती यह छवि आरती को हमारे पास ले आती है।',
    'ਅਸਮਾਨ ਆਰਤੀ ਦਾ ਥਾਲ ਬਣਦਾ ਹੈ ਤੇ ਸੂਰਜ ਤੇ ਚੰਦ ਉਸ ਦੇ ਦੀਵੇ।|ਅਸਮਾਨ ਤੋਂ ਸਭ ਅੰਦਰਲੀ ਜੋਤ ਤੱਕ ਆਉਂਦੀ ਇਹ ਤਸਵੀਰ ਆਰਤੀ ਨੂੰ ਸਾਡੇ ਨੇੜੇ ਲਿਆਉਂਦੀ ਹੈ।'],
  ['ca474a34dba930692fde675f33183f040736e10e2258b4f82a21ba68f0e849cb',
    'The speaker chooses the company of people pushed to the bottom of society.|The line looks for grace where people treated as low are cared for.',
    'यहाँ बोलने वाला उन लोगों का साथ चुनता है जिन्हें समाज ने सबसे नीचे रखा है।|जहाँ नीचे समझे गए लोगों की सँभाल हो, वहाँ कृपा की बात आती है।',
    'ਇੱਥੇ ਬੋਲਣ ਵਾਲਾ ਉਨ੍ਹਾਂ ਦਾ ਸਾਥ ਚੁਣਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਨੂੰ ਸਮਾਜ ਨੇ ਸਭ ਤੋਂ ਨੀਵਾਂ ਰੱਖਿਆ ਹੈ।|ਜਿੱਥੇ ਨੀਵੇਂ ਸਮਝੇ ਲੋਕਾਂ ਦੀ ਸੰਭਾਲ ਹੋਵੇ, ਉੱਥੇ ਮਿਹਰ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।'],
  ['f195c77ee1e923293d716d00c9d1a49b1e3aa1758d0a031a48bcaf8e8a64d895',
    'The shabad asks what harsh words do to the dignity of the speaker.|The surrounding lines also question the urge to find fault with others and praise ourselves.',
    'यह शबद ध्यान दिलाता है कि कड़वे बोल बोलने वाले के अपने सम्मान पर क्या असर डालते हैं।|आसपास की पंक्तियाँ दूसरों में दोष ढूँढ़ने और अपनी तारीफ़ करने की आदत को भी परखती हैं।',
    'ਇਹ ਸ਼ਬਦ ਧਿਆਨ ਦਿਵਾਉਂਦਾ ਹੈ ਕਿ ਕੌੜੇ ਬੋਲ ਬੋਲਣ ਵਾਲੇ ਦੀ ਆਪਣੀ ਇੱਜ਼ਤ ਨਾਲ ਕੀ ਕਰਦੇ ਹਨ।|ਨੇੜਲੀਆਂ ਪੰਕਤੀਆਂ ਹੋਰਾਂ ਦੇ ਨੁਕਸ ਕੱਢਣ ਤੇ ਆਪਣੀ ਸਿਫ਼ਤ ਕਰਨ ਦੀ ਆਦਤ ਨੂੰ ਵੀ ਪਰਖਦੀਆਂ ਹਨ।'],
  ['4dd9c14b00739001032b8255b4132e695acf6f27ba4a54528373b792f4ac5361',
    'The shabad links knowing the state of one’s own heart and letting go of doubt with meeting the Guru.|In the refrain, remembrance and understanding through the Guru are linked with the quenching of an inner fire.',
    'शबद में गुरु से मिलने की बात अपने मन का हाल समझने और संदेह दूर होने से जुड़ी है।|रहाउ में परमात्मा की याद और गुरु से मिली समझ के साथ मन की आग बुझने की बात आती है।',
    'ਸ਼ਬਦ ਵਿਚ ਆਪਣੇ ਮਨ ਦਾ ਹਾਲ ਜਾਣਨ ਤੇ ਸ਼ੱਕ ਦੂਰ ਹੋਣ ਦਾ ਸਬੰਧ ਗੁਰੂ ਨੂੰ ਮਿਲਣ ਨਾਲ ਹੈ।|ਰਹਾਉ ਵਿਚ ਪਰਮਾਤਮਾ ਦੀ ਯਾਦ ਤੇ ਗੁਰੂ ਤੋਂ ਮਿਲੀ ਸੂਝ ਨਾਲ ਅੰਦਰ ਦੀ ਅੱਗ ਬੁਝਣ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।'],
  ['c42dd50dc47c845f4136a82ff31633d7b9b2f0c5e031ea597abc8ba1900d818a',
    'The speaker asks how a fish could ever find the full extent of its river. The refrain turns to remembrance in pain.|Later the speaker had thought the One far away, yet everything the speaker does is in that very presence. The distance is in the speaker’s perception.',
    'शबद की आवाज़ पूछती है कि मछली अपने दरिया का अंत कैसे पाए। रहाउ में दुख के समय परमात्मा की याद आती है।|आगे शबद में बोलने वाले ने परमात्मा को दूर समझा था। फिर जाना कि हर काम उसी की हाज़िरी में होता है। दूरी अपनी समझ में थी।',
    'ਸ਼ਬਦ ਵਿਚ ਬੋਲਣ ਵਾਲਾ ਪੁੱਛਦਾ ਹੈ ਕਿ ਮੱਛੀ ਆਪਣੇ ਦਰਿਆ ਦਾ ਅੰਤ ਕਿਵੇਂ ਪਾਵੇ। ਰਹਾਉ ਵਿਚ ਦੁੱਖ ਵੇਲੇ ਪਰਮਾਤਮਾ ਚੇਤੇ ਆਉਂਦਾ ਹੈ।|ਅੱਗੇ ਸ਼ਬਦ ਵਿਚ ਬੋਲਣ ਵਾਲੇ ਨੇ ਪਰਮਾਤਮਾ ਨੂੰ ਦੂਰ ਜਾਣਿਆ ਸੀ। ਫਿਰ ਸਮਝ ਆਈ ਕਿ ਹਰ ਕੰਮ ਉਸੇ ਦੀ ਹਜ਼ੂਰੀ ਵਿਚ ਹੁੰਦਾ ਹੈ। ਦੂਰੀ ਆਪਣੀ ਸਮਝ ਵਿਚ ਸੀ।'],
  ['144c58be8f98f87a48e9b11e4306f44fdaefd6b6a377ab8688cef1e4b1d512e4',
    'This shabad brings service into the middle of everyday life.|The image of a lamp connects insight with putting what we read into practice.',
    'यह शबद सेवा को रोज़मर्रा के जीवन के बीच लाता है।|दीपक की छवि समझ को पढ़ी हुई बात पर अमल करने से जोड़ती है।',
    'ਇਹ ਸ਼ਬਦ ਸੇਵਾ ਨੂੰ ਰੋਜ਼ ਦੇ ਜੀਵਨ ਦੇ ਵਿਚਕਾਰ ਲਿਆਉਂਦਾ ਹੈ।|ਦੀਵੇ ਦੀ ਮਿਸਾਲ ਸੂਝ ਨੂੰ ਪੜ੍ਹੀ ਹੋਈ ਗੱਲ ਤੇ ਅਮਲ ਕਰਨ ਨਾਲ ਜੋੜਦੀ ਹੈ।'],
  ['74e7704e4eeb17b40d95db2c7c16ff52b98916700f702f14ba512fd03c46440f',
    'Truthful conduct is given even more weight here than speaking about truth.|The surrounding lines ask whether pride can survive even a very generous gift.',
    'यहाँ सच की बात करने से भी ऊपर सच्चाई से जीने को रखा है।|आसपास की पंक्तियाँ पूछती हैं कि बड़े से बड़े दान के बाद भी क्या अभिमान बचा रह सकता है।',
    'ਇੱਥੇ ਸੱਚ ਦੀ ਗੱਲ ਕਰਨ ਤੋਂ ਵੀ ਉੱਪਰ ਸੱਚਾ ਆਚਰਨ ਰੱਖਿਆ ਹੈ।|ਨੇੜਲੀਆਂ ਪੰਕਤੀਆਂ ਪੁੱਛਦੀਆਂ ਹਨ ਕਿ ਵੱਡੇ ਦਾਨ ਮਗਰੋਂ ਵੀ ਕੀ ਅਹੰਕਾਰ ਰਹਿ ਸਕਦਾ ਹੈ।'],
  ['9bb4363d291115aeea0709349a2c82b562e6e02df852868b41d5ce8e3bd35280',
    'The One is addressed as a parent and giver shared by everyone.|The image of a shared parent makes it hard to place anyone outside the circle.',
    'यहाँ परमात्मा को सबके साझा माता पिता और दाता के रूप में पुकारा है।|एक ही परिवार की इस छवि में किसी को पराया ठहराना कठिन है।',
    'ਇੱਥੇ ਪਰਮਾਤਮਾ ਨੂੰ ਸਭ ਦੇ ਸਾਂਝੇ ਮਾਪੇ ਤੇ ਦਾਤੇ ਵਜੋਂ ਪੁਕਾਰਿਆ ਹੈ।|ਇਕੋ ਪਰਿਵਾਰ ਦੀ ਇਸ ਤਸਵੀਰ ਵਿਚ ਕਿਸੇ ਨੂੰ ਪਰਾਇਆ ਠਹਿਰਾਉਣਾ ਔਖਾ ਹੈ।'],
  ['043fb40accd77eb79c4c2cbe2236c93568ad73d9998e898382ef7a5715905e38',
    'The shabad recognises how quickly a restless mind can run in many directions.|Earlier lines invite us to take in the meaning of what we read.',
    'यह शबद मन की उस बेचैनी को पहचानता है जो उसे कई दिशाओं में दौड़ाती है।|पहले की पंक्तियाँ हम जो पढ़ते हैं उसका अर्थ मन में उतारने को बुलाती हैं।',
    'ਇਹ ਸ਼ਬਦ ਮਨ ਦੀ ਉਸ ਬੇਚੈਨੀ ਨੂੰ ਪਛਾਣਦਾ ਹੈ ਜੋ ਉਸ ਨੂੰ ਕਈ ਪਾਸੇ ਦੌੜਾਉਂਦੀ ਹੈ।|ਪਹਿਲੀਆਂ ਪੰਕਤੀਆਂ ਪੜ੍ਹੀ ਹੋਈ ਗੱਲ ਦਾ ਅਰਥ ਮਨ ਵਿਚ ਵਸਾਉਣ ਵੱਲ ਲੈ ਜਾਂਦੀਆਂ ਹਨ।'],
  ['1f3de4f5dae3025f8d19e178018b997be4f19f2d9bae25f296af9a8f4f43436e',
    'Drawing on the language of Islamic prayer, this verse pairs the mosque with mercy and the prayer mat with trust.|This picture of worship brings our treatment of other people into view.',
    'इस्लामी इबादत की इन छवियों में मस्जिद का संबंध दया से और जानमाज़ का भरोसे से है।|इबादत की यह छवि दूसरों से हमारे व्यवहार पर भी ध्यान लाती है।',
    'ਇਸਲਾਮੀ ਇਬਾਦਤ ਦੀਆਂ ਇਨ੍ਹਾਂ ਮਿਸਾਲਾਂ ਵਿਚ ਮਸਜਿਦ ਦਾ ਨਾਤਾ ਮਿਹਰ ਨਾਲ ਤੇ ਮੁਸੱਲੇ ਦਾ ਭਰੋਸੇ ਨਾਲ ਹੈ।|ਇਬਾਦਤ ਦੀ ਇਹ ਤਸਵੀਰ ਹੋਰਾਂ ਨਾਲ ਸਾਡੇ ਵਰਤਾਰੇ ਵੱਲ ਵੀ ਧਿਆਨ ਲਿਆਉਂਦੀ ਹੈ।'],
  ['6ccdb2a8e12fa58f6b11b7f9475b7d6d6fb7583de9f544cecf01cc2da782ea14',
    'The verse treats taking another person’s rightful share as a serious breach of trust.|The surrounding lines ask how our conduct measures up to our talk of goodness.',
    'दूसरे का हक़ लेने को यहाँ बहुत गंभीर बात माना गया है।|आसपास की पंक्तियाँ पूछती हैं कि हमारा आचरण भलाई की हमारी बातों से कितना मेल खाता है।',
    'ਦੂਜੇ ਦਾ ਹੱਕ ਲੈਣ ਨੂੰ ਇੱਥੇ ਬਹੁਤ ਗੰਭੀਰ ਗੱਲ ਮੰਨਿਆ ਹੈ।|ਨੇੜਲੀਆਂ ਪੰਕਤੀਆਂ ਪੁੱਛਦੀਆਂ ਹਨ ਕਿ ਸਾਡਾ ਵਰਤਾਰਾ ਭਲਾਈ ਦੀਆਂ ਸਾਡੀਆਂ ਗੱਲਾਂ ਨਾਲ ਕਿੰਨਾ ਮੇਲ ਖਾਂਦਾ ਹੈ।'],
  ['8d66dcce32e9f9e0c164a6a2a49e41dfbe4b6300ff89e86d25558092eaf9f1a0',
    'Forgiveness, gentleness and contentment appear together as things to practise.|The refrain asks about fear in the presence of the One, both at home and outside.',
    'क्षमा, कोमलता और संतोष यहाँ एक साथ अभ्यास की बातें हैं।|रहाउ की पंक्ति घर और बाहर परमात्मा की मौजूदगी में डर का सवाल उठाती है।',
    'ਖਿਮਾ, ਨਰਮੀ ਤੇ ਸੰਤੋਖ ਇੱਥੇ ਇਕੱਠੇ ਕਮਾਉਣ ਵਾਲੇ ਗੁਣ ਹਨ।|ਰਹਾਉ ਦੀ ਪੰਕਤੀ ਘਰ ਤੇ ਬਾਹਰ ਪਰਮਾਤਮਾ ਦੀ ਹਜ਼ੂਰੀ ਵਿਚ ਡਰ ਦਾ ਸਵਾਲ ਉਠਾਉਂਦੀ ਹੈ।'],
  ['888c6f2e5fbae10bfb2a96898860c6daa397b3345acfa3d8aa8664a0cc0ac824',
    'Closeness to the One opens the possibility of friendship with everyone in this shabad.|The shabad also questions the divisions we make between people of different standing.',
    'इस शबद में परमात्मा से जुड़ने पर सबसे दोस्ती की संभावना खुलती है।|यह शबद लोगों को ऊँचा नीचा मानकर बाँटने पर भी सवाल उठाता है।',
    'ਇਸ ਸ਼ਬਦ ਵਿਚ ਪਰਮਾਤਮਾ ਨਾਲ ਜੁੜ ਕੇ ਸਭ ਨਾਲ ਦੋਸਤੀ ਦਾ ਰਾਹ ਖੁੱਲ੍ਹਦਾ ਹੈ।|ਇਹ ਸ਼ਬਦ ਲੋਕਾਂ ਨੂੰ ਉੱਚਾ ਨੀਵਾਂ ਮੰਨ ਕੇ ਵੰਡਣ ਤੇ ਵੀ ਸਵਾਲ ਕਰਦਾ ਹੈ।'],
  ['f069006aae3f06f5976706195ec38114c2551f67a7e898649caff37b1d9685ae',
    'The refrain of Sukhmani connects rest for the mind with Naam.|The following lines turn to remembrance in the face of fear and obstacles.',
    'सुखमनी में रहाउ की पंक्ति मन के विश्राम को नाम से जोड़ती है।|अगली पंक्तियाँ डर और बाधाओं के बीच याद की ओर मुड़ती हैं।',
    'ਸੁਖਮਨੀ ਦੀ ਰਹਾਉ ਵਾਲੀ ਪੰਕਤੀ ਮਨ ਦੇ ਆਰਾਮ ਨੂੰ ਨਾਮ ਨਾਲ ਜੋੜਦੀ ਹੈ।|ਅਗਲੀਆਂ ਪੰਕਤੀਆਂ ਡਰ ਤੇ ਰੁਕਾਵਟਾਂ ਵਿਚ ਸਿਮਰਨ ਵੱਲ ਮੁੜਦੀਆਂ ਹਨ।'],
  ['e69db22d7035eb8da46fe073ae2abd78ca693d7abd0f8313a9feb5f934b1a5b0',
    'This pair of lines brings remembrance of Naam and honest conduct together.|The question about the highest dharam turns attention to how we live.',
    'इन दो पंक्तियों में नाम का सिमरन और साफ़ आचरण साथ आते हैं।|सबसे ऊँचे धर्म की बात ध्यान हमारे जीने के ढंग पर लाती है।',
    'ਇਨ੍ਹਾਂ ਦੋ ਪੰਕਤੀਆਂ ਵਿਚ ਨਾਮ ਦਾ ਸਿਮਰਨ ਤੇ ਸਾਫ਼ ਆਚਰਨ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ।|ਸਭ ਤੋਂ ਉੱਚੇ ਧਰਮ ਦੀ ਗੱਲ ਧਿਆਨ ਸਾਡੇ ਜੀਣ ਦੇ ਢੰਗ ਵੱਲ ਲਿਆਉਂਦੀ ਹੈ।'],
  ['ff372522fca72e77b9058115552d10a131818f387a5cdd323b2e5ba11878cb91',
    'The image of service here leaves the spotlight off the person serving.|The idea of nishkaam seva asks what happens when we let go of expecting praise.',
    'यहाँ सेवा करने वाला लोगों का ध्यान अपनी ओर नहीं खींचता।|निष्काम सेवा का विचार पूछता है कि तारीफ़ की उम्मीद छोड़ने पर क्या बदलता है।',
    'ਇੱਥੇ ਸੇਵਾ ਕਰਨ ਵਾਲਾ ਲੋਕਾਂ ਦਾ ਧਿਆਨ ਆਪਣੇ ਵੱਲ ਨਹੀਂ ਖਿੱਚਦਾ।|ਨਿਸ਼ਕਾਮ ਸੇਵਾ ਦਾ ਖ਼ਿਆਲ ਪੁੱਛਦਾ ਹੈ ਕਿ ਸਿਫ਼ਤ ਦੀ ਆਸ ਛੱਡਣ ਤੇ ਕੀ ਬਦਲਦਾ ਹੈ।'],
  ['b9757952dcc1bf6db1f0822f16e9d5ea4a1febe388ab4dc1814f261ce061323e',
    'The mind is invited to recognise the light at its own origin.|This invitation to recognise the One close by sits beside a warning about pride.',
    'यहाँ मन को अपने मूल में बसी ज्योति पहचानने का न्योता है।|परमात्मा को पास पहचानने के साथ अभिमान से सावधान रहने की बात भी है।',
    'ਇੱਥੇ ਮਨ ਨੂੰ ਆਪਣੇ ਮੂਲ ਵਿਚ ਵੱਸਦੀ ਜੋਤ ਪਛਾਣਨ ਦਾ ਸੱਦਾ ਹੈ।|ਪਰਮਾਤਮਾ ਨੂੰ ਨੇੜੇ ਜਾਣਨ ਦੇ ਨਾਲ ਹੰਕਾਰ ਤੋਂ ਸੁਚੇਤ ਰਹਿਣ ਦੀ ਗੱਲ ਵੀ ਹੈ।'],
  ['e849076a511167dae24ccb06b1af34a178438c81a0aba70889d14769009a2100',
    'The salok pictures self-importance as a lasting illness with its remedy hidden inside it.|The next line connects that spiritual remedy with grace and living by the Guru’s word.',
    'इस सलोक में अहंकार को लंबे रोग की तरह देखा है जिसकी दवा उसी में छिपी है।|अगली पंक्ति इस आध्यात्मिक उपाय को कृपा और गुरु की सीख पर चलने से जोड़ती है।',
    'ਇਸ ਸਲੋਕ ਵਿਚ ਹਉਮੈ ਨੂੰ ਲੰਮੇ ਰੋਗ ਵਾਂਗ ਵੇਖਿਆ ਹੈ ਜਿਸ ਦੀ ਦਵਾਈ ਉਸੇ ਵਿਚ ਲੁਕੀ ਹੈ।|ਅਗਲੀ ਪੰਕਤੀ ਇਸ ਆਤਮਕ ਇਲਾਜ ਨੂੰ ਮਿਹਰ ਤੇ ਗੁਰੂ ਦੇ ਸ਼ਬਦ ਤੇ ਚੱਲਣ ਨਾਲ ਜੋੜਦੀ ਹੈ।'],
  ['dda8386909594d8fb482d5f054f24dcb7ea426738d3c3bad520f4c171532e4f0',
    'The image of pain as medicine asks when we remember the Creator. It gives no reason to seek harm.|Comfort appears as an illness in this image when it makes us forget the Creator.',
    'दुख को दवा कहने की छवि पूछती है कि हम प्रभु को कब याद करते हैं। इससे दुख खोजने का कारण नहीं मिलता।|जब सुख में प्रभु की याद छूट जाती है तब इस छवि में सुख रोग बनता है।',
    'ਦੁੱਖ ਨੂੰ ਦਾਰੂ ਆਖਣ ਦੀ ਮਿਸਾਲ ਪੁੱਛਦੀ ਹੈ ਕਿ ਅਸੀਂ ਕਰਤਾਰ ਨੂੰ ਕਦੋਂ ਯਾਦ ਕਰਦੇ ਹਾਂ। ਇਸ ਤੋਂ ਦੁੱਖ ਲੱਭਣ ਦਾ ਕਾਰਨ ਨਹੀਂ ਮਿਲਦਾ।|ਜਦੋਂ ਸੁਖ ਵਿਚ ਕਰਤਾਰ ਦੀ ਯਾਦ ਛੁੱਟ ਜਾਵੇ ਤਾਂ ਇਸ ਮਿਸਾਲ ਵਿਚ ਸੁਖ ਰੋਗ ਬਣਦਾ ਹੈ।'],
  ['d2ec19fd19dc29df261c56c5b8c1d7a16e40be608c4bf9c5a6ad67891470e446',
    'A tall tree that offers little to others brings the value of humility into focus.|The bowed head in this salok can hide an intention to do harm.',
    'दूसरों के कम काम आने वाला ऊँचा पेड़ नम्रता का महत्व दिखाता है।|इस सलोक में झुका सिर भी नुकसान पहुँचाने की नीयत छिपा सकता है।',
    'ਦੂਜਿਆਂ ਦੇ ਘੱਟ ਕੰਮ ਆਉਣ ਵਾਲਾ ਉੱਚਾ ਰੁੱਖ ਨਿਮਰਤਾ ਦਾ ਮੁੱਲ ਦਿਖਾਉਂਦਾ ਹੈ।|ਇਸ ਸਲੋਕ ਵਿਚ ਝੁਕਿਆ ਸਿਰ ਵੀ ਨੁਕਸਾਨ ਕਰਨ ਦੀ ਨੀਅਤ ਲੁਕਾ ਸਕਦਾ ਹੈ।'],
  ['b5418c3815347cc61b6834e33226d1536886a65f90b33e6dca2bc02998ecf4f4',
    'The salok questions ideas about ritual pollution by pointing to life in grain and water.|The image of water helping things grow asks what it would mean to avoid every trace of life.',
    'यह सलोक अनाज और पानी में जीवन की ओर ध्यान दिलाकर सूतक के विचार पर सवाल उठाता है।|पानी से जीवन पनपने की छवि पूछती है कि जीवन के हर निशान से बचना कैसे होगा।',
    'ਇਹ ਸਲੋਕ ਅੰਨ ਤੇ ਪਾਣੀ ਵਿਚ ਜੀਵਨ ਵੱਲ ਧਿਆਨ ਦਿਵਾ ਕੇ ਸੂਤਕ ਦੇ ਖ਼ਿਆਲ ਤੇ ਸਵਾਲ ਕਰਦਾ ਹੈ।|ਪਾਣੀ ਨਾਲ ਜੀਵਨ ਵਧਣ ਦੀ ਮਿਸਾਲ ਪੁੱਛਦੀ ਹੈ ਕਿ ਜੀਵਨ ਦੇ ਹਰ ਨਿਸ਼ਾਨ ਤੋਂ ਕਿਵੇਂ ਬਚਾਂਗੇ।'],
  ['b16d287a91f94e883c6aa736174b41f383854e6c9c10f61cadb9a73ee2fb2721',
    'The salok challenges contempt for women by pointing out that even kings are born of women.|The images of friendship and family ask us to recognise how deeply we depend on each other.',
    'यह सलोक याद दिलाता है कि राजा भी स्त्री से जन्म लेते हैं, फिर उसे नीचा क्यों कहें।|दोस्ती और परिवार की छवियाँ दिखाती हैं कि हम एक दूसरे पर कितने निर्भर हैं।',
    'ਇਹ ਸਲੋਕ ਯਾਦ ਦਿਵਾਉਂਦਾ ਹੈ ਕਿ ਰਾਜੇ ਵੀ ਇਸਤਰੀ ਤੋਂ ਜੰਮਦੇ ਹਨ, ਫਿਰ ਉਸ ਨੂੰ ਮੰਦਾ ਕਿਉਂ ਆਖੀਏ।|ਦੋਸਤੀ ਤੇ ਪਰਿਵਾਰ ਦੀਆਂ ਮਿਸਾਲਾਂ ਦਿਖਾਉਂਦੀਆਂ ਹਨ ਕਿ ਸਾਨੂੰ ਇਕ ਦੂਜੇ ਦੀ ਕਿੰਨੀ ਲੋੜ ਹੈ।'],
  ['a54c39a7a6be3aed94487607f6b46ebdd9df57bb0d198d01fce93ec751a2dd16',
    'The image of liberation here includes laughter, play, clothes and meals.|The opening line connects this ordinary day with the true Guru.',
    'यहाँ मुक्ति की छवि में हँसना, खेलना, पहनना और खाना भी शामिल हैं।|शुरू की पंक्ति इस रोज़मर्रा के जीवन को सतगुरु से जोड़ती है।',
    'ਇੱਥੇ ਮੁਕਤੀ ਦੀ ਤਸਵੀਰ ਵਿਚ ਹੱਸਣਾ, ਖੇਡਣਾ, ਪਹਿਨਣਾ ਤੇ ਖਾਣਾ ਵੀ ਹਨ।|ਸ਼ੁਰੂ ਦੀ ਪੰਕਤੀ ਇਸ ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਨੂੰ ਸਤਿਗੁਰੂ ਨਾਲ ਜੋੜਦੀ ਹੈ।'],
  ['459bf08b8eded436f3b1deeb3652e614efb69209c81a01617facb76006f0b840',
    'The shabad pictures a steady mind through both sorrow and joy.|Honour and humiliation both appear here. Finding steadiness can take time.',
    'इस शबद में दुख और सुख के बीच मन की स्थिरता की छवि है।|मान और अपमान दोनों की बात आती है। मन को सँभलने में समय लग सकता है।',
    'ਇਸ ਸ਼ਬਦ ਵਿਚ ਦੁੱਖ ਤੇ ਸੁਖ ਦੇ ਵਿਚਕਾਰ ਮਨ ਦੇ ਟਿਕਾਅ ਦੀ ਤਸਵੀਰ ਹੈ।|ਮਾਣ ਤੇ ਅਪਮਾਨ ਦੋਵਾਂ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ। ਮਨ ਨੂੰ ਸੰਭਲਣ ਵਿਚ ਸਮਾਂ ਲੱਗ ਸਕਦਾ ਹੈ।'],
  ['1f252a8dbd7d4ddb2ee0e6cefdb521690a7879b9faf34888c287fd7dbae7f6b8',
    'Anand Sahib speaks to the mind as a companion and invites it to stay close to the One.|The lines follow a moment of joy in meeting the true Guru.',
    'आनंद साहिब में मन को साथी मानकर परमात्मा के पास रहने का न्योता है।|इससे पहले सतगुरु से मिलने के आनंद की बात है।',
    'ਅਨੰਦ ਸਾਹਿਬ ਵਿਚ ਮਨ ਨੂੰ ਸਾਥੀ ਮੰਨ ਕੇ ਪਰਮਾਤਮਾ ਦੇ ਨੇੜੇ ਰਹਿਣ ਦਾ ਸੱਦਾ ਹੈ।|ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਸਤਿਗੁਰੂ ਨੂੰ ਮਿਲਣ ਦੇ ਅਨੰਦ ਦੀ ਗੱਲ ਹੈ।'],
  ['c3554b1855c53478c55af54c6af6cf8d3e6bc8f038f1f7fe2016e283933c1433',
    'The salok pictures people weeping for many different reasons. Sorrow has company here.|After recognising sorrow across the world, the salok turns towards Naam.',
    'इस सलोक में लोग अलग अलग कारणों से रोते हैं। यहाँ दुख में भी साथ है।|संसार भर का दुख पहचानने के बाद सलोक नाम की ओर मुड़ता है।',
    'ਇਸ ਸਲੋਕ ਵਿਚ ਲੋਕ ਵੱਖ ਵੱਖ ਕਾਰਨਾਂ ਕਰਕੇ ਰੋਂਦੇ ਹਨ। ਇੱਥੇ ਦੁੱਖ ਵਿਚ ਵੀ ਸਾਥ ਹੈ।|ਸਾਰੇ ਜਗ ਦਾ ਦੁੱਖ ਪਛਾਣ ਕੇ ਸਲੋਕ ਨਾਮ ਵੱਲ ਮੁੜਦਾ ਹੈ।'],
  ['222fd104cf148142718aba469934d8e8766009c088f7ca97bb586fbab949f4e6',
    'The refrain challenges caste pride. Many vessels take shape from the same clay.|The image of bodies made from the same elements questions claims of superiority by birth.',
    'रहाउ की पंक्ति जाति के घमंड पर सवाल उठाती है। एक ही मिट्टी से कई बर्तन बनते हैं।|एक जैसे तत्वों से बने शरीर की छवि जन्म से ऊँचे होने के दावे को चुनौती देती है।',
    'ਰਹਾਉ ਦੀ ਪੰਕਤੀ ਜਾਤ ਦੇ ਮਾਣ ਤੇ ਸਵਾਲ ਕਰਦੀ ਹੈ। ਇਕੋ ਮਿੱਟੀ ਤੋਂ ਕਈ ਭਾਂਡੇ ਬਣਦੇ ਹਨ।|ਇਕੋ ਤੱਤਾਂ ਤੋਂ ਬਣੇ ਸਰੀਰ ਦੀ ਮਿਸਾਲ ਜਨਮ ਤੋਂ ਉੱਚੇ ਹੋਣ ਦੇ ਦਾਅਵੇ ਨੂੰ ਚੁਣੌਤੀ ਦਿੰਦੀ ਹੈ।'],
  ['082ca758f3b5bb1329f4d0155aee8729717e6892de7e0909ffcf611ed177b7a8',
    'The salok brings earning through work and sharing with our own hands together.|The measure used here turns from religious titles to what we do with our work and earnings.',
    'इस सलोक में मेहनत से कमाना और अपने हाथ से बाँटना साथ आते हैं।|यहाँ ध्यान धार्मिक उपाधियों से हटकर मेहनत और कमाई के इस्तेमाल पर आता है।',
    'ਇਸ ਸਲੋਕ ਵਿਚ ਕਿਰਤ ਨਾਲ ਕਮਾਉਣਾ ਤੇ ਆਪਣੇ ਹੱਥੋਂ ਵੰਡਣਾ ਇਕੱਠੇ ਆਉਂਦੇ ਹਨ।|ਇੱਥੇ ਧਿਆਨ ਧਾਰਮਿਕ ਖ਼ਿਤਾਬਾਂ ਤੋਂ ਹਟ ਕੇ ਕਿਰਤ ਤੇ ਕਮਾਈ ਦੀ ਵਰਤੋਂ ਵੱਲ ਆਉਂਦਾ ਹੈ।'],
  ['4753b1011607c6fb5f267df2af7492de6fdc224bea265cec533fb5cf174baf20',
    'The salok rebukes quarrelling over meat while neglecting spiritual understanding and contemplation.|The salok challenges those who make a show of abstaining from meat yet mistreat others. This criticism does not by itself decide a dietary discipline.',
    'सलोक में मांस पर झगड़ते हुए ज्ञान और ध्यान भुला देने पर सवाल उठता है।|सलोक उन लोगों की आलोचना करता है जो मांस छोड़ने का दिखावा करते हैं और दूसरों पर ज़ुल्म ढाते हैं। सिर्फ़ इस आलोचना से खाने का कोई नियम तय नहीं होता।',
    'ਸਲੋਕ ਵਿਚ ਮਾਸ ਪਿੱਛੇ ਝਗੜਦਿਆਂ ਗਿਆਨ ਤੇ ਧਿਆਨ ਭੁਲਾ ਦੇਣ ’ਤੇ ਸਵਾਲ ਉੱਠਦਾ ਹੈ।|ਸਲੋਕ ਵਿਚ ਉਨ੍ਹਾਂ ਲੋਕਾਂ ਨੂੰ ਸਵਾਲ ਹੈ ਜੋ ਮਾਸ ਛੱਡਣ ਦਾ ਵਿਖਾਵਾ ਕਰਦੇ ਹਨ ਪਰ ਦੂਜਿਆਂ ’ਤੇ ਜ਼ੁਲਮ ਕਰਦੇ ਹਨ। ਇਕੱਲੀ ਇਸ ਗੱਲ ਤੋਂ ਖਾਣ ਦਾ ਕੋਈ ਨੇਮ ਤੈਅ ਨਹੀਂ ਹੁੰਦਾ।'],
  ['6c36824e6038c1a40441fd82531d46beb9636b737f396e5cd9d378330a22ccf8',
    'The refrain links time in good company with letting go of hostility.|The speaker sees the One in everyone and no longer regards anyone as a stranger.',
    'रहाउ की पंक्ति भली संगत को बैर छोड़ने से जोड़ती है।|यहाँ सबमें एक परमात्मा दिखता है और कोई पराया नहीं लगता।',
    'ਰਹਾਉ ਦੀ ਪੰਕਤੀ ਚੰਗੀ ਸੰਗਤ ਨੂੰ ਵੈਰ ਛੱਡਣ ਨਾਲ ਜੋੜਦੀ ਹੈ।|ਇੱਥੇ ਸਭ ਵਿਚ ਇਕ ਪਰਮਾਤਮਾ ਦਿਸਦਾ ਹੈ ਤੇ ਕੋਈ ਪਰਾਇਆ ਨਹੀਂ ਲੱਗਦਾ।'],
  ['1b319770b5d9291d6c503f88bfd17fe8eb388b8bc83fe245da8ae4b786d7acc2',
    'The image of the whole world coming from one light challenges judgments based on birth.|The refrain invites us to recognise the Creator within creation.',
    'एक रोशनी से सारे जगत की छवि जन्म के आधार पर किए भेद पर सवाल उठाती है।|रहाउ की पंक्ति सृष्टि में रचने वाले को पहचानने का न्योता देती है।',
    'ਇਕ ਨੂਰ ਤੋਂ ਸਾਰੇ ਜਗ ਦੀ ਤਸਵੀਰ ਜਨਮ ਦੇ ਆਧਾਰ ਤੇ ਕੀਤੇ ਭੇਦ ਉੱਤੇ ਸਵਾਲ ਕਰਦੀ ਹੈ।|ਰਹਾਉ ਦੀ ਪੰਕਤੀ ਰਚਨਾ ਵਿਚ ਰਚਨਹਾਰ ਨੂੰ ਪਛਾਣਨ ਦਾ ਸੱਦਾ ਦਿੰਦੀ ਹੈ।'],
  ['306f90c6bd51a706c78bb1a6661a7fdb050ca55ba944f0db40bafa2c33396cd9',
    'The salok turns our attention back to our own conduct before we look for someone else’s faults.|The invitation to look inward can change the way we approach a disagreement.',
    'यह सलोक दूसरों की कमी ढूँढ़ने से पहले ध्यान अपने व्यवहार पर लौटाता है।|अपने भीतर देखने का यह न्योता मतभेद के समय हमारा ढंग बदल सकता है।',
    'ਇਹ ਸਲੋਕ ਦੂਜਿਆਂ ਦੇ ਨੁਕਸ ਲੱਭਣ ਤੋਂ ਪਹਿਲਾਂ ਧਿਆਨ ਆਪਣੇ ਵਰਤਾਰੇ ਵੱਲ ਮੋੜਦਾ ਹੈ।|ਆਪਣੇ ਅੰਦਰ ਝਾਤੀ ਮਾਰਨ ਦਾ ਇਹ ਸੱਦਾ ਮਤਭੇਦ ਵੇਲੇ ਸਾਡਾ ਢੰਗ ਬਦਲ ਸਕਦਾ ਹੈ।'],
  ['51f1a17a287c61604afcc528c411359d471ae0ed4618a79e8420b0b26e53bf07',
    'The salok pairs responding to harm with goodness and letting go of the anger we carry.|A refusal to retaliate can go together with protecting yourself from further harm.',
    'इस सलोक में बुराई के जवाब में भलाई और मन का गुस्सा छोड़ना साथ आते हैं।|बदला लेने से बचते हुए भी अपनी सुरक्षा का ध्यान रखा जा सकता है।',
    'ਇਸ ਸਲੋਕ ਵਿਚ ਬੁਰੇ ਦਾ ਭਲਾ ਕਰਨ ਤੇ ਮਨ ਦਾ ਗੁੱਸਾ ਛੱਡਣ ਦੀ ਗੱਲ ਇਕੱਠੀ ਆਉਂਦੀ ਹੈ।|ਬਦਲਾ ਲੈਣ ਤੋਂ ਬਚਦਿਆਂ ਵੀ ਆਪਣੀ ਸੁਰੱਖਿਆ ਦਾ ਧਿਆਨ ਰੱਖਿਆ ਜਾ ਸਕਦਾ ਹੈ।'],
  ['85efdc5ecf4f2683221fb2e549356e8b270d22c71f1117dac4de5022b5dcb970',
    'The lines picture courage that resists intimidation and avoids frightening others.|There are two sides to the image, our own freedom from fear and the safety of other people.',
    'इन पंक्तियों में ऐसा साहस है जो धमकी से दबता नहीं और दूसरों को डराता भी नहीं।|इस छवि के दो पहलू हैं, डर से अपनी आज़ादी और दूसरों की सुरक्षा।',
    'ਇਨ੍ਹਾਂ ਪੰਕਤੀਆਂ ਵਿਚ ਅਜਿਹੀ ਹਿੰਮਤ ਹੈ ਜੋ ਧਮਕੀ ਤੋਂ ਦਬਦੀ ਨਹੀਂ ਤੇ ਦੂਜਿਆਂ ਨੂੰ ਡਰਾਉਂਦੀ ਵੀ ਨਹੀਂ।|ਇਸ ਤਸਵੀਰ ਦੇ ਦੋ ਪਾਸੇ ਹਨ, ਡਰ ਤੋਂ ਆਪਣੀ ਆਜ਼ਾਦੀ ਤੇ ਹੋਰਾਂ ਦੀ ਸੁਰੱਖਿਆ।'],
  ['ea557706524db1abda6380cdfdd826ec99a9c34279e6bfad12e3acad6f67062c',
    'The salok recognises that none of us stays here forever.|This shared limit on our time can make room for tenderness when someone is grieving.',
    'यह सलोक याद दिलाता है कि हममें से कोई यहाँ हमेशा के लिए नहीं रहता।|हम सबका समय सीमित है। यह बात दुख में एक दूसरे के साथ नरमी की जगह बना सकती है।',
    'ਇਹ ਸਲੋਕ ਯਾਦ ਦਿਵਾਉਂਦਾ ਹੈ ਕਿ ਸਾਡੇ ਵਿਚੋਂ ਕੋਈ ਵੀ ਇੱਥੇ ਸਦਾ ਲਈ ਨਹੀਂ ਰਹਿੰਦਾ।|ਸਾਡਾ ਸਭ ਦਾ ਸਮਾਂ ਸੀਮਤ ਹੈ। ਇਹ ਗੱਲ ਦੁੱਖ ਵਿਚ ਇਕ ਦੂਜੇ ਨਾਲ ਨਰਮੀ ਲਈ ਥਾਂ ਬਣਾ ਸਕਦੀ ਹੈ।'],
  ['6253eb0f6d9207604dcf73353a42259df10eeb2837767a42547c64e9602df042',
    'The salok holds together the beginning of a life and its passing.|The surrounding saloks connect our limited time with praise and letting go of what binds us.',
    'यह सलोक जीवन की शुरुआत और उसके बीत जाने को साथ रखता है।|आसपास के सलोक हमारे सीमित समय को प्रभु की महिमा और बंधन छोड़ने से जोड़ते हैं।',
    'ਇਹ ਸਲੋਕ ਜੀਵਨ ਦੇ ਸ਼ੁਰੂ ਹੋਣ ਤੇ ਬੀਤ ਜਾਣ ਨੂੰ ਇਕੱਠੇ ਰੱਖਦਾ ਹੈ।|ਨੇੜਲੇ ਸਲੋਕ ਸਾਡੇ ਸੀਮਤ ਸਮੇਂ ਨੂੰ ਪ੍ਰਭੂ ਦੀ ਸਿਫ਼ਤ ਤੇ ਬੰਧਨ ਛੱਡਣ ਨਾਲ ਜੋੜਦੇ ਹਨ।']
];

const observations=new Map(entries.map(([key,en,hi,pa])=>[key,{en,hi,pa}]));

// Supplemental readings for primary-text spans without an indexed focus
// note. Retrieval and ranking happen before this lookup. A reading applies
// only to the listed lines, and only if the entire ordered passage, IDs,
// author and selected original match. The checksum covers neighbouring
// ideas used in the explanation, even in compositions spanning several Angs.
type Reading={lines:string[];checksum:string;en:string;hi:string;pa:string};
const readings:Reading[]=[
  {
    // Japji, pauri 3. The two perceptions are voices in praise of the One.
    lines:['jp.023','jp.024'],
    checksum:'b26cca72f9ba6a892e0577979e4c1b25c94df1f3131d5016d0eccf200f8f05b6',
    en:'Among many voices praising the One, one sings of apparent distance, another of immediate presence.|Even all those voices together cannot exhaust what may be said. The pauri goes on to the Giver and Hukam.',
    hi:'एक परमात्मा की महिमा गाने वालों में किसी को वे दूर दिखते हैं, किसी को बिल्कुल पास।|इतनी आवाज़ें मिलकर भी उनकी महिमा का अंत नहीं पा सकतीं। आगे दाता और हुकम की बात आती है।',
    pa:'ਇਕ ਦੀ ਸਿਫ਼ਤ ਗਾਉਂਦਿਆਂ ਕਿਸੇ ਨੂੰ ਉਹ ਦੂਰ ਜਾਪਦਾ ਹੈ ਤੇ ਕਿਸੇ ਨੂੰ ਐਨ ਹਾਜ਼ਰ।|ਸਭ ਰਲ ਕੇ ਵੀ ਸਿਫ਼ਤ ਦਾ ਅੰਤ ਨਹੀਂ ਪਾ ਸਕਦੇ। ਅੱਗੇ ਗੱਲ ਦਾਤੇ ਤੇ ਹੁਕਮ ਵੱਲ ਮੁੜਦੀ ਹੈ।'
  },{
    lines:['sg.12.Y2GA','sg.12.4RGG'],
    checksum:'81313b5b01b3ad2704ca67787d2ef3df224671a0ac8e7495bfa46f6951816aae',
    en:'Human life is presented as an opportunity to meet the One, with Naam and the company of the devoted.|The voice urging us to prepare also admits falling short and seeks shelter.',
    hi:'मनुष्य जीवन को प्रभु से मिलन का अवसर बताया है। साथ में नाम और साध संगत की बात आती है।|जो स्वर तैयारी के लिए पुकारता है वही अपनी कमी मानकर प्रभु की शरण माँगता है।',
    pa:'ਮਨੁੱਖਾ ਜਨਮ ਨੂੰ ਗੋਬਿੰਦ ਨਾਲ ਮਿਲਣ ਦਾ ਮੌਕਾ ਦੱਸਿਆ ਹੈ। ਨਾਲ ਹੀ ਸਾਧ ਸੰਗਤ ਤੇ ਨਾਮ ਦੀ ਗੱਲ ਆਉਂਦੀ ਹੈ।|ਜਿਹੜੀ ਆਵਾਜ਼ ਤਿਆਰੀ ਲਈ ਕਹਿੰਦੀ ਹੈ, ਉਹੀ ਆਪਣੀ ਘਾਟ ਮੰਨ ਕੇ ਸ਼ਰਨ ਮੰਗਦੀ ਹੈ।'
  },{
    lines:['sg.268.FEQR','sg.268.UCHK'],
    checksum:'d06235fa9ee241b35777b3aad08132d3f0df60bd49b6ff694f8fcf0a4ce229ec',
    en:'Someone sets ten gifts aside, losing trust over one thing withheld.|This part of Sukhmani Sahib turns attention back to the Giver and to accepting Hukam.',
    hi:'दस चीज़ें पाकर उन्हें भुला देने और एक के न मिलने से भरोसा खो देने की तस्वीर है।|सुखमनी साहिब का यह अंश ध्यान फिर दाता और उनका हुकम मानने की ओर ले जाता है।',
    pa:'ਦਸ ਚੀਜ਼ਾਂ ਲੈ ਕੇ ਪਿੱਛੇ ਪਾ ਦਿੱਤੀਆਂ ਤੇ ਇਕ ਨਾ ਮਿਲਣ ਕਾਰਨ ਭਰੋਸਾ ਗੁਆ ਲਿਆ।|ਸੁਖਮਨੀ ਸਾਹਿਬ ਦਾ ਇਹ ਹਿੱਸਾ ਧਿਆਨ ਫੇਰ ਦਾਤੇ ਵੱਲ ਤੇ ਉਹਦਾ ਹੁਕਮ ਮੰਨਣ ਵੱਲ ਲੈ ਜਾਂਦਾ ਹੈ।'
  },{
    lines:['sg.473.04GR'],
    checksum:'e4296174a9c2f63a43842d863983d2ccc15bc0ea09ecf1698186e50366bb665a',
    en:'Harsh speech leaves its bitterness in the body and mind of the one who speaks.|The salok follows what happens to the speaker, even to how that person is known.',
    hi:'रूखा बोलने से बोलने वाले का अपना तन और मन भी रूखा हो जाता है।|सलोक में आगे बात आती है कि ऐसी बोली से बोलने वाले की कैसी पहचान बनती है।',
    pa:'ਫਿੱਕਾ ਬੋਲਿਆਂ ਆਪਣਾ ਤਨ ਤੇ ਮਨ ਵੀ ਫਿੱਕਾ ਪੈ ਜਾਂਦਾ ਹੈ।|ਅੱਗੇ ਸਲੋਕ ਵਿਚ ਗੱਲ ਤੁਰਦੀ ਹੈ ਕਿ ਅਜਿਹੀ ਬੋਲੀ ਨਾਲ ਬੋਲਣ ਵਾਲੇ ਦੀ ਕਿਹੋ ਜਿਹੀ ਪਛਾਣ ਬਣਦੀ ਹੈ।'
  },{
    lines:['sg.522.4CBS','sg.522.TG07'],
    checksum:'0ac59931b390278aac0198b7a24b2704f0e7cd82a9aea398183d0f83080b1e2a',
    en:'This salok puts effort and the joy of working alongside remembrance of the Divine.|The lifting of worry is linked to meeting the One in remembrance. No particular worldly result is guaranteed.',
    hi:'इस सलोक में मेहनत और काम के सुख के साथ प्रभु का ध्यान जुड़ा है।|चिंता उतरने की बात प्रभु के ध्यान और मिलन से जुड़ती है। किसी ख़ास नतीजे का वादा नहीं है।',
    pa:'ਇਸ ਸਲੋਕ ਵਿਚ ਉੱਦਮ ਤੇ ਕਿਰਤ ਦੇ ਸੁਖ ਨਾਲ ਪ੍ਰਭੂ ਦਾ ਧਿਆਨ ਜੁੜਿਆ ਹੈ।|ਚਿੰਤਾ ਲਹਿਣ ਦੀ ਗੱਲ ਪ੍ਰਭੂ ਨੂੰ ਧਿਆਉਣ ਤੇ ਮਿਲਣ ਨਾਲ ਜੁੜਦੀ ਹੈ। ਕਿਸੇ ਖ਼ਾਸ ਨਤੀਜੇ ਦਾ ਵਾਅਦਾ ਨਹੀਂ।'
  },{
    // The paired closing saloks address the preciousness of every heart.
    lines:['sg.1384.NX2C','sg.1384.0UJD','sg.1384.P9ZH','sg.1384.0N6X'],
    checksum:'64f88a4d136922ce448c978cc3c40847d8ea347f11654a1b05e665c7f92c3593',
    en:'With the true Master in everyone, every heart is pictured as a priceless jewel.|Longing for the Divine Beloved is linked to taking care not to wound another heart. This is not a promise of human affection.',
    hi:'सबमें सच्चे मालिक की मौजूदगी के साथ हर दिल को अनमोल रत्न की तरह देखा गया है।|प्रभु से मिलन की चाह को किसी का दिल न दुखाने से जोड़ा है। यह किसी इंसान का प्रेम पाने का वादा नहीं है।',
    pa:'ਸਭ ਵਿਚ ਸੱਚਾ ਮਾਲਕ ਹੈ ਤੇ ਹਰ ਦਿਲ ਅਣਮੁੱਲੇ ਮਾਣਕ ਵਰਗਾ ਹੈ।|ਰੱਬੀ ਪਿਆਰੇ ਦੀ ਤਾਂਘ ਨੂੰ ਕਿਸੇ ਦਾ ਦਿਲ ਨਾ ਦੁਖਾਉਣ ਨਾਲ ਜੋੜਿਆ ਹੈ। ਇਹ ਕਿਸੇ ਮਨੁੱਖ ਦਾ ਪਿਆਰ ਮਿਲਣ ਦਾ ਵਾਅਦਾ ਨਹੀਂ।'
  },
  {
    // The two appearances of the rainbird in one stanza.
    lines:['sg.454.4M1D','sg.454.2131'],
    checksum:'b2ee9ac0005b9b66ef3ca7e8e23281894e3ad13c78720e99b9b3b59c05708e82',
    en:'The rainbird’s plea for a drop pictures longing for the One who sustains life.|In this stanza the Divine is dearer than treasure and even the closest ties.',
    hi:'जैसे चातक एक बूँद के लिए पुकारता है, वैसे ही मन जीवन देने वाले प्रभु के लिए तरसता है।|इस पद में प्रभु धन और सबसे क़रीबी रिश्तों से भी प्यारे हैं।',
    pa:'ਜਿਵੇਂ ਪਪੀਹਾ ਇਕ ਬੂੰਦ ਲਈ ਕੂਕਦਾ ਹੈ, ਤਿਵੇਂ ਮਨ ਜੀਵਨ ਦੇਣ ਵਾਲੇ ਪ੍ਰਭੂ ਲਈ ਤਰਸਦਾ ਹੈ।|ਇਸ ਬੰਦ ਵਿਚ ਪ੍ਰਭੂ ਧਨ ਤੇ ਨੇੜਲੇ ਰਿਸ਼ਤਿਆਂ ਤੋਂ ਵੀ ਪਿਆਰੇ ਹਨ।'
  },{
    // Anand Sahib, pauri 33. Har is the subject throughout this image.
    lines:['sg.921.H0V6','sg.921.8RG4','sg.921.Y8HW','sg.921.D4YY'],
    checksum:'3533c30eff312902e94c78cf122369ea1dc82d85a4bd337771ff4eac204bc833',
    en:'In this part of Anand Sahib, Har, the giver of life, is pictured as both mother and father.|The speaker addresses the body and returns to the image of divine light within it.',
    hi:'आनंद साहिब की इस पौड़ी में जीवन देने वाले प्रभु ही माता और पिता दोनों हैं।|यहाँ अपने शरीर से बात करते हुए उसके भीतर की दिव्य ज्योति पर ध्यान लौटता है।',
    pa:'ਅਨੰਦ ਸਾਹਿਬ ਦੀ ਇਸ ਪਉੜੀ ਵਿਚ ਜੀਵਨ ਦੇਣ ਵਾਲੇ ਪ੍ਰਭੂ ਹੀ ਮਾਂ ਤੇ ਪਿਤਾ ਦੋਵੇਂ ਹਨ।|ਇੱਥੇ ਆਪਣੇ ਸਰੀਰ ਨਾਲ ਗੱਲ ਕਰਦਿਆਂ ਧਿਆਨ ਮੁੜ ਉਹਦੇ ਅੰਦਰਲੀ ਰੱਬੀ ਜੋਤ ਵੱਲ ਜਾਂਦਾ ਹੈ।'
  },{
    // The opening pair of stanzas moves from sustenance to nearness.
    lines:['sg.1042.3DSQ','sg.1042.2VTS','sg.1042.QKKP','sg.1042.AA21','sg.1042.LTTL'],
    checksum:'77728e944d1ce52cdbdd2c0aa2eb59890d1c581b7269a8aa76f039f08552e8b1',
    en:'Here all living beings depend on the Creator for their sustenance.|With the One present in every heart, the shabad asks who can be called near or far.',
    hi:'यहाँ सभी जीव अपने पालन के लिए सृष्टिकर्ता पर निर्भर हैं।|शबद में सवाल है कि जब प्रभु हर हृदय में हैं तो किसे पास और किसे दूर कहें।',
    pa:'ਇੱਥੇ ਸਾਰੇ ਜੀਅ ਰਿਜ਼ਕ ਲਈ ਸਿਰਜਣਹਾਰ ਦੇ ਆਸਰੇ ਹਨ।|ਸ਼ਬਦ ਵਿਚ ਸਵਾਲ ਹੈ ਕਿ ਜਦੋਂ ਪ੍ਰਭੂ ਹਰ ਹਿਰਦੇ ਵਿਚ ਹਨ ਤਾਂ ਕਿਸ ਨੂੰ ਨੇੜੇ ਤੇ ਕਿਸ ਨੂੰ ਦੂਰ ਆਖੀਏ।'
  },{
    // Only the first Kaliaan shabad in this source group.
    lines:['sg.1321.BS5K','sg.1321.W3DF'],
    checksum:'29861968a340675ad284f64a84b41f4d98a7978db05d1a3464115424d2364aeb',
    en:'Other water cannot replace the one drop the rainbird seeks. The image expresses longing for the Divine.|The stanza connects contentment with meeting the Beloved.',
    hi:'चातक जिस बूँद को तरसता है उसकी जगह कोई और जल नहीं ले सकता। इस छवि में प्रभु से मिलने की लालसा है।|इस पद में प्रियतम से मिलकर ही मन को संतोष मिलता है।',
    pa:'ਪਪੀਹਾ ਜਿਸ ਬੂੰਦ ਨੂੰ ਤਰਸਦਾ ਹੈ ਉਹਦੀ ਥਾਂ ਹੋਰ ਪਾਣੀ ਨਹੀਂ ਲੈ ਸਕਦਾ। ਇਸ ਤਸਵੀਰ ਵਿਚ ਪ੍ਰਭੂ ਨੂੰ ਮਿਲਣ ਦੀ ਤਾਂਘ ਹੈ।|ਇਸ ਬੰਦ ਵਿਚ ਸੰਤੋਖ ਦਾ ਨਾਤਾ ਪਿਆਰੇ ਦੇ ਮਿਲਾਪ ਨਾਲ ਹੈ।'
  },{
    // Phunhe, stanza 11.
    lines:['sg.1362.CU05','sg.1362.VL3E','sg.1362.4PPT','sg.1362.E4PL'],
    checksum:'6a91a6149a10a0e1dda014e37b39c1656ee3097edb38a9f8af14582483741da2',
    en:'The rainbird searches forest after forest for one drop. Its thirst mirrors a devotee’s longing for Naam.|The stanza begins with the desire to be with the One on whom life depends.',
    hi:'चातक एक बूँद के लिए वन वन भटकता है। भक्त भी इसी तरह प्रभु के नाम के लिए तरसता है।|पद के शुरू में उस प्रियतम की चाह है जिससे प्राण जुड़े हैं।',
    pa:'ਪਪੀਹਾ ਇਕ ਬੂੰਦ ਲਈ ਜੰਗਲ ਜੰਗਲ ਭਟਕਦਾ ਹੈ। ਉਹਦੀ ਪਿਆਸ ਵਿਚ ਭਗਤ ਦੀ ਨਾਮ ਲਈ ਤਾਂਘ ਝਲਕਦੀ ਹੈ।|ਬੰਦ ਦੇ ਸ਼ੁਰੂ ਵਿਚ ਉਸ ਸੱਜਣ ਦੀ ਚਾਹ ਹੈ ਜਿਸ ਨਾਲ ਜਿੰਦ ਜੁੜੀ ਹੈ।'
  },{
    lines:['sg.1366.DZ5Q','sg.1366.6RBK'],
    checksum:'5721e95549350faaa60fda1a59935b6695e1ba893c7adae7d97d088bea2be6d3',
    en:'Kabir pictures someone proud of a tall house. One day that person will lie in the earth with grass growing above.|The shift from looking up to lying low calls that pride into question.',
    hi:'कबीर जी के सलोक में जिसे अपने ऊँचे घर का अभिमान है वही एक दिन धरती पर लेटेगा और ऊपर घास उगेगी।|घर की ऊँचाई से धरती तक नज़र लाकर सलोक उस अभिमान पर सवाल उठाता है।',
    pa:'ਕਬੀਰ ਜੀ ਦੇ ਸਲੋਕ ਵਿਚ ਜਿਸ ਨੂੰ ਆਪਣੇ ਉੱਚੇ ਘਰ ਦਾ ਮਾਣ ਹੈ ਉਹੀ ਇਕ ਦਿਨ ਧਰਤੀ ਉੱਤੇ ਪਏਗਾ ਤੇ ਉੱਤੇ ਘਾਹ ਉੱਗੇਗਾ।|ਘਰ ਦੀ ਉਚਾਈ ਤੋਂ ਧਰਤੀ ਤੱਕ ਨਜ਼ਰ ਲਿਆ ਕੇ ਸਲੋਕ ਉਸ ਮਾਣ ਉੱਤੇ ਸਵਾਲ ਕਰਦਾ ਹੈ।'
  },{
    lines:['sg.1378.D7V0','sg.1378.SD3N','sg.1378.0M2G','sg.1378.TZ3S'],
    checksum:'92344b26f77af5379406522418d04c602eda57804f5ec81a6445a8badf7a5b81',
    en:'Farid’s image of grass low on the path suggests humility in seeking the Beloved.|The salok moves from grass underfoot to the Beloved’s door. Humility leaves room for protecting yourself.',
    hi:'फ़रीद जी के सलोक में राह की दूब प्रभु को पाने की चाह में नम्रता का बिंब है।|पाँव तले की दूब से बात प्रभु के द्वार तक जाती है। नम्र रहते हुए भी अपनी रक्षा की जा सकती है।',
    pa:'ਫ਼ਰੀਦ ਜੀ ਦੇ ਸਲੋਕ ਵਿਚ ਰਾਹ ਦਾ ਘਾਹ ਸਾਈਂ ਨੂੰ ਮਿਲਣ ਦੀ ਤਾਂਘ ਵਿਚ ਨਿਮਰਤਾ ਦੀ ਤਸਵੀਰ ਹੈ।|ਪੈਰਾਂ ਹੇਠਲੇ ਘਾਹ ਤੋਂ ਗੱਲ ਸਾਈਂ ਦੇ ਦਰ ਤੱਕ ਜਾਂਦੀ ਹੈ। ਨਿਮਰ ਰਹਿ ਕੇ ਵੀ ਆਪਣੀ ਰਾਖੀ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।'
  }
];
const byLine=new Map(readings.flatMap(row=>row.lines.map(id=>[id,row] as const)));
function contextualReading({citation,context,passage,author}:Context){
  const reading=byLine.get(citation.lineId);
  if(!reading||!context.some(line=>line.lineId===citation.lineId&&line.quote===citation.quote))return;
  const checksum=digest(JSON.stringify([passage,author,context.map(line=>[line.lineId,line.quote])]));
  return checksum===reading.checksum?reading:undefined;
}

export function observation(context:Context,locale:Locale,previous=''){
  const row=context.annotation===''?contextualReading(context):
    observations.get(digest(JSON.stringify([context.annotation,context.citation.quote])));
  if(!row)return;
  const [main,also]=row[locale].split('|');
  return previous.includes(main)?also:main;
}

// The two observations can describe different relationships in a shabad.
// Showing both as a single paraphrase invites a comparison the source never
// made. Pick one angle in all three languages, using only distinctive terms
// in the current question. Without a reason to switch, use the focus line.
export function personalReading(context:Context,locale:Locale,question:string){
  const first=observation(context,locale);
  if(!first)return;
  const second=observation(context,locale,first);
  if(!second)return first;
  const keys=(text:string)=>keywords(text).map(concept).filter(key=>!broadTerm(key));
  const focus=new Set(keys(question));
  if(!focus.size)return first;
  const main=new Set<string>(),other=new Set<string>();
  for(const lang of ['en','hi','pa'] as const){
    const point=observation(context,lang);
    if(!point)continue;
    for(const key of keys(point))main.add(key);
    for(const key of keys(observation(context,lang,point)??''))other.add(key);
  }
  const weight=(words:Set<string>)=>[...focus].filter(key=>words.has(key)).length;
  return weight(other)>weight(main)?second:first;
}

// A term specific to another reading can slip into a fluent paraphrase.
// Compare vocabulary only to direct the independent reviewer's attention.
// No word match can establish a claim or block a genuine paraphrase.
function ideas(text:string){
  return keywords(text).map(reviewConcept).filter((key):key is string=>!!key);
}
export function checkVocabulary(phrase:string,observation:string){
  const reading=new Set(ideas(observation));
  const words=phrase.match(/[\p{L}\p{M}]+/gu)??[];
  return [...new Set(words.filter(word=>ideas(word).some(key=>!reading.has(key))))].slice(0,5);
}
