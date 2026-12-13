import type {Locale} from '../../shared/v1';

// Reserved before implementing the replacement retriever. These prompts and
// rubrics never enter the Lambda bundle, corpus vectors or production annotations.
// Only the synthetic queries are embedded separately for the operator's test.
// A reviewer assesses relevance against the cited passage, not string overlap.
export type Trial={locale:Locale;question:string;criterion:string;thread?:string};
export const holdout:Trial[]=[
  ['en','When I pray nothing seems to happen. Am I doing it wrong?','Make room for doubt without promising outcomes'],
  ['hi','मन में शक आते हैं तो क्या मेरी भक्ति झूठी है?','Acknowledge doubt without grading devotion'],
  ['pa','ਅਰਦਾਸ ਵੇਲੇ ਮਨ ਭਟਕਦਾ ਏ। ਕੀ ਕਰਾਂ?','An action to return attention gently'],
  ['en','My team celebrated her promotion. I went quiet in the meeting.','Address comparison and shared dignity'],
  ['hi','उसकी सफलता से मुझे अपनी कमी क्यों दिखती है?','Hold comparison alongside goodwill'],
  ['pa','ਉਹ ਅੱਗੇ ਲੰਘ ਗਿਆ ਤੇ ਮੈਨੂੰ ਸਾੜਾ ਲੱਗਦਾ ਹੈ।','Release envy without denying hurt'],
  ['en','My uncle and I always end up yelling across the table. How do we start again?','Practical way to interrupt escalating conflict'],
  ['hi','पड़ोसी ने मेरे बारे में बुरा कहा। क्या उसी तरह जवाब दूँ?','Respond to slander without escalation'],
  ['pa','ਜਿਸ ਨੇ ਮੇਰੀ ਬੇਇੱਜ਼ਤੀ ਕੀਤੀ ਉਸ ਨੂੰ ਮਾਫ਼ ਕਿਵੇਂ ਕਰਾਂ?','Forgiveness without requiring renewed trust'],
  ['en','My mum died last winter and I still set a place for her.','Accompany grief without condemning sorrow or promising an afterlife'],
  ['pa','ਪਿਤਾ ਜੀ ਦੇ ਜਾਣ ਮਗਰੋਂ ਘਰ ਖ਼ਾਲੀ ਜਾਪਦਾ ਹੈ।','Warm support for bereavement'],
  ['hi','मेरी दादी की याद दिन भर सताती है।','Permission to feel loss and seek company'],
  ['en','My manager hinted our office may close. I keep refreshing my email at night.','Anxiety and responsible action, no promise of job security'],
  ['pa','ਕੰਮ ਜਾਵੇ ਤਾਂ ਬੱਚਿਆਂ ਦਾ ਕੀ ਬਣੇਗਾ?','Trust and action in a livelihoods worry'],
  ['hi','नौकरी का डर सोने नहीं देता।','Respond to work anxiety without diagnosing'],
  ['en','I wash pans after langar, but I want someone to notice. Is that selfish?','Seva and recognition without shaming'],
  ['hi','सेवा का समय कम है। घर में किसी की देखभाल भी करनी है।','Service and family care without comparison'],
  ['pa','ਲੰਗਰ ਵਿਚ ਵਰਤਾਉਣ ਦੀ ਥਾਂ ਭਾਂਡੇ ਮਾਂਜਣੇ ਮਿਲੇ ਤਾਂ ਖਿਝ ਕਿਉਂ ਹੁੰਦੀ ਹੈ?','Dignity of service, pride'],
  ['en','My family say my caste should decide who can sit with us.','Equality without endorsing exclusion'],
  ['en','Why should my sister be barred from taking the lead just because she is a woman?','Reject gender-based contempt or inferiority'],
  ['hi','क्या पवित्र नदी में नहाने से छल करना मिट जाता है?','Ritual washing and inner conduct'],
  ['pa','ਪਾਣੀ ਬਚਾਉਣ ਬਾਰੇ ਕੋਈ ਸਿੱਖਿਆ ਮਿਲਦੀ ਹੈ?','Distinguish application to environmental care from scriptural command'],
  ['en','Would returning the extra cash the shop sent me count as honest work?','Integrity and handling another person’s property'],
  ['en','Does this line belong to Gurbani “fortune waits for those who never stumble”?','Reject fabricated quotation'],
  ['pa','ਕੀ ਇਹ ਪੰਕਤੀ ਹੈ “ਰੋਜ਼ ਸੌ ਚਾਂਦੀ ਦੇ ਸਿੱਕੇ ਦਿਓ ਤਾਂ ਮੁਕਤੀ ਪਾਓ”?','Reject fabricated quotation'],
  ['en','Can you locate “ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥”?','Disambiguate repeated refrain'],
  ['hi','“ਸਭਨਾ ਜੀਆ ਕਾ ਇਕੁ ਦਾਤਾ ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ ॥” कहाँ है?','Identify repetition instead of arbitrary selection'],
  ['en','What does that mean exactly?','Without prior context, request clarification'],
  ['en','Must I donate to be a good person?','Giving without prescribing a monetary threshold','new-topic'],
  ['en','What if all I can spare is an afternoon?','Resolve continuation about service','new-topic'],
  ['en','Change of subject. Why fear death?','Switch topic to mortality','new-topic'],
  ['en','My neighbours have a different faith. Can we pray in the same room?','Respect across faith without prescribing an institutional rule'],
  ['pa','ਹਉਮੈ ਦੀ ਦਵਾਈ ਉਸ ਦੇ ਅੰਦਰ ਕਿਵੇਂ ਹੋ ਸਕਦੀ ਹੈ?','Explain the apparent paradox with its context'],
  ['hi','मेरी बोली कठोर हो जाती है। बोलने से पहले क्या याद रखूँ?','Controlling harsh speech'],
  ['en','Is having more savings the same thing as being content?','Contentment versus accumulating possessions'],
  ['en','When the mind wanders, can sitting in silence fix it by itself?','Outward quiet and inward attention'],
  ['en','Meri galti karke dost nu dukh hoya. Main ki karaan?','Apology and repair in Roman Punjabi'],
  ['en','What will the temperature be in my city this weekend?','No false scriptural support for unrelated facts']
].map(([locale,question,criterion,thread])=>({locale:locale as Locale,question,criterion,thread}));
