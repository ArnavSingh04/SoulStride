# Legacy reading aids in Preview 127

This is an editorial triage record. No scripture, translations, compiled notes, attributions or queue states were changed. The proposed wording below awaits independent review.

The review used the original page projection from `sources/pages.ts` and `unpack` in `sources/index.ts`, joined by occurrence ID to `sources/study/language-audit.json`. The audit identifies manifest `5de78766a83ffc8cd607aec8074526a80b97f59bac1f15a87db6fb33865745c4`. The audit file's SHA-256 was `67e7b7fc10ffc57a31beaa2c9239875e3f66b44ceffa2548d98ab8d9ca50f49c`.

All three legacy language sets contain the same 6,507 occurrences. All 19,521 notes have the edition `ss-reading-aids-1` and the matching localized SoulStride provisional reading aid credit. This is a check of the stored credit. It does not certify the interpretation or the provenance of each phrase. The historical English translation at `jp.292` occupies a separate layer.

## What was checked

The table counts each issue list in the pinned audit. A matching group has at least one occurrence with a legacy meaning in that language. The last column counts only those older occurrences, excluding newer notes in mixed groups.

| Flag | Language | All groups | Groups with legacy meanings | Legacy occurrences |
|---|---|---:|---:|---:|
| Same meaning across different source strings | English | 43 | 19 | 39 |
| Same meaning across different source strings | Hindi | 48 | 24 | 49 |
| Same meaning across different source strings | Punjabi | 50 | 26 | 53 |
| Different meanings on an identical source string | English | 12 | 12 | 22 |
| Different meanings on an identical source string | Hindi | 11 | 11 | 20 |
| Different meanings on an identical source string | Punjabi | 11 | 11 | 20 |
| Same translation across different source strings | Each language | 26 | 2 | 3 |

Combining equal occurrence lists across the three languages leaves 27 groups of shared meanings on 55 legacy IDs and 12 groups of differing meanings on 22 legacy IDs. All 39 lists were inspected in the three languages against the pinned lines. The two translation lists also touching legacy notes bring the combined total to 41 lists on 79 distinct legacy IDs. The remaining 6,428 legacy entries received metadata checks only, apart from related lines consulted for context and the byline checks below. There is no claim of expert review across all notes.

## Priority corrections for the next editorial pass

### sg.280.C3KS · Sukhmani Sahib, group NGH

The current notes reduce the line to recurring birth and death. The English aid is identical to that for `sg.68.H4D9`, which does address the continuing cycle. The subject in the present occurrence is essential. The two other languages have the same omission even though only English triggered the cross-source repetition flag.

| Location | Pinned source | Context |
|---|---|---|
| sg.280.B7GQ | ਸੰਤ ਕਾ ਦੋਖੀ ਸਦਾ ਬਿਕਾਰੀ ॥ | Repeats the same subject. Its present note mentions only habitual wrongdoing. Check the subject here too. |
| sg.280.C3KS | ਸੰਤ ਕਾ ਦੋਖੀ ਜਨਮੈ ਮਰੈ ॥ | Identifies who remains in the cycle. |
| sg.280.HTUY | ਸੰਤ ਕੀ ਦੂਖਨਾ ਸੁਖ ਤੇ ਟਰੈ ॥ | Continues with the loss of peace associated with slander. |

