# Lesson audit · Teaching 2.9.0 → Ang 100 edition

Independent editorial audit of all **166 playable lessons** in Teaching 2.9.0: 58 authored stories and 108 deferred Siree Raag stories from 2.7.0. It was written for the Ang 100 release run on 24 December 2026 (Sydney) against the brief’s §A “Write and review real lessons” and its “Examples for editorial judgement”. The machine-readable twin is [audit.json](audit.json). The authoring contract is [AUTHORING.md](AUTHORING.md) and the unit plan is [plan.json](plan.json).

**Status.** This is an AI editorial audit. It is not scholarly review and not native-speaker approval. Meaning was checked against the pinned source lines and the line study notes in `sources/aids`. Interpretive disagreements are flagged as such.

**Baseline.** `npm run pack:build` in `C:/ss2412/lessons` reproduces Teaching 2.9.0 with manifest `5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a` and review digest `32b97e39d5401490e56bbee56cbb14984eaddc182f1cb9003eb53d22755f0e15`: 166 lessons, 1,992 profiles. Every quotation below is from the rendered English unless marked otherwise.

## How it was read

- Rebuilt Teaching 2.9.0 in this worktree with npm run pack:build. The manifest digest 5dc80b17… and review digest 32b97e39… match the frozen baseline. All 166 playable lessons were read from dist/course-v2.json as the app renders them, with the source lines (Roman) and line study notes for each lesson’s context.
- For each of the 58 authored lessons, the English young adult, child and adult variants were read in full and the teen variant was read. Hindi and Punjabi were spot-read in 24 lessons. Mechanical script, length and gender checks covered all 1,992 variants.
- For each of the 108 deferred lessons, the English young adult variant was read in full along with the child variant. In the 2.7.0 format, 3 of 4 exercises and the recall are identical across all 12 variants.
- Every lesson was judged against the brief’s §A tests: the swap test, a vivid dilemma recognised before any term, credible options, cues, stage substance, transfer, fidelity and repetition.
- The reading was done in nine parallel batches under one rubric. The auditor then recalibrated decisions across batches and recomputed every option statistic from the pack. 577 of 578 cited phrases were matched mechanically against the rendered English. The one exception, in siree.10, paraphrases the line study note and is labelled that way.

Decisions:

- **keep**: the story and its teaching stay. The listed *option fixes* still apply before release.
- **revise**: keep the ID and rework as directed. Severity runs 1–5, where 5 means rewrite from scratch.
- **combine**: fold into the named lesson under the plan’s primary ID and keep both origins.
- **split**: write a second lesson `<primary>.<slug>` with `origins: []` (AUTHORING.md).

## Counts

| | keep | revise | combine | split | total |
|---|---|---|---|---|---|
| Authored 2.9.0 | 37 | 21 | 0 | 0 | 58 |
| Deferred 2.7.0 Siree | 0 | 74 | 32 | 2 | 108 |
| **All** | 37 | 95 | 32 | 2 | 166 |

The deferred lessons map onto the plan’s 91 Siree units like this:

- 74 single-lesson units are rewritten.
- 16 paired units combine their two prior lessons into one (32 prior IDs).
- 1 paired unit, `group.9YX` (`siree.3` + `siree.3.beside`), splits into two lessons.

That makes 92 Siree lessons. The severity spread across the deferred lessons is 22 at 3, 60 at 4 and 26 at 5. Only one of them (`siree.77`) passes the swap test.

None of the 37 authored “keep” lessons can ship untouched. Each carries the course-wide option fixes under Findings, and 33 of them have at least one lesson-specific fix listed.

## Prioritised rewrite list: authored stories

All 21 authored revisions, most important first. The ranking weighs severity, fidelity risk, the brief’s named cases and how early a learner meets the lesson. All 108 deferred stories are already scheduled for rewrite. Their named cases and the material worth carrying forward follow the authored list.

| # | Lesson | Sev. | Why | What it should become |
|---|---|---|---|---|
| 1 | `japji.33` | 5 | It fails the swap test. In “Who gets Friday?” the clash between an aunt’s gift and a paid booking is answerable without the Pauri. The focus skips jp.320–322, the jor litany and “jis hath jor” survive only in the read, and the rivals are straw (“If I take enough pictures for the family I’ll finally get an equal say”). | Rewrite it as the brief’s claimed-power story, already in progress. A sibling says “You promised we’d get in.” The choices separate repair (“I was wrong to promise you a place. I can sit with you now…”) from false control and from fatalism. Walk the jor list (speech and silence, asking and giving, life and death, rule and wealth, understanding, release) and land on the One in whose hands power rests. The recall: a friend gets in, so what does either result prove about anyone’s worth (utam neech na koe)? Keep the adult hospital promise (“Promise me I’ll drive you home again”) and the teen who froze (speech not in our power). |
| 2 | `sohila.1` | 4 | It is the only authored lesson with a fidelity concern. The appointed wedding day, and the summons that reaches every home, are flattened into asking for blessings at life changes. The misconception is about genre, not a state of mind (“The blessing in a wedding song is only for the people getting married”). The young dilemma has no tension, and its first question is echo recognition. | A contemplative lesson on the appointed day as union with the One, sung at night and at the close of a life, framed as neither forecast nor threat. For example, a friend asks why the same Sohila is sung at bedtime and at her grandfather’s antim ardas. The misconception should be a state of mind, such as “thinking about being called belongs only to funerals”. Keep the adult aunt and photograph story and the empty-chair recall almost as they are. |
| 3 | `japji.10` | 3 | The four stages teach four different things: contentment, “patience” (which is not in the text) and attention during paath. One misconception cannot fit them all, and the lines of the folded Pauri 11 go untaught. | Give it one through-line across Pauris 10–11: listening that reaches past reading and recitation into sahaj, depth and the ocean of virtues, with the honour that study brings as the contrast. Use the text’s own terms and one misconception that fits every stage. Keep the adult “Even the doorbell is mine” and the claim “My attention must have been on Naam the whole time”. |
| 4 | `japji.16.support` | 3 | It has a significant length cue: the key is the longest option in 9 of 11 items (p=0.021). “Dharam, born of compassion” shrinks to fair-rules-versus-need logistics, and the folded Panch lines get one sentence in the adult read. | Let santokh be what I am willing to call enough, so that compassion can reach someone. Give the honour of the Panch a real decision (the adult Mum-honoured-at-the-gurdwara scene). Keep the bull as an image under examination. Keep the child washing-basket take (“till I hear that little ‘Ow!’”). |
| 5 | `japji.6` | 3 | It has a significant length cue (9 of 11, p=0.021). The young scene is overloaded, and its second question rests on a premise the scene never sets up (“Mum would have nobody”). The child key is the only devotional option. | Give the young stage one decision: can a trip promise what Jas found? Keep the condition “je tis bhaavaa” and do not dismiss pilgrimage. Keep the teen “You sent that bit twice” and the adult wheelchair-and-photo story as they are. |
| 6 | `sopurakh.1.fear` | 3 | The young variant has no real dilemma and only one scored decision before the recall. Its funeral-notice story never raises the lesson’s misconception (that calm proves remembrance). The adult opener “Whose peace could you actually vouch for?” is close to a trick question. | Give the young stage a decision about the frightening line itself, such as a flatmate asking you to turn off Rehras. The options should separate naming fear before the Fearless One from performing calm, across two scored decisions. Keep the child “I can whisper ‘Waheguru’ with both hands over my ears” and the adult platform with Dad. |
| 7 | `japji.14` | 3 | It quietly teaches against the surface reading of “manai maarag tthaak na paae” without saying so. The adult payroll and poetry-night decisions are generic promise-keeping that any quotation would carry. | Name the interpretive question openly. Build the decisions around misreading ease or obstacles as divine signals; the rota recall and the undercharged supplier already do this. Use the teen medal story as the model. |
| 8 | `japji.34.earth` | 3 | The child and adult stages teach noticing other lives, while the young and teen stages teach not judging from one act, yet they share one misconception. The young lease plot repeats japji.1.walk. | Give all stages one centre: this earth is the dharamsal where deeds are real and weighed, and the verdict belongs to the true court, with acceptance by grace. Replace the lease plot. Keep young Q2’s three options and the adult rabbit-damaged crop. |
| 9 | `japji.salok` | 2 | It has the strongest length cue in the course: the key is the longest option in 11 of 12 English items (p=0.003). The young Q2 key runs to 105 characters against a 63-character straw. The teen recall turns “set free with them” into refereeing, which the lesson’s caution forbids. | Shorten the keys and give the rivals real appeal. Bring forward the opening images (air as Guru, water as father, earth as mother, day and night as carers) so the salok is not only about accountability. Keep the adult aunt’s mat and the milk-van key. |
| 10 | `sodar.1.opening` | 2 | It literalises the creation singing (tap water, fire and a jewel “singing”) as a sound to listen for. It leans on matching words, and the only key is a scripted prayer. | Anchor the child and adult stages in overlooked voices and people. Frame the creation imagery as wonder the passage invites, keeping the “So Dar” question open and contemplative. Keep the teen Naniji card and the uncle’s broken-string recall. |
| 11 | `japji.1.walk` | 2 | Auditor calibration (changed from keep). The first Pauri’s turn to walking in Hukam becomes a better apology in every stage (“Six drafts. Still no apology.”), which the lesson’s own caution forbids, and this lesson sets the course’s tone. | Keep the strong mapping of failed means onto the stages (polishing, silence, more things, cleverness). Add a beat where Hukam reaches beyond the apology: the flatmate’s response and the agent’s answer are not mine to command. Give the teen a second decision and break the 77/77 length tie. |
| 12 | `japji.5.sing` | 2 | The teen harmonium story is muddled. The shared misconception (judging your listening by how your voice sounds) does not fit the young Kiran story, so the young recall tests a different insight. | Rebuild the teen stage around “the Giver of all” through a voice it would be easy to dismiss. Match each misconception to its stage. Keep the young “I know that voice” and the adult “Still in the car”. |
| 13 | `japji.37` | 2 | The young story (“If we’re meant to stay friends, we will”) turns Sach Khand into a fate-versus-effort lesson. | Rebuild the young stage around looking again with delight and the limits of telling. Keep the child cloud game, the teen fish and the adult bridge, where “I’m still wondering” is set against a credible rival. |
| 14 | `japji.19` | 2 | Wrong options state the misconception as doctrine (“this street really is empty of Naam”), so the key can be found by matching words from the read. | Replace them with credible behaviours: wanting the podcast to centre the lost kitchen, keeping the cropped photo, waiting to pray until the room is fixed. Keep the platform-two premise and the adult laundry-room key. |
| 15 | `sopurakh.1.praise` | 2 | The only option phrased as a question is the key in 7 of 7 such items. The young keyed reply does not answer the cousin’s question, and the stanza’s wonder at the abundance of devotion is never dwelt on. | Make the young key actually answer her. Key some declarative answers and give some rivals questions that quietly rank (“Did you feel closer to Waheguru than me?”). Keep the adult Harjit scene. |
| 16 | `japji.29` | 2 | The stages lack a shared spine, so the misconception fits only some of them, and the young Q2 key is vague. | One spine: compassion decides how wisdom is served, because the sound is already in every heart. Keep the adult “I hear both trains in that line”. |
| 17 | `japji.30` | 2 | The young stage is a generic lesson about not letting one critic define you. The child and adult stages have one thin decision each. | Centre every stage on where the gaze and the bow go (“Who are we bowing to? The judge?”). Keep the teen story. |
| 18 | `japji.12` | 2 | The dishes beat is a forced application. Rivals such as “I’ll tell you exactly how it should feel” are straw, and the keys run long. | Make the decision one where awakened attention changes what the young adult does: explaining the piece, or sitting in simran with their brother. Keep the adult aunt-after-a-fall story. |
| 19 | `japji.15` | 2 | The misconception is not one learners actually hold. The Guru–Sikh line collapses into the idea that everyone helps everyone. | Re-centre on trust in Naam carrying a household, distinct from being its indispensable organiser. Keep the adult rotis and the langar recall. |
| 20 | `japji.27.song` | 2 | Auditor calibration (changed from keep). The chorus at the One’s door is one read sentence, so only the point that no one can give the One orders is learnt. | Give praise a moment to dwell, for example the child’s singing wind turned into a listening choice for the older stages. Move the adult recall away from another “head of the table”. |
| 21 | `japji.35` | 2 | Auditor calibration (changed from keep). It only partly passes the swap test, and the keys are the curious option set against straw rivals (“just filling in the hours”). | Write credible rivals: an efficient answer that genuinely helps, or a devout-sounding wish to master names. Keep Gian Khand explicit as knowledge that keeps opening, and keep the adult Krishna lullaby handled without equating traditions. |

## The brief’s named cases

### japji.33 (Pauri 33, Ang 7, jp.317–jp.324): revise, severity 5

The current version was audited in full even though a calibration writer is rewriting it. The young “Who gets Friday?” is an aunt’s-gift-versus-paid-booking clash, and its sensible answer survives without the Pauri. The link to the Pauri is a rhetorical patch: “What if my aunt depended on Waheguru as much in giving as I did in receiving?” The lesson reduces *jor* to the idea that a gift doesn’t create rank. Its misconception (“Until I can give as much as I received, I’m beneath the person who helped me”) and its focus spans skip jp.320–322, so rule and wealth, attention, knowledge and the method of release are never taught. The turn to “jis hath jor kar vekhai soe” appears only as one read sentence.

The rivals are straw: “If I take enough pictures for the family I’ll finally get an equal say”. The young take is muddled: “I thought only the person who needed the camera depended on Waheguru.” The young recall (a lens loan, naming a business) repeats the debt plot. The Hindi and Punjabi of this lesson also read awkwardly in places.

Worth carrying forward:

- **Adult:** Mum in hospital says “Promise me I’ll drive you home again”, with the feedback “You can commit to caring for her. Can you promise what that care will make possible?”. Also the take “We’ve changed places. Neither of us has moved above the other.”
- **Teen:** Kabir “had the words ready… then I just couldn’t say them”, which is speech not in our power. Also “Her place on the team changes. Her worth doesn’t.”

The rewrite should follow the brief’s Pauri 33 moment (priority 1). It must avoid fatalism and any claim about why an outcome happened.

### japji.3.voices: keep, severity 1 (strengths to preserve)

- The young car scene (“On the drive home your sister says, ‘You know when I thought of Waheguru? When that uncle kept bringing everyone water.’ You almost ask, ‘Were you even listening?’”) lets the learner meet their own reflex before any term. The keyed reply “I saw the tray. What did you notice?” gives the sister room to speak.
- Each stage takes a different voice from the Pauri. The teen friend doing light-year sums is learning and hard reflection. Balbir Ji, tired at the stove, is “dedaa de laide thak paeh”. The young recall (“I feel miles away”) is “jaapai disai door”, and its key “I hushed a voice the Pauri lets us hear” transfers to a new setting.
- The child thunder-versus-bean-water scene, and the recall “We could keep finding gifts”, carry the Pauri’s point that the telling has no end, at a child’s scale.

*Fix:* The shared misconception does not fit the adult’s tired giver. The young recall distractor “I should agree the One has gone away” is weak. Hukam and veparvahu live only in the read. The key is rarely the longest (2 of 11), which is a reverse tell.

### japji.28: keep, severity 1 (strengths to preserve)

- Pride and hurt arrive in the same moment (“You’re proud of him. Your stomach drops.”). The private pause legitimises both: “You don’t owe anyone an instant celebration.”
- Q1 has three credible replies, each with a stated cost (“It costs you the truth about how much you wanted this.”).
- The reserve-list recall moves the test to a stranger while keeping the learner’s own claim: “Wanting a place doesn’t disqualify you.”
- The adult story of unseen care (“Listen to what the word ‘just’ does to her Friday”) varies the stakes rather than swapping the setting.

*Fix:* The child Q2 prompt is inverted (“Which thought could turn this back into a contest?”). The yogic images (contentment as earrings, modesty as begging bowl) are never exercised, and “man jeetai jag jeet” is taught only as noticing comparison. The adult recall about workplace credit repeats japji.mool.

### siree.44 (Ang 30, group.1E8, Guru Amar Das Ji): revise, severity 5

Confirmed. Every scored item is language mechanics: the scene “You are making vocabulary cards. Your dictionary gives both staying and pausing for rahaau.”, Q1 “Which one has a number just before it?” and the recall key “Kamaavanaa”. The child “two stickers” and teen subtitle puzzle reskin the same task. The tension the pause lights up is knowing truth versus remaining in it. The rahau says “bhaaee re guramat saach rahaau”, and the next line makes truth something practised (“saacho saach kamaavanaa”), followed by leaving self to follow those who recognise Naam.

*Direction:* Write about someone fluent in explaining truthfulness who meets a moment where an honest answer costs them and wants to move past it. Stay, practise and follow those who live it. The child owns up when it would be easier to talk about honesty. The adult who teaches meanings meets a small family untruth. Move the rahaau word-versus-marker distinction into optional glossary help. Make no promise of peace as a reward, and keep “one light, two forms” as context.

*Preserve:* The adult decision “Where might truth guide a decision today?” and the word-versus-marker note as glossary help.

### siree.9 (Ang 17, group.21S, Guru Nanak Dev Ji): revise, severity 5

Confirmed. It asks “Which word keeps returning between them?” (Guru) and “How can I climb without a ladder?”, so a learner succeeds by spotting tokens without feeling the distance. The child fort puzzle rewards “Steps up to the door”, better equipment, which is the very misreading named in the lesson’s own misconception (“A distant place needs better travelling equipment”). The recall “Look for takhat” needs the Roman or Gurmukhi line.

*Direction:* The unit offers longing for a Beloved who seems unreachable: no boat, no raft, no ladder up the jewelled fort, and falsehood cannot close the gap. The Guru is the ladder, boat, raft, ship, pool and river, the hope of those who have lost hope. Rewrite around someone waiting to “sort myself out” before returning to sangat or prayer after a bad year. The turn is help already offered rather than better equipment. Caution: “Guru” here means the Guru’s guidance and Word, not any human mentor, and make no promise of felt closeness.

*Preserve:* “I know that feeling,” she says. “But a flight home won’t solve it.” Also the adult wedding key “Her longing can give words to ours.” and the misconception line.

### siree.91 (Ang 50, group.GP9, Guru Arjan Dev Ji): revise, severity 5

Confirmed. “A free month” turns maya’s net into consumer caution: “A music service offers a free month. You have found the sign up button but cannot see how to leave after the trial.”, keyed by “How do I end the trial?”. That key is the self-reliant cleverness the rahau asks us to set down (“man kee mat tiaag”). The trapped bird appears only as a word lookup.

*Direction:* The shabad asks a person to notice that sweetness turns bitter, that craving runs like a restless dog, and that the bird cannot free itself. Release comes through the True Guru’s service and love for the protecting One. Build from the teen seed (refreshing reactions after a clever post) or the adult seed (saying yes to every celebration while promised visits slip). The choices should be a new self-made rule, renouncing all enjoyment, or turning restless attention into service with others and asking for help. Do not diagnose addiction, threaten rebirth or pass a verdict on anyone still caught.

*Preserve:* The adult key “Set a time for the visit first.”, the misconception “If something is pleasant it must be a trap.”, and the recall answer “Serving the True Guru” as an idea, not as a word to find.

## Course-wide findings

### Early versus late quality

The authored set does not decline with position. Average severity is 1.68 for Japji Mool Mantar to Pauri 19, 1.70 for Pauri 20 to the salok, 1.17 for So Dar, 1.43 for So Purakh and 1.50 for Sohila. The weak spots cluster by type instead: dense multi-strand Pauris folded from two old IDs (japji.10, 16.support, 34.earth, 5.sing), and contemplative or cosmic passages turned into a conduct rule (sohila.1, sodar.1.opening, japji.27.song, japji.salok). Choices are the weakest dimension at every position: only 18 of 58 authored lessons have strong choices, and none of the 7 in So Purakh. The deferred Siree set is uniformly weak from Ang 14 to Ang 50, with average severity 4.07, 4.00 and 4.03 across the three Ang bands.

### Answer cue 1: the lone question is the key

When exactly one option ends in a question mark, it is the key in 181 of 204 English authored items (89%) and 197 of 228 Hindi items (86%). In the deferred set it is 57 of 74 (77%). 30 authored lessons have at least four such items. In 27 of them the lone question is the key at least 75% of the time, and in 17 it is the key every time: japji.time, japji.2, japji.8, japji.10, japji.12, japji.26.trade, japji.29, japji.33, japji.35, japji.38, japji.salok, sodar.3, sodar.4, sopurakh.1.praise, sopurakh.2.river, sopurakh.3 and sopurakh.4. The house style keys the invitation (“What did you notice?”, “Shall we … together?”) against declaratives, so a test-wise learner can pass without the passage. Key some declarative answers, and give some rivals questions that quietly rank, steer or check up.

### Answer cue 2: every decision is “pick the next sentence”

In 531 of 667 English authored items (80%), every option is a line of quoted speech. 174 prompts begin “What could you…” and 87 begin “How could you…”. 578 of 667 items (87%) have two options, including 146 of 152 for children. The course has become a coaching course in what to say. That pushes passages towards communication etiquette, the swap-test failure mode, and makes contemplative units hard to keep contemplative. Vary the decision type: what to do, where to place attention, what to stop doing, what to notice, whether to speak at all. Use three options where a credible third pull exists.

### Answer cue 3: the “that’s how I’ll know” distractor

27 options across 21 authored lessons use the template “that’s how I’ll know Waheguru cares / a sign / proves”, and every one of them is wrong (japji.time, 5.sing, 7, 19, 20, 26.trade, 27.song, 31, 34.earth, 37.grace, 37, 38, sodar.4, sodar.5, sopurakh.1.fear, 1.praise, 2, 2.river, sohila.3, 3.light, 4). The fidelity point is valid but the template is learnable. Keep the idea in the few lessons where it is the passage’s own issue (japji.27.song, japji.37) and remove it elsewhere.

### Length cues

There is no course-wide length bias. The key is strictly longest in 42.9% of authored English items, against 47.8% chance, and in 24.5% of deferred items, against 33%. Three authored lessons are significantly biased: japji.salok 11 of 12 (p=0.003), japji.6 9 of 11 and japji.16.support 9 of 11 (each p=0.021). Six run the other way, with the key longest in only 2 of 10–12 items, which is a reverse tell: japji.time, japji.3.voices, japji.4, japji.30, japji.38 and sohila.3.light. The batch readers flagged individual long keys in 26 lessons. Fix those items, but do not pad rivals with filler. The app shuffles options on every attempt with a random seed (mobile/model.ts, shuffle v2), so source position is not a cue on the phone.

### Single saintly option and straw rivals

Readers found a single devotional or saintly key in 11 authored lessons: japji.time, 4, 5.sing, 6, 7, 29, 35, 38, sodar.1.opening, sodar.3 and sodar.4. They found straw rivals in 17: japji.mool, 4, 12, 19, 24, 26.trade, 30, 31, 33, 35, 37.grace, 37, salok, sodar.2.opening, sodar.3.opening, sopurakh.1.fear and sohila.1. Typical straws are “If I take enough pictures for the family I’ll finally get an equal say” (japji.33) and doctrine sentences such as “this street really is empty of Naam” (japji.19), which can be matched against the read.

### Stage reuse

In the authored set the stages genuinely differ. They rarely share words (maximum overlap between any two stage scenes is 0.13 Jaccard), and readers judged 50 of 58 “distinct” in substance. The structural problem is that the misconception is one field per lesson, while stages often teach different strands. In 10 lessons it fits only some stages: japji.3.voices (adult), 5.sing, 10, 29, 30, 34.earth, 37.grace, sodar.4, sopurakh.1.fear and sohila.5. Either give each stage a spine the misconception fits, or let the parser carry a stage-level misconception. In the deferred set the stages are reskins: 3 of 4 exercises and the recall are byte-identical across all 12 variants, as the appendix assertion confirms.

### Delayed recall

45 of 58 authored recalls transfer the insight to a genuinely new setting. These recalls continue the same plot instead of transferring: japji.27.song (adult), japji.28 (adult), sopurakh.2.river, sohila.1, sohila.2 and sohila.3. japji.8’s four recalls all test the same point (crying at paath doesn’t mean you weren’t listening), and all of them, like the whole lesson, are about bereavement. Every deferred recall is a word lookup (“Look for takhat”, “Kamaavanaa”), so none of them transfers anything.

### Near-duplicate teachings and prompts

Only four exact prompts repeat across lessons, and all are generic stems: “What could you tell him/her”, “What could you say” and “What might you say”. Teachings overlap more. japji.16, japji.21 and japji.24 (and partly japji.12) all teach “I can’t describe the One, yet I can praise”. sopurakh.1’s misconception nearly duplicates japji.33’s. The four listening Pauris (japji.8–11, in japji.8, 9 and 10) risk sameness. 85 of 232 English reads end on a rhetorical question, a recognisable house cadence. Do not fix these with synonyms. Sharpen what each Pauri uniquely adds: the limits of telling in 16, the unknowable time of creation in 21, endlessness in 24.

### Contemplative passages

Most of So Dar, So Purakh, Sohila and the Japji Khands stay contemplative. sohila.3 (the cosmic aarti, where a teen rival claims the unstruck drum is “those branches knocking together”), sohila.3.light, japji.35, japji.36 and sodar.2.opening hold wonder without a rule. The exceptions turn praise into a conduct tip or a literal sound: sohila.1, sodar.1.opening, japji.27.song, japji.salok, japji.15 and japji.33. Grief and mortality are concentrated in japji.time (adult), japji.5.sing (adult) and every stage and recall of japji.8. Spread them out.

### Spiritual fidelity

No authored lesson promises success, threatens punishment, diagnoses or rules on anyone’s worth. Cautions are explicit and are mostly honoured in the rendered text. One lesson raises a fidelity concern: sohila.1 (the summons flattened). Eight raise minor issues: Hukam reduced to an apology checklist in japji.1.walk; “patience” and a contentment moral imported into japji.10; the interpretive inversion left unnamed in japji.14; a teen recall applying liberation to refereeing in japji.salok; creation literally singing in sodar.1.opening; and minor issues in japji.15, japji.33 and sohila.2, where six philosophical schools are stretched to faiths without “one reading”. Some deferred lessons carry fidelity risks the rewrite must avoid: “equipment” keys in siree.9, cleverness keyed as the answer in siree.91, and grammar substituted for teaching in siree.16.each and siree.44.

### Script and translation

A mechanical check of all 1,992 variants found no cross-script contamination. There is no Latin script in Hindi or Punjabi and no Devanagari in Punjabi; the dandas are shared. Hindi and Punjabi lengths run 0.69–1.04 of the English, with no truncation outliers. Reading 24 authored lessons found Hindi and Punjabi generally natural and faithful. Three systemic issues remain. (1) Grammatical gender: 127 of 232 authored Hindi variants use only masculine first-person forms and 20 only feminine (Punjabi 42 against 4 by the same pattern count, a lower bound), while the English is neutral. The gender also changes from lesson to lesson, for example feminine in the sohila.3.light teen variant. Rephrase take, choice and pause lines into gender-neutral constructions, or add a profile setting. (2) Register: the Punjabi is consistently colloquial (ਹੋਊ, ਲੱਗੂ, ਏ, ਈ) even in the explanatory read, which suits speech but not exposition. (3) Specific stilted lines: the japji.6 Hindi title “किराया एक जगह का”, the japji.28 Hindi read “… में … है”, the japji.33 Hindi and Punjabi, the sohila.4 adult Hindi prompt, and the bookish “प्रतीक्षा सूची” in japji.28. These are AI observations, not native-speaker review.

### Learners who hide Gurmukhi

Authored lessons never ask the learner to read Gurmukhi or match spellings; a search of all authored prompts found none. Terms appear in Roman with English glosses. The deferred lessons would block such a learner. 274 of 324 English young-adult reading and recall prompts ask which word repeats, what comes before a number, or which vowel is longer, and recall keys such as “Kamaavanaa” (siree.44) or feedback such as “Look for takhat” (siree.9) need the Roman or Gurmukhi line visible. A learner showing only the translation layer cannot answer them, which is another reason the 108 must be rewritten rather than patched.

### Repeated plots and people

See the recurring-situations table. Among the 58 authored lessons, grandparents appear in 28, cousins in 19, aunts in 15, housemates in 13, buses or trains in 13, langar in 12, kirtan in 11, weddings in 8 and grief in 8. Siblings appear in 34 of the 58 child variants. Names recur: Noor in 11 lessons, Aman in 7. Internships (1 authored lesson, japji.28) and envelopes (japji.4 and sopurakh.1, plus siree.42) are not over-used, but aunt plus cousin, gift as debt, probation and credit theft are. Keep a shared index of recent situations and names for the rewrite batches.

### Option fixes that apply to every “keep”

1. Break the question-mark cue. Key some declarative answers, and write rivals that ask steering or ranking questions.
2. Remove the “that’s how I’ll know / a sign” template wherever it is not the passage’s own issue.
3. Rebalance the three lessons with significant length cues and the six with reverse cues. Fix the individually flagged long keys.
4. Add a credible third option where one exists, especially for teen and adult. Vary the decision type beyond “what do you say”.
5. Make the Hindi and Punjabi first-person lines gender-neutral, or add a setting.
6. Run `scripts/ang100-check.ts` and a blind second reader on each changed lesson (AUTHORING.md).

## Recurring situations

Counts are authored lessons (of 58) in which the situation appears in any stage. They are drawn from the readers’ normalised plot tags and checked against the text.

| Situation | Lessons |
|---|---|
| grandparent | 28 |
| cousin | 19 |
| aunt | 15 |
| housemate | 13 |
| bus/train | 13 |
| langar | 12 |
| kirtan | 11 |
| team sport | 11 |
| wedding | 8 |
| grief | 8 |
| school performance | 8 |
| migration | 7 |
| gurdwara seva | 7 |
| money | 7 |
| rejection | 6 |
| group chat | 5 |
| probation | 3 |
| lease | 3 |
| gift as debt | 3 |
| envelope | 2 |
| internship | 1 |

Where specific plots repeat:

- **aunt + cousin:** japji.2, japji.12, japji.18, japji.23, japji.26.trade, japji.32, japji.33, japji.34.earth, sodar.1.opening; deferred siree.2, siree.13.adorn
- **gift as debt or rank:** japji.33, sopurakh.1 and japji.4 (envelopes in japji.4 and sopurakh.1), siree.57, siree.63
- **credit theft:** japji.mool, japji.28 (adult recall), siree.52, siree.78
- **probation or first job:** probation in japji.mool, japji.time and sopurakh.4; first job in japji.38 and sopurakh.2
- **flatmate and lease:** japji.1.walk, japji.9, japji.34.earth, siree.54
- **grief and funerals:** japji.time (adult), japji.5.sing (adult), japji.8 (every stage and recall), japji.12, japji.19, japji.24, japji.37.grace, sohila.1
- **role handover / “mine”:** sohila.5 (adult), siree.14, siree.85, and the brief’s group.0T7 example
- **moving house:** moving to settle the mind in siree.22 and siree.35, missing sangat after a move in siree.72, siree.79 and siree.89
- **camera and photos:** japji.33, japji.19 (cropped photo), siree.85, plus 17 authored and 15 deferred lessons mentioning photos
- **names:** Noor in 11 authored lessons, Aman in 7, Jas and Kiran in several

## Inventory: the 58 authored 2.9.0 lessons

Each entry gives the decision, severity and test results (swap, dilemma, choices, stages, recall, fidelity, language), what the passage contributes, the reason with rendered quotations, the direction, what to preserve and the option fixes measured on the English text. “Keep” means keep the story and teaching. The option fixes still apply.

### Japji Sahib

#### japji.mool · Mool Mantar (jp.001), Ang 1, Guru Nanak Dev Ji

**keep** (severity 1) · “I want him to feel what I felt” · origins japji.mool  
Tests: swap partial, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language minor

- **Contributes:** Nirbhau and Nirvair are named together as qualities of the One, so fear and enmity can be examined side by side when I am wronged.
- **Reason:** The young scene is vivid and the reader recognises the motive before any term: “You’re halfway through an email to everyone when you realise why you chose the second one. It makes him look foolish.” The pairing of fear (Nirbhau) and enmity (Nirvair) genuinely structures both decisions, but a generic ‘don’t take revenge’ quote would carry much of the same advice, and Ik Oankaar, Gur Prasaad and the rest of the Mool Mantar are untouched. Every stage resolves the same way, by taking it to an authority (teacher, coach, ‘a trusted workplace channel’, the librarian), and the young ‘quiet’ distractor (“so he knows I bear no grudge”) is a straw. The child’s opening question, “Which two wishes help explain why his spelling mistake suddenly seems so useful?”, is an abstract introspection item for a young child.
- **Direction:** Polish: replace the young ‘quiet’ straw with a credible option (e.g. letting it go because he signs the review) and explain its pull; vary resolutions so not every stage ends in reporting upward; give the child a concrete first decision instead of naming two wishes; rebalance the 7/12 decisions where the key is strictly longest (child ‘mix’, teen ‘report’/‘tell’); add an optional-help line placing Nirbhau/Nirvair inside the whole Mool Mantar as divine attributes.
- **Preserve:** The young screenshot-email scene and its private pause (“I want him to feel small for a minute.”); the adult library story-time rota with Dev; the recall that transfers to explaining a precaution to a new starter “without making him the joke”; the caution keeping these as attributes of the One.
- **Hindi/Punjabi:** Child hi/pa read: natural and faithful (“ਮੇਰੀ ਨੀਲੀ ਵੇਲ੍ਹ”, “सब यहीं तो हैं”). Both address the child learner in masculine forms (“ਮੰਗੇਂਗਾ”, “ਸਕਦਾ ਹੈਂ”, “मैं बता सकता हूँ”) where English is neutral. Young hi TAKE/TODAY also masculine (“कह सकता हूँ”, “भेजना चाहूँगा”).

#### japji.time · Opening salok (jp.003–jp.004), Ang 1, Guru Nanak Dev Ji

**keep** (severity 1) · “I used to have an answer” · origins japji.time  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** The One is true in the beginning, through the ages and now (hai bhee sach), so the in-between present I would rather skip is not empty of Waheguru.
- **Reason:** The lesson teaches exactly what ‘hai bhee sach’ adds: the present tense between milestones. The adult story is one of the best in the batch: reading Japji in Mum’s chair, “Your brother measures the chair again. ‘It won’t fit in your flat.’”, with a choice that refuses both ‘It’s only a chair’ and ‘As long as we’ve got her chair, we’ll have our Sundays.’ The weakness is that the key is often the one sentence that states the doctrine (“Waheguru is true this Sunday too, even with the worry back.”; “Waheguru will be with you even before the phone rings.”), so a reader can choose by recognising the devotional formula. Fidelity is careful: “The salok doesn’t promise to bring back a particular feeling.”
- **Direction:** Polish: in young Q2 and child recall let a distractor also speak of Waheguru but attach a promise or a condition, so the learner has to discriminate the claim rather than spot the word; break the length ties in child Q1 and teen recall.
- **Preserve:** Adult ‘We left Mum’s chair till last’ (chair, storage, brother on the floor) and the retired brother’s first Monday recall; young Nani Ardaas call and “Can we ask for courage while I wait?”; teen “Waheguru was true long before anyone called me clever.”
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 5 such items; reverse length cue: key strictly longest in only 2 of 10 items, so the shortest option is a tell; 1 “I’ll know / proof / sign” distractor, always wrong.

#### japji.1.walk · Japji Pauri 1 (jp.005–jp.010), Ang 1, Guru Nanak Dev Ji

**revise** (severity 2) · “Six drafts. Still no apology.” · origins japji.1.limits, japji.1.walk  
Tests: swap partial, dilemma strong, choices strong, stages distinct, recall transfer, fidelity minor, language not-checked

- *Auditor calibration:* Changed from keep. Every stage resolves the Pauri’s turn to walking in Hukam as a better apology. The lesson’s own caution says not to reduce divine order to an apology checklist. As the first Pauri it sets the tone for the course. (batch reading: keep 1)
- **Contributes:** Cleansing, silence, accumulation and cleverness each fail to make me truthful; the Pauri turns instead to walking in Hukam.
- **Reason:** Each stage enacts a different failed means from jp.005–008: the child tidies the shelf instead of saying where the pen went, the teen sits in “twenty minutes of being quiet”, the adult adds “a beautiful new one ... sitting in your basket”, and the young adult polishes “six apologies” until “I forgot” becomes “Things got a bit hectic.” That mapping is genuinely source-specific. But ‘walking in Hukam’ shrinks to apology mechanics; the read asks “Where could I begin to live it here?” and every answer is a better apology, the reduction the editor’s own caution warns against (“Do not reduce divine order to a checklist for an apology”).
- **Direction:** Polish: add one beat where Hukam reaches beyond the apology, e.g. accepting that the flatmate’s response and the agent’s answer are not mine to control (the young feedback “She can decide whether that will help” is the seed); give the teen a second scored decision; break the 77/77 length tie in the young recall.
- **Preserve:** The four-way mapping of failed means to stages; ‘Six drafts. Still no apology.’ and the watching of “forgot” turning into “hectic”; adult ‘A third parcel’ and “Whose hunger am I feeding with it?”; child ‘A very tidy shelf’.

