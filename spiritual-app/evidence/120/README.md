# SoulStride Preview 120

Private staging only · Sydney, 15 December 2026

[Read twelve before-and-after lessons, with answers and feedback](LESSONS.md) · [Follow the Guide conversations](GUIDE.md) · [See which lesson holds each credit](../../curriculum/life/DECISIONS.md) · [Installation and recovery](../../OPERATIONS.md)

## What changed for a learner

In Pauri 2 the old question asked where to draw the boundary of Hukam. In [the new lesson](LESSONS.md#pauri-2--i-did-work-for-this-though), your aunt credits your first job to a tip from Mehar. You did three interviews. What are you trying to protect when you tell your cousin nobody helped? The lesson makes room for pride in your effort, then asks who disappears from that account. It returns to Guru Nanak Dev Ji’s words about no one being outside Hukam, including the person doing the telling.

A course step can now join a story, an optional unscored pause, a short reading with context, a decision with feedback, practice of a missed choice and a different question on a later day. Each reading distinguishes the source from its application. On a compact device a longer scene or reply scrolls, with the main action always accessible.

| Scope | What shipped |
|---|---|
| Previously published | 185 objectives in 2.7.0 |
| Editorial review through Sohila | 77 earlier objectives reviewed, zero kept verbatim within this scope |
| Rewritten | 58 continuing IDs, covering 39 Japji, 6 So Dar, 7 So Purakh and 6 Sohila lessons |
| Consolidated | 19 additional IDs carried by 17 of those 58 stories. Earlier awards and progress keep their identity. |
| Authored versions | 696 across four stages and English, Hindi and Punjabi. 2,001 scored questions including later review. |
| Deferred by request | All 108 published Siree Raag objectives, 1,296 versions, remain available unchanged. No expansion. |
| Published to Teaching | 166 lessons, 1,992 versions and 2,035 distinct source occurrences. 360 appear in rewritten excerpts, 227 more in surrounding readings, 1,448 in the deferred portion. |

The source check counts a surrounding line once without treating it as the focus of a question. The [decision table](../../curriculum/life/DECISIONS.md) records each old ID. The editorial process included independent solving of shuffled questions, review of reasoning and stage differences, script and reading-level checks, and revision. It is an internal study edition. There is no claim of formal religious approval.

## Android evidence

| Test | Observation |
|---|---|
| Signed 115 → 119, 1080 × 2160 | Verified both installed APK hashes. Android kept UID 10126 and first installation time 14 December 22:46:28 AEDT. The [first offline Home](upgrade.png) showed the parked opening salok, a routine, Pauri 28 and today’s reading. Force-stop and reopen kept 50 XP. The bookmark and reader opened at line 292. Two Jaap Sahib slots remained, including the first slot’s own line 7. The reminder grant, scheduled alarms, offline model readiness and cached Ang 1430 survived. |
| Direct signed 115 → 120, 720 × 1280 | While offline, seeded Pauri 28 for 25 XP and set a 06:30 Japji slot. [Parked at the opening](before-upgrade.png). Replacement installation kept UID 10128 and the 15 December 01:50:17 AEDT install time. The [new Home](direct.png) offered the corresponding [Mool Mantar story](mapped.png). The opening restarted at the scene because the story changed. The [credit](direct-xp.png) and 06:30 routine survived a second launch. |
| Signed 119 → 120, 1080 × 2160 | The original upgraded user still had UID 10126 and the same first install time. With cloud permission, [a signed-in Guide reply](guide.png) opened the [correct reader line](ang1289.png). Back restored an identical screen. After erasing the test thread, withdrawing permission and signing out, the guest still had 50 XP. The generic test initially looked for line 292 in Continue. That was the bookmark. We had deliberately changed the guest’s reading place to [Ang 1430](kept.png) on 119. The updated app kept it, independently of the signed-in reader. [Bookmark 292](saved.png), [two Jaap slots](slots.png), first slot line 7, RTC alarms, notification grant and [local recognition readiness](model.png) were confirmed. |
| Clean 120, 720 × 1280 | A separate temporary emulator copy had no preview installed. Android assigned UID 10129. The installed digest matched the signed file. English young adult, original script hidden. [Scene](story.png) → [wrong choice](wrong.png) → source and Back → force-stop and resume → [retry](retry.png) in the same story → [reflection](recap.png) → 25 XP. A fresh network fetch and [offline reopen](warm-cache.png) of Ang 1430 passed. The repeat-practice screenshot is from 119. |
| Stages and scripts | All 12 combinations checked on the six opening lessons against the built seed. On signed 119 the [Hindi teen](hi.png), [Punjabi adult](pa.png) and English child completed Pauri 28 including incorrect choices, a source round trip, interruption, recovery and first credit. The [signed-in managed child](child.png) also completed the lesson. Cloud access required parent approval and no open question field appeared. After the sign-out request completed, the original guest's 25 XP returned. Interrupting sign-out before the server acknowledged it left the session signed in until sign-out completed. On the upgrade device changing English to Hindi and back kept the guest's 50 XP. |
| Earlier device regressions | The full English opening and all ten prayers were exercised in 117. Preview 118 covered six delayed reviews after 49 hours, interruption, retry, replay, microphone denial, local-day rollover and dark and large text. These earlier observations are labelled separately from 120. |

In the compact test a coalesced scroll event left **Keep reading** showing at the bottom. It could take a scroll back up and down to advance. We held 119, handled the final programmatic page and end events, and checked that the same test now reached [the question](question.png) through the button. The smoke harness also ignores offscreen options Android sometimes reports with an inverted bounding box.

### Follow Live

In the private lab build 116, a previously cleared recording ran through the Android recogniser with 30 seconds of inserted silence. Two runs produced the same timing. The last match before silence was line 45 at 21.00 seconds. The previous rule would have cleared it at 24 seconds. [The line stayed visible](pause.png) throughout 29 silent windows with zero false fresh matches. Audio resumed at 50.82 seconds and line 46 matched at 53.00 seconds, a gap of 2.18 seconds. Of 56 eligible voiced windows, 15/17 before the pause and 32/39 after it were exact. Nine abstained, none landed on a wrong line. Manual pinning held 39 while tracking went on, then [rejoined at 44](rejoined.png). Backgrounding stopped the session and reopening showed no stale position. The release package contains no lab input. This checks recognition, timing and state. Loudspeaker acoustics and the phone microphone still need a physical phone.

### Read, Routine and Home

All ten named editions were opened, scrolled to the end and resumed. The four familiar choices are Japji Sahib, Jaap Sahib, Sukhmani Sahib and Rehras Sahib. The additional six are full Anand Sahib, Ardas, Benti Chaupai Sahib, Shabad Hazare, Kirtan Sohila and Tav Prasad Savaiye. [Sohila resume](sohila.png) · [Mixed-source Ardas](ardas.png) · [Source audit](../../sources/AUDIT.md). Rehras uses the named edition while the family variant remains unresolved. Restoring a reading does not widen recognition or the SGGS Guide index.

The local rotation includes 31 edited readings with author, Ang and context. It uses the selected layer and local date. It gives no XP. Opening a line from Home and returning leaves the regular reading position alone.

## Checks and recoverability

- The mobile verification passed 199 tests before the final scroll fix. The scoped teaching gate checked 203,544 shuffles with zero blockers. It retained 41 scene-link prompts for review, 294 trade-off flags and 41 similar prompts. These are heuristics, including cases where a careful spiritual distinction does not use words from the detector. The original reports and release deltas remain reproducible.
- The reader audit covered 60,555 occurrences and 4,092 offline prayer links. In 6,836 cache moves it exercised two injected failures. The pinned source importer changed 0 of 31 files. Nine parity checks and 15 recogniser bench tests passed. Script corrections covered 40 Roman forms, 137 Devanagari forms and 572 instances of Ik. Study notes remain distinct from translations.
- The 457 immutable course objects were verified before activation. We requested 22 lesson blocks through guest access and checked 130 profiles, including all rewritten IDs, against the same manifest and course bytes used for the build. The 2.7.0 pointer is unchanged and 2.8.0 is retained for rollback.
- GitHub listed no dispatchable workflows. Local equivalents included mobile and server checks, the source audit, the Live benchmark, a dedicated x86_64 loopback client and the Android source and signing gates. The fixture test on a separate temporary system completed setup, malformed manifest recovery, loss of network mid-story, [missing, damaged and slow page recovery](recovered.png), expired guest access, offline reopen, bookmark, layers and repeated routine slots. It recorded 16 requests through the recovery check and 999,350 object bytes. Python harness compilation, mobile type-checking and lint of the changed lesson screen passed after the 199-test run.
- 72 focused service tests passed after the final Guide changes. Service version 37 at the qualified Lambda and then the actual gateway passed 35 checks each. The two reported situations and eight follow-up or adjacent cases all returned replies. Three references matched the indexed occurrences. The opening relationship reply lacked expected attribution. In the deployment window from 14:42:30 to 14:46:07 UTC, Sydney reported 70 invocations, zero Lambda errors, zero throttles and zero HTTP 5xx signals. The monitoring command warned about a 10,684 ms peak against its 9,000 ms threshold. The relationship reply took 10,723 ms end to end. The database service was healthy with zero open holds or unaccounted dispatches. In the following window through 15:01:36 UTC there were again no errors, throttles or 5xx signals. A second duration warning at 14:57:25 UTC coincided with the signed Android Guide turn and reached 12,813 ms. Neither slow call timed out. We checked the alias, archive, Railway service and recovery export again. The [API stack recovery note](../../platform/README.md) applies before any infrastructure update.

| Identity | Value |
|---|---|
| Signed mobile source and content | `9d955f10cbe2000967c6cc7b1765ea597d222183` |
| Service | `9d955f10cbe2000967c6cc7b1765ea597d222183` |
| Installer tools at verification | `9d955f10cbe2000967c6cc7b1765ea597d222183` |
| Android | `com.soulstride.spiritualapp.preview` · 120 · arm64-v8a and x86_64 · 62,564,376 bytes |
| Signing certificate SHA-256 | `d559166e86694c8224e5f557aee32206aa98211cb4226d08186cb0f542d9f3da` |
| APK SHA-256 | `40a88402e25ad8677f5c22fe23a732e326b16cce4a806b1e75bc6fac5c84cf00` |
| Teaching 2.9.0 SHA-256 | `5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a` |

The original signing key verified. The release contains the 2.9.0 seed, both supported architectures and no lab input. The first release build ran out of workspace while the disposable test build was running. After recovering generated build space, Gradle regenerated three empty lint files. The same clean source then passed signing and independent inspection. The private delivery preflight, publication and verification completed. The decoded QR and button agreed. Anonymous retrieval was denied and the full signed download matched the local file. The private download expires **22 December 2026 at 1:56:35 am AEDT**. Use the versioned files in the [installation guide](../../OPERATIONS.md). No private URL, personal account, APK, raw recording or QR is part of this repository update.

## Five minutes on the phone

1. Choose **Update**, keep the previous installation, and check your XP, bookmarks and reminder times.
2. Try a lesson. Get one choice wrong, close the app and come back. See whether you remember what you would do differently.
3. Ask Guide about a food decision. Open its citation and go Back, then ask about a variation.
4. Open today’s line and return. Resume one of the six restored prayers halfway through.
5. Start Follow Live on a supported paath. Pause for half a minute. Check the line stays readable, pin a neighbouring line, resume and rejoin. Background the app to stop listening.
