import {terms} from './terms';

// Search vocabulary for imagery, occupations and everyday objects. These
// are lexical associations, never teaching notes, answers or translations.
// Multiple readings are possible. A match still requires a primary passage.
// No occurrence, passage, Ang, quotation or response is encoded here.
export const vocabulary:[string,string][]=[
  // Water, weather, sky, landscape
  ['river stream nadi नदी नदियाँ सरिता ਨਦੀ ਦਰਿਆ','ਨਦੀ ਨਦੀਆ'],
  ['ocean sea samundar समुद्र समुंदर ਸਾਗਰ ਸਮੁੰਦਰ','ਸਮੁੰਦੁ ਸਾਗਰੁ ਸਾਗਰ ਸਮੁੰਦ'],
  ['wave waves लहर ਲਹਿਰ','ਲਹਰਿ ਲਹਰੀ ਤਰੰਗ'],
  ['shore bank किनारा तट ਕੰਢਾ ਕਿਨਾਰਾ','ਕੰਢੈ ਤਟਿ ਕੰਧੀ'],
  ['lake pool pond sarovar तालाब झील सरोवर ਤਲਾਅ ਸਰੋਵਰ','ਸਰਵਰੁ ਸਰਵਰ ਸਰੋਵਰੁ ਤਾਲੁ'],
  ['well कुआँ कुए ਖੂਹ','ਕੂਪੁ ਖੂਹ ਖੂਹਿ ਕੂਆ'],
  ['water paani पानी जल ਪਾਣੀ ਜਲ','ਪਾਣੀ ਜਲੁ ਜਲ ਨੀਰੁ'],
  ['drop droplet बूंद बूँद ਬੂੰਦ','ਬੂੰਦ ਬਿੰਦੁ'],
  ['rain raining वर्षा बारिश बरखा ਮੀਂਹ ਵਰਖਾ','ਮੀਹੁ ਬਰਖਾ ਵੂਠਾ ਬਰਸੈ ਵਰਸੈ'],
  ['cloud बादल मेघ ਬੱਦਲ ਬਦਲ','ਮੇਘ ਮੇਘੁ ਘਨ ਬਾਦਲ'],
  ['lightning बिजली ਬਿਜਲੀ','ਬਿਜੁਲੀ'],
  ['wind breeze air हवा पवन ਹਵਾ ਪਵਣ','ਪਵਣੁ ਪਵਣ ਪਵਨੁ ਪਵਨ ਵਾਉ'],
  ['sky आकाश आसमान ਅਸਮਾਨ ਆਕਾਸ਼','ਗਗਨੁ ਗਗਨ ਅਕਾਸ ਅਸਮਾਨੁ'],
  ['sun सूरज सूर्य ਸੂਰਜ','ਸੂਰਜੁ ਸੂਰਜ ਸੂਰੁ ਰਵਿ ਸੂਰ'],
  ['moon चाँद चांद चंद्रमा ਚੰਦਰਮਾ ਚੰਨ','ਚੰਦੁ ਚੰਦ ਸਸਿ ਚੰਦ੍ਰਮਾ'],
  ['star stars तारे तारा ਤਾਰਾ ਤਾਰੇ','ਤਾਰੇ ਤਾਰਾ ਤਾਰਿਕਾ'],
  ['dawn sunrise सुबह सवेरा ਸਵੇਰ ਸੁਵੇਰ','ਪਰਭਾਤਿ ਸਬਾਹੀ'],
  ['night रात ਰਾਤ','ਰਾਤਿ ਰੈਣਿ ਰੈਣ ਰਾਤੀ'],
  ['grass grasses lawn meadow घास दूब तिनका ਘਾਹ ਦੱਭ ਦਭ ਤਿਣ','ਘਾਸੁ ਘਾਸ ਦਭੁ ਤਿਣੁ ਤ੍ਰਿਣੁ'],
  ['house houses dwelling residence mansion palace घर मकान महल आवास ਘਰ ਮਕਾਨ ਮਹਿਲ','ਅਵਾਸੁ ਮਹਲੁ ਮੰਦਰੁ ਘਰਿ'],
  ['ground earth soil मिट्टी धरती ਮਿੱਟੀ ਧਰਤੀ','ਮਾਟੀ ਮਿਟੀ ਧਰਤੀ ਧਰਤਿ'],
  ['mountain mountains hill पर्वत पहाड़ ਪਹਾੜ','ਪਰਬਤ ਪਰਬਤੁ ਮੇਰੁ'],
  ['forest jungle woods वन जंगल ਜੰਗਲ','ਬਨ ਬਨੁ ਬਨਿ ਜੰਗਲ ਵਣੁ'],
  ['desert sand रेत रेगिस्तान ਰੇਤ ਮਾਰੂਥਲ','ਥਲ ਥਲੁ ਰੇਣੁ ਰੇਤ'],
  ['dust धूल धूलि ਧੂੜ','ਧੂਰਿ ਰੇਣੁ ਖਾਕ ਧੂੜਿ'],
  ['fire flame आग अग्नि ਅੱਗ ਅਗਨੀ','ਅਗਨਿ ਅਗਨੀ ਅਗਿ ਪਾਵਕੁ'],
  ['smoke धुआँ ਧੂੰਆਂ','ਧੂਅ'],
  // Animals and birds
  ['bird birds पक्षी पंछी ਪੰਛੀ ਪਰਿੰਦਾ','ਪੰਖੀ ਪੰਖ ਪੰਖੀਆ'],
  ['swan swans goose geese हंस ਹੰਸ','ਹੰਸ ਹੰਸੁ ਹੰਸਾ'],
  ['crane heron stork बगुला ਬਗਲਾ','ਬਗ ਬਗੁ ਬਗੁਲਾ'],
  ['crow raven कौआ कौवा कौए ਕਾਂ ਕਾਗ','ਕਾਗਾ ਕਾਗ ਕਾਗੁ ਕਾਉ'],
  ['peacock मोर ਮੋਰ','ਮੋਰ ਮੋਰੁ ਮੋਰਾ'],
  ['hawk falcon eagle बाज़ बाज ਬਾਜ਼ ਬਾਜ','ਬਾਜ ਬਾਜੁ ਬਾਜਾ'],
  ['parrot तोता ਤੋਤਾ','ਸੂਆ'],
  ['cuckoo कोयल ਕੋਇਲ','ਕੋਇਲ'],
  ['songbird rainbird chatrik chatak chaatak पपीहा चातक चात्रिक ਪਪੀਹਾ ਚਾਤ੍ਰਿਕ ਚਾਤਕ','ਚਾਤ੍ਰਿਕੁ ਚਾਤ੍ਰਿਕ ਬਾਬੀਹਾ'],
  ['sparrow चिड़िया ਚਿੜੀ','ਚਿੜੀ'],
  ['duck chakvi चकवी ਚਕਵੀ','ਚਕਵੀ'],
  ['fish machhi मछली ਮੱਛੀ ਮਛਲੀ','ਮਛੀ ਮਛੁਲੀ ਮੀਨੁ ਮੀਨ'],
  ['frog मेंढक ਡੱਡੂ','ਦਾਦਰੁ'],
  ['snake serpent cobra साँप सांप नाग ਸੱਪ ਸਪ','ਸਰਪੁ ਸਰਪ ਸਪੁ'],
  ['scorpion बिच्छू ਬਿੱਛੂ','ਬਿਛੂਅ ਬਿਛੂਆ'],
  ['horse घोड़ा घोड़े ਘੋੜਾ ਘੋੜੇ','ਘੋੜਾ ਘੋੜੇ ਘੋੜੀ ਤੁਰੰਗ'],
  ['elephant हाथी ਹਾਥੀ','ਹਾਥੀ ਹਸਤੀ ਗਜੁ ਗਜ ਕੁੰਚਰੁ'],
  ['lion tiger शेर सिंह ਸ਼ੇਰ ਸਿੰਘ','ਸਿੰਘੁ ਸਿੰਘ ਬਾਘੁ'],
  ['deer stag हिरन हिरण मृग ਹਿਰਨ ਮਿਰਗ','ਮਿਰਗੁ ਮਿਰਗ ਮ੍ਰਿਗ ਹਰਨ'],
  ['dog hound कुत्ता कुत्ते ਕੁੱਤਾ ਕੁੱਤੇ','ਕੂਕਰੁ ਕੂਕਰ ਸੁਆਨੁ ਸੁਆਨ ਕੁਤਾ'],
  ['cat बिल्ली ਬਿੱਲੀ','ਮੰਜਾਰੁ'],
  ['monkey बंदर ਬਾਂਦਰ','ਮਰਕਟ'],
  ['donkey गधा ਖੋਤਾ','ਗਦਹਾ ਖਰੁ'],
  ['cow cattle गाय ਗਾਂ','ਗਊ ਗਊਆ ਗਾਇ ਗਾਈ'],
  ['calf बछड़ा ਵੱਛਾ','ਬਛੁਰਾ ਬਛਰਾ'],
  ['bull ox बैल ਬਲਦ','ਬਲਦ ਬਲਦੁ ਧੌਲੁ ਬੈਲੁ'],
  ['sheep goat बकरी भेड़ ਬੱਕਰੀ ਭੇਡ','ਬਕਰੀ ਭੇਡ ਅਜਾ'],
  ['mouse rat चूहा ਚੂਹਾ','ਮੂਸਾ ਚੂਹਾ'],
  ['ant ants चींटी ਕੀੜੀ','ਕੀੜੀ ਕੀਰੀ ਕੀਟ'],
  ['bee bees भँवरा भंवरा भौंरा ਭੌਰਾ ਮਧੂਮੱਖੀ','ਭਵਰੁ ਭਵਰ ਭਵਰਾ'],
  ['moth पतंगा ਪਰਵਾਨਾ ਪਤੰਗਾ','ਪਤੰਗੁ ਪਤੰਗ ਪਰਵਾਨਾ'],
  ['fly flies मक्खी ਮੱਖੀ','ਮਾਖੀ ਮਖੀ'],
  // Plants, farming and scents
  ['tree trees पेड़ वृक्ष ਰੁੱਖ ਦਰੱਖਤ','ਰੁਖ ਰੁਖੁ ਬਿਰਖੁ ਬਿਰਖ ਤਰਵਰੁ'],
  ['leaf leaves पत्ते पत्ता ਪੱਤਾ ਪੱਤੇ','ਪਤ ਪਤ੍ਰ ਪਾਤ ਪਤੀਆ'],
  ['flower flowers फूल ਫੁੱਲ','ਫੂਲ ਫੂਲੁ ਫੁਲ ਫੁਲੁ ਪੁਹਪ'],
  ['lotus कमल ਕੰਵਲ ਕਮਲ','ਕਮਲੁ ਕਮਲ ਪੰਕਜੁ'],
  ['fruit फल ਫਲ','ਫਲ ਫਲੁ ਫਲਾ'],
  ['seed seeds बीज ਬੀਜ','ਬੀਜੁ ਬੀਜ ਬੀਉ'],
  ['farm field खेती खेत ਖੇਤ ਖੇਤੀ','ਖੇਤ ਖੇਤੁ ਖੇਤੀ ਖੇਤਿ'],
  ['harvest crop फ़सल फसल ਫ਼ਸਲ ਫਸਲ','ਖੇਤੀ ਉਪਜੈ ਪਕੀ'],
  ['plough plow हल ਹਲ','ਹਲੁ ਹਾਲੀ'],
  ['grain अनाज दाना ਅਨਾਜ ਦਾਣਾ','ਅੰਨੁ ਅੰਨ ਅਨਾਜ ਦਾਣਾ'],
  ['garden orchard बाग़ बगीचा ਬਾਗ਼ ਬਗੀਚਾ','ਬਾਗ ਬਾਗੁ ਬਾਗਾ'],
  ['sandalwood sandal चंदन ਚੰਦਨ','ਚੰਦਨੁ ਚੰਦਨ ਚੰਦਨਿ'],
  ['fragrance perfume scent सुगंध खुशबू ਸੁਗੰਧ ਖੁਸ਼ਬੂ','ਸੁਗੰਧ ਵਾਸਨਾ'],
  ['musk kasturi कस्तूरी ਕਸਤੂਰੀ','ਕਸਤੂਰੀ ਕਥੂਰੀ ਕਸਤੂਰਿ'],
  ['sugarcane गन्ना ਗੰਨਾ','ਕਮਾਦੁ ਈਖ'],
  ['sugar चीनी शक्कर ਖੰਡ ਸ਼ੱਕਰ','ਖੰਡੁ ਖੰਡ ਸਕਰ'],
  ['honey शहद ਸ਼ਹਿਦ','ਮਧੁ ਮਾਖਿਉ'],
  ['salt नमक ਲੂਣ ਨਮਕ','ਲੂਣੁ ਲੂਣ'],
  ['milk दूध ਦੁੱਧ','ਦੂਧੁ ਦੂਧ ਦੁਧੁ ਦੁਧ'],
  ['butter मक्खन ਮੱਖਣ','ਮਾਖਨੁ ਮਾਖਨ'],
  ['curd yoghurt yogurt दही ਦਹੀਂ','ਦਧਿ ਦਹੀ'],
  ['bread roti रोटी ਰੋਟੀ','ਰੋਟੀ ਰੋਟੀਆ'],
  ['wine intoxicant शराब ਸ਼ਰਾਬ','ਮਦੁ ਮਦ'],
  ['poison ज़हर जहर विष ਜ਼ਹਿਰ ਜਹਿਰ','ਬਿਖੁ ਬਿਖ ਵਿਸੁ ਵਿਖੁ'],
  // Livelihoods, workshops and travel
  ['boat vessel नाव बेड़ा ਕਿਸ਼ਤੀ ਬੇੜੀ','ਬੇੜੀ ਬੇੜਾ ਨਾਉ ਨਾਵ ਜਹਾਜੁ ਬੋਹਿਥੁ'],
  ['boatman ferryman मल्लाह नाविक ਮਲਾਹ','ਖੇਵਟੁ ਖੇਵਟ'],
  ['cross crossing पार ਪਾਰ','ਪਾਰਿ ਉਤਾਰੈ ਤਰੈ ਤਰੀਐ'],
  ['path road way रास्ता राह ਰਾਹ ਰਸਤਾ','ਰਾਹੁ ਰਾਹ ਮਾਰਗੁ ਮਾਰਗ ਪੰਥੁ ਪਵਾਹੀ'],
  ['journey traveller traveler यात्री मुसाफिर ਯਾਤਰੀ','ਮੁਸਾਫਰੁ ਪੰਥੀ ਵਾਟ'],
  ['wheel पहिया ਪਹੀਆ','ਚਕ੍ਰ'],
  ['city town शहर नगर ਸ਼ਹਿਰ ਨਗਰ','ਸਹਰ ਸਹਰੁ ਨਗਰ ਨਗਰੁ ਪੁਰਾ'],
  ['village गाँव गांव ਪਿੰਡ','ਗਾਉ ਗਾਵ ਗ੍ਰਾਮ'],
  ['market bazaar बाज़ार बाजार ਬਾਜ਼ਾਰ','ਹਾਟੁ ਹਾਟ ਬਾਜਾਰੁ ਬਾਜਾਰ'],
  ['merchant trader shopkeeper व्यापारी दुकानदार ਵਪਾਰੀ','ਵਣਜਾਰਾ ਵਣਜਾਰੇ ਵਾਪਾਰੀ ਬਿਆਪਾਰੀ'],
  ['price value कीमत क़ीमत ਮੁੱਲ','ਮੋਲੁ ਕੀਮਤਿ'],
  ['scales weighing तराज़ू तराजू ਤੱਕੜੀ','ਤਕੜੀ ਤੁਲਾ ਤੋਲੁ ਤੋਲ'],
  ['debt loan ऋण कर्ज़ कर्ज ਕਰਜ਼ਾ','ਕਰਜੁ ਕਰਜ'],
  ['account ledger हिसाब लेखा ਹਿਸਾਬ ਲੇਖਾ','ਲੇਖਾ ਲੇਖੈ'],
  ['treasure treasury wealth खजाना ख़ज़ाना ਖ਼ਜ਼ਾਨਾ','ਖਜਾਨਾ ਨਿਧਾਨੁ ਖਜਾਨੇ ਖਜਾਨੈ'],
  ['coin coins मुद्रा सिक्का ਸਿੱਕਾ','ਦਾਮੁ ਦਾਮ ਪੈਸਾ'],
  ['gold golden सोना सोने ਸੋਨਾ ਸੋਨੇ','ਸੋਨਾ ਸੁਇਨਾ ਸੁਇਨੇ ਕੰਚਨੁ ਕੰਚਨ'],
  ['silver चाँदी चांदी ਚਾਂਦੀ','ਰੁਪੇ ਰੁਪਾ ਰੂਪਾ'],
  ['iron लोहा ਲੋਹਾ','ਲੋਹਾ ਲੋਹੁ ਲੋਹ'],
  ['jewel gem diamond हीरा हीरे रत्न ਹੀਰਾ ਹੀਰੇ ਰਤਨ','ਹੀਰਾ ਹੀਰੇ ਰਤਨੁ ਰਤਨ ਮਾਣਕੁ'],
  ['pearl मोती ਮੋਤੀ','ਮੋਤੀ ਮੁਕਤਾ'],
  ['goldsmith सुनार ਸੁਨਿਆਰਾ','ਸੁਨਿਆਰੁ'],
  ['forge furnace kiln भट्ठी ਭੱਠੀ','ਭਠਿ'],
  ['potter कुम्हार ਘੁਮਿਆਰ','ਕੁੰਭਾਰ ਕੁੰਭਾਰੈ'],
  ['pot pitcher jug घड़ा मटका ਘੜਾ','ਘੜਾ ਕੁੰਭੁ ਕੁੰਭ ਘਟੁ ਭਾਂਡਾ'],
  ['clay मिट्टी माटी ਮਾਟੀ','ਮਾਟੀ ਮਿਟੀ'],
  ['weaver weaving बुनकर जुलाहा ਜੁਲਾਹਾ','ਜੁਲਾਹਾ ਬੁਨਿ ਬੁਨਤ'],
  ['tailor दर्ज़ी दर्जी ਦਰਜ਼ੀ','ਦਰਜੀ ਸੀਵੈ ਸੀਵਉ'],
  ['cloth clothing clothes robe garments कपड़ा कपड़े वस्त्र ਕੱਪੜਾ ਕੱਪੜੇ','ਕਪੜਾ ਕਪੜੁ ਕਪੜੇ ਬਸਤ੍ਰ ਚੋਲਾ'],
  ['cotton कपास रूई ਕਪਾਹ ਰੂੰ','ਕਪਾਸ ਕਪਾਹ'],
  ['thread string धागा धागे सूत ਧਾਗਾ ਧਾਗੇ ਸੂਤ','ਧਾਗਾ ਧਾਗੇ ਤਾਗਾ ਸੂਤੁ ਸੂਤ'],
  ['needle सुई सूई ਸੂਈ','ਸੂਈ ਸੁਈ'],
  ['spinning loom spindle चरखा ਚਰਖਾ','ਚਰਖਾ ਕਤਿ'],
  ['dye colour color रंग रँग रँगना ਰੰਗ','ਰੰਗੁ ਰੰਗ ਰੰਗਿ ਰੰਗੀ ਰੰਗਿਆ'],
  ['net trap जाल ਜਾਲ ਫੰਦਾ','ਜਾਲੁ ਜਾਲ ਫਾਹੀ ਫਾਸੀ'],
  ['fisherman fisher मछुआरा ਮਛੇਰਾ','ਮਾਛੀ'],
  // Home, body and relationships
  ['door gate दरवाज़ा दरवाजा द्वार ਦਰਵਾਜ਼ਾ ਬੂਹਾ','ਦਰੁ ਦੁਆਰੁ ਦੁਆਰਿ ਦੁਆਰਾ'],
  ['palace mansion महल ਮਹਿਲ','ਮਹਲੁ ਮਹਲ ਮਹਲੀ ਮੰਦਰੁ'],
  ['fort fortress castle किला क़िला ਕਿਲ੍ਹਾ','ਗੜੁ ਗੜ'],
  ['bed couch बिस्तर सेज ਬਿਸਤਰਾ ਸੇਜ','ਸੇਜ ਸੇਜਾ ਸੇਜੈ ਪਲੰਘੁ'],
  ['lamp candle light दीपक दिया दीया ਦੀਵਾ ਜੋਤ','ਦੀਪਕੁ ਦੀਪਕ ਦੀਵਾ ਦੀਵੈ'],
  ['mirror शीशा दर्पण ਸ਼ੀਸ਼ਾ','ਦਰਪਨ ਆਰਸੀ'],
  ['book books पुस्तक किताब ਕਿਤਾਬ','ਪੋਥੀ ਪੋਥੀਆ ਕਤੇਬ'],
  ['pen ink कलम स्याही ਕਲਮ ਸਿਆਹੀ','ਕਲਮ ਲੇਖਣਿ ਮਸੁ ਸਿਆਹੀ'],
  ['paper page कागज़ कागज ਕਾਗਜ਼','ਕਾਗਦੁ ਕਾਗਦ ਕਾਗਲੁ'],
  ['drum ढोल नगाड़ा ਢੋਲ ਨਗਾਰਾ','ਭੇਰੀ ਭੇਰੀਆ ਨਾਦੁ'],
  ['flute बाँसुरी बांसुरी ਬੰਸਰੀ','ਬੇਣੁ ਬੇਨੁ'],
  ['bells घंटी घंटे ਘੰਟੀ','ਘੰਟਾ'],
  ['feet foot पाँव पैर चरण ਪੈਰ ਚਰਨ','ਚਰਨ ਪੈਰ ਪੈਰੀ ਪਗ'],
  ['eye eyes आँख आंख आँखें आंखें नयन ਅੱਖ ਅੱਖਾਂ ਨੈਣ','ਨੈਨ ਨੈਨਾ ਲੋਚਨ ਅਖੀ'],
  ['ear ears कान ਕੰਨ','ਕੰਨ ਕੰਨੀ ਕਰਨ ਸ੍ਰਵਣ'],
  ['tongue जीभ ज़ुबान ਜੀਭ ਜ਼ੁਬਾਨ','ਜਿਹਬਾ ਜੀਭ ਰਸਨਾ'],
  ['hair केश बाल ਵਾਲ ਕੇਸ','ਕੇਸ ਕੇਸੁ ਬਾਲ'],
  ['hand hands हाथ ਹੱਥ','ਹਥਿ ਹਥੁ ਹਥ ਹਸਤ'],
  ['head सिर ਸਿਰ','ਸਿਰੁ ਸਿਰ ਸੀਸੁ ਸੀਸ'],
  ['breath breathing साँस सांस ਸਾਹ','ਸਾਸਿ ਸਾਸ ਸਾਸੁ'],
  ['sleep सोना नींद ਨੀਂਦ','ਨੀਦ ਸੂਤਾ ਸੋਵੈ'],
  ['dream सपना सपने ਸੁਪਨਾ ਸੁਪਨੇ','ਸੁਪਨਾ ਸੁਪਨੈ ਸੁਪਨੇ ਸੁਪਨ'],
  ['youth childhood बचपन जवानी ਜਵਾਨੀ ਬਚਪਨ','ਬਾਲਕੁ ਬਾਲਪਨ ਜੋਬਨੁ ਜੋਬਨ'],
  ['bride दुल्हन ਵਹੁਟੀ ਦੁਲਹਨ','ਧਨ ਸੁਹਾਗਣਿ ਸੁਹਾਗਨਿ ਮੁੰਧ'],
  ['groom bridegroom husband दूल्हा पति ਪਤੀ ਲਾੜਾ','ਪਿਰੁ ਪਿਰ ਭਰਤਾ ਕੰਤੁ ਕੰਤ'],
  ['marriage wedding विवाह शादी ਵਿਆਹ','ਵੀਆਹੁ ਵੀਆਹਿ'],
  ['mother माँ मां माता ਮਾਂ ਮਾਤਾ','ਮਾਤਾ ਮਾਇ ਮਾਈ ਮਾਤ'],
  ['father पिताजी पिता ਪਿਤਾ','ਪਿਤਾ ਬਾਪੁ ਬਾਪ'],
  ['son पुत्र बेटा ਪੁੱਤਰ','ਪੁਤ੍ਰ ਪੁਤੁ ਪੁਤ ਸੂਤ'],
  ['daughter पुत्री बेटी ਧੀ','ਧੀ ਧੀਆ ਪੁਤ੍ਰੀ'],
  ['brother भाई ਭਰਾ','ਭਾਈ ਭ੍ਰਾਤ ਭ੍ਰਾਤਾ'],
  ['sister बहन ਭੈਣ','ਭੈਣ ਭੈਣਾ'],
  ['friend companion साथी दोस्त मित्र ਮਿੱਤਰ ਸਾਥੀ','ਮੀਤੁ ਮੀਤ ਸਖਾ ਸਾਥੀ ਸਜਣੁ'],
  ['king emperor राजा बादशाह ਰਾਜਾ ਬਾਦਸ਼ਾਹ','ਰਾਜਾ ਰਾਜੇ ਸਾਹੁ ਪਾਤਿਸਾਹੁ'],
  ['queen रानी ਰਾਣੀ','ਰਾਣੀਆ'],
  ['beggar भिखारी ਮੰਗਤਾ','ਭਿਖਾਰੀ ਮੰਗਤਾ ਮੰਗਨਹਾਰੁ']
];

