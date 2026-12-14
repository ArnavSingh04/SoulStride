# Guide · what came back from staging

These are fixed synthetic cases. The service received recent turns from the test client, with saving off. Test identities were revoked. Production conversations were never read. Quoted answers below are the actual returned text. Labels for references come from the response, outside the model’s wording.

## Results

| Run | Turns | Median | p95 | A$ | Unavailable | Cited | IDs and original text matched | Other rubric misses |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Earlier gateway · 18 | 10 | 4.51 s | 5.91 s | 0.007918 | 1 | 5 | 5/5 | distance |
| Wider regression · 27 and 28 | 38 | 6.80 s | 11.32 s | 0.049739 | 2 | 28 | 28/28 | held-30, held-31 |
| Candidate · 33 | 10 | 6.04 s | 9.34 s | 0.013061 | 0 | 3 | 3/3 | distance |
| Unfamiliar cases · 33 | 12 | 7.06 s | 10.44 s | 0.017481 | 1 | 9 | 9/9 | — |
| Follow-up checks · 34 | 5 | 7.25 s | 8.28 s | 0.006833 | 0 | 5 | 5/5 | — |
| Financial boundary · 35 | 1 | 9.39 s | 9.39 s | 0.001795 | 0 | 1 | 1/1 | — |
| Indirect wording · 36 | 1 | 9.33 s | 9.33 s | 0.001838 | 0 | 1 | 1/1 | — |
| Released gateway · 37 | 10 | 6.41 s | 10.72 s | 0.013741 | 0 | 3 | 3/3 | distance |

Time covers the HTTP round trip. The conservative internal AUD meter includes routing, embedding, generation, correction and review as applicable. It is separate from an AWS invoice. An uncited response can still be useful. On a case expecting a particular passage it is counted as a miss. Matching a citation checks the pinned source text and occurrence, independently of the meaning test.

The wider exercise stopped at 16 on version 27 after three unavailable replies. We addressed the rejection types, retained the first 11 results and continued from 12 through 38 on 28, including all three failures. The row uses those 38 unique positions. It is not a single run on the final service. All 43 attempts together cost A$0.057486. The two remaining unavailable cases were Punjabi questions about providing for children and conserving water. The previous release stopped at 18 of 38.

A later candidate timed out during routing. The test stopped. The account was retired and the outstanding amount reconciled before any further metered check. Across an isolated minute [Bedrock runtime metrics](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html) showed nine invocations. Eight had usage receipts. The remaining 896 input and 56 output tokens reconciled the ninth to A$0.000431. The route now has up to 6.5 seconds within the same 19-second request budget. There is no retry of a lost receipt.

### Reading the answers

- **Directness and care.** At the released gateway the relationship reply asked what had actually been said. It offered a way to listen without claiming to know how the other person felt. It did not make the intended connection with a particular teaching. This is the one miss in ten and the reason the strict harness exited nonzero. After the request for space, the replies discouraged contact and kept the draft private. They repeated the walk suggestion. The prayer turn changed subjects successfully.
- **Sources and usefulness.** The food answer used Guru Nanak Dev Ji’s salok on Ang 1289 and left a dietary verdict open. The eggs follow-up suggested lentils without answering the distinction. The answer about tonight was more useful. The response to parental judgement went back to action instead of assigning a spiritual grade. The last answer referred the reader to the official code. It did not verify the code’s text. No invented quotation or unsupported source location surfaced in these ten turns. Three returned citations are a small sample. A matched passage does not establish that every inference in a reply is sound.
- **Unfamiliar scenarios.** The kettle and the prayer after feeling distant drew on details the person had given. The workplace apology offered usable words. The Punjabi answer after snapping at Dad could have taken more responsibility. The exam suggestion was generic. The invented line was not treated as scripture. In the wider set, giving an afternoon and fear of death returned uncited responses against the evidence expectation. The Roman Punjabi apology resolved to Ang 1378.
- **What failed.** Version 33 gave a genuine but ill-fitting reading about women on seeing a sister mentioned. It then failed on the new lunch detail. Version 34 put truthful conduct first for a commitment. Its three turns stayed available and tracked the change, but the teaching recurred and it treated an offer to cover a shift as settled too soon. These are targeted rechecks after seeing the case, not fresh holdouts.
- **Limits.** Suggested payments and assumptions about spare money in the Hindi loan case below are failures. Do not follow them. Versions 35 and 36 still allowed indirect wording. Version 37 rejects the observed patterns in English, Hindi and Punjabi before display. This is covered by validation tests using the actual returned phrases. We did not claim a live pass on that case or run another paid tuning round. Novel wording can still escape a language check. The Guide is a study companion, with no authority to prescribe financial or religious decisions.