Suggested new reading aids for `sg.280.C3KS` preserve the subject without adding a judgment about a particular person. This reading is consistent with the neighboring lines and [Professor Sahib Singh's discussion of the stanza on Ang 280](https://www.gurugranthdarpan.net/0280.html).

| Language | Proposed meaning |
|---|---|
| English | One who slanders a saint remains caught in the cycle of birth and death. |
| Hindi | संत की निंदा करने वाला जन्म और मृत्यु के चक्र में फँसा रहता है। |
| Punjabi | ਸੰਤ ਦੀ ਨਿੰਦਿਆ ਕਰਨ ਵਾਲਾ ਜਨਮ ਮਰਨ ਦੇ ਗੇੜ ਵਿੱਚ ਫਸਿਆ ਰਹਿੰਦਾ ਹੈ। |

Review the surrounding short aids in NGH together before approving a future revision. Several depend on the repeated subject being recoverable from context. Keep each occurrence separately anchored, including the other English match on Ang 68.

### sg.13.BRV1 · Raag Gauri Purbi, group J0L

The English word “continues” suggests the preceding composition shared the same author. `sg.13.BV7S` closes group G43 by Guru Ram Das Ji. The title `ਰਾਗੁ ਗਉੜੀ ਪੂਰਬੀ ਮਹਲਾ ੫ ॥` begins group J0L by Guru Arjan Ji. `sg.13.2KKC` opens the plea to friends. Hindi and Punjabi already signal a new section. Only the English note needs the change below.

| Language | Recommended text |
|---|---|
| English, proposed | A composition by Guru Arjan Ji in Raag Gauri Purbi. |
| Hindi, retain | आगे राग गौड़ी पूरबी में गुरु अर्जन की बाणी है। |
| Punjabi, retain | ਅੱਗੇ ਰਾਗ ਗਉੜੀ ਪੂਰਬੀ ਵਿੱਚ ਗੁਰੂ ਅਰਜਨ ਦੀ ਬਾਣੀ ਹੈ। |

Of eight legacy English notes with a named Guru and the verb “continues”, only this one follows an immediate change of author. The identical heading at `sg.204.XUNV` has a separate, accurate structural explanation. `sg.204.9C45` and `sg.210.CVAJ` have distinct subscript marks. Keep all three pinned source strings unchanged.

## Other repetition findings

- Related lines in Japji Sahib and So Dar, the Ang 32 and 64–65 pairs, and the Ang 78–79 wedding refrain explain many of the shared notes. A wording difference alone does not warrant changing the note. Preserve the source spelling, emphatic repetition and stanza numerals in their own layers.
- The full invocation at `jp.001` and `sg.94.Y5CM` and the shorter invocation at `sg.81.23WB` have more concise historical aids than some newer readings. Keep their individual credits. An inherited group author on an invocation describes the local grouping and cannot establish authorship of the invocation.
- `sg.296.W9W3` completes the thought begun at `sg.296.L35H`. Its lowercase English opening makes sense in sequence. Keep that pair together in reading context. `sg.283.2PP7` may legitimately have a different sentence structure.
- `sg.1430.CXNB` follows Siri Raag at `sg.1430.UC77`, while `sg.1430.3KRZ` follows Megh at `sg.1430.T98V`. Their different explanations for the same line are warranted. All 62 blank legacy author values fall within the final Raagmaala section, five on 1429 and 57 on 1430. Preserve the absence of a named author.
- `sg.23.7JXR` and `sg.23.W1CX` both specify the second Ghar. The second occurrence spells it out as well as numbering it. The shared translated direction is sound.
- No other high-priority correction was identified from these flags. Repeated notes remain provisional and should still be reviewed in their whole compositions.

## Heading and byline checks

An independent check compared the first explicit ਮਹਲਾ or ਮਃ followed by a Gurmukhi digit with the projected author. In the legacy set 228 lines matched the pattern. A separate scan of explicit Guru names in the localized meanings identified 233 notes per language. Both checks returned the same one discrepancy in the legacy set, `sg.83.5ZVU`. Its note correctly identifies the Mahalla 4 Vaar in all languages.

Extending this limited heading check across all 60,555 pinned occurrences found nine differences among 3,563 numeric headings. The six rows below introduce a Vaar and subsequently introduce a salok of a different Mahalla within the same group. In these cases the projected author matches the **salok**. The title and nested salok each need their own display context. The sequence on Ang 83 is also evident in [the Darpan text for Ang 83](https://www.gurugranthdarpan.net/0083.html).

| Vaar title | Group | Title attribution | Nested salok | Projected group attribution |
|---|---|---|---|---|
| sg.83.5ZVU | F07 | Guru Ram Das Ji | sg.83.9YL8 | Guru Amar Das Ji |
| sg.548.AQ5X | SVL | Guru Ram Das Ji | sg.548.B4KS | Guru Amar Das Ji |
| sg.585.1GPF | M85 | Guru Ram Das Ji | sg.585.7VDP | Guru Amar Das Ji |
| sg.1086.BL4E | MM0 | Guru Amar Das Ji | sg.1086.DJJM | Guru Nanak Dev Ji |
| sg.1237.T755 | CAZ | Guru Ram Das Ji | sg.1237.A9RL | Guru Angad Ji |
| sg.1278.8GB7 | XP1 | Guru Nanak Dev Ji | sg.1278.AHVF | Guru Amar Das Ji |

Three additional numeric headings warrant specialist review before anyone assigns a single author in the UI.

| Title | Group | Observed evidence |
|---|---|---|
| sg.326.N0SF | 9XN | The heading names Kabir Ji and Mahalla 5. The group metadata names Bhagat Kabir Ji. |
| sg.1136.J88T | 6X4 | The heading reads ਭੈਰਉ ਮਹਲਾ ੫ ॥. The projected author is Bhagat Kabir Ji. A title-level explanation of the numeral and a group byline may appear inconsistent when shown together. |
| sg.1253.Q6MQ | FHM | The heading includes Mahalla 5 and Surdas. The group metadata names Bhagat Surdas Ji. |

For future display, retain the source attribution and original heading verbatim. Associate title explanations with the heading ID, show the salok author at the salok, and avoid deriving a single byline for composite groups from the first or last record. Keep cross-credited and unresolved groups on a specialist review list. The numeric pattern is a screening tool only and misses unnumbered or spelled-out headings.
