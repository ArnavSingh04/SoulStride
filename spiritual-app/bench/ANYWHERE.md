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

Recognisers measured on the same clip: the optional on-device CTC model (desktop CPU, same graph and window cadence as Android), Mistral Voxtral Mini and Small on Amazon Bedrock (Sydney) for the cloud route. Amazon Transcribe could not be measured (see the cloud section).