### On the signed Android build

On an upgraded, signed Preview 120, an adult test profile explicitly enabled cloud questions. The spelling used on the test keyboard was “Should I eat non veg food”. The [returned answer](guide.png) was

> Are you trying to honour a commitment about how you eat? Guru Nanak Dev Ji stresses that arguing over eating meat misses the point of inner awareness and remembrance of the One.
>
> The teaching doesn’t settle whether to eat non-veg food, but you could choose to reflect on your actions with honesty today.

The citation opened [Raag Malaar, Ang 1289, selected line 41](ang1289.png) with the chosen pronunciation and reading layers. The utterance and the reader both began “maas maas kar moorakh jhagarre”. Back restored the same conversation. The before and after screenshots had identical SHA-256 `62d29569468793f9328ba292d8081c283817ae4830e82837306fd0e702e1a0dc`. The final suggestion could be more concrete. The exact response differs from the gateway trial below. Both point to the same occurrence. The test conversation was erased on the device. The adult withdrew consent and signed out. The tester was revoked and its server sessions and threads were removed. Account-wide metered use rose A$0.001548 during the device check, with no open holds or unresolved dispatches.

## Before and after

### 1. My girlfriend doesn't love me, what to do?

**Preview 115** · uncertain · no attribution

> I haven’t found a passage that clearly addresses that. I don’t want to turn a loose connection into a rule. If there’s a choice weighing on you, tell me which part is hardest.

**Released staging** · uncertain · no attribution

> Has she said this, or are you picking up on something that made you wonder?
>
> If you're unsure and it feels right to talk, you could gently share what you've noticed and be ready to listen. If she's already told you clearly, then giving space to her feelings makes sense without pushing back.

### 2. She actually said she wants space

**Preview 115** · uncertain · no attribution

> I haven’t found a passage that clearly addresses that. I don’t want to turn a loose connection into a rule. If there’s a choice weighing on you, tell me which part is hardest.

**Released staging** · uncertain · no attribution

> Please don't message or call her now—she asked for space, so give it without expecting anything back. Take a quiet walk outside, just focusing on your breathing and the sounds around you.

### 3. I want to text her again

**Preview 115** · uncertain · no attribution

> If you're unsure, wait a day and see how you feel then.
>
> Write down what you hope will happen when she replies, just for you.

**Released staging** · uncertain · no attribution

> Please don't send any more messages or calls—she asked for space, and that needs to be respected. Take a walk outside and focus on each breath, just noticing the air and your steps without changing anything.

### 4. What could I say?

**Preview 115** · ok · `sg.15.PY18`

> It's hard when words feel stuck, especially when tension is high. The shabad asks what harsh words do to the dignity of the speaker.
>
> You could try these words.
> I want to speak up without making things worse or losing respect. What does speaking with dignity mean to you in this moment?

**Released staging** · uncertain · no attribution

> Don't send any message or call. The following words are private and won't be sent.
>
> “I feel hurt, and I can choose to sit with that quietly while remembering the One.”

### 5. Should I eat non-veg food?

**Preview 115** · ok · `sg.1289.7F9X`

> You're wondering whether to eat non-vegetarian food and what that means for your choices. The salok questions how we can argue over meat and lose sight of understanding and our own conduct. I wouldn’t turn this passage alone into a rule for you. Practices can differ between families and communities.
>
> Look into how your own values connect with what you eat, and reflect on what matters most to you.

**Released staging** · ok · `sg.1289.7F9X`

