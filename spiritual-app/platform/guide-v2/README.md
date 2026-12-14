# Spiritual Guide in staging

Run these commands in `spiritual-app/platform` after `npm.cmd ci`. This guide covers the dedicated staging index, retrieval evaluation and operator-only tests. Keep the database secret, private reports, credentials, invitations, vector cache and all request logs outside the repository and the APK. The mobile app calls the authenticated API for conversations and the public Reader route for search.

## Preview 115 deployment history · 14 December 2026

Gateway alias **18** serves code from `ae6e996713c60c3f91ea8784f00ede639e35b6e2`. The previous version, 16, is retained. Index revision `64d2c71517df8302798d15eab3342dc68286b2eb6566e5afa0aa287594173ccd` passed full database verification, including both pronunciation columns and all 5,731 vectors. The semantic inputs include all primary passages but only 64 provisional interpretation notes. The separate Reader notes are not a full translated semantic index.

| Real hosted exercise | Observation | Median / p95 | Internal variable charge |
| --- | --- | --- | ---: |
| v14, wider regression, 37 responses received | 29 cited, 26 matching the evidence rubric, six controls, one abstention, one unavailable | 4,674 / 6,246 ms | A$0.039382 |
| v16, food and topic changes | 9/9 appropriate, resolvable references in the requested language | 9,913 / 11,350 ms | A$0.012360 |
| v17 candidate, complete conversation | 3/3 resolved at Ang 1289 | 5,031 / 6,526 ms | A$0.004179 |
| v18 gateway, food and topic changes | 9/9 appropriate, resolvable references in the requested language | 5,610 / 8,787 ms | A$0.012399 |
| v18 gateway, exact-location requests | 12/12 at Angs 2, 694, 1419 and 1430 across English, Hindi and Punjabi | 4,636 / 6,448 ms | A$0 |
| v18 gateway, wider regression | 18/38 attempted. 14 cited, 12 strict evidence matches, one uncited abstention, three unavailable | 6,737 / 10,048 ms | A$0.024244 |

These are overlapping synthetic regression samples. Timing differences include service and network variability. They cannot establish how often a new user will receive a helpful answer. No private transcripts are in this repository. The Android evidence uses only test scenarios. A workstation interruption during v14 left one reserved question without a returned assessment. The operator reconciled billing independently and did not replay unknown dispatches.

A separate 114 phone check on v16 exposed two verdict rejections on the final question in a three-turn conversation. The app preserved the draft and acknowledged the service problem. The later provider instructions ask for concrete, first-person wording without classifying another person. If an optional opening sentence contains a verdict, the service can omit it only after verifying the distinct anchored reading and validating the full proposed words, including who is speaking to whom. Any problem with the words themselves still blocks the answer. This rule is independent of subject. No second inference is used. [The 115 phone](../../evidence/115/README.md) and both later server runs completed all three turns.

In v18, seven of the nine food and variation probes used the same salok. Its question about meat and understanding, and the next question about meat and greens, supported discussion of everyday conduct. The replies distinguished a family custom from a textual prescription. Neither the primary question nor its follow-up established an egg rule. The family turn proposed a way to speak, the anger topic switched to Ang 1381 and a fresh thread about listening reached Japji. Independent Codex review judged four actions concrete and five mainly reflective. Four English responses repeated an evidence sentence. A Hindi opening assumed a gender and some phrasing was awkward. No invented scripture quotation appeared in these samples.

**Incomplete rerun.** The wider v18 harness stops after three operational failures. The masked service reasons were two unsafe-direction checks and one quotation check. The affected prompts concerned wandering attention in prayer, wanting recognition during seva and frustration about washing dishes. The service returned no unverified answer for these prompts. One grief prompt received an uncited, uncertain answer. The first 18 cases yielded five citations in six English questions, five in six Hindi questions and four in six Punjabi questions. Independent review rated ten of 18 useful on both relevance and a next step. Two defensible references were outside the predeclared rubric. Some other answers on anxiety and care were too general. No fabricated quotation was observed. The final 20 cases, including quotation controls, were not scored on v18. Do not extrapolate the earlier v14 controls. Before widening use, review these failure classes with new independent examples and a fresh usage plan. Avoid weakening the validator or automatically replaying blocked responses.

