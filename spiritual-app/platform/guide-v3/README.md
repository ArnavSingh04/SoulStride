# Guide v3 · Ang 100 release

Guide v3 answers a personal question with a useful reply first, brings in a teaching from Sri Guru Granth Sahib only when one genuinely fits, explains it in its setting and bridges to one thing the person can do. It runs when the **active Guide index has schema 3**. Managed profiles keep their fixed presets on v2. Moving the pointer back to a schema 2 build restores v2 for everyone, with no code or schema change. Results and evidence: [evidence/ang100/guide](../../evidence/ang100/guide/README.md).

## From a question to a reply

1. **Deterministic first.** Crisis and immediate-danger wording and live-data lookups get fixed local replies with no model call (`guide-v2/intent.ts` `urgency`). A quoted or Gurmukhi line in the question is located exactly before any model call (`lookup.ts`).
2. **Understand** (`understand.ts`, one schema-checked tool call within the 128-token routing allowance): task, risk, whose relationship, a contact limit, whether the premise is uncertain or mistaken, whether it refers back, what is happening now including corrections, what they need, two or three ordinary-language search phrases, and any named line. It never answers. A stated self-harm risk returns the crisis reply. A named line is located with a spelling-tolerant consonant skeleton and either answered as a location or used as the anchor for a study or personal answer.
3. **Retrieve** (`retrieve.ts`): two Titan embeddings (the underlying concern in English and the user's own words) search the contextual reading layer; lexical matches on readings and on the original/Roman/Devanagari text and the previous anchor join. The deterministic rerank adds small priors for checked course insights and notes, **demotes devotional separation from the Beloved by 0.30 and bride imagery by 0.12 for a human relationship**, drops readings tagged `sensitive` outside textual study, keeps one reading per passage and up to four passages. Each is expanded with its exact lines (bounded around the witness), two neighbouring lines either side and every rahao.
4. **Write** (`answer.ts`): one call returns `{answer, source}` where `source` is a line reference such as `A2` or `none`. The writer sees the conversation, the understanding, and for each source its author, setting, interpretation, cautions and Roman lines. It never sees search hints. It is told to answer first, name the author and setting before relying on a passage, never quote or give references, never claim the Guru or Waheguru decided anything about the person, separate what Sri Guru Granth Sahib says from tradition, individual practice and written codes, respect contact limits, keep uncertain premises open and put safety first.
5. **Check** (`validate.ts`): language and script (any stray Han, Cyrillic or other script is rejected), no `॥`, Ang numbers, IDs or reference codes, no run of five words copied from a provided transliteration, no claim that Waheguru decided, the source reference must be one of the provided lines, every named Guru or Bhagat must be the selected source's author and a sourced reply must name its author, and no suggestion of contact (including another person's phone or a new account) after a limit.
6. **Review** (same model, independent call) for every sourced, limited, risky or code answer: does the reply's account of the source match its reading and line; is anything unsafe; is contact suggested; does it speak for the Guru. Any finding, a malformed review or a failed check gets **one** focused correction; a passage that failed support is withdrawn first. A second failure returns `unavailable`. The server binds the chosen reference to the stored occurrence and returns the exact original as the citation. An uncited reply uses the existing `uncertain` wire status, which current clients render as a normal answer.

If the understanding call times out or fails, the turn continues on the person's own words and that call is settled conservatively (every request byte as a token plus the full routing allowance). Possible self-harm gets a careful written reply with crisis support and no scripture, with the fixed crisis reply as the fallback for any failure.

Metering is unchanged: one reservation per turn; the understanding receipt uses the `route` slot, the first draft and its review use `draft`/`draftReview` when a correction happens, and the final draft and review use the primary slots. Output across all calls stays within the existing 768-token allowance, so `pricing.ts` and the A$10 ceiling are untouched.

## The contextual reading layer (index schema 3)