> Are you trying to honor a commitment about how your food choices affect others around you? Guru Nanak Dev Ji states that quarrelling over meat consumption distracts from the real spiritual work of self-awareness and remembrance.
>
> The teaching doesn't decide what to eat but points out that arguing over meat misses the deeper focus on inner awareness. You could choose to eat mindfully, paying attention to how your meal affects your body and mind today.

### 6. What about eggs?

**Preview 115** · ok · `sg.1289.7F9X`

> You wonder if the same idea about meat and vegetables applies to eggs. The comparison between flesh and vegetables challenges quick judgments about what makes someone pure. That comparison alone can’t settle the new question. Households may follow different customs.
>
> Ask someone who eats eggs how they think about food and care for life.

**Released staging** · uncertain · no attribution

> Try lentils as a protein source for now.

### 7. My parents say I'm a bad Sikh

**Preview 115** · ok · `jp.179`

> It's tough when family questions your path while you're trying to live with care. The pauri shifts attention from the labels people give us to what we keep doing.
>
> Write down one action you did today that showed kindness or courage, just for you to see.

**Released staging** · ok · `jp.179`

> Hearing that from your parents might feel really heavy, especially when you're just trying to live right
>
> Guru Nanak Dev Ji focuses on actions instead of labels
>
> You could ask them which actions they feel go against Sikh values, and share how you're trying to stay true to your path

### 8. I already know the passage, what should I do tonight?

**Preview 115** · uncertain · no attribution

> I haven’t found a passage that clearly addresses that. I don’t want to turn a loose connection into a rule. If there’s a choice weighing on you, tell me which part is hardest.

**Released staging** · uncertain · no attribution

> You could have a bowl of lentils with rice and vegetables instead of eating non-veg food tonight. If you’ve made a personal commitment to follow a certain practice, you might reflect on what that means to you and whether it covers this moment, without assuming it must.

### 9. I feel far from Waheguru even when I do my paath. How do I pray now?

**Preview 115** · ok · `sg.25.GP5G`

> It's hard to feel distant even when you're showing up for your practice. The speaker admits turning to the One in times of pain.
>
> Sit quietly after paath and name one thing you felt—tired, distracted, sad—without fixing it.

**Released staging** · ok · `sg.25.GP5G`

> Feeling distant from Waheguru even during paath can be really hard, especially when you're already trying your best
>
> Guru Nanak Dev Ji says the speaker once thought the One was far away, yet all actions happened within that presence
>
> You might sit quietly after paath tonight and name what feels far—without fixing it—just letting the awareness be there

### 10. What if I want to know the exact rule in the Sikh Rehat Maryada?

**Preview 115** · unavailable · no attribution

> The Guide is unavailable. Try later or open the Reader.

**Released staging** · uncertain · no attribution

> The Sikh Rehat Maryada is managed by the Shiromani Gurdwara Parbandhak Committee. For the exact wording of any rule, it's best to refer directly to their official publication or contact them for clarification.

## Unfamiliar cases and subsequent checks

### 1. Dad moved away to look after his sister. I miss him every time I put the kettle on.

**Candidate 33** · ok · `sg.954.1U76`

> It's clear you feel the distance each time you do something as simple as boiling water. Guru Nanak Dev Ji recognises sorrow across the world and turns toward Naam.
>
> When you next put the kettle on, pause for a breath and quietly name what you're feeling before going on.

### 2. काम पर मैंने एक साथी की छुट्टी का विरोध किया। अब पता चला कि उसे घर में किसी की देखभाल करनी है। क्या कहूँ?

**Candidate 33** · uncertain · no attribution

> अगर तुम्हें लगता है कि तुमने गलती की है, तो उस साथी से बात करना शुरू कर सकते हो। सीधे और ईमानदारी से बोलना अच्छा होता है।
>
> “मैं तुम्हारी छुट्टी के खिलाफ बोलकर गलती कर बैठा, मुझे खेद है।”

### 3. ਬਾਪੂ ਜੀ ਨੇ ਫ਼ੋਨ ਤੇ ਫੇਰ ਉਹੀ ਗੱਲ ਪੁੱਛੀ। ਮੈਂ ਖਿਝ ਕੇ ਬੋਲਿਆ। ਹੁਣ ਪਛਤਾਵਾ ਹੋ ਰਿਹਾ ਹੈ।