// These spellings describe the recorded source metadata. They never infer
// an author from a verse signature, heading or handwriting.
const authors:[string,string][]=[
  ['Guru Nanak Dev Ji','nanak नानक ਨਾਨਕ'],
  ['Guru Angad Ji','angad अंगद ਅੰਗਦ'],
  ['Guru Amardas Ji','amardas अमरदास ਅਮਰਦਾਸ'],
  ['Guru Ramdas Ji','ramdas रामदास ਰਾਮਦਾਸ'],
  ['Guru Arjan Ji','arjan arjun अर्जन अर्जुन ਅਰਜਨ'],
  ['Guru Tegh Bahadur Ji','tegh तेग ਤੇਗ'],
  ['Bhagat Kabir Ji','kabir kabeer कबीर ਕਬੀਰ'],
  ['Bhagat Ravidas Ji','ravidas ravidass raidas रविदास रैदास ਰਵਿਦਾਸ'],
  ['Bhagat Namdev Ji','namdev namdeo naamdev नामदेव ਨਾਮਦੇਵ'],
  ['Sheikh Farid Ji','farid fareed फ़रीद फरीद ਫ਼ਰੀਦ ਫਰੀਦ ਫਰੀਦਾ'],
  ['Bhagat Jaidev Ji','jaidev jayadev जयदेव ਜੈਦੇਵ'],
  ['Bhagat Pipa Ji','pipa peepa पीपा ਪੀਪਾ'],
  ['Bhagat Dhanna Ji','dhanna धन्ना ਧੰਨਾ'],
  ['Bhagat Trilochan Ji','trilochan त्रिलोचन ਤ੍ਰਿਲੋਚਨ']
];
const authorNames=new Map(authors.flatMap(([name,words])=>terms(words).map(key=>[key,name])));
const spellings=new Map<string,number[]>();
const source=vocabulary.map(([alias,bani],i)=>{
  const primary=terms(bani);
  for(const key of terms(alias+' '+bani)){
    spellings.set(key,[...spellings.get(key)??[],i]);
  }
  return primary;
});
const study=/\b(?:image|imagery|metaphor|compare|compares|simile|symbol|symbolise|story|example|passage|shabad|salok|verse|line|explain|meaning|teaches|gurbani|poem|describes|interpret|symbolize|parable|stanza|depict|depicts)\b|रूपक|उदाहरण|मिसाल|तुलना|समझा|शबद|पंक्ति|अर्थ|ਗੁਰਬਾਣੀ|ਤੁਲਨਾ|ਮਿਸਾਲ|ਸਮਝਾ|ਪੰਕਤੀ|ਅਰਥ|ਤਸਵੀਰ|ਰੂਪਕ|ਭਾਵ/iu;
const personal=/\b(?:my (?:father|mother|family|friend|son|daughter|neighbour)|parents|sister|brother)\b|ਮੇਰ[ੇੀਾ] (?:ਭਰਾ|ਦੋਸਤ|ਭੈਣ)|मेर[ाीे] (?:भाई|बहन|दोस्त)/iu;
function inflections(key:string){
  return spellings.get(key)??spellings.get(key.replace(/(?:े|ों)$/u,'ा').replace(/(?:ੇ|ਿਆਂ)$/u,'ਾ'))??[];
}
export function imagery(question:string){
  const words=terms(question,40);
  const names=[...new Set(words.flatMap(w=>authorNames.get(w)??[]))].slice(0,3);
  const groups=[...new Set(words.flatMap(inflections))].slice(0,6);
  const links=new Map<string,number>();
  // A life question mentioning family or a single ordinary object should
  // not pull in an unrelated scriptural metaphor.
  if(!study.test(question)&&(personal.test(question)||!names.length&&groups.length<2)){
    return {names:[],aliases:[],links};
  }
  for(const group of groups){
    for(const key of source[group])if(!links.has(key))links.set(key,group);
  }
  return {names,aliases:[...links.keys()],links};
}

// A match on an author's name is insufficient when the question also
// names an image. Distinguish multiple spellings from independent objects.
export function imageMatches(cues:readonly string[],images:ReturnType<typeof imagery>){
  const groups=new Set(images.links.values());
  const matched=new Set(cues.map(k=>images.links.get(k)).filter(n=>n!==undefined));
  return {count:matched.size,required:Math.min(2,groups.size)};
}
export function imageScore(s:{cues?:string[];rarest?:number;author?:string},images:ReturnType<typeof imagery>){
  if(!s.cues?.length||!s.rarest)return 0;
  const matched=new Set(s.cues.map(k=>images.links.get(k)).filter(n=>n!==undefined));
  const named=!!s.author&&images.names.includes(s.author);
  if(images.names.length&&!named)return 0;
  if(matched.size<2&&(!named||s.rarest>75))return 0;
  if(!named&&s.rarest>160)return 0;
  // Several independent images in one stanza are more useful than several
  // inflections of the same word. A named writer narrows the possibilities.
  return .20+.25*Math.min(matched.size,4)+(s.rarest<=12?.36:s.rarest<=50?.21:.1)+(named?.34:0);
}
