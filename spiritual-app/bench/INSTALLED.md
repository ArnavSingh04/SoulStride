# Follow Live · installed-app plan for the lead

The Live owner does not build APKs or run emulators. This is the checklist and the scripts for the lead's runs on the Ang 100 candidate. Keep the four kinds of evidence **separate** in every report, and never substitute one for another:

| Kind | What produces the audio | What it can show | What it cannot show |
|---|---|---|---|
| **Lab replay** | LAB APK (`SS_AUDIO_FIXTURE=true`) reads a licensed PCM fixture in real time instead of the microphone | decoder, full-SGGS matcher, timing, UI states, held line, pin/rejoin, interruption, endurance | microphone path, acoustics, permission prompts |
| **Emulator injection** | release-configured APK on an AVD started with host audio and a virtual input fed from a licensed file | the real `AudioRecord` path and Android permission flow on an emulator | phone microphone, room, battery |
| **Physical microphone** | consented private tester's phone near a loudspeaker playing a licensed clip | real microphone, gain, latency, battery, heat | live room acoustics, natural recitation |
| **Room test** | consented reciter or kirtan in a room, private tester's phone | the actual use case | accuracy at scale (one room, few voices) |

Log only numbers (occurrence indices or IDs, times, states, CPU, memory, battery). No audio, transcript or screenshot of a private room goes to Git.

## 0. Build the candidate

1. `npm run pack:build` now also runs `scripts/live-index.ts` and writes `dist/live/sggs.json` (60,555 occurrences, 1,703,087 bytes, SHA-256 `73203f2b…df6f` at this source). Live `require`s it lazily; Metro fails without it.
2. Release APK as usual. Inspect: no `evaluation.pcm`, no `pause.once`, `AudioRecord` present, model files absent (downloaded only after opt-in).
3. LAB APKs, each with a new build number above every earlier APK and the dedicated headless AVD from [OPERATIONS.md](../OPERATIONS.md):
   - pause fixture: `py -3.12 -B -X utf8 bench/pause_fixture.py --source <operator folder> --out <fresh private folder>` (SHA-256 `ee48efe4…c4a8`, 90 s, one 30 s pause);
   - silence fixture: `py -3.12 -B -X utf8 bench/silence_fixture.py --source <operator folder> --out <fresh private folder>` (SHA-256 `5a80e3d5…29f6`, 133 s, 3, 10 and 30 s pauses);
   - endurance: the earlier looping fixture without `pause.once` (see [README](README.md)).
   Then `$env:SS_AUDIO_LAB_DIR=<folder>; scripts/local-preview.ps1 -Build <n> -AudioFixture` and `py -3.12 -B scripts/inspect-preview.py <n> --lab`.

## 1. Lab replay (emulator, offline, microphone denied)

Precondition for every run: synthetic English adult guest, Gurmukhi hidden, opt-in completed and model installed, `RECORD_AUDIO` denied, metrics observer from `scripts/android-metrics/build.ps1`, airplane mode.

| Check | Command | Pass |
|---|---|---|
| 30 s pause, pin, rejoin, Stop, background, reopen | `py -3.12 -B -X utf8 bench/pause.py --serial <s> --avd <avd> --build <n> --out <dir>` then `bench/pause_score.py <dir>/pause-trace.json` | held line through 29 silent windows, 0 fresh matches in silence, rejoin ≤ 6 s, pin holds while speech advances, Stop keeps the reading, background stops capture, reopened route is blank |
| 3, 10 and 30 s silences | `py -3.12 -B -X utf8 bench/silence.py --serial <s> --avd <avd> --build <n> --out <dir>` | each silence: `keptDuringSilence` true, `falseFreshDuringSilence` 0, `rejoinMs` ≤ 6,000 |
| One-hour stability | `py -3.12 -B -X utf8 bench/soak.py --serial <s> --avd <avd> --out <dir>` then `bench/challenge_score.py <dir>` | 3,600,000 ms processed, `Listening ended` at the limit, Listen available again, decoder p95 and peak PSS recorded; repeats are endurance, not accuracy |
| Correction | during the soak or pause run: tap a neighbouring line (`pin-previous`/`pin-next`), then **Follow again** | the corrected line shows *Pinned*, then *Your place*; the next consistent window continues from it |

The lab trace format is unchanged (`lab-timing` rows `[windowMs, decodeMs, index, state, 0, accepted]`, `lab-position` `[session, index, display]`), so the Preview 116/120 scorers still apply. For Japji the accepted index equals the Japji line index.

## 2. Emulator injection (release APK)

1. Start a separate AVD with host audio (`-allow-host-audio`) and route a licensed clip (Hari Singh `jp.ogg`) into the host's virtual input. Label every result *emulator injection*.
2. Tap **Listen** without opening any prayer. Expect the concise disclosure, the model opt-in, then the Android microphone prompt. Deny once: manual search stays available and the permission stays off. Grant on the second attempt.
3. Expect *Listening anywhere in Sri Guru Granth Sahib Ji…*, no text until a lock, then Japji opening on its Pauri with Raag/author/Ang line and the next two lines.
4. **No access after stop:** tap Stop, then within 2 s run `adb shell dumpsys audio` and `adb shell dumpsys media.audio_flinger`. Pass: no active recording client for `com.soulstride.spiritualapp.preview` and the privacy indicator is gone. Repeat after HOME (background) and after switching the profile to a younger reader.
5. Permission loss while listening: `adb shell pm revoke com.soulstride.spiritualapp.preview android.permission.RECORD_AUDIO`. On Android 13 and later a runtime-permission revoke kills the app process, so *Listening paused* cannot appear. Pass: the process ends, nothing is recorded afterwards, and relaunching does not resume Live without a tap. Check the in-app paused state separately by denying the permission at the system prompt.

## 3. Reconnection

The cloud route is disabled (`GET /v2/live` → `unavailable`) and no build carries a cloud uploader yet, so there is no network stream to reconnect. What to check now: with the on-device route, airplane mode on and off during a session changes nothing except that a newly matched Ang outside the cached windows shows *This Ang isn't on the phone yet…* instead of text, and the place opens when the network returns. Cloud reconnection (`reconnecting` state, softened highlight, no stale answers) is covered by `tests/live-session.test.ts` only. Re-test on a device once an administrator allows Transcribe and the uploader is built.

## 4. Physical microphone and room (private testers, consented)

- Adults only, explicit consent for the test, a licensed clip or a consenting reciter, no recording kept. Managed profiles cannot listen.
- After each session the tester taps **Help test: check this session**, marks each place *Right/Wrong/Not sure* and shares the numbers (occurrence IDs, seconds, answers; no audio or words). Aggregate with `py -3.12 -B bench/tester_score.py <reports…>` outside Git.
- Record separately per session: spoken or sung, speaker/group, room, phone model, battery % at start/end and `adb shell dumpsys batterystats --charged com.soulstride.spiritualapp.preview` if the tester agrees to USB access, device temperature (`dumpsys thermalservice`), and minutes listened.
- Include at least one non-Japji spoken passage and one sung shabad. Until then, non-Japji and singing recognition remain **unvalidated**.

## 5. What to report

For each run: kind (lab replay / emulator injection / physical microphone / room), build, APK SHA-256, fixture SHA-256, and the numbers from the scorer. A lab replay passing is not evidence of microphone recognition.
