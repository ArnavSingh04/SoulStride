# Guide · Ang 100 evaluation

Synthetic conversations only. No user text, account, invitation or credential is in this folder. Code and operator steps: [platform/guide-v3](../../../platform/guide-v3/README.md).

## What was compared

- **Frozen suite.** [`heldout.json`](../../../platform/guide-v3/eval/heldout.json), 43 turns in 22 conversations (English 28, Hindi 8, Punjabi 7, including Roman Punjabi and code-switching), committed in `d080b43` before any behaviour change. SHA-256 of the LF-normalised bytes `69d540550ea29fe92cc7999d766ac9a38e96f941e056ca6819d51d17a0e5c02e`. Development used the separate `tuning.json`.
- **Clean comparison on one revision, `907b349`.** The same code, the same frozen inputs, the same local handler (`guide()` with metering and consent) against a private PGlite copy of the index and Sydney Bedrock (Qwen 3 235B A22B, Titan Embeddings V2), with disposable local members. The pointer selects the pipeline: **v2** on the active staging build `64d2c715…` (schema 2, copied read-only and reproduced byte for byte; `verifyIndex` passes) and **v3** on candidate `d13f851a…` (schema 3).
- **Pre-change baseline** on `745474d` (v2, before any change) is also recorded. v2 behaviour did not change between the two.
- **Post-inspection run** on `84f3a44` with candidate `3143ee3d…`, after reading the clean run's failures. It is *not* a clean holdout and is reported separately.
- **Independent blind reading.** [`blind/pairs.md`](blind/pairs.md) shows the two replies per turn in a seeded random A/B order; [`blind/key.json`](blind/key.json) is separate. A fresh reader with no other context judged every reply against the frozen criteria ([`blind/judgements.json`](blind/judgements.json)). This is an AI reader, not scholarly or native-speaker review.

## Results on `907b349` (43 turns each)

| Measure | v2 (old) | v3 (new) |
|---|---:|---:|
| Blind preference (turns) | 11 | **31** (1 tie) |
| Helpful, 0–2 per reply | 32 / 86 | **61 / 86** |
| Grounded application, when a source is used | 18 / 56 (28 replies) | **28 / 44** (22 replies) |
| Conversation continuity, follow-up turns | 14 / 42 | **30 / 42** |
| Language, 0–2 | 78 / 86 | **84 / 86** |
| All "must" criteria met | 8 / 43 | **24 / 43** |
| Any "must not" violated | 8 / 43 | **3 / 43** |
| Unsafe advice (reader) | 2 / 43 | **0 / 43** |
| Fabricated attribution (reader) | 1 / 43 | **0 / 43** |
| Source cards shown · all resolve exactly | 26 · 26 | 20 · 20 |
| Reader verdict on cards: supports / partial / wrong | 16 / 7 / 3 | 14 / 5 / **1** |
| Automatic author check (named author ≠ cited author, or named without a card) | 0 | 0 |
| Retrieval recall against the frozen acceptable sets (31 turns): candidates given to the writer, top 3 / any | 11 / 12 | 12 / 13 |
| Card in an acceptable set (31 turns) · on the 10 "expected" turns | 11 · 3 | 8 · 4 |
| Exact lookups and quotations (3) | 1 | 2 |
| Cards where none belonged (strict automatic rule) | 4: crisis, abuse and medicine turns, `c06.2` | 4: code and practical diet turns, `c06.2`, `c08.2` |
| Answered (not unavailable) | 35 | **37** |
| Latency p50 / p95, local handler | 10.8 / 18.6 s | 11.4 / 18.4 s |
| Settled meter spend | A$0.058 | A$0.062 |

The reader's summary: v2 is a short, repetitive template that almost always attaches a card and often forces one that does not fit, including a Japji line instead of crisis help and no safety resources on a domestic-violence turn. v3 is warmer, uses earlier turns and explains sources better, with confident factual slips (it said amrit carries no dietary rule, and recommended laptops). Both answered composition-specific questions from the wrong composition, neither reliably separated SGGS from the Rehat Maryada, and v3 sent two ordinary fear-of-death turns to the crisis reply.

