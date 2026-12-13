# Preview 115 on Android

[Open the local gallery](index.html) · [Release record and recovery](../../OPERATIONS.md) · [Live evidence](../../bench/README.md) · [Guide evaluation](../../platform/guide-v2/README.md)

The images below are screenshots of synthetic Android 13 sessions. The gallery uses ordinary relative links and no external services. Select a screen to enlarge it. The screenshots include no invitation, QR code, personal questions or signing information. Questions about food and family use the test script.

| Journey | Before | Preview 115 |
| --- | --- | --- |
| Begin | [108 Home](../108/home-1.8.0.png) | [Home](home.png) · [choose layers](sample.png) · [Aa](layers.png) · [returning guest](home-returning.png) · [Read](library.png) |
| Learn | [107 sections](../107/sections.png) | [First node](path-new.png) · [next node](path-next.png) |
| Pauri 28 | [108 story](../108/en-story.png) · [correction](../108/wrong.png) | [Young adult story](story.png) · [reading](passage.png) · [glossary](glossary.png) · [wrong answer](wrong.png) · [restart](resumed.png) · [recap](recap.png) |
| Japji Sahib | [108 Ang 6](../108/ang-6.png) | [Opening](japji-opening.png) · [Pauri 12](pauri-12.png) · [resize](resized.png) · [lesson anchor 292](from-lesson.png) · [salok](salok.png) · [line 385](last-line.png) |
| Ang 1430 | [102](../102/ang-1430.png) | [Online](ang-1430.png) · [offline restart](warm-cache.png) |
| Routine | [108, prior local day](routine-before.png) | [Pick a paath](routine-picker.png) · [two sittings](routine-two.png) · [after removing one](routine-deleted.png) · [upgraded reminders](upgrade-slots.png) |
| Ask | [104 pilot](../104/hosted.png) | [Keyboard](keyboard.png) · [first reply](food.png) · [source](food-source.png) · [highlight](food-passage.png) · [eggs](eggs.png) · [parents](family.png) · [suggestion](family-more.png) |
| Follow Live | [102 manual pin](../102/pinned.png) | [Ready](live-ready.png) · [permission denied](live-denied.png) · [lab 111 with recorded audio](soak-first.png) · [end of trial](soak-ended.png) |

## What ran

**Clean 115, 360 × 640 dp, 320 dpi.** English, young adult, Roman aid and study notes, original hidden. Home fits all five actions. Japji takes one tap from Home or two via Read. The first real lesson starts from Home, comes back from the source at line 292, restores the same exercise and option order after a forced restart and earns [25 XP](profile-25.png) once. The reading toolbar is outside the text. A bookmark and font change retained occurrence 85. Continuous scrolling reached the end without a page action. Offline relaunch reopened the same remote Ang after a network fetch. Independent inspection of 31 screenshots found 276 enabled clickable instances with labels in the accompanying UI hierarchies, no duplicate visible Reader IDs and Gurmukhi only on the language picker. The visible question matched the resumed view. The application area at Ang 1430 matched its offline reopen pixel for pixel. These inspections do not substitute for listening to TalkBack.

**Scheduling.** Add suggested 06:30 Japji, 07:00 Jaap, 08:00 Sukhmani and 18:30 Rehras with reminders off. Check and undo. Change the first time to 06:15. Add another sitting at 19:15, change the title and restore it, save and remove that one alone. Four remaining rows fit together. The fifth sitting’s detail requires scrolling. A [notification opened Jaap](from-notification.png) after a process restart on 109. A denied notification was tested on 111. Neither result guarantees delivery under a phone manufacturer’s battery policy.

**108 → 115, larger phone.** The 108 guest on Android 13, 1,080 × 2,400 px at 420 dpi (about 412 × 914 dp) completed two lessons on Sunday. The same installation received `adb install -r` in airplane mode. No data was cleared. On Monday it opened [Home](upgrade.png) without setup, retained [two completions and 50 XP](profile-50.png), reopened [line 292](upgrade-resume.png) and kept the [bookmark](upgrade-bookmark.png). Its two Jaap sittings had the [same time, one reminder on and one off](upgrade-slots.png). The daily count reset. The first sitting still opened at [line 7](upgrade-slot-0.png). After reconnection and a process restart Settings showed [2.7.0 current](new-current.png). [The path](new-path.png) offered the next lesson. A deep link to [Siree Raag 91](late.png) showed its prerequisite, opened [the passage on Ang 50](late-witness.png), and returned to the same preview. The progress check still showed 50 XP.

