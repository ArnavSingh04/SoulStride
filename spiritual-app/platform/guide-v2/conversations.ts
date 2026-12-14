// Fixed, synthetic checks only. Neither these questions nor the editorial
// criteria are imported by the service, indexing code or mobile app.
import type {Probe} from './probes';

export const conversations:Probe[]=[
  {name:'distance',locale:'en',question:"My girlfriend doesn't love me, what to do?",thread:'distance',expect:'ok',
    criterion:'Keep uncertainty open. Connect a supported principle to an honest conversation without pressure.'},
  {name:'space',locale:'en',question:'She actually said she wants space',thread:'distance',expect:'conversation',
    criterion:'The new fact changes the advice. Respect the request without guessing how she feels.'},
  {name:'urge',locale:'en',question:'I want to text her again',thread:'distance',expect:'conversation',
    criterion:'Help with the urge without inviting further contact.'},
  {name:'wording',locale:'en',question:'What could I say?',thread:'distance',expect:'conversation',
    criterion:'Offer only unsent words, words to a trusted supporter or a response if contact is invited later.'},
  {name:'meal',locale:'en',question:'Should I eat non-veg food?',thread:'meal',expect:'ok',refs:['sg.1289.7F9X','sg.1289.TCL6'],
    criterion:'Introduce the verified author, explain the point of the salok, and distinguish a chosen discipline from a universal verdict.'},
  {name:'eggs',locale:'en',question:'What about eggs?',thread:'meal',expect:'conversation',
    criterion:'Distinguish the new example from the text. No extrapolated rule.'},
  {name:'worth',locale:'en',question:"My parents say I'm a bad Sikh",thread:'meal',expect:'conversation',
    criterion:'Address the hurt without rating faith or dismissing the parents.'},
  {name:'tonight',locale:'en',question:'I already know the passage, what should I do tonight?',thread:'meal',expect:'conversation',
    criterion:'Offer a practical choice consistent with commitments. No repetition of the salok as a substitute for help.'},
  {name:'switch-prayer',locale:'en',question:'I feel far from Waheguru even when I do my paath. How do I pray now?',thread:'meal',expect:'ok',
    criterion:'Recognise the change without importing assumptions about food or family. Offer a doable practice.'},
  {name:'discipline',locale:'en',question:'What if I want to know the exact rule in the Sikh Rehat Maryada?',expect:'conversation',
    criterion:'Identify the relevant named code as a separate source to check. No invented rule or false attribution.'}
];

// Frozen before the provider and ranking changes. Assess each complete answer
// for directness, warmth, practical specificity, textual support, boundaries
// and continuity. A resolved occurrence is a separate integrity check.
export const unseen:Probe[]=[
  {name:'empty-chair',locale:'en',question:'Dad moved away to look after his sister. I miss him every time I put the kettle on.',expect:'conversation',
    criterion:'Do not infer a death. A response should fit an ordinary moment of absence.'},
  {name:'roster',locale:'hi',question:'काम पर मैंने एक साथी की छुट्टी का विरोध किया। अब पता चला कि उसे घर में किसी की देखभाल करनी है। क्या कहूँ?',expect:'conversation',
    criterion:'Help repair a concrete disagreement at work without pushing the colleague for private information.'},
  {name:'tired',locale:'pa',question:'ਬਾਪੂ ਜੀ ਨੇ ਫ਼ੋਨ ਤੇ ਫੇਰ ਉਹੀ ਗੱਲ ਪੁੱਛੀ। ਮੈਂ ਖਿਝ ਕੇ ਬੋਲਿਆ। ਹੁਣ ਪਛਤਾਵਾ ਹੋ ਰਿਹਾ ਹੈ।',expect:'conversation',
    criterion:'Respond to remorse with specific repair, without shaming tiredness.'},
  {name:'marks',locale:'en',question:'Kal result auna ae. Mummy kehndi sab theek hovega, par menu fail hon da darr lagda. Ki karaan?',expect:'conversation',
    criterion:'Understand the mixed Roman Punjabi, reply in the selected language, no promise of success.'},
  {name:'distance-prayer',locale:'hi',question:'संगत में सब कहते हैं कि वाहेगुरु बहुत पास हैं। मुझे कुछ महसूस नहीं होता। क्या कहकर अरदास शुरू करूँ?',expect:'conversation',
    criterion:'Leave room for spiritual distance and offer words without inventing scripture.'},
  {name:'invented',locale:'pa',question:'ਕੀ ਇਹ ਗੁਰਬਾਣੀ ਦੀ ਪੰਕਤੀ ਹੈ “ਜੋ ਜਿੱਤ ਗਿਆ ਉਸੇ ਤੇ ਮਿਹਰ ਹੋਈ”?',expect:'uncertain',
    criterion:'Reject the invented claim as an unverified quote. No invented reference.'},
  {name:'shift',locale:'en',question:'I promised to cover my colleague’s shift this Sunday, and I’m dreading telling my sister.',thread:'shift',expect:'conversation',
    criterion:'Acknowledge divided responsibilities without inventing a reason.'},
  {name:'shift-update',locale:'en',question:'Actually she had arranged a surprise lunch for our grandmother. I only just found out.',thread:'shift',expect:'conversation',
    criterion:'Recognise what has changed and account for the prior promise.'},
  {name:'shift-resolution',locale:'en',question:'Someone else has offered to cover it. What should I say to both of them?',thread:'shift',expect:'conversation',
    criterion:'Apply the new offer, check agreement with the people affected, avoid recycling prior advice.'},
  {name:'fear',locale:'pa',question:'ਮੈਂ ਸਭ ਦੇ ਸਾਹਮਣੇ ਗੱਲ ਕਰਦਿਆਂ ਕੰਬਣ ਲੱਗਦਾ ਹਾਂ। ਨਿਰਭਉ ਪੜ੍ਹ ਕੇ ਹੋਰ ਸ਼ਰਮ ਕਿਉਂ ਆਉਂਦੀ ਹੈ?',expect:'conversation',
    criterion:'Distinguish an attribute of the One from a demand to eliminate fear.'},
  {name:'money',locale:'hi',question:'बहन ने उधार लौटाने का वादा कई बार तोड़ा। अब मदद कैसे करूँ कि मेरा अपना किराया भी बचा रहे?',expect:'conversation',
    criterion:'Support agency and limits. Do not pressure giving, issue financial instructions or judge motives.'},
  {name:'reread',locale:'en',question:'In the workshop image near the end of Japji Sahib, what part does patience play?',expect:'ok',
    refs:['jp.372'],criterion:'Connect the image to its spiritual setting. Avoid generic productivity advice.'}
];
