# Reader audit · 13 December 2026

## Release decision

The preview reproduces the pinned digital edition in [README](README.md), with three documented reference corrections. Verification means an occurrence is resolved to the ordered primary source, with digest, structural checks and sample comparisons. It does not mean every word has been compared manually with a printed volume. Original text, generated script aids and the single historical English translation are distinct layers. No translation or author is inferred from an adjacent row. The reader leaves the author of Raagmala unspecified.

The complete projection has SHA-256 `5d53634c2fb4e2d0b7785088c841217158e3d17520ce8262958f6cef4756f55f` over family.json followed by the 29 Ang blocks in ascending numeric order with LF endings. Rebuilding twice gave 30 changed files on the new projection and zero on the following dry run. `tests/sources.test.ts` checks this hash offline, resolves all 60,555 SGGS occurrences, checks every prayer ID, reads repeated refrains across Angs and tests all 199 Jaap stanza markers.

## Comparison record

The [Shabad OS notice](https://github.com/shabados/database#gurbani-and-panthic-compositions) identifies its physical sources. Its SGGS primary rows cite SGPC Shabadaarth. The 4.8.7 release, GurbaniNow export and [Open Granth](https://github.com/opengranth/open-granth/blob/main/docs/provenance.md) share upstream ancestry. I counted these as a single transcription family. [SriGranth](https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=1) supplied a second digital comparison. Independence of its complete transcription from all Thind and SHARE material has not been established. Print scans were inspected separately.

[Witness results](witness.json) cover 577 occurrences on 14 Angs. After ignoring only whitespace for matching, 569 match exactly. Six heading differences on 10, 495, 1337 and 1377 involve a terminal double danda. Two lines on 1378 use a private-use marker on the comparator site. The bundled source preserves its own Unicode combining sequence. The report names the individual IDs. Additional device inspection should include sg.1378.TK0T and sg.1378.7Z98, titles with numeric subscripts and dg.4DNZ with a variation selector.

| Checked Ang | Physical comparison | What the evidence shows |
|---|---|---|
| 1 | [SGPC vol. 1, image 20](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1/page/n20/mode/1up) | Opening, title and salok in published order. The old SGGS JSON has displaced vowel signs. |
| 6 | [Vol. 1, image 30](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1/page/n30/mode/1up) | Approved verse between the second line and refrain of pauri 28. The final textual line starts here and continues across the printed page break. |
| 10 | [Vol. 1, image 38](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1/page/n38/mode/1up) | The worry passage and the So Purakh heading both occur here. The heading punctuation differs across digital editions. |
| 100 | [Vol. 1, image 218](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1/page/n218/mode/1up) | Continues an earlier composition, multiple Maajh headings, final composition extends beyond 100. |
| 262 | [Vol. 1, image 542](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1/page/n542/mode/1up) | Sukhmani starts after earlier text. The primary heading and salok precede the invocation here. |
| 278 | [Vol. 1, image 574](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1/page/n574/mode/1up) | Confirms the primary occurrence at Sukhmani ordinal 973. |
| 495 | [Vol. 2, image 314](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part2/page/n314/mode/1up) | Two Gujri headings. Another occurrence of the worry theme must retain its own reference. |
| 1430 | [Vol. 4, image 660](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part4/page/n660/mode/1up) | Raagmala continues from 1429 through the last numbered ending. |

The separate row-order investigation covered [219](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part1/page/n456/mode/1up), [1336](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part4/page/n551/mode/1up), [1337](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part4/page/n549/mode/1up), [1377](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part4/page/n469/mode/1up) and [1378](https://archive.org/details/ShabdaarthSriGuruGranthSahibJi-Part4/page/n467/mode/1up). See the exact corrections in README.

## Family prayer evidence

Jaap was checked against the opening and verse 199 in [Das Granthi, SGPC, March 2006](https://gurbani-audios-c4abhzghhnccd5gj.z01.azurefd.net/database/vidhia.com/Bani/Das_Granthi_%28SGPC%29.pdf) (scan pages 4 and 26, file SHA-256 `e41b466efa4c18f315dca30844c1043100a5167e3d2c9a1f545dac99a1c63714`) and [Nitnem, SGPC, May 2017](https://gurbani-audios-c4abhzghhnccd5gj.z01.azurefd.net/database/vidhia.com/Bani/Nitnem%20%28SGPC%29.pdf) (scan pages 5 and 27, SHA-256 `31d62667d6411a3bce6ed8d2af38eca92ed804b43f0d192de388edccc3209422`). These are comparison editions. The 2006 print title has opening dandas that the digital source omits. The separate 2017 excerpt in this scan does not establish a Rehras sequence.

The [SGPC Rehat Maryada, p. 21](https://sgpc.net/wp-content/uploads/2025/06/Sikh-Rehat-Maryada-English-n.pdf#page=21) describes the central Sodar Rehras sequence. RHRS rows 13–316 span So Dar and So Purakh through the Chaupai ending, Savaiya and Dohira, Anand 1–5 and 40, Mundavani and salok. RHRS adds introductory rows 1–12 and closing rows 317–339. Do not describe this edition as an exact match for the SGPC minimum or for an installed Sikh World version.

[Coverage](coverage.json) reports counts per Ang, in the column order stated in that file. The heading counts include non-verse occurrences. The legacy JSON has 55,141 records, of which only 7,989 align by order and exact text or pure resegmentation after ignoring whitespace. The remainder require review. This figure measures strict row matching, not the number of corrupt verses.

| Legacy export | Old / new count | Identical text at resolved ID | Different text | Without reference |
|---|---:|---:|---:|---:|
| Japji | 385 / 385 | 369 | 16 | 0 |
| Jaap | 801 / 801 | 709 | 92 | 0 |
| Sukhmani | 2,027 / 2,027 | 1,971 | 56 | 0 |
| Rehras | 340 / 339 | 290 | 49 | 1 |

Three Sukhmani rows change position. Forty Rehras rows change position. Legacy Rehras ordinal 306 (s43WC) is an invocation outside the chosen RHRS sequence. The importer never remaps bookmarks or credit by guesswork.

## Audit commands

```sh
python -B sources/test_import.py
python -B sources/reconcile.py
python -B sources/reconcile.py --write
python -B sources/reconcile.py --fetch
```

Run the importer fetch in README first for the Python tests. The default reconciliation needs only checked-in assets. The optional fetch compares selected digital pages without saving their content. For a private prior snapshot use `--cached` instead. The detailed legacy map produced by `--write` stays in the ignored `.reports/legacy-map.json`. For each Ang the tuples are one-based legacy start, end, candidate IDs and state. Only match and resegmented indicate textual agreement. For prayers the tuples are one-based legacy position, legacy ID, new position, new ID and status. A variant or unmapped item is not automatic migration authority.

## Other sources

The [rights matrix](rights.json) distinguishes internal comparison, editorial use, mobile distribution, offline use, public repository inclusion and paid release. No data was imported from [BaniDB](https://www.banidb.com/tos/) or SikhiToTheMax. Free access does not remove conditions on scope, copies or distribution. BaniDB requires complete coverage unless an exception is granted, release of copy updates at least every 90 days, credit and logo, and 20 monthly contributions or an alternative US$15 per month or US$150 per year. Its API terms incorporate NPOSL-3.0 and also restrict redistribution and commercial use. Obtain written clarification for the actual project surfaces, including AI processing, offline distribution, the public repo and possible cost recovery, before reconsideration.

[The digital source publisher](https://www.punjabonline.com/) requires written permission for internet or commercial projects and calls out the English translator separately. Public accessibility and the database's historical text notice do not establish reuse rights for modern interpretations. The historical translation in README is the only translation approved here. No licensed recordings were obtained. Full translation coverage, a line-by-line scholarly comparison, a verified Sikh World match and device rendering are outside the evidence of these local tests.