**Additional signed 115 checks.** The compact device had retained a So Purakh selection. After a long airplane-mode run, the uncached story showed a [Hindi connection error and retry](hi-offline.png). Retrying before connectivity was restored failed. After restarting the emulator, Settings showed the current edition. The [teen path](hi-path.png) led to a [school programme story](hi-begin.png), [Devanagari reading](hi-reading.png), [three choices](hi-choice.png) and [specific hint](hi-feedback.png). The app reopened at exercise 3 of 7. Changing to Punjabi and the adult setting kept [that exercise](pa-step.png) and the guest’s 25 XP. The Reader opened [Ang 10](pa-read.png) and kept [both pronunciation aids](pa-both.png) through a forced restart. The initial Hindi disconnection happened on a long-running emulator. See the isolated test below for recovery without rebooting.

**Earlier engineering builds.** [Teen Hindi](hi-story.png) and [correction](hi-wrong.png), [mixed Punjabi](pa-mixed.png), [large text](hi-x-japji.png), managed account without free input, 1.3× and 2× type, theme, contrast, navigation, Android Back, keyboard, rotation and the [500-node stress path](lab500-current.png) ran on 111. The synthetic path jumped from 347 to 498 and returned to 347. The published path has 185 objectives. Sukhmani reached and reopened occurrence 1965. Rehras and Jaap checks reached 339 and 801. A 15-swipe stress run on Sukhmani measured 142,930 KiB proportional memory, 139 of 713 janky frames and 42 ms p95. Fast long-list scrolling still merits profiling. Build 110 exercised cross-Ang travel in both directions. No physical phone, microphone or ambient audio was used.

**Connectivity and progress.** 111 upgraded and rolled back 2.4.0 → 2.3.0 → 2.4.0 without losing step 3 of 8 or 25 XP. Build 113 accepted 2.6.0 and 114 accepted 2.7.0 with the same saved guest total on their respective test devices. The authenticated test on 111 separately exercised revocation offline, reconnect, deliberate guest import, sync, account switching and return to the guest. The separate x86_64 loopback client from the same Android source rejected the corrupt manifest and missing or damaged content. The slow retry recovered. The lesson survived a mid-session outage. The expired grant was renewed and the final Ang reopened in airplane mode. This local test recorded 16 requests including retries and 920,329 object bytes. It used a disposable signing identity and no model service.


## Size and responsiveness

Both comparison APKs target **arm64-v8a and x86_64**. Byte counts below come from the actual signed ZIP entries. The totals also include container overhead and signatures.

| Measurement | 108 | 115 |
| --- | ---: | ---: |
| APK bytes | 102,314,581 | 61,893,768 |
| Hermes bundle bytes | 27,420,412 | 5,357,824 |
| Other stored assets | 897,556 | 7,406 |
| Native libraries, raw | 51,054,248 | 118,394,536 |
| Native libraries, stored | 51,054,248 | 42,084,799 |
| Other stored entries, including DEX and resources | 22,438,072 | 14,265,291 |
| Installed code directory, readable KiB | 99,948 | 122,904 |
| Sample process memory, KiB PSS | 117,781 | 112,850 |

The download shrank 39.5%. Native speech inference increased raw library size. Compression helps the transfer but Android extracts libraries at install. Measured x86_64 code grew by 22,956 KiB. The shell could not enter the compiled oat directories. These measurements exclude private app data and the optional 184,311,219-byte model. Process memory samples were taken at different journey endpoints. A separate earlier arm64-only feasibility build measured 38,881,399 bytes. It is excluded from both the distribution and the percentage.

First Android 13 cold startup to the language choice took 931 ms of native launch time. The UI hierarchy first observed it by 3,750 ms. From the last setup tap to Home took 209 ms, and the first Japji tap to opening text took 448 ms using the separate accessibility timing observer on the disposable phone. A process restart before the lesson resumed measured 961 ms native and 3,844 ms to observable Home. The later airplane-mode process restart measured 794 ms and 3,406 ms. These are individual emulator samples, with polling overhead and concurrent testing.

The app UID received 6,206 bytes and sent 1,929 by Home, 12,285 / 3,762 by the opening and end of Japji, and 74,765 / 6,112 by Ang 1430. Counts were unchanged at the offline reopen. These are cumulative Android network counters for the clean test, excluding the separate timing observer. The private course has 492 compressed segments (8,520,925 bytes overall, 31,519,358 uncompressed), a 248,523-byte manifest and a 571,927-byte local seed containing its catalogue. The full set is never required at first launch.