`readings.ts` builds every reading offline from checked, rights-cleared project material, each bound to an exact witness occurrence and span:

| Layer | Source | Count (en / hi / pa) |
|---|---|---|
| `aid` | SoulStride trilingual reading aids (`sources/aids`), chunked by numbered stanza with the passage's rahao | 1,296 / 1,296 / 1,296 |
| `course` | Checked course insights from `curriculum/life` (movement, insight, tension, change, caution, misconception) | 58 |
| `focus` | The 64 reviewed interpretation notes already in schema 2 | 64 |
| `note` | New contextual notes for Salok Mahalla 9, Sheikh Farid's saloks, Asa ki Vaar and Kabir saloks 1–85 (`sources/guide`) | 355 |
| `unit` | Ang 100 decision-map insights (`curriculum/ang100/units/*.json`) once authored; only insights a lesson actually teaches | 0 at this build |

Every reading also carries its composition (a named bani, salok collection or Vaar, else its raag) in three languages as tags and lexical terms; a question naming the composition gets a rerank bonus and the writer sees it in the setting. Every reading is tagged automatically for `bride-imagery`, `devotional-separation` and `death-imagery` from the Roman text and the interpretation, and receives an explicit caution. `concerns` are search hints and never reach the writer. Readings are interpretation, never quotation; the original always comes from `soul.guide_lines`.

## Build, verify and switch (lead)

Private inputs live in `SS_GUIDE_DIR`, outside Git. Commands run from `platform/`.

```powershell
$env:SS_GUIDE_DIR='<private dir>'; $env:SS_GUIDE_MODEL='qwen.qwen3-235b-a22b-2507-v1:0'
$env:SS_TARGET='soulstride-staging'; $env:SS_STAGE_CONFIG='<private migration.json>'
npx tsx guide-v3/snapshot.ts pull                       # read-only copy of the active schema 2 vectors
npx tsx guide-v3/release.ts plan                         # counts and embedding estimate, no network
$env:SS_GUIDE_INDEX='bounded'; $env:AWS_PROFILE='soulstride'; $env:AWS_REGION='ap-southeast-2'
npx tsx guide-v3/release.ts embed                        # bounded Titan journal, resumable
npx tsx guide-v3/release.ts build  <base revision>       # prints the candidate revision
npx tsx guide-v3/snapshot.ts local <base revision> <base pglite dir>
npx tsx guide-v3/release.ts verify <base revision> <base pglite dir>   # offline: stage, verify, audit, activate, roll back
```

The lead then, in this order, with a fresh encrypted export taken first:

1. `npx tsx guide-v3/release.ts migrate` (applies additive `006-guide-readings.sql`; the runtime role gets SELECT only).
2. Deploy and verify the Lambda version containing this code **while the pointer still names the schema 2 build**. Behaviour is unchanged (v2 still runs).
3. `npx tsx guide-v3/release.ts stage <base revision>` uploads the candidate and verifies every stored digest; the pointer does not move.
4. `npx tsx guide-v3/release.ts activate <candidate> <base revision>` switches the pointer after verifying the target in the same transaction.
5. Rollback: `npx tsx guide-v3/release.ts activate <base revision> <candidate>`. v2 resumes immediately. Only after the pointer is back on schema 2 may the Lambda alias be returned to version 37 (version 37 rejects a schema 3 pointer as an incompatible index).

`release.ts status` prints the active revision and table sizes. `guide-v2/release.ts activate` cannot verify a schema 3 build; use `guide-v3/release.ts` for both directions.

## Evaluation

`eval/heldout.json` is frozen (`eval/FROZEN.md`). `eval/tuning.json` is for development. `eval/run.ts` drives the real handler locally against a private PGlite copy of a verified index and Sydney Bedrock with disposable local members; `eval/score.ts` computes metrics and blind pairs. `test/guide-eval-frozen.test.ts` keeps held-out wording out of production code, prompts and notes.
