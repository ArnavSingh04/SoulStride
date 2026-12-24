export const meta = {
  name: 'ang100-author-batch',
  description: 'Write, blind-review, edit and verify a batch of SoulStride Ang 100 lessons',
  phases: [
    { title: 'Write', detail: 'one writer per source unit job' },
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
  const codes = job.codes.join(', ')
  const rewrite = job.kind === 'rewrite'
  return `You are a senior curriculum writer for SoulStride, an app that teaches Sri Guru Granth Sahib Ji through short, practical, spiritually faithful lessons. Quality and fidelity come first. Work in ${WT}.

## Your job
Source unit(s) ${codes} (${job.kind}), Ang ${job.ang.join('–')}, ${job.author}, ${job.lines} occurrences. Proposed lesson(s): ${job.lessons.join(', ')}.
- Plan rows: curriculum/ang100/plan.json (match by code). Draft decision maps with proposals: curriculum/ang100/drafts/<CODE>.json — a careful mapper's reading with teaching, tension, stage seeds (decision type + protagonist), avoid and distinctFrom. Use them as a strong starting point, verify everything against the source, and improve where you see better.${rewrite ? `
- This replaces deferred 2.7.0 lesson(s) listed as "prior" in the plan. Read them in dist/course-v2.json and the audit rows in curriculum/ang100/audit.json / AUDIT.md (what to keep, what failed). Lesson ID = plan "primary"; origins = every prior ID of the unit(s), in earlier order (follow the draft if it proposes a split).` : `
- New unit: lesson ID siree.<CODE> or maajh.<CODE> with origins [that id]; extra lessons <id>.<slug> with origins []. A lesson that excerpts two units (e.g. a dakhna–chhant pair) claims both units' IDs as origins.`}

## Read first
- curriculum/ang100/AUTHORING.md in full, especially "Audit findings every writer must avoid".
- curriculum/life/README.md (manuscript syntax — follow exactly) and curriculum/life/author.ts (the parser).
- Calibration exemplars and what independent reviewers caught in them: curriculum/life/siree/0T7.ts, curriculum/life/siree/1E8.ts, curriculum/life/j33.ts and dist/ang100/review/{siree.0T7,siree.44,japji.33}/review.json. Reviewers found: keys that were the only option naming Waheguru; lone question-form keys; keys that echo the read text or reads whose last line pre-answers the first question; learnable wrong-answer patterns; recalls that stay in the same plot; masculine-only Hindi/Punjabi; giving a character a spiritual status the text doesn't; denying what the text affirms. Avoid all of these from the start.
- Source: ${SRC}. Line notes (en/hi/pa per ID): ${AIDS}. Read the whole unit, its heading, rahao/refrain, numbering and the neighbouring units; cross-check meaning at https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=<ANG> or https://www.gurugranthdarpan.net/<4-digit ANG>.html (meaning only; never copy wording; never invent Gurbani).
- Before choosing people and situations, grep curriculum/life (all .ts) and curriculum/ang100/drafts/INDEX-*.md for names and plots already used nearby; pick fresh ones.

## Write
- One file per lesson: curriculum/life/${job.strand}/<CODE>.ts (second lesson <CODE>-<slug>.ts), exporting a Unit (s_<CODE> / m_<CODE>), and the final decision map curriculum/ang100/units/<CODE>.json for EVERY unit in the job (format in AUTHORING.md; no "proposals" field; lessons = final IDs).
- 12 complete natural variants per lesson: child, teen, young, adult × English, Hindi, Punjabi. Stages differ in substance. Two stages with female and two with male protagonists, with correct agreement in Hindi and Punjabi.
- Each scored decision: mostly three credible options; varied decision types (act, stop, notice, interpret, prioritise, let go, ask, speak); each option's feedback names its attraction and its limitation; no cue (length, position, lone question, devotional word, echo of the read). The @ recall transfers the insight to a genuinely new setting and people. Optional ~ reflection is never scored. Name the Guru or Bhagat in each read and place the passage in context; keep text, interpretation and application distinct; say "one reading" where readings differ.

## Check
Run \`node --import tsx scripts/ang100-check.ts <your lesson files>\` until it prints 0 issues and 0 notes. Then reread all 12 variants once as a learner and fix anything stilted, generic, preachy or unclear. Finally run \`node --import tsx scripts/ang100-blind.ts dist/ang100/blind <your lesson files>\`.

${RULES}

Return the lessons (id + file path), map files, the final check JSON line, open interpretive questions, and whether scholarly review is advisable.`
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
