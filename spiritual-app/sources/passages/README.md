# Passages catalogue, revision 1

Run these in the app directory with its installed dependencies and verified v2 seed build.

```powershell
node --require tsx/cjs sources/passages/build.ts --write
node --require tsx/cjs sources/passages/build.ts
node_modules\.bin\tsx.cmd --test tests/passages.test.ts tests/passages-native.test.ts
```

The first command rebuilds only the catalogue and outlier report. The second fails if either output is stale. The native resolver test uses the real bounded Android loader and substitutes digest-verified local objects for its network transport. Installed-device tests provide separate evidence.

## Ordering and identities

The compiler walks each Ang in the pinned primary projection once. It verifies the occurrence order, edition, author, section, parent group and source text via a digest over newline-terminated JSON tuples, then checks the complete flattened array of IDs byte for byte. The separate named-prayer list adds no occurrences. The two digest formats and all outliers are recorded in `outliers.json` and `build.ts`.

The mobile index contains metadata only. Each primary interval has inclusive, one-based occurrence orders, its first and last ID, source composition and parent IDs. Joined headings remain at their original positions. A reading ID uses the first occurrence prefixed by `p.`, and the section ID uses its starting occurrence prefixed by `s.`. Opening and rahao references provide context without adding membership. Labels use source counters when demonstrated by the stanza, and navigation ordinals within composition and form elsewhere. In particular, a Vaar's displayed salok number is an ordinal within that Vaar. The source retains its own counters.

## Editorial divisions

- Japji starts with the opening and ends with the closing salok. Suniai 8–11 and Mannai 12–15 each share their own two-line refrain. Pauri 12 introduces the state considered in 13–15. These cycles have four internal anchors apiece.
- In Sukhmani the introductory salok belongs with verses 1–2 of each ashtapadi. Subsequent pairs are 3–4, 5–6 and 7–8. Bavan Akhri and Thiti use salok and pauri pairs, with separately identified openings and closings. An introductory salok or dakhna followed by a chhant rubric remains with its chhant. Each combination is checked for author and source section.
- For extended compositions the compiler chooses ordered numbered endings nearest balanced sitting lengths, averaging about 24 occurrences. Anand Sahib has ten readings of four pauris. TNM on Ang 929 yields 17 sittings and 6X5 on Ang 1413 yields 13. Vanjara keeps refrains with their stanzas, and Raagmala keeps two complete musical families together per reading. Source-specific overrides and their rationale live in `exceptions.ts`. Change the revision when altering them.
- The only singleton is the independent Surdas occurrence `sg.1253.B8PD`. Three source groups have Mahalla 5 rubrics alongside a Bhagat credit. The report names the affected IDs. Preserve the pinned attribution and avoid resolving that tension by inference. Raagmala has no assigned author.

## Result

5,550 source groups plus 165 split parts less 244 joined boundaries yield 5,471 readings in 51 compositions and 545 sections. There are 104 split source groups and 214 readings with several parents. Median size is 9, the 95th percentile is 26 and the longest reading has 39 occurrences. Of the readings, 1,154 cross Ang boundaries and 92 cross a 12-Ang download boundary. Tests also cover all 91 original source groups crossing download boundaries. The complete order runs from `jp.001` to `sg.1430.CUSP`, comprising 60,555 distinct occurrence IDs across 1,430 Angs.

These are navigational editorial choices. The separate queues for language support and specialist review remain independent of structural coverage.
