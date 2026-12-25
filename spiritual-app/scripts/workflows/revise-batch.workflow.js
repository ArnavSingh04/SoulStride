export const meta = {
  name: 'ang100-revise-batch',
  description: 'Revise, blind-review, edit and verify audited SoulStride Japji to Sohila lessons',
  phases: [
    { title: 'Write', detail: 'one reviser per audited lesson' },
    { title: 'Blind review', detail: 'independent reader solves blind, critiques and edits' },
    { title: 'Verify', detail: 'fresh blind solve of revised items when blockers or fidelity issues were found' },
  ],
}

const WT = 'C:/ss2412/lessons/spiritual-app'
const AIDS = 'sources/aids/siri-N.json (N by Ang: 1=14–22, 2=22–30, 3=30–37, 4=37–45, 5=45–53, 6=53–60, 7=60–68, 8=69–76, 9=76–84, 10=84–92, 11=92–101)'
const SRC = 'sources/data/ang-1.json (Angs 1–50), ang-51.json (51–100), ang-101.json (101+); each keyed by Ang, TSV rows: id, short, group, section, writer, order, ang, line, Gurmukhi, Roman, Devanagari, initials'
const RULES = 'Other writers and reviewers work in the same worktree at the same time. Write ONLY the files named for your job. Never run git, npm ci, npm install or npm run pack:build (dist/course-v2.json already exists; node_modules is a shared junction). This is AI work: never call it scholarly or native-speaker approval.'

const WRITE_SCHEMA = {
  type: 'object',
  properties: {
    lessons: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, file: { type: 'string' } }, required: ['id', 'file'] } },
    maps: { type: 'array', items: { type: 'string' } },
    check: { type: 'string', description: 'final JSON line printed by ang100-check' },
    openQuestions: { type: 'array', items: { type: 'string' } },
    scholarlyReview: { type: 'boolean', description: 'true if a qualified reader should look at an interpretive question' },
  },
  required: ['lessons', 'maps', 'check', 'openQuestions', 'scholarlyReview'],
}
const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    lessons: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' }, solved: { type: 'number' }, matched: { type: 'number' },
      blockers: { type: 'number' }, majors: { type: 'number' }, minors: { type: 'number' },
      fidelityIssues: { type: 'number' },
      changedItems: { type: 'array', items: { type: 'string' }, description: 'question ids whose wording or key changed' },
      declined: { type: 'array', items: { type: 'string' } },
      verdict: { type: 'string', enum: ['pass', 'revised', 'needs-lead'] },
      summary: { type: 'string' },
    }, required: ['id', 'solved', 'matched', 'blockers', 'majors', 'minors', 'fidelityIssues', 'changedItems', 'declined', 'verdict', 'summary'] } },
    check: { type: 'string' },
  },
  required: ['lessons', 'check'],
}
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    ok: { type: 'boolean' },
    solved: { type: 'number' }, matched: { type: 'number' },
    problems: { type: 'array', items: { type: 'string' } },
  },
  required: ['ok', 'solved', 'matched', 'problems'],
}