## What the index contains

| Layer | Scope | Integrity and limitations |
| --- | ---: | --- |
| Canonical | 60,555 occurrences, 1,430 Angs, 5,549 source groups | The eligible SGGS edition includes repeated texts, headings, counters and group boundaries. Each occurrence has its own order and ID. Other sources are excluded. |
| Reader | 5,550 contiguous passages | The opening and first pauri resolve separately. Groups may cross an Ang boundary. Exact and initials search return up to 40 rows in source order. |
| Lexical | 60,555 searchable occurrences | Gurmukhi, Roman Punjabi and Devanagari aliases. The manifest and `verify` report the nonempty count for each reading layer. A script repair changes the revision independently of the primary digest. |
| Primary vectors | 5,667 spans covering all 60,555 rows | Original text grouped by passage. Longer works split after numbered stanzas where possible, always on whole lines. Later spans carry their opening and up to two earlier rahao lines. |
| Interpretive vectors | 64 exact-witness reading notes | Original provisional readings with multilingual search hints. These are selective and require editorial review. They do not establish complete coverage of meanings or translations. |

`catalogue.ts` checks the eligible edition SHA and ordered primary tuple hash. It fails on a missing occurrence, broken sequence, unknown edition or noncontiguous work. `notes.ts` requires both a local ID and exact witness. Each focus embedding combines the note with its hints. Hints stay out of the evidence sent to the answer model. No external translation corpus or historical completion is used for indexing.

`observations.ts` supplies two provisional readings per focus note in each of English, Hindi and Punjabi. These 384 statements are keyed by the digest of the note and exact original line. A further 13 readings in three languages, two statements apiece, are bound to a whole passage, its author and exact occurrences. Six of those readings add nearness and distance, human opportunity, disappointment, harsh speech, effort and care for another heart. The existing text and focus vectors are unchanged.

The 27-line [Ang 62](https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=62) group `8EC` includes `sg.62.83GC`. Truthful living is a supported principle. A proposed conversation is a contemporary application. The 27 lines of `HH3` span [Ang 1289](https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=1289) through [Ang 1290](https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=1290). Read `sg.1289.7F9X` together with `sg.1289.TCL6` and the surrounding argument. Neither the question about meat nor the following contrast with greens settles a specific dietary discipline. A separate code needs a separate source. Both named groups have a consistent attribution to Guru Nanak Dev Ji in the pinned edition.

### From a question to a response