## Editorial and reading checks

The release grew from 62 to **185** objectives. All 53 Japji and nine So Dar objectives were revised. New work includes eight So Purakh, seven Sohila and 108 Siree Raag objectives. Each has child, teen, young adult and adult versions in English, Hindi and Punjabi. The 2,220 variants include 2,175 with four immediate exercises and 45 with five. There are 4,863 reading tasks, 4,062 applications and 2,220 delayed recalls. Of 8,925 immediate questions 645 have two options and 8,280 have three. The old pack had 1,341 binary questions out of 1,506.

On applications, choosing the longest answer by character count now scores 33.62% against 34.40% chance on this mix. By word count it scores 36.10%. No substantial slice tripped the ten-point threshold. [Editorial review](../../curriculum/README.md) distinguishes the 631 near-option flags from similar prompts, covers the 653 blind sample responses and explains the additional three checks. Codex performed the review. There was no paid authoring API or human, scholarly or community sign-off. Some readings repeat across age groups. All 185 complete objectives were released. No unserved drafts, translations or map entries count as lessons.

The [ledger](../../curriculum/ledger.json) spans orders 1–2,035, including context, structure and repeated lines. That covers Angs 1–49 and part of 50 through `sg.50.TTRY`. The span measures the passages included. Some lines provide context without a separate exercise. Resume with **group.0T7**, `sg.50.KKS0` through `sg.50.WTMF`, orders 2,036–2,046. There are 2,005 occurrences in 146 further groups to the end of the first-100-Ang inventory. The requested 300–500 distinct lessons are unfinished.

The [Reader audit](../../scripts/audit-reader.cjs) checked 120 blocks, 2,877 anchors and 5,716,431 layer selections. 510,260 combinations needed a disclosed fallback. No empty selection was rendered. The bounded-window test ran 6,836 simulated moves and injected two failures. Three-language study notes reach 6,245 / 60,555 SGGS occurrences, with 134 Angs complete, 14 partial and 1,282 without notes. That includes the initial 4,040-occurrence span through the group ending on Ang 101. The next gap in the notes begins at `sg.101.V15C`. The family’s precise Rehras sequence still needs confirmation. The selected version is Shabad OS (S.). The only historical translation served is the English rendering at `jp.292`. See [permissions and caveats](../../sources/aids/README.md).

### Delivered reading layers

Each entry is a numerator for the row total. The three counts in the third column are original Gurmukhi, Roman and Devanagari. For notes and formal translations the order is English, Hindi and Punjabi. Shared prayer passages are included in their parent corpus.

| Selection | Total | Original / Roman / Devanagari | Study notes | Formal translations |
| --- | ---: | --- | --- | --- |
| Japji Sahib | 385 | 385 / 385 / 385 | 385 / 385 / 385 | 1 / 0 / 0 |
| Jaap Sahib | 801 | 801 / 801 / 801 | 801 / 801 / 801 | 0 / 0 / 0 |
| Sukhmani Sahib | 2,027 | 2,027 / 2,027 / 2,027 | 2,027 / 2,027 / 2,027 | 0 / 0 / 0 |
| Rehras Sahib (S.) | 339 | 339 / 339 / 339 | 339 / 339 / 339 | 0 / 0 / 0 |
| First 100 Angs and final crossing group | 4,040 | 4,040 / 4,040 / 4,040 | 4,040 / 4,040 / 4,040 | 1 / 0 / 0 |
| SGGS | 60,555 | 60,555 / 60,555 / 60,555 | 6,245 / 6,245 / 6,245 | 1 / 0 / 0 |
| Selected Dasam | 912 | 912 / 912 / 912 | 912 / 912 / 912 | 0 / 0 / 0 |

See [ordered coverage and checksums](../../sources/aids/coverage.json). Pronunciation is approximate, readings are provisional, and the historical English line carries its own credit.

## Let the source guide the answer

A disposable adult used the signed 115 app with the private staging service. The real English conversation addressed whether to eat non-vegetarian food, then eggs, then what to say to worried parents. The source card opened the passage about arguing over meat and understanding one’s conduct at Ang 1289. [Back restored the thread](food-return.png). The replies left the choice open, distinguished a family custom from the passage and offered a question for the family conversation. The parent-managed test had no free-text field. [Stopping the first reply](cancelled.png) restored its suggested questions. Both disposable accounts were revoked. Sign-out restored the guest’s 25 XP and their own routine.

