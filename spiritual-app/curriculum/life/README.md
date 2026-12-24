# Teaching stories

Read the whole shabad or Pauri in the checked reader, including its neighbours, pause and source notes. Inspect the earlier variants from the archived 2.7.0 projection. Decide what the source alone contributes. A story needs an unresolved moment and a credible cost. Use different pressures, choices, feedback, later consequences and review situations at each stage. Leave feelings ungraded. Keep spiritual terms in intelligible context and distinguish current applications from the passage.

One file per reviewed unit in this directory. Import `story` and `type Unit` from `./author`. Export a named constant of type Unit. The lead registers it. Use the continuing ID and put all original IDs including that one in origins, in their earlier order. One or more focus arrays each list every consecutive exact ID in that short excerpt. Lead with the most useful anchor. Surrounding source groups open in full. Include movement, insight, tension, change, later and caution as short editorial notes in English. The likely misunderstanding goes in mistake as [English, Hindi, Punjabi]. Optional topic uses the existing themes. Retain useful glossary terms for optional study.

Each of child, teen, young and adult uses story with three backtick strings, in English, Hindi and Punjabi order. Write each naturally. Match the semantic labels and order across translations. One line per field. The following describes the syntax.

```
# Title
scene Story
~ Optional private question
= Possible reaction | Warm response
= Another reaction | Response
read Brief explanation of the actual teaching
? shortKey | Situation or new consequence (optional) | Question
+ optionKey | Answer | Specific feedback
- otherKey | Tempting alternative | What this protects and misses
- thirdKey | Another credible option | Distinct response
take What I can carry from this
today Something I can try, remember or ask myself
@ differentKey | New situation | Recall question
- optionKey | Choice | Feedback
+ otherKey | Choice | Feedback
```

Omit the ~ and = rows if the scene needs no private pause. You can put one scored ? question with options before read instead. Use one or more scored ? decisions after read, with a consequence when useful. For a short question use `? key | Question` or `@ key | Question`. Use short semantic ASCII keys, distinct within a story. Two or three options can work. Vary key position, length and phrasing. No choice or feedback can be empty. Do not use the pipe character inside a field. No generated dialogue or machine translation. The whole story must work with Gurmukhi hidden for English and Hindi.

Before looking at answer keys, have a different reviewer explain the teaching, choose, describe the appeal of the alternatives and challenge ambiguous or generic tasks. Inspect their feedback and improve the actual wire edition.

## Trace an earlier lesson

After `npm run pack:build`, use `node scripts/decisions.cjs`. The local `dist/decisions.md` follows each old ID to its current story. `dist/editorial.json` stores the exact focus and surrounding IDs, optional terminology and author’s notes, separately from the signed content objects. The build checks every old occurrence is still reachable. It counts a passage as excerpted only for the lines explicitly selected. Neither an unchanged archive row nor a lesson with the same title proves editorial review.

For 2.9.0 run `node scripts/teaching-review.cjs --release --through-sohila` and `node scripts/decisions.cjs --through-sohila --write`. Verify the committed table with `node scripts/decisions.cjs --through-sohila --check`. Both scripts enforce 77 prior IDs covered by new lessons plus 108 unaltered Siree Raag objectives. Without the scope flag a release requires a full rewrite. A table describes a candidate. The publication ledger and the live manifest establish which version is active.

Teaching 2.10.0, the Ang 100 edition, compiles these files together with every lesson in `siree/` and `maajh/` (see [the Ang 100 authoring contract](../ang100/AUTHORING.md)). Build and check it with `npm run pack:build:next` and the steps in [RELEASE.md](../ang100/RELEASE.md). Before editing a lesson that shipped in 2.9.0, run `node scripts/freeze-29.cjs <file>.ts` so 2.9.0 still reproduces.
