# Guide contextual notes (`ss-guide-notes-1`)

Original SoulStride notes used only by the Guide's semantic index (index schema 3). Each entry interprets one whole salok, pauri or stanza and is bound to one exact witness occurrence in the pinned edition: its ID, its span and its unchanged Gurmukhi. A note is an interpretation, never a quotation or translation. The app always shows the original from `soul.guide_lines`.

| File | Composition | Entries |
|---|---|---:|
| `notes-salok-m9.json` | Salok Mahalla 9, Angs 1426–1429 | 57 |
| `notes-farid-a.json`, `notes-farid-b.json` | Saloks of Sheikh Farid Ji with the Gurus' responding saloks, Angs 1377–1384 | 58 + 72 |
| `notes-asa-vaar-a.json`, `notes-asa-vaar-b.json` | Asa ki Vaar, Angs 462–475 | 34 + 49 |
| `notes-kabir-a.json` | Saloks of Bhagat Kabir Ji 1–85, Angs 1364–1368 | 85 |

Whole compositions were chosen by principle (widely read salok collections and the morning Vaar beyond Ang 100), not line by line for any evaluation question.

- `reading` explains the unit in its setting and may reach the answer writer as interpretation. `concerns` are everyday search hints only and never reach the writer. `cautions` record what the unit does not say and likely misuse; the writer receives them.
- Drafted with Claude Code against the pinned Gurmukhi, cross-checked for meaning against the Sant Singh Khalsa English translation (srigranth.org) and Prof. Sahib Singh's commentary (gurugranthdarpan.net). No wording was copied. Where readings differ the note says "one reading". These notes have **no scholarly, community or native-speaker review**. Credit them as provisional SoulStride contextual notes. No commercial permissions are assumed; they are original project material like the reading aids in `../aids`.
- Open questions recorded by the drafters: authorship of Farid saloks 32, 113 and 120–124 (catalogue says Sheikh Farid Ji; parallels and commentary point to Gurus), and the sensitive images in Farid salok 76 and Kabir saloks 71 and 85. Entries whose cautions mention self-harm are tagged `sensitive` at build time and are only retrievable for textual study, never for personal guidance.
- Validate with `npx tsx guide-v3/notes-tool.ts check ../sources/guide/notes-*.json` from `platform/`.
