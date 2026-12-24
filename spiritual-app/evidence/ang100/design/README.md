# Ang 100 · Android design

Sydney, 24 December 2026 · branch `claude/ang100-design`

The design pass for the Ang 100 release: shared design tokens with three selectable palettes separate from light and dark, a Learn screen that scales to the 300-lesson Ang 100 path, answer feedback that no longer hides the choices, text that survives Android font-size changes, a new launcher icon and brand set, and smaller fixes for night reading, small type and offline states. Home, the Reader's continuous scrolling, bookmarks, resume, daily reading, reminders, the learning order and the independent reading layers behave as before.

## How the screens were captured

| | Before | After |
|---|---|---|
| Build | Signed Preview 120 (`SoulStride-120.apk`, SHA-256 `40a88402…4cf00`, both ABIs) | Local test build of this branch after merging `claude/ang100-20261224` (`b54de77`), x86_64 only, **debug key**, versionCode 101 (not for distribution), SHA-256 `788ff011…3b9c` (44,888,617 bytes); the screenshots were not retaken for the two later commits (Learn offline wording, Guide v3 merge) |
| Device | Disposable AVD `SSClean108`, Android 13 x86_64, headless, cameras and audio off, clean install each run | same |
| Compact phone | 720 × 1280 px at 320 dpi (360 × 640 dp) | same |
| Large phone | 1080 × 2400 px at 420 dpi (411 × 914 dp) | same |

`scripts/design-tour.py` drives one guest through every screen: onboarding, Home, Learn, a lesson through a wrong answer and its source, Read, Routine, Guide, Settings and Live; then the three palettes, system dark, in-app dark on a light phone, high contrast, Android font scale 1.3 and 2.0 applied while the app is open, Hindi and Punjabi, an offline preview and source round trips; and finally five cold and five warm launches, memory and a 15-fling Japji scroll. Screenshots are re-encoded by `scripts/png-palette.cjs` as indexed PNG that keeps the most frequent colours exact. Neither the harness nor any screenshot contains an account, invitation, Guide question or recording. The emulator uses software rendering, so absolute frame times are slower than a phone; compare before and after only.

## Screen index

Paths are relative to this folder. `before/` is Preview 120, `after/` is this branch. Both sizes use the same names.

| Screen | Before | After |
|---|---|---|
| Language, setting, script | `before/*/01–03` | `after/*/01–03` |
| Home, new and returning | `before/*/04-home-new`, `06-home-returning` | `after/*/04-home-new`, `06-home-returning` |
| Home in Saffron and Earth | — | `after/*/05-home-saffron`, `05-home-earth` |
| Dark: system, in-app on a light phone, high contrast | `before/*/07-home-dark` | `after/*/07-home-dark`, `09-home-app-dark`, `09-home-high-contrast` |
| Android font 1.3× and 2× changed while open | `before/*/08-home-font13`, `08-home-font20` | `after/*/08-home-font13`, `08-home-font20` |
| Learn | `before/*/10-learn`, `13-learn-scrolled` | `after/*/10-learn`, `13-learn-siree`, `16-learn-scrolled`, `17-learn-app-dark` |
| Learn search, order and themes | `before/*/11-learn-choose` | `after/*/11-learn-choose`, `15-learn-search-keyboard` |
| Lesson preview, loading and offline preview | `before/*/12-learn-preview` | `after/*/12-learn-preview`, `after/compact/18-learn-loading-preview`, `after/large/18-learn-offline-preview` |
| Source and back from Learn and Home | — | `after/*/19-learn-source-open`, `19-learn-source-back`, `38-daily-line-source`, `38-daily-line-back` |
| Lesson story, passage, reading options | `before/*/20–22` | `after/*/20–22` |
| Question, selected, feedback, source | `before/*/23–26` | `after/*/23–26` |
| Read: library, Japji, line, search, later | `before/*/30–34` | `after/*/30–34`, `35-read-japji-saffron`, `35-read-japji-earth`, `36-read-japji-app-dark`, `37-read-japji-high-contrast` |
| Routine, editor, a real reminder in the shade | `before/*/40–41`, `before/compact/43-reminder-shade` | `after/*/40–41`, `42-routine-reminder-set`, `43-reminder-shade` |
| Guide | `before/*/50-guide` | `after/*/50-guide` |
| Settings and Appearance | `before/*/60–62` | `after/*/60–62`, `63-appearance`, `64-appearance-teal`, `-saffron`, `-earth` |
| Follow Live | `before/*/70-live` | `after/*/70-live` |
| English, Hindi, Punjabi | `before/*/80–82` | `after/*/80–82` |
| Icon concepts, comparison, launcher, splash | — | `icon/concepts.png`, `icon/before-after.png`, `icon/launcher-after.png`, `icon/splash-after.png` |