1. Exact quotations and locations use the original and approved script projections. Duplicate occurrences trigger disambiguation. A request for a named author's image must match that author and the image. A personal statement in reported speech can still enter ordinary conversation. Immediate danger, crisis, certain specialist requests and current factual lookups have separate local responses.
2. For a continuation, use up to three recent questions and answers from the current conversation. Earlier replies are untrusted context. After literal and safety checks, a private routing call for open conversation on the semantic index sees only the current question and earlier questions. It checks for a reported limit on contact separately from classifying the basis for the user’s concern. A request for distance can therefore take precedence even when the user reports what someone said directly. For a proposed repeat approach where the person’s wishes are unclear, the writer asks what was requested and keeps any personal words private and unsent. Missing history establishes neither permission nor refusal. The server does not retain a failed question for a future turn. The other distinctions are inferred feelings, observed events and the user’s own experience. The router also checks whether the subject changed and identifies the current task. A short English concept search augments the user’s words in lexical and vector retrieval. It does not identify a source, appear in the writing prompt or enter the ledger. A malformed route falls back to the ordinary query. An explicit subject change clears the context. Managed prompts, named-author lookups and exact readings bypass this call.
3. An empty personal shortlist still reaches the model. A known boundary, request for an external code or practical follow-up can go straight to the writer without an embedding. Otherwise the ranker considers concepts, images, vectors and the last in-scope anchor. For practical guidance the writer receives the verified focus with its immediate neighbours, the heading, every refrain and available editorial observations. Study and independent review keep the wider source context. Every observation remains tied to its original witness. The writer selects a single letter or `NONE`. With evidence the answer must use its corresponding slot, such as `[B]`, exactly once. A consistent verified author is rendered in the selected language. Missing or mixed authorship yields neutral wording. With `NONE`, the answer must stand on its own without textual claims. These exchanges use the existing `uncertain` wire status.
4. Deterministic checks reject malformed tool calls, unverified names and locators, copied lines, unsupported claims, unsafe directions and other bounded failure classes. A request for suggested words uses a separate first-person `personalLine`. It is checked in its own script and cannot include a citation or an attribution. The app puts the checked sentence in quotation marks below the explanation. A stated boundary calls for private words to oneself and clear advice to avoid contact, even an acknowledgement. A protective prohibition on contact is distinct from a religious verdict. For an inferred reaction the writer supplies a separate `clarification` asking about someone’s own words and an interpretation of events. It is checked independently before joining the answer. Static checks and an independent review cover the joined text. Task and revision instructions are confined to the system message. An independent call to the same selected model sees the resolved answer, recent user facts and only its selected witness. It reports eight categorical findings. The service checks the proposed action separately from any disclosed limit, so advising against contact differs from proposing it. Either the router or the reviewer can identify a pause or an uncertain repeat approach. The findings about the text must agree with whether a verified witness was used. Assumptions, uncertainty, agency, safety and responsiveness must each pass explicitly. Missing, conflicting, duplicated and unknown fields withhold the reply. The reviewer can never change the answer. Only the resulting finite status and usage counts leave the review function. These tests cannot certify every interpretation. Read full synthetic answers independently.
5. The Android client checks the exact original against the edition before display. Its card resolves the section or Japji part, Ang and first selected display layer locally. Tapping opens the exact occurrence in the Reader.

Published v18 was tested separately with ten fixed, synthetic turns and history disabled. Its opening personal question, the new fact about space and a later request for help tonight each cost one micro-AUD and returned the same weak-evidence fallback. With the published model's rates, this is consistent with its embedding-only miss branch. There was one operational failure. The run spent A$0.007918 with median 4,514 ms and p95 5,911 ms. These observations concern the synthetic reproduction. There is no claim about logs from a tester’s phone.

The embedding model is `amazon.titan-embed-text-v2:0` in `ap-southeast-2`, normalized 256-dimensional float vectors. Exact cosine search in pgvector ranks primary spans and focus notes separately. Lexical retrieval uses normalized terms, GIN overlap, aliases and groups of visual or physical terms across languages. Multiple uncommon cues and an explicitly named author can distinguish competing readings. The ranker merges these candidates with the previous in-scope anchor for continuations, keeps one hit per passage and recovers the full passage for up to three candidates. Study and review include the entire passage through 36 lines. Longer works supply their opening and ending, headings, rahao and nine neighbours on either side of the focus. The practical writing step uses the shorter extract described above. The actual reader reference always resolves to the stored occurrence.

## Prepare and inspect

1. Confirm the dedicated Railway staging database, a recovery point, its free capacity including WAL and TLS verification. Confirm the approved AWS account and region, model availability, quotas and absence of request-body logging. Recheck the rate card before spending. `operator.ts` requires `SS_TARGET=soulstride-staging` and `SS_STAGE_CONFIG` pointing to the private absolute migration configuration with `url` and `ca`. It checks the Railway proxy host, role `soulstride_migration`, database `soulstride_staging` and TLS on the live connection. The application role has read access to the index and cannot publish it.
2. Choose an existing private directory outside Git for `SS_GUIDE_DIR`. Keep it unchanged when resuming. Local planning and tests use no inference. `npm.cmd test` uses PGlite with synthetic vectors for integrity, role and failure tests.
3. Inspect the costs and counts. The byte estimate is a planning aid. The hard cap uses the maximum input allowance for each unresolved dispatch.

