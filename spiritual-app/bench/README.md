# Follow Live • private Android preview

> **Ang 100 update (24 December 2026).** Follow Live now listens across all 60,555 SGGS occurrences without a selected text. The Japji-only description below is the Preview 115/120 record. Current design, the three proofs with separate denominators, the cloud decision and what remains unverified: [ANYWHERE.md](ANYWHERE.md). Installed-app runs: [INSTALLED.md](INSTALLED.md).

An adult can open **Live**, opt in, download an approximately 184 MB Punjabi model and then choose **Listen**. Android asks for microphone permission at that point. With spoken Japji Sahib selected, a repeated match can show a **possible** line in the learner’s reading layers. **Last matched** keeps that place in view during pauses. A quieter highlight means there is no fresh suggestion. The microphone indicator and Stop timer show whether listening continues.

Scroll to read at your own pace. Pin the current line or tap an adjacent one to correct it. **Follow again** returns to a fresh suggestion if one exists, otherwise the text stays as it is until the next confirmed match. **Stop and search** ends listening before opening manual search. Other prayers always use manual navigation. An interruption or Stop leaves the readable place on screen. Choose **Resume** to start a new session.

The device keeps the screen on during listening. The timer runs for at most one hour. Stop, leaving the view, backgrounding and changing profiles end the session. Settings can withdraw the preference and remove the model. Managed profiles have manual navigation only.

### Continuity regression

The [session tests](../tests/live-session.test.ts) replay Preview 115’s display rule with matches through 5 seconds. On the third weak cue at 8 seconds it discards the sole target while the same capture session continues. That is a reproducible software path. It cannot identify a specific interruption on a physical phone.

The [current session](../mobile/live/follow.ts) keeps the reading location independent of fresh recognition. A weak window immediately softens the suggestion. With no callbacks the highlight expires two seconds after capture. Android provides a monotonic timestamp so a delayed decode cannot appear fresh. Expiry never advances text. The matcher still needs repeated evidence. Its temporary proximity hint expires independently. Session IDs protect a new start from old events and cancellation. A native watchdog also closes the input at the one-hour limit.

For a private lab replay, use the dedicated headless AVD and SDK setup in [operations](../OPERATIONS.md). Set `$source` to a private folder containing the hash-checked Hari Singh `jp.ogg` below. Use new private folders outside Git for `$fixture` and `$out`. Choose a new lab build number above every previous APK. Check each native exit before proceeding.

```powershell
py -3.12 -B -X utf8 bench/pause_fixture.py --source $source --out $fixture
$env:SS_AUDIO_LAB_DIR = $fixture
try {
  powershell.exe -NoProfile -NonInteractive -File scripts/local-preview.ps1 -Build $build -AudioFixture
} finally { Remove-Item Env:SS_AUDIO_LAB_DIR }
py -3.12 -B scripts/inspect-preview.py $build --lab
```

Install that LAB APK only on the verified test serial. Set up a synthetic English guest with Gurmukhi hidden, opt in and download the model. Keep the Android mic permission denied. Install the separate numeric observer and run the offline check.

```powershell
powershell.exe -NoProfile -NonInteractive -File scripts/android-metrics/build.ps1 -Serial $serial -Avd $avd
py -3.12 -B -X utf8 bench/pause.py --serial $serial --avd $avd --build $build --out $out
py -3.12 -B -X utf8 bench/pause_score.py "$out/pause-trace.json"
```

The [private edit](pause_fixture.py) converts seconds 90–150 to mono 16 kHz PCM and inserts 30 seconds of silence at the annotated start of jp.046, 20.82 seconds into the excerpt. At the end, the lab input returns a negative read to exercise the native interruption path. The separate endurance fixture omits `pause.once` and continues looping. Neither fixture belongs in the distribution APK.

The [scorer](pause_score.py) compares two numeric traces. Only accepted recognition indices earn credit. It checks every window with a fully silent final second, the earlier line still shown, reacquisition after speech returns and the time the former rule would have cleared the view. Exact comparisons use the existing provisional annotations for this speaker. The first partial window, the mixed pause boundary and the final incomplete decode are outside the scored voiced intervals. Inspect the screenshots as well. The second session exercises a pin as speech moves on, release, Stop and deliberate resume. Background return must be stopped and reopening the route starts blank. None of these checks measures room acoustics, phone microphone quality or automatic lock accuracy.

### How the experimental mode works

