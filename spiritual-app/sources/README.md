# SoulStride Reader · primary edition 1

## Current prayer catalogue

The [private edition](../curriculum/ledger.json) keeps all ten named paaths on device. The first four have direct entries in Read. Choose **More prayers** for the other six or search by name, including Ardaas, Benti Chaupai, Sohila Sahib and Sravag Sudh. Routine uses the same catalogue and spellings. Each sitting has its own reminder, reading position and completion. Bookmarks retain their prayer context even when two prayers share a line.

The full SGGS reader requests verified adjacent blocks. A cached block can reopen in airplane mode. On Android, call `ensureAng` before resolving a remote page. The Node sources used for import, tests and indexing see the entire edition. Opening a named paath needs no block fetch. The original [Preview 115 delivery](../evidence/115/README.md) remains documented separately. Its family and Ang files have unchanged bytes. The supplemental `data/restored.json` adds 540 sequence links, 137 to occurrences already in Rehras. That makes 4,092 links to 3,955 distinct occurrences.

With [companion repairs](aids/README.md), Roman and Devanagari pronunciation aids cover 60,555 SGGS, 965 selected Dasam and 17 Panthic Ardas occurrences. The [coverage report](aids/coverage.json) counts original trilingual study notes for 6,507 SGGS, 965 Dasam and 17 Panthic occurrences. This includes every line of all ten paaths. Historical translation counts remain one in English and zero in Hindi and Punjabi. The notes are provisional editorial interpretations.

See [the audit](AUDIT.md) for scan references, gaps, rights decisions and reconciliation commands.

## Source and scope