```powershell
.\node_modules\.bin\tsx.cmd guide-v2/embed.ts plan
.\node_modules\.bin\tsx.cmd guide-v2/eval-embed.ts plan holdout
.\node_modules\.bin\tsx.cmd guide-v2/eval-embed.ts plan development
.\node_modules\.bin\tsx.cmd guide-v2/eval-embed.ts plan unannotated
.\node_modules\.bin\tsx.cmd guide-v2/hosted.ts plan all
```

## Build once, resume safely

Paid embedding requires `SS_GUIDE_INDEX=bounded`, `SS_TARGET=soulstride-staging`, `AWS_PROFILE=soulstride`, `AWS_REGION=ap-southeast-2`, the cache path and a current rate card. Use only the reviewed synthetic suites. Each dispatch has one attempt. The cache throttles starts to at least 260 ms apart, allows four concurrent calls and keeps a 240,000 token rolling allowance. A checksum-protected journal records each dispatch and its receipt with an fsync. A single writer lock protects the file. The same A$2 cap covers the whole cache, settled receipts and unresolved holds.

```powershell
.\node_modules\.bin\tsx.cmd guide-v2/embed.ts embed
.\node_modules\.bin\tsx.cmd guide-v2/eval-embed.ts embed holdout
.\node_modules\.bin\tsx.cmd guide-v2/eval-embed.ts embed development
.\node_modules\.bin\tsx.cmd guide-v2/eval-embed.ts embed unannotated
.\node_modules\.bin\tsx.cmd guide-v2/release.ts plan
.\node_modules\.bin\tsx.cmd guide-v2/check.ts offline all
```

Rerunning skips completed text digests. A confirmed throttle can be retried after investigating quota. A missing acknowledgement keeps the full allowance reserved and is never replayed automatically. Check for a live writer before handling a stale lock. Preserve the journal and reconcile incomplete records with the operator before continuing. A partial semantic build fails closed. For an explicitly approved lexical-only build, use `release.ts plan lexical`, `check.ts offline lexical` and `release.ts stage lexical explicitly-lexical`. Report its absent semantic coverage.

## Stage, verify and promote

The migration adds separate tables alongside `001.sql`. Upload uses 125 atomic batches. A content hash covers the canonical fields, reading layers, lexical keys, note text, embedding inputs and PostgreSQL vector bytes. An interrupted staging write resumes on the same revision. Verification recomputes digests from the stored fields including `vector_send`.

```powershell
.\node_modules\.bin\tsx.cmd guide-v2/release.ts migrate
.\node_modules\.bin\tsx.cmd guide-v2/release.ts status
.\node_modules\.bin\tsx.cmd guide-v2/release.ts stage
.\node_modules\.bin\tsx.cmd guide-v2/release.ts verify $candidate
.\node_modules\.bin\tsx.cmd guide-v2/check.ts staging $candidate all
```

Set `$candidate` to the full SHA-256 printed by `plan` and `$prior` to the pre-flight `status` value, initially `pilot`. Confirm each exit status, compare the full manifest with the intended build, and review the retrieval results before promotion. Only these commands move the pointer. Activation holds a transaction lock, checks the prior revision and verifies the target again. Retain the old build.

```powershell
.\node_modules\.bin\tsx.cmd guide-v2/release.ts activate $candidate $prior
.\node_modules\.bin\tsx.cmd guide-v2/release.ts status
```

To roll back, run `release.ts activate $prior $candidate` and recheck `status`. The `pilot` pointer restores the limited legacy path. New full-corpus reader search then has no active build. A pointer change is independent of the Lambda version, content channels and stored progress.

## Test real answers

Use `hosted.ts` for authenticated acceptance. Match `SS_GUIDE_MODEL` to the published Lambda version. Check the model and the reserve in `hosted.ts plan all` first. Set `SS_GUIDE_PROBE=bounded`, `SS_TARGET=soulstride-staging`, `SS_GUIDE_INVITE_FILE` to a disposable adult cloud tester's 43-character invitation in a private file and `SS_GUIDE_REPORT` to a new private absolute `.jsonl` path. Both files must be outside Git. The tester starts with zero usage. The script signs in, opts in to v2, sends the fixed scenarios with history off, checks the shared meter, revokes consent and closes the session. Retire the tester and remove the invitation even on failure.

