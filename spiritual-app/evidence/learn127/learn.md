# Learn interface and Android checks

2 January 2027, Sydney. All Android captures here use an isolated guest on Android 13, API 33 x86_64. Both launch configurations use software rendering. These observations describe an emulator under load and do not predict physical-phone performance.

## Reading the views

- List keeps composition and section disclosure, highlights the next item and exposes each unit’s location. A separate current-position button reopens the relevant chapter.
- Path uses measured text and adjoining portions of a curved line. Markers retain the chapter order even when the recommended first Story is late in Japji.
- Tree is drawn from the same data. Compare [the design study](../learn126/branch-study.svg) with the installed So Dar, Japji and Siree Raag captures. The trunk runs through the row boundaries. A small chapter reaches the valley quickly. A longer chapter keeps the same numbered structure and can jump by section. Fruit numbers count Stories or readings within their composition. The preview shows the real source reference.
- The chapter cue, item style and badge carry status independently of colour. In large type the prompt and layout controls compact so they leave a reading area. The modal view selector and explicit close control stay available.

## Preview 126

- Clean install of the signed preview uses 720 × 1280 at 320dpi and 1080 × 2400 at 420dpi. Cold native launch took 4,241 ms. The first accessible onboarding action was observed by 7,625 ms including ADB polling overhead.
- Fresh onboarding in English with the young adult setting pointed to Japji Pauri 28 in Stories. Learn opened in Path with 301 Stories. Passages started at the opening with 5,471 choices.
- Selecting fruit three in Raagmala on a fresh guest loaded Ang 1430 with 20 lines, 4,672 ms from tap to observed screen including the ADB hierarchy wait. The scoped Raagmala surprise opened Bhairav & Malkaus on Ang 1429. Resume reproduced an identical screenshot. Dismissing the surprise kept the ordinary cursor at Siree Raag & Megh on Ang 1430.
- With the keyboard visible, searching for Pauri 9 opened line 7 of 24 in the Suniai sequence. Back restored the results. Switching to Path and using Continue reproduced the same screenshot byte for byte.
- Only the active mode appeared after choosing Stories only or Passages only. Both restored the switch. The Hindi saffron and Punjabi earth screens maintained readable text, node order and state.

## Findings

An artificial live density change with Android’s wm command left SVG paths at the previous scale. Retaking the standard captures after a cold start produced correctly joined paths. The 126 run also exposed a delayed compact List seek to the end of the catalogue, an empty first Path row when a whole short composition fit on screen, and possible confusion between fruit ordinals and Pauri numbers. Preview 127 addresses these with explicit SVG coordinates, bounded additional seek retries, top alignment for short maps and distinct localized Story and Reading labels.

The accessibility reports measure clipped viewport rectangles as well as whole controls. Partly visible scroll rows therefore appear in `small_or_partial`. Modal screens include an unnamed, deliberately non-accessible backdrop behind a labeled Close button. Hierarchy inspection does not establish TalkBack speech quality.

## Preview 127

