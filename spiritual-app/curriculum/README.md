# Reviewing the SoulStride course

Run from `spiritual-app` with the lockfile dependencies installed.

```sh
npm run verify
npx --no-install tsx curriculum/preview.ts
```

The default preview uses the revised course compiled by `revision.ts`. Pass `--archive` to inspect the immutable 1.8.0 source. For independent review, generate the blind copy first. Run `npx --no-install tsx curriculum/preview.ts --blind` to write `dist/preview-blind.local.html` with randomized alternatives. The blind file omits option IDs, keys, rationale, learning goals and the anticipated misconception. A reviewer should record their choices, the point, the appeal of each distractor and any second defensible answer before opening the keyed copy. Match the option text across the copies since order varies.

Open [the local review page](./preview.local.html) after running the second command. It is a standalone HTML file. Select a stage to compare the three languages, a language to compare four contexts, or both to follow one learner. Expand the passage to see each occurrence, editorial status and reuse decision. Every keyed option appears beside its own feedback and stable ID. Rebuild after changing the source files. The output is ignored by Git.

The preview renders the authored variants. Verify that they match the distributed blocks with the wire checks below. [The release ledger](ledger.json) records first publication by objective and lists work still in review. The notes linked from the ledger distinguish taught themes, context, repeated lines and disputed interpretations. Detailed source and progress checks run in the same verification command.

## Revised course review

```sh
npx --no-install tsx scripts/course.ts
node --test scripts/review-choices.test.cjs scripts/review-choices-delta.test.cjs
node scripts/review-choices-v2.cjs
node scripts/review-choices-delta.cjs
node scripts/ledger.cjs --v2 --candidate
```

The v2 checks require the compiled catalogue, every content-addressed block and the offline review projection. These commands verify the block and projection agree for every title, profile, activity, answer and quotation. They also check lesson order, contiguous occurrences and complete source groups. The candidate ledger goes to `dist/ledger-v2-candidate.json` and leaves the published journal unchanged. After confirming deployment use `node scripts/ledger.cjs --v2 CONTENT_COMMIT ANDROID_BUILD NEXT_OCCURRENCE` with the 40-character commit and the exact next occurrence from the candidate. This appends a distinct journal under `courseV2` in `ledger.json`. The original ledger fields describe v1. New entries give the complete span including context, any heading, invocation and surrounding rahao, a teaching aim, the scope note and counts of activities. A highlighted span does not imply every word in it has been assessed.

`dist/choice-review-v2.json` reports results by language, stage, task type and option count. Chance is the mean of one divided by the number of options on each item. Choosing the longest or shortest receives proportional credit for tied options. Position counts describe editorial order before shuffling. Character counts use Unicode code points. Word counts use whitespace. The review list marks at least 60 questions with a gap exceeding ten percentage points. The near-duplicate list compares sets of normalized words within each profile, flagging 85% overlap for prompts and 80% for options. Deliberate reordering tasks may match. Inspect the actual words, meaning and timing of the explanation before editing.

To check the impression that a lesson has been repeated, distinguish similar answer choices within a single question from similar prompts across questions for the same learner. The read-only delta command above reports both. Give it two verified local review projections, older first, to check progress compatibility as well. For example, run `node scripts/review-choices-delta.cjs path/to/previous/course-v2.json dist/course-v2.json`. This compares source IDs, sequence, prerequisites, profile and exercise identities, outcome keys and ordered option concepts. It also counts profiles with revised text. Verify actual device progress separately.

For the candidate ending at Siree Raag 91, the check against 2.6.0 retained 151 objectives, 1,812 profiles, 9,105 question identities and 26,088 options. Nineteen profiles received wording edits. The additional 34 objectives start at `sg.38.JGMR`. The complete reading span ends at `sg.50.TTRY`. The next source occurrence is `sg.50.KKS0`. Consult the release journal to check which edition was actually published.

Across all 11,145 questions, including recalls, 4,968 distinct prompt strings reflect shared reading tasks across ages. No two prompts for the same language and stage crossed the 85% similarity threshold. The 631 flags concerned answer choices within 371 questions. Removing identical pairs of answer text across profiles left 190 pairs. Of those, 150 changed the order of the same words and 40 made other close distinctions, such as which image goes with each noun, which quantity is included, or whether a second circle lies outside the first. These comparisons need a reader to check the meaning. None of 202 slices with at least 60 items exceeded the ten-point length threshold.

Independent blind review covered 653 sample responses in 47 sets across English, Hindi and Punjabi. The submitted answers matched all 653 keys. Three further checks after separating the fair and chat scenarios also matched. Review led to tighter shift-coverage constraints, a distinction between feelings and participation, photo consent without exclusion, a more precise timing question, river-image ordering without a first-word clue, a clearer distinction between a prayer and a guaranteed result, and a clearer direction for the parent-to-child arrow in Pauri 16. These were editorial checks by a second Codex agent. They do not establish scholarly approval, community endorsement or comprehension by learners.