function writePrompt(job) {
  return `You are a senior curriculum editor for SoulStride, an app that teaches Sri Guru Granth Sahib Ji through short, practical, spiritually faithful lessons. Quality and fidelity come first. Work in ${WT}.

## Your job
Revise the published lesson \`${job.lessons[0]}\` in curriculum/life/${job.file} (Ang ${job.ang.join('–')}, ${job.author}). The independent audit (curriculum/ang100/AUDIT.md and the row with this id in curriculum/ang100/audit.json: reason, direction, preserve, issues, optionCues, langNotes, quotes) says what is wrong and what to keep. Severity ${job.severity} of 5. The 2.9.0 text is already frozen in curriculum/life/frozen29/, so edit curriculum/life/${job.file} in place.

Hard constraints: keep the export name, \`id\`, \`origins\` and the FIRST \`focus\` array exactly as they are (published excerpts are frozen); later focus arrays may change. Keep every story's strengths named under "preserve". Fix everything under reason/direction/issues/optionCues/langNotes. Rewrite stages from scratch where the audit says the stage teaches something else or fails the swap test.

## Read first
- curriculum/ang100/AUTHORING.md in full, especially "Audit findings every writer must avoid"; curriculum/life/README.md (syntax); curriculum/life/author.ts (parser).
- Exemplars and what reviewers caught: curriculum/life/siree/0T7.ts, curriculum/life/siree/1E8.ts, curriculum/life/j33.ts and dist/ang100/review/{siree.0T7,siree.44,japji.33}/review.json.
- Source: ${SRC}. Line notes: sources/aids/japji.json, so-dar.json, so-purakh.json, sohila.json. Cross-check meaning at https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=<ANG> or https://www.gurugranthdarpan.net/<4-digit ANG>.html (meaning only; never copy wording; never invent Gurbani).
- grep curriculum/life for names and plots before choosing people and situations.

## Write
12 complete natural variants (child, teen, young, adult × English, Hindi, Punjabi); stages differ in substance; two female and two male protagonists with correct Hindi/Punjabi agreement; mostly three credible options with varied decision types; each option's feedback names its attraction and limitation; no cue (length, position, lone question, devotional word, echo of the read, ordinary-decency solvable); the @ recall moves to a genuinely new setting; the mistake fits all four stories; name the Guru in each read; keep text, interpretation and application distinct.

## Check
\`node --import tsx scripts/ang100-check.ts curriculum/life/${job.file}\` until 0 issues and 0 notes; reread all 12 variants as a learner; then \`node --import tsx scripts/ang100-blind.ts dist/ang100/blind curriculum/life/${job.file}\`.

${RULES}

Return the lesson (id + file path), maps [] (none for this lesson), the final check JSON line, open interpretive questions, and whether scholarly review is advisable.`
}

function reviewPrompt(job, written) {
  const ids = written.lessons.map(l => l.id)
  return `You are an independent blind reader and editor for SoulStride. You did not write these lessons. Find what is wrong; then fix it. Work in ${WT}.

Lessons: ${ids.join(', ')} (units ${job.codes.join(', ')}, Ang ${job.ang.join('–')}, ${job.author}). Files: ${written.lessons.map(l => l.file).join(', ')}; maps: ${written.maps.join(', ')}.

For EACH lesson, in this order:
1. BLIND. Read only dist/ang100/blind/<id>/blind.md. Before opening anything else, write in your own words the source-specific insight and what the passage contributes that an unrelated quotation would not, then solve every scored question in all 12 profiles (choice, one-line reason, confidence). Save to dist/ang100/review/<id>/answers.json.
2. REVEAL. Open dist/ang100/blind/<id>/key.json. Diagnose every mismatch and low-confidence item (ambiguous, two defensible, wrong key, cue, misread) and every item you could solve by a cue rather than the insight.
3. REVIEW. Read the manuscript, decision map, source lines (${SRC}), notes (${AIDS}), curriculum/ang100/AUTHORING.md and one reference page (https://www.gurugranthdarpan.net/<4-digit ANG>.html or srigranth). Judge separately: spiritual fidelity (accurate reading in context; no promise, threat, diagnosis, universal rule, verdict on worth or birth, or implication that family/work/possessions must be abandoned; no spiritual status assigned to characters; interpretation distinct from text); language (natural English, Hindi, Punjabi per stage; agreement, register, script, typos — flag exact phrases); design (swap test, dilemma before term, credible rivals with attraction and limitation, decision-type variety, three options, stage substance, recall in a genuinely new setting, cues, repeated names/plots — grep curriculum/life, learner hiding Gurmukhi can finish); map accuracy. Severity: blocker (fidelity error, wrong/ambiguous key, unanswerable), major (a learner would notice), minor.
4. EDIT. Fix every blocker and major and every minor that has a clear fix, directly in the manuscript and map, keeping semantic keys and answer identities aligned across the three languages. Then run \`node --import tsx scripts/ang100-check.ts ${written.lessons.map(l => l.file).join(' ')}\` until 0 issues and 0 notes, and \`node --import tsx scripts/ang100-blind.ts dist/ang100/blind ${written.lessons.map(l => l.file).join(' ')}\`.
5. Save dist/ang100/review/<id>/review.json: {"insight","solved","matched","mismatches":[...],"issues":[{"severity","area","where","problem","fix","status":"fixed|declined"}],"changedItems":[question ids changed]}.

${RULES}

Return per lesson: solved, matched, counts of blockers/majors/minors and fidelity issues, changed question ids, declined fixes with reasons, verdict (pass = no edits needed; revised = edited; needs-lead = something you could not resolve), a 2-line summary, and the final check JSON line.`
}