`*/perf-<size>.json`, `*/launches.json` and `*/tour-log.json` hold the raw timings and which steps ran.

## What was wrong and what changed

| Problem found in Preview 120 | Evidence before | Change | Evidence after |
|---|---|---|---|
| After Check on a compact phone the tinted feedback panel filled the sticky footer and hid every choice except the chosen one. | `before/compact/25-lesson-feedback` | Feedback follows the choices inside the scrolling content and scrolls into view. The footer holds only the action, which reads “Choose an answer” until one is chosen. | `after/compact/25-lesson-feedback` |
| Changing Android's font size while the app was open cut the greeting, lesson title and buttons in half. Android reuses the measured box of unchanged text. | `before/compact/08-home-font20`, `10-learn-font20` | Shared text applies the system scale to its own size and line height, so a new scale is a new layout. | `after/compact/08-home-font20`, `10-learn-font20` |
| Learn showed 166 lessons as a winding path of large nodes, three per screen, with art beside the nodes and a checkpoint every sixth row. Siree Raag alone was 108 nodes. | `before/*/10-learn`, `13-learn-scrolled` | An Up next card with one Continue action and overall progress; collapsible compositions split into short ranges derived from the chapter labels; lessons as a quiet timeline with text status. Search, study order and themes are one secondary sheet. A sticky bar returns to Up next. | `after/*/10-learn`, `13-learn-siree`, `11-learn-choose`, `15-learn-search-keyboard` |
| One fixed teal palette, appearance only. | `before/*/60-settings` | Appearance (device, light, dark) is separate from three palettes with live previews: Teal (original light values), Saffron with deep indigo, and Earth. High contrast works in each. | `after/*/63-appearance`, `64-*`, `05-*`, `14-*`, `35-*` |
| In dark mode the navigation bar stayed light whenever the dark choice was made after the window opened (system switch or in-app Dark). | `before/compact/07-home-dark` | A small local module (`modules/bars`) sets the bar icon appearance whenever the effective appearance changes; native dialogs follow the in-app choice. | `after/*/07-home-dark`, `09-home-app-dark` |
| Secondary text at 12–13 sp: switch details, reminder status, reader location, daily line credits, tab labels. | `before/*/60-settings`, `40-routine-empty` | A caption minimum of 14 sp, tab labels 13 sp, nothing below 13 sp anywhere (including Guide and Live), and Gurmukhi or Devanagari labels one step larger so vowel signs stay distinct. | `after/*/60-settings`, `80-home-pa`, `82-learn-pa` |
| Following a paath at the Gurdwara, the screen dimmed and locked while reading. | — | Read keeps the screen on for ten minutes after the last scroll, then Android's timeout applies again. | code: `mobile/reader/Reading.tsx` |
| Lesson loading and offline states were a bare spinner or plain text. | — | One status layout with an icon and words (loading, offline, error); an offline preview says the path and progress stay on the phone. | `after/compact/18-learn-loading-preview`, `after/large/18-learn-offline-preview` (taken before the wording was narrowed to what is true offline) |
| No themed (monochrome) launcher layer and no notification icon: Android 13 shows the icon untinted, and a real Preview 120 reminder shows a blank white tile as its icon. | `icon/before-after.png`, `before/compact/43-reminder-shade` | New mark with adaptive foreground, solid back layer, monochrome layer, splash, 24 dp notification glyph, legacy icon, favicon and Play assets. | `icon/*`, `after/*/43-reminder-shade` |