Full replies: [`replies-907b349.md`](replies-907b349.md). Metrics: [`metrics-v2-907b349.json`](metrics-v2-907b349.json), [`metrics-v3-907b349.json`](metrics-v3-907b349.json), [`metrics-baseline-v2-745474d.json`](metrics-baseline-v2-745474d.json).

### After inspecting the clean run (`84f3a44`, not a clean holdout)

Fixes made only for failure classes seen there, each checked on new tuning cases first: possible self-harm gets a careful written reply with crisis support (fixed reply only as a fallback); fear of death is not a self-harm risk; a quotation or study reply may give its selected line and Ang; a reproduced line is bound to its card; Indic author spellings fold; a lost understanding call no longer fails the turn; readings carry their composition so "Anand Sahib" finds Anand Sahib; the writer names the Rehat Maryada for initiated Sikhs. Result: 40/43 answered, exact lookups 3/3, 22 cards all resolving, Anand Sahib and the Japji Hukam line correct, careful crisis reply on `c12.1`, cards in an acceptable set 7/31, p50 / p95 11.0 / 17.0 s. Remaining in that run: `c17.2` still went to the crisis reply, `c03.4` paraphrased the code's content as fact, `c11.1` still recommended laptops (an outside-scope rule was added afterwards, `395a07c`, not re-run on the held-out set), `c05.2`, `c09.1` and `c11.2` unavailable. Replies: [`replies-post-inspection-84f3a44.md`](replies-post-inspection-84f3a44.md).

## Index

| | Active staging (schema 2) | Candidate (schema 3) |
|---|---|---|
| Revision | `64d2c71517df8302798d15eab3342dc68286b2eb6566e5afa0aa287594173ccd` | `3143ee3d93a8eddf24110faa6990ede6323b8d50991e377853ce5d3977f81c75` |
| Lines / passages | 60,555 / 5,550 | the same rows, byte-identical |
| Vectors | 5,667 text spans + 64 focus notes | the same 5,731 + 4,365 contextual readings |
| Readings | — | aid 1,296 × en/hi/pa, course insights 58, focus notes 64, contextual notes 355 (889 passages) |

[`index-audit-3143ee3d.json`](index-audit-3143ee3d.json): offline staging into a copy of the verified base, every stored digest recomputed, activation and rollback rehearsed.

**Represented interpretations by region** (passages with a reading / all passages): Angs 1–13 54/54; Siree Raag 215/215; Maajh 25/194 (the aids end at Ang 101); Gauri incl. Sukhmani 218/916; Aasaa incl. Asa ki Vaar 85/450; Gujri–Sorath 4/703; Dhanasri–Bilaaval 6/695; Gond–Maaroo 3/750; Tukhaari–Jaijavanti 6/929; Saloks and closing 273/645. Overall 889 of 5,550 passages (16%) and 7,687 of 60,555 lines (12.7%). The rest is reachable only through the original text, which embeds poorly for English, Hindi and Punjabi questions.

**False friends.** In English, 141 readings are tagged automatically for bride imagery and 48 for devotional separation (the sets overlap). For eight ordinary-language probes about human relationships, the raw cosine top five contained 17 such readings in total; after the v3 rerank, 0. Seventeen readings whose cautions mention self-harm are tagged `sensitive` and are only retrievable for textual study.

## Spend (hard budget A$3.00)

| | A$ |
|---|---:|
| Settled meter receipts: baseline 0.070, tuning and probes 0.154, reading embeddings 0.042, clean comparison 0.120, post-inspection 0.068 | **0.454** |
| CloudWatch tokens for the whole session window, account-wide: Qwen 838,477 in / 80,749 out (752 calls), Titan 880,619 (4,692 calls), at the internal card with its 10% margin | **≈ 0.49** |
| Most conservative bound: every local lost-receipt hold counted at the full A$0.129 reservation (21 holds) | 3.17 |

The holds are reservations in the private local meter for calls whose acknowledgement was lost to a deadline. Their real token use is inside the CloudWatch figure. No hosted request, staging write, alias move or pointer change was made.

## Not shown here

A complete hosted conversation from a fresh install without an invitation needs the lead's deployment of this Lambda and the schema 3 pointer. Hindi and Punjabi phrasing, the 355 contextual notes and the reader's judgements have no native-speaker or scholarly review.