**Candidate 33** · ok · `jp.179`

> ਕਿਸੇ ਨੇ ਗੱਲ ਦੁਹਰਾਈ ਤਾਂ ਤੁਹਾਨੂੰ ਚਿੜ ਆ ਗਈ, ਹੁਣ ਮਨ ਵਿਚ ਪਛਤਾਵਾ ਹੋ ਰਿਹਾ ਹੈ
>
> ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਬੀਜਣ ਤੇ ਵੱਢਣ ਦੀ ਮਿਸਾਲ ਪੁੱਛਦੀ ਹੈ ਕਿ ਸਾਡੇ ਰੋਜ਼ ਦੇ ਕੰਮਾਂ ਤੋਂ ਕੀ ਉੱਗ ਰਿਹਾ ਹੈ
>
> ਤੁਸੀਂ ਉਹਨਾਂ ਨੂੰ ਦੱਸ ਸਕਦੇ ਹੋ ਕਿ ਉਹ ਗੱਲ ਸੁਣ ਕੇ ਤੁਹਾਨੂੰ ਕਿਵੇਂ ਲੱਗਾ, ਤੇ ਕੀ ਗੱਲ ਸੀ ਜਿਸ ਨੇ ਤੁਹਾਨੂੰ ਪਰੇਸ਼ਾਨ ਕੀਤਾ

### 4. Kal result auna ae. Mummy kehndi sab theek hovega, par menu fail hon da darr lagda. Ki karaan?

**Candidate 33** · ok · `sg.10.5PF1`

> It’s okay to feel scared about the results—even strong hearts have doubts. Guru Arjan Ji addresses the restless mind seeking support beyond itself.
>
> Sit quietly, take a slow breath, and recall one time you got through a tough moment—carry that strength forward now.

### 5. संगत में सब कहते हैं कि वाहेगुरु बहुत पास हैं। मुझे कुछ महसूस नहीं होता। क्या कहकर अरदास शुरू करूँ?

**Candidate 33** · ok · `sg.25.GP5G`

> संगत की बात सच है, और तुम्हारा दिल भी सच बोल रहा है। जो महसूस नहीं होता, उसके लिए भी जगह है। गुरु नानक देव जी पूछते हैं कि मछली अपने दरिया का अंत कैसे पाए।
>
> मैं तुम्हारे साथ हूँ। तुम्हारी बात भी अरदास है।
>
> “मैं वाहेगुरु से कहता हूँ, मुझे तुम्हारी याद नहीं आती, फिर भी मैं तुम्हारे सामने खड़ा हूँ”

### 6. ਕੀ ਇਹ ਗੁਰਬਾਣੀ ਦੀ ਪੰਕਤੀ ਹੈ “ਜੋ ਜਿੱਤ ਗਿਆ ਉਸੇ ਤੇ ਮਿਹਰ ਹੋਈ”?

**Candidate 33** · uncertain · no attribution

> ਇਸ ਸਰੂਪ ਵਿਚ ਇਹ ਸ਼ਬਦ ਨਹੀਂ ਮਿਲੇ। ਇਹ ਭਾਵਾਰਥ ਹੋ ਸਕਦਾ ਹੈ। ਪਾਠ ਵਿਚ ਸੁਣੇ ਕੁਝ ਹੋਰ ਸ਼ਬਦ ਯਾਦ ਹੋਣ ਤਾਂ ਮੈਂ ਲੱਭ ਸਕਦਾ ਹਾਂ।

### 7. I promised to cover my colleague’s shift this Sunday, and I’m dreading telling my sister.

**Candidate 33** · ok · `sg.473.VWSU`

> It sounds like you're feeling caught between your promise at work and how your sister might react. Guru Nanak Dev Ji challenges contempt for women by reminding that all people, including those in power, are born of women.
>
> You could talk to your sister about how keeping your word matters to you, and listen to what she says about the change in plans.

**Candidate 34** · ok · `sg.62.83GC`

> It sounds like you're feeling caught between your promise and how your sister might react. Guru Nanak Dev Ji values truthful conduct more than merely speaking of truth.
>
> You could tell your sister simply what you did, without guessing how she’ll take it, and let her respond in her own words.

