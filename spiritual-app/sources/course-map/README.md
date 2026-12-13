# SGGS course source inventory after Japji Sahib

[map.json](map.json) indexes 3,655 readable occurrences in 251 consecutive reader groups. The input is the [pinned SSA2 projection](../README.md) already on disk. The inventory makes no claims about teaching, practice, assessment, publication or review of a lesson. Track those separately against the actual occurrence IDs. The generator and map stay outside the mobile import graph.

| Reader section | Groups | Angs included |
| --- | ---: | --- |
| So Dar | 5 | 8–10 |
| So Purakh | 4 | 10–12 |
| Sohila | 5 | 12–13 |
| Siree Raag | 215 | 14–93 |
| Raag Maajh, partial | 22 | 94–101 |

Start immediately after `jp.385`. Finish the group that straddles Ang 100, `group.8Q6` from `sg.100.9UR4` through `sg.101.HQW4`. The next unindexed occurrence is `sg.101.V15C`, group AF5. The Maajh section continues beyond this inventory.

## Trusted lesson passages

Build 107 and later take the fourteen source groups in So Dar, So Purakh and Sohila from the local reader projection. [Checks](../../tests/sections.test.ts) match each to [getPassage](../reader.ts) and compare the first nine with Rehras. The active pack decides which lessons appear. The first group is `group.4CW` at `sg.8.9ANB`. The 24 IDs resolve directly in `corpus.lines`, also at Rehras positions 13–36 inclusive. [The test](map.test.ts) pins the exact sequence and the SHA-256 digest of its original text across all three lookups. No extra source copy is required.

* The So Dar heading at order 386 names Raag Aasaa and Mahalla 1. Keep this attribution and the invocation at `sg.8.GFAU` in view. The first sung line follows at `sg.8.LH7J`.
* Read the question and the ensuing enumeration through the conclusion at `sg.9.K69L`, order 409. Ten occurrences fall on Ang 8 and fourteen on Ang 9. Keep this distinct from Japji pauri 27 even where the words echo each other. The learner can revisit the idea without losing either source occurrence.
* The other four So Dar groups start at `sg.9.G9XC`, `sg.9.5ZH5`, `sg.10.LMBS` and `sg.10.9P2F`. Preserve the distinct occurrences of identical headings and the two-line refrains. The fifth concludes at `sg.10.URFH`. For the next unit, keep the So Purakh heading and invocation together with the five stanzas from `sg.10.5Z1H` through `sg.11.GMYB`.

## Boundaries and editorial checks

Each row gives a stable passage ID, inclusive first and last occurrence IDs, paired endpoint Angs, source orders, author names and section IDs. Resolve `getPassage(row.first).lineIds` for the actual ordered IDs. Source orders are global. Structural positions within a row start at one and include headings. Missing marker lists are empty.

* Keep headings and invocations visible as context. The heading follows the invocation in six groups. Groups 5VL and F07 also carry a subordinate heading at position 3. F07 introduces a Vaar naming Mahalla 4 followed by a salok naming Mahalla 3. The row author reflects the source group, so consult the distinct headings before assigning authorship.
* `numbered` records lines containing a Gurmukhi numeral between double danda marks. `rahau` identifies explicit pause markers, including secondary markers. A word inside a sung line can share that spelling, as in 1E8 position 5. Five groups have multiple marked occurrences flagged for refrain review. Check preceding lines for the full refrain. Retain each occurrence and teach its relationship to the surrounding text.
* `context` links five Dakhna–Chhant pairs (5VL through H29) and 21 salok sequences with their following pauris in the Vaar (F07 through F22). These are overlapping references to existing rows. Plan each in context, retaining the attribution of each part. The span ending in L10 has three preceding groups. Standalone boundaries here require editorial judgment.
* `reviewSplit` highlights 34 groups longer than the first 24-line passage. This is a review cue only. For example, inspect the numbered endings of 8SY (75 lines) and 70K (66) before assigning objectives. In VWL (44), preserve all six explicit refrain positions. Check the complete group before choosing any teaching subdivisions. The index cannot decide genre, central teaching, or whether multiple objectives are needed.

## Reproduce offline

From the app root, with the existing development dependencies available, run

```powershell
.\node_modules\.bin\tsx.cmd sources/course-map/build.ts
.\node_modules\.bin\tsx.cmd --test sources/course-map/map.test.ts
```

Pass `--write` to the first command only when intentionally rebuilding. The builder verifies each group against the live reader and rejects skipped orders or duplicate IDs. The tests independently flatten each group from its last line and compare the resulting sequence with all relevant Angs. The text digest covers UTF-8 bytes of `JSON.stringify(lines.map(l => [l.id, l.original]))` without normalization. Revalidate the structural annotations and hashes if the [source edition](../AUDIT.md) changes.
