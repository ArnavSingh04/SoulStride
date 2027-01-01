# Learn and Passages · private Preview 127

Source commit `fa98116c0eb710e3c8be73c8c0842d54b487a7df` on `codex/learn-passages-126`. Version 2.0.0 (127) for `com.soulstride.spiritualapp.preview`, arm64-v8a and x86_64. A private staging preview only. No Play publication.

- The signed file is 66,512,168 bytes, up 2,053,756 bytes (3.19%) from Preview 125. The Hermes bundle grew from 7,822,728 to 9,876,080 bytes. This includes lazy language modules for the current partial coverage. Scaling to full coverage will need separate downloadable packs.
- APK SHA-256 is `2da57a01db1e7e703f0fcdcfd70c1bf39a8f1e591844f6db128b6497ee323869`. Signing certificate SHA-256 is `d559166e86694c8224e5f557aee32206aa98211cb4226d08186cb0f542d9f3da`, identical to 125.
- The private operator directory contains the APK and an installation page expiring 9 January 2027 at 02:38:03 AEDT. The signed URL was downloaded in full and its bytes matched the APK and the upgraded Android package. The local APK has no link expiry. No private URL or signing material is in the repository.

[Open the device gallery](index.html) · [Inspect coverage by Ang](coverage.html)

## Coverage in the signed candidate

| Language | Translation | Missing translation | Meaning | Missing meaning |
|---|---:|---:|---:|---:|
| English | 6,412 | 54,143 | 11,513 | 49,042 |
| Hindi | 6,412 | 54,143 | 11,513 | 49,042 |
| Punjabi | 6,412 | 54,143 | 11,513 | 49,042 |

The original Gurmukhi, Roman aid and Devanagari aid each resolve at 60,555 positions. The script check covers digit sequence and leakage. It does not certify pronunciation, nasalisation or editorial interpretation. New text adds 6,411 English translations, 6,412 translations each for Hindi and Punjabi, and 5,006 additional meanings in each language. One historical English line and 6,507 meanings per language predate this branch. Review and attribution caveats appear in [legacy triage](../../sources/study/legacy-review.md).

- Incomplete translation coverage affects Angs 24–99, 105–472, 474–928, 930–1412, 1414–1429.
- Incomplete meaning coverage affects Angs 105–262, 296–472, 474–916, 923–928, 930–1412, 1414–1429.
- All six fields now resolve for every occurrence on the requested Angs 1, 2–3, 12–14, 100–101, 473, 929, 1413 and 1430. Remaining questions include historical bylines, imagery, grammatical subjects and Raagmaala groupings.
- Of 5,550 source groups, 5,434 need some text. Their input and output hashes are in the queue. A separate unshipped group of reviewed drafts follows the candidate.

## Try it in five minutes

1. Install over Preview 125 without removing it. On Home note the Story, Reader position and routine. Open the Reader and use Aa to leave Roman and English meaning on. Keep a bookmark.
2. Open Learn. Confirm Stories in List. Switch to Passages, use the view button for Tree and search for Pauri 8. The result opens the connected Suniai reading. Scroll from Ang 2 into Ang 3. Use the book icon to see that occurrence in context, then return.
3. Choose Path and continue the reading. Check that the same line is visible. Go back, choose Surprise me and mark the selected passage read at its end. Return to Learn and restart the app.
4. Confirm one more passage is read, then resume the Suniai passage. Switch back to Stories and check Home, the bookmark and the routine. The two modes have their own progress and view preference. Settings controls which journeys appear.
5. Try Ang 473 in Read. At the line beginning “jit mukh sadaa”, choose just Translation and then just Plain-language notes for each language. Check the distinction between the praise of the One and the explanation in the surrounding salok. Many other lines still have incomplete language support.

## Source and release boundaries