#### japji.2 · Japji Pauri 2 (jp.011–jp.016), Ang 1, Guru Nanak Dev Ji

**keep** (severity 1) · “I did work for this, though” · origins japji.2  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** No one stands outside Hukam; understanding it quiets the haumai that says ‘I alone made this happen’.
- **Reason:** The young scene catches the boast before it is named: “‘Honestly,’ you begin, ‘nobody helped me.’” The choices hold both effort and gift (“I practised for weeks. Mehar’s call put me onto the job.”) and the rejection item is a model of fidelity: “His result says which email arrived. It can’t measure his effort, his worth or how Waheguru sees him.” The adult ‘How did you raise her?’ turns the same pull into a parent’s pride with a brother whose son failed. Weakness: the young cast (aunt at dinner, little cousin, friend’s rejection, first job) is the course’s most repeated set-up and appears again in japji.28 and japji.33.
- **Direction:** Polish: recast the young dinner without the aunt/cousin pairing to reduce plot repetition; consider one item that draws on jp.013–014 (high/low, grace/wandering within Hukam) so the Pauri’s breadth is visible.
- **Preserve:** “nobody helped me” opening; the rejection item and its feedback; adult nurse celebration and “I don’t know every hand that held her up.”; teen frozen backing track where Noor is blamed; child bean that Gran watered.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 5 such items.

#### japji.3.voices · Japji Pauri 3 (jp.017–jp.030), Angs 1–2, Guru Nanak Dev Ji

**keep** (severity 1) · “Were we even at the same kirtan?” · origins japji.3.voices, japji.3.giving  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** Countless voices praise the One from different angles, none can finish the telling, and the Giver keeps giving while receivers tire.
- **Reason:** This is the calibration model and it earns it: “On the drive home your sister says, ‘You know when I thought of Waheguru? When that uncle kept bringing everyone water.’ You almost ask, ‘Were you even listening?’” Each stage maps a different strand of the Pauri: the teen’s friend doing light-year sums under the stars is ‘vidiaa vikham veechaar’ as a voice of praise; the adult Balbir Ji tired at the stove is ‘dedaa de laide thak paeh’; the young recall (“I feel miles away”) is ‘jaapai disai door’. Small faults: the shared misconception (“If the same moment didn’t move us both, one of us must have missed it”) fits young/child/teen but not the adult’s tired giver; the young recall distractor “I should agree the One has gone away” is weak; the closing Hukam and veparvahu lines live only in the read.
- **Direction:** Polish: write an adult-specific misconception about givers who never tire or never receive; make the young recall distractor credible (e.g. reassuring with a quotation instead of listening); keep everything else.
- **Preserve:** The car scene and the cup held till Biji’s last sip; teen ‘Sums in the dark’ (“You’ve changed who comes first.”); adult ‘Just the first pot of tea’ and “Even the strength to stand here together and serve was a gift.”; child thunder versus bean water; the many-voices movement across stages.
- **Option fixes:** reverse length cue: key strictly longest in only 2 of 11 items, so the shortest option is a tell.
- **Hindi/Punjabi:** Young hi/pa read in full: natural, warm and faithful (“तू कीर्तन सुन भी रही थी?”; “ਮੈਥੋਂ ਕੀ ਕੁਝ ਖੁੰਝ ਗਿਆ ਹੋਊ?”). Punjabi is consistently colloquial (“ਏ”, “ਈ”, “ਪਊ”), which suits speech but is informal for the read paragraph. Hindi TAKE turns the English statement into a question, acceptable.

#### japji.4 · Japji Pauri 4 (jp.031–jp.037), Ang 2, Guru Nanak Dev Ji

**keep** (severity 1) · “The note in the envelope” · origins japji.4  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** What could I offer the Giver who gives before I ask? Remembrance in Amrit Vela and grace, not an offering that buys an answer.
- **Reason:** The bargain is caught precisely: a second note for langar and the thought “Surely now she’ll get a seat.”, with feedback “There’s still a little invoice in the envelope.” The adult’s broken paath streak (“Well, I’ve lost today.”) and the teen forwarding the exact Ardaas words that ‘worked’ before science are distinct, real pressures on the same misreading. Fidelity is good (“A mark can’t tell us what Waheguru heard.”). Weaknesses: the child’s only scored decision has a single devotional key (“Waheguru, thank you for this morning.”) against “Help me find the paints”; the teen Q2 distractor “A real prayer would have no wishes in it” is a straw; the young envelope is one of the recurring course props.
- **Direction:** Polish: give the child a second decision and a key that is not simply the prayer sentence; strengthen the teen Q2 distractor; consider replacing the envelope prop to reduce repetition with other envelope/donation stories.
- **Preserve:** “There’s still a little invoice in the envelope.”; adult ‘One empty square’ and “When did I start asking it whether I was welcome?”; teen “I can borrow words that help me pray. I can’t borrow somebody’s result.”; young recall about inviting a brother to seva without promising a flat.
- **Option fixes:** reverse length cue: key strictly longest in only 2 of 11 items, so the shortest option is a tell; 10 of 11 decisions are two-option.

#### japji.5.sing · Japji Pauri 5 (jp.038–jp.048), Ang 2, Guru Nanak Dev Ji

**revise** (severity 2) · “I know that voice” · origins japji.5.sing, japji.5.giver  
Tests: swap partial, dilemma adequate, choices adequate, stages partial, recall partial, fidelity ok, language not-checked

- **Contributes:** Singing, listening and holding love, then a prayer to the Guru: may I never forget the one Giver of all beings.
- **Reason:** Two stages are excellent and specific. Young: Kiran, who took your Sunday shifts, sings behind you, and the key is “Guru Ji, help me remember that my Giver is Kiran’s too.” Adult: a wife grieving her son’s move overseas asks “That bit about bringing peace home… did I miss something?”, answered without a deadline for relief. The teen story is muddled (an uncle’s harmonium, a cracked high note, a deleted recording, then a recall about correcting a younger singer’s pronunciation) and its key “Playing his harmonium today felt like a gift from Waheguru” is the longest, devotional option. The shared misconception (“I can tell how well I listened ... by how my voice sounds or how peaceful I feel”) fits teen and adult but not the young story about resentment, so the young recall (which singer has “more love in her heart”) tests a different insight from the one taught.
- **Direction:** Rewrite the teen around one tension that tests ‘the Giver of all’, e.g. a rival or a dismissed voice at practice. Give each stage a matching misconception, or reframe the shared one around remembrance of the one Giver. Make the young recall transfer the Kiran insight to a new resentment, such as a housemate who got the room you wanted. Replace the child’s volume question (“Which voice can’t you hear?”) with a decision about the Giver of every being.
- **Preserve:** Young ‘I know that voice’ with the word “all” catching you and “Can we ask together how he’s sharing out Sundays?”; adult ‘Still in the car’ and “Missing him doesn’t mean you didn’t listen.”; child “Even Dad. The same One gives us breath to sing and Dad breath to drive.”
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong.

#### japji.6 · Japji Pauri 6 (jp.049–jp.053), Ang 2, Guru Nanak Dev Ji

**revise** (severity 3) · “One fare, two places” · origins japji.6  
Tests: swap partial, dilemma weak, choices weak, stages partial, recall transfer, fidelity ok, language minor

- **Contributes:** Pilgrimage bathing avails only as it pleases the One; one teaching heard from the Guru reveals jewels within, and the prayer for remembrance returns.
- **Reason:** The key is the strictly longest option in 9 of 11 English decisions (e.g. young Q1 82 vs 80, young recall 86 vs 81, child Q1 77 vs 66), a real length cue. The young scene is overloaded: whether to move home, a visit to Mum, Jas’s trip to Amritsar and his promise “You’ll have your answer too”, and only then does Q2 introduce a new premise (“You’d been so sure that if you stayed away, Mum would have nobody.”) on which the key depends. The child’s key is the only devotional option and the longest (“the tiny feet tickling my hand are a gift from our Giver too!”). The teen and adult stories are strong and source-specific: “You sent that bit twice” catches the prayer repeated from Pauri 5, and the adult who organised the pilgrimage can’t recall a line.
- **Direction:** Rebuild the young version around one decision: can a trip promise the answer Jas found? Either set up the worry about Mum in the scene or drop it. Rebalance option lengths across all stages. Give the child two credible options that both notice the ant, one of which turns it into a keepsake rule. Keep the condition ‘je tis bhaavaa’ and don’t dismiss pilgrimage.
- **Preserve:** Teen ‘You sent that bit twice’ and “I made it sound like you had to go.”; adult ‘I remember where we parked’ (wheelchair, photo, Dad’s question) and “today you brought me back to this prayer”; young recall where Jas thinks he hasn’t “done enough good to get another chance”.
- **Option fixes:** length cue: key strictly longest in 9 of 11 English items (binomial p=0.021).
- **Hindi/Punjabi:** Young hi read: natural prose, but the title “किराया एक जगह का” is a stilted literal rendering of “One fare, two places” (किराया reads first as rent). Masculine first person throughout (“जवाब ढूँढ़ने गया था”, “भूल गया था”) where English is neutral.

#### japji.7 · Japji Pauri 7 (jp.054–jp.060), Ang 2, Guru Nanak Dev Ji

**keep** (severity 1) · “Fifty words about me” · origins japji.7  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** Worldwide acclaim cannot command the gracious glance; the One gives virtue where it is missing and more where it grows.
- **Reason:** The adult story is exemplary: a retirement card calls you “The most patient person I’ve ever worked with” and your daughter replies “I wish I’d worked with you.” This turns ‘niragun gun kare’ into asking for the very quality you are praised for. The young version (“a generous mentor” bio while Noor waits three weeks) and the teen version (a million views over Kiran’s fall) test the same gap between reputation and practice. The worm image is handled without naming anyone. The recurring flaw is that the key is often the only option that invokes prayer, and it is long: teen Q2 “Ask Waheguru for the care you missed showing her. Own the laugh at practice.” and young recall “We can still ask Waheguru for the patience we ran out of.” (92, longest).
- **Direction:** Polish: in teen Q2 and the young recall, let a distractor also mention Waheguru while misusing it (claiming the quality, or asking instead of repairing), so the key is chosen for its meaning rather than its piety; trim key lengths.
- **Preserve:** Adult ‘The retirement card’ with the maths books slamming shut and the bell recall about the exhausted carer; young ‘Fifty words about me’ and “Keep that road poster. My eye follows every bend.”; teen recall where “Their agreement doesn’t make the joke kind.”
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong.

#### japji.8 · Japji Pauri 8 (jp.061–jp.066), Ang 2, Guru Nanak Dev Ji

**keep** (severity 1) · “Until the bus moved” · origins japji.8  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall partial, fidelity ok, language minor

- **Contributes:** Listening to Naam reaches from worlds to death itself; one reading is that death’s terror loses its hold, while devotees’ joy and the end of suffering are spoken of.
- **Reason:** The lesson faces the literal misreading head-on: “Death couldn’t touch him? He was only fifty.” → “Maybe it’s the fear of dying that can lose its hold.” It labels this as one reading. The teen’s grandfather adding the zero to his eightieth-birthday cake (“why let fear choose my candles?”) and the adult’s mother trying to choose her funeral shabad over a third cup of tea are vivid and humane. Weaknesses: every stage and every recall is bereavement or mortality, and all four recalls test the same point (crying at paath doesn’t mean you weren’t listening), so the transfer is a change of setting but not of insight. Several keys are the longest option (young Q2 97, teen Q1 93, adult recall 98).
- **Direction:** Polish: shorten the long keys; let one recall test the ‘fear losing its hold’ reading in a non-grief setting, e.g. a frightening hospital appointment without promising an outcome. Watch course-wide grief density: japji.time adult, japji.5 adult and japji.8 all draw on loss.
- **Preserve:** Teen ‘An eight and a zero’; adult ‘A third cup’ and “I’d quite like to be here for it.”; young night bus and the uncle who waited “till your bus pulled away”; the explicit “One reading” and the caution against promising years.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 4 such items.
- **Hindi/Punjabi:** Adult pa read: natural and tender; adds the idiom “ਰੱਬ ਕਰੇ” (fine). “ਕਿੰਨੇ ਈ ਲੋਕਾਂ ਪਾਤਾਲਾਂ ਵਿਚਾਲੇ” uses ਲੋਕ for ‘worlds’ where it reads first as ‘people’; consider ਲੋਕਾਂ-ਪਾਤਾਲਾਂ with a clearer gloss or ‘ਮੰਡਲਾਂ’.

#### japji.9 · Japji Pauri 9 (jp.067–jp.072), Angs 2–3, Guru Nanak Dev Ji

**keep** (severity 1) · “When she presses play” · origins japji.9  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** Through listening, even the mouth of one who has done wrong can praise the One; that opening does not certify reform or demand trust.
- **Reason:** ‘suniai mukh saalaahan mand’ is taught from both sides. You were harmed: “How can those words come out of that mouth?” You did the harm: your daughter’s bear says “Do I have to do your thinking for you?” to the toy baker, in your voice. The young decisions keep both hope and boundary (“I don’t want to meet. Please tell everyone you spoke to that I’d paid in full.”). The teen recall draws the fidelity line explicitly (“In Japji it’s Waheguru we praise.”). Weaknesses: the teen recall key is 106 characters and the longest; the adult recall options tie at 77; the young ex-flatmate rent rumour adds to the course’s flatmate/rent cluster.
- **Direction:** Polish: shorten the teen recall key; vary the young adversary away from flatmate and rent; otherwise keep.
- **Preserve:** Adult ‘A bakery for bears’ and the Saturday order check “Let’s see where the count went wrong.”; young boundary-respecting correction; teen ‘Another one?’ and “Neel, what were you going to ask?”; child “You do the low bit”.

#### japji.10 · Japji Pauris 10–11 (jp.073–jp.084), Ang 3, Guru Nanak Dev Ji

**revise** (severity 3) · “The question in my pocket” · origins japji.10, japji.11  
Tests: swap partial, dilemma adequate, choices adequate, stages partial, recall partial, fidelity minor, language minor

- **Contributes:** Listening brings goodness, contentment and wisdom, the honour sought by study and attention settling in sahaj, then dives into pools of virtue where even those who cannot see find the way.
- **Reason:** Two Pauris are folded together and the lesson splits into unrelated threads. The child and young stories are about santokh as not comparing (“I wanted that moon”; “comparing my pay with my friends’”). The teen story invents a quality the text does not name (“Imagine knowing how to say ‘patience’ and wondering how far into that pool you’ve been”). The adult story is about attention during paath. The shared misconception (“I can tell how deeply someone listens by how far they’ve read”) fits the teen, adult and recalls, but not the moon or pay-comparison stories, so a learner cannot see one insight. Pauri 11’s own contribution (pools of virtue, sheikhs/pirs/kings, ‘andhe paaveh raahu’, fathoming the unfathomable) appears only in the read, and a ‘be content, don’t compare’ quote would carry the child and young stories unchanged.
- **Direction:** Choose one through-line: listening that reaches past reading and recitation into sahaj and depth (parr parr paaveh maan; sehaj dhiaan; gunaa ke gaah), with the surgeon’s titles beside the volunteer’s badge as the ‘honour of study’ contrast. Rebuild the child and young stories around it, and use santokh only as one of the qualities heard, not a separate moral. Replace ‘patience’ with the text’s own terms. Write one misconception that fits every stage. Keep the combined origins; no split needed, because the four listening Pauris already risk sameness.
- **Preserve:** Adult ‘Even the doorbell is mine’ and the item “I didn’t miss a syllable. My attention must have been on Naam the whole time.” as the claim to question; young card “in my pocket” and the table-folding volunteer who “nearly missed the bit about contentment”; teen “Can you show me exactly where you get lost?”
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 5 such items.
- **Hindi/Punjabi:** Teen pa read: natural (“ਫ਼ੋਨ ਫੇਰ ਲਿਸ਼ਕਿਆ”), but the learner is addressed as male throughout (“ਵਿਖਾ ਚੁੱਕਾ ਏਂ”, “ਉਤਰਿਆ ਹਾਂ”, “ਵੇਖ ਸਕਦਾ ਏਂ”) where English is neutral; it also carries the unsourced “ਧੀਰਜ” framing.

#### japji.12 · Japji Pauris 12–13 (folds japji.13), Ang 3, Guru Nanak Dev Ji

**revise** (severity 2) · “Could you show me?” · origins japji.12, japji.13  
Tests: swap partial, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** The state of one who has taken Naam to heart (mannai) outruns paper, pen and writer, yet that inward knowing wakes attention and discernment and widens awareness to all worlds.
- **Reason:** The young premise is sharply specific to “kaagad kalam na likhanahaar”: you wrote a magazine piece on simran and your brother asks “Could you show me how to do it?” The adult variant handles the blows/Jam lines with real care (“A fall can’t tell me what’s in your heart, Maasi”). But the Pauri 13 turn to ‘all the worlds’ is forced into noticing Mum at the sink (“How much of this one kitchen did I miss while I was describing it?”), several rivals are straw claims to read another heart (“I’ll tell you exactly how it should feel”, “now I know exactly what those mornings feel like”), and the key is the strictly longest option in 7 of 11 English questions.
- **Direction:** Keep the writer-vs-practitioner premise and the adult fall scene. Replace the dishes beat with a decision where awakened attention (surat, budh) actually changes what the young adult does, e.g. choosing between explaining the piece and sitting in simran with the brother and noticing what arises. Replace the “I know exactly” rivals (young recall “now I know exactly what those mornings feel like”, child “I’ll tell you exactly how it should feel”) with credible ones, such as offering a method or a book. The young “find someone who can tell you” teacher option is already a fair rival. Rebalance option lengths so the key is not reliably longest.
- **Preserve:** Young opening (“Then you try to remember the last time you sat down to remember Waheguru without composing a sentence about it”); adult aunt-after-a-fall handling of jp.093–094 without promising protection or blaming; child mango analogy (“You can tell someone about a taste. They still have to try it”).
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 6 of 6 such items; 10 of 11 decisions are two-option.
- **Hindi/Punjabi:** hi adult checked: natural (“मौसी, गिरने से आपके मन का हाल कैसे पता चलेगा?”); misconception line “…ये बता दिया तो समझो जान लिया कि किसी के मन में क्या है” is serviceable but stiff.

#### japji.14 · Japji Pauri 14, Ang 3, Guru Nanak Dev Ji

**revise** (severity 3) · “Just before the last line” · origins japji.14  
Tests: swap partial, dilemma adequate, choices adequate, stages distinct, recall partial, fidelity minor, language not-checked

- **Contributes:** For one who trusts Naam the way is unobstructed, one goes with honour, is not diverted down many side-paths, and is bound to dharam.
- **Reason:** The lesson’s misconception (“If I really trusted Waheguru, nothing would get in the way of my plans”) turns a line that says the trusting one meets no obstruction into a lesson that obstacles happen and promises should be kept anyway; that is a defensible reading but it teaches against the surface of “manai maarag tthaak na paae” without ever naming the tension. The adult payroll story (“I’ll check the urgent process and call by four”) and the poetry-night lift are good workplace ethics that would survive with any quote about keeping one’s word; ‘panth’ and ‘honour’ are barely used. The teen medal story is the strongest variant (“A medal for fair play nearly got in the way of playing fair”). Young Q2 key is 110 characters against 78.
- **Direction:** Name the interpretive question openly: what kind of path stays open (inner steadiness, not diverted by every passing way, honour not dependent on outcome) versus reading easy circumstances as a sign. Build young/adult decisions around misreading ease or difficulty as divine signals (the recall rota and the supplier undercharge already do this well) rather than generic promise-keeping. Use the teen medal story as the model; give ‘mag na chalai panth’ a role. Rebalance lengths.
- **Preserve:** Teen medal/ref story and quiz recall (“What happened to that open path you told me about?”); child sock-show on Dad’s phone; adult recall about an undercharged supplier (“Who has said the second box was a gift?”).

#### japji.15 · Japji Pauri 15, Ang 3, Guru Nanak Dev Ji

**revise** (severity 2) · “They started without me” · origins japji.15  
Tests: swap partial, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity minor, language ok

- **Contributes:** Taking Naam to heart opens the door of liberation, sustains a family, carries Guru and Sikh across, and ends the wandering search for alms.
- **Reason:** The young scene is a real moment of recognition (“Good,” you say. You don’t sound pleased.) and the adult variant pre-empts a harmful reading of “bhaveh na bhikh” by letting the carer accept rotis (“I can still look to Waheguru for strength as I ask him to bring dinner for two”). But the governing misconception, “If I really trusted Waheguru, I would always be the one giving help in my family”, is not a belief anyone brings to this Pauri, and the Guru–Sikh crossing image is flattened into peer mutual help (“We were at different places on the page. We each had something to give”). The key is the longest option in 7 of 11 English questions, including both young decisions.
- **Direction:** Re-centre on what the Pauri actually offers: trust in Naam that sustains a household and the Guru–Sikh relationship of being carried across, distinct from being the family’s indispensable organiser. Replace the misconception with one learners hold (e.g. ‘my family’s practice depends on me’ or ‘asking for help shows weak faith’, which the adult variant already tackles). Keep the Guru–Sikh line from collapsing into ‘everyone helps everyone’. Rebalance lengths.
- **Preserve:** Young video-call opening and pause (“I liked being the one they needed”); adult rotis story and langar-volunteer recall that refuse to read faith from need (“He asked for a meal. How would that tell us where he places his trust?”); child two-squeezes signal.
- **Option fixes:** 11 of 11 decisions are two-option.
- **Hindi/Punjabi:** pa young checked on a related batch lesson; not separately checked here.

#### japji.16.support · Japji Pauri 16 opening (folds japji.16.honour), Ang 3, Guru Nanak Dev Ji

**revise** (severity 3) · “Twenty pages each” · origins japji.16.honour, japji.16.support  
Tests: swap partial, dilemma strong, choices weak, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** The mythic bull holding up the earth is re-read as dharam, child of daya (compassion), held in place by the thread of santokh (contentment); grasping this makes one truthful.
- **Reason:** The daya-as-parent-of-dharam reading gives the stories a genuine hinge (“We’re both doing the same job” vs a little sister’s “Ow!”), and the santokh recall is the best moment (“Could plain covers be enough for all of us? Let’s price that first.”). But in English the key is the strictly longest option in 9 of 11 questions and the longest in 10 of 11, the worst length cue in this batch. The young and adult plots reduce the Pauri to fair-rule-versus-need logistics (print quotas, van steps) that would work with any quote on equity, and the folded Panch/honour lines appear only as a sentence in the adult read.
- **Direction:** Rebalance every question so keys vary in length. Let santokh do more work in young/adult (what am I willing to call enough so that compassion can reach someone), and give the folded honour lines (Panch honoured, attention on the one Guru) a real role, e.g. the adult Mum-honoured-at-gurdwara scene choosing between enjoying the honour and attending as the Panch do. Keep the bull as an image under examination, not a fairness metaphor alone.
- **Preserve:** Child washing-basket scene and take (“‘We’ve each got a handle’ can sound fair till I hear that little ‘Ow!’”); teen camp seconds while volunteers still wash pots; santokh recall about colour covers.
- **Option fixes:** length cue: key strictly longest in 9 of 11 English items (binomial p=0.021).

#### japji.16 · Japji Pauris 16 close–17 (folds japji.17), Angs 3–4, Guru Nanak Dev Ji

**keep** (severity 1) · “Seen at low tide” · origins japji.16, japji.17  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** Faced with creation beyond counting the speaker cannot even offer himself once, yet speaks directly to the Formless One; what pleases You is the good; countless devotees still do not finish the account.
- **Reason:** One of the few lessons that keeps a contemplative passage contemplative: the young survey ‘complete’ list undone by the tide (“Seen at low tide”) and the child’s unnamed bird (“I can run out of bird names before I run out of wonder”) teach wonder addressed to the One rather than a rule. Young Q2 adds a sharp second turn about performing silence for approval (“Whose pleasure mattered by the water? Whose matters to me now?”). The adult wedding pot (“I can return every pot. I’ll never get to the end of what I’ve received”) is specific to ‘vaariaa na jaavaa ek vaar’.
- **Direction:** Polish only: several keys are also the longest (adult Q2 and recall, young recall at 91 vs 86); vary lengths. Watch overlap with japji.21 and japji.24, which share the ‘I cannot describe the One yet I can praise’ core; keep this one anchored on offering/what pleases You.
- **Preserve:** Low-tide premise and campfire turn; child blue-wing game; adult unreturned pot; teen eight seconds of quiet with Dadi.
- **Option fixes:** 11 of 11 decisions are two-option.

#### japji.18 · Japji Pauri 18, Ang 4, Guru Nanak Dev Ji

**keep** (severity 1) · “Posting it tomorrow, promise” · origins japji.18  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** Among countless wrongdoers the slanderer loads the burden on their own head; Nanak speaks humbly and turns to what pleases the Formless One.
- **Reason:** The young scene is exactly the brief’s ‘recognise your own mind’ test: a true story that also earns laughs (“Posting it tomorrow, promise”) and an aunt who needs the facts before paying a deposit. The lesson distinguishes a needed warning from nindaa by motive (“Whose pleasure am I after if I do his voice again?”) and explicitly protects people seeking help from being told they carry the slanderer’s burden (recall: “Treating a request for support as slander could leave your friend carrying the hurt alone”). Rivals are credible (showing the album, telling it ‘exactly’).
- **Direction:** Polish: the adult minutes story drifts from slander to self-honest record-keeping; tie the ‘add’ choice back to whose head carries what. Child Q2 key is longest; vary.
- **Preserve:** Young impression-of-the-photographer premise and the motive question; child “I bet Aman took it” and take (“If a story starts with ‘I bet’, what bit do you really know?”); safeguarding stance in teen and recall.
- **Option fixes:** 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** hi and pa young checked: both idiomatic (hi “हँसते-हँसते लोटपोट हो गए”, “पेशगी”; pa “ਹੱਸ ਹੱਸ ਦੂਹਰੇ ਹੋ ਗਏ”, “ਸਾਈ”). Punjabi uses a colloquial spoken register (ਏ, ਈ, ਹੋਊ) consistently.

#### japji.19 · Japji Pauri 19 (folds japji.19.words), Ang 4, Guru Nanak Dev Ji

**revise** (severity 2) · “Platform two” · origins japji.19.words, japji.19  
Tests: swap pass, dilemma strong, choices weak, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** Through letters and words we name and praise, yet the Writer bears no writing; Naam reaches as far as creation and no place is without it.
- **Reason:** Premises are specific and moving: the station built where Biji shelled peas (“I miss having a place that full of Naam”) and the adult laundry where “You can do that anywhere” is used to justify a locked staff room, which cleverly tests misuse of ‘vin naavai naahee ko thaau’. But the rivals repeatedly state the misconception as doctrine, so the key can be found by matching the read: “Someone needs to start praying before Naam can reach this place”, “so Naam can find us again in the dark”, “this street really is empty of Naam”, “go back to where Naam is closest”. That is thin doctrinal word-matching rather than a credible choice.
- **Direction:** Replace doctrine-statement rivals with credible behaviours or feelings (wanting the podcast to centre the lost kitchen, keeping the cropped photo, waiting to pray until the room is fixed) whose limitation the feedback explains. Keep the adult ‘anywhere’ misuse test and the fate line (jp.163) handling.
- **Preserve:** Platform-two premise; adult laundry crate and key (“We decided when to lock that door, Dad”); child moss behind the tap; teen cropped exhibition photo (“I nearly left a whole lane outside Naam”).
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong; 10 of 11 decisions are two-option.

#### japji.20 · Japji Pauri 20, Ang 4, Guru Nanak Dev Ji

**keep** (severity 1) · “The price of the missing yoghurt” · origins japji.20  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** Water and soap clean body and cloth, but a mind stained by wrongdoing is washed by love of Naam; labels do not make anyone virtuous or sinful; we carry the record of repeated acts and eat what we sow, within Hukam.
- **Reason:** Strong on both habit and misuse. The young refund story catches the repetition behind a corrected mistake (“I’ve come to think it’s their job to spot the mistake I already know about”). The adult variant is a model of fidelity: you post the sowing line under your tomatoes and your flooded sister replies “What did I sow, then?”, and the key refuses any verdict (“Those tomatoes can’t tell me what either of us deserved”). The recall about a job offer and prayers (“Those mornings mattered when the answer was no too”) transfers to a new setting without promising reward.
- **Direction:** Polish: key is longest in 7 of 12 English questions; trim the longer keys. The child recall key (“We can remember Waheguru. Come and wait with me today.”) is the obvious pious option; give the rival more pull.
- **Preserve:** Adult flood scene and reply; young yoghurt-refund habit; child Moti blame-catch; teen nickname labels.
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong; 12 of 12 decisions are two-option.
- **Hindi/Punjabi:** hi and pa child checked: natural and age-appropriate (hi “मोती लाया!”, pa “ਮੈਥੋਂ ਡੁੱਲ੍ਹਿਆ”). Both default the child learner to masculine verb forms (hi “मैं पोंछ दूँगा”, “तुम रुक गए”; pa “ਕਰੇਂਗਾ”, “ਤੂੰ ਰੁਕ ਗਿਆ”) where English is neutral.

#### japji.21 · Japji Pauris 21–22 (folds japji.22), Ang 4, Guru Nanak Dev Ji

**keep** (severity 1) · “Last to speak” · origins japji.21, japji.22  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** No pandit, qazi or yogi knows the moment of creation; only the Creator knows; how then can I speak or praise when everyone sounds wiser than the last, and the tally of skies runs out?
- **Reason:** The young interfaith panel uses the passage’s own scene (scholars of several traditions) and then adds an excellent second turn on ‘ik doo ik siaanaa’: Dad captions the clip “The only one brave enough to say ‘I don’t know’” and the learner notices humility becoming a contest (“I’m starting to enjoy that comparison”). The child ‘birthday of everything’ is a perfect child-scale version, and the rivals are credible (“In the end our faiths all give the same answer”).
- **Direction:** Polish only: child and adult recall keys are longest; vary. Distinguish from japji.16/24 by keeping the ‘sounding wiser’ comparison central.
- **Preserve:** Interfaith-evening premise and the humility-contest turn; child calendar gold star; adult page for the new grandchild (“I started with thirty years of notes. I gave her one morning at the table.”).
- **Option fixes:** 10 of 11 decisions are two-option.

#### japji.23 · Japji Pauri 23, Ang 5, Guru Nanak Dev Ji

**keep** (severity 1) · “I hope they notice” · origins japji.23  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** Praise never takes the One’s full measure; rulers with oceans of wealth do not equal an ant that does not forget the One — the condition, not the smallness, is the point.
- **Reason:** Unusually precise: it catches inverse vanity, the wish to be admired for needing little (“Look how little you need”), and keeps the ant’s condition (‘je tis manahu na veesareh’) central rather than glorifying poverty (child: “Being small all by itself can’t do the remembering for you”). The adult rent-book story (“Do you know who was on my mind when I gave? Harjit.”) and the coins recall make the same insight bite for an adult without ranking givers.
- **Direction:** Polish: young Q1 key (105 chars) and Q2 rival (96) are both very long; trim. Teen voice-mix variant is good but close to japji.3.voices’ ‘many voices’ theme; keep it distinct.
- **Preserve:** Plain-ring premise and pause; child crown/ant play; adult community-kitchen rent and three-option toast question.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 5 such items; 12 of 13 decisions are two-option.

#### japji.24 · Japji Pauri 24, Ang 5, Guru Nanak Dev Ji

**keep** (severity 2) · “The last pencil mark” · origins japji.24  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** There is no end to praise, giving or creation; the Name is higher than the highest; only one as high could know the One; what we have comes as a gift through the gracious glance.
- **Reason:** The adult lookout scene is among the strongest in the course and handles grief without explanation (“I used to think by the time I got to this age I’d understand why she died so young”), with a three-way decision whose rivals are genuinely tempting (“Think how close you and I became after we lost her”). The young finish-line (“Your list of questions has grown”) and child top bunk (“Can you see Waheguru better up there?”) are vivid. Weaknesses are a few straw rivals that simply assert the misconception (“Yes, if you saw everything Waheguru made, you’d know exactly how great Waheguru is”; “we’ll run out of questions about Waheguru too”) and the key being longest in both young decisions (110 vs 99).
- **Direction:** Replace the two straw rivals with credible ones (e.g. ‘once I can read it fluently I’ll stop asking’ phrased as a real hope). Rebalance young lengths. Keep the grief variant as written. Watch overlap with japji.16/21.
- **Preserve:** Adult lookout with Dad; adult anniversary recall (“I don’t think missing him tells us grace is gone”); child top bunk.
- **Option fixes:** 11 of 12 decisions are two-option.

#### japji.25 · Japji Pauri 25, Ang 5, Guru Nanak Dev Ji

**keep** (severity 1) · “I did make extra” · origins japji.25  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** The Giver gives without greed; even the mighty ask; some take and deny; even lasting hunger and pain are addressed to the Giver as ‘Your gifts’; release is in the divine will; the gift of praise makes one a sovereign of sovereigns.
- **Reason:** Confronts the hardest line in the Pauri (jp.233) honestly: a hungry flatmate points to it and asks “Does that really say it’s a gift?”, and the credible rival (“Maybe that’s the gift Waheguru has in mind for you”) is exactly what a kind person might say. The adult uncle asking “Will you promise me that’ll set me free?” keeps liberation in the divine will and makes ‘sovereign above sovereigns’ land on a minute of praise. The teen trial-bargain story adds a third distinct pressure.
- **Direction:** Polish: key is the longest in several questions (young Q1 116 chars, adult Q2 106, child recall); trim. Child variant (asking for courage) is the thinnest; it could use ‘even the mighty ask’ more concretely.
- **Preserve:** Meena and the bowl in the fridge; adult shop key and ‘only for a minute’; recall on someone finding meaning in a job loss without the listener assigning divine intent.
- **Option fixes:** 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** pa young checked: natural (“ਮੇਰੀ ਰੋਟੀ ਦਾ ਖ਼ਰਚਾ ਤੂੰ ਚੁੱਕੇਂ ਇਹ ਮੈਨੂੰ ਚੰਗਾ ਨਹੀਂ ਲੱਗਦਾ”). Scene intensifies ‘skipped dinner’ to “ਤਿੰਨ ਰਾਤਾਂ ਭੁੱਖੀ ਸੌਂ ਚੁੱਕੀ” (slept hungry). First-person learner lines are masculine (“ਮੈਂ ਵੀ ਇਸ ਤੁਕ ’ਤੇ ਰੁਕ ਗਿਆ ਸੀ”, “ਮੈਂ ਨਹੀਂ ਮਿੱਥ ਸਕਦਾ”) where English is neutral.

#### japji.26.trade · Japji Pauri 26, Ang 5, Guru Nanak Dev Ji

**keep** (severity 1) · “I charged her for the bowl” · origins japji.26.trade, japji.26  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** Everything in the divine exchange is beyond price, even the scales and weights of the true court, and voice after voice cannot finish telling it; only the True One knows.
- **Reason:** The scales image is used precisely: the young learner can calculate a refund “to the cent” and then catches the wish for “a receipt from Waheguru too”; the key “When did I start thinking I had the One’s scales at my till?” only works with this Pauri. The adult bindery bill (“It feels odd charging the family for something Nani always calls priceless”) separates honest human accounts from the priceless without excusing non-payment. Weaknesses: the young spiritual question is asserted rather than discovered (“you find yourself wondering if giving the money back counted for more with Waheguru”), and the correct options repeatedly take the same self-questioning shape (“When did I start using my clock to weigh a prayer?”).
- **Direction:** Polish: let the young learner arrive at the Waheguru-ledger thought through a concrete prompt (e.g. the uncle praising them) instead of narrating it; vary the “When did I start…?” formula in young Q2 and adult recall; replace the adult Q2 straw “we’ll have the full measure of it” with a credible rival (e.g. asking the cousins to stop because the book is ‘complete’).
- **Preserve:** Fruit-shop zeroing error, the adult niece’s bill and Mum’s blank last page (“We could fill another book and still have more to say”), child paying three buttons for the drum while kindness has no price, teen recall about a class vote that cannot speak for Waheguru.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 5 such items; 1 “I’ll know / proof / sign” distractor, always wrong; 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** hi/pa child checked: natural play register (हिं ‘दुकान-दुकान खेल रहे हो’, ਪੰ ‘ਹੱਟੀ ਹੱਟੀ ਖੇਡ ਰਿਹਾ ਏਂ’). Punjabi child addresses a male child (‘ਰਿਹਾ ਏਂ’, ‘ਤੁਰ ਪਿਆ’); English is gender-neutral.

