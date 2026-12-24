# Building and releasing the Ang 100 edition (Teaching 2.10.0)

The Ang 100 edition succeeds Teaching 2.9.0. It was planned under the working label 3.0.0; it ships as **2.10.0 on the existing teaching pointer**. Teaching 2.9.0 stays byte-reproducible (`npm run pack:build` → manifest `5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a`) and keeps its own checks (`throughSohila`, `--through-sohila`).

## Version decision and its evidence

[tests/preview120.test.ts](../../tests/preview120.test.ts) runs Preview 120's own code, vendored byte-for-byte from `57bd63d` in [tests/preview120](../../tests/preview120) (validators, acceptance path, Learn path, chapters, player, progress, merge, deep links, path geometry). On a ~300-lesson synthetic release and on the current staged build it shows:

- 120 accepts 2.10.0 after its 2.9.0 seed, on a cold start from cache, and rolls back to 2.9.0.
- 120 lays out the whole path (main journey and all six compositions), labels every composition from the new chapters, searches them, resolves every lesson and all 185 historical identities as deep links, plays every Siree and Maajh lesson in all 12 profiles with a wrong answer, completion and delayed review, and resumes a parked 2.9.0 study in its successor without awarding credit.
- A `3.0.0` label would be refused by 120 (`/^2\.\d{1,5}\.\d{1,5}$/`), with no other incompatibility.

So installed phones receive the edition without a new binary, and the server needs no new route. A negotiated 3.x channel (`X-Teaching-Major`, `soul.edition_channel`, migration 005) was built and tested in commit `5599f4e` and reverted in `b809e60`; recover it from there only if a future format is truly breaking, and then bump the major.

The client in this branch validates with exactly 120's files (`shared/v2.ts`, `shared/teaching.ts`, `mobile/delivery.ts` are byte-identical; the test checks it).

## Build

| Command | Output | Use |
|---|---|---|
| `npm run pack:build` | `dist/v2`, `dist/course-v2.json`, … | 2.9.0 only, unchanged |
| `npm run pack:build:next` | `dist/next/{v2/manifest.json, v2/objects, v2/seed.json, course-v2.json, archive-2.7.json, editorial.json, build.json}` | staged 2.10.0 with whatever lessons exist |
| `npm run pack:build:release` | same, `mode: "release"` | fails unless the whole scope is done |

Both successor builds rebuild 2.9.0 first and validate 2.10.0 against it in both directions. `build.json` records the summary, the release scope and every gap.

**Staged** works with zero, some or all lessons. A rewrite group whose prior lessons are not all claimed keeps its archived 2.7 lesson(s). New groups ship up to the last contiguous authored one, so every shipped inventory row has a lesson; later lessons wait (`pending-new`). Lessons that fail checks are excluded and listed (`excluded`); decision-map problems are listed (`decision`).

**Release** (`throughAng100` in [scope.ts](../life/scope.ts)) requires: no archived lesson; the inventory equal to the 185 archive rows followed by all 146 new groups, i.e. exactly the first 4,040 occurrences in order, each owned once; all 237 review units with a valid decision map whose every run names a shipped lesson that actually reads those lines; every Ang 1–101 fully decided and opened by at least one lesson; 12 profiles per lesson.

### Compiler rules

- **Registry.** `curriculum/life/units.ts` (editable in place) plus every `Unit` exported from `curriculum/life/{siree,maajh}/*.ts`.
- **Inventory.** Append-only: 2.7.0 archive rows, then one row per new group (`id` = plan `primary`, `passageId` = `group.X`).
- **Order.** Source order: a lesson sits at its earliest claimed row; a branch (no origins) at the row of its first excerpt line, after that row's own lesson; ties by first excerpt line, then ID. With no branches or new rows this is exactly the 2.9.0 order (tested).
- **Prerequisites.** One trail per strand (`japji`, `sodar`, `sopurakh`, `sohila`, `siree`, `maajh`), as the client's `unmet` only reads same-strand prerequisites. Raag Maajh starts without one.
- **Chapters.** Siree Raag and Raag Maajh labels come from the headings, with the genre carried forward as in the source's own running numbers: `Siree Raag · Shabad 92, Guru Arjan Ji`, `Ashtapadi 28` (Ang 71), `Pahare 4`, `Chhant 3, dakhna 1`, `Vanjara`, `Vaar pauri 3, salok 2`, `Bhagat bani 5`, `Raag Maajh · Shabad 22`. One ` · ` divider keeps merged chapters and search working. Hindi and Punjabi in their scripts.