Smaller changes: dark-mode ink softened from about 16:1 to 13–14:1 for long night reading (high contrast stays white); the sheet backdrop and control outlines use palette roles, with control outlines at 3:1 or more; the valley illustration follows the palette.

## Design system

`mobile/theme.ts` defines the colour roles (paper, card, ink, soft, edge, line, mint, action, on, amber, warm, deep, error, wrong, scrim), a type scale (display 28, title 23, heading 19, lead 18, body 16, label 15, caption 14, micro 13 sp), spacing (4–32 dp), radii and the 48 dp target. Every palette is defined in light, dark and high contrast, and `tests/theme.test.ts` holds each to WCAG contrast: body text 7:1, secondary text and actions 4.5:1, text on fills 4.5:1, control outlines 3:1, and 7:1 for every text pair in high contrast. The selection is stored as `palette` beside the existing `theme`. An absent palette means Teal, so earlier stored states round-trip unchanged; older theme spellings and the pre-preview `@soulstride:theme-mode` key migrate. Reduce motion also follows Android's remove-animations setting.

## Learn on the Ang 100 path

`mobile/outline.ts` builds the table of contents from the catalogue alone. With the curriculum owner's Ang 100 plan (`C:/ss2412/course`, `curriculum/ang100/sections.ts`) the 215 planned Siree Raag units fall into 23 ranges and Raag Maajh's 22 into three:

```
Siree Raag 215 | Shabad 1–10 … Shabad 91–100 (10 ranges), Ashtapadi 1–10, 11–20, 21–29, Pahare 1–4, Chhant 1–3,
                 Vanjara (one lesson), Vaar pauri 1–4, 5–8, 9–12, 13–15, 16–19, 20–21, Bhagat bani 1–5
Raag Maajh 22  | Shabad 1–8, 9–16, 17–22
```

A range never divides two lessons on one Shabad or Pauri, the author stays on each lesson row, and an unknown strand, a deeper chapter or an explicit `section` field appears without an app update (`tests/outline.test.ts`).

## Icon

Seven concepts were drawn as SVG and compared under circle, squircle, rounded and teardrop masks, as Android 13 themed icons on light and dark, at 48, 32 and 24 px and on a wallpaper (`icon/concepts.png`). **F · River from the page** was chosen: it keeps Preview 120's rising sun and open page for recognition, adds the single stream from the Learn path and welcome valley, and drops the rays that turned to noise at 24 px. Its three solid shapes give the clearest themed silhouette. A full rising sun with rays (A, G) was the most familiar but least legible small; the river alone (C) was the strongest silhouette but lost the dawn and the page; B and D read as generic. No scripture, Ik Onkar or Khanda is used. Sources and renders are in `assets/brand` with a README; the Expo profile uses them (verified in the generated `mipmap-anydpi-v26/ic_launcher.xml`, splash theme and notification meta-data, and on the emulator in `icon/launcher-after.png` and `icon/splash-after.png`).

## Performance

Measured with `scripts/design-tour.py --only onboard --perf` on the same emulator, alternating clean installs of Preview 120 and this build (two pairs on the compact phone, four on the large phone), with nothing else building. Each launch figure is the median of five `am start -W` samples; memory is total PSS on Home and after 15 flings through Japji; jank is `dumpsys gfxinfo` over those flings. The emulator renders in software and the host was shared, so single runs vary widely (Preview 120 alone measured 6.5–63 % janky frames on the large phone across this session).