#### japji.27.song · Japji Pauri 27 (So Dar), Ang 6, Guru Nanak Dev Ji

**revise** (severity 2) · “The blue front door” · origins japji.27.song, japji.27  
Tests: swap partial, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language not-checked

- *Auditor calibration:* Changed from keep. The first half of the Pauri, the whole creation singing at the One’s door, appears only as one sentence in the read. Nothing asks the learner to dwell on praise, so the contemplative half goes untaught. (batch reading: keep 1)
- **Contributes:** At the One’s door the whole creation sings, more singers than Nanak can recall; the Creator beholds the work, no one can give the Sovereign orders, and the close calls us to live in that will.
- **Reason:** The young scene turns a sincere prayer into a guarantee (“We asked Waheguru together. That’s our door.”) and the key separates the prayer from the promise: “I meant every word. I’m sorry I promised you the keys.” The adult brother who says “Accepting this decision is how we accept Waheguru’s will” is a vivid, specific misuse of raza, exactly what the caution warns against. The Pauri’s cosmic chorus is reduced to one READ sentence (“Listen to who sings there”), so the contemplative half of the unit is under-taught; the lesson is really about the last two lines.
- **Direction:** Polish: give the chorus a scored or reflective moment (e.g. the child’s “Even the wind sings” idea made into a listening choice for older stages) so praise, not only ‘no one gives orders’, is learnt; make the adult recall (chairing a meeting) a different relationship from the adult scene’s ‘head of the table’.
- **Preserve:** Blue door and the kerb scene (“I can’t ask for anything else today”), young recall where the sister claims to know “why Waheguru kept us waiting”, child kite and singing wind, adult brother’s claim to speak for Waheguru’s will and Dad’s folded list.
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong; 12 of 12 decisions are two-option.

#### japji.28 · Japji Pauri 28, Ang 6, Guru Nanak Dev Ji

**keep** (severity 1) · “The first person he called” · origins japji.28.signs, japji.28, japji.28.salute  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language minor

- **Contributes:** The yogi’s outward signs become inner disciplines; the fellowship is opened to everyone (sagal jamaatee) and the real victory is over one’s own mind, as wide as the world.
- **Reason:** One of the course’s best: the learner is proud of Aman and hurt by their own rejection in the same breath (“You’re proud of him. Your stomach drops.”), and the private pause legitimises both, including “I need a minute… You don’t owe anyone an instant celebration.” Q1 has three credible replies, each with a precise cost (“It costs you the truth about how much you wanted this”), and the recall moves the same test to a stranger and a reserve list while keeping the learner’s own claim (“Wanting a place doesn’t disqualify you”). Limits: man jeetai jag jeet is taught only as noticing comparison, the yogic frame (contentment as earrings, trust as staff) is never exercised, and the child Q2 asks for the wrong thought (“Which thought could turn this back into a contest?”), an inverted prompt that can confuse young readers.
- **Direction:** Polish only: rephrase child Q2 to a forward choice; let one older stage touch the yogic images (e.g. what ‘contentment worn as earrings’ looks like when the result is bad news); change the adult recall away from workplace credit, which repeats japji.mool’s stolen-credit plot.
- **Preserve:** The three-option pause and its non-judging responses; simultaneous pride and hurt; the three-way Q1 with explained attraction and cost; the reserve-list recall (send the link, keep my name on the list); adult unseen care work with “Listen to what the word ‘just’ does to her Friday” and the practical swap; teen private chat that quietly redraws the team.
- **Hindi/Punjabi:** hi/pa young checked: natural peer register (हिं ‘तू/तेरा’, ‘दिल भी बैठ गया’; ਪੰ ‘ਹੋ ਜਾਊ’, ‘ਕਰਨੈਂ’ colloquial). Hindi READ ‘मनि जीतै जगु जीतु में अपने मन पर जीत ही जग पर जीत है’ is clumsy (‘X में … है’). ‘प्रतीक्षा सूची’ is bookish beside the chatty dialogue. Both default the learner to masculine in places.

#### japji.29 · Japji Pauri 29, Ang 6, Guru Nanak Dev Ji

**revise** (severity 2) · “Why they asked me” · origins japji.29  
Tests: swap partial, dilemma adequate, choices adequate, stages partial, recall transfer, fidelity ok, language not-checked

- **Contributes:** Wisdom is the meal and compassion serves it; the sacred sound resounds in every heart; one Master holds all, special powers are a different taste, and meeting and parting run the world.
- **Reason:** The stages teach different lessons: young is about not ranking hearts by an experience (“It can’t tell me there’s anything missing in you”), child and teen about serving the right portion of wisdom (“Just a little, please”), adult about meeting and parting and the urge to explain it (“Three people have already told me it was written”). The shared misconception “If I know more, the kindest thing is always to tell you all of it now” does not fit the young story at all. The young Q2 key “Let Neha and me each welcome a newcomer. See how we listen.” is vague and reads as the obviously humble option; the adult and child are strong and specific.
- **Direction:** Choose one spine that holds both halves of the line: compassion decides how wisdom is served, because the sound is already in every heart. Rewrite young so the decision is how to share the kirtan moment with newcomers without making it a benchmark (keep Neha), with a concrete Q2 rival such as describing ‘what to listen for’. Keep adult ‘two trains’ but tie its misconception to sanjog/vijog. Give each stage its own matching misconception.
- **Preserve:** Child langar spoon that stops halfway; teen Mehar’s paper-heart book (“Naad lives in a few special hearts”) and the gold heart for grandad; adult station scene, “I hear both trains in that line” and the refusal to explain the nephew’s departure; young recall about excluding a volunteer for her experience.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 6 of 6 such items; 12 of 12 decisions are two-option.

#### japji.30 · Japji Pauri 30, Ang 7, Guru Nanak Dev Ji

**revise** (severity 2) · “Seat three” · origins japji.30  
Tests: swap partial, dilemma adequate, choices adequate, stages partial, recall partial, fidelity ok, language not-checked

- **Contributes:** Even the three great powers of the traditional image act within the One’s command; the One sees them while they cannot see the One, and that wonder ends in a bow.
- **Reason:** The teen story is the strongest in the lesson: “I’ve got Waheguru watching for cheats!” is a recognisable misuse that the Pauri’s reversed gaze corrects. The young audition rejection drifts into resilience advice (“What power have you given the woman in seat three?”) that survives without this Pauri, and the misconception “A big enough task must give its holder the same view as the One” fits young and teen but not the child or adult stories. Child and adult have only one scored decision each, and the adult recall rival is a straw (“Why not try without asking this time? It could show you just how strong your trust is”).
- **Direction:** Centre every stage on the direction of the gaze and the bow: whose eyes am I performing for, and Who sees the one holding court? Keep teen. Rework young so the dancer’s prayer-time fixation on the director becomes the dilemma (where does my bow go?) rather than career self-worth; add a second decision to child and adult; replace the straw recall rival with a credible one (e.g. ‘asking is for people who aren’t sure they’re seen’).
- **Preserve:** Teen treasure-hunt surveillance line and the sister’s question “Who are we bowing to? The judge?”; child’s Dad who saw the lost blue shoe; adult music teacher handing over the first note from the back row; young recall where a judge resists saying “This is what Waheguru made you for”.
- **Option fixes:** reverse length cue: key strictly longest in only 2 of 10 items, so the shortest option is a tell; 10 of 10 decisions are two-option.

#### japji.31 · Japji Pauri 31, Ang 7, Guru Nanak Dev Ji

**keep** (severity 1) · “Every second Friday” · origins japji.31  
Tests: swap pass, dilemma adequate, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** The One’s seat and storehouses are in every world, provision laid in at once, and the Creator goes on making and watching over creation; the work of the True One is true.
- **Reason:** The pairing the Pauri makes (laid in once, still watched over) is exactly the lesson’s hinge: the young remitter who thanked Waheguru only on the first Friday, the child whose Nani “finished those weeks ago” but still asks about cold fingers, the adult pantry with “one bag of rice left and two families on their way”. Fidelity is careful: the young Q2 rejects “I’m trusting Waheguru for another shift. Count on the usual amount” and the adult rejects promising to cover every shortage. Weak points are predictable rivals (child: “That’s how I’ll know Waheguru cares”) and a mild length cue (the key is strictly longest in 8 of 13 decisions, all two-option).
- **Direction:** Polish: replace the ‘proof of care’ straw rivals with credible ones; rebalance option lengths; the young scene is quiet, consider sharpening the stake (Mum’s call lands on a day you resent sending money).
- **Preserve:** First-pay remittance and the bus ‘thank you’; telling Mum the amount will be less; Nani’s mittens; the pantry two-pantry rescue and “imagining the whole storehouse has to be hers”; teen forecast rain (“Why? We knew on Tuesday.”); glasses and leaves recall.
- **Option fixes:** 2 “I’ll know / proof / sign” distractors, always wrong; 13 of 13 decisions are two-option.

#### japji.32 · Japji Pauri 32, Ang 7, Guru Nanak Dev Ji

**keep** (severity 1) · “The same patch of sky” · origins japji.32  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** A tongue multiplied beyond imagining repeats the one Naam, steps rise towards union and even tiny creatures long for the sky, yet union comes by grace and the claim to have done it oneself is hollow.
- **Reason:** Every stage locates the hollow boast inside sincere practice rather than in a villain: the rooftop where all you can think is “Is it happening yet?”, Dadi taking the lift (“But Dadi, how will we get closer to Waheguru?”), the blank Tuesday on the moon calendar, Dad’s younger recorded voice. The young Q1 offers three credible rivals (recreate every detail / wait for the feeling / say the Name even if ordinary). The recalls transfer well, especially the adult family-reading invitation (“Are we giving thanks for a month together or claiming we’ve earned a right to grace?”). Minor: the tiny creatures’ imitation is read only as longing.
- **Direction:** Keep; optional polish: let one stage notice the imitation sense of keettaa aaee rees (copying someone’s practice), which the caution itself names.
- **Preserve:** All four scenes; the young three-option Q1; teen Q1 identifying the thought that assumes the moons measure closeness; adult ‘listen this time’ ending; child echo recall.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 5 such items; 11 of 12 decisions are two-option.

#### japji.33 · Japji Pauri 33, Ang 7, Guru Nanak Dev Ji (jp.317–jp.324)

**revise** (severity 5) · “Who gets Friday?” · origins japji.33  
Tests: swap fail, dilemma weak, choices weak, stages partial, recall partial, fidelity minor, language minor

- **Contributes:** A litany of what is not in our power (speech and silence, asking and giving, life and death, rule and wealth that stir the mind, awareness and reflection, the method of release) turns to the One in whose hand the power is, who makes and watches; no one is high or low.
- **Reason:** The young headline story is a scheduling and gift-debt problem (“Your cousin’s engagement is next Friday. Will you take the photos?”) whose sensible answer (keep the paid booking, offer Sunday) survives without any Pauri; the link is an awkward rhetorical patch: “What if my aunt depended on Waheguru as much in giving as I did in receiving?”. The whole lesson reduces jor to ‘a gift doesn’t create rank’ (misconception “Until I can give as much as I received, I’m beneath the person who helped me”), and the focus skips jp.320–322, so rule, wealth, understanding and liberation are never taught; the turn to the One who holds power appears only as a READ sentence. Rivals are straw (“If I take enough pictures for the family I’ll finally get an equal say”), the young take is muddled (“I thought only the person who needed the camera depended on Waheguru”), and the young recall about a lens loan and naming a business repeats the same debt plot.
- **Direction:** Rewrite per the brief: one dilemma where the learner has claimed power over a result they never held (the brother’s appeal: “You promised we’d get in”), with choices that distinguish taking responsibility (“I was wrong to promise you a place. I can sit with you now, and tomorrow we can see if there’s another route”) from both false control and fatalism. Walk the jor list explicitly (speaking/silence, asking/giving, life/death, wealth, understanding) and land on jis hath jor; the recall asks what a friend’s acceptance proves about either person’s worth (utam neech na koe). Avoid fatalism and any claim about why an outcome happened.
- **Preserve:** Adult hospital scene: Mum’s “Promise me I’ll drive you home again” and the feedback “You can commit to caring for her. Can you promise what that care will make possible?”, plus the take “We’ve changed places. Neither of us has moved above the other.” Teen Kabir who “had the words ready… then I just couldn’t say them” (speech not in our power) and “I was proud I spoke. I’d forgotten to be grateful I could.” Teen recall feedback “Her place on the team changes. Her worth doesn’t.”
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 4 such items; 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** hi/pa young checked: the READ’s closing question is stilted in both (हिं ‘…देते वक़्त मौसी को भी उतना ही था तो?’, ਪੰ ‘…ਓਨਾ ਈ ਸੀ ਤਾਂ?’), and the take turns into an odd third-person self-reference (हिं ‘…तो बस वो था जिसे कैमरे की ज़रूरत थी’). Both default the learner to masculine (‘चाहता था’, ‘ਦੇਵੇਂਗਾ’). Otherwise idiomatic (‘वही दिन, वही वक़्त’).

#### japji.34.earth · Japji Pauri 34 (Dharam Khand), Ang 7, Guru Nanak Dev Ji

**revise** (severity 3) · “The sofa again” · origins japji.34.earth, japji.34  
Tests: swap partial, dilemma adequate, choices adequate, stages partial, recall transfer, fidelity ok, language not-checked

- **Contributes:** Amid nights, seasons and elements the earth is set as a place to practise dharam, full of countless beings; deeds are considered in the true court, acceptance comes by grace and only there is raw or ripe known.
- **Reason:** The lesson splits into two unrelated spines: young and teen recall teach not judging a whole person from one act (“Your decision affects her. It still can’t settle what has ripened in her before the One”), while child and adult teach noticing other lives on the earth (ants under the picnic rug, a lizard’s gap in the fence), and teen teaches seva beyond the shift. The shared misconception “I can tell from this one act where a person stands with Waheguru” fits none of the child or adult scenes. The young housemate plot (lease, cousins on the sofa) echoes japji.1.walk’s lease story, and the child Q2 lurches to theology (“Does Waheguru think you’re better than me?”). The adult garden-award recall (“There’s that mark of acceptance we read about”) is a genuine, specific transfer.
- **Direction:** Pick one centre that the Pauri actually joins: this earth is the dharamsal where my deeds are real and weighed, and the verdict on what has ripened belongs to the true court, with acceptance by grace. Rebuild child and adult so the ecological attention becomes a deed I am responsible for without turning it into a ranking; drop or rewrite the young lease plot to avoid the japji.1.walk repeat; one misconception per stage. A split is not needed.
- **Preserve:** Young Q2’s three options and the feedback about what a decision can and cannot settle; adult garden-award recall and the neighbour who lost a crop to rabbits (“Does that make me the selfish one?”); child ants with the crumb bigger than its head; teen two left shoes.
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong; 11 of 12 decisions are two-option.

#### japji.35 · Japji Pauri 35 (Gian Khand), Ang 7, Guru Nanak Dev Ji

**revise** (severity 2) · “What did you see?” · origins japji.35  
Tests: swap partial, dilemma adequate, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- *Auditor calibration:* Changed from keep. It only partly passes the swap test, its keys are the predictably curious option set against straw rivals, and Gian Khand risks reading as a gratitude exercise. (batch reading: keep 2)
- **Contributes:** Leaving Dharam Khand, the realm of knowledge multiplies everything familiar (winds, waters, fires, Krishnas, Shivas, worlds, languages, ways of awareness, those who serve) until Nanak sees no end.
- **Reason:** The lesson keeps the Pauri contemplative: the clouded observatory that turns into wonder at the night crew (“The people who serve and those circling worlds belong in the same breath of wonder”), Nani’s nightly “What surprised you in Waheguru’s world today?”, and the adult walk where a Krishna lullaby meets a familiar name from Japji without equating traditions (“Does hearing the same name tell you what each father meant?”). The risk is generic ‘notice the ordinary’ advice that any nature quotation could carry, and the keys are predictably the curious option against straw rivals such as “All that time talking to the night crew was just filling in the hours.”
- **Direction:** Targeted polish: make rivals credible (e.g. the efficient answer that genuinely helps the brother, or a wish to ‘master’ a tradition’s names that sounds devout); keep the Gian Khand frame (knowledge that keeps opening) explicit so the lesson does not read as a gratitude exercise.
- **Preserve:** Adult Uma and the Krishna lullaby handled with care; teen Nana’s dialect welcome that Leah notices and the ‘Move up a bit!’ welcome; young night crew and the bus full of people starting work; child counting wind sounds with Nani.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 4 such items; 12 of 12 decisions are two-option.

#### japji.36 · Japji Pauri 36 (Gian Khand to Saram Khand), Ang 7, Guru Nanak Dev Ji

**keep** (severity 1) · “I learnt patience” · origins japji.36  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** Knowledge blazes with joy; then in Saram Khand something beautiful is shaped, too deep to describe without regret, as awareness, understanding, mind and judgement themselves take form.
- **Reason:** The young opening dramatises the Pauri’s own problem with speech: “You type ‘I learnt patience’ and delete it. It sounds as though you’ve finished learning.” The key gives a glimpse rather than a summary (“I used to watch for an empty cup. One day I noticed the chair.”) and the rival “I’d hate to give you the wrong idea” is a credible appeal to ineffability. Child (dent pressed into a bowl so Dadi’s buttons can slide out) and teen (chess seat swapping) show attention itself being shaped. The adult “You always…” reply is closer to anger management, and its recall options are both 71 characters and almost indistinguishable in quality.
- **Direction:** Polish: in the adult recall make the rival clearly a claim to a finished state (“I’m a patient person now”) so the decision is about certifying progress; otherwise keep.
- **Preserve:** The deleted “I learnt patience”, cup-to-chair glimpse and the open Q2 (“I still don’t know. Next time I’ll ask”); the dented bowl; the chess seat swap and the lunch-hall laugh; the honest “Interpretations differ” framing of Saram Khand.
- **Option fixes:** 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** hi/pa young checked: natural (हिं ‘सब्र आ गया’, ਪੰ ‘ਸਬਰ ਆ ਗਿਆ’); Saram Khand gloss rendered carefully as one reading (‘…भी समझ सकते हैं’). Masculine first person (‘पूछूँगा’, ‘ਪੁੱਛਾਂਗਾ’).

#### japji.37.grace · Japji Pauri 37 (Karam Khand, first half), Ang 8, Guru Nanak Dev Ji

**keep** (severity 2) · “The second lie” · origins japji.37.grace  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** In Karam Khand strength is grace: the mighty are filled through and through with the One, death and deceit lose their hold on those in whose hearts the One dwells, and devotees rejoice with the True One within.
- **Reason:** The young story faces the hardest misreading of the Pauri directly: after a partner’s deception, the line about those who cannot be deceived “is beginning to sound like a judgement on you”, and the key answers with care (“His choice to hide the truth was his responsibility. Spiritual strength doesn’t mean always being able to see through a person.”). The adult grief-and-joy drive (“Her hand gets there first. Up it goes.”) keeps the passage contemplative. But the misconception “You can tell how much strength Waheguru has given someone by how they look from the outside” does not match the young story’s actual fear (“If I’d really kept Waheguru in my heart, I’d have known”), the adult Q1 options run to 110–113 characters, and the child rival “Let’s see how long we can sit alone. That’ll tell us how brave Waheguru made us.” is a straw.
- **Direction:** Targeted polish: give young its own misconception (faith as a guarantee against being deceived); shorten the adult Q1 options; replace the child straw rival with a credible ‘hero voice’ choice; fix the child recall feedback “Two hands can meet even when two hearts are full of courage”, which reads as a non sequitur.
- **Preserve:** The deception story and its fidelity-safe feedback; the young recall (“This time nobody can fool me.”); adult radio and the freedom for tears and joy together; teen 22 votes vs the two for Sara and the honest prayer “even with the cake in front of me I’m counting votes”.
- **Option fixes:** 3 “I’ll know / proof / sign” distractors, always wrong; 12 of 12 decisions are two-option.

#### japji.37 · Japji Pauri 37 (second half, Sach Khand), Ang 8, Guru Nanak Dev Ji

**revise** (severity 2) · “If we’re meant to” · origins japji.37  
Tests: swap partial, dilemma adequate, choices adequate, stages distinct, recall partial, fidelity ok, language not-checked

- **Contributes:** Sach Khand is not an empty void: the Formless One dwells there and beholds endless forms and worlds with a gracious, delighted gaze, work unfolds in Hukam, and saying this is ‘hard as steel’.
- **Reason:** Child (‘Find Waheguru for me’ in the clouds, ‘The elephant went away. Waheguru didn’t.’), teen (the blue fish that ‘flashes blue every time it turns’) and adult (the footbridge, ‘When did this become a place to stand still?’) all carry the Pauri’s distinctive movement from the Formless One to forms beheld with delight, and the adult’s ‘Even telling you what happened in me just now is hard enough’ honours the ‘hard as steel’ close. The young story drifts: ‘If we’re meant to stay friends, we will’ turns Sach Khand into a lesson on fatalism versus agency (‘Why did I think living in Hukam meant sitting still?’), which Pauris 1–2 already own and which would survive with any Hukam line. Its recall key (84 chars) sits against a 105-char ‘Once we know the garden can stay we’ll know what Waheguru wants’ distractor, another instance of the course-wide ‘then I’ll know’ sign-seeking straw.
- **Direction:** Rebuild the young variant around looking again with delight and the limits of telling (e.g. a first flat or first finished project where the urge is to move on, or a moment of awe one cannot describe to a friend), keeping the friendship idea only if the pivot is wonder at the other’s life rather than whether to text. Replace the young recall with a transfer about lingering/describing rather than another ‘is it meant to be’ choice. Keep child, teen and adult with light edits.
- **Preserve:** Adult bridge and ‘two small girls stop in the middle of the bridge’; adult Q2 key ‘I’m still wondering’ against ‘multiplied by all the worlds there are’ (a credible, well-explained rival); child cloud game and puddle recall; teen fish and the orange recall ‘I’d struggle to tell you all the colours in just this one orange’.
- **Option fixes:** 2 “I’ll know / proof / sign” distractors, always wrong; 11 of 12 decisions are two-option.

#### japji.38 · Japji Pauri 38 (the true mint), Ang 8, Guru Nanak Dev Ji

**keep** (severity 1) · “The voice I came in with” · origins japji.38  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** Restraint is only the workshop: patience, understanding, awe, effort and above all love as the vessel are needed for the Shabad to take shape, and even this work belongs to those who receive grace.
- **Reason:** The young scene earns recognition before any term: ‘“Use your…” You bite your tongue.’ The Q-before then asks what restraint has actually achieved (‘I stopped a few words’ vs ‘I’ve made sure Jas won’t dread bringing the next tray out’), which is exactly the Pauri’s point that the workshop is not the vessel. The adult truce over Dad’s shop (‘Surely I’ve done enough by keeping quiet’) and its Q2 rival ‘I’ll come back when I’ve got this temper under control. Then I’ll be ready to ask for Your grace’ teach grace inside the work, not after it. Teen (‘Maybe being scared of that tap means I take this seriously’) distinguishes awe from fear well with three credible options.
- **Direction:** Polish only: the child plot is odd (the sister offers ‘You can tie a knot in mine’, inviting retaliation) and the child prompts are abstract for a child (‘What could you do if patience brought that bowl along?’, ‘How might that goldsmith help?’); give the child a concrete choice in plain words. The young recall key asks a workmate to pray with you at the café (‘I’ll be asking Waheguru for patience before we start. Join me?’), which reads as the single devout option; let the key be the admission of effort and need without staging a shared prayer at work.
- **Preserve:** Young café scene and Q-before; adult wedding speech, the apron detail and ‘Help me see the man who remembered the apron when we go back to those accounts’; teen tapping-table agreement; adult recall that patience cannot settle what two other people will do.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 4 such items; reverse length cue: key strictly longest in only 2 of 12 items, so the shortest option is a tell; 1 “I’ll know / proof / sign” distractor, always wrong; 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** Hindi child natural (‘सुनार कौन है? सब्र! और कटोरा किसका बना है? प्यार का।’); the metaphor prompt ‘अगर सब्र प्यार का कटोरा साथ ले आए तो क्या कर सकते हो?’ is as abstract as the English. Child learner is masculine (‘मैं रुकता हूँ’, ‘लगाने वाला था’).

#### japji.salok · Japji closing salok (Pavan guru), Ang 8, Guru Nanak Dev Ji

**revise** (severity 2) · “The night on the floor” · origins japji.salok  
Tests: swap partial, dilemma strong, choices weak, stages distinct, recall partial, fidelity minor, language minor

- **Contributes:** The whole world plays held by air, water, earth, day and night, yet each answers for their own deeds before Dharam; the last image widens to those who laboured in Naam with faces shining and many freed with them.
- **Reason:** Verified length cue: the key is the strictly longest option in 11 of 12 English questions (only the adult recall ‘van’ is shorter); most margins are small but young Q2 is 105 vs 63 chars and the rival ‘If I take your shifts, will that make us even for that night?’ is a straw. The young story (‘Noor stayed till two, then slept on the floor till the first bus’) and teen stand-in referee (‘It crossed the touchline by a good handspan’) are vivid and teach own-deeds-within-a-shared-result, but that half would survive with many karma lines; only the adult aunt’s prayer mat (‘You never knew I went back to bed’) reaches the salok’s distinctive ‘many set free with them’. The teen recall stretches mukti into refereeing: ‘The salok closes with people who worked at remembering Naam and many set free with them. What does that open up here?’ with key ‘A call might reach further than the referee’, which the lesson’s own caution forbids (‘Do not turn care of a field or a shared habit into the meaning of mukti’).
- **Direction:** Rebalance option lengths in every stage (shorten keys, lengthen rivals with real appeal). Replace young Q2’s ‘even’ straw with a credible rival (e.g. quietly taking every late shift yourself without asking her). Rewrite the teen recall so it tests own-deeds or the shared ground, not liberation; keep ‘with them’ for contexts of remembrance only, as the young recall and adult do. Strengthen the opening images (air as Guru, water as father, earth as mother, day and night as carers) in young/teen so the lesson is not only about accountability; the child ‘patch of sky’ does this best.
- **Preserve:** Adult aunt’s mat and son’s secret mornings, with the restrained key ‘Do you know my son thinks of you and Waheguru when he hears a milk van?’; young recall feedback ‘You needn’t make a claim about either of you to wonder at the word “with”’; child ‘That great big sky held both of us. That little footprint was mine.’; teen referee scene.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 4 such items; length cue: key strictly longest in 11 of 12 English items (binomial p=0.003); 12 of 12 decisions are two-option.
- **Hindi/Punjabi:** Hindi and Punjabi young are natural and faithful. Gendered learner: Noor addresses ‘you’ as male (Hindi ‘हटवाने लगे’, Punjabi ‘ਕਟਵਾਉਣ ਲੱਗਾ’, ‘ਆ ਗਿਆਂ’); Punjabi register is strongly colloquial (‘ਹੋਊ’, ‘ਲੱਗੂ’, ‘ਈ’, ‘ਆਂ’, ‘ਏ’).

### So Dar

#### sodar.1.opening · So Dar shabad 1 (So dar tera keha), Ang 8–9, Guru Nanak Dev Ji

**revise** (severity 2) · “Tell Waheguru for me” · origins sodar.1.opening, sodar.1.song, sodar.1  
Tests: swap pass, dilemma adequate, choices adequate, stages distinct, recall transfer, fidelity minor, language not-checked

- **Contributes:** An intimate second-person address (‘Your door, Your instruments, Your singers’) opens onto a vast chorus of all creation singing to the One, more singers than the speaker can call to mind.
- **Reason:** The young set-up is recognisable and specific to the direct address: asking Mum to ‘thank Waheguru for me’ then ‘You’d counted on her knowing the words’. The teen card with ‘One name on the front. Yours.’ and the recall ‘Someone whose name I may never know is singing to the same One I sing to’ are the lesson at its best. But the child and adult turn the cosmic chorus into literal object sounds: the kitchen tap (‘The water and I could sing to Waheguru’), the campfire key ‘Could the fire still be singing to Waheguru?’ (‘Crackle, pop!’) and the ring stone (‘Could that little flash be its own way of singing’), which is thin image-matching and edges toward the physical-sound reading the caution rules out. The young keys are each a prayer spoken aloud (‘Waheguru, You brought the sound of those waves right to my window. Thank You.’), making the devout utterance the predictable answer.
- **Direction:** Keep the ‘many voices, many singers I cannot call to mind’ insight but anchor child/adult in people and moments the child or adult had overlooked (a voice they did not notice, someone singing differently) rather than tap water, fire or a jewel literally singing; if creation imagery stays, frame it as wonder the passage invites, not a sound to listen for. In young, let the key be a choice about turning to the One oneself that does not have to be a scripted prayer, and make a rival equally warm.
- **Preserve:** Teen Naniji card and cousin’s ‘So why does it hurt that Naniji didn’t notice?’; teen train recall; adult harmonium handover ‘I’d like to listen’ and uncle’s broken string recall ‘I wonder who else is singing in ways I can’t hear’; young pause ‘She always knows how to begin.’
- **Option fixes:** 10 of 11 decisions are two-option.

#### sodar.2.opening · So Dar shabad 2 (Sun vadda aakhai sabh koe), Ang 9, Guru Nanak Dev Ji

**keep** (severity 1) · “Once more, please” · origins sodar.2.opening, sodar.2  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** We call the One great by hearsay; those who try to describe become absorbed; the question ‘how great?’ itself belongs inside praise, and even the chance to praise is a gift of the One whose stores overflow.
- **Reason:** Each stage reaches the passage’s particular paradox rather than generic gratitude. Young: after six months learning on the train, Nanaji’s ‘Once more, please’ means ‘I was still thinking about the depth of that goodness’, and the rival ‘If it’s a gift, how could it be hard work?’ is a genuinely tempting misreading of grace. Teen: ‘How great? What do you mean when you sing that?’ leads to ‘I think I could sing it with a real question in my voice today.’ Adult: the father who rented all his life and still said ‘How great You are’, with the rival ‘This house explains why he kept saying it’ properly refusing to make outcomes the measure of praise. Keys are not systematically longest (child, adult keys shorter).
- **Direction:** Polish only: the teen Q2 rival ‘We could spend that time on the tune instead’ (102 chars) is a weak straw; give it more appeal. The young recall key and rival are near-equal length and both reasonable; fine.
- **Preserve:** Young Nanaji scene and the ‘deny’ rival; child gratitude book and ‘We’ve run out of pages. Waheguru’s still got those full storehouses’; child hug recall; adult rented-kitchen/first-house story with its caution about ranking by home ownership.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 5 such items; 11 of 12 decisions are two-option.

#### sodar.3.opening · So Dar shabad 3, opening and rahao (Aakhaa jeevaa), Ang 9, Guru Nanak Dev Ji

**keep** (severity 1) · “Nothing left to ask for” · origins sodar.3.opening  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** Speaking the Name is life and forgetting is withering, yet it is hard to say; a hunger for Naam itself grows, and the rahao asks a mother how the True One could ever be forgotten.
- **Reason:** The young story finds the hunger exactly where it hides: after the course offer, ‘What are you going to ask for now?’ and the key ‘I came here wanting a place on the course. I’ve come to want this time remembering Waheguru too.’ Its Q2 rival ‘I stopped as soon as I got it’ is a credible self-accusation. Teen (Simran rehearsing comebacks through the shabad, ‘I still want to hear it’) and adult (a daughter asking ‘A little longer, Mum?’ as relatives arrive) are distinct pressures, and the adult recall about a carer in tears keeps ‘no timetable for sorrow to end’. The stated misconception ‘If I still long to remember Waheguru, I must have done something wrong the first time’ is an odd belief that few learners hold, and it produces the child straw ‘If I want to say it again, I must have got it wrong. Will you check?’
- **Direction:** Reframe the misconception toward what the stories actually test (remembrance as a means to an outcome, or forgetting as proof of insincerity) and replace the child ‘wrong’ straw accordingly. In the adult Q2 key, drop the self-referential ‘the hunger I was hearing about in So Dar’ in favour of plain speech. Trim the teen Q1 key (113 chars, the longest).
- **Preserve:** Young fountain and the ‘nothing left to ask for’ turn; teen bus earbud scene; child ‘Still hungry for stories?’ with the yawn question (‘Does the yawn mean you didn’t really want to remember Waheguru?’), which protects children from scoring their attention; adult recall offering to sit with her dad.
- **Option fixes:** 12 of 12 decisions are two-option.

#### sodar.3 · So Dar shabad 3, later stanzas (Je sabh mil kai … naavai baajh sanaat), Ang 9–10, Guru Nanak Dev Ji

**keep** (severity 1) · “Three generations at the pump” · origins sodar.3  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** All our praise together neither enlarges nor diminishes the One whose giving never runs out and is as vast as the Giver; the stark close locates lowliness in forgetting the Master, not in birth.
- **Reason:** The lesson uses this stanza’s own edges: the young ‘Three generations of seva. It’s in your blood!’ meets the closing caste language without ranking anyone (‘Nobody’s birth can tell me their worth’), and the recall key ‘Could we begin with the woman you remember?’ against ‘Then they’ll know which family to take as their example’ tests the same insight in a new setting. The adult brother cooking for neighbours (‘What good is that if I stop after six weeks?’) gives a three-option decision where each rival is credible and ‘Couldn’t the One who keeps giving work through both of us?’ keeps humans from playing the inexhaustible Giver. The teen empty hall (‘Fifty chairs. Five people.’) with the rival ‘That many voices could make Waheguru a little greater’ is directly tied to ‘vaddaa na hovai ghaatt na jaae’.
- **Direction:** Polish: young Q1 key carries a doctrinal sentence (‘The chance to do seva is Waheguru’s gift’), so the right answer reads as the pious one; let the invitation carry it. Child Q2 rival ‘It’s best to give the same size back’ is thin. Watch overlap of ‘peas’ with sodar.1.opening and ‘Dadaji’ with sodar.3.opening in the same reading session.
- **Preserve:** Young bike-repair seva photo and the food-pantry recall; adult Wednesday dinners and the child next door with ‘strong opinions about peas’; teen fifty chairs; child ‘How would you wrap the night?’
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 5 such items; 11 of 12 decisions are two-option.

#### sodar.4 · So Dar shabad 4 (Har ke jan satgur, Gujri), Ang 10, Guru Ram Das Ji

**keep** (severity 1) · “Twelve stops from home” · origins sodar.4  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** Feeling as small as insects we ask the Guru, as a friend, for the light of Naam; Naam becomes life’s companion and praise our provision on the road, and in sangat good qualities come to light, with a stark lament for life outside that company.
- **Reason:** The adult handles the hardest line well: reading Rehras, the sister who keeps the shop open asks ‘Is that line about me?’, and the take is ‘Then I saw whose time I’d been using to sit in sangat’, which keeps the lament’s force without condemning her. The young voice note from Biji (‘Who’s keeping you company on that bus?’) ties directly to ‘praan sakhaaee’ and ‘raharaas’ as provision for the journey. Teen goosebumps (‘What might you miss if you only looked for goosebumps?’) and child (‘He pictures us as tiny as insects’) are distinct. Weak spots: both young keys are prayers spoken aloud (‘Guru Ji, let the Name shine in me’), and the child Q-before ‘What can she tell just from seeing your finger stop?’ is a mind-reading question where ‘That I’d like her to take over my turn’ is equally defensible.
- **Direction:** Polish: give young Q2 a non-liturgical key (e.g. playing it once more and then carrying the line in memory) so the right answer is not always the prayer; rework the child Q-before into a choice the child makes rather than guessing the sister’s inference. Align the misconception (judging who has the light by fluency or attendance) with the young variant, which does not test it.
- **Preserve:** Adult Sunday-shop story with three credible options; young Biji voice message and ‘Twelve stops to go’; teen ‘I’m usually impatient when someone asks again. Look how much time Jot’s giving her.’; adult recall offering the car-park volunteer a turn inside.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 5 such items; 1 “I’ll know / proof / sign” distractor, always wrong; 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** Hindi and Punjabi child read naturally; respectful plural for Didi (‘दीदी पूछती हैं’, ‘ਦੀਦੀ ਪੁੱਛਦੇ ਨੇ’) is idiomatic. Child learner is masculine in both (‘माँग सकूँगा’, ‘ਪੜ੍ਹਦਾ ਰਹਿੰਦਾ’, ‘ਮੰਗਦਾ ਰਹੂੰ’).

#### sodar.5 · So Dar shabad 5 (Kaahe re man chitveh, Gujri), Ang 10, Guru Arjan Dev Ji