The source text comes from the `primary` assets of [Shabad OS Database 5.0.0-next.0](https://www.npmjs.com/package/@shabados/database/v/5.0.0-next.0). Its metadata identifies SSA2 as SGPC Shabadaarth, Amritsar, 2009–2012, DGDG as SGPC Das Granthi, July 2014, and NTHB as SGPC Nitnem Te Hor Baniaa(n), May 2017. See the separate [rights record for NTHB](rights.json). This is a checked digital edition, without any claim of SGPC endorsement or line-by-line human proofreading.

The [Shabad OS data notice and bibliography](https://github.com/shabados/database#gurbani-and-panthic-compositions), also inside the pinned npm archive, identify the historical works as public domain and require respecting their integrity. That notice covers the basis used here for the historic Gurmukhi and factual locations. Its code license is separate. Only the primary text and factual references are extracted, with optional ASCII pause annotations hidden. No alteration or machine repair of words is allowed. Original Unicode, typographic signs, headings, rahao, saloks, repetition and order are preserved. No third-party database, modern translations, commentary, audio, editorial pauses or publisher layout is included.

Roman and Devanagari are approximate script aids from a local, deterministic [Gurmukhi Utils 3.2.2](https://www.npmjs.com/package/gurmukhi-utils/v/3.2.2) conversion of the primary text. This tool runs only during import. Never label those fields translations or authoritative pronunciation. Occurrences where conversion leaves unexpected script characters have that layer withheld until a repair is checked. The original five pilot cues in shared/pilot.ts take precedence, including the owner's approved Roman aid. The import before repairs has 60,515 Roman and 60,425 Devanagari aids in SGGS, 965 and 958 in the Dasam selection and 17 of each in Ardas NTHB. No modern English or Hindi translation or Punjabi commentary has been cleared for redistribution.

One separately attributed historical English translation accompanies jp.292. Its exact words were checked against [M. A. Macauliffe, The Sikh Religion, volume I (1909), print p. 212, XXVIII, third line](https://en.wikisource.org/wiki/Page:The_Sikh_Religion,_its_gurus,_sacred_writings_and_authors_Vol_1.djvu/308). The ceremonial spelling and historical language remain his. Line breaks and the footnote marker have been omitted. This is independent of the approved modern application. The [scan's license record](https://commons.wikimedia.org/wiki/File:The_Sikh_Religion,_its_gurus,_sacred_writings_and_authors_Vol_1.djvu#Licensing) identifies the original and scan as public domain. Its edition SHA-256 covers the exact UTF-8 translation text.

## Prayer order

| Prayer | Source | Occurrences | Check |
|---|---|---:|---|
| Japji Sahib | JAPJ, SGGS 1–8 | 385 | Contiguous original, opening, all 38 pauris and concluding salok |
| Jaap Sahib | JAAP, Sri Dasam Granth 1–10 | 801 | Complete Jaap source section, concludes at 199 |
| Sukhmani Sahib | SKMI, SGGS 262–296 | 2,027 | Contiguous through ashtpadi 24. See correction below |
| Rehras Sahib (S.) | RHRS, Shabad OS | 339 | 12 ordered sections, 228 from SGGS and 111 from Sri Dasam Granth |
| Anand Sahib | ANND, SGGS 917–922 | 210 | All 40 pauris |
| Ardas | ARDS, Dasam 119 and Panthic Ardas | 27 | 10 DGDG then 17 NTHB, including the opening of the petition at 23 |
| Chaupai Sahib | BNCP, Dasam 809 and 1386–1388 | 103 | Benti Chaupai through stanza 401 |
| Shabad Hazare | SHZR, SGGS 96–97, 660, 721–722, 730–731 and 795 | 103 | Seven shabads, distinct invocations at 19 and 80 |
| Kirtan Sohila | SHLA, SGGS 12–13 | 54 | All five shabads |
| Tav Prasad Savaiye | TPSS, Dasam 11–13 | 43 | Sravag Sudh, stanzas 21–30 |

The named Rehras edition uses these ordered source spans. They are selections within each range, not the entirety of each Ang.

| Sections | Ordered source locations | Row counts |
|---|---|---|
| 1–3 | SGGS 451, 469, 8–12 | 4, 8, 148 |
| 4–7 | Dasam 809, 809, 1386–1388, 290 | 1, 1, 101, 8 |
| 8–12 | SGGS 917, 922, 1429, 961–962, 517–518 | 28, 6, 11, 9, 14 |

Two [Sikh World](https://play.google.com/store/apps/details?id=com.khushwant.sikhworld) [listings](https://play.google.com/store/apps/details?id=com.shikh.gurbaniradio.livekirtan) mention the prayer. Neither establishes the family's exact installed package, version or sequence. The beta explicitly uses Shabad OS RHRS, distinct from its 420-line RHRT. Matching against Sikh World awaits the family's exact version. The old GurbaniNow export contains 340 rows. It shares the opening and ending with RHRS but also differs in heading order and other details.

## Evidence and exceptions

The compact pilot in pilot.json reproduces the checked-in prayer text from ca99d9e, file japji sahib.html, one-based ordinals 1–4 and 290–299. Its test compares this independently to the new primary projection. [GurbaniNow uses Shabad OS](https://github.com/shabados/database/blob/4.8.7/README.md#install), so it cannot count as an independent witness. The two pilot refrain occurrences jp.293 and jp.298 have different Angs. Identical text also appears at jp.304 and jp.310.

Our primary comparison uses SGPC scans of [volume 1](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1), [volume 2](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part2) and [volume 4](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part4). The digital comparison is [SriGranth](https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=6). A printed line can continue onto the next Ang. Keep complete textual units assigned to their starting Ang. Use occurrence IDs for bookmarks, never physical row numbers.

* SKMI ordinal 973 points to missing upstream ID SEXD. The contiguous SGGS sequence places SEBD between FF0M and SC8Z. The [Ang 278 scan](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1/page/n574/mode/1up), [SriGranth](https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=278) and legacy prayer row 973 agree. The importer resolves this broken reference only after asserting every other ordinal agrees.
* JJSV starts on [1336](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part4/page/n551/mode/1up) and continues onto 1337. V41B starts on [1378](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part4/page/n467/mode/1up), following the refrain begun on 1377. These two Ang locators differ from the database and agree with SriGranth. Their words and sequence are unchanged. The inverted printed row numbers near M1SM on Ang 219 are ignored as ordering keys. Raagmala authorship is left unspecified.

## Reproduce and inspect

Run from spiritual-app using Python 3.12 and Node 22 or later.

```sh
python sources/import_reader.py --fetch
python sources/import_reader.py --write
python sources/import_reader.py
npm run verify
```

On Windows substitute `py -3.12` for `python`. The default is a dry run. Fetching is explicit and optional when the pinned inputs exist. SHA-256 checks apply to archives and selected members before use. The source database is read-only. A second import should show zero changed files. The aggregate file hash in tests/sources.test.ts checks the reviewed output with LF endings. Revisions require rechecking provenance, comparison, any manual exceptions and the reviewed hash. Keep .inputs/ and .reports/ private, untracked and outside EAS uploads. The primary importer and source databases stay outside the Android runtime.

Use `corpus.prayers` for routines, `corpus.passages` for the Japji learning path and `getAng`, `getPassage`, `lineById`, `searchLines` and `compositions` from reader.ts for the full reader. Line IDs are jp.NNN, sg.ANG.RAWID, dg.RAWID or ar.RAWID. The sourcePage of a Dasam line is never an SGGS Ang. The Panthic text has no page. For corrections retain the edition ID, raw ID and upstream SHA-256. The tsx tests visit every Ang, prove ID round trips and passage continuity and check repeated phrases in all three scripts.

On a dedicated, already onboarded English test emulator with default Roman pronunciation and notes, `py -3.12 -B scripts/android-prayers.py --serial <emulator-serial> --avd <expected-avd> --aliases` checks actual text at the beginning, middle after resume and bookmark navigation, and end after scrolling. Use a fresh empty schedule with `--routine-only` for two independent Ardas sittings. The test changes bookmarks and routine data on that disposable profile. Screenshots and a record of passing checks go under `dist/android-prayers` unless a separate `--out` is supplied.