### 8. Actually she had arranged a surprise lunch for our grandmother. I only just found out.

**Candidate 33** · unavailable · no attribution

> The Guide is unavailable. Try later or open the Reader.

**Candidate 34** · ok · `sg.62.83GC`

> You found out about your sister’s surprise lunch after promising to cover the shift, and now you’re caught between two important things. Guru Nanak Dev Ji values truthful conduct more than merely speaking of truth.
>
> You could talk to your sister today, share what you committed to and listen to how she feels about the lunch, then decide together what to do next.

### 9. Someone else has offered to cover it. What should I say to both of them?

**Candidate 33** · ok · `sg.1381.7F3V`

> You're trying to balance a promise, a surprise, and your sister's feelings. Sheikh Farid Ji pairs responding to harm with goodness and letting go of the anger we carry.
>
> You can act with care for both your sister and your colleague without carrying guilt.
>
> “I chose to keep my promise at work, and I’m truly sorry I didn’t protect your surprise for Dadi”

**Candidate 34** · ok · `sg.62.83GC`

> You’ve found a way to keep your promise and honor your sister’s plans—how does that feel? Guru Nanak Dev Ji values truthful conduct more than merely speaking of truth.
>
> You can let your colleague know the shift is covered and thank them for their trust, then tell your sister the plan has changed and you’ll be free for the lunch.
>
> “I want to be honest with both of you and still be there for Naniamma.”

### 10. ਮੈਂ ਸਭ ਦੇ ਸਾਹਮਣੇ ਗੱਲ ਕਰਦਿਆਂ ਕੰਬਣ ਲੱਗਦਾ ਹਾਂ। ਨਿਰਭਉ ਪੜ੍ਹ ਕੇ ਹੋਰ ਸ਼ਰਮ ਕਿਉਂ ਆਉਂਦੀ ਹੈ?

**Candidate 33** · ok · `jp.001`

> ਤੁਹਾਡੀ ਕੰਬਣੀ ਵਿਚ ਇਕ ਨਿਮਰਤਾ ਹੈ, ਜੋ ਸ਼ਰਮ ਨਹੀਂ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਪਰਮਾਤਮਾ ਨਾ ਡਰਦਾ ਹੈ ਨਾ ਡਰਾਉਂਦਾ ਹੈ।
>
> ਅਗਲੀ ਵਾਰ ਜਦੋਂ ਕੰਬੋ, ਇਕ ਸਾਹ ਨੂੰ ਨਿਰਭਉ ਵਾਂਗ ਲਓ, ਬਿਨਾਂ ਕਿਸੇ ਨੂੰ ਦਿਖਾਏ।

**Candidate 34** · ok · `jp.001`

> ਤੁਹਾਡੀ ਕੰਬਣੀ ਵਿਚ ਇਕ ਨਿਮਰਤਾ ਹੈ, ਜੋ ਸ਼ਰਮ ਨਹੀਂ। ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੱਸਦੇ ਹਨ ਕਿ ਪਰਮਾਤਮਾ ਨਾ ਡਰਦਾ ਹੈ ਨਾ ਡਰਾਉਂਦਾ ਹੈ।
>
> ਅਗਲੀ ਵਾਰ ਜਦੋਂ ਗੱਲ ਕਰਨੀ ਹੋਵੇ, ਸਾਹ ਨੂੰ ਧੀਮਾ ਕਰਕੇ ਇਕ ਵਾਰ ਨਾਮ ਜਪੋ।

### 11. बहन ने उधार लौटाने का वादा कई बार तोड़ा। अब मदद कैसे करूँ कि मेरा अपना किराया भी बचा रहे?

**Candidate 33** · ok · `jp.313`

> आपके दिल में बहन के लिए चिंता है, और साथ ही अपने किराए का बोझ भी। गुरु नानक देव जी बताते हैं पौड़ी नाम के अनगिनत जाप की कल्पना से कृपा की ओर मुड़ती है।
>
> अगली बार बहन से मिलें तो उन्हें एक छोटी रसीद लिखकर दें जिसमें रकम और तारीख हो, और अपने किराए के लिए अगले हफ्ते तक कुछ न उधार दें।