**keep** (severity 1) · “One more look at the receipt” · origins sodar.5  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** The anxious mind is asked why it worries about provision when the One provides even among rocks; true company and grace turn dry wood green; no relative is our final support; the distant bird holds its young in mind.
- **Reason:** The young midnight receipt (‘Before the screen goes dark, you pick it up.’) is the most recognisable scene in this batch, and it keeps the caution between worry and effort: the key ‘I’m scared about Friday. I’ll call at nine. I can leave this with You tonight.’ beats a credible ‘I’ll give them till Friday. I want to show I can trust You.’, and the take ‘At nine I needed a number’ is concrete. The child recall (‘Waheguru knows I’m hungry. Do I still need to tell the teacher?’ → ‘Waheguru knows. Our teacher might not.’) is a genuine transfer against quietism. The adult (‘If I forget something, who’ll look after her there?’) carries ‘janan pitaa lok sut banitaa koe na kis kee dhariaa’ without coldness.
- **Direction:** Polish: the child story watches a real bird and its imagined chicks, slightly literalising an image the caution says not to turn into facts about animals; keep the child at the drawing level and do not imply the chicks are fed. Young Q1 key is the longest of three (90 vs 85/83); trim.
- **Preserve:** Young receipt scene, pause ‘While you’re awake it feels as if someone’s still working on the rent’, and the recall with Mum after kirtan (‘The wood starts out dry’); adult dal and ‘Someone down the hall lent me the salt’; teen cushions by the door; child lunch recall.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 6 such items; 1 “I’ll know / proof / sign” distractor, always wrong; 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** Punjabi young natural and colloquial (‘ਵਿਖਾਉਣਾ ਚਾਹੁੰਨਾ’, ‘ਲੱਗੂ’, ‘ਹੋਊ’), learner masculine (‘ਸੌਂ ਗਿਆ’, ‘ਕਰਾਂਗਾ’).

### So Purakh

#### sopurakh.1 · So Purakh stanzas 1–2 (Har aape thakur, aape sevak; aape daataa aape bhugtaa), Ang 10–11, Guru Ram Das Ji

**keep** (severity 1) · “The other side of the counter” · origins sopurakh.1, sopurakh.1.service  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** Every life belongs to the Giver; Har is both Master and servant, present in every heart; some give and some ask, and the One both gives and enjoys the gift.
- **Reason:** The young pantry volunteer who now needs food (‘You’ve turned round twice already on your way in.’) puts the reader on the asking side of ‘eik daate ik bhekhaaree’, and the rival ‘Could I earn a bag to take home when the queue’s gone?’ is exactly the condition one would never put on a stranger. The child turns ‘aape bhugtaa’ into a real child’s choice (the dinosaur driving the gifted bus to the moon), and the cap question protects a child’s boundaries. The adult envelope repayment (‘Sorry, Dad, it’s between us.’) keeps the agreed loan intact. But the misconception ‘Giving someone help puts me a little higher than the person who asks’ is nearly the same as japji.33’s ‘Until I can give as much as I received, I’m beneath the person who helped me’, and the adult again uses a loan in an envelope (cf. japji.4, japji.33 recall).
- **Direction:** Keep. Coordinate with the japji.33 rewrite so that So Purakh owns the giver/asker theme and Pauri 33 moves to the limits of jor; consider replacing the adult envelope/loan with another exchange (care, skill, hospitality) to reduce the course’s repeated money-gift plots. Young Q2 key is longest (89 vs 67); trim.
- **Preserve:** Young campus pantry and the ‘Rice for one or for two?’ echo; child dinosaur at the wheel and pebble-case recall; teen ‘Ask me’ badge and langar recall ‘Remember who gives and enjoys the gift? I’d love to sit and eat with you.’
- **Option fixes:** 12 of 12 decisions are two-option.

#### sopurakh.1.fear · So Purakh stanza 3 (Har dhiaaveh … tin kaa bhau sabh gavaasee), Ang 11, Guru Ram Das Ji

**revise** (severity 3) · “The line that kept me awake” · origins sopurakh.1.fear  
Tests: swap partial, dilemma weak, choices adequate, stages partial, recall partial, fidelity ok, language ok

- **Contributes:** Those who remember Har live at peace here and are freed; the snare of death snaps, remembering the Fearless One dispels all fear, and those who serve merge in the One they serve.
- **Reason:** The young variant has no real dilemma and only one scored decision before the recall: after a funeral notice, ‘What could it mean for the snare of death to break?’ is followed by ‘How far does the hope in the shabad reach?’ with a key phrased as a question. Its story is about mortality, while the shared misconception (‘How calm someone feels after paath tells me how well they remembered Waheguru’) belongs to the child, teen and adult stories, so the young learner is tested on a point the story never raised. That misconception is itself an application caution more than the stanza’s contribution; the stanza’s own movement from peace here to freedom, fearlessness and merging through service is only gestured at. The adult Q-before ‘Whose peace could you actually vouch for?’ with ‘Mine’ vs ‘His’ (both 43 chars) borders on a trick.
- **Direction:** Rebuild the young variant around a decision: e.g. the flatmate asks you to turn off Rehras because the death line frightens her, or you are tempted to skip the line; let the choices distinguish fear named before the Fearless One from performing calm, and give it two scored decisions. Re-centre the lesson’s insight on Nirbhau as the One remembered (not a state to display) and on ‘jin seviaa … roop samaasee’, keeping the calm-as-proof caution as one rival. Replace the adult Q-before with a choice he can act on.
- **Preserve:** Child balloon ‘POP!’ and ‘I can whisper “Waheguru” with both hands over my ears’; teen debate card and ‘I like this feeling. But I could be full of myself and just as steady.’; adult platform with Dad, ‘I’m a bit frightened. Will you stay till I get on?’, and the recall ‘Which bit is staying with you, Dad?’; young optional pause with ‘I’d rather just listen’.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 5 such items; 1 “I’ll know / proof / sign” distractor, always wrong; 11 of 11 decisions are two-option.
- **Hindi/Punjabi:** Hindi young is natural and here the learner is feminine (‘कहती हैं’, ‘सोच रही हूँ’, flatmate rendered ‘सहेली’), whereas most lessons default to masculine; the gender of ‘you’ varies lesson to lesson in hi/pa.

#### sopurakh.1.praise · So Purakh shabad 1, stanzas 4–5 (Aasaa Mahalla 4), Ang 11, Guru Ramdas Ji

**revise** (severity 2) · “Twenty-seven evenings” · origins sopurakh.1.praise  
Tests: swap partial, dilemma strong, choices weak, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** After surveying endless storehouses of devotion (worship, austerity, repeating the Name, Smritis and Shastras, the six duties) the Guru names the good devotees as those who please Har and closes in praise of the Creator who knows every heart, so the quantity or form of anyone’s practice is not ours to rank.
- **Reason:** The adult scene is one of the strongest in the course: Harjit, whom you were about to canonise, says ‘My shift finished at six. The bus home came at eight. I needed somewhere warm.’ and all three replies (including ‘Quiet service, the kind our friend Harjit gives us, must be what Waheguru loves best.’) are credible. The young reference variant is weaker: to the cousin’s ‘Tell me what those thirty days meant to you’ the key is ‘I keep hearing that line about the Maker who knows me. Even now, looking at those blanks.’, which does not answer her and is rewarded with the forced ‘Now there’s a whole line of praise to share over kheer.’ In 7 of the 11 English scored items exactly one option is phrased as a question, and it is the key every time.
- **Direction:** Rewrite young Q1 so the keyed reply actually answers the cousin (what the evenings meant, without reading the calendar as a verdict) against credible rivals such as self-deprecating comparison and a reassuring ‘we’re equally devoted’. Break the question-mark cue: give some distractors inviting questions that quietly rank (‘Did you feel closer to Waheguru than me?’) and key some declarative answers. Let at least one stage dwell on the stanza’s wonder at the abundance of devotion and its turn into praise of the Creator who makes and gathers the world, not only on the anti-ranking rule.
- **Preserve:** Adult Harjit scene and its three-way choice; adult recall (son who went to seva hoping to make a friend, ‘Let him tell you about both’); teen misconception that struggle earns ‘an edge with Waheguru’; child two-handled singing cup and ‘Did Waheguru like mine less?’
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 7 of 7 such items; 1 “I’ll know / proof / sign” distractor, always wrong.

#### sopurakh.2 · So Purakh shabad 2, opening and rahao (Aasaa Mahalla 4), Ang 11, Guru Ramdas Ji

**keep** (severity 1) · “I asked for this” · origins sopurakh.2  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language ok

- **Contributes:** The rahao ‘what pleases You will be; I receive what You give’ sits beside the jewel of Naam, given by grace, found by turning to the Guru and lost by self-will, so whether my request was granted is not the measure of what I have received.
- **Reason:** The teen opening is exactly the recognisable mind the brief asks for: you told Aman ‘I read Rehras every evening before trials. It worked!’ and now he is by the team list ‘counting backwards on his fingers’; the key ‘I had no way of knowing why I got in’ owns the false promise without theology-speak, and the year-later recall (‘In! And I still read with Mum.’) tests the same insight when the outcome is good. The adult bracelet saved for a niece’s broken-off wedding and the child’s ‘How much do I have to read to get the jewel from Waheguru?’ make the jewel of Naam do real work. Weaker: the young recall (‘a friend’s first recording job falls through’) stays in the young story’s recording-studio world.
- **Direction:** Polish only: move the young recall out of the studio world; trim the child Q1 key so it is not the longest; vary the teen trials/team-list setting, which recurs elsewhere in teen stories.
- **Preserve:** Teen ‘It worked!’ trials plot and its good-news recall; adult bracelet and ‘Is this a good enough occasion?’ with the late mother’s Rehras recording; child sticker-chart jewel that falls off onto the pillow.
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong; 12 of 12 decisions are two-option.
- **Hindi/Punjabi:** Child hi/pa checked. Natural child register in both (pa colloquial ‘ਪੜ੍ਹਨਾ ਪਊ’, ‘ਸੁਣ ਸਕਦੈਂ’). Hindi READ adds a rhetorical ‘मेहर की क़ीमत कैसे चुकाएँगे?’ absent from the English; harmless. The child narrator is grammatically masculine in both (‘ख़ाली हाथ घर आया’, ‘ਵਿਖਾਏਂਗਾ’) while the English is neutral.

#### sopurakh.2.river · So Purakh shabad 2, stanzas 2–3, river image (Aasaa Mahalla 4), Ang 11, Guru Ramdas Ji

**keep** (severity 1) · “The last pin” · origins sopurakh.2.river  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall partial, fidelity ok, language not-checked

- **Contributes:** Parting and meeting are both in the One’s hands and ‘You are the river; all are within You’, so felt distance from the One can be honoured without imagining anyone has fallen outside, and even coming to know the One is given.
- **Reason:** The adult variant keeps the shabad contemplative: during Rehras on a phone call the daughter says ‘I can hear every word, Dad. It’s Waheguru who feels far away.’, and the rival ‘But we’re all in the same river. There’s really no distance for you to feel.’ is precisely the tempting misuse of the image. The teen variant (asked to pray for Tara after being moved away from her) is brave and safe: ‘Whatever we decide to do tonight, the new class stays.’ But the key is the strictly longest option in 6 of 11 items (all three adult items and both child items), and three of four recalls only continue the same relationship (the cousin rings from the train, Nav over the planned breakfast, the next Sunday call).
- **Direction:** Rebalance lengths (e.g., shorten ‘I miss you already. Can you feel the blue under your boat? I’ve got it under mine too.’). Set the child, young and adult recalls in genuinely different situations (a grandparent who can no longer come to sangat, a friend who has stopped coming) so they test the river/longing distinction rather than the same people.
- **Preserve:** Adult ‘It’s Waheguru who feels far away’ and the key ‘stay together with that line about the river’; child scarf river and paper boats round the sofa; teen prayer for Tara with the explicit boundary.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 4 such items; 1 “I’ll know / proof / sign” distractor, always wrong; 11 of 11 decisions are two-option.

#### sopurakh.3 · So Purakh section shabad 3 (Aasaa Mahalla 1, ‘tit saravararrai’), Ang 12, Guru Nanak Dev Ji

**keep** (severity 1) · “The third glass” · origins sopurakh.3  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** In a pool whose water is fire, feet stuck in moh, ‘I see others sinking’ turns at the rahao into ‘foolish mind, why don’t you remember the One?’, and the speaker, claiming no restraint, virtue or learning, asks for shelter with those who remember: the warning is for my own mind first.
- **Reason:** The adult story turns the shabad on the reader with real precision: after a cousin returns the shared van empty again you ‘look up that sharp line in Rehras about the foolish mind. Just send it to him privately?’, and Q2 then surfaces your own forgotten tyre bill with three credible replies (‘Let’s call it even and get back to work’ is a real rival). Teen (‘Noor, once you get an idea in your head you never budge’ after Noor has just changed her mind) and the child red-crayon promise also show the reader stuck while watching someone else. Weak spots: the young recall key ‘I used to ask him about his garden. Now I put out two cups and hope he notices.’ is too elliptical to read as the hold the question asks about, and the key is strictly longest in 6 of 12 items.
- **Direction:** Rewrite the young recall key so the self-recognition is legible. Shorten several keys or lengthen rivals. The young dilemma (a friend bringing her new flatmate to your paratha table) is mild beside the adult; consider a sharper grip.
- **Preserve:** Adult van/fuel story with the tyre-bill reversal and the Rehras line used as a weapon; teen reply that ‘fills the screen’; child crayon ‘Now I keep adding things.’
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 4 of 4 such items; 11 of 12 decisions are two-option.

#### sopurakh.4 · So Purakh section shabad 4 (Aasaa Mahalla 5, ‘bhee paraapat maanukh dehureea’), Ang 12, Guru Arjan Dev Ji

**keep** (severity 1) · “After probation” · origins sopurakh.4  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language minor

- **Contributes:** ‘You have received this human body; this is your turn to meet Gobind’: other business cannot do it, life slips away in maya, and the closing admission of failure in prayer and service is itself the plea for shelter, so remembrance need not wait until life is in order.
- **Reason:** The young scene is the brief’s ‘small moment of recognition’ done well: you cross out ‘after graduation’ and write ‘after probation’. ‘Same handwriting. Another year.’ The adult scene, where Mum reads ‘Wasted’ beside ‘kirtan’ and asks ‘Is that how it feels spending the evening with me?’, carries the urgency of a life slipping away without fear-mongering, and ‘We can think about all that once you’re better’ is a genuinely tempting rival. Problems: the teen opening key leads to you typing ‘Maybe next week’, contradicting the anti-postponement point for a learner who chose correctly; keys are longest in the young recall (101 vs 93), adult Q2 (104 vs 99) and teen recall; and all 5 items with a single question-shaped option are keyed to it.
- **Direction:** Fix the teen Q-before consequence so a correct choice does not end in postponement (or make that tension explicit in Q2). Rebalance the long keys. ‘Probation’ also anchors japji.mool and japji.time; another postponement marker would reduce repetition.
- **Preserve:** Young ‘after probation’ diary note and ‘we’ll have to sit on the floor!’; adult ‘Wasted’ diary and Mum’s unfinished retirement plans becoming a shared plea; child pilot ticket to Amritsar for Nani; adult recall comparing kitchen handles long after choosing.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 5 such items; 10 of 11 decisions are two-option.
- **Hindi/Punjabi:** Hindi young checked: natural localisation (title ‘नौकरी पक्की होने पर’), but Q1’s prompt is reframed into a leading question not in the English (‘कहीं अपनी बारी तय करने के लिए आप ग़लत तारीख़ तो नहीं देख रहे?’), and in Hindi the keyed ‘tonight’ option is markedly longer than ‘promise’. First-person forms default to masculine (‘आ सकूँगा’, ‘कर सकता हूँ’).

### Sohila

#### sohila.1 · Sohila shabad 1 (Gauree Deepakee Mahalla 1), Ang 12, Guru Nanak Dev Ji

**revise** (severity 4) · “The table by the window” · origins sohila.1, sohila.1.call  
Tests: swap partial, dilemma weak, choices weak, stages distinct, recall partial, fidelity concern, language minor

- **Contributes:** In the home of praise the singer gives themself to the wedding-song of the Fearless One; the date is written, friends anoint and bless the bride to meet her Master, and this summons reaches every home daily: remember the One who calls, our day will come. The wedding and the summons are one contemplative image of mortality as union.
- **Reason:** The passage’s central image, ‘sanbat saahaa likhiaa’ (the date is fixed) followed by ‘ghar ghar eho paahuchaa sadarre nit pavan’, presents the summons every home receives as the soul-bride’s wedding day; most variants instead treat it as a wedding-themed request for blessings at ordinary transitions, and the misconception ‘The blessing in a wedding song is only for the people getting married.’ is a genre point no learner holds. The young reference story has no real tension (‘But all three of you have jobs now.’) and its first item is a text-echo quiz: ‘Which request echoes the blessing asked for in Sohila?’ The adult variant shows what the unit can be: you sit with your widowed aunt, who touches her husband’s hand in the photograph at the wedding lines and asks ‘I was remembering my wedding. Is that strange?’
- **Direction:** Re-centre on the summons as the appointed wedding day, read contemplatively (Sohila is sung at night and at the close of a life) without forecast or fear. For example, young: a friend asks why the same Sohila is sung at bedtime and at her grandfather’s antim ardas; you choose between changing the subject, explaining it as a warning, or sharing the longing to meet the One and asking each other for that blessing. Replace the genre misconception with a mind-state (‘thinking about being called belongs only to funerals’ or ‘remembering the One who calls will only frighten me’). Drop echo-recognition prompts. Keep the adult variant nearly as is.
- **Preserve:** Adult aunt and photograph story and its empty-chair recall (‘Would you like some company in that other chair?’); young Q2 rival ‘I think Waheguru kept turning me down so I’d learn to value this job.’ as a fidelity guard; teen sleeve blessing ‘Is that one for me or for you?’
- **Option fixes:** 11 of 11 decisions are two-option.
- **Hindi/Punjabi:** Young hi/pa checked: natural and idiomatic (pa ‘ਭਲਕ ਤੋਂ ਕੈਫ਼ੇ ਕੋਈ ਹੋਰ ਚਲਾਊ’, ‘ਤਿੰਨ ਓਪਰੇ ਜੀਅ’). Hindi leans Urdu (‘दुआ करो’, ‘सिफ़त’) where Punjabi uses ‘ਅਰਦਾਸ ਕਰਿਓ’; acceptable but inconsistent with the Sikh register elsewhere. First-person forms masculine by default (‘होता जाऊँ’, ‘ਹੁੰਦਾ ਜਾਵਾਂ’).

#### sohila.2 · Sohila shabad 2 (Aasaa Mahalla 1, ‘chhia ghar chhia gur’), Ang 12, Guru Nanak Dev Ji

**keep** (severity 1) · “Then you don’t need me” · origins sohila.2  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall partial, fidelity minor, language not-checked

- **Contributes:** Six schools, six teachers, six teachings, yet one Teacher of teachers in many guises, one sun and many seasons; hold dear the home where the Creator is praised. Oneness of the source does not make every teaching or way of praise the same.
- **Reason:** The young scene catches a well-meant overreach: the poster promises ‘Underneath it all we teach exactly the same thing’ and Leela answers ‘If you already know what I believe, you don’t need me up there.’ Q2 offers three credible replies and the longest (‘Yes. I believe in one Teacher behind it all...’, 114 characters) is the rival, with feedback that uses the passage’s own image: ‘Does seeing the same sun in the sky make winter and summer feel alike?’ Adult (two sisters, singing vs silence in the room behind the shop) and child (Dad sings first, Bua explains first) give genuinely different pressures. The young and adult recalls continue their own plots rather than transferring, and the interfaith application stretches six philosophical schools to faiths without saying it is one reading.
- **Direction:** Mark the interfaith application as an echo (the editorial caution already says the six are philosophical schools, not faiths). Move the young and adult recalls to new settings; the teen recall (Nana missing singing in the fields) is the model.
- **Preserve:** Leela’s poster scene and its three-way Q2; adult sisters’ prayer room; child Dad/Bua; teen mango and the quiet at camp; teen recall with Nana.

#### sohila.3 · Sohila shabad 3, Aarti, verse 1 and rahao (Dhanaasaree Mahalla 1), Ang 13, Guru Nanak Dev Ji

**keep** (severity 1) · “One white bud” · origins sohila.3  
Tests: swap pass, dilemma adequate, choices adequate, stages distinct, recall partial, fidelity ok, language not-checked

- **Contributes:** The cosmos is already an aarti (sky as tray, sun and moon as lamps, stars as pearls, breeze as whisk, forests in bloom) and the rahao marvels ‘what an aarti this is, for You’ with the unstruck sound resounding; my offering joins one already under way.
- **Reason:** This stays contemplative rather than becoming a rule: the child’s breeze ‘lifts a corner of his beard’ and the key is ‘Grandpa, even the wind’s joining in to honour Waheguru’; the adult key admits ‘I ended up telling Waheguru. I’m still worried about her.’ The teen rival ‘now I know what Your unstruck drum is. It’s those branches knocking together!’ is an excellent fidelity guard. But the key is strictly longest in 5 of 9 items, sometimes by a wide margin (young recall key 122 characters against 90), and the adult recall key is a text echo (‘The wind in the shabad waving a chaur in honour.’).
- **Direction:** Shorten long keys (young recall, child Q1, teen Q1); replace the adult recall’s echo with a real choice about what to say to the homesick daughter; give the young and teen recalls new settings.
- **Preserve:** Child moon behind the flats and Grandpa’s beard; teen wind recording that ‘got the wind’ but missed something; adult ‘I’m still worried’ riverside walk; the unstruck-drum rival.
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong.

#### sohila.3.light · Sohila shabad 3, Aarti, stanzas 2–4 (Dhanaasaree Mahalla 1), Ang 13, Guru Nanak Dev Ji

**keep** (severity 1) · “The face I’d leave out” · origins sohila.3.light  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language minor

- **Contributes:** The One has thousands of eyes and forms yet none; the same Light is in all and is revealed through the Guru’s teaching; what pleases is the aarti; and after that recognition comes the rainbird’s thirst for the grace to dwell in Naam.
- **Reason:** Each stage tests a different face of the paradox. Young: a ‘Light in All’ exhibition including the man who laughed at your car-free lane, where the rival ‘If I really honour the Light in him I should stop opposing his plan for the lane.’ is a genuinely tempting misreading. Teen: a private poem shared without consent, where the key keeps a boundary (‘The Light’s in both of us even while I say, “I’d like to keep this one to myself.”’). Adult: a cloth-seller thirsty right after a moment of wonder (the rainbird). Fidelity is unusually careful: consent and privacy are never overridden by the Light. Minor flaw: the teen recall situation states the answer (‘You remember that aarti is what pleases Waheguru.’).
- **Direction:** Polish only: delete the expository sentence from the teen recall situation.
- **Preserve:** Young portrait and the consent-withdrawal recall; teen poem with boundary; adult rainbird thirst and the sticky-handed boy recall; child cushion fort ‘It was there all along. When I’m cross I need help to see it.’
- **Option fixes:** reverse length cue: key strictly longest in only 2 of 10 items, so the shortest option is a tell; 3 “I’ll know / proof / sign” distractors, always wrong.
- **Hindi/Punjabi:** Punjabi teen checked: natural colloquial Punjabi (‘ਘੱਲੀ’, ‘ਲਿਖੂੰਗੀ’, ‘ਪਤੈ’). The narrator is feminine here, whereas most other hi/pa variants default to masculine, so a learner’s grammatical gender changes arbitrarily from lesson to lesson.

#### sohila.4 · Sohila shabad 4 (Gauree Poorbee Mahalla 4), Ang 13, Guru Ramdas Ji

**keep** (severity 1) · “When a bowl leaves the table” · origins sohila.4  
Tests: swap pass, dilemma strong, choices strong, stages distinct, recall transfer, fidelity ok, language minor

- **Contributes:** The rahao honours joined palms and full prostration, yet the thorn of haumai pricks at every step for one without the taste of Har, and the close ‘we are poor and humble, yet Yours’ asks for protection: a humble act does not prove the ego has gone, and the plea for Naam’s support is open even then.
- **Reason:** The adult scene uses the bowing lines against themselves: your aunt whispers ‘Too proud to bow?’ about a seated woman, you defend her, then catch yourself looking round to see who heard. All three replies to the aunt are credible, including the kindly speculation ‘it must hurt her to get down that far’, which the feedback treats as a different overreach. Teen (the captain who credits Jas, then wants praise for crediting her) and child (‘I still want every laugh to be for me.’) find the same thorn after generosity, and recalls move to new settings (work review, team photo, a chair for the woman). Keys are strictly longest in 5 of 12 items.
- **Direction:** Light length rebalancing; otherwise keep. The aunt (Masi) and the name Jas recur across several lessons.
- **Preserve:** Adult aisle/aunt story and the chair recall; teen moved-cone credit; child sneezing chicken; young pottery-shelf counting.
- **Option fixes:** 1 “I’ll know / proof / sign” distractor, always wrong; 11 of 12 decisions are two-option.
- **Hindi/Punjabi:** Adult hi/pa checked. Hindi Q-before prompt is literal and awkward (‘मौसी के कान में क्या कह सकते हैं जो आप जानते भी हों?’ for ‘What could you honestly whisper back?’); ‘रास्ते के पास’ for ‘beside the aisle’ is literal. Punjabi is natural (‘ਲਾਂਘੇ ਕੋਲ’, respectful plural ‘ਬੈਠੀਆਂ ਰਹੀਆਂ’). Both default the learner to masculine (‘टाल दूँगा’, ‘ਦਿਆਂਗਾ’).

#### sohila.5 · Sohila shabad 5 (Gauree Poorbee Mahalla 5), Ang 13, Guru Arjan Dev Ji

**keep** (severity 1) · “A library I won’t get to use” · origins sohila.5  
Tests: swap pass, dilemma strong, choices adequate, stages distinct, recall transfer, fidelity ok, language not-checked

- **Contributes:** Now is the time to serve those devoted to the One and earn the lasting gain; day and night life shortens, so mind, meet the Guru; through the Guru Har makes a home in the heart; and the joy asked for is to be dust at the saints’ feet, a lowly place close enough to learn.
- **Reason:** The adult handover (‘It’s a strange grief, to have done the handover so well.’) and the teen who pockets a seva-hours badge after ‘I thought seva meant you didn’t get anything back’ both recognise the reader’s mind before any term, and the adult recall guards the image from misuse: ‘Does being dust mean I can’t tell her?’ The teen recall uses the shortening of life without fear (ten minutes of simran with Bhenji vs next week’s boxes). Weaker: the young placement/library story is diffuse, the misconception is phrased as a question (‘If nobody needs me in my old role, what could I have gained from serving?’) that fits the adult but not the teen badge story, and 5 of 6 single-question items are keyed to the question.
- **Direction:** Rewrite the misconception as a statement that fits every stage (e.g., ‘Service only counts if it keeps my place or earns something I can show’); sharpen the young dilemma. Flag for the group.0T7 writer: this adult handover-of-a-role plot anticipates the brief’s Ang 50 ‘handed over the society role’ opening, so the new lesson needs a different situation or a deliberate contrast.
- **Preserve:** Adult handover and Kiran’s ‘Let me introduce you’ reversal; adult recall about the daughter drying plates; teen badge and Bhenji’s pause before closing each parcel; child spoons and Deep.
- **Option fixes:** question-mark cue: the only option phrased as a question is the key in 5 of 6 such items; 10 of 11 decisions are two-option.

## Inventory: the 108 deferred 2.7.0 Siree Raag lessons

All 108 will be rewritten. Each entry records what the 2.7.0 lesson actually tests, what the unit offers, why it fails the brief and what is worth carrying into the rewrite. Entries are grouped by the plan’s review unit, and a unit header shows when two prior lessons share one group.

**The format itself is the main failure.**

- Every one of the 108 lessons uses the same four-step skeleton: *notice* (reading), *decision* (application), *connect* (reading), *transfer* (application).
- Three of the four exercises and the recall are identical across all 12 variants. Only the scene, the read and one decision change by stage.
- 274 of the 324 English young-adult reading and recall prompts ask about words, lines, positions, numbers or sounds.
- 33 young-adult titles are artefact tasks: cards, captions, posters, menus, forms, rosters and bios.

**What to carry forward.** The *misconception* lines and many adult or child scenes are the strongest raw material.

**Most worth preserving.** `siree.77`: The only deferred lesson that passes the swap test: rewriting a prayer to secure a job is exactly the cleverness the source asks us to set aside. `siree.4`: An adult relative defends a caste insult with this shabad, answered with “No. It asks me to look at my own actions.” `siree.3.beside`: The cleaners writing their own magazine page and the night staff’s missed supper. `siree.8`: The “master of meditation” poster and the “closest to the One” plaque, as images of claimed spiritual rank. `siree.31`: “First call home” (you only call on bad days) and “The fish had thought the river far away”. `siree.38`: A biography where deleting every achievement becomes a bid to look modest. `siree.41`: A friend’s suggestion of “giving up painting to practise detachment”, and the child’s paper crown. `siree.48`: The adult “The empty Saturdays”, which handles a harsh rahau without a verdict on anyone’s worth. `siree.55`: The misconception “Missing my usual time means the day is lost.” `siree.56`: A true excuse that shields pride (“Ten minutes late”). `siree.71`: Fundraiser volunteers who kept asking after families had said no, against the line about earning curses while amassing wealth. `siree.88`: A relative who asks “how many missed meetings to make up first”: the lost are put back on the path without tallying faults.

**Severity 5 (nothing reusable beyond a line or an image).** `siree.9`, `siree.13.adorn`, `siree.15.light`, `siree.16.each`, `siree.19`, `siree.23`, `siree.24`, `siree.27`, `siree.29.voice`, `siree.30`, `siree.32.fruit`, `siree.33`, `siree.36`, `siree.37`, `siree.43`, `siree.44`, `siree.53`, `siree.60`, `siree.62`, `siree.65`, `siree.65.dye`, `siree.66`, `siree.67`, `siree.69`, `siree.69.green`, `siree.91`.

**Split.** group.9YX: siree.3 and siree.3.beside. The “lowest of the low” stanzas are a distinct teaching from the opening, so write two lessons. Under AUTHORING.md, siree.3.beside goes into siree.3’s origins and the second lesson takes a new ID siree.3.<slug> with origins []. The lead should confirm this preserves progress identity before the split is authored.

**Overlap warnings for the rewrite writers.**

- group.0T7 (Ang 50) overlaps three existing lessons: the sohila.5 adult handover of a role, the siree.14 “mine” theme and siree.85 (a borrowed camera, entrusted not owned). Tell the group.0T7 writer, and make the Siree rewrites differ.
- Credit theft recurs: japji.mool (the whole lesson), the japji.28 adult recall, siree.52 and siree.78.
- Gift as debt or rank recurs: japji.33, sopurakh.1 (whose misconception nearly duplicates japji.33’s), japji.4, siree.57 and siree.63.
- First pay appears in siree.1 and siree.84. Missing sangat after a move appears in siree.72, 79 and 89. “Detached at home” appears in three neighbouring units (siree.34, 35 and 41). Farming images appear in siree.26 and 27, and the bus in siree.33 and 40.
- Cousins appear in 14 deferred lessons and aunts in 8. Reading groups and circles appear in 13, which mirrors the artefact-task problem.

### group.4ZR · Ang 14 · Guru Nanak Dev Ji · 16 occurrences · prior siree.1 + siree.1.power

#### siree.1 · “That first pay packet” · **combine** with siree.1.power (severity 3, swap partial)

- **Currently tests:** Which sense the second line adds (smell), which rahau line expresses the ache, a thought bubble for an artist, and whom the speaker asks ('My Guru'); stage decision is about a new watch at the gurdwara.
- **Passage offers:** Each stanza raises the stakes (jewelled palace, captivating beauty, miraculous powers and reverence, kingship and command) and each ends in the same fear: 'mat dekh bhoolaa veesarai' — that the sight will make me forget Your Name. The rahau answers with an ache and a discovery: without the One I burn; I asked my Guru and there is no other place.
- **Reason:** The young dilemma ('You bought a watch with your first pay. At the gurdwara you keep lifting your sleeve to see it') is a fair picture of 'mat dekh bhoolaa', and the key '“I love it. I missed half the shabad.”' keeps delight without disowning it. But three of five scored items are text hunts ('Which sense does the next line invite us to use as well?', 'Listen for the title after “my”'), so the rahau's burning ache is never felt, and the refrain's escalation is split off into a second lesson.
- **Rewrite direction:** One lesson for the whole shabad built on its escalation: delight, admiration, command, each time the same quiet fear of forgetting. Seed: a teen made captain of a popular team or a young adult whose post about seva goes viral and who notices the gutka has stayed shut all week. The rahau gives the turn (ask the Guru; no other refuge), the next step is naming what the sight is pushing out and returning to remembrance. Cautions: beauty, pay and achievement are not condemned; no fear of loss used as threat.
- **Worth preserving:** Young watch scene and key; child scene 'Halfway through reading you realise you’re still tracing the little stars' with key 'Trace the next line instead'; adult key '“My mind was still painting during paath.”'; misconception 'Taking delight in something beautiful is already a mistake.'

#### siree.1.power · “A hundred thank-yous” · **combine** with siree.1 (severity 3, swap partial)

- **Currently tests:** Which line repeats, the shift from being admired to giving orders, what 'vaau' adds; stage decision is replying to praise for a viral clip before simran.
- **Passage offers:** The same refrain shows that even spiritual powers, public reverence and the command of armies can eclipse remembrance; Nanak calls all of it 'vaau', a gust of wind.
- **Reason:** The young scene ('A two-minute clip of your talk about Naam has gone round campus... An hour later you are still answering praise') is one of the more recognisable dilemmas in the deferred set and fits 'lok raakhai bhaau'. But it cuts one refrain-driven shabad into two lessons and ends on a word lookup ('What does the word vaau add?').
- **Rewrite direction:** Fold into siree.1 as the upper rungs of the escalation. Use the viral clip (young) or the adult chair scene as stage dilemmas; let the recall transfer to someone else's admiration rather than define a word.
- **Worth preserving:** Viral-clip scene; adult scene 'For the first time a seat at the front of the meeting has your name on it' with key 'What is this seat making me forget?'; Q4 key 'Whose Name am I remembering?'

### group.9VE · Ang 14–15 · Guru Nanak Dev Ji · 15 occurrences · prior siree.2

#### siree.2 · “An unlimited archive” · **revise** (severity 4, swap fail)