### Constraints authors must meet (enforced)

1. One author per lesson, across all excerpts. In the Siree Raag Vaar a salok (Guru Amar Das Ji, Guru Nanak Dev Ji, Guru Angad Ji) and its pauri (Guru Ram Das Ji) cannot share a lesson; consecutive saloks by the same Guru can.
2. A merge needs an excerpt in every group whose identity it claims.
3. A lesson whose ID is an inventory identity must claim it (`origins` includes its own ID).
4. A lesson whose ID is not already in `curriculum/topics.ts` must set `topic`.
5. A published 2.9.0 story keeps its first excerpt (`focus[0]`).
6. Before editing a 2.9.0 lesson file in place, freeze it: `node scripts/freeze-29.cjs j33.ts`. `tests/published29.test.ts` names any lesson that needs it.

## Checks and reports

```powershell
npm run verify                                            # includes the tests below
node scripts/appendix-check.cjs                           # brief's appendix, 2.9.0 baseline
node scripts/appendix-check.cjs --dist dist/next [--release]
node scripts/review-choices-v2.cjs --dist dist/next
node scripts/teaching-review.cjs --dist dist/next [--through-ang100]
node scripts/decisions.cjs --dist dist/next [--write] [--check --through-ang100]
node scripts/ledger.cjs --v2 --dist dist/next --candidate
npm run course:coverage                                   # dist/ang100/coverage.{json,md}
npm run course:proof                                      # dist/ang100/proof.html
```

Every script keeps its 2.9.0 default. `appendix-check.cjs` also runs on a hosted download saved with the same layout.

`course:coverage` refuses to run unless its compile reproduces `dist/next/course-v2.json`. `course:proof` reads lessons only from the hash-checked lesson and Ang blocks of `dist/v2` and `dist/next`; open the HTML locally (no network). Neither generator is imported by the app.

Tests: [ang100-next](../../tests/ang100-next.test.ts) (staged, partial, release, gates, chapters, limits), [preview120](../../tests/preview120.test.ts), [appendix](../../tests/appendix.test.ts), [published29](../../tests/published29.test.ts). The synthetic lessons in [tests/fixtures/ang100.ts](../../tests/fixtures/ang100.ts) are test-only placeholders and never ship.

## Limits at about 300 lessons

Synthetic release with 296 lessons padded to the largest 2.9.0 variant: manifest 514,575 B (limit 2,097,152), largest lesson block 84,422 B and largest segment 175,733 B (limit 786,432), 720 segments, seed 1,160,462 B (manifest, Angs 1–13 and six opening lessons; no editorial notes), the whole course for one profile 2.0–3.7 MB within the 12 MiB device cache beside two manifests. Blocks stay six lessons per profile and load lazily by batch.

## Client assumptions checked

Learn groups by `strand` and names it from the chapter's first segment; Home and Lesson show `chapter`; search uses titles and `chapterTitles`; themes come from `topic`; deep links resolve lesson IDs and origins; progress, reviews, XP, parked steps, bookmarks and reading positions are keyed by lesson or occurrence IDs, never by order or batch; a changed edition re-aligns a saved step by question ID. Ang blocks are unchanged, so cached pages stay valid.

## Rollout (lead only; remote writes)

1. `npm run pack:build:release` and every check above at one commit; record the digest from `dist/next/build.json`.
2. Stage from the successor build: `SS_COURSE_BUILD=next SS_COURSE=verified node --import tsx course-admin.ts stage <sha>` in `platform/`, then `verify <sha>`.
3. Activate on the teaching pointer: `activate <sha> 2.10.0 2.9.0` (with `SS_COURSE_BUILD=next`). Roll back with `activate <2.9.0 sha> 2.9.0 2.10.0`.
4. A release check of an APK that seeds 2.9.0 against the hosted successor: `SS_HOSTED_EDITION=<2.10.0 sha>` for `scripts/delivery-gate.cjs` (it validates the hosted manifest against the APK's seed as the device does).
5. Journal: `node scripts/ledger.cjs --v2 --dist dist/next <commit> <build> sg.101.V15C` only after remote verification.