* `hosted.ts candidate food` calls an explicitly published numeric `SS_GUIDE_FUNCTION_VERSION` of `soulstride-staging-api` using the staging AWS profile and Sydney region.
* `hosted.ts gateway all` exercises the deployed gateway at `SS_ORIGIN`, a Sydney execute-api HTTPS origin. Use a new tester and archive per run. The suites are `food` (4 linked turns), `variants` (5), `heldout` (38), `locations` (12) and `concepts` (9). An optional 1-based inclusive range cannot start inside a thread.
* `hosted.ts candidate conversations` and `hosted.ts gateway conversations` exercise the ten linked personal, decision and topic-change examples. `hosted.ts gateway unseen` runs 12 additional prompts fixed before these implementation changes. These two suites are separate from the historic 68. Review against `conversations.ts` and `holdout.ts` without importing test material into the deployed code. A `conversation` case permits actual uncited help and still requires a generation-sized receipt. A historical `ok` expectation remains strict.
* The harness stops at three operational failures. The A$0.25 per-process ceiling includes a full next reservation. Reconcile failures and known charges before any new process. Split at independent prompts if the reservation bound would otherwise be exceeded.
* The command prints the tested model, price version, per-turn reserve and hard process cap on `plan`. It uses one attempt and at most eight starts per minute. Verify no unacknowledged dispatch or unsettled hold before another run. Do not replay an uncertain charge. The private archive contains synthetic answers for independent review. Console output contains status, source IDs, timing and cost only.

For model evaluation before an API rollout, `compare.ts plan pro sample` and `compare.ts plan lite focused` inspect the alternatives. Replace `plan` with `run` only after checking cost and enabling `SS_GUIDE_COMPARE=bounded`, staging migration configuration and the AWS profile and region. Use a new private report file. This reads the active semantic build, optionally reuses synthetic query vectors, and calls Bedrock directly. It accesses no app account or conversation and changes no deployment or pricing. This diagnostic path has no second review call and cannot demonstrate the production release gates. A$0.55 per process covers settled calls and a full next reservation. Up to nine cases use one attempt each. Two invalid completions stop the comparison. A 26-second diagnostic timeout permits observing latency beyond the 13.5-second runtime generation limit.

To isolate a specific comparison, `compare.ts plan qwen single new-thread` accepts the name of a standalone synthetic case. Follow-ups require their original thread. Candidate modes are `lite`, `pro`, `qwen` and `oss`. Only Lite and Qwen have selectable application rates. The optional `SS_GUIDE_REJECTED=synthetic-only` adds rejected answer text to the private comparison archive only, disabled for OSS. Keep it unset for ordinary checks. Neither the hosted harness nor Lambda logs rejected text. Ignore provider reasoning blocks and reject unstructured extra prose.

Always read representative responses in each language. Check the question, the actual cited passage, the scope of any interpretation, practical help, tone and conversational continuity. The harness checks exact locations, stored quotes, script, status, abstentions and meter receipts. A resolvable citation alone cannot establish relevance or entailment. A provider refusal, truncated result, broken support label or unsafe attribution must remain distinct from honest uncertainty about evidence.

For an interrupted run, compare the last dispatch with its receipt and ask the operator to reconcile the disposable tester’s server ledger. A completed server request may have no locally received result. Include the amount in the cost total and exclude the missing result from quality and latency measurements. Retire that test identity. Resume later independent cases with a new tester, a new report and an explicit range. Never count a missing answer as an evidence abstention.

## Cost and retention

One reservation covers the complete turn. The 19-second application window bounds routing (up to 4.3 seconds), a single embedding (up to 3.5 seconds), writing (up to 13.5 seconds) and verification (up to 4.5 seconds). Every stage is constrained by the remaining time. A received but inadequate response can get one fresh draft, only when 5.5 seconds and enough tokens remain. A correction receives specific instructions selected by a fixed issue label. A draft that passed deterministic checks may accompany an editorial request about focus, a decision or uncertainty as untrusted data for the same turn. It never enters history, logs or usage records. When the check finds a missed contact boundary, the new draft uses the private speech constraints and no source.

