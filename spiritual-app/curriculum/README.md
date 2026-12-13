# Reviewing the SoulStride course

Run from `spiritual-app` with the lockfile dependencies installed.

```sh
npm run verify
npx --no-install tsx curriculum/preview.ts
```

Open [the local review page](./preview.local.html) after running the second command. It is a standalone HTML file. Select a stage to compare the three languages, a language to compare four contexts, or both to follow one learner. Expand the passage to see each occurrence, editorial status and reuse decision. Every keyed option appears beside its own feedback and stable ID. Rebuild after changing the source files. The output is ignored by Git.

The page renders the exact pack consumed by the app. [The release ledger](ledger.json) records first publication by objective and lists work still in review. The notes linked from the ledger distinguish taught themes, context, repeated lines and disputed interpretations. Detailed source and progress checks run in the same verification command.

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