- **Currently tests:** Which words repeat after each imagined feat, what endless ink removes from a writer's worries, what is found at the pause, and a page-boundary recall; stage decision is a caption for an unlimited archive.
- **Passage offers:** Impossible austerities and endless learning (living ages on air in a cave, being ground and burned, flying through a hundred skies, mountains of paper and inexhaustible ink) still cannot estimate the One's worth. The rahau turns from achievement to grace: we hear and speak only as the One awakens the longing.
- **Reason:** The young dilemma is wording a project page ('You need a line for the project page'), and the recall asks where a bookmark falls 'between the bird in the sky and the paper on the next Ang' — page-position knowledge. Only the adult variant ('I still can’t say it all' in an aunt's notebook, key 'Even loving words can fall short. Shall we read?') reaches the shabad's humility.
- **Rewrite direction:** Seed: someone trying to earn closeness by heroic effort — a teen on day 38 of a 40-day streak who feels it will finally 'count', or an adult who reads all night to feel worthy — and the shabad's claim that even impossible feats cannot measure the One, while hearing and speaking remain a gift. Next step: offer praise as response rather than proof. Cautions: the austerities are imagined, never a challenge; discipline is not belittled.
- **Worth preserving:** Recall feedback 'It is an imagined condition, never a challenge to try'; adult aunt's notebook scene and key; misconception 'More time and better tools could eventually give a complete account.'

### group.9YX · Ang 15 · Guru Nanak Dev Ji · 15 occurrences · prior siree.3 + siree.3.beside

#### siree.3 · “Counting breaths” · **split** (severity 4, swap partial)

- **Currently tests:** Which pair opens the 'lekhai' pattern, where a watch comparison fails, why breath stands out, and what loss is named at the pause; stage decision is a fitness watch question from a flatmate.
- **Passage offers:** Speech, food, steps, hearing, seeing and even breath happen within a reckoning not ours; Maya's glitter deceives so that forgetting the Name leaves a person with 'naa tis eeh na ohu', neither this nor that. No one goes along when life's account is explained.
- **Reason:** The scene is a vocabulary question ('Is that what lekhai means? Is there a right score somewhere?') and the lead item is pattern spotting ('Speaking and eating... The same word comes before what leaves the mouth'). The adult fridge chart ('He was here. We talked about the village.') is humane but unrelated to deception or forgetting the Name.
- **Rewrite direction:** Lesson A of the unit (stanzas 1–2 with the rahau): a young adult optimising every hour for a side income who keeps postponing an evening with a grandparent because 'there will be time'; the rahau's 'neither this nor that' shows that what deceives leaves you with neither. Cautions: 'lekhai' is not a scoreboard or a threat; no literal numbered-breath fear.
- **Worth preserving:** Q2 key 'The shabad gives us no target score.'; Q4 key 'How much time we can count on'; misconception 'The account concerns money or public achievements alone.'

#### siree.3.beside · “Who edits the story?” · **split** (severity 3, swap partial)

- **Currently tests:** Whether praise adds to the One's greatness, whose company Guru Nanak chooses, and where grace rests; stage decision is whether cleaners write their own magazine page.
- **Passage offers:** 'Neechaa andar neech jaat... naanak tin kai sang saath, vaddiaa siau kiaa rees': Nanak stands with those pushed lowest by caste and refuses the race to be counted among the great; 'jithai neech samaaleean tithai nadar teree bakhasees'.
- **Reason:** This is the strongest deferred lesson in the batch: the young scene ('Two workers offer to write a page in their own words. The editor wants one polished piece under your name') and the adult night-staff supper make 'sang saath' a choice about where you stand, not what you say. Weaknesses: three items are shared across stages, the recall is a line lookup, and the read softens 'neech jaat' to 'people others look down on' without naming caste.
- **Rewrite direction:** Keep as a second lesson of the unit (siree.3.<slug>, since siree.3.beside moves into the primary's origins). Centre on standing with rather than speaking about, and on refusing to compete with the 'great'. Name caste plainly as the shabad does. Replace the cousin picnic for children with a real choice (who sits with the new child at lunch); make the recall a new setting (a team deciding who presents).
- **Worth preserving:** Young magazine scene and key 'Propose their page with editing help.'; adult night-staff scene and key 'Plan a later sitting with their team.'; misconception 'Standing with people is the same as speaking about them in public.'

### group.STK · Ang 15 · Guru Nanak Dev Ji · 15 occurrences · prior siree.4

#### siree.4 · “The correction” · **revise** (severity 3, swap partial)

- **Currently tests:** Whose deeds the speaker names ('My own'), where the warning on harsh speech turns ('the speaker's own mind'), and the line after the list of pleasures; stage decision is fixing a snide comment in a group report.
- **Passage offers:** The speaker turns the harshest images (greed as a dog, falsehood, slander, anger) on himself — 'e karam mere karataar', these are my deeds — and the rahau asks for speech that brings honour; insipid or harsh words ruin, and among bodily pleasures the question is which heart has room for the Name.
- **Reason:** The young scene ('In a comment you write, “Did anyone here pass maths?”') is a real moment of harsh speech and the key '“Is row six included twice?”' is concrete, but the shabad's distinctive move — indicting 'my deeds' — is tested by word spotting ('Read mere beside karam'). The adult variant is the most valuable thing here: a relative defends a caste insult with this shabad, and the answer is 'No. It asks me to look at my own actions.'
- **Rewrite direction:** Build around the urge to label someone else greedy, liar or worse, and the discovery that the shabad names those as my own deeds before it asks for honourable speech. Keep the adult caste-insult scene as the adult dilemma. Cautions: caste-laden images in the source must be handled explicitly as self-indictment, never as labels; no divine-punishment reading of 'beh roe'.
- **Worth preserving:** Adult caste-insult scene and key; young comment scene and key; misconception 'A harsh image gives me a label to put on somebody else.'; read line 'Even its disturbing images of caste turn towards “my deeds”.'

### group.KPT · Ang 15–16 · Guru Nanak Dev Ji · 15 occurrences · prior siree.5

#### siree.5 · “The interview version” · **revise** (severity 4, swap fail)

- **Currently tests:** What is forgotten in the opening intoxication (death), which pair belongs to the fragrance image, which question follows the bright face; stage decision is inflating 'I led the whole project' in an interview.
- **Passage offers:** The intoxicating pellet of falsehood makes us forget death and revel for 'din chaar'; the sober find the True One. The true wine is the Name; bathe in it, let goodness be fragrance; 'dookh tisai peh aakheeai sookh jisai hee paas' — tell your sorrow to the One with whom peace rests.
- **Reason:** The young dilemma is vivid but generic: correcting 'you say you led the whole project. You actually led the testing' would survive with any proverb about honesty, and the intoxication image becomes 'a brief thrill' of a lie. Reading items are word hunts ('Listen for maran before the few days of delight', 'The scent comes after the Ang changes'). The adult variant ('Here I can say how hard it’s been') finds the shabad's tenderest line.
- **Rewrite direction:** Centre on intoxication and sobriety: something that keeps us happily numb for 'four days' (a post-exam binge of shows, a shopping high, praise after a performance) and what it makes us forget; contrast the Name as a drink without molasses. Or build the adult lesson on bringing sorrow to the One. Cautions: no alcohol rule extracted; the line that the Giver hands out the pellet raises Hukam and should not be explained away; no promise that pain will ease.
- **Worth preserving:** Adult 'A difficult week' scene and key; feedback 'You can name pain without promising when it will ease.'

### group.UN2 · Ang 16 · Guru Nanak Dev Ji · 15 occurrences · prior siree.6

#### siree.6 · “The line under your name” · **revise** (severity 4, swap partial)

- **Currently tests:** Which element becomes the pen (love), whose guidance the writer seeks, which image tests a claim about titles; stage decision is answering an overdue minutes request instead of polishing a signature.
- **Passage offers:** Burn attachment into ink, make understanding the paper, love the pen and attention the writer; ask the Guru and write the Name and praise without end. That account is the true mark; titles, courts and sultans turn to dust.
- **Reason:** The young scene ('You spend an hour testing new email signatures. A request for the minutes has been waiting since Monday') is recognisable vanity and fits titles that pass, but the items mainly ask the learner to map the metaphor ('Bhaau stands beside kalam', 'Chit is the writer guided by the Guru'). The child birthday card and adult grandfather record reduce the shabad to 'memories over titles'.
- **Rewrite direction:** Ask what account a person is actually writing with their life: e.g., an adult drafting a parent's eulogy who keeps listing posts held; a young adult rewriting a profile summary; the shabad offers a different writing — love as pen, attachment burned into ink, the Name as content. Cautions: achievement is not condemned; 'lekhaa mangeeai' is not a threat of judgement.
- **Worth preserving:** Adult key '“We walked to school together for years.”'; Q4 key 'Even rulers turning to dust'; misconception 'A fine title is the mark the account asks for.'

### group.MDE · Ang 16–17 · Guru Nanak Dev Ji · 21 occurrences · prior siree.7 + siree.7.home

#### siree.7 · “A menu for the exhibition” · **combine** with siree.7.home (severity 4, swap partial)

- **Currently tests:** Which flavour goes with trust and listening, what fastens at the waist (contentment), what the second pause is concerned with, which words sit beside white; stage decision is an exhibition caption for a 'menu'.
- **Passage offers:** Trusting, listening, speaking and singing praise become all the tastes; love dyes the clothes, contentment is the belt, the Name is wealth and youth; understanding is the horse, grace is my lineage, joy in the Name is home. Each refrain warns of pleasures that harm body and mind.
- **Reason:** Both stage-shared reading items are flavour or colour matching ('Sweet trust, salty listening', 'Read sat and daan together after the red image'), and the young dilemma is an exhibition caption ('The menu page has a picture of a spoon under every word for a taste'). The adult scene, where an aunt wants the shabad to 'explain why everyone must wear white', usefully refuses a dress code but is again about labels.
- **Rewrite direction:** One lesson on the refrain: a pleasure that leaves body sore and mind stirred, set beside joy in the Name — e.g., a young adult whose nightly 'treat' of gaming and takeaway leaves them wrecked for the morning; or use the home stanza for someone ashamed of a rented room or family status ('karam teraa meree jaat'). Cautions: no dietary or dress rule; not ascetic; refrain applies to the reader's own experience.
- **Worth preserving:** Adult white-theme key '“We like white. Your blue suit is welcome.”'; Q4 key 'What happens to body and mind'; misconception 'The opening tells us which flavours to eat and colours to wear.'

#### siree.7.home · “Keys to a rented room” · **combine** with siree.7 (severity 3, swap partial)

- **Currently tests:** What the last line on Ang 16 pairs with family, which activities follow eating and dressing in the pauses, what replaces social rank; stage decision is a reply to Dad about making a prayer space in a rented room.
- **Passage offers:** 'Ghar mandar khusee naam kee, nadar teree paravaar' and 'karam teraa meree jaat': the Name is home, the One's gaze is family and grace is lineage — loosening the hold of address and rank.
- **Reason:** The young scene ('You look at the single shelf and feel like saying, “When I have a real home.”') is a genuine moment of recognition tied to the home stanza, but the reading items ask about page and pause positions ('Read the last line on Ang 16', 'Look for both pause marks here'). The rich claim 'karam teraa meree jaat' appears only as a recall lookup.
- **Rewrite direction:** Fold into siree.7 as its closing movement; keep the rented-room seed and give 'grace as my lineage' a real decision (adult uncle choosing the plain room against family rank).
- **Worth preserving:** Rented-room scene and key '“I miss reading with you. Call tonight?”'; child key 'Use the clear spot by the window.'; recall feedback 'It loosens the hold of inherited rank.'

### group.412 · Ang 17 · Guru Nanak Dev Ji · 15 occurrences · prior siree.8

#### siree.8 · “The speaker card” · **revise** (severity 3, swap partial)

- **Currently tests:** What a hundred repetitions fail to change, the move from my public name to Naam within, tracing sources of a repeated claim; stage decision is correcting a 'master of meditation' poster.
- **Passage offers:** Even honoured as a 'peer' worshipped by the world, famous among the accomplished, if no true honour is found that worship is ruin; those the true Guru establishes hold the treasure of the Name within; at death cleverness burns and the question is the forgotten Name.
- **Reason:** The young dilemma ('The organisers have called you a “master of meditation” on a poster') hits the shabad's warning about being hailed as a spiritual master squarely, and the adult plaque ('closest to the One') is a fine fidelity test. But Q4 drifts into generic media literacy ('Trace each story’s source.') and the reading items are line-order hunts ('Look for apnaa first').
- **Rewrite direction:** Keep the spiritual-reputation seed and deepen it with 'hor mat hor hor': a person treated as 'the religious one' in the family or campus society who is asked to settle questions and is tempted to accept the role; next step is describing honestly what you can offer. Recall in a new setting (being introduced as 'the expert' at a funeral). Cautions: not mocking teachers; not claiming all honour is false.
- **Worth preserving:** Poster scene and key '“Please say I’ll share my first steps.”'; adult plaque key 'With thanks for years of quiet service.'; child 'Speedy' snail; misconception 'A title repeated often enough establishes the truth of a claim.'

### group.21S · Ang 17 · Guru Nanak Dev Ji · 15 occurrences · prior siree.9

#### siree.9 · “A long way from home” · **revise** (severity 5, swap fail)

- **Currently tests:** Which question expresses the same difficulty as the missing boat ('How can I climb without a ladder?'), which word keeps returning (Guru), which image reaches to the river itself, which image returns with 'complete'; stage decision is a study question for a reading partner.
- **Passage offers:** The soul-bride finds the Beloved far away with no boat, no raft, no ladder up the jewelled fort, and falsehood cannot bridge it. The answer is not better equipment: the Guru is ladder, boat, raft, ship, pool, river and pilgrimage, and the Perfect One fulfils 'aas niraas', the hope of those who have lost hope.
- **Reason:** As the brief says, it asks about a repeated word ('Which word keeps returning between them?' → 'Guru') and a missing ladder ('How can I climb without a ladder?'), so a learner can succeed by spotting tokens without ever feeling the distance. The young scene gestures at longing ('a flight home won’t solve it') and then retreats to '“What does the ladder become here?”'; the child fort puzzle rewards adding 'Steps up to the door' — better equipment, the very misreading the lesson names ('A distant place needs better travelling equipment').
- **Rewrite direction:** Start with someone who feels hopelessly far from Waheguru and believes they must first make themselves worthy — e.g., a young adult who stopped going to the gurdwara after a bad year and is waiting to 'sort myself out' before returning. No boat or raft of their own will do; falsehood will not close the gap. The turn: the Guru is the ladder and the river itself; hope is offered to the hopeless. Next step: one concrete return through the Guru's Word or sangat before feeling ready. Child: feeling unable to join something until you are 'good enough', and accepting the help that is already offered. Cautions: the bride voice belongs to every listener; 'Guru' is the Guru's guidance and Word, not any human mentor; no promise of felt closeness.
- **Worth preserving:** Young line '“I know that feeling,” she says. “But a flight home won’t solve it.”'; adult wedding scene and key '“Her longing can give words to ours.”'; misconception 'A distant place needs better travelling equipment.'

### group.A5J · Ang 17–18 · Guru Nanak Dev Ji · 15 occurrences · prior siree.10

#### siree.10 · “A table in the library” · **revise** (severity 4, swap fail)

- **Currently tests:** What the friends invite one another to talk about, what act completes the brides' answer (hearing the Shabad), and whose voices widen the gathering on Ang 18; stage decision is welcoming a new reader in a library group.
- **Passage offers:** Companions embrace and tell stories of the Beloved; 'saache saahib sabh gun, aaugan sabh asaah' — all virtue is the Master's, the faults ours. Ask those who know union what brought them close: ease, contentment, sweet speech and listening to the Guru's Word.
- **Reason:** The young dilemma ('By the time everyone catches up there are eight minutes left') is facilitation advice that would survive any quote about community, and the shabad's striking self-placement (all goodness is the true Master's, the shortcomings ours, as the line study note puts it) never becomes a decision. The recall is a page-position question ('whose voices enlarge the gathering on Ang 18?').
- **Rewrite direction:** Seed: you ask someone you admire how they stay so steady, hoping for a technique, and get 'ease, contentment, gentle words and listening'; or a group of friends sliding into comparing who is more devout, against 'virtues are Yours, faults are ours'. Cautions: bride imagery is for every soul; no gender rule; avoid reducing it to group etiquette.
- **Worth preserving:** Adult neighbour line '“I only came to listen.”' with key 'Sit here with us. Listening counts too.'; young key 'Shall we read one line from there together?'

### group.CWQ · Ang 18 · Guru Nanak Dev Ji · 15 occurrences · prior siree.11 + siree.11.trade

#### siree.11 · “Two words in the margin” · **combine** with siree.11.trade (severity 4, swap partial)

- **Currently tests:** What makes the second rahau line surprising, which margin note keeps the tension, what a trembling voice tells you, who appears with the many who ask; stage decision is annotating a reading partner's margin.
- **Passage offers:** As haumai dies there is relief; meeting the True One, fear departs — yet without 'bhai', reverent awe, no one becomes fearless. Many ask, one Giver; the world is a dream-like play of meeting and parting under Hukam, and truth is both capital and goods.
- **Reason:** The lesson rightly locates the rahau's paradox ('Fear departs, then fear seems needed') and the adult variant makes it a real family question ('My child is afraid to tell me when something goes wrong. At least that shows respect'). But the young dilemma is a study annotation ('Your reading partner has written “fear” over both lines'), not the reader's own fear.
- **Rewrite direction:** One lesson on fear and reverence carrying both priors: a teen afraid to tell a parent about a failed exam, or a young adult paralysed by a manager's reaction; the shabad suggests that awe of the One loosens lesser fears, and the dream-play of meeting and parting names what we fear losing. Close with truthful dealing (from the trade stanza) as the next step. Cautions: label 'bhai as awe' as one reading; do not sanctify fear-based parenting; no promise of fearlessness.
- **Worth preserving:** Adult parent scene and key '“Could they respect you and tell you freely?”'; Q4 feedback 'The sound is real. Its meaning belongs to the reader.'; child key 'Can we start the line together?'; misconception 'A person who feels nervous must have missed the teaching.'

#### siree.11.trade · “The best review” · **combine** with siree.11 (severity 4, swap fail)

- **Currently tests:** Why the play feels brief ('khin'), what labels match the trade ('Truth on both boxes'), what comes between dream and trade; stage decision is not truncating a client testimonial.
- **Passage offers:** In a passing, dream-like world, truth is the merchandise and the capital; the trader who carries truth recognises the real thing.
- **Reason:** 'Sach vakhar sach raas' becomes advice about a portfolio layout ('“Beautiful work after a late start.” A portfolio template shows only the first two words'), which would work identically with any honesty maxim; the dream-play lines are tested only as 'Khin helps the image of a dream'. The adult closing-shop refund is the one scene that joins transience to truthful dealing.
- **Rewrite direction:** Fold into siree.11 as its closing movement. Use the closing-shop scene as an adult recall; avoid making the unit a business-ethics module.
- **Worth preserving:** Adult key 'Call and return the charge.' with feedback 'Even this last brief encounter can be made fair.'; child key '“I have two blue ones. Still want to swap?”'

### group.KWS · Ang 18 · Guru Nanak Dev Ji · 15 occurrences · prior siree.12

#### siree.12 · “The hilltop photo” · **revise** (severity 4, swap partial)

- **Currently tests:** Which image suggests deep change (red dye), where the high palace is recognised (within), and which pause image challenges 'I have nothing to learn from others'; stage decision is a caption for two retreat photos.
- **Passage offers:** Praise merges into the Praised as metal into metal; humility as dust of the saints' feet and their company where the Guru is found; the high palace is recognised within by grace, while actions shaped by the three qualities breed hope and anxiety.
- **Reason:** The young dilemma is a photo caption ('A retreat photo shows a bright hall on a hilltop. Your friend says, “That must be the place in the shabad.”'), and every option in Q2 is the same length, a sign the options were written to length rather than to rival beliefs. Q4 contains the lesson's best idea ('If it is within, I have nothing to learn from others'), which should be its centre.
- **Rewrite direction:** Centre on the rahau's humility: a young adult who has moved to private practice through podcasts and decides sangat is unnecessary because 'it's all within', or someone too proud to sit and learn from a less educated elder. The palace within and the company of the holy belong together. Cautions: 'dust of the feet' is humility, not self-abasement; no rule about attendance; no ranking of people as 'saints'.
- **Worth preserving:** Q4 rival belief 'If it is within, I have nothing to learn from others.'; adult father scene ('I miss hearing how the others read that line') and key; misconception 'A high place in the poem must be somewhere far from ordinary life.'

### group.NHE · Ang 18–19 · Guru Nanak Dev Ji · 18 occurrences · prior siree.13 + siree.13.adorn

#### siree.13 · “A wall on one page” · **combine** with siree.13.adorn (severity 4, swap partial)

- **Currently tests:** What happens to the wall, which note avoids inventing a repair story, the order soil-seed-treasure, what a 'do it alone' sign changes, what is sown; stage decision is annotating a sketch.
- **Passage offers:** A life robbed by other attachments crumbles like a wall of salty soil; the rahau asks what finery is worth without love. The True Farmer prepares the ground and gives the seed of the Name; abundance grows by grace. Display without the Beloved's delight is empty until the Word pierces within.
- **Reason:** The young dilemma is how to annotate drawings ('You sketch a wall falling into dust on one page and a green field on the next'), and Q3 is a sequencing puzzle ('Ready soil, seed, treasure') that tests word order. The adult scene ('“At last my teaching worked,” you start to say') usefully applies the Farmer's grace to taking credit for another person's spiritual growth.
- **Rewrite direction:** One lesson on the rahau: preparing a flawless outward offering while the heart is elsewhere — e.g., an adult organising a perfect Akhand Paath bhog for family approval, or a teen performing kirtan to be admired — and the Farmer who prepares the ground and gives the seed. Cautions: the bride is every soul; no judgement on clothing or make-up; grace, not self-effort, prepares the field.
- **Worth preserving:** Adult niece scene and key '“I loved reading together. What helped next?”'; Q4 key 'Who prepares and gives'; misconception 'The speaker has to make the whole field ready alone.'

#### siree.13.adorn · “An invitation in red” · **combine** with siree.13 (severity 5, swap partial)

- **Currently tests:** Which scent appears twice (sandalwood), what comes between the adornments and the blessing (the Word reaching within), what makes the bride blessed (love); stage decision is an aunt adding a dress line to a wedding invitation.
- **Passage offers:** The closing turn: 'jab lag sabad na bhedeeai kiau sohai guraduaar' and 'naanak dhan suhaaganee jin seh naal piaar' — the blessed are those who love.
- **Reason:** Q1 is the clearest thin-word item in this batch ('Which scent appears twice before the question about the Shabad?' → 'Sandalwood'), answerable only by scanning the Roman or Gurmukhi text. The young dilemma again uses an aunt and an invitation to fend off a dress-code misreading. The adult variant ('You can give a talk on this shabad from memory... you hear yourself rush past the question about knowing the Guru') is a real moment of display without inward reach.
- **Rewrite direction:** Fold into siree.13: keep the adult talk-from-memory seed as one stage's dilemma and test the recall in a different setting (a beautifully decorated home before guests arrive). Drop the scent-counting item.
- **Worth preserving:** Adult talk-from-memory scene and key 'Ask where my learning has touched my life.'; Q4 key 'What lives within their heart?'; child line 'I loved how you listened.'

### group.N2F · Ang 19 · Guru Nanak Dev Ji · 15 occurrences · prior siree.14

#### siree.14 · “Two red marks” · **revise** (severity 4, swap partial)

- **Currently tests:** What happens to the smoke, which margin notes show the change, which word names the inner fire ('trisnaa'), which question brings 'mine' into a sticker scene; stage decision is annotating two fire images.
- **Passage offers:** The body empties and its flame goes out without smoke; the rahau calls the mind to remember and treasure virtues because haumai and mamta, 'I' and 'mine', rob everyone. Craving burns while we live; when love, enmity, ego and possessiveness die, truth is found through grace.
- **Reason:** The young dilemma is pure annotation ('You have underlined both fire images in red... You draw a small curve between them') and Q1 asks 'What do we hear about the smoke?', an image detail with no consequence. The stage scenes are much better: the child bead ('I have enough. I still need that one!') and the adult rota ('You still want every change to come through you') make mamta recognisable.
- **Rewrite direction:** Centre on 'haumai mamataa mohanee': the adult founder who cannot let a rota go, a teen who must own every limited item, a child and the last bead. Treat the death imagery gently as context. Cautions: no corpse imagery to frighten; 'manmukh' not a label for people. Note overlap with the Ang 50 'mine' shabad (group.0T7) so the two lessons do not share a plot.
- **Worth preserving:** Adult rota scene and key 'Ask what gaps they noticed this month.'; child bead key; Q4 key 'Why must they all be mine?'

### group.JTN · Ang 19–20 · Guru Nanak Dev Ji · 15 occurrences · prior siree.15 + siree.15.light

#### siree.15 · “A menu for the senses” · **combine** with siree.15.light (severity 4, swap partial)

- **Currently tests:** What the mind is invited to do at the pause, what belongs with the tongue, what a stained coat can't tell us; stage decision is wording a 'senses' card.
- **Passage offers:** Without the Shabad a divided mind sinks a boatload; the body is called pure when the true Name lives in it, steeped in reverence, the tongue tasting truth. From the True One come air, water and the worlds, light in every heart; the Pure One is never stained.
- **Reason:** 'You are making cards about the senses' is an artefact task, and the decision is a wording tweak for a card. The child and adult scenes (saying ten blocks instead of eight; announcing a volunteer as founder) are honesty corrections that echo siree.5 and siree.8 and would survive without this shabad. Only Q4 ('That helper’s coat is stained') touches the real claim 'tan soochaa so aakheeai jis meh saachaa naau'.
- **Rewrite direction:** One lesson on purity: someone who feels too stained after a failure or a shameful act to pray until 'clean', or who judges a helper by appearance; the shabad locates purity in the Name dwelling within and light in every heart. Cautions: no caste or ritual-purity framing; not a hygiene rule; no shame.
- **Worth preserving:** Q4 stained-coat item with feedback 'A coat gives us no answer to that.'; misconception 'The line about a pure body asks us to judge people from their clothes.'

#### siree.15.light · “Captions for a gallery” · **combine** with siree.15 (severity 5, swap fail)

- **Currently tests:** The order air–water–three worlds, which places go with 'jot', which image returns after the Ang change; stage decision is a gallery caption.
- **Passage offers:** 'Ghatt ghatt jot samoe' — one light fills each heart — and grace settles the mind in contentment so faults are forgotten.
- **Reason:** Q1 is pure order recall ('Air, water, three worlds'), the recall is a page-boundary question ('after the change from Ang 19 to Ang 20'), and the adult dilemma is where a reader should restart at a page turn — none needs the meaning. The child scene is the best item in the pair: 'His face is still in pencil' turns 'light in every heart' into a real choice about someone who hurt you.
- **Rewrite direction:** Fold into siree.15. Use the child 'one face in pencil' seed as the model for every stage: seeing light in the person I resent (a sibling who excluded you, a difficult in-law). Drop cosmology-order and page-turn items.
- **Worth preserving:** Child scene 'Everyone has a little yellow glow except the boy who would not let you play yesterday', key 'Give his heart a glow too.' and feedback 'You can still ask a grown-up to help with the game.'

### group.1Y3 · Ang 20 · Guru Nanak Dev Ji · 18 occurrences · prior siree.16 + siree.16.each

#### siree.16 · “A line for the second voice” · **combine** with siree.16.each (severity 4, swap partial)

- **Currently tests:** What word is on the boat (truth), how the voice changes at the pause, which line challenges 'hold to your own idea', the order fire then green shoots; stage decision is a rehearsal note for a shared reading.
- **Passage offers:** Truth is the boat and reflection on the Guru carries us; a stubborn mind ('manahatth') sinks. The rahau surrenders: keep me as You will. Fire ahead, green shoots behind: one Source brings into being and ends. Mind and body are Yours; let pride fall away.
- **Reason:** The young dilemma is a vocal-performance note ('Your partner wants to sound like a confident guide'), so 'jiau bhaavai tiau raakh' becomes a tone cue. The child bridge ('This is the third time the boat has got stuck... “Show me where to move this block.”') is a genuine, age-right picture of manhath, and the recall reduces the fire and greenery to order ('Fire, then green shoots').
- **Rewrite direction:** One lesson on stubborn will and surrender: a young adult insisting on their plan for a parent's care against siblings and doctors, or a teen retrying the same failing approach; reflecting with the Guru and 'keep me as You will' are not passivity. Use the adult garden (loss and beginning from one source) as a recall. Cautions: surrender is not fatalism; no promise about outcomes; Guru is not any human authority.
- **Worth preserving:** Child bridge scene and key; adult key '“I see what was lost and what is beginning.”'; Q4 sign 'Hold to your own idea at all costs.'; misconception 'A strong will alone can carry the boat across.'

#### siree.16.each · “A translation in the margin” · **combine** with siree.16 (severity 5, swap fail)

- **Currently tests:** What reduplication means ('saah saah' = each breath, 'ghat ghat' = each heart); stage decision is correcting a partner's 'twice a day' translation.
- **Passage offers:** 'Saeh saeh tujh samalaa kade na visaareo' — remembering with every breath — and offering mind and body as the One's; this supports siree.16 rather than standing alone.
- **Reason:** The whole lesson is about a grammatical feature ('Your study partner translates the start as “twice a day”'), and the child variant asks children to 'tap two dots on the page for the two sounds saah saah' — word play that depends on seeing Roman or Gurmukhi. Its true content ('May I remember You with every breath') belongs inside siree.16.
- **Rewrite direction:** No separate lesson. Put the reduplication note in optional help for siree.16 and carry 'man tan teraa too dhanee, garab nivaar' into the combined lesson's insight.
- **Worth preserving:** Only a glossary note; misconception 'When a word is repeated twice it must mean exactly two.' as optional help.

### group.36H · Ang 20 · Guru Nanak Dev Ji · 15 occurrences · prior siree.17

#### siree.17 · “Three hundred names” · **revise** (severity 4, swap partial)

- **Currently tests:** Who is called a dear friend (the mind), what gives 'gain' its meaning, which desk sign keeps warmth and timing, how the One is described at the end ('Here with us'); stage decision is a 300-follower reading page versus two friends.
- **Passage offers:** Tender urgency: 'sun man mitr piaariaa, mil velaa hai eh' — now is the time. Heard and read knowledge piles up as a load while craving grows; a hundred thousand clever plans and friendships do not satisfy without holy company. Searching three worlds, the seeker finds the One already near.
- **Reason:** The young scene ('Three hundred people follow your reading page. When a difficult line comes up, you feel alone') touches 'lakh siau preet milaap... bin sangat saadh na dhraapeea', but its key ('Whether the exchange turns you towards Naam') is abstract, and the shared Q4 is a desk-sign wording task. The child scene ('Dada has a few minutes to read with you before the bus comes') carries the 'velaa hai eh' urgency best.
- **Rewrite direction:** Centre on 'now is the time' and on study that piles up as a load: a young adult who saves explainers, courses and notes 'for later' and never sits with a line; the next step is one line now with someone who helps you return. Cautions: no death-threat urgency; study is not belittled.
- **Worth preserving:** Child Dada scene and key 'Sit down and ask Dada to begin.'; adult notebook ('once the children grew up'); misconception 'Enough facts and acquaintances will satisfy the mind by themselves.'

### group.6JP · Ang 20–21 · Guru Nanak Dev Ji · 18 occurrences · prior siree.18 + siree.18.unstruck

#### siree.18 · “A poster for the kitchen” · **combine** with siree.18.unstruck (severity 4, swap partial)

- **Currently tests:** Which two small things follow 'all beings' (breath and mouthful), how far 'sarab' reaches, which word shows the address ('Too'), what happens to the inner burning; stage decision is redesigning a kitchen poster.
- **Passage offers:** Free of anxiety about death and of clinging hope for life, because the One nourishes all and every breath and mouthful is held; contentment in remembrance quenches the fire within. Ego dies while living; the detached mind lives at home.
- **Reason:** The young dilemma is a poster layout ('A friend leaves space for people to enter a total beside “breath” and “mouthful”'), and Q4 answers a child's real worry about counting bites with a grammar point ('Too, addressing You'). The adult variant ('Am I a poor reader because I still worry?') states the exact misunderstanding a learner might bring and should anchor the rewrite.
- **Rewrite direction:** One lesson for the shabad: an adult awaiting scan results, or a young adult with a grandparent in palliative care, caught between dread and clinging; the shabad's trust that the One sustains each breath and mouthful, and contentment in remembrance. Cautions: never say worry is faithlessness; no promise of calm; 'jeevadiaa mar' is ego's death, never self-harm.
- **Worth preserving:** Adult relative scene and key '“I hear you. Shall we read about being held?”'; child key 'She is a living being too.'; misconception 'The speaker is asking us to count everything we eat.'

#### siree.18.unstruck · “A difficult image” · **combine** with siree.18 (severity 4, swap partial)

- **Currently tests:** Which words follow 'anahad', what ends in the 'anahad baanee' line (ego), where the detached mind lives (home); stage decision is illustrating 'dying while alive' with an admission of error.
- **Passage offers:** 'Mueaa jit ghar jaaeeai tith jeevadiaa mar maar' read as ego's death while living; where the unstruck Word is heard, haumai dissolves; the detached mind dwells at home.
- **Reason:** The careful read ('It calls for no injury to anyone') and the adult carer scene ('to become detached they would have to move far away. They care for a family member at home') are valuable fidelity work. But the young dilemma is a discussion question, not the reader's pride, and Q1 is word order ('Shabad, then Bani').
- **Rewrite direction:** Fold into siree.18: keep ego's death read inwardly and 'man bairaagee ghar vasai' as the adult application; never make 'anahad' a hearing test.
- **Worth preserving:** Read line 'It calls for no injury to anyone.'; adult key '“How can a detached mind be at home?”'; child key 'Try a softer tap on my beat.'; misconception 'The listener has to hear a particular sound to pass this lesson.'

### group.DHQ · Ang 21 · Guru Nanak Dev Ji · 15 occurrences · prior siree.19

#### siree.19 · “A line in the accounts” · **revise** (severity 5, swap fail)

- **Currently tests:** What the repeated 'lobh' sounds do, what is released and received ('Gumaan and maan sound close'), whose wealth follows the pause, which water image is at the pause (pool); stage decision is a club report saying forty meals when thirty were served.
- **Passage offers:** The foolish mind is greedy and keeps returning to greed, dry to the Word; the rahau calls it to drop ego and pride and serve the Guru as a pool. Remember the Name day and night and know the One as wealth; only a truthful account is accepted.
- **Reason:** The young dilemma ('Your club report says “We gave forty meals.” Forty was the plan') is a reporting-accuracy task that repeats siree.5 and siree.15's honesty corrections and would work with any proverb. Two items depend on sound play in the transliteration ('Say lobheeaa, lobhey, lobhaan', 'Gumaan and maan sound close'), unusable for a learner who hides Gurmukhi or Roman. The child shells ('Now you want a fourth because someone has found a pink one') is a faithful picture of greed feeding on itself.
- **Rewrite direction:** Centre on greed's self-feeding ('lobhe lagaa loubhaan') and the rahau's release of pride: a young adult refreshing a resale dashboard, a teen collecting one more rare item, an adult checking whether their name is listed first. Next step: notice the 'one more' and turn to service and remembrance. Cautions: the dog and threshing images are not insults or threats; 'dargah maan' is not a reward promise.
- **Worth preserving:** Child shells scene and key 'Three no longer felt enough.'; adult name-first scene; Q4 rival '“So I should collect other people’s praise.”'

### group.4U1 · Ang 21–22 · Guru Nanak Dev Ji · 15 occurrences · prior siree.20

#### siree.20 · “Two pools of light” · **revise** (severity 4, swap fail)

- **Currently tests:** Choosing a caption for two overlapping lamps, ordering fires/water/lotus, and locating words for 'day and night' and 'a moment'.
- **Passage offers:** Even an instant of forgetting is felt as sickness of the mind, yet the rahau is an invitation to keep returning to the One's virtues; 'rare' describes, it does not exclude. Light merging with light, the four fires quenched by water through the Guru and the lotus opening within show what remembrance changes.
- **Reason:** The young scene is an artefact task: a friend wants 'a caption about the second stanza' for two lamps, and Q3 asks only for the order 'Fires, water, open lotus' with feedback 'Where does jal occur?'. The decision ('Is my harshness fading?') is a caption choice, not a person's dilemma. The misconception line is the one genuinely useful idea.
- **Rewrite direction:** Open on someone who notices they went a whole day without once remembering and concludes 'I'm not one of the rare ones, so why bother' (young adult after a busy week; teen who missed nitnem on a trip; adult carer at 11 pm). The rahau answers with an invitation to return to the One's virtues now. Child: losing your place in a kindness game and starting again. Keep 'rog' (sickness) as an image of how forgetting feels, not a diagnosis; keep 'daragah' honour non-threatening; no promise that the inner fire goes out on schedule.
- **Worth preserving:** Misconception: 'The word “rare” tells a learner who gets distracted to stop trying.' Child paper lotus interrupted by a barking dog, with feedback 'A single quality gives your mind a place to return.'

### group.4H1 · Ang 22 · Guru Nanak Dev Ji · 15 occurrences · prior siree.21

#### siree.21 · “Moving the labels” · **revise** (severity 4, swap fail)

- **Currently tests:** Explaining a display with a scale, a stone and a gem with a blank price tag, and locating mind, amol, heer and water in the lines.
- **Passage offers:** Test the mind honestly on the touchstone of truth, yet the jewel of the Name in every heart cannot be priced or bought; it is found in sangat and through the Guru when the One is kind. Serving those who serve quenches craving as water quenches fire.
- **Reason:** 'Moving the labels' is a museum-display exercise: 'A visitor asks why the price tag has been left blank.' Q4 is word matching ('Heeraa in the pause returns as heer'), and the recall asks 'what cools fire' with three five-letter answers. The real tension between honest self-testing and the priceless gift is named only as a label.
- **Rewrite direction:** Seed: someone measuring spiritual worth by metrics (a streak counter on a paath app, the number of sevas logged, comparing how 'devoted' siblings seem), or tempted to round up a self-report. The touchstone asks for honesty about the mind; the diamond reminds that the Name is not earned by the score and is already 'in every heart'. Adult: a volunteer coordinator ranking people by hours. Caution: 'saakat' is not a label for people who disagree; no verdict on anyone's worth; grace not payment.
- **Worth preserving:** Misconception: 'Anything we can test must have a price.' Child pretend shop with a promise to help tidy: 'Can we check a promise without using coins?'

### group.TBP · Ang 22 · Guru Nanak Dev Ji · 15 occurrences · prior siree.22

#### siree.22 · “A ticket home” · **revise** (severity 3, swap partial)

- **Currently tests:** Whether a move home will dissolve doubt, plus locating the inner fire, 'water joining water' and the cowrie in the lines.
- **Passage offers:** Wandering to distant lands cannot cool a fire that is inside; the Guru's word settling in the mind loosens haumai and craving, and the self merges like water into water. The priceless jewel of a life can be traded for a shell.
- **Reason:** Unlike most of the batch there is a recognisable mind here: 'If I go back, all this doubt will disappear.' But the read softens the shabad into travel advice ('A new place can give room for that company'), and two of four questions are sound/word checks ('Salalai salal lets us hear the two come together'). Q4's speaking ticket ('A ticket says “A new country will clear every doubt.”') is contrived.
- **Rewrite direction:** Keep the geographic-cure seed but make it the reader's own: a young adult sure a new city will end the restlessness after a breakup; a teen pinning everything on changing schools; an adult planning a return to the pind to 'finally feel settled'. Teach the rahau's turn inward and the water-in-water image of the self giving way; use the cowrie as the cost of chasing the trivial. Caution: do not disparage travel, migration or returning home; 'dhrig' laments a stained life and is not a verdict on persons; 'coming and going' is not a threat. Differentiate from siree.35, which also uses a move.
- **Worth preserving:** The friend's line 'If I go back, all this doubt will disappear.' Child image of two cups poured into one bowl ('Can you show me which water was mine?') and its read 'Can you still point to a line between the two?'. Misconception 'A change of place is enough to settle the mind.'

### group.FVR · Ang 22–23 · Guru Nanak Dev Ji · 15 occurrences · prior siree.23

#### siree.23 · “Words on facing pages” · **revise** (severity 5, swap fail)

- **Currently tests:** Labelling the words vakhar and raas in page order across the Ang break and locating the deer, praise and 'the Fearless One within'.
- **Passage offers:** Merchants are told to buy only what will stay with them; praise remembered with attention is the cargo that lasts, while false dealing traps the mind like a snared deer and lineage cannot lend honour to deceit. The gain is the Fearless One dwelling in the mind.
- **Reason:** 'Words on facing pages' is pure layout work: 'Which labels would you put under vakhar and raas, in that order?' with three equal-length options and the feedback 'Which appears before the Ang changes?'. Nothing asks what the reader is carrying. The child version moves the song into 'your aunt’s home', a recurring plot.
- **Rewrite direction:** Seed: packing to leave (a young adult clearing a hostel room, an adult sorting a late parent's house, a teen choosing what to keep after a season ends) and noticing what will actually 'stay with you'. Insight: attention-filled praise is the cargo, deceit corrupts the trader, and the gain is fearlessness within, not reward. Caution: avoid transactional reading of spiritual 'profit'; the lineage line challenges caste or family pride, keep it that way; the deer image is not a threat.
- **Worth preserving:** Misconception 'The best trade is whatever brings an immediate profit.' The child's question 'Can I take the song too?' and the read 'It needs no space in a bag.'

### group.2C9 · Ang 23 · Guru Nanak Dev Ji · 11 occurrences · prior siree.24

#### siree.24 · “Four days?” · **revise** (severity 5, swap fail)

- **Currently tests:** Whether 'four days' is literal, which three guests stay briefly, and which word (cholaa) shows age.
- **Passage offers:** Wealth, youth and a flower are guests for a few days; the rahau urges love now, before the robe wears thin. Friends already asleep in the graveyard, the bride who did not hear she must leave her parents' home and the lost bundle of virtues make the urgency personal without making it a threat.
- **Reason:** The dilemma is an idiom literalism check by a recurring relative: 'Your cousin marks four squares on a calendar after hearing the opening.' The decision ('Would youth also last exactly four days?') teaches figurative reading, not the call to love now. The Q4 label 'Virtues' and the recall 'A garment' are word lookups.
- **Rewrite direction:** Seed: postponing devotion until life settles ('after exams', 'after the wedding', 'when I retire'), or the first death of a peer that suddenly makes the calendar feel short. Insight: impermanence as an invitation to love now, not dread; the bride's heedless sleep is about attention. Child: the flower by the gate you meant to draw on Friday. Cautions: death and graveyard imagery handled gently and without fear-mongering; no shaming of grief ('rovaa jheenee baan' is tender); no carpe diem slogan; bride imagery spiritual.
- **Worth preserving:** Misconception 'Something that lasts a short time has no value.' Child 'Sketch it now and return.' as a gentle form of attention.

### group.9GV · Ang 23 · Guru Nanak Dev Ji · 10 occurrences · prior siree.25

#### siree.25 · “Who speaks to whom?” · **revise** (severity 4, swap fail)

- **Currently tests:** Assigning reading-group voices and locating sakheeay, benantee, aape and bharpoor.
- **Passage offers:** A contemplative shabad: the One is lover, sweetness and enjoyer, robe and bed; fisher, fish, water, net, weight and bait; lake and swan, lotus and lily. Within that fullness a bride still says 'look at my state' while others seem close, and Nanak turns to direct prayer.
- **Reason:** 'Who speaks to whom?' assigns parts in a reading group and asks 'Which word gives the clearest clue to how the last two lines begin?' (answer 'Benantee'). The best moment is Q4's painter, where the mark should 'cover the whole scene' because 'Even the net and water have a place'. That insight is the shabad, but it is reached through a labelling puzzle.
- **Rewrite direction:** Keep it contemplative. Seed: watching others at kirtan who seem absorbed while you feel outside ('see my state'), then noticing the One in the very scene, including in what feels like a trap. Teen: at a lake or aquarium with a friend, seeing fisher, fish and net. Adult: sitting with a parent in hospital who says 'everyone else gets better'. Ask the learner to notice, not to apply a rule. Caution: 'the One is the net' is not 'everything that hurts you is deserved'; no claim that God caused a specific harm; bride imagery spiritual.
- **Worth preserving:** Child image: Nani's cloth picture where the same blue thread runs through a swan's feather and the ripples. Q4 feedback 'Even the net and water have a place in this image of the One everywhere.'

### group.VYY · Ang 23 · Guru Nanak Dev Ji · 9 occurrences · prior siree.26

#### siree.26 · “Two farmers in your notes” · **revise** (severity 4, swap fail)

- **Currently tests:** Comparing farming notes across Angs (which word is field, which seed) and locating ridai and kamal.
- **Passage offers:** Body as field, deeds as seed, remembrance as water, the mind as farmer who grows the One in the heart; pride in possessions is questioned because even close family cannot take the last step for us. Weeding out harmful urges lets the lotus open.
- **Reason:** 'Two farmers in your notes' is a note-reconciliation task: 'A reader points to the word man.' Q1's options are near-identical labels ('Body as field, deeds as seed'). Q4 is the one live idea: 'They can help. Your mind still tends the field.' with the careful feedback that the pause 'leaves room for love and help today'.
- **Rewrite direction:** Seed: relying on someone else's spirituality (a teen who says 'Mum does paath for the house'; a young adult who lets a partner be 'the religious one'; an adult proud of a family name or a new house). Insight: the mind is the farmer of its own field; family love is real but cannot carry the final step. Caution: not anti-family, not a call to refuse help; the lifespan lines are not fear. Avoid repeating siree.27's farming frame: make 26 about responsibility and pride, 27 about talk versus conduct.
- **Worth preserving:** Q4 option and feedback: 'They can help. Your mind still tends the field.' / 'It leaves room for love and help today.' Child plant: liking it all morning versus actually bringing water ('Now your care has become a deed').

### group.MHK · Ang 24 · Guru Nanak Dev Ji · 11 occurrences · prior siree.27 + siree.27.bee

#### siree.27 · “A single arrow” · **combine** with siree.27.bee (severity 5, swap fail)

- **Currently tests:** Drawing an arrow for how 'deeds' move from seed (Ang 23) to earth (Ang 24) and ordering Shabad, truth and faith.
- **Passage offers:** Conduct is the soil, the Word the seed, truth the daily water, faith the crop; the rahau warns that talk alone does not reach the Beloved. The frog beside the lotus that never knows its worth and the bee who teaches daily show that hearing without inner understanding is wind.
- **Reason:** 'A single arrow' asks 'Which arrow tracks deeds?' with three twelve-character options and an ordering question where all options are twenty characters. Only Q4 touches the rahau ('If I just say the words, that is enough.'). The paired siree.27.bee carries the same rahau through the frog and bee.
- **Rewrite direction:** One lesson for group.MHK. Seed: a teen who recites fluently and corrects others' pronunciation but snaps at a sibling; a young adult who posts shabads daily; an adult who knows every katha but has not spoken to a brother in years. Frog-by-the-lotus as the central image; understanding comes 'jaa neh bujhaaee' (when it is given). Caution: the 'thirty fasts and five prayers' and heaven/hell lines use Islamic idiom of the time; apply the critique to every ritual including Sikh ones; no verdict on other faiths; no threats.
- **Worth preserving:** Misconception 'Saying the right words is the whole work of the farmer.' Child seed packet: saying 'grow, grow' to a packet for a week.

#### siree.27.bee · “The silent caption” · **combine** with siree.27 (severity 4, swap partial)

- **Currently tests:** Recaptioning a picture so the frog is 'this mind', and locating the lotus and wind images.
- **Passage offers:** The mind is the frog that lives beside the lotus and never knows its worth; the bee's constant teaching does not reach it without insight. Speaking and hearing are wind while the mind is dyed in Maya; grace looks on undivided remembrance.
- **Reason:** The scene contains the right move: a friend labels a picture 'The lazy student and the patient teacher' and the lesson turns it back to 'What lotus might my own mind miss?'. But it is still a captioning task, and Q1 is a word lookup ('The words “this mind” come right before the frog').
- **Rewrite direction:** Fold into the single group.MHK lesson as its central image: the reader recognises themselves as the frog rather than judging the 'lazy' person. Keep the move from judging another learner to asking about one's own mind. Child: the pond you pass every day whose flower is a blur.
- **Worth preserving:** Misconception 'Hearing a lesson often is proof that it has been understood.' Q3 answer 'The teacher speaks but understanding can be absent.' Child 'Right under my nose' pond and its read 'Seeing a place every day and noticing a flower can be different.'

### group.QD9 · Ang 24 · Guru Nanak Dev Ji · 11 occurrences · prior siree.28

#### siree.28 · “Two community roles” · **revise** (severity 4, swap fail)

- **Currently tests:** Writing a respectful note about the titles mullah and qazi, hearing the maulaa/mauliaa echo and locating 'marnaa'.
- **Passage offers:** Addressed to a mullah and a qazi: a title has meaning only when one knows the divine Name, sets ego aside and relies on Naam; however much one has read, no one stays when life's measure fills. The Creator alone remains; awe of the Creator is the frame.
- **Reason:** The young scene usefully guards against prejudice ('a heading that would turn a question addressed to particular roles into a judgement on every member of a faith'), but the task stays a note about words. Q1 and the child version are sound-matching ('Listen to maulaa and mauliaa'), and the recall asks 'Which word is heard on both sides'.
- **Rewrite direction:** Seed: receiving a title (a young adult made granthi-in-training or society president, a teen made head student, an adult newly 'Dr' or elected to a committee) and quietly believing it settles something inside. Insight: titles and study are hollow without letting go of self and leaning on Naam; mortality levels every title. Caution: this shabad addresses Muslim religious roles in Guru Nanak's time; apply it to Sikh and every other title; never make it a judgement on Islam; 'ddaranaa' as awe, not threat; do not discourage study (keep Q4).
- **Worth preserving:** The anti-prejudice caution in the scene. Q4: '“Then there is no point in studying,”' answered by 'Can learning alone change our time here?'. Misconception 'The title itself shows that a person has let go of pride.'

### group.FKC · Ang 24 · Guru Nanak Dev Ji · 21 occurrences · prior siree.29 + siree.29.voice

#### siree.29 · “Two columns in a journal” · **combine** with siree.29.voice (severity 3, swap partial)

- **Currently tests:** Moving from 'I always let people down' to a specific failure plus a request for a planning check, and locating 'teraa' and 'aas/aadhaar'.
- **Passage offers:** An unsparing first-person confession (greed and craving as barking dogs, a knife of falsehood, slander, coveting, an angelic dress over a snare) that turns at the rahau to hope in the One Name. Guru Nanak voices human failing in humility; honesty and hope stand side by side.
- **Reason:** The scene is human and recognisable ('You missed a deadline and wrote “I always let people down.”'), and the misconception is excellent. But the answer it rewards, 'I can ask for a planning check', replaces the rahau's hope in Naam with workplace process, and Q1 asks which word 'first turns the focus' ('Teraa, Your').
- **Rewrite direction:** One lesson for group.FKC. Seed: the night someone lists their own faults after a fight (teen who said something cruel in a group chat; young adult caught in a lie; adult who shouted at a child), swinging between denial and 'I'm just a bad person'. The confession models naming conduct specifically; the rahau places hope in the Name, not in self-repair alone. Practical repair can follow. Caution: the confession is Guru Nanak's voice of humility for all of us, not his literal sins; no self-flagellation, no diagnosis; the refrain is a refrain, not the rahau.
- **Worth preserving:** Misconception 'A person has to deny their mistake to have hope again.' Q4 feedback 'Hope arrives before a perfect ending.' Child torn library page: 'I tore this page. Can we mend it?'

#### siree.29.voice · “Two kinds of return” · **combine** with siree.29 (severity 5, swap fail)

- **Currently tests:** Distinguishing a repeated refrain from the written rahao mark and ordering slander, burden and face.
- **Passage offers:** The later stanzas deepen the confession (slander, coveting, cleverness as a heavy burden, ingratitude, 'how can I show my face?') and end with Nanak speaking humbly after reflection; the refrain keeps returning the speaker to the Creator.
- **Reason:** A markup exercise: 'Someone colours every line ending in Kartaar as rahao', answered by 'Use distinct symbols for repeats and rahao.' The ordering question offers three 21-character permutations. The structural fact belongs in the decision map's 'repeat' role and optional help, not a scored lesson.
- **Rewrite direction:** Fold into the single group.FKC lesson: use stanzas 2-4 as evidence that the speaker names specific conduct (slander, cleverness as a burden) and keeps turning to the Creator. Put the refrain-versus-rahao distinction in optional help.
- **Worth preserving:** Q3 feedback 'The speaker examines speech, the cost of cleverness and the difficulty of facing the Creator.' Recall answer 'Cleverness and a heavy load.'

### group.AD1 · Ang 24–25 · Guru Nanak Dev Ji · 19 occurrences · prior siree.30 + siree.30.deeds

#### siree.30 · “Two arrows on the board” · **combine** with siree.30.deeds (severity 5, swap fail)

- **Currently tests:** Drawing a second arrow for 'they are Yours / You are theirs' and finding who lacks surat and which order the line follows.
- **Passage offers:** Every being is given awareness, and as the awareness so the path; cleverness cannot manage the One who gives and takes at once. 'All beings are Yours and You are theirs; why would You be angry, and even if You were, You are still theirs' is an intimate consolation for someone who fears they have lost favour.
- **Reason:** 'Two arrows on the board' turns the most tender line in the shabad into diagramming ('If an arrow means “belongs to”, which second arrow is missing?'). Q1 asks 'Who is left without surat in the two lines before Ang 25 begins?', a position question. The child window scene uses a cousin again.
- **Rewrite direction:** One lesson for group.AD1, centred on the rahau and the belonging lines. Seed: after a lapse, someone half-expects to be punished or 'cut off' (a teen who skipped Amrit vela for a month and feels 'Waheguru must be annoyed'; an adult trying to bargain or manage the One with cleverness). The shabad says the bond holds from both sides. Use stanzas 3-4 (conduct fills understanding; the wise know themselves) as support only, because siree.27, 28, 33 and 36 already teach talk versus practice. Caution: no promise of outcomes, no image of an angry God, 'lekhaa' (account) not a threat.
- **Worth preserving:** Q4 misreading 'If everyone has awareness, everyone must choose exactly as I do.' and misconception 'Sharing awareness means everyone has to follow an identical path.' Child window: 'Did one of you forget to look?' (replace the cousin).

#### siree.30.deeds · “A two-line test” · **combine** with siree.30 (severity 4, swap fail)

- **Currently tests:** Completing the back of a study card and locating asee/too, karnee and gur parsaad.
- **Passage offers:** 'We spoil words as we speak; You weigh within with a gracious glance' includes the speaker in the failing. Where there is conduct, understanding is whole; without it, it shrinks; the wise person recognises themselves and reflects by the Guru's grace.
- **Reason:** 'A two-line test' is a flashcard exercise ('Which question on the back would bring out the second side?'). The useful kernel is Q1's note that 'asee, we... includes the speaker in the mistake' and Q4's proofreader, which correctly asks 'Do they recognise themselves?'.
- **Rewrite direction:** Fold into the group.AD1 lesson as supporting evidence: the same people who fear the One's anger are invited to see their own spoiled words, practise, and know themselves. Do not make a second 'words versus deeds' lesson; neighbouring units already carry it.
- **Worth preserving:** Misconception 'A wise person is simply someone who can spot mistakes in everyone else’s speech.' Q4 proofreader and 'Do they recognise themselves?'. Child tidy-up rhyme sung twice while your own train is still in the doorway.

### group.A4F · Ang 25 · Guru Nanak Dev Ji · 16 occurrences · prior siree.31 + siree.31.prayer

#### siree.31 · “First call home” · **combine** with siree.31.prayer (severity 3, swap partial)

- **Currently tests:** Noticing that you only call home on bad days, then locating the fish/river roles and jaa/taa.
- **Passage offers:** A fish speaks to the vast river it lives in: outside You I die, yet I remember You only when pain strikes. I thought You far though You fill everything; all I do happens in Your presence. The prayer ends: there is no other door; life and body are in Your care; the One is near, far and between.
- **Reason:** 'First call home' is one of the best seeds in the batch: 'In three weeks away you have called home just once, on a day when everything went wrong. Today went well.' Its decision ('What do I take for distant even now?') stays near the rahau. The reading questions remain lookups ('Jaa and taa connect the moment of pain and the turn towards You').
- **Rewrite direction:** One lesson for group.A4F. Keep the call-home seed for young adults; teen: only messaging a grandparent when you need help with homework; adult: praying hard during a parent's surgery and not since. Insight: the fish was never outside the river; recognition, not distance, changes. End with the prayer 'no other door' and Hukam as acceptance, not resignation. Caution: do not suggest pain is sent to make us remember, or promise relief; keep the confession tender.
- **Worth preserving:** The young scene almost as written. Q4 answer 'The fish had thought the river far away.' Child fish drawn in a river that runs off both edges of the page: 'I’m in you. How far do you go?'

#### siree.31.prayer · “A line for the programme” · **combine** with siree.31 (severity 4, swap fail)

- **Currently tests:** Choosing a programme introduction about the direction of giving and ordering near/far/middle.
- **Passage offers:** The closing prayer reverses the usual direction of devotion: everything we eat is given; there is no other door to go to; life and body are already in the One's keeping, so we do not 'offer a part of the day'. The One is near, far and everywhere between, and Nanak accepts the Hukam that pleases.
- **Reason:** Another programme-copy task ('Your group’s programme needs a brief introduction to the prayer'), with a stepping-stone order puzzle for children and a recall on 'Seeing and hearing'. The draft 'I came here to offer You a part of my day.' against 'You give. My whole life is Yours.' is a real insight worth keeping.
- **Rewrite direction:** Fold into the group.A4F lesson as its ending: after the call-home recognition, the learner hears the prayer that all is given and there is no other door. Avoid making near/far/between an ordering exercise.
- **Worth preserving:** The contrast between 'I came here to offer You a part of my day.' and 'You give. My whole life is Yours.'

### group.GKL · Ang 25 · Guru Nanak Dev Ji · 15 occurrences · prior siree.32 + siree.32.fruit

#### siree.32 · “An unpaid hour” · **combine** with siree.32.fruit (severity 4, swap partial)

- **Currently tests:** Whether 'the gift rests with the Giver' means dropping a claim for an unpaid hour, and locating the Giver, speech and 'sach'.
- **Passage offers:** What pride can a creature claim, or what does its demand decide? Gifts rest with the Giver, who may give or not; the True One loves truth. In the second half: each tree is named for its nature, we eat what we sow, the wall and the mason are unripe, wisdom without virtue is unsalted, and without the Name there is no true praise.
- **Reason:** 'An unpaid hour' addresses a dangerous misreading well ('A gift and an agreed payment are different things'), but it teaches only what the line does not mean. The rahau's demand-versus-grace tension, and pride, are absent, and two questions are lookups ('Whose hand does the very next line name?').
- **Rewrite direction:** One lesson for group.GKL. Seed: spiritual entitlement ('I did 40 days of paath, why hasn't the result come?'; a teen sure their good behaviour means the team place is owed; an adult who served the gurdwara for years and is passed over for recognition). Insight: grace is not commanded by demand; the True One loves truthfulness, not leverage; unsalted wisdom is knowledge without virtue. Caution: keep the unpaid-hour guard as optional help (it is not about wages or rights at work); never use 'we eat what we sow' to explain anyone's suffering.
- **Worth preserving:** The unpaid-hour misreading and 'You can raise the missing hour without claiming that every gift is due.' Misconception 'Declaring that something is due makes the Giver grant it.' Child paper bird: 'Does wanting a gift mean we have been given it?'

#### siree.32.fruit · “A prize for the poster” · **combine** with siree.32 (severity 5, swap fail)

- **Currently tests:** Hearing phul then phal, joining sowing and eating, labelling an empty salt bowl, and a poster-prize kindness question.
- **Passage offers:** The second half of the shabad gives organic images for an unripe life: what we sow we eat, the wall and the builder within are raw, cleverness without virtue tastes bland, and only the Name brings true approval.
- **Reason:** The poster scene is a generic kindness prompt ('Your poster about kindness wins a prize') answered by 'Would you like some company?', which would survive any quotation. Q1 and the child task are pure sound-matching ('One small vowel takes us from the flower to the fruit').
- **Rewrite direction:** Fold into the group.GKL lesson: the unsalted-wisdom image can serve the entitlement dilemma (knowing all the right things, nothing tastes of it). Drop the phul/phal sound task entirely.
- **Worth preserving:** Misconception 'The image of sowing gives us a way to judge why other people suffer.' (an important fidelity guard). The empty salt bowl labelled 'Our understanding'.

### group.63C · Ang 25–26 · Guru Nanak Dev Ji · 15 occurrences · prior siree.33

#### siree.33 · “After the last bus” · **revise** (severity 5, swap fail)

- **Currently tests:** Finding both rahao marks, hearing kiu become iu, and a generic offer to help a visitor after a seva workshop.
- **Passage offers:** The undeceivable One cannot be cheated, yet greed makes us waver. The lamp question is answered: practise what scripture teaches as oil, reverence as the wick, understanding of truth as the flame; then the Bani touches the body, service in this coming-and-going world brings peace, and one walks freely.
- **Reason:** 'After the last bus' is generic helpfulness ('Shall we check the options together?') unrelated to the lamp. The rest is structure-spotting: 'Find both places marked rahao' and 'Kiu becomes iu'. The misconception concerns markup, not life: 'The two marked pauses are exact repeats, so one can be skipped.'
- **Rewrite direction:** Seed: someone who reads or recites a great deal but feels no light (an adult who has done nitnem for twenty years and finds it mechanical; a young adult who knows every katha clip; a teen who memorised Japji for a competition). The shabad answers the lamp question: practise it, reverence as wick, understanding as flame, then service in the world. Child: a 'how? this way!' pair of pictures. Caution: 'seat in the court' is not earned by seva hours; 'baah luddaaeeai' is carefree freedom, not triumph; no promise of peace.
- **Worth preserving:** Q3 feedback 'Between question and answer come practice, a wick of reverence and understanding of truth.' Child two-picture lamp with a speech bubble for the answer.

### group.TUL · Ang 26 · Guru Amardas Ji · 20 occurrences · prior siree.34

#### siree.34 · “An early train” · **revise** (severity 4, swap partial)

- **Currently tests:** Adding a line to an interview-day prayer so it asks to remember the One, and locating Naam, moh and 'man mere'.
- **Passage offers:** Serving the Guru with an undivided mind, the heart's wish is met, but the shabad redirects the wish: remember the Name, ask for the Name, settle in ease. The taste of Hari ends the thirst of attachment; Guru Amar Das ends with living at home without clinging and with grace.
- **Reason:** The interview scene reuses a common plot ('You are leaving for a final interview') but correctly resists a promise reading, with the misconception 'The passage promises the result I ask for.' The decision answer 'May I remember You as I speak.' is close to 'naau mangeeai'. The reading questions are lookups ('Naau occurs with each of the two actions').
- **Rewrite direction:** Seed: prayer that has become a wish list (a teen praying for selection, a young adult praying for a visa outcome, an adult praying for a test result), then the shabad's turn to asking for the Name itself. Insight: 'man chindiaa var' can be misread as a guarantee; the shabad moves the thirst from outcomes to the taste of Naam. Avoid the interview plot, already common. Caution: no promise that wishes are granted; do not shame hoping for good news.
- **Worth preserving:** Misconception 'The passage promises the result I ask for.' Q4 reply 'I hope so. Shall we wait together?' Child silver star: 'The star can wait while you remember.'

### group.2Z3 · Ang 26 · Guru Amardas Ji · 13 occurrences · prior siree.35

#### siree.35 · “A new address” · **revise** (severity 3, swap partial)

- **Currently tests:** Testing a flatmate's claim that moving will end wanting the best room, reading udaas as a way of living, and what green scarves reveal.
- **Passage offers:** Many religious costumes can hide a deceitful heart; the rahau places detachment and truthful living at home, not in renunciation. Even endless pleasure and rule bring no peace without the Guru; powers follow those who want none of them.
- **Reason:** The flatmate who says the hills will free them 'of wanting the best room' and then shows 'the next rental with the finest view' is a sharp, recognisable mind, and Q3 handles the udaas/sad ambiguity well. Q4's scarves guard against suspicion ('The warning about appearances does not make every scarf a disguise'). It still uses a move plot that siree.22 also uses, and Q1 is a lookup ('Look for grih here').
- **Rewrite direction:** Keep the structure and deepen the source contribution: 'grih hee maeh udaas', detachment inside ordinary family life, plus the bhekh (costume) warning. Seed for adults: wanting to leave the family business or retreat to 'be spiritual'; teen: deciding that wearing a kara or patka makes you better than a sibling. Differentiate from siree.22 (inner fire not cured by travel) and siree.41 (bairaag with joy). Caution: never imply family duties must be abandoned; costume line is not about any community's dress; 'visattaa' imagery handled without disgust aimed at people.
- **Worth preserving:** The flatmate-and-view scene. Misconception 'Being detached means giving up my part in the family.' Q3 on udaas. Q4 feedback on scarves. Child red counter: 'Can you still play if red is already taken?' (replace the cousin).

### group.NFW · Ang 27 · Guru Amardas Ji · 23 occurrences · prior siree.36

#### siree.36 · “A signed form” · **revise** (severity 5, swap fail)

- **Currently tests:** Checking whether friendship skewed a weekend rota after a training session, and locating greed, paaras and 'light meets light'.
- **Passage offers:** Scholars and astrologers debate while greed within clouds understanding; serving the Guru is hard because it asks the head (ego) itself; touching the paaras one becomes paaras, light merges in light. Then: mind, stop crying 'hungry, hungry'; the Fearless One, always kind, sustains all life.
- **Reason:** 'A signed form' connects a rota audit to the shabad only by assertion ('Here a schedule gives you a place to check for that change'). The decision ('Apply the same weekend rule to each request') is HR procedure, and the child task repeats the sing-then-act pattern of other lessons ('Wipe up the drop with a cloth').
- **Rewrite direction:** Seed: the anxious cry for more (an adult checking the bank app at 2 am after hours were cut; a young adult comparing salaries; a parent afraid there won't be enough). 'Man bhukhaa bhukhaa mat kareh' set beside the One who cares for every being, and the paaras image of being changed by contact with the Guru. Caution: never dismiss real financial need or imply poverty reflects faith; 'poorab likhiaa' is not fatalism or a verdict on who is chosen; 8.4 million births not a threat; no promise of provision.
- **Worth preserving:** Misconception 'Winning a debate shows that a lesson has changed me.' Q3 answer 'Both picture a meeting that changes us.'

### group.3HE · Ang 27–28 · Guru Amardas Ji · 23 occurrences · prior siree.37

#### siree.37 · “After the reunion” · **revise** (severity 5, swap fail)

- **Currently tests:** Keeping a cousins' chat alive after a reunion, and locating the light after the safflower dye and 'maniaa'.
- **Passage offers:** Hearing and accepting the Word makes a home within; the One is near and everywhere for those who see through the Guru. The bright safflower dye fades into grief while the Name's light is steady; imitation (dekhaa dekhee) without understanding goes nowhere; the precious moment does not return.
- **Reason:** The read concedes the mismatch: 'An ordinary relationship is a different matter, yet the distinction helps.' The plot ('six cousins promise to stay close') and its answer 'Would a short call each Sunday suit you?' are generic friendship upkeep. The recall asks for a word ('Maniaa appears twice').
- **Rewrite direction:** Seed: the glow after a Sikh youth camp, a kirtan darbar or a pilgrimage, copied from everyone around you, that fades within a month (dekhaa dekhee and the safflower dye), versus hearing and accepting (sun kai maniaa) that makes a home within. Adult: a burst of devotion after a funeral. Child: ribbons on a new pupil's chair gone by the next week. Caution: 'dhur masatak likhiaa' is not fatalism; 'foot slips, no place ahead' must not frighten; no shaming of lapses.
- **Worth preserving:** Q3 answer 'What fades and what lasts'. Q4's garden photo 'Children watering it weeks later'. Child 'After the ribbons'.

### group.LEC · Ang 28 · Guru Amardas Ji · 15 occurrences · prior siree.38

#### siree.38 · “The little bio” · **revise** (severity 3, swap partial)

- **Currently tests:** Rewriting a festival biography so it serves the audience rather than an image of modesty, and locating haumai and remembrance.
- **Passage offers:** Honour (pat) comes to those whose haumai is washed through remembrance, not to those who manage their reputation; the self-led miss the taste of the Word. Those who lose themselves through the Guru are pure inside and out.
- **Reason:** The scene is the sharpest recognition moment in this batch: 'You delete every achievement, then spend an hour wondering whether people will admire how modest it looks.' The decision 'Will they know what I can teach?' redirects attention well. It needs the source's own turn (honour as a by-product of washed haumai, inside and out), and Q1/recall are lookups ('Read the word right after mal').
- **Rewrite direction:** Keep the performative-modesty seed for young adults; teen: editing a post about seva so it looks humble; adult: a speech at a parent's retirement that keeps circling back to yourself. Tie the decision to the rahau: remembrance washes the 'me' stain; honour is not managed. Caution: the 'worms in filth' line must not shame people; 'dhan janedee maae' is praise, not a verdict on families whose children differ; avoid another credit-dispute plot (the child spoon scene repeats japji.mool's credit theme).
- **Worth preserving:** The biography scene and decision. Q3 answer 'A change shows inside and out.' Q4 'People chose to honour the singer.'

### group.32L · Ang 28–29 · Guru Amardas Ji · 15 occurrences · prior siree.39

#### siree.39 · “No perfect accent” · **revise** (severity 3, swap partial)

- **Currently tests:** Joining a campus Naam group before your Punjabi accent is perfect, and locating 'man', 'aalas' and 'vakhar/adhaar'.
- **Passage offers:** Devotees trade in an inexhaustible store of the Name, yet the mind delays. Devotion is love of Hari, not pretence or double talk; the one with inner discernment is not swept along; the servant offers mind and body with haumai set aside; it all comes by grace.
- **Reason:** 'No perfect accent' is a real, kindly observed delay ('You decide to wait until your Punjabi sounds like the leader’s, though beginners are welcome'), and 'Sit in and ask about a word' is a credible next step. The shabad's specific challenge to pakhand and double talk is untouched, and the other questions are lookups ('Man appears in both lines of the pause').
- **Rewrite direction:** Keep the delay-disguised-as-readiness seed and add the pakhand edge: e.g. a young adult who postpones joining until they can 'do it properly' while posting as if they already do; teen who waits to start nitnem until they can read Gurmukhi fluently; adult who keeps 'getting ready' to start. Insight: the store is already full; the mind's delay is the obstacle; love, not performance. Caution: never shame diaspora learners or accents; aalas is not a moral verdict; grace, not effort alone.
- **Worth preserving:** The accent scene and decision. Misconception 'When something is always available, I will surely use it.' Child library card shown to everyone while your little sister still has no story.

### group.1V7 · Ang 29 · Guru Amardas Ji · 15 occurrences · prior siree.40

#### siree.40 · “The night bus” · **revise** (severity 4, swap partial)

- **Currently tests:** Finding five minutes on the night bus to keep remembrance going after a schedule change, and locating dukheea and anadin.
- **Passage offers:** The Name is an ocean of peace, yet the world is in pain through divided love (doojai bhaae); in the Guru's shelter, continual remembrance brings peace. Without the Word the stain of haumai and craving stays; caught in a passing game one reaches neither shore.
- **Reason:** The scene is concrete but generic habit advice ('Recall Naam on the ride home') that would survive any verse about constancy, and it repeats the night-bus setting used elsewhere. The best material is Q4's friend ('I felt calmer singing but I still miss home. Was that a waste?') and the misconception 'Peace must mean that nothing painful ever happens.'
- **Rewrite direction:** Build on divided love: someone pulled between two loyalties or two jobs whose attention is split (doojai bhaae as felt experience), finding the Guru's shelter as the place where both can be held. Keep Q4's homesick friend as the transfer. Child: tears beside a wide sea. Caution: 'world in pain' is not a judgement on those who suffer; no promise that remembrance removes pain; rebirth language not a threat. Avoid the bus setting.
- **Worth preserving:** Q4 and its answer 'Shall we sing a song from home?'. Misconception 'Peace must mean that nothing painful ever happens.' Child drawing 'Tears by a wide sea' ('A little space for tears leaves room for a whole sea').

### group.RHL · Ang 29 · Guru Amardas Ji · 15 occurrences · prior siree.41

#### siree.41 · “A day without a bid” · **revise** (severity 3, swap partial)

- **Currently tests:** Whether detachment means giving up painting after an unsold exhibition, and locating 'bairaag anand'.
- **Passage offers:** Attachment leaves no room for detachment, and hopes fill the mind day and night; serving the Guru burns attachment while living at home, and bairaag is paired with blossoming joy. The true renunciant keeps the Name in the heart; without reverence love does not take colour.
- **Reason:** 'A day without a bid' poses a genuine misreading: 'A friend suggests giving up painting to practise detachment.' The decision 'Mix colours for a private sketch' and the misconception 'A person who lets go stops feeling glad.' fit the source's 'bairaag anand'. Q1 is a word-position check ('Which word comes right after bairaag?') and Q4 offers three equal-length kite lines.
- **Rewrite direction:** Keep the artist seed for young adults; teen: quitting a sport after not being picked 'to stop caring'; adult: deciding to stop hosting family gatherings because you get too attached to them going well. Insight: detachment loosens the grip of hopes, not the delight; joy and bairaag belong together; reverence colours love. Differentiate from siree.35 (bhekh, truth at home). Caution: do not equate udaasi with sadness or withdrawal; do not imply ambition or art is unspiritual.
- **Worth preserving:** The exhibition scene and decision. Misconception 'A person who lets go stops feeling glad.' Child paper crown: 'If you can give it back, you can’t have liked being king!' / 'I loved my royal wave!'

### group.ZVY · Ang 29–30 · Guru Amardas Ji · 15 occurrences · prior siree.42

#### siree.42 · “A difficult reference” · **revise** (severity 4, swap partial)

- **Currently tests:** Finding the words after nindaa, choosing a factual reference, and noticing that the word mere points the pause at the speaker’s own mind.
- **Passage offers:** The goods we seek are already in the house. The rahau ties slander to my own self-importance, tells my mind to give up both, and turns that attention towards remembrance. The close says one Giver gives as the One pleases, which undercuts comparison.
- **Reason:** The young scene “You want to be honest without settling a score” is one of the few deferred scenes that shows a recognisable state of mind. The reading “Mere man invites a look at my own motive” is on target. Three of the four scored items are word hunts, though: “Read the first line at the pause. What comes after nindaa?” and the recall “Which little word goes with man?”. The decision (“They missed two agreed dates.”) is reporting advice that would survive with any quotation.
- **Rewrite direction:** Keep a request to describe someone who let you down. Make the lesson about the link between nindaa and haumai: the quiet pleasure of being the reliable one while describing another person’s failure. Turn to remembrance before speaking. Bring in the opening line (what I seek is already within) and the closing line (one Giver) so that comparison loses its footing. Caution: reporting harm or asking for help is not nindaa. Do not equate honest accounts with slander.
- **Worth preserving:** The child scene “He says telling a teacher would be nindaa” and the matching misconception “Asking for help about someone’s behaviour is always speaking ill of them”. The insight that mere man addresses my own mind first.

### group.WBF · Ang 30 · Guru Amardas Ji · 15 occurrences · prior siree.43

#### siree.43 · “Three open tabs” · **revise** (severity 5, swap fail)

- **Currently tests:** Matching the near-identical place words at the ends of two lines, choosing a fixed requirement for a rental search, and picturing the crow.
- **Passage offers:** The racing mind (man dhaavat) stills only when the One looks with kindness (nadar). Effort alone does not settle it. Without the Guru the mind circles like a crow round an empty house with nowhere to land. The rahau offers Naam as the treasure and the resting place. Even loud recitation can serve greed.
- **Reason:** “Three open tabs” turns the crow circling an empty house into a rental comparison (“One is cheap, one is close, one has a view.”). The decision “What must work in every room?” is house-hunting advice that would survive with any quotation. The notice question relies on matching endings: “Look for almost the same word at the end of both lines.” A learner who has hidden Gurmukhi and Roman cannot use that clue.
- **Rewrite direction:** Build on the adult seed. During paath the mind wanders to bills and the garden, and the urge is to restart in frustration or give up. Teach that stillness comes through nadar and the Shabad, not force, and that Naam is a place to rest. Use the crow to recognise wandering without judging it. Young: hopping between feeds late at night, looking for something that settles. Caution: no penalty or restart rule. Treat the cycle-of-births imagery without fear.
- **Worth preserving:** The adult scene “During paath your mind travels from the bills to the garden to an old promise” and its reading “recognise wandering without writing our own penalty into the shabad”. The child’s silent paper-crow mime.

### group.1E8 · Ang 30 · Guru Amardas Ji · 15 occurrences · prior siree.44

#### siree.44 · “Two dictionary cards” · **revise** (severity 5, swap fail)

- **Currently tests:** Telling apart two uses of rahaau (the verb ‘abide’ and the pause marker) by the word or number before each, and making dictionary cards.
- **Passage offers:** Maya’s three qualities bind, and the Gurmukh reaches a fourth state. The rahau asks us to remain in truth, and the very next line says truth is something to practise (saacho saach kamaavanaa), not only to know. Next come leaving self to follow those who recognise Naam, and “your peace matches how you know your Guru”. Love leaves no room for doubt. One light in two forms.
- **Reason:** The brief’s diagnosis is confirmed. The scene is “You are making vocabulary cards. Your dictionary gives both staying and pausing for rahaau.” Every scored item is language mechanics: “Which one has a number just before it?” and, in the recall, “Which word in the next line adds the idea of practice?” (answer “Kamaavanaa”). The one spiritual insight, that abiding in truth is lived, shrinks to a word label. The child’s “two stickers” and the teen’s “subtitle puzzle” reskin the same task. Only the adult decision “Where might truth guide a decision today?” points towards practice.
- **Rewrite direction:** Make the tension knowing truth versus staying in it. Someone fluent in explaining truthfulness (they have prepared a talk, or know every meaning) faces a moment where an honest answer costs them, and wants to move quickly past the uncomfortable truth. The rahau says stay. Remain with truth and practise it (saacho saach kamaavanaa) with the Guru’s guidance, leaving self (aap chhodd) to follow those who live it. Child: owning up when it would be easier to talk about honesty. Adult: someone who teaches meanings meets a small family untruth. Move the distinction between rahaau as a word and as a marker into optional glossary help. Caution: no promise of peace as a reward, no moralising, and keep “one light, two forms” as context.
- **Worth preserving:** The adult decision “Where might truth guide a decision today?” and its feedback “This lets a repeated word invite a change in conduct.” The rahaau word/marker distinction, as optional glossary material only.

### group.5LB · Ang 31 · Guru Amardas Ji · 15 occurrences · prior siree.45

#### siree.45 · “The perfect desk” · **revise** (severity 4, swap partial)

- **Currently tests:** Noticing the puzzle of drowning without water, comparing na chetahee with visar na jaaee, and choosing to sit with a line instead of shopping for furniture.
- **Passage offers:** We leave nectar for poison and serve what is foreign to us, then drown where there is no water, overwhelmed by what is not even there. The rahau says that when the Shabad dwells within, the One is not forgotten. The body is Maya’s puppet with ego inside it. Serving the Guru brings peace and light meets light.
- **Reason:** “The perfect desk” (“comparing lamps, shelves and cushions. The corner itself is still empty.”) is a recognisable form of procrastination. The answer “Sit with one line of the shabad.” is the only devotional option and the longest. The notice and the recall are word hunts: “Look for the words before antar vasai.”
- **Rewrite direction:** Centre drowning without water. A person is swamped by a worry that has not happened, or a host is so absorbed in running a gathering that the reading they came for passes them by (the adult seed). The rahau’s refuge, and the Shabad within, keep the One remembered. Use the puzzle as an image, not a word hunt. Caution: treat births and lost honour without fear, and do not belittle hosting or seva.
- **Worth preserving:** The adult scene “The full hall” and its reading “We can value the work of hosting and still ask how the hosts can listen.” The child’s friend waiting at the door with skipping ropes.

### group.GXW · Ang 31 · Guru Amardas Ji · 15 occurrences · prior siree.46

#### siree.46 · “A wedding reading” · **revise** (severity 4, swap partial)

- **Currently tests:** Finding ‘walking humbly’ next to speaking sweetly, recasting a sexist reading as a question for everyone, and naming who appears at the pause.
- **Passage offers:** Self-willed deeds are like the ornaments of a bride whose husband never comes: adornment without love. The Gurmukh bride holds the Beloved within, speaks sweetly and walks humbly (mitthaa boleh niv chaleh). The rahau asks for one-pointed remembrance in sangat. Walking in the Guru’s will ends inner sorrow.
- **Reason:** The young scene, in which a guest claims “the poem tells wives to keep their voices down. Your cousin looks uncomfortable.”, spends the lesson rebutting a misreading instead of meeting the image. The questions are word hunts: “Find what comes right after mitthaa boleh.” The adult story is the strongest. “You thank a new member warmly for an objection and move straight to a vote.” is sweet speech without humility, the shabad’s ornament without love.
- **Rewrite direction:** Build on the adult story. Courteous outward forms (the ornaments) can lack inward bowing: a polite thank-you that closes a conversation, or a gift dressed up while the person is ignored. Make mitthaa boleh niv chaleh a lived test: does my gentle tone leave room to be changed? Ground it in sangat and one-pointed remembrance. Keep the bride as the soul of every reader. Caution: say plainly that the image sets no rule for wives or for dress.
- **Worth preserving:** The adult scene about thanking an objector and moving to a vote. The misconception “The contrast is about how a bride ought to dress.” The child’s lopsided tower: telling the truth kindly while the child stays the builder.

### group.7YR · Ang 31–32 · Guru Amardas Ji · 15 occurrences · prior siree.47

#### siree.47 · “A bold promise” · **revise** (severity 4, swap partial)

- **Currently tests:** Noticing that gur bin becomes bin gur, spotting that a poster added a timetable, and recalling the phrase bin sabadai.
- **Passage offers:** Devotion cannot be produced by wanting it. Even everyone’s longing needs the Guru. Divided love keeps the bride wandering and sleepless. The voice that keeps saying “I, I” (hau hau) wanders while its wealth stays behind. The Guru reveals the real wealth of Naam. The colour, once given, does not fade.
- **Reason:** The young scene, “A speaker at a campus stall promises devotion in a weekend if you follow every instruction.”, is a sharp, real caution. The questions are mechanical, though: “What happens to the pair gur bin in the second line?” (answer “The words turn around.”). The recall is a phrase lookup: “Which related phrase after the pause points to the Guru’s Word?”
- **Rewrite direction:** Make the tension wanting devotion and trying to manufacture it by willpower: a streak, a regime, my discipline (hau hau). The result is restlessness and the pride of the streak. The rahau says longing alone does not create bhagati; guidance through the Shabad does. Keep the campus-stall caution as a second beat: in Sikh understanding the Guru is Gurbani and the Shabad, not a stranger demanding obedience. Caution: no fear about 84 lakh births.
- **Worth preserving:** The campus-stall caution and the answer “A guaranteed timetable” with the feedback “No weekend or deadline appears in either line.” The misconception “If I want something deeply enough, I need no guidance.” The adult seed of a growing group that wants a deeper connection.

### group.DDU · Ang 32 · Guru Amardas Ji · 15 occurrences · prior siree.48

#### siree.48 · “A form in one language” · **revise** (severity 4, swap fail)

- **Currently tests:** Finding where sev returns as aape sev karaae, testing a volunteer sign-up for Punjabi speakers, and looking up a name for the One.
- **Passage offers:** Devotion is possible by grace. After the rahau’s searching question about a life without devotion comes the turn: the One alone makes service possible and gives honour (aape sev karaae). Attachment to family cannot travel with us. Hari is the friend who stays to the end. Talking ourselves into humility does not remove ego without the Guru.
- **Reason:** “A form in one language” turns the shabad into an accessibility audit. The answer “Try both steps together in Punjabi.” ties for longest and would survive with any text. The notice and recall are word hunts (“Find sev at the pause.”). The adult story is genuinely strong: “The question at the pause stings. You wonder if those months were wasted.” It handles the harsh rahau without passing a verdict on anyone’s worth.
- **Rewrite direction:** Rebuild from the adult story. The rahau’s question lands on someone who cannot do their usual seva (injury, caring duties, a new baby, exams) or who keeps score of other people’s seva. The turn to aape sev karaae means service is itself a gift the One enables, so neither missed hours nor counted hours measure a life. Caution: never say a person’s life is wasted. Attachment (moh) is not family, so do not imply family must be abandoned. Do not rank seva.
- **Worth preserving:** The adult scene “The empty Saturdays” and its reading “The ability to serve is itself a gift. A list of missed Saturdays cannot measure a life.” The misconception “I can judge someone’s devotion by counting their hours of service.”

### group.08G · Ang 32 · Guru Amardas Ji · 15 occurrences · prior siree.49

#### siree.49 · “Returning after years” · **revise** (severity 4, swap partial)

- **Currently tests:** Locating where the Shabad dwells, choosing how to rejoin a group without explaining, and finding grace at the start of the homecoming line.
- **Passage offers:** Service ends pride, and the Word within purifies. Then grace: in kindness the One came home and met me. The One does all that is done. The Guru gathers those long separated (chiree vichhune melian). As ego leaves, the fearless, formless Name fills the heart.
- **Reason:** “Returning after years” is a vivid, recognisable seed: “Someone asks why you took so long. You had hoped to sit and listen before explaining anything.” The reading ties it to grace (“a beginning without an account of every year away”). The questions are location hunts, though (“where does the pause locate the Guru’s Shabad?”), and the transfer about a sister far away drifts. The adult “A date in the diary” rightly refuses to turn the homecoming into a promise of family reunion.
- **Rewrite direction:** Keep and deepen the seed. Someone returns to sangat or to Gurbani after a long gap, carrying shame and the urge to justify every year. They meet the shabad’s picture of the One coming home in kindness and the Guru gathering those long separated. The return is received, not earned by explanation. Decisions: how to re-enter, how to answer an intrusive question kindly, how to avoid over-explaining. Caution: “jo kichh karanaa su kar rahiaa” is not fatalism. Make no promise about human reunions and do not shame absence.
- **Worth preserving:** The young scene and its reading. The adult caution “The passage sets no deadline for relatives and cannot speak for either sibling.” The misconception “The image of meeting again gives a date for a family reunion.”

### group.CQG · Ang 32–33 · Guru Amardas Ji · 15 occurrences · prior siree.50

#### siree.50 · “A review before opening” · **revise** (severity 4, swap partial)

- **Currently tests:** Pairing tasting with flavour, writing a café quote that stays within your experience, and noticing that the Giver holds the gift.
- **Passage offers:** Words alone do not reach the boundless One; ego must go. Only those who taste know the flavour. Naam is nectar beyond words, and we receive it only when the Giver gives. Acts without understanding miss life’s worth.
- **Reason:** “A review before opening” (“You wrote the menu and know every ingredient.”) is an artefact task, and the correct quote “I enjoyed writing about the spices.” is the longest. It still holds the best transfer in the batch: the recall “A page lists every spice in a dish. What is still missing from the image used for Naam?” and the connect “Someone says, ‘I tasted it, so I earned it.’”, which makes tasting a gift too.
- **Rewrite direction:** Make the tension describing versus tasting. Someone who explains Gurbani fluently is asked what it is actually like, or realises they have never sat with it themselves. The adult seed is ideal: “Today he moves a chair next to yours and waits.” Invite without promising a feeling, and include aape dee ta paaeeai (we receive only when the One gives). Caution: do not disparage other people’s rituals; the line about acts without understanding addresses my own practice. Promise no peace.
- **Worth preserving:** The adult “A place beside you” and its contrast between “Sit with me and you’ll feel my peace.” and “Shall we listen to one verse together?”. The spice-list recall, the earned-it connect question, the misconception “A perfect description gives me the whole experience.” and the child’s orange slice.

### group.4NY · Ang 33 · Guru Amardas Ji · 15 occurrences · prior siree.51

#### siree.51 · “Hours on the poster” · **revise** (severity 4, swap partial)

- **Currently tests:** Noticing that “the pull of ‘me’” survives hard practice, replying to client feedback without promising unpaid work, and naming what carries us across.
- **Passage offers:** Severe austerity and spiritual rites can leave ego intact. Through the Shabad we die to ego while living. A learned reader can still be bound by attachment. The mind is very strong and gives way to no technique. The Word clears ego.
- **Reason:** “Hours on the poster” (“Your first design job took twelve hours.”) is a decent picture of ego inside effort. The decision “Where are they viewing the date?” is client-service advice about fixes and fees. The adult “The quiet handover” is the real seed: “Part of you likes being the one he always relies on.” That is ego hiding inside devoted service.
- **Rewrite direction:** Centre ego that survives hard discipline or service. Adult: a carer resists sharing visits because being needed has become who they are. Young: someone proud of a fasting, early-rising or long-paath streak. The mind (at sabal) yields to no technique, and the refuge is the Guru and the Shabad. Caution: do not dismiss discipline. Read bahutee dee sajaae as suffering, not punishment, and pass no verdict on the carer.
- **Worth preserving:** The adult “The quiet handover”. The misconception “A harder task always makes me humbler.” The transfer contrasting “Who stayed longer” with “Who cared more”. The child’s napkins.

### group.L0F · Ang 33–34 · Guru Amardas Ji · 15 occurrences · prior siree.52

#### siree.52 · “Whose idea was it?” · **revise** (severity 4, swap partial)

- **Currently tests:** Naming who lives ‘within you’, correcting a slide’s credit, and pairing two reminders from the pause.
- **Passage offers:** Hari dwells within, yet the next lines say ego and anger arise within too, so an inner certainty is not automatically divine. Give up duality, love truth and hear it in the Word. Ego binds to coming and going. Accepting the Word removes self.
- **Reason:** The misconception “If Hari lives within, my first impulse must be right.” is among the sharpest in the deferred set. The young plot “A slide credits your project partner for an idea you developed together.” repeats japji.mool’s stolen-credit story, and the questions are word hunts (“Look at the word just before ‘dwells’.”). The adult “An empty chair”, where the family answers for Mum while she chooses seeds next door, is a strong, original seed.
- **Rewrite direction:** Build on the misconception. A person is certain their gut feeling is what Waheguru wants: an angry text, or deciding for an elder. Within also holds ego and anger, so the call is to drop duality and test the impulse against the Guru’s Shabad and service. Use the adult story of Mum and her garden. Avoid the credit-theft plot, which japji.mool already uses. Caution: treat the daragah judgement imagery without threat.
- **Worth preserving:** The misconception. The adult “An empty chair”. The child’s blue chalk and its answer “Have you seen my blue chalk?”, which checks an assumption.

### group.BQ8 · Ang 34 · Guru Amardas Ji · 23 occurrences · prior siree.53

#### siree.53 · “A useful footnote” · **revise** (severity 5, swap fail)

- **Currently tests:** Noticing that the One was already at home, relabelling a survey chart, and using the backs of paper sheets.
- **Passage offers:** Pride hid the One who was already at home, and the world tired of begging elsewhere. The rahau says see Hari always present. Praising truth becomes truthful work (sachee kaar kamaavanee). Love of truth stills frantic pursuits. Bathing and giving with a divided heart leave us troubled.
- **Reason:** “A useful footnote” (“The graph says ‘All residents’, but only people with internet access could reply.”) is a data-labelling task. The transfer “We reuse every sheet.” is a poster puzzle. Yet the misconception “My words of praise and how I do my work belong in separate places.” and the recall feedback “‘Always’ includes the ordinary moments after the singing ends.” name exactly what the shabad offers.
- **Rewrite direction:** Make the tension praise in sangat versus conduct when no one is watching, because the One is present always (sadaa hadoor). The child scene is a good model: a ring of paint left under a cup’s rim after everyone has gone outside. Young: cutting a corner on a shift straight after kirtan. Adult: the centre’s ‘Come any time’ notice. Seeing the One present makes truth part of the task. Caution: presence, not surveillance or fear, and no scorn for bathing or giving.
- **Worth preserving:** The misconception and the recall feedback about ordinary moments. The child sink scene (“One blue cup still has a thick ring of paint under its rim.”). The adult “Come any time” notice.

### group.ES9 · Ang 34–35 · Guru Amardas Ji · 19 occurrences · prior siree.54

#### siree.54 · “Before the lease ends” · **revise** (severity 4, swap partial)

- **Currently tests:** Naming the field and the crane, squeezing in a music lesson before moving house, treating the crane as one reading of age, and the guest who leaves empty-handed.
- **Passage offers:** It opens with “whom shall I serve, what shall I repeat? I will ask the Guru,” and with accepting the Guru’s will. The rahau carries urgency: be awake and guard your own field before the crane (often read as old age) lands. The wakeful are saved and the sleepers robbed. Life passes like a dream. A guest in an empty house leaves as they came.
- **Reason:** “Before the lease ends” (“Between shifts you have one overlapping evening left.”) reduces the crane and the field to scheduling a flatmate’s music lesson. The notice and recall are picture lookups (“Which two things appear in the very next picture?”). It handles interpretation well: the transfer contrasts the dictionary claim “Koonj is a name for old age.” with “This crane can suggest old age.”
- **Rewrite direction:** Keep the urgency contemplative and free of fear. The field is one’s own attention and life; the crane is time. Young: someone postponing remembrance to a later, quieter season (after exams, after the move). Adult: noticing a parent’s ageing or one’s own health, and choosing daily wakefulness (anadin jaag) over a one-off resolution. Include the opening question “kis hau sevee”: confusion about whom to follow, answered by asking the Guru. Caution: no shame from “kiaa muhu desee”, and jaag is not a rule about sleep.
- **Worth preserving:** The phrasing “One reading sees the arriving crane as age.” The transfer separating word from reading. The misconception “Staying awake in the shabad is a rule about sleep.” The adult story of the aunt’s old photograph (“She has ten minutes now”). The child’s sprouts.

### group.YW5 · Ang 35 · Guru Amardas Ji · 19 occurrences · prior siree.55

#### siree.55 · “The rotating roster” · **revise** (severity 3, swap partial)

- **Currently tests:** Seeing that choosing the right time uses up the time, picking a reminder cue for a rotating roster, and following the seed to the crop.
- **Passage offers:** “If we keep weighing the right time, when will devotion happen?” What devotion is it that forgets the Beloved even for a moment? No breath is wasted. True devotion is Hari dwelling within. Sow the Name gently (sahaje), and grace makes remembrance possible.
- **Reason:** This is the closest fit in the batch. “This month your shifts alternate between early starts and late finishes.” enacts the opening line “je velaa vakhat veechaareeai”, and the misconception “Missing my usual time means the day is lost.” is precise. The decision “Use the first meal at home as a cue.” is habit-hacking and the longest option. The notice and recall are word puzzles (“Velaa comes twice.”).
- **Rewrite direction:** Keep the seed and deepen it past scheduling to the rahau: true devotion is Hari dwelling within, not owning the perfect time slot. Bring in “eik til piaaraa visarai” (forgetting even for a moment) gently, along with sowing and growing in sahaj and the gift of grace. The adult story of a child knocking mid-paath is excellent. Caution: set no rule about restarting a paath. Grace is not a technique.
- **Worth preserving:** The young roster scene. The adult “A knock in the middle” and its reading “This reading does not settle a family’s practice about restarting a paath.” The child’s Grandpa shelling peas. The misconception.

### group.P3F · Ang 35–36 · Guru Amardas Ji · 19 occurrences · prior siree.56

#### siree.56 · “Ten minutes late” · **revise** (severity 3, swap partial)

- **Currently tests:** Saying who carries the stain, separating a true excuse from a planning failure, and noticing that the One sees and hears all.
- **Passage offers:** Reflecting on the Word awakens reverence. Ego is grime the mind carries with it (bhar naal), and the pure One restores through the Shabad. The One sees and hears everything, so how could anything be denied? Self-will cannot see.
- **Reason:** “Ten minutes late” (“The trains did run late. You also chose a train that was due to arrive ten minutes after the start.”) is a precise, recognisable self-deception: a true excuse that shields pride. The hat transfer (“You told a friend, ‘The wind blew your hat away.’ You had left it outside.”) is genuinely good. The notice is a lookup of who carries what, and the recall answer is “Through the Shabad”.
- **Rewrite direction:** Keep the self-serving true excuse. Anchor it in haumai mail bhar naal: the stain travels with me, not with the trains. The Shabad restores rather than shames. The One who sees all is an invitation to stop managing my image, not surveillance. Caution: “the One sees all” is not a threat, and poorab likhiaa and paapo paap are not fatalism or a verdict on anyone.
- **Worth preserving:** The young scene. The hat transfer. The child who blames the brother for the falling tower. The adult note “No replies. Consent unclear.” The misconception “If my account sounds convincing I must have seen the whole truth.”

### group.JVY · Ang 36 · Guru Amardas Ji · 15 occurrences · prior siree.57

#### siree.57 · “The fridge door” · **revise** (severity 4, swap partial)

- **Currently tests:** Finding the name given to Hari after the pause (the one Giver), settling shared bills without scoring thanks, and seeing where peace comes and where it is missing.
- **Passage offers:** Ego is a painful illness. Settle in your own home. The one Giver gives as the One pleases. “Haumai sabhaa ganat hai”: ego is all reckoning, and reckoning brings no peace. Life and body belong to the One who sustains them.
- **Reason:** “The fridge door” contains a precise seed, “Beside it you have also been noting who thanked you.”, but buries it in a shared-bills dispute; the decision “Check receipts against shares.” is admin. Q3’s “In praise, then lost in keeping score” captures the shabad’s contrast, and the transfer “Who owes me a meal in return” is a clean test.
- **Rewrite direction:** Centre the secret ledger of thanks and favours (ganat) as ego’s restlessness, set against praise of the one Giver and dwelling at home within. The adult story is a strong seed: “You catch yourself adding up years of favours to prove a cousin should take over.” Use the child’s silver pencil too. Caution: legitimate records and agreements are not ego (keep the misconception), and treat the death-realm imagery without fear. It overlaps japji.33’s gift-and-debt theme, so make the story different.
- **Worth preserving:** The thanks-ledger detail. The misconception “Every list I keep must be an example of ego.” The transfer about who owes a meal. The adult answer “I need Sunday off. Are you free?” The child’s silver pencil.

### group.67N · Ang 36 · Guru Amardas Ji · 19 occurrences · prior siree.58

#### siree.58 · “A month of practice” · **revise** (severity 4, swap partial)

- **Currently tests:** Naming what takes on colour (the mind), choosing a practice with no deadline for joy, tasting nectar, and receiving by grace.
- **Passage offers:** Lasting joy belongs to those whose support is Naam, and devotion is a treasure given by grace. The rahau invites the mind to sing. True devotion dyes the mind deep red, beyond words, and the tongue tastes nectar. The world is anxious and sleeps through life’s night. The One gives understanding.
- **Reason:** “A month of practice” (“promises you will feel lasting joy by the end”) is faithful to grace in refusing a promised feeling: “That gives each evening its own deadline for a feeling.” The questions are lookups, though (“what takes on colour?”, answer “The mind”), and the red-heart transfer is an art task.
- **Rewrite direction:** Make the tension singing that feels dry or awkward, which I measure by how I feel. The shabad says sing because you are invited; the colour comes by grace through the Guru and is beyond description. The adult seed, a guest who cannot explain what moved them, is fine: make room for silence. Caution: promise no joy, and pass no verdict from “eik aape aap khuaaeian” about who is lost.
- **Worth preserving:** The misconception “I should be able to tell how much devotion a singer feels by listening to their voice.” The decision feedback about deadlines for joy. The adult answer “Shall we hear those two lines again?”

### group.DQW · Ang 36–37 · Guru Amardas Ji · 19 occurrences · prior siree.59

#### siree.59 · “A line on a flyer” · **revise** (severity 4, swap partial)

- **Currently tests:** Finding two searches with a word for tiredness, correcting a flyer that misuses a line, and naming what the speaker hoped friends could do.
- **Passage offers:** The virtuous bride leaves craving. Without the Guru none find it. Walk in the Guru’s will and dwell at home within. The closing confession: “I grew tired of making many friends, hoping someone would end my pain; meeting the Beloved through the Word, my pain ended.” Truth is capital, and those truly united do not separate.
- **Reason:** “A line on a flyer” turns the speaker’s tender confession into a copy-editing task (“Which replacement keeps her voice and the turn in her story?”), and the answer is the longest option. Its misconception, “The last stanza says that asking a friend for comfort is a mistake.”, and the transfer “I’ll help you pack the books.” guard against a harmful reading.
- **Rewrite direction:** Centre the confession. Someone in grief or loneliness texts friend after friend late at night; each conversation helps a little but none reaches the ache. The speaker found relief in meeting the Beloved through the Word. That is her account, not a rule against friends, family or professional help. The adult (a widowed neighbour who cried at your last visit) and child (a new bus seat) seeds are strong. Caution: never discourage seeking support or promise that pain lifts.
- **Worth preserving:** The misconception. The child’s new bus. The adult feedback “That would make a smile the price of company.” The packing-books transfer.

### group.A04 · Ang 37 · Guru Amardas Ji · 19 occurrences · prior siree.60

#### siree.60 · “A directory in July” · **revise** (severity 5, swap fail)

- **Currently tests:** Seeing that the Creator both makes and watches over creation, handing over a class directory, reading saar karee as caring, and naming mind and body.
- **Passage offers:** The Creator who makes also tends (soee saar karee) and is not distant. Understanding is given. Accepting the Guru’s will (rajaae) cools mind and body. Hukam dwells in every heart. Gather virtues and wash away faults. The One gives union without separation.
- **Reason:** “A directory in July” (“In July several teachers will move rooms and you will be working in another town.”) and the drinking-fountain transfer turn care for creation into maintaining documents. The decision “Show them how to update a room entry.” is a handover checklist. The one valuable line is the misconception “The Creator makes the world, then just watches from a distance.”
- **Rewrite direction:** Make the tension letting go of control. Someone who made or raised something they care about (a garden, a child leaving home, a project handed over) cannot keep tending all of it. The Maker also tends. Accepting rajaae cools the mind while one still does one’s part. The adult harvest seed (taking the tools from slower hands) works for gathering virtues. Caution: accepting the will is not passivity or fatalism. Do not claim why particular events happen.
- **Worth preserving:** The misconception. Q3’s reading of dekhai as care (“Saar karee, takes care”). The adult answer “Give each person time to finish a row.” The child’s paper bridge.

### group.MWJ · Ang 37–38 · Guru Amardas Ji · 19 occurrences · prior siree.61

#### siree.61 · “Taking the chair” · **revise** (severity 4, swap partial)

- **Currently tests:** Finding the two words that name the Beloved, asking a first-time chair how she drew people in, and naming what the speaker asks of her friends.
- **Passage offers:** The bride walks carelessly, caught in desire. She bows to friends who recognised the Beloved and asks to become like them in sangat. Falsehood has robbed her; pride and craving burn. “Come, friends, unite me with my Beloved.” By grace, with ego gone, the Beloved is found at home.
- **Reason:** “Taking the chair” (“A first-time chair draws in two people who rarely speak. You are about to give feedback when you realise you want to learn how they did it.”) is a credible humility moment that matches the speaker bowing to her friends. The misconception “The bride is someone else to correct. I have no part in her story.” is excellent. The shabad’s charge of falsehood (koorr mutthee) is missing, and the questions are lookups.
- **Rewrite direction:** Keep the movement from admiring to asking, and add what robs: a pretence or falsehood (performing more devotion than I have, or swaggering carelessly). Then the humility to ask those who know: “come, friends.” Young: someone leading a youth group who privately feels lost asks a quieter member how they pray. Caution: the bride is every soul, and “how will you show your face” must carry no shame.
- **Worth preserving:** The misconception. The young chair scene. The child answer “Can you show me that corner?” The adult answer “How did you know it was time to wait?”

### group.6TA · Ang 38 · Guru Amardas Ji · 15 occurrences · prior siree.62

#### siree.62 · “The open door” · **revise** (severity 5, swap fail)

- **Currently tests:** Spotting the repeated word sabad, pairing a line about a door with a line about the mind, and naming where Hari is found (at home).
- **Passage offers:** “Some enjoy their Beloved; at whose door shall I ask?” This is longing sharpened by comparison with others who seem close. The One made all and watches all, so who is near and who far? The Beloved is beside us and found in our own home. The Word is the adornment. Honour those who praise.
- **Reason:** “The open door” (“One asks why a person so eager to meet the Beloved does not simply knock on the next door.”) is a meta task about guiding a class. All four questions are line or word lookups (“Which word appears twice as we learn what makes the brides beautiful?”), and the transfer is about decorative page borders.
- **Rewrite direction:** Make the tension watching others who seem close to Waheguru (in tears at kirtan, confident at amrit vela) and feeling shut out, then going from door to door: a new gurdwara, a new teacher, a new app. The shabad says walk in the Guru’s way; the Beloved is in your own home, and the Word is the adornment. Focus on my envy and search, not on judging another, so it does not overlap japji.3.voices. Caution: do not rank devotion, and adornment is no dress rule.
- **Worth preserving:** The misconception “A line about adornment gives me a rule for judging what someone wears.” The adult album caption “She asked what a line might change today.” (memory versus inference).

### group.54A · Ang 38–39 · Guru Amardas Ji · 19 occurrences · prior siree.63

#### siree.63 · “A seat at the front” · **revise** (severity 4, swap partial)

- **Currently tests:** Putting Dharam Rai’s two roles in order (judging, then serving), questioning an expected front seat, and saying who ‘they’ are.
- **Passage offers:** Everything is within the One’s reach, and forgiveness brings peace. Dharam Rai is charged with true justice, yet serves those who remember the One. The mind sheds its own faults, attachment and pride. Empty talk misses the Word. We speak as the One prompts us to speak.
- **Reason:** “A seat at the front” (“You catch yourself thinking the new volunteers should sit behind you.”) is a credible moment of pride, and “When did a thank you become a rank?” is the best-phrased decision in the batch. It is also the only introspective option; the others count hours and seats. The notice is a word-order hunt (“Find Dharam Rai twice”), and the gift-versus-rank theme overlaps japji.33.
- **Rewrite direction:** Use the reversal, in which even the divine judge serves those absorbed in Naam, to unsettle the expectation that service earns status, and show the mind letting go of its own pride. Add kathanee badanee (fine talk without the Word). The adult review-panel seed (authority that serves) works. Do not repeat japji.33’s gift-creates-rank plot. Caution: Dharam Rai is imagery of accountability, not a threat, and make no claim about who is judged.
- **Worth preserving:** The decision wording. The misconception “A person others serve has a reason to feel superior.” The child referee carrying cones. The adult panel walkthrough.

### group.48G · Ang 39 · Guru Amardas Ji · 19 occurrences · prior siree.64

#### siree.64 · “Three little words” · **revise** (severity 4, swap partial)

- **Currently tests:** Naming the stain left after a hundred baths, questioning a team’s “We did it!”, saying who is forgotten (the Doer), and pairing mind with tongue.
- **Passage offers:** Ego’s dirt is not washed away by a hundred pilgrim baths, by rituals or by reading. Repetition without the Guru’s refuge tires us. The Guru’s wisdom is a lamp in the dark. “Ham keea ham karahage” (we did, we will do) forgets the Doer. At the close, mind and tongue are steeped together in praise.
- **Reason:** “Three little words” anchors on the boast (“someone quotes a line from this shabad and asks whether saying ‘we’ is itself wrong”), and the decision “Are we claiming all the credit?” is reasonable. The notice and recall are lookups; the recall options are three equal-length labels (“The wise”, “The mind”, “The lamp”). The adult story handles a sensitive point well, examining tired repetition “without deciding another family’s practice.”
- **Rewrite direction:** Make the tension efforts to clean myself up (more paath, more fasting, more reading) while the boast “I did it, I will do it” grows. Offer the Guru’s refuge and the lamp. A team can celebrate shared effort and still remember the Doer. Caution: make no universal rule against pilgrimage, ritual or reading, and do not suggest repeating Hari’s name is wrong.
- **Worth preserving:** The adult “The same refrain” and its answer “Where is my mind as my tongue sings?” The misconception “Repeating a good action more often must always make me less proud.” The child’s cleanest apron.

### group.N1W · Ang 39–40 · Guru Ramdas Ji · 15 occurrences · prior siree.65 + siree.65.dye

#### siree.65 · “The group joins in” · **combine** with siree.65.dye (severity 5, swap fail)

- **Currently tests:** Naming mind and body in the longing, choosing a performance cue at the word ham, and the order friends then Guru; the Satguru gives Naam.
- **Passage offers:** Longing (birahu) aches in mind and body. The speaker asks friends how to meet the One, then turns to the Guru as the only refuge, confessing they do not know. The Guru gives Naam. Stubborn effort (manahatth) and a thousand clevernesses fail. The One is everyone’s hope. The shabad ends in ardaas: lift us out of the poisoned sea.
- **Reason:** “The group joins in” (“One reader wants the group to join in exactly where ‘I’ first gives way to ‘we’.”) is a staging task, and the decision “At ham in the appeal for mercy” is purely a word cue. The adult “Sitting with a question” is the live seed. It notices “an urge to give them the precise steps that worked for you” and contrasts “Follow my reading and you’ll find it.” with “Shall we read the prayer together?”.
- **Rewrite direction:** Write one lesson for the whole shabad: a longing that tries to force the meeting through stubbornness and clever methods, then turns to asking, first friends and then the Guru, in ardaas. Young: someone has tried every technique to feel close and feels further away, and a friend asks for ‘the steps’. Caution: promise no meeting. Friends can accompany but cannot deliver. “Jo beejai khaavai soe” is not karmic punishment.
- **Worth preserving:** The adult scene and decision. The misconception “Asking the friends means the friends themselves can arrange the meeting.” The child’s face in the window (longing felt in mind and body).

#### siree.65.dye · “A question for the tutor” · **combine** with siree.65 (severity 5, swap fail)

- **Currently tests:** Naming what is counted in thousands (clevernesses), asking a tutor a ‘why’ question, saying what happens to colour on an unprepared mind, and naming the final ardaas.
- **Passage offers:** No one has found the One through stubborn will (manahatth); all tire of their methods. A thousand clevernesses leave the raw mind undyed, and deceit fails. All beings are the One’s and the One is their hope. None return empty-handed. Nanak prays to be lifted out of the poisoned sea.
- **Reason:** “A question for the tutor” turns the failure of clever effort into study technique (“Why can we take this last step?”). The image of colour that will not take on an unready mind is promising, and the adult circle drawing (“A wider circle including the first”) honours the line that all are the One’s. The best line is the take: “Listen for the change from trying to control the meeting to asking for help.”
- **Rewrite direction:** Fold this into siree.65 as the second half of the same shabad: cleverness and stubbornness do not dye the mind; the One is everyone’s hope; Nanak’s ardaas closes it. No separate lesson is needed unless the rewrite finds the line about everyone’s hope warrants a short follow-up lesson. Keep the waxy leaf for the child.
- **Worth preserving:** The child’s waxy leaf, where colour will not stay. The adult reflection “Who might we leave outside the circle if we miss the word ‘all’?” The take line. The misconception “Trying a greater number of clever methods would settle the question of meeting the One.”

### group.DPP · Ang 40 · Guru Ramdas Ji · 15 occurrences · prior siree.66

#### siree.66 · “A volunteer record” · **revise** (severity 5, swap fail)

- **Currently tests:** Naming the priceless jewel (Naam), choosing a heading that volunteer hours can support, naming the pool of amrit, and matching the sound of drirraae.
- **Passage offers:** The Name satisfies. The speaker longs for a Gurmukh friend to show the treasure. “I live by remembering”: Naam is the breath of life. The priceless jewel comes to light through service. A stanza of harsh warning follows, about missing the Guru and about cruel anger. The Guru is a pool of nectar that washes away the stains of many lives.
- **Reason:** “A volunteer record” (“A friend suggests the same chart could tell who has earned more of the jewel in the shabad.”) reduces the shabad to what a spreadsheet can show. The transfer asks “Which phrase about Naam really returns?” and is solved by sound matching (“Listen for drirhaae in both lines.”). The misconception “A jewel and a pool are prizes to collect after enough service.” is accurate and worth keeping.
- **Rewrite direction:** Centre “hau jeevaa naam dhiaae”, Naam as what one lives by, and the longing for a friend who points to it. One example is someone seeking a friend or mentor in faith. Measuring devotion in hours overlaps siree.48, so choose the friend angle here. Handle stanza 3 with care: krodh chanddaal uses a caste term, so paraphrase it as cruel anger and avoid caste language. Do not use bhaagaheen as a verdict on people, and do not use the filth imagery to shame.
- **Worth preserving:** The misconception. The child’s price tag “No price can measure it”. The decision separating hours given from depth of devotion.

### group.8WE · Ang 40 · Guru Ramdas Ji · 15 occurrences · prior siree.67 + siree.67.boat

#### siree.67 · “A line on the programme” · **combine** with siree.67.boat (severity 5, swap fail)

- **Currently tests:** Naming the word that returns with each of the first three actions (gun), placing a detail before the diamond image, and ordering contentment before thirst.
- **Passage offers:** Singing virtues with Gurmukh friends; diamond pierces diamond and the mind is dyed deep. Contentment and thirst live together in the rahau. Countless deeds cannot replace the Guru. Without good fortune the Guru is missed even though near, at home, behind a curtain of ignorance. Iron sinks beside the boat. The Guru is the ship of Naam, and boarding means walking in the Guru’s will.
- **Reason:** “A line on the programme” (“A draft goes straight from a mother to a diamond and misses a gathering in between.”) is copy-editing, and the recall asks only whom the speaker addresses (“Mother”). The fourth question’s answer “I am filled in song and long for Naam.” and the misconception “If the mind has found contentment, the next line about thirst must be a mistake.” capture a real contemplative paradox. The child “I loved it. Let’s sing again!” makes it concrete.
- **Rewrite direction:** Write one lesson for the whole shabad: fullness and thirst while singing in sangat, and the boat right beside you, near but not boarded. Boarding is walking in the Guru’s will, not piling up deeds (lakh kottee karam). Young: kirtan with friends leaves you full yet wanting more, or the gurdwara is down the road and the gutka sits on the shelf, yet you never ‘board’. Keep it contemplative and rule-free. Caution: bin bhaagaa is not a verdict on unlucky people, and the sinking iron is not a threat.
- **Worth preserving:** The misconception. The answer “I am filled in song and long for Naam.” The child’s request to sing again. The adult answer “Showing the limits of a tally of acts”.

#### siree.67.boat · “A nearby room” · **combine** with siree.67 (severity 4, swap partial)

- **Currently tests:** Locating images in order (curtain, iron, boat) and recalling which metals appear between two lines.
- **Passage offers:** Thirst for Naam drives the shabad: the Guru can be near at home yet unmet behind a curtain of doubt, iron sinks right beside the boat, and boarding the Guru’s ship means walking in the Guru’s will. Nearness is not the same as being carried.
- **Reason:** The young story is a meta reading-group task (“You remember the line about a curtain”) and the scored items are position lookups: “What picture in the next line makes that closeness hard to see?” and the recall “Which pair of metals appears between the curtain and the question about boarding?”. The child’s paper bird “next to” versus “in” the boat is the one place the real insight lands.
- **Rewrite direction:** Merge with siree.67 into one lesson whose climax is the boat stanza: the rahau’s thirst, then the shock of being beside the boat and still sinking. Seed: a teen who has sat beside a grandparent’s paath every morning for years and can recite it, but when a crisis comes reaches only for their own plans; the choice is between more proximity (another hour sitting nearby) and one concrete step of living by what is recited. Keep the bhaanai chalai answer central. Caution: bin bhaagaa and manmukh lohu are not verdicts on a person; no fear of sinking.
- **Worth preserving:** Child paper-bird near/in image; misconception “Being near a source of guidance means I already follow it.”; the correct transfer answer “Living in the Guru’s will”.

### group.0CJ · Ang 41 · Guru Ramdas Ji · 15 occurrences · prior siree.68 + siree.68.water

#### siree.68 · “Follow whom?” · **combine** with siree.68.water (severity 4, swap partial)

- **Currently tests:** Whose footsteps the seeker follows, then word lookups about nimaanee/maan and what follows the honour line.
- **Passage offers:** A seeker stands at the roadside asking anyone who knows the way, follows those who have met the Beloved, and is honoured by the Guru precisely as one without honour (nimaaniaa gur maan). Following those who have walked the path differs from following whoever sounds certain.
- **Reason:** The young scene is an abstract inference exercise (“I suppose anyone who sounds certain could tell me what to do.”) rather than a person’s dilemma, and two of four items are word positions (“Read the line that ends with chaau.”). Its misconception “The speaker has to win honour before approaching the Guru.” is genuinely source-specific and worth keeping.
- **Rewrite direction:** One merged lesson tracing the whole shabad: asking the way, humility honoured, universal longing and tears, mercy, water into water. Seed: a young adult new to a city, quietly ashamed of knowing little, who avoids the gurdwara study circle until they ‘know enough’; choose between preparing alone first and asking someone who walks the path. Put nimaanee/maan in optional help.
- **Worth preserving:** Misconception line; today line “How might confidence in a voice differ from experience of a path?”; child classmate who “has just been there” as the guide.

#### siree.68.water · “Beside someone in tears” · **combine** with siree.68 (severity 4, swap partial)

- **Currently tests:** What everyone longs for, which line has weeping, and which sketch matches “water meeting water”.
- **Passage offers:** Everyone longs for the True Guru; some sit and weep without the vision; then the One who is Guru and Hari unites in mercy and the soul merges like water in water. Longing and fulfilment are both given their place.
- **Reason:** The one real tension (“Can we leave the tears out of the reading?”) is staged as a reading-group argument, and the transfer is an artefact puzzle: “A painter wants the smallest possible sketch of the final image.” The child’s “two drops of water… slide together into one bigger drop” is a vivid, faithful picture of jal jaleh samaae.
- **Rewrite direction:** Carry into the merged siree.68 lesson as its ending: do not rush someone past tears to the comforting image. Seed (adult): at an akhand paath bhog for a friend’s mother, a relative keeps telling the friend ‘she has merged, don’t cry’. Caution: bin bhaagaa and dhur likhiaa must not become a verdict that the weeping are unlucky or condemned.
- **Worth preserving:** Child two-drops scene; misconception “Everyone’s longing means everyone has already had the same experience.”; decision answer “Shall we pause before reading on?”.

### group.73L · Ang 41 · Guru Ramdas Ji · 15 occurrences · prior siree.69 + siree.69.green

#### siree.69 · “A changed line break” · **combine** with siree.69.green (severity 5, swap fail)

- **Currently tests:** Identifying from adjacent words (“Sajan Satguru”) that the Friend is the Guru, and which noun touches the jewel word.
- **Passage offers:** A seeker wants to know how to taste the Name and asks the content brides, who do not explain; the seeker washes their feet. The Friend who removes pain by ending ego is the Guru, and the Guru’s word, accepted, is the taste. The nectar is everywhere, yet anger and refusal to bow keep people from it.
- **Reason:** The young premise is a screen-layout puzzle (“A small screen wraps the pause after the word Friend.”) and the decision asks “Which pair of neighbouring words gives the clearest evidence?”, which cannot be answered with Gurmukhi and Roman hidden. Nothing in the young or adult variants asks what the person themselves wants or resists.
- **Rewrite direction:** One merged lesson on wanting a method from people who have what you want, and finding they simply live it. Seed: a teen asks a calm older sevadar ‘how do you stay so peaceful?’ and gets a smile and a ladle; the choice is between being offended at no answer, pressing for steps, or working beside her for an evening. Carry the second half (anger blocks bowing; the nectar fills forest and grass) into the delayed recall. Move Sajan/Satguru identification to optional help.
- **Worth preserving:** Child paper-flower scene (silence, then a slow first fold); misconception “The silence means the question is rejected, so there is nothing more to hear.”

#### siree.69.green · “An echo in the ending” · **combine** with siree.69 (severity 5, swap fail)

- **Currently tests:** Distinguishing the sound-alike words Hari and hariaa and locating forest/grass before “everywhere”.
- **Passage offers:** What is everywhere can still be untasted; anger and refusal to bow block it; mercy gives it through the Guru and the whole person greens again. A warning sits inside a movement to renewal.
- **Reason:** The young lesson is a phonics task (“because Hari and hariaa sound alike they must be interchangeable”) with a recall that asks “Which word begins the last stanza three times in a row?”. The adult variant’s point that the warning about anger is followed by gift and renewal is the only spiritual reading.
- **Rewrite direction:** Fold into the merged siree.69 lesson as its ending and recall: someone too angry to bow, in a concrete situation (refusing to apologise to a parent at a family meal), and the greening that follows bowing, not shame. Do not end on the warning. Put the Hari/hariaa wordplay in optional help.
- **Worth preserving:** Adult insight (warning followed by mercy and renewal); child forest-and-tiny-grass drawing; misconception “The shabad says everyone tastes the same thing simply because it is everywhere.”

### group.BD5 · Ang 41–42 · Guru Ramdas Ji · 15 occurrences · prior siree.70

#### siree.70 · “A prayer at departure” · **revise** (severity 4, swap partial)

- **Currently tests:** Order of the mouse and fly images, then choosing a farewell line that asks for company.
- **Passage offers:** Days pass while the mouse of time gnaws life’s rope and maya’s jaggery holds us like flies; possessive clinging to family cannot accompany us, but the One is the friend who does, and the Gurmukh asks for the company of those who praise the Name. Care for family is not condemned; clinging is.
- **Reason:** The young premise is a writing artefact (“your group writes a short farewell”) and Q1 is a sequencing item with three identical-length answers (“Mouse, then fly”). The adult variant is strong and faithful: “When does my help become control?” distinguishes moh from care.
- **Rewrite direction:** Rebuild from the adult angle. Seed: a parent who checks a 19-year-old’s location every hour since they moved for university, and plans weekends around their calls; choices between tighter checking, withdrawing affection to ‘practise detachment’, and loosening the grip while making the One their companion. Recall in a different setting (a friend leaning wholly on a partner). Cautions: never say family love is poison; no death fear.
- **Worth preserving:** Adult decision and answer “When does my help become control?”; child shrinking-chalk image for nit moosaa laaj ttukaae; misconception “The warning about attachment means caring for family is wrong and company has no value.”

### group.2GS · Ang 42 · Guru Arjan Ji · 19 occurrences · prior siree.71

#### siree.71 · “The borrowed outfit” · **revise** (severity 4, swap partial)

- **Currently tests:** Finding the word rataa at the start and end and a generic “what caught their eye” transfer.
- **Passage offers:** Absorbed in family, finery, command and accumulation, we forget the Creator; wealth gathered by pressing others earns their curses; the speaker, united with the one Friend, is dyed in Hari’s love and that light reaches the whole world. The question is what absorbs us.
- **Reason:** The young item “Which word occurs in both? … Rataa” is pure word matching, and the transfer (“Two people watch a parade”) would fit any text. The adult fundraiser scene (“Two families say volunteers kept asking after they had declined”) is the most source-specific application in the batch, matching laidaa bad duaae toon maaeaa kareh ikat.
- **Rewrite direction:** Lead with the adult fundraiser and build other stages from the same axis: what we are rataa (dyed) in. Teen: running a class charity drive with a leaderboard; young: a side business pushing friends to buy. Keep the turn to Hari as giver of peace, not a lecture on money. Move the rataa repetition to optional help.
- **Worth preserving:** Adult fundraiser scene and answer “Check what happened after a no.”; child glittery parcel and brother’s card; misconception “The shabad objects to enjoying time with family.”

### group.Y54 · Ang 42 · Guru Arjan Ji · 11 occurrences · prior siree.72

#### siree.72 · “A title after your name” · **revise** (severity 3, swap partial)

- **Currently tests:** That even powerful people feel unease and that peace is located in sangat, with a dream image in recall.
- **Passage offers:** Pleasures and crowned power still live in anxiety; the landowner falls saying “mine, mine”; command over everyone becomes dust without the Name, and all that weighty rule is a dream. Peace was found in holy company.
- **Reason:** This is one of the few deferred lessons with human premises at every stage: the promotion that cost the walk “to the gurdwara with friends after work”, a retired chair who sees “someone else in your chair”, and a child ruler whose “knees are shaking”. The decision answers are still single obvious options (“Join the walk one evening” against “Ask for a different job title”).
- **Rewrite direction:** Keep the three premises and deepen them toward the shabad’s distinctive image of power as anxiety and dream; give credible rivals (e.g. ‘I’ll host sangat in my office so they come to me’). Note the ‘miss walking to the gurdwara with friends’ premise also appears in siree.79 and siree.89; keep it in only one.
- **Worth preserving:** Retired-chair adult scene and answer “Sit with the others and listen.”; child umbrella and shaking knees; misconception “When everyone obeys me, I will have peace of mind.”

### group.GFF · Ang 43 · Guru Arjan Ji · 15 occurrences · prior siree.73

#### siree.73 · “The apprenticeship” · **revise** (severity 3, swap fail)

- **Currently tests:** What “gain” means, using a pottery apprenticeship analogy, and which scene closes the shabad.
- **Passage offers:** We came to earn something (laahaa lain) yet spend the passing night on distractions, caught like birds in maya’s net and attached to a house we must leave; freedom comes to those who remember the Name, and the last turn is refuge: the true Sovereign pulled me out as I sank.
- **Reason:** The young analogy (“You still cannot tell when the clay is ready for the wheel”) turns spiritual gain into skill acquisition, which would survive any text about learning. The adult scene is excellent and close to the source: your father “asked to teach you a shabad… His train leaves tomorrow.”
- **Rewrite direction:** Make the adult visit the model and find equally weighted moments for other stages (teen: the last week before a grandmother returns to India, spent gaming in the next room). Keep the ending of refuge and rescue so the lesson is not self-improvement. Caution: no death fear; do not shame caring for the body.
- **Worth preserving:** Adult father-visit scene and answer “Ask if he’ll sing one line with you.”; child pond and pocketful of pebbles; misconception “The lesson of the passing night must be to sleep less.”

### group.AMT · Ang 43 · Guru Arjan Ji · 15 occurrences · prior siree.74

#### siree.74 · “An unseen part” · **revise** (severity 3, swap partial)

- **Currently tests:** What happens in the fourth watch and how a friend can help you notice what was always there.
- **Passage offers:** A guest for a moment with real work to do; the ripe crop and the reapers; four watches spent in work, sleep and chatter, the Giver never remembered; then in holy company understanding comes and the One is seen as always alongside.
- **Reason:** The young bass-line story (“Suddenly it sounds brand new”) captures only the closing discovery and skips the shabad’s urgency. The adult scene is a fidelity strength: “Someone suggests you must have been far from the One all those years”, answered by “I heard a familiar phrase in a new way”.
- **Rewrite direction:** Keep the adult and centre the arc from unnoticed days to discovery in company. Young seed: four ‘watches’ of an ordinary day (commute, work, scrolling, sleep) and one evening in sangat that reframes it, without guilt. Do not reuse the time-running-out plot of siree.73. Cautions: harvest and reaper imagery without fear; likhiaa not fatalism.
- **Worth preserving:** Adult discovery scene and its no-verdict feedback (“A new insight cannot give a verdict on decades of practice.”); child hidden-bird picture; misconception “Once the sun comes up, understanding comes by itself.”

### group.X5N · Ang 43–44 · Guru Arjan Ji · 19 occurrences · prior siree.75

#### siree.75 · “The long wish list” · **revise** (severity 3, swap partial)

- **Currently tests:** Counting one hope versus many, and that the servant asks to serve.
- **Passage offers:** Let everything slip but the One; set many hopes aside for one hope; the servant asks only to be given service and the labour of sangat; trusting the One the mind becomes steady, truth becomes food and clothing.
- **Reason:** The young premise is a real moment of conscience (requests for “work, rent and family on a page before ardaas… you wonder if you must tear it up”), but Q1 is “what number goes with the hope” and the key decision is the lone devotional line “Where do I place my trust in all this?”. The child napkins scene (“A friend has the tray and there are no napkins on the tables”) lands sevaa mangai sevako well.
- **Rewrite direction:** Keep the ardaas premise, give the rival options real pull (tear it up and pray only for Naam; keep the list and add Naam at the end; bring the list but ask first to be used in service), and make the servant’s request the turn. Caution: dukh bhukh neh viaapee and maar na sakai koe are not promises of immunity.
- **Worth preserving:** Young ardaas-list premise; child napkins scene and answer “Put napkins on each table.”; misconception “The one hope must mean getting my biggest wish.”

### group.HYC · Ang 44 · Guru Arjan Ji · 15 occurrences · prior siree.76

#### siree.76 · “A gap between trains” · **revise** (severity 3, swap partial)

- **Currently tests:** That a moment with Naam is valued by love rather than duration (racing through a recording on a commute).
- **Passage offers:** Gain the One and all is gained; one moment of the Name cools body and mind; a moment loving the True One is fruitful; the Guru takes the arm and draws us across; a home beyond birth and death.
- **Reason:** The young commute (“you can recall the speed setting better than the shabad”) is recognisable but drifts into generic quality-versus-quantity. The adult scene is gentle and specific: your father “wants a rest after one verse” and the right answer is “Stop and thank him for this time.”
- **Rewrite direction:** Re-centre on the rahau (attach to the One amid entanglements) with nimakh ek as the hinge. Keep the adult father scene; avoid reusing the father-visit premise already in siree.73 by changing relation (a neighbour in hospice). Watch the misconception (“A longer prayer always counts for more.”) so it does not imply long practice is worthless.
- **Worth preserving:** Adult father-rest scene; child before-the-bell one line; misconception line.

### group.KEC · Ang 44 · Guru Arjan Ji · 15 occurrences · prior siree.77

#### siree.77 · “The perfect wording” · **revise** (severity 3, swap pass)

- **Currently tests:** Loosening a bargain-style prayer and holding praise beside the limit of words.
- **Passage offers:** Hope in the sovereign everyone trusts; set cleverness aside; remember in ease; through mercy our work comes right; the One is beyond marks and price, and the closing plea is simply for the true Name.
- **Reason:** The young premise is one of the strongest in the deferred set and source-specific to sabh siaanapaa chhadd kai: “you keep rewriting a private prayer as if getting the words right could secure the job.” But its scored items then switch topic to whether words can tell the worth, and the misconception (“If words fall short, there is nothing left to say.”) does not fit the young story.
- **Rewrite direction:** Keep the prayer-bargain premise and keep the whole lesson on it: cleverness in prayer versus asking in ease, ending with the plea for Naam. Rivals with pull: copying a ‘successful’ friend’s prayer, promising extra praise if hired. Caution: kaaraj aavai raas is not a promise the job will come.
- **Worth preserving:** Young prayer-rewriting premise and answer “Ask to remember through either result.”; adult visitor-and-child tea scene; distractor “Promise extra praise if hired.”

### group.QNL · Ang 44–45 · Guru Arjan Ji · 15 occurrences · prior siree.78

#### siree.78 · “Missing credit” · **revise** (severity 4, swap fail)

- **Currently tests:** Asking for a missing name to be added to shared work without seeming boastful.
- **Passage offers:** Worldly praise fades like maya’s colour; greatness is having Hari within; become the dust of holy feet, drop schemes, and service becomes possible as the fever of ego cools. The Name is the companion that does not fade.
- **Reason:** The young story (“Your name is missing from a design you made with two classmates”) is a credit dispute that repeats japji.mool’s stolen-credit plot and would work with any line on humility. The adult variant is better and closer: you hand over the winter drive and “You miss the annual thank you speech.”
- **Rewrite direction:** Build on the adult: the sting of fading honour after stepping down, and the choice to keep serving without the speech. Differentiate from group.0T7 (handover of a society) by centring the rahau’s Naam as companion when recognition goes. Drop the credit-correction plot.
- **Worth preserving:** Adult handover scene and answer “Walk through the storeroom together.”; misconception “Being humble means pretending I did nothing.”

### group.2KY · Ang 45 · Guru Arjan Ji · 15 occurrences · prior siree.79

#### siree.79 · “A new postcode” · **revise** (severity 4, swap partial)

- **Currently tests:** That asking people for help can sit with trust in the One; finding “iko” after ghar and baahar.
- **Passage offers:** The One knows and protects the soul; is brother, friend, mother and father; is at home and outside and in every place; love for the One eases grief; life and body are held in that will.
- **Reason:** The young premise (“You miss the walk to the gurdwara with friends and wonder if asking for directions shows weak faith”) is thin and repeats siree.72 and siree.89, and Q1 asks “What small word appears after both ghar and baahar?”. The adult scene is strong and careful: a bereaved relative “asks to hear the line naming mother and father”.
- **Rewrite direction:** Lead with the adult bereavement scene, kept contemplative: the One named as mother and father without replacing the lost parent. Other stages: a child’s first night away; a teen whose parent works abroad. Caution: sagal upaav tiaag is not ‘stop seeking help’; na hovee sog santaap is not a promise grief ends.
- **Worth preserving:** Adult grief scene and answer “Shall we sit quietly or talk?”; misconception “Trusting the One means I should never need another person.”

### group.K2W · Ang 45 · Guru Arjan Ji · 15 occurrences · prior siree.80

#### siree.80 · “The reminder” · **revise** (severity 4, swap partial)

- **Currently tests:** Hearing the vowel difference between bhau (fear) and bhaau (love).
- **Passage offers:** Fear of birth and death leaves when loving devotion to Gopal enters; holy company cleanses; one Giver for all; those who hold the Divine within shine.
- **Reason:** Q1 is a pronunciation item (“Find bhaau with the longer vowel.”) and the child and adult variants are pronunciation lessons (“Two sound cards”, “One mixes up two vowel sounds”), so the lesson cannot be finished with Gurmukhi and Roman hidden. The young streak premise is recognisable and worth keeping: “Now you tap through because losing a run of days worries you.”
- **Rewrite direction:** Make the young streak the spine: practice driven by fear versus devotion driven by love (bhau gaeaa, bhaau bhagat). Teen: doing paath only before exams. Adult: reading Sukhmani out of fear after a scan. Put bhau/bhaau in optional help. Caution: no promise that fear disappears; no diagnosis.
- **Worth preserving:** Young streak premise; distractor “Compare my longest run with friends.”; today line “What would be worth reading with no record kept?”

### group.UUS · Ang 46 · Guru Arjan Ji · 19 occurrences · prior siree.81

#### siree.81 · “A difficult correction” · **revise** (severity 4, swap fail)

- **Currently tests:** Accepting a correction without defending status, using the “bright face” motif as a word trail.
- **Passage offers:** Meeting the Guru, grief gives way to peace and inner light; desire, anger, greed and pride fall away; the Name is the profit; the One protects devotees; faces shine through recalled virtues, steeped in love.
- **Reason:** The young correction story (“You smile but start drafting a reply to prove them wrong.”) is recognisable but generic workplace humility; the shabad’s rahau about the Guru’s Word and service never being wasted is untouched, and Q1/Q3 are position items (“Where does the light shine just before the first bright face?”). The adult washing-up scene points at unseen service.
- **Rewrite direction:** Centre on chaakaree birathaa jaae na koe without turning it into a reward promise: service that nobody sees. Seed (adult, extended): guests praise the hosts while the person who cooked faces the dishes; teen: the person who stacks chairs after kirtan. Keep the misconception about faces as optional caution.
- **Worth preserving:** Adult washing-up scene; misconception “I can tell how someone lives by looking at their face.”

### group.YYN · Ang 46 · Guru Arjan Ji · 15 occurrences · prior siree.82

#### siree.82 · “The visitor badge” · **revise** (severity 4, swap partial)

- **Currently tests:** Inviting overlooked people to speak, via the line that the One is honour of those without honour.
- **Passage offers:** The speaker, without standing, takes refuge: lotus feet the only support, ‘I live by Your strength’, ‘You are the honour of the honourless’, life, breath, body and wealth in Your care, every fault forgiven.
- **Reason:** The young placement scene (“A senior asks only those with permanent badges for ideas.”) turns a first-person prayer of refuge into meeting facilitation for someone else; the speaker’s own ‘terai taan’ is missing. Q1 is “What image opens the stanza just after the pause?” and the misconception “Only people with a high position matter in a royal image.” is about reading an image, not a person.
- **Rewrite direction:** Rewrite from the speaker’s side: someone who feels they have no standing (a new migrant whose qualifications are not recognised; a teen cut from a team) and finds the One’s strength as their footing, before any act toward others. Distinguish from siree.68, which also uses nimaaniaa… maan.
- **Worth preserving:** Adult community-desk queue scene as a possible recall; transfer answer “Ask how they want to take part.”

### group.4FH · Ang 46–47 · Guru Arjan Ji · 19 occurrences · prior siree.83

#### siree.83 · “Too many lifts” · **revise** (severity 4, swap fail)

- **Currently tests:** Setting a kind limit on giving lifts, and that the One cares even for the ungrateful.
- **Passage offers:** A love that never dies or separates; the One as wise, generous friend beyond youth and age, support of the unsupported, ever new; offer body, mind and wealth; the One sees, hears, and sustains even the ungrateful.
- **Reason:** The young flatmate-lift story frames the Friend as the contrast to human limits (“The Friend in the shabad is called boundless. People have limits.”), turning the lesson into boundary advice. The adult grocery scene, where a volunteer suggests priority for “families who wrote thank you cards last month”, is precise to akirataghanaa no paaladaa.
- **Rewrite direction:** Rebuild around befriending the One rather than maya, closing with care that does not wait for thanks. Lead with the adult grocery scene and the child mitten. Caution: dhrig is about clinging, not about people who love things; jo mangeeai soee paaeeai is not a guarantee.
- **Worth preserving:** Adult no-thank-you-cards scene and answer “Whose need is urgent?”; child missing mitten; Q3 answer “Even the ungrateful receive care.”; misconception “Care only counts if it brings thanks in return.”

### group.XNX · Ang 47 · Guru Arjan Ji · 15 occurrences · prior siree.84

#### siree.84 · “One more purchase” · **revise** (severity 4, swap fail)

- **Currently tests:** Noticing the pull of more while shopping; locating light, craving and the closing plea.
- **Passage offers:** The One gave body, mind and wealth and placed boundless light within, yet we think the One far while craving and ego cloud the view; jewels turn to dust and kinship is not our final shelter; the plea is never to forget the Name.
- **Reason:** The young first-pay shopping spree (“three more pairs in the basket and little memory of choosing them”) is consumer self-control advice and repeats siree.1’s first-pay premise. The adult variant is an important fidelity guard: a relative reads the lines about family and “wonders aloud whether caring for an ageing parent matters at all”, answered by “What am I treating as permanent?”
- **Rewrite direction:** Centre the gift and the forgotten Giver: everything given, the Giver thought far away. Seed: a carer who resents a sibling’s absence and finds no shelter anywhere, discovering refuge without withdrawing care. Keep the adult guard. Cautions: manmukh pas naapaak and the fear of death must not shame or frighten; no promise that pain will not come.
- **Worth preserving:** Adult ageing-parent scene and answer; child glitter-pen craving during Gran’s shabad; misconception “The distance described here must be a trip I need to make.”

### group.5BC · Ang 47–48 · Guru Arjan Ji · 15 occurrences · prior siree.85

#### siree.85 · “The borrowed camera” · **revise** (severity 4, swap partial)

- **Currently tests:** Counting occurrences of meraa and distinguishing a loan from ownership.
- **Passage offers:** ‘My body, my wealth, my power, my land, my family’: without the Name in the heart none of it counts; the voice turns from claiming to addressing its own mind; sangat is worth every pilgrimage; all action rests in the One’s hand.
- **Reason:** Q1 is a counting task (“How many times does the exact word meraa appear… Mai is related but shorter. Count only meraa.”), unusable with Gurmukhi hidden. The young borrowed camera works as an analogy but overlaps the entrusted-not-owned teaching planned for group.0T7 and repeats japji.33’s camera; the adult “family shop… describing their future before they have spoken” is the stronger, source-near seed.
- **Rewrite direction:** Lead with the adult family-shop scene (sut as ‘mine’) and the child window seat; drop the camera. Make the turn from ‘my’ to ‘my mind, remember’ the hinge. Coordinate with the 0T7 writer so the two lessons do not both teach stewardship. Misconception “The word my is itself the problem.” must stay.
- **Worth preserving:** Adult family-shop scene and answer “What would you like to do next?”; child bus-seat scene; misconception line.

### group.MLH · Ang 48 · Guru Arjan Ji · 15 occurrences · prior siree.86

#### siree.86 · “The empty studio” · **revise** (severity 4, swap partial)

- **Currently tests:** Reporting your own use honestly when no one is watching.
- **Passage offers:** Brought into refuge, entanglements cut; ‘I have seen the whole expanse: no peace without the Name’; pilgrimages and fasts are the dust of holy feet; ‘from whom can we hide, when the One is always present’; true reign, true creation.
- **Reason:** The young studio log (“Your record says you used half an hour.”) has one honest option and two straws, and treats the ever-present One as an unseen auditor, which risks a surveillance reading the brief warns against. The misconception “Being honest means everyone needs to know everything about me.” is a useful guard.
- **Rewrite direction:** Keep the hiding question but read sadaa hadoor as companionship in refuge, not inspection. Seed: someone who has quietly stopped going to their seva shift and keeps telling the coordinator ‘busy week’; the presence of the One as relief from keeping up a story. Centre the rahau (don’t forget for an instant) and ‘no peace without the Name’.
- **Worth preserving:** Misconception line; adult confidentiality answer “I can’t speak for them.” as a recall seed.

### group.MPA · Ang 48 · Guru Arjan Ji · 11 occurrences · prior siree.87

#### siree.87 · “An unpaid evening” · **revise** (severity 3, swap partial)

- **Currently tests:** What one ‘earns’ from an evening of kirtan, and not promising results in an invitation.
- **Passage offers:** Make the effort and earn the true wealth; I saw beside me the One for whom I took this body; true love purifies; the Name is jewels and nectar; sing for peace, poise and joy.
- **Reason:** The young housemate question (“what you earn by spending an evening singing with the sangat”) is a fair premise, but the key answer “I take the sound of Naam home” is vague and the only devotional option. The adult variant is a valuable fidelity guard: an invitation draft “says everyone who makes the effort will get exactly what they want”.
- **Rewrite direction:** Keep both premises; make the rahau’s ‘fruit of the heart’s wish’ the explicit tension and the adult invitation the main decision (what can honestly be offered without promising). Add the shabad’s turn: the One for whom I took birth is seen alongside.
- **Worth preserving:** Adult invitation scene and answer “Join us to remember Naam together.”; distractor “Join us to secure your heart’s desire.”; misconception “A reward for practice must be something I can collect.”

### group.X4T · Ang 48–49 · Guru Arjan Ji · 19 occurrences · prior siree.88

#### siree.88 · “The feedback form” · **revise** (severity 4, swap fail)

- **Currently tests:** Leaving optional space on a feedback form because experience cannot be counted.
- **Passage offers:** The true omen and auspicious time is whatever leads to remembering the Name; the homeless are given a home; the joys cannot be counted but the soul knows the taste; the lost are put back on the path without tallying virtues and faults.
- **Reason:** The young premise is an artefact task (“The form records attendance and minutes.”) and Q1 has three identical five-letter answers (“Touch / Taste / Sight”). The adult variant is excellent and specific to bhoolaa maarag paaeon gun avagun na beechaar: a returning relative asks “how many missed meetings to make up first”.
- **Rewrite direction:** Make the adult return the spine: being welcomed back without a tally. Optional second thread from the opening line (soee saasat saun soe): a family choosing an auspicious date for a move, and what makes a time auspicious. Child mango counting versus tasting is a good concrete stage.
- **Worth preserving:** Adult return scene and answer “Come sit with us today.”; distractor “Trade each missed day for a task.”; child mango scene; misconception “If I cannot put a number on something, I cannot know it.”

### group.KV5 · Ang 49 · Guru Arjan Ji · 15 occurrences · prior siree.89

#### siree.89 · “An empty evening” · **revise** (severity 4, swap partial)

- **Currently tests:** Naming what you really miss (singing together) and that hunger here is not literal food.
- **Passage offers:** A deep hunger in body and mind for the pure Master: ‘Mother, who will unite me?’; searching all four directions, no refuge but the Beloved; praying to the one who unites; the shabad ends in sweetness where hunger was.
- **Reason:** The young move-away story (“you play familiar recordings but still miss singing in company”) reduces the longing for the Master to missing group singing and repeats the missing-sangat-after-a-move plot of siree.72 and siree.79. The adult variant is a thoughtful guard against spiritualising someone’s actual need (“a guest quietly says they missed lunch”).
- **Rewrite direction:** Keep the hunger-to-sweetness arc (Q3 “Hunger and sweetness” is the best reading item) and find a dilemma where the longing is for the One, not company: someone who has every support yet feels an ache at night and keeps filling it with plans; the turn is to pray and to ask the Guru, not to search all four directions. Caution: kin are not dismissed; ante hoe binaas is not a threat.
- **Worth preserving:** Q3 hunger/sweetness item; child second-helping and uncle’s story; adult missed-lunch guard; recall “While there is breath”.

### group.FG3 · Ang 49–50 · Guru Arjan Ji · 19 occurrences · prior siree.90

#### siree.90 · “No signal after the bend” · **revise** (severity 4, swap partial)

- **Currently tests:** What the soul’s provisions are (Naam remembered), through a recording that cuts out on a bus.
- **Passage offers:** Gather and cherish the true Name and pack the soul’s provisions for here and hereafter; none equals the Guru, who rescues the drowning and whose hand steadies the brow; searching the universe, nothing compares.
- **Reason:** The young bus premise (“A recording cuts out at the same bend each day.”) is a mild reflection prompt and the teen variant is an artefact (“You draw a bundle for a class display”); the rahau about the Guru as unmatched refuge is never tested. The child pocket question (“what you can take that will still be with you if your pockets are empty”) is a good concrete picture of tosaa.
- **Rewrite direction:** Centre on whom we treat as our final refuge: someone who has leaned on a mentor, influencer or parent as infallible and is let down; the rahau’s ‘none equals the Guru’ reframes reliance without contempt for the person. Keep tosaa as provisions that travel. Caution: jamadoot na laagai ddandd is not a promise; no death fear.
- **Worth preserving:** Child pocket scene and answer “A tune I can hum”; adult farewell-parcel offer “Would you like to read together before you go?”; misconception “The bundle must be an object packed before a trip.”

### group.GP9 · Ang 50 · Guru Arjan Ji · 15 occurrences · prior siree.91

#### siree.91 · “A free month” · **revise** (severity 5, swap fail)

- **Currently tests:** Checking how to cancel a free trial before signing up (‘look beyond the grain’).
- **Passage offers:** What tasted sweet turns bitter; craving runs like a frantic dog and eats fit and unfit; maya spreads a net with bait inside and the bird of craving cannot get itself out; release comes not by the mind’s own cleverness but by the Guru’s service and love for Hari, the One who protects.
- **Reason:** The young lesson reduces entrapment to consumer caution: “A music service offers a free month… cannot see how to leave after the trial”, answered by “How do I end the trial?”. That answer is exactly the self-reliant cleverness the rahau asks us to set down (man kee mat tiaag), and the trap image (“The bird cannot get out”) is used only as a word lookup. The adult variant is closer: each yes to leading celebrations has already cost “two visits you promised to an older relative”.
- **Rewrite direction:** Rewrite around a cycle the learner has tried to outwit with their own rules: refreshing reactions after a clever post (the teen seed), saying yes to every request to be the one in charge (the adult seed), a ‘just one more’ habit that keeps returning. Choices: a new self-made rule, giving up all enjoyment, or turning the restless attention into service with others and asking for help. Keep the closing line: those the One protects, freed through love. Cautions: no diagnosis of addiction, no rebirth threat, no verdict on those still caught; keep “If something is pleasant it must be a trap.” as the misconception to refute.
- **Worth preserving:** Teen group-chat seed; adult repeated-yes seed and answer “Set a time for the visit first.”; misconception “If something is pleasant it must be a trap.”; recall answer “Serving the True Guru”.

## Remaining review needs

- **Native speakers.** Hindi and Punjabi need native-speaker review of the gender and register findings above. This audit is AI editorial reading only.
- **Interpretive readings.** These were cross-checked against the pinned line study notes and are flagged where consequential, but they have not had scholarly review: japji.14 (“manai maarag tthaak na paae”), japji.8 (death “losing its hold”), sohila.2 (six schools stretched to faiths) and japji.37 (Sach Khand).
- **Blind second reading.** The brief asks a second reader to solve shuffled choices without the key. The question-mark and template cues suggest many authored items would be solved without the passage, but that blind solve was not run here. It should be run on each revised lesson.
- **Progress identity for the split.** The `group.9YX` split (`siree.3.beside` folded into `siree.3`’s origins, with a new `siree.3.<slug>`) needs the lead’s confirmation.

