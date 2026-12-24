# Authoring the Ang 100 edition

This is the shared contract for every writer, reviewer and integrator working on Teaching 3.0.0. It extends [the manuscript format](../life/README.md). The unit plan in [plan.json](plan.json) lists all 237 Siree Raag and Raag Maajh review units from `group.4ZR` (Ang 14) through `group.8Q6` (Angs 100–101). 91 units replace the 108 deferred 2.7.0 Siree stories. 146 units are new, starting at `group.0T7` on Ang 50.

## What a lesson must do

- Read the whole unit before writing: every line, the rahao and its refrain, the heading, the author, the neighbouring shabads and any linked salok/pauri or dakhna/chhant pair named in `context`. Use `sources/aids/siri-1.json` … `siri-11.json` (line notes in English, Hindi, Punjabi keyed by occurrence ID) and cross-check meaning against at least one credible reference such as [SriGranth](https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=50) (change `Param` to the Ang) or [Gurugranth Darpan](https://www.gurugranthdarpan.net/0050.html) (four-digit Ang). Consult them for meaning. Never copy their wording.
- Decide what this unit uniquely contributes. Ask: if I replaced the shabad with an unrelated quotation, would the lesson still work? If yes, it is too generic. Deepen it.
- Open with a vivid, specific dilemma in which the reader recognises their own mind before any term is taught. A small moment of recognition, the source placed in its context, an insight and one doable next step. Vary the structure across lessons. No copied reels, generic motivational slogans, forced happy endings or invented Gurbani.
- Keep distinct: the canonical text (shown by the app from the occurrence IDs), what the passage says, an interpretive reading, and a modern application. Name the Guru or Bhagat in the `read` field the way the existing lessons do. Say "one reading" when readings differ consequentially.
- Preserve Naam, Hukam, haumai, maya, seva, simran, Gurmukh/manmukh and the bride imagery in their own context. Do not turn the source into a promise of success, a threat of divine punishment, a diagnosis, a universal rule, or a verdict on someone’s worth, birth or lineage. Do not infer that family, work, service or possessions must be abandoned. Distinguish SGGS from Rehat codes and later tradition.
- Keep contemplative passages contemplative when a tidy practical rule would distort them. Imagery of death, the messenger of death, the bride and the Husband Lord, the merchant and the trader is spiritual imagery. Teach it without fear-mongering or literalism.
- Stages differ in substance, not just names. Child: concrete choices a child can actually make (school, siblings, friends, pets, games, chores), short sentences. Teen: school, friends, family rules, online life, sport, first jobs. Young adult: study, early work, housemates, relationships, money, parents. Adult: a variety of responsibilities and relationships (parenting, caring for elders, managing people, illness, grief, money, community, marriage, migration). Do not just swap school for office.
- Each scored decision offers two or three credible responses. Explain the attraction and the limitation of every option in its feedback. No trick questions, no thin word matching, no single saintly option, no hinting through length or position. The correct answer must not be reliably the longest. Use `~`/`=` optional private reflection only where it helps; it is never scored and never sent.
- The delayed `@` recall tests the same insight in a genuinely different setting.
- Never score faith, grief or private feelings. No jargon walls. Optional vocabulary belongs in the glossary, not the story.
- English, Hindi and Punjabi are each written naturally, not word-for-word. Hindi in Devanagari, Punjabi in Gurmukhi. Match semantic keys, option order and answer identities across languages (the parser enforces this). Use ’ and “ ” typographic quotes consistently with the existing files. Never use `|` inside a field.
- A learner who hides Gurmukhi must be able to finish. Never ask the learner to read Gurmukhi or match spellings.

## Audit findings every writer must avoid

The [lesson audit](AUDIT.md) of all 166 lessons in 2.9.0 found course-wide tells. Do not repeat them.

- **Question-mark cue.** When exactly one option is phrased as a question, it was the key in 89% of items. Mix question-form options among keys and distractors, or avoid them.
- **One decision type.** 80% of items offered only lines of speech, which turned passages into etiquette coaching. Vary the decision: what to do, what to stop doing, what to notice, how to read a situation, what to prioritise, what to let go of, what to ask of oneself. Speech is one kind among many.
- **Two options by default.** 87% of items had two options. Use three credible options in most adult, young and teen items and in many child items.
- **Learnable distractors.** Never reuse a recognisable wrong-answer pattern such as “that’s how I’ll know Waheguru…”. Wrong options must not state the misconception as doctrine so plainly that matching the `read` finds the key.
- **One misconception for four stories.** The `mistake` must fit every stage’s story. If it doesn’t, the stages are teaching different things — fix the stories.
- **Recall in the same plot.** The `@` recall moves to a genuinely different setting and tests transfer of the insight.
- **Repeated people and plots.** Grandparents, cousins, aunts, housemates, the name Noor, credit theft and gift-as-debt plots are already overused. Vary relationships, places, work, faiths, abilities and family shapes; vary names (Sikh, Punjabi, Hindi-speaking and other names) and genders.
- **Gendered Hindi and Punjabi.** 127 of 232 Hindi variants used masculine-only first-person forms while the English was neutral. Balance protagonists’ genders across stages and lessons and keep each language natural.
- **Devotional-word cue.** If the key is the only option that says Waheguru, Naam, Guru, prayer or paath, the word finds the answer. Let distractors use devotional language too (devotion misapplied is a real temptation), and never score a spoken prayer as the only right response.
- **Echoing the teaching.** A question that names the passage’s image, or a key that repeats the `read` text, can be solved by matching. Test the insight in the person’s own terms.
- **Solvable by ordinary decency.** If plain kindness, manners or common-sense advice picks the key, the rivals are not credible. Each rival should be something a thoughtful, decent person might genuinely choose, so only the passage’s insight separates them.
- **Over-correction.** “The key is never the longest” and “the only devotional option is always wrong” are cues too. Let length, devotional wording and question form fall on keys and rivals alike.
- **Word lookups.** Never ask the learner to find a word or position in the Gurmukhi. Someone who hides Gurmukhi must be able to answer everything.

## Files

One TypeScript file per lesson:

- Siree Raag: `curriculum/life/siree/<CODE>.ts`, Raag Maajh: `curriculum/life/maajh/<CODE>.ts` where CODE is the group code (`0T7` for `group.0T7`). A second lesson from the same group appends a short slug, e.g. `0T7-guest.ts`.
- Import with `import {story,type Unit} from '../author';` and export one `Unit` constant named `s_<CODE>` or `m_<CODE>` (plus slug).
- **Lesson IDs.** For a rewrite unit use the plan’s `primary` (an existing ID like `siree.44`) and list every `prior` ID of that group in `origins`, in their earlier order. For a new unit use `siree.<CODE>` or `maajh.<CODE>` and set `origins` to `[<that same id>]`. A second, distinct lesson from the same group uses `<primary>.<slug>` with `origins: []`. If a coherent teaching truly spans two adjacent groups, one lesson may claim both groups’ origins; record why in both decision maps.
- `focus`: one or more arrays of consecutive exact occurrence IDs from the unit, all by the same author. The first array opens the reader and becomes permanent once shipped. Choose the lines that carry the insight, usually including the rahao. Do not mark the whole unit as focus by reflex.
- Decision map: `curriculum/ang100/units/<CODE>.json`

```json
{
  "group": "group.0T7",
  "read": "Plain-English account of the whole unit: speaker, rahao, images, movement and how it ends.",
  "references": ["https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=50"],
  "insights": [
    {"id": "0T7.1", "insight": "…", "evidence": ["sg.50.0AYA", "sg.50.JHK4"],
     "misunderstanding": "…", "change": "What might change for a person", "lesson": "siree.0T7"}
  ],
  "lines": [
    {"from": "sg.50.KKS0", "to": "sg.50.KKS0", "role": "heading", "lesson": "siree.0T7", "why": "…"},
    {"from": "sg.50.0AYA", "to": "sg.50.XD39", "role": "focus", "lesson": "siree.0T7", "why": "…"}
  ],
  "gaps": []
}
```

`lines` runs cover every occurrence of the group in order, exactly once. Roles: `focus` (excerpted and taught), `support` (taught as evidence without being the excerpt), `repeat` (a refrain or repeated line taught elsewhere in the unit), `heading` (raag/mahalla/ghar headings, invocations, numbering-only lines), `context` (read in place but not the teaching’s centre). `why` is a short specific rationale. Every insight names its lesson. An insight left untaught has `"lesson": null` and a matching entry in `gaps` with the reason.

## Rules the compiler enforces

See [RELEASE.md](RELEASE.md). The edition ships as Teaching 2.10.0 on the existing pointer, so every installed Preview 120 receives it.

1. One author per lesson across all excerpts. In the Siree Raag Vaar a salok and its pauri are by different Gurus and need separate lessons; consecutive saloks by the same Guru can share one.
2. A lesson that claims several groups must excerpt at least one line in each of them.
3. A lesson whose ID is a source identity (`siree.<CODE>`, a prior `siree.N`) must list that ID in `origins`.
4. Every new lesson sets `topic` (one of listen, trust, belong, praise, wonder, practice, courage, humble, giving, time, truth).
5. A published 2.9.0 story keeps its first excerpt (`focus[0]`).
6. Before editing a published 2.9.0 lesson file in place (curriculum/life/*.ts), the lead freezes it with `node scripts/freeze-29.cjs <file>.ts`.

## Check before handing over

```powershell
node --import tsx scripts/ang100-check.ts curriculum/life/siree/0T7.ts
```

It parses all twelve profiles with the shipped parser, resolves excerpts against the pinned reader and validates the decision map. Read the `note` lines: a clearly longest key is a cue to rebalance, not a rule.

## Independent review

A different agent reads each batch blind: it receives the rendered story without answer keys, explains the source-specific insight in its own words, chooses an answer for every decision with shuffled options, names the appeal of each rival and judges whether the recall transfers. Language quality and spiritual fidelity are reviewed separately. Every disagreement or ambiguity is fixed in the manuscript. AI review is never labelled scholarly or native-speaker approval.

## Calibration examples

See the brief examples on `japji.3.voices`, `japji.28`, `siree.44` (Ang 30), `siree.9`, `siree.91`, Japji Pauri 33 (`jp.317`–`jp.324`) and the first new shabad `group.0T7` on Ang 50. In `group.0T7` (Guru Arjan Dev Ji, Ang 50) follow the temporary herdsman/visitor, the pause on loving service and singing the Lord’s praises, the pull of “mine” and remembrance of the Giver. Caring for what is entrusted is different from mistaking it for permanent possession. Return to Naam. Do not infer that family, service or possessions must be abandoned.