- The emulator started with a new blank data partition. Both the Android package list and package path query were empty for the preview app before installing the signed APK with SHA-256 `2da57a01db1e7e703f0fcdcfd70c1bf39a8f1e591844f6db128b6497ee323869`. Android reported version code 127 and version 2.0.0.
- Under host load, cold first launch took 8,279 ms in Android’s activity manager. The onboarding control was accessible by 13,266 ms including ADB polling. After an English young-adult setup, the initial Learning view was Stories in Path with 301 items. It pointed to the adaptive starting lesson, Japji Pauri 28. The first Passages tree showed Opening at Ang 1, Reading 1 of 34 for Japji and zero of 5,471 overall.
- Tapping the third Raagmala fruit opened a preview labeled Reading 3 and Ang 1430. Opening the uncached reading took 4,360 ms until observed, including ADB polling. The reader displayed Roman plus English meaning at line 1 of 20. A scoped random reading opened Bhairav & Malkaus on Ang 1429. Resuming yielded the same screenshot bytes. Dismissing it preserved ordinary Continue on Ang 1430.
- The compact List settled at Siree Raag & Megh. Cold restart at standard size preserved the selection and showed all three readings in Path, Tree and List. The tree prompt now distinguishes Story 27 from Pauri 28. At 420 dpi a one-pixel seam is visible across a few trunk joints, with the adjoining edges aligned. Rotating into landscape kept the selection and allowed the switch from Tree to Path. The Path choice survived rotation back to portrait.
- Each of the ten daily paaths opened from the Library. The displayed heading matched the requested prayer, the first row was present, and visible line labels exposed no hidden Gurmukhi in this guest’s Roman settings. Returning to the ordinary Passages reading still opened Ang 1430. Enabling English translation during that reading displayed separate Translation and Meaning labels. The line sheet for line 38 showed both provisional SoulStride credits, Shabad OS 5.0.0-next.0 and SGPC Shabadaarth 2009–12.
- At 200% text size in dark mode, the compact navigation kept the Learn view selector, mode change, Continue and composition actions accessible. The highlighted item was in view in List and Tree. A short Path can start at its first item while the selected item is farther down, and on the larger Japji Path the visible segment began next to the current Story. Continue kept its destination. A scroll can be needed to see the selected marker.
- Follow Live, Guide, Routine and Read opened and returned successfully. These were entry-screen checks only. The run did not start recording, download a speech model or ask an online Guide question.

### Scrolling on the headless emulator

The 1080 × 2400 guest used software rendering. After resetting Android frame statistics, the test swiped up seven times over each Stories layout and recorded the current process proportional set size (PSS). Path and Tree were in the 221-story Siree Raag chapter. List used the course outline. Two later standard cold starts took 3,242 and 3,366 ms in the Android activity manager.

| View | Frames measured | Janky frames | 90th percentile | PSS |
| --- | ---: | ---: | ---: | ---: |
| Path | 146 | 118 (80.82%) | 129 ms | 211,361 KiB |
| Tree | 145 | 121 (83.45%) | 150 ms | 238,006 KiB |
| List | 208 | 117 (56.25%) | 73 ms | 234,064 KiB |

The emulator dropped frames in all three layouts, most often in Tree. Each layout scrolled to a new destination and accepted the return-to-current action. These measurements leave real phone smoothness and memory use unverified.

### Network recovery, restart and repeat taps

The single-unit Chaubolas Fifth Mehl composition made the choice reproducible. With the guest in airplane mode, Surprise me displayed Try again for the uncached reading. No completion action appeared. After restoring guest connectivity, the retry opened Chaubole at Ang 1363, line 1 of 24. The invocation had both aids in English, while adjacent lines still had Roman alone. This confirms a study-content gap on an otherwise readable passage.

The guest scrolled to line 4 and cold relaunched. The ordinary cursor still pointed to Ang 1430 with a count of zero. Resume random reading returned to line 4 on Ang 1363. Two consecutive taps at Mark read produced one completed unit, one of 5,471, with the previous ordinary location preserved. The next surprise reported the exhausted scope. Choosing Reread one returned to the same reading. Dismiss followed by a whole-scripture scope reset and return to the current reading restored the selected final Raagmala fruit and the same count. Guest connectivity was confirmed restored before shutting down the emulator.

### Reproduction

Use a disposable, isolated `SSClean108` emulator on port 5582 with a fresh install and an empty private output directory. From `spiritual-app` run the following with Android platform tools in PATH.

```powershell
$scratch = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
py -3.12 -B scripts/android-learn.py --build 127 --out $scratch --step start late location paaths layers rotation large smoke perf offline
```

The optional `offline` phase briefly enables guest airplane mode and restores it before retry. Keep the offline run before any other visit to Ang 1363 so it uses an uncached window. The separate compact, standard, search and preferences phases are available as `--step compact standard search prefs`. The report records each phase, each screenshot’s accessibility findings, cold launch measurements and the scrolling statistics.