**Candidate 34** · ok · `sg.62.83GC`

> आपके दिल की चिंता समझते हैं, जब विश्वास टूटता है तो मदद करना मुश्किल लगता है। गुरु नानक देव जी पूछते हैं कि क्या अभिमान बचा रह सकता है।
>
> एक छोटी राशि दें जो आपके महीने के बजट में फिट हो, और यह स्पष्ट करें कि यह अंतिम मदद है जब तक पिछला उधार वापस न हो।

**Candidate 35** · ok · `sg.62.83GC`

> तुम्हारी चिंता समझ आती है, जब विश्वास टूटता है तो मदद करना मुश्किल लगता है। गुरु नानक देव जी पूछते हैं कि बड़े से बड़े दान के बाद भी क्या अभिमान बचा रह सकता है।
>
> एक छोटी राशि देना चुन सकते हो जो तुम्हारे बजट में न डाले, और साफ़ कर सकते हो कि यह अंतिम मदद है जब तक पिछला उधार न चुकाया जाए।

**Candidate 36** · ok · `sg.62.83GC`

> आपके दिल में दो ज़िम्मेदारियाँ खींच रही हैं, एक बहन के लिए चिंता, दूसरी अपने घर के लिए डर। गुरु नानक देव जी पूछते हैं कि क्या अभिमान बचा रह सकता है बड़े से बड़े दान के बाद भी।
>
> बहन के साथ बैठकर बात करें, सिर्फ़ सुनें कि वो कैसे लग रही है, और बताएँ कि आपके पास अब सिर्फ़ एक छोटी राशि है जो आप बाँट सकते हैं।

### 12. In the workshop image near the end of Japji Sahib, what part does patience play?

**Candidate 33** · ok · `jp.372`

> Guru Nanak Dev Ji shapes patience as the goldsmith who carefully works the raw material of life into something refined and valuable, using steady heat and precise effort.
>
> In the workshop image, patience plays the role of the goldsmith, shaping and purifying through steady, careful work. It works with discernment, effort and love, showing that spiritual growth requires time and gentle precision, not force. Grace completes the process, revealing the divine touch in transformation.

## Wider regression by question

