import type {Locale} from '../shared/v1';
import type {prayerCatalog} from '../sources/prayers';

export type DailySelection={
  prayer:typeof prayerCatalog[number]['id'];
  ids:readonly [string]|readonly [string,string];
  meaning:Record<Locale,string>;
  reflection:Record<Locale,string>;
};

// Editorial notes for whole thoughts, kept separate from the Reader's
// historical translation and by-line study aids. IDs always point at an
// offline SGGS occurrence within the named prayer, in its published order.
export const dailySelections:readonly DailySelection[]=[
  {
    prayer:'kirtan-sohila',ids:['sg.13.215J'],
    meaning:{
      en:"The same divine light shines in me and in the person I overlook.",
      hi:"जिसे मैं अक्सर अनदेखा कर देता हूँ, उसमें और मुझमें प्रभु की एक ही ज्योति है।",
      pa:"ਜਿਸ ਨੂੰ ਮੈਂ ਅਕਸਰ ਅਣਗੌਲਿਆ ਕਰਦਾ ਹਾਂ, ਉਸ ਵਿਚ ਤੇ ਮੇਰੇ ਵਿਚ ਇੱਕੋ ਰੱਬੀ ਜੋਤ ਹੈ।"
    },
    reflection:{
      en:"In this hymn, the whole sky offers worship. At your table, whose voice gets lost? Give them time to finish.",
      hi:"इस शबद में पूरा आकाश आरती करता है। घर में साथ बैठते समय किसकी बात दब जाती है? उन्हें अपनी बात पूरी करने का समय दें।",
      pa:"ਇਸ ਸ਼ਬਦ ਵਿਚ ਸਾਰਾ ਅਸਮਾਨ ਆਰਤੀ ਕਰਦਾ ਹੈ। ਘਰ ਵਿਚ ਰਲ ਕੇ ਬੈਠਿਆਂ ਕਿਸ ਦੀ ਗੱਲ ਦੱਬ ਜਾਂਦੀ ਹੈ? ਉਸ ਨੂੰ ਗੱਲ ਪੂਰੀ ਕਰਨ ਦਾ ਵੇਲਾ ਦਿਓ।"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.282.SBTR','sg.282.BFPQ'],
    meaning:{
      en:"As a pillar holds up a house, the Guru’s word supports the mind.",
      hi:"जैसे खंभा घर को थामता है, वैसे ही गुरु का शबद मन को सहारा देता है।",
      pa:"ਜਿਵੇਂ ਥੰਮ੍ਹ ਘਰ ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ, ਤਿਵੇਂ ਗੁਰੂ ਦਾ ਸ਼ਬਦ ਮਨ ਨੂੰ ਆਸਰਾ ਦੇਂਦਾ ਹੈ।"
    },
    reflection:{
      en:"Before sending an angry message, let a line of the Shabad come to mind. What could you leave unsaid?",
      hi:"ग़ुस्से में संदेश भेजने से पहले शबद की कोई पंक्ति याद करें। कौन सी बात कहे बिना भी काम चल सकता है?",
      pa:"ਗੁੱਸੇ ਵਿਚ ਸੁਨੇਹਾ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਬਦ ਦੀ ਕੋਈ ਪੰਕਤੀ ਚੇਤੇ ਕਰੋ। ਕਿਹੜੀ ਗੱਲ ਕਹਿਣ ਤੋਂ ਬਿਨਾਂ ਵੀ ਸਰ ਸਕਦਾ ਹੈ?"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.180'],
    meaning:{
      en:"I live with the fruit of what I sow.",
      hi:"मैं जो बोता हूँ उसी का फल खाता हूँ।",
      pa:"ਮੈਂ ਜੋ ਬੀਜਦਾ ਹਾਂ ਉਸੇ ਦਾ ਫਲ ਖਾਂਦਾ ਹਾਂ।"
    },
    reflection:{
      en:"The previous line speaks of what we do again and again. If I keep putting off an apology, what grows between us?",
      hi:"पिछली पंक्ति में बार-बार किए कर्मों की बात है। अगर मैं माफ़ी माँगना टालता रहूँ तो हमारे बीच क्या बढ़ता जाएगा?",
      pa:"ਪਿਛਲੀ ਪੰਕਤੀ ਵਿਚ ਮੁੜ ਮੁੜ ਕੀਤੇ ਕੰਮਾਂ ਦੀ ਗੱਲ ਹੈ। ਜੇ ਮੈਂ ਮਾਫ਼ੀ ਮੰਗਣੀ ਟਾਲਦਾ ਰਹਾਂ ਤਾਂ ਸਾਡੇ ਵਿਚ ਕੀ ਵਧਦਾ ਜਾਵੇਗਾ?"
    }
  },
  {
    prayer:'anand-sahib',ids:['sg.917.CU3H'],
    meaning:{
      en:"As attachment loosens, the True One brings gentleness to our speech.",
      hi:"मोह ढीला पड़ता है तो सच्चा प्रभु हमारे बोल भी सँवार देता है।",
      pa:"ਮੋਹ ਦੀ ਪਕੜ ਢਿੱਲੀ ਪੈਂਦੀ ਹੈ ਤਾਂ ਸੱਚਾ ਪ੍ਰਭੂ ਸਾਡੇ ਬੋਲ ਵੀ ਸੰਵਾਰ ਦੇਂਦਾ ਹੈ।"
    },
    reflection:{
      en:"Anand speaks of joy here. One sign of it might be the warmth left in my voice when my idea gets turned down.",
      hi:"आनंद की इस पौड़ी में ख़ुशी की बात है। शायद उसकी एक पहचान यह है कि मेरी बात न माने जाने पर भी आवाज़ में अपनापन बना रहे।",
      pa:"ਅਨੰਦ ਦੀ ਇਸ ਪਉੜੀ ਵਿਚ ਖ਼ੁਸ਼ੀ ਦੀ ਗੱਲ ਹੈ। ਸ਼ਾਇਦ ਇਸ ਦੀ ਇੱਕ ਪਛਾਣ ਇਹ ਹੋਵੇ ਕਿ ਮੇਰੀ ਗੱਲ ਨਾ ਮੰਨੀ ਜਾਵੇ ਤਾਂ ਵੀ ਬੋਲਾਂ ਵਿਚ ਅਪਣੱਤ ਰਹੇ।"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.226'],
    meaning:{
      en:"The great Giver has no desire for anything in return.",
      hi:"बड़ा दाता बदले में कुछ नहीं चाहता।",
      pa:"ਵੱਡਾ ਦਾਤਾ ਬਦਲੇ ਵਿਚ ਕੁਝ ਨਹੀਂ ਲੋੜਦਾ।"
    },
    reflection:{
      en:"I can give something away and still wait for praise. If no one hears about the gift, will I be as glad I gave it?",
      hi:"किसी को कुछ देकर भी मैं अपनी तारीफ़ की राह देख सकता हूँ। अगर किसी को पता न चले तो क्या मुझे देने की उतनी ही ख़ुशी होगी?",
      pa:"ਕਿਸੇ ਨੂੰ ਕੁਝ ਦੇ ਕੇ ਵੀ ਮੈਂ ਆਪਣੀ ਵਡਿਆਈ ਉਡੀਕ ਸਕਦਾ ਹਾਂ। ਜੇ ਕਿਸੇ ਨੂੰ ਪਤਾ ਨਾ ਲੱਗੇ ਤਾਂ ਕੀ ਦੇਣ ਦੀ ਓਨੀ ਹੀ ਖ਼ੁਸ਼ੀ ਹੋਵੇਗੀ?"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.274.67PM'],
    meaning:{
      en:"We can practise devotion by refusing to listen to slander.",
      hi:"भक्ति इसमें भी दिखती है कि हम किसी की निंदा सुनने से इनकार कर दें।",
      pa:"ਭਗਤੀ ਇਸ ਵਿਚ ਵੀ ਦਿਸਦੀ ਹੈ ਕਿ ਅਸੀਂ ਕਿਸੇ ਦੀ ਨਿੰਦਾ ਸੁਣਨ ਤੋਂ ਨਾਂਹ ਕਰ ਦੇਈਏ।"
    },
    reflection:{
      en:"When a joke turns into gossip about an absent friend, a few words can change the conversation. “They aren’t here to answer.”",
      hi:"मज़ाक में किसी ग़ैरहाज़िर दोस्त की बुराई होने लगे तो इतना कहने से भी बात का रुख बदल सकता है कि वह अपना पक्ष बताने यहाँ नहीं है।",
      pa:"ਹਾਸੇ ਵਿਚ ਕਿਸੇ ਗ਼ੈਰਹਾਜ਼ਰ ਦੋਸਤ ਦੀ ਨਿੰਦਾ ਹੋਣ ਲੱਗੇ ਤਾਂ ਏਨਾ ਕਹਿਣ ਨਾਲ ਵੀ ਗੱਲ ਦਾ ਰੁਖ ਬਦਲ ਸਕਦਾ ਹੈ ਕਿ ਉਹ ਆਪਣਾ ਪੱਖ ਦੱਸਣ ਲਈ ਇੱਥੇ ਨਹੀਂ ਹੈ।"
    }
  },
  {
    prayer:'kirtan-sohila',ids:['sg.13.DMKL'],
    meaning:{
      en:"The sky is an offering tray. The sun and moon are lamps, the stars its pearls.",
      hi:"आकाश आरती का थाल है। सूरज और चाँद दीपक हैं और तारे मोती।",
      pa:"ਅਸਮਾਨ ਆਰਤੀ ਦਾ ਥਾਲ ਹੈ। ਸੂਰਜ ਤੇ ਚੰਦ ਦੀਵੇ ਹਨ ਤੇ ਤਾਰੇ ਮੋਤੀ।"
    },
    reflection:{
      en:"Guru Nanak sees creation already at worship. When the light changes this evening, look up for a moment.",
      hi:"गुरु नानक को पूरी सृष्टि आरती करती दिखती है। आज शाम जब उजाला बदलने लगे तो पल भर आकाश को देखें।",
      pa:"ਗੁਰੂ ਨਾਨਕ ਨੂੰ ਸਾਰੀ ਸ੍ਰਿਸ਼ਟੀ ਆਰਤੀ ਕਰਦੀ ਦਿਸਦੀ ਹੈ। ਅੱਜ ਸ਼ਾਮ ਚਾਨਣ ਬਦਲਣ ਲੱਗੇ ਤਾਂ ਪਲ ਭਰ ਅਸਮਾਨ ਵੱਲ ਵੇਖੋ।"
    }
  },
  {
    prayer:'rehraas-sahib',ids:['sg.10.V7G9'],
    meaning:{
      en:"Through the Guru, the Name keeps me company and praise sustains me.",
      hi:"गुरु की सीख से नाम मेरा साथी बनता है और प्रभु की स्तुति मेरा सहारा।",
      pa:"ਗੁਰੂ ਦੀ ਸਿੱਖਿਆ ਨਾਲ ਨਾਮ ਮੇਰਾ ਸਾਥੀ ਬਣਦਾ ਹੈ ਤੇ ਪ੍ਰਭੂ ਦੀ ਸਿਫ਼ਤ ਮੇਰਾ ਆਸਰਾ।"
    },
    reflection:{
      en:"The singer calls the Guru a friend. When you’re waiting somewhere alone, which line of praise would you want beside you?",
      hi:"इस शबद में गुरु को मित्र कहकर पुकारा गया है। अकेले कहीं इंतज़ार करते समय स्तुति की कौन सी पंक्ति आपका साथ दे सकती है?",
      pa:"ਇਸ ਸ਼ਬਦ ਵਿਚ ਗੁਰੂ ਨੂੰ ਮਿੱਤਰ ਆਖ ਕੇ ਪੁਕਾਰਿਆ ਹੈ। ਇਕੱਲੇ ਕਿਤੇ ਉਡੀਕ ਕਰਦਿਆਂ ਸਿਫ਼ਤ ਦੀ ਕਿਹੜੀ ਪੰਕਤੀ ਤੁਹਾਡਾ ਸਾਥ ਦੇ ਸਕਦੀ ਹੈ?"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.009','jp.010'],
    meaning:{
      en:"What breaks the wall of falsehood? Walking with Hukam, the divine order.",
      hi:"झूठ की दीवार कैसे टूटे? प्रभु के हुक्म के अनुसार चलकर।",
      pa:"ਝੂਠ ਦੀ ਕੰਧ ਕਿਵੇਂ ਟੁੱਟੇ? ਪ੍ਰਭੂ ਦੇ ਹੁਕਮ ਵਿਚ ਤੁਰ ਕੇ।"
    },
    reflection:{
      en:"I cannot choose how someone will take the truth. I can still say, “I broke it. I’ll help put it right.”",
      hi:"सच सुनकर कोई क्या कहेगा, यह मेरे हाथ में नहीं। फिर भी मैं कह सकता हूँ, “यह मुझसे टूटा है। इसे ठीक करने में मदद करूँगा।”",
      pa:"ਸੱਚ ਸੁਣ ਕੇ ਕੋਈ ਕੀ ਆਖੇਗਾ, ਇਹ ਮੇਰੇ ਹੱਥ ਨਹੀਂ। ਫਿਰ ਵੀ ਮੈਂ ਆਖ ਸਕਦਾ ਹਾਂ, “ਇਹ ਮੈਥੋਂ ਟੁੱਟਿਆ ਹੈ। ਇਸ ਨੂੰ ਠੀਕ ਕਰਨ ਵਿਚ ਹੱਥ ਵਟਾਵਾਂਗਾ।”"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.271.91LZ'],
    meaning:{
      en:"Pride loses its grip in the company of those close to the Divine.",
      hi:"प्रभु से जुड़े लोगों की संगत में अहंकार ढीला पड़ता है।",
      pa:"ਪ੍ਰਭੂ ਨਾਲ ਜੁੜਿਆਂ ਦੀ ਸੰਗਤ ਵਿਚ ਹੰਕਾਰ ਦੀ ਪਕੜ ਢਿੱਲੀ ਪੈਂਦੀ ਹੈ।"
    },
    reflection:{
      en:"The next line speaks of wisdom emerging. Whose company makes it easier for you to say, “I was wrong”?",
      hi:"अगली पंक्ति में समझ जागने की बात है। किसके साथ आपको यह कहना आसान लगता है कि मुझसे गलती हुई?",
      pa:"ਅਗਲੀ ਪੰਕਤੀ ਵਿਚ ਸੂਝ ਜਾਗਣ ਦੀ ਗੱਲ ਹੈ। ਕਿਸ ਦੇ ਨਾਲ ਬੈਠਿਆਂ ਤੁਹਾਨੂੰ ਇਹ ਆਖਣਾ ਸੌਖਾ ਲੱਗਦਾ ਹੈ ਕਿ ਮੈਥੋਂ ਗ਼ਲਤੀ ਹੋਈ?"
    }
  },
  {
    prayer:'shabad-hazare',ids:['sg.721.S8UM'],
    meaning:{
      en:"I see my body as cloth steeped in attachment and dyed by greed.",
      hi:"गुरु नानक शरीर को ऐसे कपड़े की तरह देखते हैं जिस पर लालच का रंग चढ़ गया है।",
      pa:"ਗੁਰੂ ਨਾਨਕ ਸਰੀਰ ਨੂੰ ਅਜਿਹੇ ਕੱਪੜੇ ਵਾਂਗ ਵੇਖਦੇ ਹਨ ਜਿਸ ਉੱਤੇ ਲਾਲਚ ਦਾ ਰੰਗ ਚੜ੍ਹ ਗਿਆ ਹੈ।"
    },
    reflection:{
      en:"Later, the same cloth can take the deep colour of the Name. What do you keep soaking your attention in?",
      hi:"आगे यही कपड़ा नाम के गहरे रंग में रँग सकता है। आपका मन बार-बार किस रंग में भीगता है?",
      pa:"ਅੱਗੇ ਇਹੋ ਕੱਪੜਾ ਨਾਮ ਦੇ ਗੂੜ੍ਹੇ ਰੰਗ ਵਿਚ ਰੰਗਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਤੁਹਾਡਾ ਮਨ ਮੁੜ ਮੁੜ ਕਿਸ ਰੰਗ ਵਿਚ ਭਿੱਜਦਾ ਹੈ?"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.263.KF3Y'],
    meaning:{
      en:"Those who remember the Divine do good for others.",
      hi:"प्रभु को याद करने वाले दूसरों का भला करते हैं।",
      pa:"ਪ੍ਰਭੂ ਨੂੰ ਯਾਦ ਕਰਨ ਵਾਲੇ ਹੋਰਨਾਂ ਦਾ ਭਲਾ ਕਰਦੇ ਹਨ।"
    },
    reflection:{
      en:"A prayer ends. Someone is still clearing the dishes. What might remembrance look like in your hands now?",
      hi:"पाठ पूरा हुआ। कोई अब भी बर्तन समेट रहा है। प्रभु की याद अब आपके हाथों के किस काम में दिख सकती है?",
      pa:"ਪਾਠ ਮੁੱਕ ਗਿਆ। ਕੋਈ ਅਜੇ ਵੀ ਭਾਂਡੇ ਸਾਂਭ ਰਿਹਾ ਹੈ। ਪ੍ਰਭੂ ਦੀ ਯਾਦ ਹੁਣ ਤੁਹਾਡੇ ਹੱਥਾਂ ਦੇ ਕਿਹੜੇ ਕੰਮ ਵਿਚ ਦਿਸ ਸਕਦੀ ਹੈ?"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.380'],
    meaning:{
      en:"Air is our teacher, water our father and the great earth our mother.",
      hi:"हवा गुरु है, पानी पिता और महान धरती हमारी माँ।",
      pa:"ਹਵਾ ਗੁਰੂ ਹੈ, ਪਾਣੀ ਪਿਤਾ ਤੇ ਮਹਾਨ ਧਰਤੀ ਸਾਡੀ ਮਾਂ।"
    },
    reflection:{
      en:"The closing salok gives the world a place in our family. What changes when you think of water this way as you turn on a tap?",
      hi:"अंतिम सलोक प्रकृति को हमारे परिवार में जगह देता है। नल खोलते समय पानी को इस रिश्ते से देखें तो क्या बदलता है?",
      pa:"ਅਖੀਰਲਾ ਸਲੋਕ ਕੁਦਰਤ ਨੂੰ ਸਾਡੇ ਪਰਿਵਾਰ ਵਿਚ ਥਾਂ ਦੇਂਦਾ ਹੈ। ਟੂਟੀ ਖੋਲ੍ਹਦਿਆਂ ਪਾਣੀ ਨੂੰ ਇਸ ਰਿਸ਼ਤੇ ਨਾਲ ਵੇਖੀਏ ਤਾਂ ਕੀ ਬਦਲਦਾ ਹੈ?"
    }
  },
  {
    prayer:'rehraas-sahib',ids:['sg.11.VYNS'],
    meaning:{
      en:"You are the Giver and You enjoy the gift. I know no other.",
      hi:"देने वाला भी तू है और दान का आनंद लेने वाला भी। मैं किसी दूसरे को नहीं जानता।",
      pa:"ਦੇਣ ਵਾਲਾ ਵੀ ਤੂੰ ਹੈਂ ਤੇ ਦਾਤ ਮਾਣਨ ਵਾਲਾ ਵੀ। ਮੈਂ ਹੋਰ ਕਿਸੇ ਨੂੰ ਨਹੀਂ ਜਾਣਦਾ।"
    },
    reflection:{
      en:"The previous line pictures hands giving and hands asking. When someone offers you help, can you receive it without feeling smaller?",
      hi:"पिछली पंक्ति में कोई देता है, कोई माँगता है। मदद मिले तो क्या आप खुद को छोटा समझे बिना उसे स्वीकार कर सकते हैं?",
      pa:"ਪਿਛਲੀ ਪੰਕਤੀ ਵਿਚ ਕੋਈ ਦੇਂਦਾ ਹੈ ਤੇ ਕੋਈ ਮੰਗਦਾ ਹੈ। ਕੋਈ ਮਦਦ ਦੇਵੇ ਤਾਂ ਕੀ ਤੁਸੀਂ ਆਪਣੇ ਆਪ ਨੂੰ ਛੋਟਾ ਸਮਝੇ ਬਿਨਾਂ ਲੈ ਸਕਦੇ ਹੋ?"
    }
  },
  {
    prayer:'shabad-hazare',ids:['sg.731.TKGT'],
    meaning:{
      en:"The mind becomes a balance, attention its weight and service the jeweller.",
      hi:"मन तराज़ू है, ध्यान उसका बाट और प्रभु की सेवा सर्राफ़।",
      pa:"ਮਨ ਤੱਕੜੀ ਹੈ, ਸੁਰਤ ਉਸ ਦਾ ਵੱਟਾ ਤੇ ਪ੍ਰਭੂ ਦੀ ਸੇਵਾ ਸਰਾਫ਼।"
    },
    reflection:{
      en:"Who could measure the Divine? The hymn turns the search inward. Serving quietly, I may learn something that counting my hours of service misses.",
      hi:"प्रभु का मोल कौन लगाए? शबद खोज को भीतर की ओर मोड़ता है। चुपचाप सेवा में वह समझ आ सकती है जो घंटे गिनने से छूट जाती है।",
      pa:"ਪ੍ਰਭੂ ਦਾ ਮੁੱਲ ਕੌਣ ਪਾਵੇ? ਸ਼ਬਦ ਖੋਜ ਨੂੰ ਅੰਦਰ ਵੱਲ ਮੋੜਦਾ ਹੈ। ਚੁੱਪ ਕਰ ਕੇ ਸੇਵਾ ਕਰਦਿਆਂ ਉਹ ਸੂਝ ਮਿਲ ਸਕਦੀ ਹੈ ਜੋ ਘੰਟੇ ਗਿਣਦਿਆਂ ਰਹਿ ਜਾਂਦੀ ਹੈ।"
    }
  },
  {
    prayer:'anand-sahib',ids:['sg.922.FJM8'],
    meaning:{
      en:"The Divine placed life in the body’s cave and made music with the breath.",
      hi:"प्रभु ने शरीर की गुफा में जान रखी और साँसों का साज़ बजाया।",
      pa:"ਪ੍ਰਭੂ ਨੇ ਸਰੀਰ ਦੀ ਗੁਫ਼ਾ ਵਿਚ ਜਿੰਦ ਰੱਖੀ ਤੇ ਸਾਹਾਂ ਦਾ ਵਾਜਾ ਵਜਾਇਆ।"
    },
    reflection:{
      en:"The breath that lets me speak is a gift. Before my next words, I can hear that gift arriving.",
      hi:"जिस साँस से मैं बोलता हूँ वह एक उपहार है। अगला शब्द कहने से पहले उस साँस की आहट सुन सकता हूँ।",
      pa:"ਜਿਸ ਸਾਹ ਨਾਲ ਮੈਂ ਬੋਲਦਾ ਹਾਂ ਉਹ ਇੱਕ ਦਾਤ ਹੈ। ਅਗਲਾ ਬੋਲ ਬੋਲਣ ਤੋਂ ਪਹਿਲਾਂ ਮੈਂ ਉਸ ਸਾਹ ਦੀ ਆਹਟ ਸੁਣ ਸਕਦਾ ਹਾਂ।"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.292'],
    meaning:{
      en:"Everyone belongs in my fellowship. To master my mind is to win the world.",
      hi:"सब मेरे साथी हैं। अपने मन को जीतना ही जग को जीतना है।",
      pa:"ਸਾਰੇ ਮੇਰੇ ਸਾਥੀ ਹਨ। ਆਪਣੇ ਮਨ ਨੂੰ ਜਿੱਤਣਾ ਹੀ ਜੱਗ ਨੂੰ ਜਿੱਤਣਾ ਹੈ।"
    },
    reflection:{
      en:"Someone steps ahead of you in a queue. Can you speak up and still see them as one of us?",
      hi:"कतार में कोई आपके आगे आ खड़ा हुआ। क्या आप अपनी बारी के लिए बोलते हुए भी उसे अपना मान सकते हैं?",
      pa:"ਕਤਾਰ ਵਿਚ ਕੋਈ ਤੁਹਾਡੇ ਅੱਗੇ ਆ ਖੜ੍ਹਿਆ। ਕੀ ਤੁਸੀਂ ਆਪਣੀ ਵਾਰੀ ਲਈ ਬੋਲਦਿਆਂ ਵੀ ਉਸ ਨੂੰ ਆਪਣਾ ਮੰਨ ਸਕਦੇ ਹੋ?"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.286.60KB','sg.286.R5SY'],
    meaning:{
      en:"The One cares for all life. Why am I carrying so much worry?",
      hi:"प्रभु हर जीव की रखवाली करता है। फिर मैं इतनी चिंता क्यों करता हूँ?",
      pa:"ਪ੍ਰਭੂ ਹਰ ਜੀਅ ਦੀ ਰਾਖੀ ਕਰਦਾ ਹੈ। ਫਿਰ ਮੈਂ ਇੰਨੀ ਚਿੰਤਾ ਕਿਉਂ ਕਰਦਾ ਹਾਂ?"
    },
    reflection:{
      en:"The next line turns to remembrance. While you wait for news, there is room both to pray and to ask someone to sit with you.",
      hi:"अगली पंक्ति प्रभु को याद करने की ओर ले जाती है। ख़बर का इंतज़ार करते समय प्रार्थना कर सकते हैं और किसी को पास बैठने के लिए भी कह सकते हैं।",
      pa:"ਅਗਲੀ ਪੰਕਤੀ ਪ੍ਰਭੂ ਨੂੰ ਯਾਦ ਕਰਨ ਵੱਲ ਲੈ ਜਾਂਦੀ ਹੈ। ਖ਼ਬਰ ਉਡੀਕਦਿਆਂ ਅਰਦਾਸ ਵੀ ਕਰ ਸਕਦੇ ਹੋ ਤੇ ਕਿਸੇ ਨੂੰ ਕੋਲ ਬੈਠਣ ਲਈ ਵੀ ਆਖ ਸਕਦੇ ਹੋ।"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.115'],
    meaning:{
      en:"The bull said to hold up the world becomes an image of dharam, born of compassion.",
      hi:"संसार को थामने वाला बैल यहाँ धर्म की छवि है। उस धर्म की जननी दया है।",
      pa:"ਜਗਤ ਨੂੰ ਥੰਮ੍ਹਣ ਵਾਲਾ ਬਲਦ ਇੱਥੇ ਧਰਮ ਦੀ ਤਸਵੀਰ ਹੈ। ਉਸ ਧਰਮ ਦੀ ਮਾਂ ਦਇਆ ਹੈ।"
    },
    reflection:{
      en:"When I remind someone of a duty, can they hear the compassion it was born from?",
      hi:"जब मैं किसी को उसका फ़र्ज़ याद दिलाता हूँ, क्या मेरे बोलों में वह दया सुनाई देती है जिससे धर्म जन्मा है?",
      pa:"ਜਦੋਂ ਮੈਂ ਕਿਸੇ ਨੂੰ ਉਸ ਦਾ ਫ਼ਰਜ਼ ਚੇਤੇ ਕਰਾਉਂਦਾ ਹਾਂ ਤਾਂ ਕੀ ਮੇਰੇ ਬੋਲਾਂ ਵਿਚ ਉਹ ਦਇਆ ਸੁਣਦੀ ਹੈ ਜਿਸ ਤੋਂ ਧਰਮ ਜੰਮਿਆ?"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.269.RV96','sg.269.EKED'],
    meaning:{
      en:"Teaching others what I never practise leaves me bound to the cycle of birth and death.",
      hi:"दूसरों को सीख देकर स्वयं उस पर न चलूँ तो जन्म-मरण के चक्र में ही फँसा रहता हूँ।",
      pa:"ਹੋਰਨਾਂ ਨੂੰ ਮੱਤ ਦੇ ਕੇ ਆਪ ਉਸ ਉੱਤੇ ਨਾ ਤੁਰਾਂ ਤਾਂ ਜਨਮ ਮਰਨ ਦੇ ਗੇੜ ਵਿਚ ਹੀ ਫਸਿਆ ਰਹਿੰਦਾ ਹਾਂ।"
    },
    reflection:{
      en:"“Put the phone away when someone’s speaking.” How would that advice sound if I put mine down first?",
      hi:"“कोई बात कर रहा हो तो फ़ोन रख दो।” पहले अपना फ़ोन रख दूँ तो मेरी इस सीख का असर कैसा होगा?",
      pa:"“ਕੋਈ ਗੱਲ ਕਰਦਾ ਹੋਵੇ ਤਾਂ ਫ਼ੋਨ ਰੱਖ ਦਿਆ ਕਰ।” ਪਹਿਲਾਂ ਆਪਣਾ ਫ਼ੋਨ ਰੱਖ ਦਿਆਂ ਤਾਂ ਮੇਰੀ ਇਸ ਸਿੱਖਿਆ ਦਾ ਅਸਰ ਕਿਹੋ ਜਿਹਾ ਹੋਵੇਗਾ?"
    }
  },
  {
    prayer:'kirtan-sohila',ids:['sg.12.8GAV'],
    meaning:{
      en:"One sun shines through many seasons. How many forms the Creator takes!",
      hi:"सूरज एक है, ऋतुएँ अनेक। कर्ता के कितने रूप हैं!",
      pa:"ਸੂਰਜ ਇੱਕ ਹੈ, ਰੁੱਤਾਂ ਅਨੇਕ। ਕਰਤਾਰ ਦੇ ਕਿੰਨੇ ਰੂਪ ਹਨ!"
    },
    reflection:{
      en:"This shabad speaks of different paths and teachers. What could we learn by listening to how someone else gives thanks?",
      hi:"इस शबद में अलग-अलग राहों और गुरुओं की बात है। कोई और किस तरह शुक्र मनाता है, यह सुनकर हमें क्या सीख मिल सकती है?",
      pa:"ਇਸ ਸ਼ਬਦ ਵਿਚ ਵੱਖਰੇ ਰਾਹਾਂ ਤੇ ਗੁਰੂਆਂ ਦੀ ਗੱਲ ਹੈ। ਕੋਈ ਹੋਰ ਕਿਵੇਂ ਸ਼ੁਕਰ ਮਨਾਉਂਦਾ ਹੈ, ਇਹ ਸੁਣ ਕੇ ਅਸੀਂ ਕੀ ਸਿੱਖ ਸਕਦੇ ਹਾਂ?"
    }
  },
  {
    prayer:'rehraas-sahib',ids:['sg.12.Y2GA','sg.12.4RGG'],
    meaning:{
      en:"This human life is our chance to meet the One who sustains us.",
      hi:"यह मनुष्य जीवन हमें अपने पालनहार से मिलने का अवसर देता है।",
      pa:"ਇਹ ਮਨੁੱਖਾ ਜੀਵਨ ਸਾਨੂੰ ਆਪਣੇ ਪਾਲਣਹਾਰ ਨੂੰ ਮਿਲਣ ਦਾ ਮੌਕਾ ਦੇਂਦਾ ਹੈ।"
    },
    reflection:{
      en:"There is always one more task. If remembrance waits until everything is finished, when will it have a place?",
      hi:"एक और काम हमेशा बचा रहता है। सारे काम ख़त्म होने पर ही प्रभु को याद करेंगे तो उसके लिए समय कब निकलेगा?",
      pa:"ਇੱਕ ਹੋਰ ਕੰਮ ਹਮੇਸ਼ਾ ਰਹਿ ਜਾਂਦਾ ਹੈ। ਜੇ ਸਾਰੇ ਕੰਮ ਮੁੱਕਣ ਮਗਰੋਂ ਹੀ ਪ੍ਰਭੂ ਨੂੰ ਯਾਦ ਕਰਨਾ ਹੈ ਤਾਂ ਉਹ ਵੇਲਾ ਕਦੋਂ ਆਵੇਗਾ?"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.042'],
    meaning:{
      en:"Sing the praises of the One, listen and keep love in your heart.",
      hi:"प्रभु का गुणगान करें, सुनें और मन में प्रेम सँभालें।",
      pa:"ਪ੍ਰਭੂ ਦੇ ਗੁਣ ਗਾਈਏ, ਸੁਣੀਏ ਤੇ ਮਨ ਵਿਚ ਪਿਆਰ ਸਾਂਭੀਏ।"
    },
    reflection:{
      en:"During the next familiar hymn, listen as closely to the voices around you as to your own. What do you hear that you usually miss?",
      hi:"अगली बार कोई जाना-पहचाना शबद गाते समय अपने साथ गाने वालों को भी ध्यान से सुनें। आज क्या सुनाई दिया जो पहले छूट जाता था?",
      pa:"ਅਗਲੀ ਵਾਰ ਕੋਈ ਜਾਣਿਆ ਪਛਾਣਿਆ ਸ਼ਬਦ ਗਾਉਂਦਿਆਂ ਨਾਲ ਗਾਉਣ ਵਾਲਿਆਂ ਨੂੰ ਵੀ ਧਿਆਨ ਨਾਲ ਸੁਣੋ। ਅੱਜ ਕੀ ਸੁਣਿਆ ਜੋ ਪਹਿਲਾਂ ਰਹਿ ਜਾਂਦਾ ਸੀ?"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.281.TWHR','sg.281.RNYK'],
    meaning:{
      en:"The Guru’s grace helps me see myself clearly. The thirst for more begins to ease.",
      hi:"गुरु की कृपा से अपनी पहचान होती है। और पाने की प्यास बुझने लगती है।",
      pa:"ਗੁਰੂ ਦੀ ਮਿਹਰ ਨਾਲ ਆਪਣੇ ਆਪ ਦੀ ਪਛਾਣ ਹੁੰਦੀ ਹੈ। ਹੋਰ ਪਾਉਣ ਦੀ ਤ੍ਰਿਸ਼ਨਾ ਬੁੱਝਣ ਲੱਗਦੀ ਹੈ।"
    },
    reflection:{
      en:"A friend has something new and suddenly mine feels old. Did my need change, or did I just start comparing?",
      hi:"दोस्त के पास नई चीज़ आई तो अचानक अपनी चीज़ पुरानी लगने लगी। मेरी ज़रूरत बदली या मैंने तुलना शुरू कर दी?",
      pa:"ਦੋਸਤ ਕੋਲ ਨਵੀਂ ਚੀਜ਼ ਆਈ ਤਾਂ ਅਚਾਨਕ ਆਪਣੀ ਪੁਰਾਣੀ ਲੱਗਣ ਲੱਗੀ। ਮੇਰੀ ਲੋੜ ਬਦਲੀ ਜਾਂ ਮੈਂ ਤੁਲਨਾ ਕਰਨ ਲੱਗ ਪਿਆ?"
    }
  },
  {
    prayer:'shabad-hazare',ids:['sg.660.AS5E'],
    meaning:{
      en:"My Sovereign is ever fresh and never tires of giving.",
      hi:"मेरा मालिक नित नया है और देते हुए कभी नहीं थकता।",
      pa:"ਮੇਰਾ ਸਾਹਿਬ ਨਿੱਤ ਨਵਾਂ ਹੈ ਤੇ ਦੇਂਦਿਆਂ ਕਦੇ ਨਹੀਂ ਥੱਕਦਾ।"
    },
    reflection:{
      en:"The shabad begins with a frightened voice. The same voice can still notice a gift today. What did you receive this morning?",
      hi:"शबद की शुरुआत डरे हुए मन से होती है। वही मन आज मिला उपहार भी देख सकता है। इस सुबह आपको क्या मिला?",
      pa:"ਸ਼ਬਦ ਦੀ ਸ਼ੁਰੂਆਤ ਡਰੇ ਹੋਏ ਮਨ ਤੋਂ ਹੁੰਦੀ ਹੈ। ਉਹੀ ਮਨ ਅੱਜ ਮਿਲੀ ਦਾਤ ਨੂੰ ਵੀ ਵੇਖ ਸਕਦਾ ਹੈ। ਇਸ ਸਵੇਰ ਤੁਹਾਨੂੰ ਕੀ ਮਿਲਿਆ?"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.266.KXH2','sg.266.UK4P'],
    meaning:{
      en:"As ill will leaves my own mind, I begin to see friends across creation.",
      hi:"अपने मन से दुर्भावना हटती है तो सारी सृष्टि में मित्र दिखने लगते हैं।",
      pa:"ਆਪਣੇ ਮਨ ਵਿਚੋਂ ਵੈਰ ਜਾਵੇ ਤਾਂ ਸਾਰੀ ਸ੍ਰਿਸ਼ਟੀ ਵਿਚ ਮਿੱਤਰ ਦਿਸਣ ਲੱਗਦੇ ਹਨ।"
    },
    reflection:{
      en:"Someone sends a short reply. Before I decide they meant to hurt me, what have I added to their words?",
      hi:"किसी का बहुत छोटा जवाब आया। यह मानने से पहले कि वे मुझे दुख देना चाहते हैं, देखूँ कि उनके शब्दों में मैंने क्या जोड़ लिया।",
      pa:"ਕਿਸੇ ਦਾ ਬਹੁਤ ਛੋਟਾ ਜਵਾਬ ਆਇਆ। ਇਹ ਮੰਨਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿ ਉਹ ਮੈਨੂੰ ਦੁੱਖ ਦੇਣਾ ਚਾਹੁੰਦੇ ਹਨ, ਵੇਖਾਂ ਕਿ ਉਨ੍ਹਾਂ ਦੇ ਬੋਲਾਂ ਵਿਚ ਮੈਂ ਕੀ ਜੋੜ ਲਿਆ।"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.051'],
    meaning:{
      en:"Hearing even one teaching of the Guru can uncover jewels in our understanding.",
      hi:"गुरु की एक सीख भी ध्यान से सुनें तो अपनी समझ में छिपे रत्न मिल सकते हैं।",
      pa:"ਗੁਰੂ ਦੀ ਇੱਕ ਸਿੱਖਿਆ ਵੀ ਧਿਆਨ ਨਾਲ ਸੁਣੀਏ ਤਾਂ ਆਪਣੀ ਸਮਝ ਵਿਚ ਲੁਕੇ ਰਤਨ ਲੱਭ ਸਕਦੇ ਹਨ।"
    },
    reflection:{
      en:"The prayer that follows asks never to forget the one Giver of all. Whose ordinary work brought your meal to you today?",
      hi:"आगे प्रार्थना है कि सबका एक दाता कभी न भूले। आज किन लोगों की रोज़ की मेहनत से खाना आप तक पहुँचा?",
      pa:"ਅੱਗੇ ਅਰਦਾਸ ਹੈ ਕਿ ਸਭਨਾਂ ਦਾ ਇੱਕ ਦਾਤਾ ਕਦੇ ਨਾ ਭੁੱਲੇ। ਅੱਜ ਕਿਹੜੇ ਲੋਕਾਂ ਦੀ ਰੋਜ਼ ਦੀ ਮਿਹਨਤ ਨਾਲ ਰੋਟੀ ਤੁਹਾਡੇ ਤਕ ਪਹੁੰਚੀ?"
    }
  },
  {
    prayer:'rehraas-sahib',ids:['sg.11.X4LD'],
    meaning:{
      en:"Every living being has a place in the Creator’s play.",
      hi:"कर्ता के खेल में हर जीव की जगह है।",
      pa:"ਕਰਤਾਰ ਦੀ ਖੇਡ ਵਿਚ ਹਰ ਜੀਅ ਦੀ ਥਾਂ ਹੈ।"
    },
    reflection:{
      en:"The next line speaks of meeting and parting. Someone you once saw every day may be glad to hear that you remember them.",
      hi:"अगली पंक्ति में मिलने और बिछड़ने की बात है। कोई जिससे पहले रोज़ मिलते थे, शायद यह जानकर ख़ुश हो कि आप उसे याद करते हैं।",
      pa:"ਅਗਲੀ ਪੰਕਤੀ ਵਿਚ ਮਿਲਣ ਤੇ ਵਿਛੜਨ ਦੀ ਗੱਲ ਹੈ। ਜਿਸ ਨੂੰ ਕਦੇ ਰੋਜ਼ ਮਿਲਦੇ ਸੀ, ਸ਼ਾਇਦ ਉਹ ਜਾਣ ਕੇ ਖ਼ੁਸ਼ ਹੋਵੇ ਕਿ ਤੁਸੀਂ ਉਸ ਨੂੰ ਚੇਤੇ ਕਰਦੇ ਹੋ।"
    }
  },
  {
    prayer:'japji-sahib',ids:['jp.015'],
    meaning:{
      en:"Everyone lives within Hukam, the divine order. That includes me.",
      hi:"सब प्रभु के हुक्म में हैं। मैं भी उसी में हूँ।",
      pa:"ਸਾਰੇ ਪ੍ਰਭੂ ਦੇ ਹੁਕਮ ਵਿਚ ਹਨ। ਮੈਂ ਵੀ ਉਸੇ ਵਿਚ ਹਾਂ।"
    },
    reflection:{
      en:"Guru Nanak next speaks of ego. When a plan changes, how much of my anger comes from thinking the day had to go my way?",
      hi:"आगे गुरु नानक अहं की बात करते हैं। योजना बदली तो मेरे ग़ुस्से का कितना हिस्सा इस ज़िद से आया कि दिन मेरे हिसाब से ही चले?",
      pa:"ਅੱਗੇ ਗੁਰੂ ਨਾਨਕ ਹਉਮੈ ਦੀ ਗੱਲ ਕਰਦੇ ਹਨ। ਵਿਉਂਤ ਬਦਲੀ ਤਾਂ ਮੇਰਾ ਕਿੰਨਾ ਗੁੱਸਾ ਇਸ ਜ਼ਿੱਦ ਤੋਂ ਆਇਆ ਕਿ ਦਿਨ ਮੇਰੇ ਹਿਸਾਬ ਨਾਲ ਹੀ ਲੰਘੇ?"
    }
  },
  {
    prayer:'sukhmani-sahib',ids:['sg.288.MVBF'],
    meaning:{
      en:"Nanak calls living by the Divine Name the most precious wealth.",
      hi:"नानक के लिए प्रभु के नाम को जीवन में उतारना सबसे कीमती धन है।",
      pa:"ਨਾਨਕ ਲਈ ਪ੍ਰਭੂ ਦੇ ਨਾਮ ਨੂੰ ਜੀਵਨ ਵਿਚ ਲਿਆਉਣਾ ਸਭ ਤੋਂ ਕੀਮਤੀ ਧਨ ਹੈ।"
    },
    reflection:{
      en:"I have no more coins after a few minutes of remembrance. What has changed in the way I spend the next hour?",
      hi:"कुछ देर प्रभु को याद करने से जेब में पैसे नहीं बढ़े। अगला घंटा बिताने के मेरे ढंग में क्या बदला?",
      pa:"ਕੁਝ ਚਿਰ ਪ੍ਰਭੂ ਨੂੰ ਯਾਦ ਕਰ ਕੇ ਜੇਬ ਵਿਚ ਪੈਸੇ ਨਹੀਂ ਵਧੇ। ਅਗਲਾ ਘੰਟਾ ਬਿਤਾਉਣ ਦੇ ਮੇਰੇ ਢੰਗ ਵਿਚ ਕੀ ਬਦਲਿਆ?"
    }
  },
  {
    prayer:'anand-sahib',ids:['sg.921.4EN8'],
    meaning:{
      en:"Maya takes hold when we cling so tightly to something that we forget the One.",
      hi:"किसी चीज़ का मोह इतना बढ़ जाए कि प्रभु भूल जाए, यही माया की पकड़ है।",
      pa:"ਕਿਸੇ ਚੀਜ਼ ਦਾ ਮੋਹ ਇੰਨਾ ਵਧ ਜਾਵੇ ਕਿ ਪ੍ਰਭੂ ਭੁੱਲ ਜਾਵੇ ਤਾਂ ਇਹ ਮਾਇਆ ਦੀ ਪਕੜ ਹੈ।"
    },
    reflection:{
      en:"The pauri ends with finding the Divine in the midst of maya. Could the very work that absorbs you become a place to remember?",
      hi:"पौड़ी के अंत में माया के बीच ही प्रभु मिलता है। जिस काम में आप डूब जाते हैं, उसी में प्रभु को याद करने की जगह कैसे बने?",
      pa:"ਪਉੜੀ ਦੇ ਅਖੀਰ ਵਿਚ ਮਾਇਆ ਦੇ ਵਿਚ ਹੀ ਪ੍ਰਭੂ ਮਿਲਦਾ ਹੈ। ਜਿਸ ਕੰਮ ਵਿਚ ਤੁਸੀਂ ਡੁੱਬ ਜਾਂਦੇ ਹੋ, ਉਸੇ ਵਿਚ ਪ੍ਰਭੂ ਨੂੰ ਚੇਤੇ ਕਰਨ ਦੀ ਥਾਂ ਕਿਵੇਂ ਬਣੇ?"
    }
  }
];