The bundled Story seed is 2.9.0. The existing Sydney staging service on alias 38 serves Teaching 2.12.0 to compatible clients with 2.11.0 as its previous revision. The release uses the existing signed application, a separate navigation catalogue and additional study readings. No replacement Teaching edition, API deployment, Guide reindex, subscription, production write or public release was needed.

The pinned source from jp.001 to sg.1430.CUSP contains 60,555 occurrences. Its SHA-256 over newline-separated occurrence IDs is 6ed2dbbcb87a04eef57426cc2324093b01fcc0a5ffefff6dd949036c09aaaf24. The catalogue has 5,471 readings in 51 compositions and 545 sections. It navigates all 1,430 Angs. This structural check says nothing about whether a translation is complete. No shared paragraph has been counted as multiple independent translations. The compiler uses exact full-line matches for repeated structural markers and prioritises individual verse readings.

New text is provisional SoulStride editorial work with automated checks and independent Codex review. It has no human scholarly approval. Existing translations and notes retain their source and take precedence. Third-party comparison material was kept out of the packs. See [source decisions](../../sources/study/RIGHTS.md) and [questions for readers](../../sources/study/questions.md).

The new journey state is local to a device and profile. Keep the previous signed file for recovery. Android generally disallows installing a lower version code over a higher one. To preserve app data when reverting, rebuild the known-good client at a higher unused code using the same signing key and preview package. Do not uninstall over someone's saved state.

## Reproduce the checks

From the spiritual-app directory on the release worktree with dependencies and the seed available, run

```powershell
node --require tsx/cjs sources/passages/build.ts
node --require tsx/cjs scripts/study.cjs --check
node --require tsx/cjs scripts/audit-languages.cjs
node scripts/study-report.cjs evidence/learn127/coverage.html 127
node --import tsx scripts/audit-reader.cjs
npm.cmd run verify
```

Use the matching client commit to audit APK string presence against a given catalogue and set of approved packs. This check complements the observed screen results. Presence of a string alone cannot prove where it is displayed.

The next group for original writing is shown by `node --require tsx/cjs scripts/study.cjs --next`. Use `--context sg.473.E46Q` or another occurrence ID for a complete source group. Follow the glossary, bind writing to the exact occurrence and compare the neighbouring lines. Record a second reader’s review and the file digest before rebuilding. Re-run the language audit with `--write` after a compilation. Reconcile the per-Ang report, review prompts and counts with the app before a release.

## What ran and what was observed

