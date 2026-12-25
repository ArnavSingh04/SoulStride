# Follow Live anywhere in SGGS · Ang 100 run

Record of the Ang 100 Live work on `claude/ang100-live`. Three different things are proved here with **separate denominators**: corpus coverage (text only), actual recognition (licensed audio) and the installed app (lead's emulator and phone runs, see [INSTALLED.md](INSTALLED.md)). A green corpus check is never microphone evidence.

## Evaluation protocol frozen before tuning (24 December 2026)

Only already-present, authorised audio is used: Hari Singh's [JapjiSahib.ogg](https://commons.wikimedia.org/wiki/File:JapjiSahib.ogg) (CC BY-SA 3.0, SHA-256 `0a471a0e…1bb`, operator folder outside Git) and the lab fixtures derived from it. No recording was fetched, no music generated, no synthetic speech counted. There is **one speaker, one recording, one bani and no singing**, so a speaker-, recording- or shabad-disjoint split is impossible. The split is by time:

| Split | Audio | Labels | Use |
|---|---|---|---|
| Dev | 0–90 s, jp.001–jp.037 | provisional line onsets by ear (`android_score.STARTS`) | tuning allowed |
| Held-out A | 90–180 s, jp.037–jp.072 | provisional onsets made before the earlier matcher (`challenge_score.LATER`) | no tuning |
| Held-out B | 180–939 s, about jp.073–jp.385 | composition only (Japji Sahib); no line onsets | lock precision across all 60,555 occurrences, order consistency |
| Challenge | Held-out A, 8 s silence, return to the opening twice, a skip, 8 s silence | as above | reacquisition, jumps; windows are re-sequenced, not re-recorded |
| Derived negative | the whole recording reversed in time | none should lock | plumbing only, not a field negative |

Targets set before tuning, per mode, from the brief: **≥ 90 % correct shabad over identifiable voiced time for speech, ≥ 80 % for singing, ≥ 95 % precision among confident locks**, misses in the denominator, no negative case may confidently open an unrelated shabad. For Japji the shabad unit is the Pauri (`japji.N` passage). Singing has a zero denominator in this run and is **unvalidated**.

Recognisers measured on the same clip: the optional on-device CTC model (desktop CPU, same graph and window cadence as Android) and, as a withdrawn exploration, Mistral Voxtral Mini and Small on Amazon Bedrock (Sydney). Amazon Transcribe could not be measured (see the cloud section).

## What Preview 120 actually did (proved before changing it)

- The optional model is IndicConformer Gurmukhi CTC (`karansea/indicconformer-stt-pa-ctc-shabad-preview` at `5fd2e89e`, MIT), int8 ONNX, **184,311,219 bytes** plus a 2,658-byte vocabulary of 256 Gurmukhi subword tokens. `Recognizer.kt` runs a 4 s window every second and decodes greedily over 257 classes (blank 256) with no lexicon, grammar or Japji prior. The recogniser itself is unconstrained.
- The Japji limit lived in JavaScript: `FollowSession` built its aligner from `spoken.lineIds` (385 Japji occurrences), `supported` was true only inside the Japji prayer, a pin outside Japji stopped listening, and the UI said *Listening is for spoken Japji Sahib only*. `tests/live.test.ts` now proves this boundary: the Preview 120 aligner never accepts an Ang 1000 line, while the new tracker locks it from the same text.
- Kept: the optional on-device model and its download path, foreground `AudioRecord`, the one-hour native watchdog, session IDs against stale callbacks, monotonic timestamps and Preview 120's continuity fix (the last readable place is separate from fresh evidence; expiry softens the highlight and never moves text). The lab trace format is unchanged, so the Preview 116/120 emulator scripts still apply.

## What changed

- **Index** ([shared/live](../shared/live)): one row per canonical occurrence in source order (60,555), so neighbours and cross-Ang adjacency are index ±1; shabad and Raag boundaries; one ASCII matching key per line that folds aspiration, nukta, retroflex/dental, vowel length, silent sihari/aunkar, nasal signs, repeated letters and word boundaries, for Gurmukhi, the source Roman and typed Roman. No display text. Generated at pack time to `dist/live/sggs.json`: 1,703,087 bytes, 802,559 gzip, 1,700,058 bytes of typed arrays once indexed.
- **Retrieval**: consonant 4-gram shingles weighted by IDF; shingles in more than 3 % of lines are ignored as uninformative; each anchor is scored with its best neighbour so a phrase may straddle two lines; top anchors are reranked by Smith–Waterman local alignment over five lines with a traceback that attributes the phrase to the line actually being recited. Repeated occurrence IDs stay distinct candidates. Semantic similarity is not used.
- **Tracking**: every fitting place is a hypothesis with its own continuity (next lines, repetition, skips and backward moves within a shabad, rahao returns, continuation into the next shabad across an Ang). A lock needs two consistent informative windows, a margin over every distinct place and enough rare-shingle information, so a shared refrain stays ambiguous until a distinct line arrives. A lock moves only with evidence. Another place must lead clearly and unambiguously for two updates while the lock is missing, so there is neither a sticky wrong lock nor flicker. After eight informative misses global search reopens while the passage stays readable. Silence, simran, talk and noise carry no evidence.
- **Phone**: Listen starts with no selected text and shows *Listening anywhere…*; a quiet *Possible place · Ang N · checking* appears only after two consistent informative windows at one place; a lock opens the occurrence on its Ang (Japji in its prayer) with the previous and next two lines across Ang boundaries and Raag · author · Ang from the Reader's verified line. Until the Ang is loaded it names the place and shows no text. Pin, correct (tap a neighbour), Follow again, search and Stop stay available; manual scrolling becomes *Browsing*. A consented **Help test** review lets an adult mark each automatic place and share IDs, seconds and answers only.

## Proof 1 · corpus coverage (written text only, never recognition)

`node --import tsx bench/coverage.ts` on this branch, 24 December 2026. Each row has its own denominator.

| Check | Result |
|---|---|
| Occurrences indexed, unique IDs, ID or key mismatches | 60,555, 60,555, 0, 0 |
| Angs with occurrences | 1,430 of 1,430 |
| Adjacent pairs verified, broken, crossing an Ang | 60,554, 0, 1,429 |
| Shabad groups contiguous, Raag sections | 5,549 yes, 51 |
| Reader links (`lineById` returns the same ID, Ang, group and key) | 60,555 of 60,555; `locate` on every 97th: 625 of 625 |
| Distinct mid-line fragments (first word dropped), 3 per Ang | 4,261 / 4,288 exact, 21 honest ties with another line, 6 misses; every one of the 1,430 Angs retrieved |
| Phrase from the end of one line into the next | 3,625 / 3,723 end on the right line |
| Source Roman transliteration | 4,279 / 4,288 |
| Near misses (15 % recogniser-like damage) | 4,264 / 4,288 top-1, 4,285 / 4,288 in top 3 |
| Repetition (half-line, doubled word, stretched vowel) | 4,262 / 4,288 |
| Ambiguous controls (698 texts at several places) | 655 tied at the top; **0** locks from the text alone; 241 / 287 resolved by the next distinct line with **0** wrong locks; the rest stay ambiguous (for example So Dar in Japji, Angs 8–9 and Ang 347) |
| Out of corpus (241 Sri Dasam Granth and Ardas sequences, simran, announcements, English, silence; 982 observations) | **0** locks; 1 sequence showed a single-place tentative |
| Search per query (desktop) | median 1.0 ms, p95 3.6 ms |

## Proof 2 · actual recognition (licensed audio, frozen protocol above)

The on-device recogniser replayed on a desktop CPU (Python 3.14, ONNX Runtime 1.32.0, two threads, same graph, 4 s windows every second, the energy gate of `Recognizer.kt`), cues piped as matching keys into the same matcher and tracker as the phone (`bench/local.ts`, `bench/recognition.ts`). Display time is window end plus measured decode time (desktop median 336 ms, p95 673 ms under load; Android emulator, 14 December: mean 159 ms, p95 271 ms). Each split starts a fresh tracker mid-recitation with no hint and the whole edition as candidates.

| Split | Voiced s | Correct Pauri | Within one line | Exact line | Wrong place shown | No place yet | Locks (correct) | Locks outside Japji | First correct lock | Jumps/min |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Dev 0–90 s | 88 | 70 (79.5 %) | 78 | 21 | 8 | 10 | 1 (1) | 0 | 12.3 s | 0 |
| **Held-out A** 90–180 s | 91 | **75 (82.4 %)** | 83 (91.2 %) | 19 | 9 | 7 | 1 (1) | 0 | 6.4 s | 0 |
| **Held-out B** 180–939 s, composition truth | 760 | 753 in Japji (99.1 %) | — | — | 0 | 7 | 1 (1) | 0 | 6.3 s | 0.08 |
| **Challenge**, re-sequenced | 170 | 120 (70.6 %) | 136 | 35 | 44 | 6 | 4 (4) | 0 | 6.4 s | 0.95 |
| Derived negative: reversed audio, 936 windows | — | — | — | — | — | — | **0**, no tentative | 0 | — | — |

- Held-out B followed the Japji lines from jp.076 to jp.385 in order, with no lock outside Japji across 12.6 minutes and all 60,555 candidates.
- Challenge recovery to within one line after each cut: 12.5 s (return to the opening), 12.5 s (opening again), 7.5 s (skip). Mool Mantar occurs at many Raag openings and correctly stays ambiguous until *ਜਪੁ … ਆਦਿ ਸਚੁ*. "Wrong place shown" there is the earlier place held on screen until the new place is proved.
- Time to first stable lock over the four fresh starts: 6.3, 6.4, 6.4 and 12.3 s (median 6.4 s; with four starts the p95 is the maximum, 12.3 s).
- The display lags the reciter by about one short line (decode latency plus a 4 s window). Scored at the window end without decode latency, the criterion of the Preview 120 table, held-out A is 52 / 91 exact (Preview 120's Japji-only aligner: 67 / 90) and 80 / 91 correct Pauri (87.9 %). The full-edition tracker is more conservative per line in exchange for coverage of the whole Granth.

**Against the targets set before tuning:** speech correct-shabad ≥ 90 % is **not met** at Pauri level on held-out A (82.4 %; 87.9 % without decode latency; 92.3 % if the whole bani is the unit). Precision among confident locks ≥ 95 % holds in this sample (7 / 7 locks correct, 0 negatives locked), but seven locks from one speaker cannot establish a rate. Singing has **no** licensed clip here ([rights.json](../sources/rights.json): no recitation, broadcast or voice recording has a recorded grant), so the singing target and all non-Japji spoken recognition are **unvalidated**. Thirty spoken and thirty sung held-out excerpts do not exist on this machine.

**Tuning disclosure.** Dev-only tuning raised the candidate floor from 0.5 to 0.6 and the tentative threshold from 0.35 to 0.8 (dev: correct top candidates p5 = 0.70, wrong ≤ 0.59). Two logic bugs were found on held-out data and fixed with unit tests, so held-out B and the challenge are no longer untouched: a finished line could advance into the next shabad (one 7 s excursion into So Dar at the very end of held-out B, 98.2 % before the fix), and a lock could switch to one copy of an ambiguous refrain (two false locks on other Mool Mantar copies in the challenge, lock precision 2 / 6 before the fix). Two further fixes came from the corpus proof only.

**Cloud recognisers.** Amazon Transcribe could not be measured: the organisation denies it (below). An exploratory test of Mistral Voxtral Mini on Bedrock (not a supported Punjabi model; Legacy, EOL 30 March 2027) on the same clip gave 3.7 s median and 5.5 s p95 per 5 s window and 41–53 % correct Pauri on dev and held-out A with 100 % lock precision, US$0.0066 in total. The lead directed that no Bedrock model substitute for Punjabi recognition, so the adapter was withdrawn (commit `e406b08`); only these numbers remain.

## Proof 3 · installed app

Not run by the Live owner. Scripts and checklist: [INSTALLED.md](INSTALLED.md), which keeps lab replay, emulator injection, physical microphone and room tests apart.

## Cloud route · decision, cost and owner actions

- **Transcribe in the authorised account:** documented for pa-IN streaming in Sydney (no redaction, no custom language model). One WebSocket handshake on 24 December 2026 returned `AccessDeniedException … explicit deny in a service control policy` (`p-vdr8qv6h`, organisation `o-yemrnogytr`); `iam simulate-principal-policy` shows `explicitDeny`, `AllowedByOrganizations=false` for streaming, batch and list actions. Nothing was processed or billed. No other account, region or credential was tried.
- **Data handling:** the AWS FAQ says Transcribe may store and use voice inputs to improve services unless an AI services opt-out policy applies; that policy type is **not enabled** on the organisation. Price: Sydney `APS2-StreamingAudio`, SKU TXHED8CSGRVXEVMY, US$0.0001667 per second; the current pricing page bills standard streaming per second with no minimum (a 15 s minimum applies only to generative call summarisation).
- **Chosen design (a): metered contiguous windows posted to the existing API** ([platform/live.ts](../platform/live.ts), [LIVE-INTERFACE.md](../platform/LIVE-INTERFACE.md)). Each ≤ 6 s window is authorised, reserved, transcribed inside one Lambda invocation, settled and answered; silence is answered free with no provider call; revocation applies to the next window; no credential or URL reaches the phone; nothing is logged. **Disabled by default**: without `SS_LIVE_CLOUD=transcribe`, `GET /v2/live` reports `unavailable` and the route never authenticates, reserves or calls a provider. The phone offers cloud listening only when a grant provider is registered, the build has an uploader and the server says `available`. The Kotlin uploader is specified (`Engine.listenCloud`) but not built.
- **Rejected (b), presigned direct stream:** once connected, a stream can stay open for hours (the FAQ cites up to eight); the server can neither bound nor revoke it, so one URL could spend about A$8 of a member's A$10. Overlapping windows would double or triple the bill for little gain because the tracker already accumulates evidence across windows.
- **Expected monthly cost of (a)** at the pinned card (`cost({seconds:5})` = A$0.001412 per window, 720 windows an hour): **A$1.017 per one-hour Sunday, A$4.07 for four and A$5.08 for five**, leaving A$5.93 or A$4.92 of the shared A$10 for Guide. Not included or measured: Lambda time (roughly A$0.03 an hour at 512 MB), API requests, transfer and tax. If AWS billed a 15 s minimum per request, five Sundays would exceed the ceiling; the route settles `max(actual, CARD.minimumSeconds)`, so that cannot pass silently. The on-device route adds A$0 to the meter.
- **Owner actions before any cloud use:** (1) an organisation administrator exempts `transcribe:StartStreamTranscriptionWebSocket` in ap-southeast-2 for account 056235108029 from SCP `p-vdr8qv6h`; (2) enable the AI services opt-out policy type and opt Transcribe out; (3) the access owner implements the interface; (4) the lead adds the IAM action, deploys, checks billing granularity in Cost Explorer and only then sets `SS_LIVE_CLOUD=transcribe` on staging; (5) build the uploader and repeat the recognition evaluation on Transcribe output.

## Size, latency and battery of the on-device path

- Download: the model stays optional and unchanged (184 MB once, private no-backup storage). The APK grows by about 0.8 MB (compressed index JSON).
- CPU per window: the decoder takes about 150–270 ms (emulator) plus the matcher. The index is built once per Live screen: 150 ms on desktop Node, **1.2 s** under `node --jitless` (a stand-in for an interpreter without JIT). Each update takes median 1.4 / p95 6.7 ms with JIT and **19 / 51 ms** without. Expect a few seconds of *Preparing to listen* on a slow phone and roughly 10–20 % extra CPU per window. Measure on Hermes in the installed run.
- Battery and heat: **unmeasured**; only a physical phone can measure them (INSTALLED.md, section 4).
- Widening the recogniser is not needed for coverage because decoding was never constrained. A further gain might come from an SGGS-lexicon CTC beam search over 29,520 distinct words (about 0.5 MB as a word list, from 398,453 tokens), optionally with a word-bigram model from the same text. Not implemented or measured.

## What remains unverified

Non-Japji speech, any singing, more than one voice, real rooms, phone microphones, Hermes timing, battery and heat, the release build on a device, the cloud route end to end (Transcribe accuracy, latency and billing) and the Kotlin cloud uploader, which is not written. All recognition evidence is one speaker reading Japji Sahib.