## Original pilot

| Objective | Source | Reading and practice | Limits |
|---|---|---|---|
| `japji.mool` | `jp.001` | Read ੴ with ਨਿਰਭਉ and ਨਿਰਵੈਰੁ. Identify whose qualities are described and distinguish this from advice to a reader. | The whole opening line is shown. Additional terms still need individual study. |
| `japji.time` | `jp.002–004` | Identify the title, then follow the recurring ਸਚੁ across time. Examine a change in a learner's life or the structure of the verse. | The title is structural. The two lines of the salok belong together. |
| `japji.28` | `jp.292` | Read fellowship and mastery of one's mind together. Respond to a friend's win or a colleague's practical needs. | [The complementary lessons](yogis/NOTES.md) cover the surrounding lines without changing the identity of this one. |

Each objective has 12 authored variants, at least two questions and one later recall. Reflections are optional and ungraded. The explanations and pronunciation aids are separate from the original wording. The Reader includes a separately attributed historical English translation on jp.292. See [source evidence](../sources/README.md).

## Private publication history

| Edition | New coverage | New objectives | New variants |
|---|---|---:|---:|
| 1.0.0 | Opening and original pauri 28 sample | 3 | 36 |
| 1.1.0 | [Pauris 1–3](path/NOTES.md) | 5 | 60 |
| 1.2.0 | [Pauris 4–7](path/NOTES.md) | 5 | 60 |
| 1.3.0 | [Pauris 8–11](path/NOTES.md) | 4 | 48 |
| 1.4.0 | [Pauris 12–15](assent/NOTES.md) and [16–19](creation/NOTES.md) | 11 | 132 |
| 1.5.0 | [Pauris 20–23](bathing/NOTES.md), [24–27](wonder/NOTES.md), [28–31](yogis/NOTES.md), reusing the sample once | 15 | 180 |
| 1.6.0 | [Pauris 32–35](realms/NOTES.md), [36–38 and closing salok](closing/NOTES.md) | 10 | 120 |
| 1.7.0 | [So Dar, first shabad, Angs 8–9](door/NOTES.md) | 3 | 36 |
| 1.8.0 | So Dar, [second](measure/NOTES.md), [third](hunger/NOTES.md), [fourth](companion/NOTES.md) and [fifth](care/NOTES.md) shabads, Angs 9–10 | 6 | 72 |

This covers 469 consecutive source occurrences including headings, with distinct occurrences retained for the parallels between Japji pauri 27 and So Dar. Each profile studies selected themes in context. Line coverage does not imply a test of every word. All five So Dar shabads are now in the course. The next assignment begins at `sg.10.5Z1H`, the heading of `group.823` in So Purakh. Follow the [course source inventory](../sources/course-map/README.md) when planning compositions through the end of the group crossing Ang 100.

## Review and regressions

Run `npm run pack:build` followed by `node scripts/review-choices.cjs` for a check on the signed-off edition or a candidate. This reads the manifest, checks the digest and writes a local `dist/choice-review.json` indexed by objective, stage, language and exercise. A learner sometimes has a visual clue even when answer positions are random. The tool flags cases in which the correct option is strictly the longest by Unicode code points or by whitespace-delimited word count. Ties do not count. These measures do not predict the exact rendered width or a learner's decision.

| 1.8.0 application questions | Total | Key longest by characters | Key longest by words |
|---|---:|---:|---:|
| English | 122 | 83 | 77 |
| Hindi | 122 | 94 | 87 |
| Punjabi | 122 | 91 | 86 |
| All | 366 | 268 | 250 |
| Of those, new in 1.8.0 | 51 | 35 | 36 |

For the next editorial revision, first examine the distractors in the pricing and singing scenes in `sodar.2.opening` and `sodar.2`. Give each option a believable reason. Shorten answers where they carry their own explanation, moving that explanation to feedback. Recheck each answer independently after editing. Keep previous editions reproducible and preserve the approved sample. This diagnostic does not rewrite a lesson or decide how to score a learner.

The owner's approval concerns the example and editorial approach. The validator checks the structure of a batch against the host corpus. Independent review should still check the meaning, register, reading level, distractors and whether a second option could plausibly be just as sound.

For example, the final editorial test keeps the entire pauri 28 quotation intact and changes the keyed response from `listen` to `wait`. Both IDs exist. Structural validation passes. The sample comparison fails because it would teach that all disappointment must disappear before congratulations can be sincere. A short pause is legitimate. The claim about emotional purity is what needs correction.

A batch should be reviewed in source order and in all three languages. Confirm the opening introduces the One, and a reader's nervousness is never graded. Check that the final word of each phrase in the salok is present. In pauri 28, check that the person with school pickup still has the freedom to seek a fair arrangement. Compare the earlier and later situations for each stage. Record unresolved wording and interpretation with the affected objective and profile.

The authoring inputs are versioned TypeScript data. `option` and `ask` only group supplied fields into the shared contract. The preview, validation and tests require no generation endpoint or API key.