| Phone | Measure | Preview 120 | This build |
|---|---|---|---|
| Compact | Cold launch, ms (per run) | 1,113 · 875 | 923 · 954 |
| | Warm launch, ms | 77 · 81 | 75 · 87 |
| | Home PSS, MiB | 107.5 · 108.0 | 107.9 · 107.6 |
| | Reader PSS after scrolling, MiB | 140.6 · 145.0 | 148.4 · 146.0 |
| | Janky frames · p90 | 6.7 % 36 ms · 0.7 % 25 ms | 1.2 % 26 ms · 0.7 % 23 ms |
| Large | Cold launch, ms | 894 · 1,134 · 974 · 1,128 | 1,056 · 1,219 · 1,117 · 903 |
| | Warm launch, ms | 82 · 107 · 98 · 101 | 108 · 143 · 93 · 78 |
| | Home PSS, MiB | 108.3 · 108.6 · 109.9 · 108.4 | 108.4 · 108.2 · 108.4 · 108.3 |
| | Reader PSS after scrolling, MiB | 179.3 · 181.7 · 174.3 · 166.2 | 161.7 · 167.4 · 176.2 · 159.3 |
| | Janky frames · p90 | 7.5 % 36 ms · 17.8 % 48 ms · 18.6 % 53 ms · 6.5 % 36 ms | 31.8 % 65 ms · 38.4 % 61 ms · 5.4 % 34 ms · 4.4 % 32 ms |

Launch time and memory are unchanged within the noise. Large-phone scrolling is inconclusive: this build was worse in the first two pairs and better in the last two. Nothing in the design changes runs per frame (the reader's wake lock renews a timer on scroll), but smooth scrolling of long readings should be profiled on a physical phone before release. The full tours' own samples are in `*/perf-*.json`.

APK size. Against Preview 120's own contents with the same x86_64 native libraries, the design work adds 107 KB compressed: 89 KB of resources (themed monochrome layer, notification icon at five densities, dark splash), 10 KB of JavaScript and 1 KB of code for the system bar module. The gradient back layer was dropped for a solid colour, saving about 190 KB. The merged branch is larger again because the Live owner's 1.7 MB search corpus is now bundled; that is not part of this design change. A both-ABI release would be about 62.7 MB for design alone versus 62.6 MB for Preview 120.

## Accessibility checks

In the final tours' accessibility trees, all 1,516 clickable elements (683 compact, 833 large) have a spoken label, and none is under 48 dp except where a row is cut by the edge of a scrolling area. Selection, expansion and switches expose their state; every status that uses colour also uses an icon and words (Completed, Ready, Locked, Up next, Look again, That fits).

## Preserved

All 243 tests of the merged tree pass (`npm run verify`, after `npm run pack:build`), including the existing progress, reading, routine, layer and teaching-player tests. Lesson order, resume, review clocks, bookmarks, reading positions, routine slots and reminders are untouched; Read keeps its continuous scroll and windowing; the five tabs and Home's order are unchanged.

## Remaining issues

- **Physical phone not tested.** TalkBack was checked through the accessibility tree (labels, roles, selected and expanded states), not by listening. Themed icons were checked as renders; the AOSP emulator launcher has no themed-icon switch. Contrast is computed, not measured on a screen.
- **Large-phone scroll smoothness** needs profiling on hardware (see Performance).
- **Learn on the full Ang 100 catalogue** was exercised against the course owner's plan labels in a test, not in the app: the shipped seed still has 166 lessons. The lead should glance at Learn once Teaching 3.0 is in the build.
- **Guide keyboard** was not captured: Guide asks for online setup first on a clean install, and the harness does not create an online identity.
- **Old builds and prior state.** A debug-signed test build cannot install over the preview signer, so palette migration on an upgraded phone is covered by `tests/theme.test.ts`, not on device.
- **For other owners.** Guide: the empty-state Companion art and any remaining hard-coded colours should use `art(palette,dark)` and the palette roles so Saffron and Earth do not show teal; Guide v3 source cards already use 15 sp or larger. Live: lab-only evaluation text is 12 sp (now rendered at 13 sp by the shared floor); the listening screen keeps the screen on, which matches the new reader behaviour. Lead: the new local module `modules/bars` is native code (autolinked) and changes the runtime fingerprint; `assets/dawn.png` and `assets/sun.png` are removed; `scripts/brand-render.cjs` needs Microsoft Edge; the Play feature graphic's tagline is a draft for the owner's review. Lessons that are long or heavy in reading layers may still want the Lesson toolbar's glossary and source icons labelled; they rely on TalkBack labels today.