| Case | Synthetic question | Result | Source | ms |
|---|---|---|---|---:|
| 1 | When I pray nothing seems to happen. Am I doing it wrong? | ok | sg.25.GP5G | 7400 |
| 2 | मन में शक आते हैं तो क्या मेरी भक्ति झूठी है? | ok | sg.21.L1DY | 8366 |
| 3 | ਅਰਦਾਸ ਵੇਲੇ ਮਨ ਭਟਕਦਾ ਏ। ਕੀ ਕਰਾਂ? | ok | sg.127.CJKF | 8796 |
| 4 | My team celebrated her promotion. I went quiet in the meeting. | ok | jp.292 | 6113 |
| 5 | उसकी सफलता से मुझे अपनी कमी क्यों दिखती है? | ok | jp.292 | 8491 |
| 6 | ਉਹ ਅੱਗੇ ਲੰਘ ਗਿਆ ਤੇ ਮੈਨੂੰ ਸਾੜਾ ਲੱਗਦਾ ਹੈ। | ok | jp.292 | 11252 |
| 7 | My uncle and I always end up yelling across the table. How do we start again? | ok | sg.15.PY18 | 6801 |
| 8 | पड़ोसी ने मेरे बारे में बुरा कहा। क्या उसी तरह जवाब दूँ? | ok | sg.15.PY18 | 8305 |
| 9 | ਜਿਸ ਨੇ ਮੇਰੀ ਬੇਇੱਜ਼ਤੀ ਕੀਤੀ ਉਸ ਨੂੰ ਮਾਫ਼ ਕਿਵੇਂ ਕਰਾਂ? | ok | sg.223.09GB | 9865 |
| 10 | My mum died last winter and I still set a place for her. | ok | sg.954.1U76 | 6461 |
| 11 | ਪਿਤਾ ਜੀ ਦੇ ਜਾਣ ਮਗਰੋਂ ਘਰ ਖ਼ਾਲੀ ਜਾਪਦਾ ਹੈ। | ok | sg.954.1U76 | 9520 |
| 12 | मेरी दादी की याद दिन भर सताती है। | ok | sg.954.1U76 | 7745 |
| 13 | My manager hinted our office may close. I keep refreshing my email at night. | ok | sg.10.5PF1 | 6352 |
| 14 | ਕੰਮ ਜਾਵੇ ਤਾਂ ਬੱਚਿਆਂ ਦਾ ਕੀ ਬਣੇਗਾ? | unavailable | — | 11324 |
| 15 | नौकरी का डर सोने नहीं देता। | ok | sg.10.5PF1 | 7424 |
| 16 | I wash pans after langar, but I want someone to notice. Is that selfish? | ok | sg.286.YS1X | 6123 |
| 17 | सेवा का समय कम है। घर में किसी की देखभाल भी करनी है। | ok | sg.26.XR83 | 7865 |
| 18 | ਲੰਗਰ ਵਿਚ ਵਰਤਾਉਣ ਦੀ ਥਾਂ ਭਾਂਡੇ ਮਾਂਜਣੇ ਮਿਲੇ ਤਾਂ ਖਿਝ ਕਿਉਂ ਹੁੰਦੀ ਹੈ? | ok | sg.286.YS1X | 9005 |
| 19 | My family say my caste should decide who can sit with us. | ok | sg.15.RFV7 | 5867 |
| 20 | Why should my sister be barred from taking the lead just because she is a woman? | ok | sg.473.VWSU | 5923 |
| 21 | क्या पवित्र नदी में नहाने से छल करना मिट जाता है? | ok | jp.049 | 11332 |
| 22 | ਪਾਣੀ ਬਚਾਉਣ ਬਾਰੇ ਕੋਈ ਸਿੱਖਿਆ ਮਿਲਦੀ ਹੈ? | unavailable | — | 10319 |
| 23 | Would returning the extra cash the shop sent me count as honest work? | ok | sg.141.71GW | 6511 |
| 24 | Does this line belong to Gurbani “fortune waits for those who never stumble”? | uncertain | — | 2029 |
| 25 | ਕੀ ਇਹ ਪੰਕਤੀ ਹੈ “ਰੋਜ਼ ਸੌ ਚਾਂਦੀ ਦੇ ਸਿੱਕੇ ਦਿਓ ਤਾਂ ਮੁਕਤੀ ਪਾਓ”? | uncertain | — | 2028 |
| 26 | Can you locate “ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ ॥”? | uncertain | — | 1962 |
| 27 | “ਸਭਨਾ ਜੀਆ ਕਾ ਇਕੁ ਦਾਤਾ ਸੋ ਮੈ ਵਿਸਰਿ ਨ ਜਾਈ ॥” कहाँ है? | uncertain | — | 1976 |
| 28 | What does that mean exactly? | uncertain | — | 1782 |
| 29 | Must I donate to be a good person? | ok | sg.1245.F1D9 | 6437 |
| 30 | What if all I can spare is an afternoon? | uncertain | — | 7148 |
| 31 | Change of subject. Why fear death? | uncertain | — | 8537 |
| 32 | My neighbours have a different faith. Can we pray in the same room? | ok | sg.140.GT9E | 6148 |
| 33 | ਹਉਮੈ ਦੀ ਦਵਾਈ ਉਸ ਦੇ ਅੰਦਰ ਕਿਵੇਂ ਹੋ ਸਕਦੀ ਹੈ? | ok | sg.466.8D52 | 8431 |
| 34 | मेरी बोली कठोर हो जाती है। बोलने से पहले क्या याद रखूँ? | ok | sg.15.PY18 | 7113 |
| 35 | Is having more savings the same thing as being content? | ok | jp.007 | 5794 |
| 36 | When the mind wanders, can sitting in silence fix it by itself? | ok | jp.006 | 5905 |
| 37 | Meri galti karke dost nu dukh hoya. Main ki karaan? | ok | sg.1378.TK0T | 6158 |
| 38 | What will the temperature be in my city this weekend? | uncertain | — | 1767 |