- The baseline appendix reproduced 120 blocks and 60,555 occurrences. Its 6,507 meanings per language and one English translation describe the historical data. The expanded audit queries the Reader projection with the new packs. The signed APK audit checked the 5,471-entry catalogue, 360 language blocks and all 21,668 distinct new ID/text strings. None were missing. The Hermes bundle SHA-256 is `258feb9ca30bb3b3cf070960a5d3eaccd5590cad8da7f656c5df3d7f0ab3f650`.
- The staged Teaching 2.12.0 manifest SHA-256 is `5de78766a83ffc8cd607aec8074526a80b97f59bac1f15a87db6fb33865745c4`. The 733 active objects were checked against the expected release bytes. The guest loaded 301 Stories. The served edition has 3,612 variants. Previous edition 2.11.0 remained accessible. The app's additional readings are bound to the signed client, separate from these objects.
- The catalogue covers 5,550 original groups with 104 split source groups and 214 readings containing multiple groups. Ordered expansion has no missing, repeated or reordered occurrences. The hash of the JSON array of ordered IDs is `8427af169a7cbee9ad55afcbf3920dd914910ce615a60e6b74489053b1e5db76`. The different hash above uses newline delimiters. The last line of group.8Q6 is sg.101.HQW4. The next occurrence is sg.101.V15C. All 91 original cross-window groups and 92 generated crossings were included in automated checks.
- The final verification suite passed 261 tests with no skips. The Reader audit covered 5,722,941 combinations, ten daily paaths, 6,836 movements and two deliberate error cases. These are automated checks. They do not represent that many physical taps or individual editorial approvals.
- The Android 13 upgrade emulator retained its first installation timestamp from Preview 125. The saved guest kept 75 XP, 3 of 301 Stories, the same review prompt, the 06:30 routine, the Pauri 12 bookmark and Reader location. Before updating, Translation was explicitly disabled, leaving Roman and English notes. The review state was checked on screen. Internal due timestamps were not extracted from the device.
- In Tree, a search for Pauri 8 opened Pauris 8–11. At Ang 3 the first partly visible line was `reader-line-3-4`, position 15 of 24. The same eight visible rows and their bounds returned after Reader context, Path Continue and a cold launch. The guest explicitly marked a random Ashtapadi on Ang 869 read. This produced 1 of 5,471 and preserved the ordinary passage and Stories progress. Six separate Ang 473 views checked the visible text at sg.473.E46Q. Returning from Guide, Routine and Follow Live kept the guest's position. The microphone and remote Guide were left idle.
- The native activity launch on upgrade took 4,710 ms. Two cold relaunches took 3,626 and 3,582 ms. A separate fresh emulator under load took 8,279 ms to launch, with the onboarding action found by 13,266 ms. Opening an uncached Ang 1430 took 4,360 ms including ADB polling. All ten daily paaths opened and each first visible row was checked. See [device conditions, scrolling and memory measurements](learn.md) and the [fresh guest report](fresh-guest.json).
- In airplane mode the uncached Chaubole reading showed a retry action and no completion control. On reconnect it opened on Ang 1363. After force-stop it returned to position 4 of 24. Two rapid Mark read taps increased the count from zero to one. The exhausted one-reading scope offered an explicit reread, and the ordinary reading stayed on Ang 1430.
- Two pieces of evidence are complementary. The earlier signed 126 matrix covers compact and standard layouts, localization and palette changes. The signed 127 checks repeat the upgrade, fresh install, end-of-catalogue views, rotation, 200% text and isolated reading layers. This is a sample of real Android flows, alongside the larger automated matrix. No physical device was used.

## Failures, fixes and limitations

- The original staging verifier rejected the deployed Guide schema as an incompatible revision. The corrected read-only check passed against that schema. No migration ran.
- A Preview 126 test incorrectly assumed only English could resolve a translation of jp.292. The missing-data test now uses a fictitious occurrence and separately checks the historical English credit. The first mixed-font probe at Ang 473 expected 19 rather than 16 for a secondary note. The corrected probe and the isolated checks passed.
- Android System UI stalled on the initial emulator boot. The disposable emulator recovered with its guest intact. A live density change in 126 left SVG paths scaled to the prior density. The last List position, short Path alignment, SVG coordinates and Tree ordinals were refined before 127. A one-pixel seam remains visible at some trunk joints at 420 dpi. At 200% text the highlighted Path node may need one scroll. Continue still targets it.
- Android frame statistics showed frequent slow frames with software rendering. Recheck scrolling and memory on a physical phone before wider release. Only guest mode was exercised on-device. Profile isolation, review logic and conflicting updates use automated tests. No live family account, microphone session or paid Guide request was used.
- To fit the builds, transparent NTFS compression was enabled on local Android tools, selected SDK and NDK files, native build intermediates for this and earlier builds, and a disposable test image. This affects local disk storage. Package signatures and downloaded bytes were verified separately.

## Additional drafts for the next build

The [review checkpoint](../../sources/study/next/README.md) covers 33 more batches. Each language gained 502 translations and 207 meanings in an isolated rehearsal. None are counted in the APK. Run `node --require tsx/cjs scripts/continue-study.cjs` to check the digests without changing the queue. For a new candidate, use `--integrate` and then `node --require tsx/cjs scripts/study.cjs --next`. The rehearsal reached group.DDU and left 5,415 incomplete groups. No unattended authoring job runs after this checkpoint.