Qwen uses a single JSON object for a routed response with source context, or for a corrected draft. A malformed JSON object switches the single correction to the reply tool. Other turns use the reply tool. The service chooses this protocol before dispatch, using the same required fields in both. It rejects duplicate JSON fields, mixed prose and incomplete stops. A tool response that finishes without a tool cannot silently become an answer. Both protocols face the same validation and final review. If an optional attempt to improve a valid uncited candidate returns an unreadable JSON object, the original candidate can go to its first independent review. An unsafe or filtered result, a rejected review or a missing receipt cannot trigger this path.

The service logs fixed failure categories for contact, decisions, source claims, quotation marks and malformed responses. It logs no matched text. Filtered outputs, safety rejections, unacknowledged dispatches and timeouts never trigger another attempt. After a cancellation or change of consent between calls, settle each known charge. A lost receipt keeps the conservative allowance on hold. Guide and Live share a server-enforced A$10 per member per UTC month. Index construction, operator-only calls and fixed infrastructure are separate. Prices and expiry are in `../pricing.ts`.

The [Sydney Bedrock price list](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonBedrock/20261211204013/ap-southeast-2/index.json) gives per-token USD nanodollars of 27 for Titan rounded up from 26.004. The Qwen standard entries are S6S262W8M2584SQV and CTDGQ966MVU9K297. The [Bedrock endpoint guide](https://docs.aws.amazon.com/bedrock/latest/userguide/endpoints.html) confirms equivalent token prices on the two Bedrock endpoints. The app uses the regional runtime endpoint only.

| `SS_GUIDE_MODEL` | Card | USD nanodollars per token in / out | Maximum reservation including Titan |
| --- | --- | ---: | ---: |
| `amazon.nova-lite-v1:0` or unset | `au-20261211.2` | 63 / 252 | A$0.036187 |
| `qwen.qwen3-235b-a22b-2507-v1:0` | `au-20261211.3` | 227 / 907 | A$0.129409 |

The region, rate and model are selected together. Unrecognised settings fail closed. There is no transport retry or model substitution. Publish a version with the prior selection and matching IAM access to roll back independently of the index. Reservations cover 8,192 query embedding tokens. Routing (up to 128 tokens), the original answer, any rejected review and corrected answer share 768 output tokens. A review has up to 128 output tokens. Only the final review has a separate allowance. A single call can consume at most 300,000 input tokens. All prior receipts together must fit within 32,000 before a new call, giving a combined maximum of 332,000 input tokens. These limits cover both the [256K Qwen context](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-qwen-qwen3-235b-a22b-2507.html) and the [300K Lite context](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html). Managed requests use at most 384 output tokens and no extra draft. The final reply must fit 240 characters for a managed profile and 740 for other readers.

The [Reserve Bank exchange rates](https://www.rba.gov.au/statistics/frequency/exchange-rates.html) supplied USD 0.6494 per AUD for 11 December 2026. Add a 10% margin then round each ledger entry up to whole micro-AUD. Refresh provider prices and FX before 10 January 2027 UTC. Expired pricing blocks paid calls.

For a continuation, the app may provide up to three prior turns. With optional history disabled a successful turn leaves only a citation ID or an uncited marker for up to 20 minutes. The marker admits recent context on the same thread without suggesting a prior source. Opted-in server history keeps up to 40 cited entries, expiring after 30 days since the last saved answer. Managed profiles are limited to approved prompts in the exact locale and scope and have no saved conversation. Request cancellation and newer turns invalidate stale generations. Generated text cannot select a citation by supplying its own line ID or quotation.

## Measured retrieval results

The 38 reserved prompts were recorded before the replacement retriever. The evidence rubric uses acceptable exact occurrence IDs and six controls. Queries stay outside production examples. The comparison uses real cached Titan vectors and the same retrieval code in PGlite. These are retrieval metrics, separate from hosted generation and Android review.

| Retrieval | First evaluation top 1 / top 3, out of 32 | Later regression top 1 / top 3, out of 32 |
| --- | ---: | ---: |
| Legacy pilot | 1 / 1 | 1 / 1 |
| Lexical | 21 / 26 | 24 / 29 |
| Semantic signal without lexical terms | 17 / 20 | 16 / 16 |
| Combined | 26 / 28 | 28 / 31 |

The first combined staging check repeated 26 / 28 with all six controls clear and 12 / 12 exact locations in three scripts at Angs 2, 694, 1419 and 1430. Retrieval p50 and p95 were 579 and 727 ms excluding model calls. The later combined regression had no empty positive cases, six clear controls and 12 / 12 exact locations. Its English, Hindi and Punjabi top 1 / top 3 were 14 / 15 of 16, 8 / 8 of eight and 6 / 8 of eight. The first semantic-only run found no correct Punjabi top-three result among eight. Script and vocabulary matching remain important.

The 40 development cases gave 28 / 32 of 34 with six clear controls. A separate challenge covering four passages without reading notes in three languages started at 2 / 4 of 12 combined. After adding source-verified vocabulary the same cases gave 11 / 12 combined, 12 / 12 lexical and 0 / 0 raw cosine. This is a regression after examining failures. It does not demonstrate universal recall across 1,430 Angs.

The checked cache contained 5,731 distinct primary and note inputs, 3,426,273 reported input tokens and A$0.159574 in estimated charges. The 90 synthetic query embeddings used another 3,396 tokens and A$0.000196. No unresolved dispatches remained. These figures exclude the access sample, comparison calls, authenticated acceptance and fixed hosting.

`test/guide-context.test.ts` builds both prompt sizes at all 60,555 possible focus occurrences. It verifies the supplied text, focus position, headings, rahao and neighbouring lines, checks that independent review retains the wider text and tests the three largest distinct groups alongside maximum-length Punjabi questions and bounded history on both selectable models. `test/guide-observations.test.ts` checks every paired reading in all three languages, including slot selection and invalidation after a witness changes. These checks make no provider calls.

## Hosted answer checks in staging

The v8 regression exercised 29 calls against a published candidate and 38 through the gateway. All 67 had the expected status. These included 49 generated replies, 12 exact locations across three scripts and six controls. All 61 positive responses had a resolvable original. The reserved rerun reached a predeclared acceptable occurrence on 29 of 31 positive cases. The additional nine concept checks met their occurrence rubric. One previously interrupted reserved case was excluded. The received cases cost A$0.057967, with combined median 5.460 seconds and p95 10.655 seconds. On manual engineering review, 26 of 49 generated replies both met the concern and gave a strong next step. Hindi and Punjabi phrasing and practical specificity remained uneven.

The v9 gateway then received 15 fresh synthetic queries, five per locale, independently of those regression cases. Twelve replies included a citation, one gave useful guidance without a source and two were unavailable after the quotation guard fired. All twelve originals resolved exactly. The answer review found six strong links, two partial links and four inappropriate connections, including a wrong author and image and a potentially harmful suggestion to stay silent under mistreatment. Of the three new imagery questions, one selected a matching passage but omitted its key connection. The other two selected different images. No fabricated direct quotation was found. The fresh run cost A$0.024105 with median 9.893 seconds and p95 11.932 seconds. These are results for the tested versions only. Fresh performance remains a substantive release limitation. The synthetic challenge lives in the opt-in operator suite. The response archives stay outside the product and Git.

The follow-up regression tests use those disclosed weak cases. A named author now constrains the actual source row, even without a recognised image. When the question also contains concrete objects, the same passage must support them, up to two independent cues. Multiple spellings of one word count once. Exact locations remain separate from conceptual questions. The response checks reject directions to endure mistreatment, stay silent or conceal abuse. The later single-message path validates the whole response and never drops a preface. This bounded filter cannot establish the safety or accuracy of every generated response.