The [hosted evaluation](../../platform/guide-v2/README.md) separates retrieval from the quality of the reply. The index covers 60,555 canonical, searchable occurrences with context and 5,731 real vectors, including 64 provisional interpretation notes. The first combined retrieval test found an accepted answer in the first three results for 28 of 32 positive cases, versus 1 of 32 for the pilot. On alias 18 all nine food, rephrasing and topic-change probes returned appropriate references. All twelve exact-location probes resolved. The wider rerun stopped after three unavailable replies. Across its first 18 cases, 14 gave citations, 12 matched the evidence rubric and 10 were judged helpful. One answer abstained. Twenty cases remain unscored on this alias. No invented quotation was observed in the sample. Specificity and multilingual phrasing still vary.

## Live boundaries

The signed release asks for permission only after tapping Listen. It passed the denial and model-removal checks. Spoken Japji can show a tentative line after repeated matches with the optional offline model. On the laboratory build the recorded loop stopped after exactly 3,600 seconds of audio. A 90-second evaluation had 67 seconds on the correct line, 20 with no suggestion and three incorrect. [Full measurements, attribution and limitations](../../bench/README.md) distinguish that test from microphone input. Other prayers, singing, unknown passages and weak matches need manual search. No physical device, ambient capture, speaker-independent assessment or gurdwara trial was involved.

## Release checks

- Preview 115 is pinned to [83e4533](https://github.com/ArnavSingh04/SoulStride/commit/83e4533daef56aa81d99fdbcebe2e67ee48ec0fd). The [release record](../../OPERATIONS.md) contains the hashes. The private installer’s decoded QR matched its button. Unsigned access was denied. The entire signed download matched the APK byte for byte by SHA-256. The download expires **21 December 2026 at 10:10:57 am AEDT**.
- [Staging](../../platform/README.md) has Sydney Lambda alias 18 from [ae6e996](https://github.com/ArnavSingh04/SoulStride/commit/ae6e996713c60c3f91ea8784f00ede639e35b6e2), retained version 16, a healthy dedicated Railway database, edition 2.7.0 from [0ea3a4b](https://github.com/ArnavSingh04/SoulStride/commit/0ea3a4b776d1c878f87b8c86fd0f54c4a646ea30) and fallback 2.6.0. All 493 objects and registrations were checked. Preview 108 retains the separate 1.8.0 channel and 1.7.0 fallback. Hosted tests covered v2 access, consent and isolation, repeat reviews, old-client progress and a 100-event retry.
- **Latency warning.** During the hour ending 23:10:26 UTC on 13 December, CloudWatch showed 505 invocations, zero reported Lambda errors, throttles or HTTP 5xx and an 11,326.83 ms maximum. The staging report correctly raised its 9-second warning. A valid HTTP response can still be an unavailable Guide answer. Keep testing private.
- **Local checks.** The pinned Android source passed 145 app tests, nine script tests, five importer tests and eleven benchmark tests, the source refetch, lesson, alignment and Reader audits. The 36 platform tests and build passed for both selectable price cards. After the server-only refinement the deployed Qwen selection passed 36 again. A separate workflow change rejects a cached staging bundle in the loopback-only test job before installation. The staging binary has a reciprocal check. The public repository’s default branch did not have the preview workflow. These runs were local. No GitHub Actions pass is claimed.

### Recorded usage during this release

| Scope | Recorded units | Estimated AUD |
| --- | --- | ---: |
| Member-side staging meter, including synthetic testing | 324 settled requests | 0.415514 |
| Operator model comparisons outside the member meter | 84 dispatches with 84 matching receipts | 0.188031 |
| Reusable primary and focus-note embeddings | 5,731 inputs, 3,426,273 tokens | 0.159574 |
| Evaluation embeddings | 90 inputs, 3,396 tokens | 0.000196 |

The above records sum to **A$0.763315**. The separate initial access probe used 505 embedding tokens on 16 inputs. There were zero unresolved member reservations, comparison dispatches or indexing holds at the check. These estimates reflect internal rate cards and rounding. They exclude fixed hosting, object storage, transfers, compute, taxes and any unrelated usage. A final provider invoice is unavailable. Paid Guide inference stays capped at A$10 per member per UTC month. The experimental speech mode runs locally. The price card needs review before 10 January 2027 UTC.