function verifyPrompt(job, review) {
  const items = review.lessons.map(l => `${l.id}: ${l.changedItems.join(', ') || '(fidelity edits only)'}`).join('\n')
  return `You are a fresh independent verifier for SoulStride lessons in ${WT}. A reviewer edited these lessons after finding blockers or fidelity problems. Changed question ids per lesson:
${items}

1. For each lesson read ONLY dist/ang100/blind/<id>/blind.md first and solve the changed questions (or, if none are listed, every question in the young-adult and adult English profiles). Record choice and reason.
2. Then open dist/ang100/blind/<id>/key.json and compare.
3. Read dist/ang100/review/<id>/review.json and the manuscript, and check that each fidelity issue marked fixed is actually fixed against the source lines (${SRC}) and notes (${AIDS}).
Do not edit files. ${RULES}
Return ok (all solved items match and fidelity fixes hold), solved, matched, and concrete problems.`
}

const jobs = args.jobs
log(`Batch ${args.batch}: ${jobs.length} jobs, ${jobs.reduce((n, j) => n + j.lessons.length, 0)} proposed lessons`)

const results = await pipeline(
  jobs,
  job => agent(writePrompt(job), { label: `write ${job.codes.join('+')}`, phase: 'Write', schema: WRITE_SCHEMA, agentType: 'general-purpose' }),
  (written, job) => written && written.lessons.length
    ? agent(reviewPrompt(job, written), { label: `review ${written.lessons.map(l => l.id).join('+')}`, phase: 'Blind review', schema: REVIEW_SCHEMA, agentType: 'general-purpose' })
        .then(review => ({ written, review }))
    : null,
  (state, job) => {
    if (!state || !state.review) return state
    const risky = state.review.lessons.some(l => l.blockers > 0 || l.fidelityIssues > 0 || l.matched < l.solved)
    if (!risky) return { ...state, verify: null }
    return agent(verifyPrompt(job, state.review), { label: `verify ${job.codes.join('+')}`, phase: 'Verify', schema: VERIFY_SCHEMA, agentType: 'general-purpose' })
      .then(verify => ({ ...state, verify }))
  },
)

const summary = results.map((r, i) => ({
  codes: jobs[i].codes,
  lessons: r && r.written ? r.written.lessons.map(l => l.id) : [],
  check: r && r.review ? r.review.check : (r && r.written ? r.written.check : 'failed'),
  review: r && r.review ? r.review.lessons.map(l => ({ id: l.id, solved: l.solved, matched: l.matched, blockers: l.blockers, majors: l.majors, fidelity: l.fidelityIssues, verdict: l.verdict, declined: l.declined, summary: l.summary })) : null,
  verify: r && r.verify ? { ok: r.verify.ok, solved: r.verify.solved, matched: r.verify.matched, problems: r.verify.problems } : null,
  scholarly: r && r.written ? r.written.scholarlyReview : null,
  open: r && r.written ? r.written.openQuestions : [],
}))
const failed = summary.filter(s => !s.lessons.length || !s.review)
if (failed.length) log(`Incomplete jobs: ${failed.map(s => s.codes.join('+')).join(', ')}`)
return { batch: args.batch, summary }