- The [device source](../modules/live/android/src/device/java/app/soulstride/live/Input.kt) uses foreground Android AudioRecord with mono signed 16 kHz, 16-bit PCM. Four seconds fit in a moving memory buffer. A new window is offered every second. A single pending slot drops stale work if inference falls behind. The matcher consumes a short-lived decoded cue and presents the original occurrence from the selected text. No device audio files, transcript logs, cloud speech service, keys or relay are involved.
- [Model files](../modules/live/android/src/main/java/app/soulstride/live/ModelFiles.kt) are pinned to a revision with byte counts and SHA-256. The weights total 184,311,219 bytes and the vocabulary 2,658. They live in private no-backup storage. Inference after the download works in airplane mode. The one-hour lab workload processes the equivalent of 115.2 MB of PCM in memory. Five such Sundays add A$0 to the shared Guide meter. Data for downloading the model, device heat and battery still matter.
- The private Android laboratory build uses a [different input class](../modules/live/android/src/lab/java/app/soulstride/live/Input.kt) reading cleared prerecorded 100 ms blocks in real time. Its audio source and controls are excluded from the distributed APK. Both builds use the same ONNX decoder, matcher and text renderer. The virtual devices have host audio disabled. This exercises decoding, backpressure, suggestions and recovery. It cannot validate a phone microphone in a room.
- Automatic identification, confident locks, singing, general SGGS matching and other spoken paaths remain gated. Use search for these. No cloud speech was activated. A language listing does not establish adequate quality, regional retention controls or a suitable opt-out. No new always-on service was deployed.

### What the tests establish

We annotated a later 90-second excerpt of [Hari Singh’s recitation](https://commons.wikimedia.org/wiki/File:JapjiSahib.ogg) by ear before testing the updated matcher on it. It starts during jp.037 and reaches jp.072. This separates the evaluation by time only. There is still one speaker. The following edited minute and forty seconds reuse development material with gaps, a return and a skip. Repetitions in the endurance run do not increase the accuracy sample.

| Laboratory test | Exact seconds | Abstained | Incorrect | Interpretation |
| --- | ---: | ---: | ---: | --- |
| Selected Japji, later excerpt, Android | 67 / 90 | 20 | 3 | First correct suggestion at 5 s. Two misses were one occurrence behind. |
| Selected Japji, edited voiced time, Android | 58 / 80 | 21 | 1 | First correct matches 5, 5 and 7 seconds from the cuts. |
| Four-prayer desktop diagnostic | 64 / 90 | — | — | On the same Japji clip. This does not test four different performers or automatic selection in the app. |

The 20 negative seconds of the edit included two false display seconds in one episode during the introduction and none during 16 seconds of pure silence. In a separate desktop diagnostic, forcing the wrong selection produced 0 / 2 / 0 suggestions for Jaap, Sukhmani and Rehras respectively. These tests fall short of the thresholds below. No calibrated 0.99 lock, capture-to-screen percentile, physical room capture or held-out singing result is available.

Run `py -3.12 -B bench/challenge_score.py <private-run-directory>` against [numeric timing and memory samples](soak.py) generated by the dedicated laboratory build. The scorer reads occurrence indices and timings only. A rerun on a new volunteer and an independent set of negative examples is necessary before considering automatic tracking.

### One-hour Android check · 14 December 2026

A single offline run on the compact Android 13 emulator started at 09:12:19 AEDT and ended at 10:12:27 including the automation overhead. The lab build processed 3,600,000 ms of recorded input. [Listening ended](../evidence/115/soak-ended.png) appeared and Listen became available again. The emulator used airplane mode with microphone permission denied. Earlier interrupted attempts are excluded from the figures.

| Measurement | What we saw |
| --- | --- |
| Moving four-second windows | 3,597 processed and observed, 2,541 with a possible match |
| Decoder time | 158.9 ms mean, 153 ms median, 271 ms p95, 773 ms maximum |
| Sampled proportional memory | 433,014 KiB peak, 196,698 KiB on completion |
| Returns at a 190-second loop boundary | 18 of 18 showed a correct suggestion within 15 seconds. Time to a correct suggestion had a p95 of 2 seconds |
| Audio transport | 115.2 MB of PCM processed locally, zero bytes sent to speech services, A$0 metered inference |

The repeated input measures endurance and recovery on a familiar clip. Use the first-cycle scores above for accuracy. The p95 of the decoder excludes audio collection, confirmation and drawing. A four-second window cannot respond instantaneously. The lab fixture is an edited and resampled private excerpt of the credited CC BY-SA recording below. None of its audio is in Git or the family release.

The same emulator then received signed Preview 115. A deliberate [Listen tap](../evidence/115/live-ready.png) invoked the real Android permission dialog. Denial left the [manual path](../evidence/115/live-denied.png) available, and permission stayed off. Settings removed the model. The family APK check found AudioRecord and rejected the laboratory source, test control and PCM asset. A physical trial still needs separate consent, real speaker variety, acoustics, battery and temperature measurements. Automatic locks and sung matching remain off.

## Baseline before the rebuild

**The previous build provided manual search and pinning only.** A user can search by word or Gurmukhi initials, pick an occurrence, jump ahead and return to a refrain. Limit candidates to the verified reader scope. A repeated phrase or a weak cue cannot establish an Ang. Render original text and eligible attributed layers by occurrence ID, never from acoustic guesses. No audio capture, streaming or provider spend is needed for manual use.

### Original checks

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
