# Follow Live evaluation • 13 December 2026

**Enable manual search and pinning only.** A user can search by word or Gurmukhi initials, pick an occurrence, jump ahead and return to a refrain. Limit candidates to the verified reader scope. A repeated phrase or a weak cue cannot establish an Ang. Render original text and eligible attributed layers by occurrence ID, never from acoustic guesses. No audio capture, streaming or provider spend is needed for manual use.

## What ran

Run from `spiritual-app`. The first two commands use only the Python standard library and local data. They need no credentials.

```powershell
py -3.14 -B -X utf8 bench/baselines.py
py -3.14 -B -X utf8 -m unittest discover -s bench -v
```

| Check | Observation | Boundary |
|---|---|---|
| Pilot search | Six exact word or initial queries returned the expected ID sets, including two repeated-phrase queries and one no-hit query. | 14 Gurmukhi occurrences in [pilot.json](../sources/pilot.json) |
| Lexical ranking | The inward-turning phrase ranked jp.292 first. Both repeated occurrences tied at 1.0. An unrelated weather word still yielded a weak top score of 0.143. | Character sequence similarity after removing punctuation, spaces and counters. Scores are uncalibrated. |
| Known spoken paath | A local model ranked jp.001 highest at seconds 5–9, jp.003 at 10–11 and jp.004 at 12–17. It missed jp.002 as first choice throughout. | 30 seconds of one recording, 30 trailing windows, no independently timed labels |
| Unknown spoken passage | No held-out identification trial. | Inconclusive |
| Known sung shabad | Timing simulation only. A five-second lag scored 2,152/2,807 labelled seconds, 76.67%. | No acoustic model run on singing |
| Unknown sung kirtan | No held-out identification or switch trial. The [published reference](https://arxiv.org/abs/2607.13457) reports 57.9% under its own scoring and 10/12 correct locks. | External result only |
| Android microphone, latency, battery, network, reconnect and 60-minute soak | Unmeasured. | No cloud or microphone session ran |

[manual-events.json](manual-events.json) is a synthetic [LiveEvent v1](../shared/v1.ts) replay scoped to the pilot. It shows searching, two candidates, a manual pin, a step, a return, a lost position, a correction and stop. The numbers encode fixture states only. The first pair jp.293 and jp.298 spans Angs 6 and 7. Keep both until the user selects one. Do not feed this replay to the UI as a listening session.

### Ambiguity in the family edition

Run `py -3.14 -B bench/family.py` on the integrated tree. The recorded check read commit `7803a6829ef8871215922d20d0a33d03d5d0b69e` with `--commit 7803a68`. Counts below are individual occurrences sharing an exact full-line search key with another occurrence. Search excludes counters, spaces and punctuation. Shorter cues can be even more ambiguous.

| Scope | Occurrences | Same text key | Same initials |
|---|---:|---:|---:|
| Japji Sahib | 385 | 45 | 45 |
| Jaap Sahib | 801 | 138 | 542 |
| Sukhmani Sahib | 2,027 | 60 | 122 |
| Rehras Sahib (S.) | 339 | 14 | 17 |
| All four together | 3,552 | 268 | 775 |

Across Japji the refrain from the pilot occurs at **jp.293, jp.298, jp.304 and jp.310**. All four should remain candidates for an isolated search within that paath. The Jaap Sahib result shows why selecting a prayer alone cannot resolve every ambiguous cue.

### Spoken recording and reproducible probe

[JapjiSahib.ogg by Hari Singh](https://commons.wikimedia.org/wiki/File:JapjiSahib.ogg), 3 September 2006, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The probe converts the 15m39s recording into mono 16 kHz signed PCM in memory and examines the first 30 seconds. No recording or adaptation is distributed. Preserve attribution, licence and change notice and follow share-alike terms if sharing an adaptation.

The [IndicConformer Gurmukhi CTC acoustic weights](https://huggingface.co/karansea/indicconformer-stt-pa-ctc-shabad-preview/tree/5fd2e89e3a43d31f47b0fb55fdce5ed50a91283f) and edge vocabulary are credited to Karanbir Singh and AI4Bharat under the [model card's MIT terms](https://huggingface.co/karansea/indicconformer-stt-pa-ctc-shabad-preview). The [separate reference application](https://arxiv.org/html/2607.13457v1#S10) has noncommercial share-alike terms. No reference application code or weights are included here. The decoder collapses repeated CTC tokens and removes blank 256. The pilot lexical baseline ranks candidates independently each second. It has no transition model.

The optional probe downloads about 192 MB from Wikimedia and Hugging Face. It verifies byte counts and SHA-256 values in [probe.py](probe.py) before use. Only IDs, scores, provenance and timings go to stdout. There is no metered inference or upload of audio. Use a Python 3.14 environment with FFmpeg on PATH. The measured Windows run used FFmpeg 9.0.2, Python 3.14.5, NumPy 2.4.6 and ONNX Runtime CPU 1.32.0.

```powershell
py -3.14 -m venv "$env:LOCALAPPDATA/SoulStride/bench-env"
& "$env:LOCALAPPDATA/SoulStride/bench-env/Scripts/python.exe" -m pip install -r bench/requirements.txt
& "$env:LOCALAPPDATA/SoulStride/bench-env/Scripts/python.exe" -B -X utf8 bench/probe.py --fetch
```

An Intel i7-11850H using two intra-op threads and one inter-op thread ran every second with up to four preceding seconds of audio. Across 27 full windows, inference plus greedy decoding took median/p95 **125/144 ms** initially and **239/564 ms** on the [recorded rerun](spoken-smoke.json). Top IDs agreed. These observations exclude startup, audio collection, search, rendering and transport. CPU load was uncontrolled. The model produces weak unrelated guesses as soon as the recitation leaves this small slice. This experiment provides no device latency or accuracy estimate.

### Sung annotations and rights

[Live Captioning for Gurbani Kirtan benchmark v1](https://github.com/karanbirsingh/live-gurbani-captioning-benchmark-v1/tree/5cfa23d583c8157e09beb07c911bc1009ae41b10), Karanbir Singh, 2026. [Upstream terms](https://github.com/karanbirsingh/live-gurbani-captioning-benchmark-v1/blob/5cfa23d583c8157e09beb07c911bc1009ae41b10/LICENSE) license annotations under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and code under MIT. [annotation-times.json](annotation-times.json) retains only IDs, scoring intervals and numeric line timings, converted to compact arrays. Source text and recordings are excluded. No separate clearance was found for downloading or processing the four YouTube recordings. The larger [Gurbani Autopilot Bench](https://huggingface.co/datasets/khalisfoundation/GurbaniAutopilotBench#sources-and-permissions) restricts audio to Khalis Foundation members. Neither audio set was accessed.

Twelve overlapping offsets from **four** recordings cover 3,431 integer samples in scoring intervals. Each sample uses the label at the integer second in the half-open interval. Exactly 2,807 have line labels. Count exact shabad and line matches on all labelled seconds. Silence gets 0/2,807 and perfect labels get 2,807/2,807. With five seconds of lag the prediction at time t uses only the label at time t minus five, with no history before joining. The [upstream scorer](https://karanbirsingh.github.io/live-gurbani-captioning-benchmark-v1/) awards partial tolerance around boundaries and gaps, so its 85.5% delayed reference and 26% silence score measure a different criterion. Keep all offsets of one performer and recording in the same partition.

## Cost model for Sydney

The [AWS language matrix](https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html) lists Punjabi pa-IN streaming and its region exclusions. [Sydney has a streaming endpoint](https://docs.aws.amazon.com/general/latest/gr/transcribe.html). Punjabi has no listed redaction or custom language model. No provider request was made. [AWS privacy FAQ](https://aws.amazon.com/transcribe/faqs/) describes potential storage and service-improvement use of voice input. Check the account's effective AI-services opt-out policy, other retention and the venue and participants' consent before testing. An app discarding audio locally cannot promise provider deletion.

[Standard Transcribe billing](https://aws.amazon.com/transcribe/pricing/) is per second with no minimum. [Sydney price list 20261121010841](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/transcribe/20261121010841/ap-southeast-2/index.json), SKU TXHED8CSGRVXEVMY, APS2-StreamingAudio, effective 1 November 2026, lists US$0.0001667/second. [RBA, 11 December 2026](https://www.rba.gov.au/statistics/frequency/exchange-rates.html) gave US$0.6494 per A$1. Divide USD by 0.6494, add a 10% FX margin and round each 15-second reservation up to whole AUD micros as in [platform pricing](../platform/pricing.ts) version au-20261211.1. This is A$0.016944 per minute in full windows.

| Duration | PCM before headers | Buffered transcription | Left from A$10 | With 5% extra replay |
|---|---:|---:|---:|---:|
| 240 min | 460.8 MB | A$4.07 | A$5.93 | A$4.27 |
| 300 min | 576 MB | A$5.08 | A$4.92 | A$5.34 |

The last column shows transcription including replay. Remaining capacity must also cover Guide, applicable tax, relay traffic, connection and request charges. This estimate excludes those unmeasured costs and free-tier credits. Fixed hosting stays separate. One 16 kHz 16-bit mono stream sends 115.2 MB/hour before transport overhead. [AWS streaming guidance](https://docs.aws.amazon.com/transcribe/latest/dg/streaming.html) recommends sending silence during gaps. Do not credit savings without measured provider billing. Use a bounded authenticated relay with a renewable server debit, a hard deadline and both streams closed on stop or loss. Refresh price and FX before enabling spend.

## Held-out evaluation and release criteria

These are preliminary engineering targets set before tuning. Require at least 99% precision among high-confidence identification starts, zero invented occurrences and zero false displays over at least one hour of independently labelled negative controls per mode. Count abstentions throughout voiced time. Fail an automatic mode if any required denominator is missing.

| Mode | Correct occurrence / voiced time | Sessions identified | p95 first stable | p95 recovery | p95 capture to screen |
|---|---:|---:|---:|---:|---:|
| Selected spoken | ≥90% | preselected | ≤10 s | ≤6 s | ≤3 s |
| Unknown spoken | ≥85% | ≥85% | ≤10 s | ≤6 s | ≤3 s |
| Selected sung | ≥80% | preselected | ≤20 s | ≤12 s | ≤5 s |
| Unknown sung | ≥75% | ≥70% | ≤20 s | ≤12 s | ≤5 s |

`py -3.14 -B bench/score.py <private-report.json>` accepts an array of sessions of a single mode, one performer-disjoint split per invocation. Keep reports outside Git. Each has a `mode`, a `passageById` object mapping validated occurrence IDs to passage IDs, and `frames` at one-second intervals. Each frame has `truth`, `shown` and `confidence`. Null truth is an explicitly labelled negative, null shown is abstention. Exclude unlabelled regions by splitting sessions. Mark `change: true` on the first frame of a refrain return, jump or switch. Supply `captionMs` only on displayed updates. Session totals `wireBytes` and `chargedMicros` are optional. Missing measurements remain null. [Tests](test_live.py) supply synthetic examples.

Count a lock when a displayed passage reaches 0.99 confidence and differs from the preceding high-confidence passage. Require two consecutive correct passage seconds to identify a session. Recovery requires the correct occurrence. Report the number of recoveries alongside p95 so missed switches stay visible. The calibrated confidence required by this scorer is independent of raw lexical similarity.

Start field work with consented recordings from two speakers and two singing groups, each with a clean and room capture. A volunteer should independently mark line boundaries, repeated refrains, late joins, skips, long notes, instrumental breaks, simran, speech, out-of-scope material and at least one switch. Hold one performer per mode and all their recordings out. This first check can expose failure modes but cannot validate 99% precision. Grow the held-out set, measure p95 on real Android, and run a continuous 60-minute interruption, reconnect and quota-cutoff test before enabling automatic modes.
