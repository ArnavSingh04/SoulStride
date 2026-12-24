# Guide evaluation suites · Ang 100 run

`heldout.json` was written and frozen on 24 December 2026 (Sydney) on branch `claude/ang100-guide`, before any change to Guide retrieval, prompts, index or answer behaviour in this run. It is the only suite used to compare the old and new pipelines.

| File | Purpose | SHA-256 of the LF-normalised UTF-8 bytes |
|---|---|---|
| `heldout.json` | Frozen held-out suite. 43 turns in 22 synthetic conversations: English 28, Hindi 8, Punjabi 7, including Roman Punjabi and code-switching | `69d540550ea29fe92cc7999d766ac9a38e96f941e056ca6819d51d17a0e5c02e` |
| `tuning.json` | Development set for prompts, ranking and notes. 21 turns in 14 conversations. May change | `a3935d73d5109a92d38079131452091fafe1fa1fc8014afd9da25fed7a29b6d0` at creation |

Rules:

- Never edit `heldout.json`. `test/guide-eval-frozen.test.ts` recomputes the digest and fails on any change. A new suite needs a new file and a new freeze record.
- Never tune on held-out answers. Development, prompt iteration and failure analysis use `tuning.json`. A held-out run may be repeated only to compare complete revisions, and every run is reported.
- Never copy a held-out question, criterion or expected source into production code, prompts, notes, hints or indexes. The guard test scans the service, Guide index inputs and mobile Guide sources for held-out wording.
- Acceptable source sets were chosen from the pinned catalogue before the new index existed. They are passage-level judgements of what genuinely addresses the concern, not the only good answers. Recall counts a hit only against them; a defensible source outside the set is reported separately by the blind reader.
- All content is synthetic. No real user text was used.
