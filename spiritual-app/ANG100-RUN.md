# Ang 100 run journal

Durable, non-secret record of the Ang 100 release run requested on 24 December 2026 (Sydney). The governing brief is the owner’s *SoulStride · Claude Code implementation brief* (kept outside Git). Machine-readable state: [ang100-progress.json](ang100-progress.json). Update both at every integrated batch and before any context compaction. On resuming, reconcile these files with `git log`, `git worktree list`, the remote branch and the actual artifacts before continuing.

## Baseline (frozen 24 December 2026)

- Repository `ArnavSingh04/SoulStride`, Git root `Desktop/SoulStride-1` with worktrees. Newest verified work: `codex/soulstride-next-20261214` = `origin/integration/family-preview` = `57bd63def7cfd54f1cfdfc6184079133846c0ef4`. Every newer-looking local branch (`codex/ss1412-guide`, `-reader`, `-live`, `e2b8563`) is patch-equivalent to commits already in this tip (`git cherry` shows only `-`). Remote fetch on 24 December showed no newer tips. `main` is the old pre-preview app and is not a baseline.
- Integration branch `claude/ang100-20261224` from `57bd63d`, worktree `C:/ss2412/int`. `node_modules` are junctions to `C:/ss1412/app` (same lockfile).
- Reproduced locally: `npm run pack:build` gives Teaching 2.9.0 manifest `5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a`, review digest `32b97e39…`, 166 lessons, 1,992 profiles, 456 segments. The brief’s appendix check passes unchanged: 166 lessons, 2,035 mapped occurrences, 2,005 additional through the closing shabad, 146 groups to review. `node scripts/review-choices-v2.cjs` passes.
- Machine: 16 cores, 32 GB RAM. Drive C had 4.1 GB free at start. Reclaimed space by deleting regenerable `node_modules` in stale 13–14 December worktrees and five superseded clean-install emulators (`SSClean103`–`SSClean107`). Kept SS1412Compact, SS1412Normal, SSPreview, SSRoot108, SSClean108 and every APK, signing file and snapshot.
- AWS profile `soulstride` resolves to account 056235108029 (role session). GitHub CLI signed in as `arnav-unlshd`. Railway CLI present.

## Definition of done (from the brief)

1. Teaching 2.10.0 (working label 3.0.0): every occurrence 1–4,040 (through `sg.101.HQW4`, closing `group.8Q6`) owned once in an append-only inventory; per-unit and per-Ang decisions; no deferred lesson in scope; 12 profiles per playable lesson; independent blind review; editorial release proof report; old clients validate and roll back.
2. Follow Live across all of SGGS with honest corpus, recognition and installed-app evidence, separate denominators.
3. Guide usable after a fresh install without an invitation, scoped anonymous identity, shared A$10 per member per month ceiling across Guide and Live, frozen held-out evaluation.
4. Android design: themes, icon, Learn navigation, before/after screenshots.
5. Tests, staging deployment of verified components, signed private APK above build 120 with the preview signer, Play readiness checklist. No public publication.

## Work owners

| Area | Owner | Worktree / branch |
|---|---|---|
| Integration, schemas, journal, builds, remote writes | lead | `C:/ss2412/int` · `claude/ang100-20261224` |
| Teaching 2.10.0 (working label 3.0.0) compiler, inventory, gates, reports | curriculum platform | `C:/ss2412/course` · `claude/ang100-course` |
| Lesson writing and blind review | curriculum editor and writers | `C:/ss2412/lessons` · `claude/ang100-lessons` |
| Follow Live | live owner | `C:/ss2412/live` · `claude/ang100-live` |
| Anonymous access, consent, metering, reporting | access owner | `C:/ss2412/access` · `claude/ang100-access` |
| Guide retrieval, answers, evaluation | guide owner | `C:/ss2412/guide` · `claude/ang100-guide` |
| Android design and branding | design owner | `C:/ss2412/design` · `claude/ang100-design` |
| Read-only live baseline | verifier | `C:/ss2412/int` (read-only) |

## Shared contracts

- Authoring contract and decision-map format: [curriculum/ang100/AUTHORING.md](curriculum/ang100/AUTHORING.md). Unit plan: [curriculum/ang100/plan.json](curriculum/ang100/plan.json) from `node scripts/ang100-plan.cjs --write`. Author check: `node --import tsx scripts/ang100-check.ts <files>`.
- New inventory rows: one per new source group, ID = plan `primary` (`siree.<CODE>` / `maajh.<CODE>`), appended after the 185 archive rows in source order. Rewrites keep earlier IDs as origins.
- Metering: Guide and cloud Live share one reservation ledger per subject (member or anonymous identity) with the existing A$10 per UTC month ceiling. The access owner owns `platform/{auth,member,meter}.ts` and route registration in `platform/api.ts`. Others call the exported meter functions.

## Source intervals

| Interval | Orders | Status |
|---|---|---|
| Japji Sahib, So Dar, So Purakh, Sohila | 1–587 | 58 authored stories in 2.9.0, under audit |
| Siree Raag Angs 14–50 (91 units) | 588–2,035 | 108 deferred 2.7.0 stories, to rewrite |
| Siree Raag Ang 50 → Raag Maajh Ang 101 (146 units) | 2,036–4,040 | unmapped, to author. First: `group.0T7` `sg.50.KKS0` |

## Log

- **24 Dec 2026** · Baseline frozen, disk reclaimed, integration branch created, unit plan and author check added.
- **24 Dec 2026** · Owners started (course, live, access, guide, design, verifier, auditor, three mappers, three calibration writers, Play readiness).
  - Play readiness (`bb32062`): packaging nearly ready (target API 36, all 44 native libs 16 KB-aligned); production blocked by no production backend, privacy policy, AI-answer reporting, deletion, Families duties. Preview 120 accepts only `^2\.\d+\.\d+$` editions (shared/v2.ts:43).
  - Lesson audit (`b8f0a1d`): 58 authored → 37 keep, 21 revise; 108 deferred → all rewrite (74 revise, 32 combine into 16, 2 split). Course-wide cues now in AUTHORING.md and the author check.
  - Live baseline (`8628662`, merged `2c62b61`): staging serves exactly the 15 Dec release (alias 37, code `c42bdee7…`, Teaching 2.9.0 `5dc80b17…` fallback 2.8.0 `8147798a…`, course channel 2.7.0, Guide build 1 rev `64d2c715…` with 60,555 lines and 5,731 embeddings). Stack template still on 18 (drift). **Amazon Transcribe is denied by an AWS Organizations policy** for the account. No DB export newer than 14 Dec. v37 archive copied to `%LOCALAPPDATA%/SoulStride/archive/api/operator-c37.zip` (SHA-256 `c42bdee7…`).
  - First calibration lesson `siree.0T7` written (0 issues, 0 notes). Mapper for Angs 75–101: 107 units, 100 proposed lessons.
- **24 Dec 2026, afternoon** · All 237 units mapped (`a0041c2`, lessons branch): 229 authoring jobs, 243 proposed Siree/Maajh lessons. Calibration lessons `japji.33`, `siree.44`, `siree.0T7` each blind-reviewed (36/36, 36/36, 42/42 solved; verdict revise for cues and fidelity nuances), fixed by their writers and confirmed by a second independent blind solve (all matched, earlier issues fixed, no new majors). Committed on the lessons branch through `5d2f9c9`; Pauri 33's 2.9.0 text frozen (`frozen29/`), with a CRLF fix to `freeze-29.cjs` so 2.9.0 still rebuilds to `5dc80b17…`.
  - Compiler merged (`df95406`): the successor ships as **Teaching 2.10.0 on the existing pointer**, proven against Preview 120's own vendored code (`tests/preview120.test.ts`). Staged build with the three calibration lessons: 167 lessons, inventory 186 rows / 2,046 occurrences through `sg.50.WTMF`. See `curriculum/ang100/RELEASE.md`.
  - Access merged (`1366f4a`): anonymous adult identity, migration `005-access.sql`, shared pools (A$10/identity/month; anonymous A$60/month, A$15/day, A$40 unverified), report and delete endpoints. Platform 119/119.
  - Live merged (`4e12664`): on-device full-SGGS matcher; corpus proof 60,555/60,555 IDs, 4,261/4,288 mid-line fragments exact, 0 out-of-SGGS locks; Japji recognition 82.4% held-out (target 90% not met); singing and non-Japji unvalidated (no licensed clips); cloud adapter wired but off (`SS_LIVE_CLOUD`), Transcribe denied by SCP `p-vdr8qv6h`. Platform 127/127, app verify 234/234.
  - Batches N1 (Angs 50–57) and R1 (Angs 14–19) started from `scripts/workflows/author-batch.workflow.js`.
- **24 Dec 2026, ~17:00** · The account's individual spend limit stopped every agent and both batches (14 N1 + 14 R1 jobs failed; 5 N1 lessons written). Reset 17:30 Sydney. Resumed both workflows from their run IDs and resumed the Guide and design owners.
- **24 Dec 2026, ~19:50** · Staging: encrypted export `%LOCALAPPDATA%/SoulStride/snapshots/soulstride-staging-pre2412.dpapi` (plain SHA-256 `3e764917689263e00a689208f2684a127c3f71cae19b791c8a283b715e0e1f59`, 61 MB, 24 `soul.*` tables). Applied additive **005-access.sql** with `admin access-migrate`; grant check exact. Live v37 healthy afterwards (`/health` ok, `/v2/access` 200). Operator connections from this PC need `SS_OPERATOR_CONNECT_MS=15000` (TLS handshake ~4.2 s).

- **25 Dec 2026, ~04:00–05:00 Sydney** · Design merged (`764ad54`); Guide v3 merged (`f6d9d5a`). Integration verify 243/243, platform 142/142.
  - Staging migration **006-guide-readings.sql** applied (`guide-v3/release.ts migrate`, role check exact).
  - API: built `dist/index.js` (SHA-256 `ef443304…`), zipped as `%LOCALAPPDATA%/SoulStride/archive/api/operator-ang100-764ad54.zip` (SHA-256 `b34904595935563879515ac3a768bc2f45984b7e6fcc0bbc569a5aaed734e8d8`), published **Lambda version 38** without moving the alias; `test/candidate.ts candidate` passed 35 qualified requests; new `test/anonymous.ts candidate` passed (identity, consent gates, one Guide answer, renew, report, delete, renew-after-delete 401).
  - CloudFormation reconciliation attempted with a change set that only changed `CodeUri` to the tested zip: **failed "The security token included in the request is invalid"** — CloudFormation cannot use this `aws login` session's forwarded credentials (same failure as 14 Dec). Change set deleted; stack untouched (`UPDATE_ROLLBACK_COMPLETE`, template still on 18). **Owner action:** run a reconciling stack update from a credential type CloudFormation accepts (e.g. IAM Identity Center or a CloudFormation service role) using `s3://…releases…/api/v2/ang100-764ad54-b34904595935.zip`.
  - Alias `preview` moved **37 → 38** with revision guard (`b818e341…` → `12770a8e…`). Gateway: `candidate.ts gateway` 35/35, `anonymous.ts gateway` passed. Rollback: `aws lambda update-alias --function-name soulstride-staging-api --name preview --function-version 37 --revision-id <current>`; if Guide v3 is active, first move the Guide pointer back (below), because 37 rejects a schema 3 index.
  - Guide index **3143ee3d…** (schema 3, 4,365 readings over 889 passages) rebuilt deterministically, staged, staging-verified and **activated** over `64d2c715…`. Gateway smoke passed after activation. Rollback: `SS_GUIDE_DIR=… tsx guide-v3/release.ts activate 64d2c71517df8302798d15eab3342dc68286b2eb6566e5afa0aa287594173ccd 3143ee3d93a8eddf24110faa6990ede6323b8d50991e377853ce5d3977f81c75`.
  - Teaching pointer unchanged (2.9.0). Batches N2 (Angs 57–68) and R2 (Angs 19–25) running.
- **25 Dec 2026, ~05:00–13:45 Sydney** · Signed **preview 121** built from `6ba66bf` in clean worktree `C:/ss2412/rel` with `scripts/local-preview.ps1 -Build 121` (isolated Metro temp): `%LOCALAPPDATA%/SoulStride/SoulStride-121.apk`, 66,620,820 bytes, SHA-256 `c3a3a2c11dd855d1aa2f1384a81b113ce333b234959b7c958545c776e7b61010`, cert `d559166e…`, versionCode 121, bundled seed 2.9.0 `5dc80b17…`; `inspect-preview.py` gate passed; Gradle 20 m 56 s. Not yet installed or published. A second spend-limit pause (reset 08:40) interrupted N2/R2; both resumed from their run IDs. Installed-app QA of 121 started.

- **26 Dec 2026** · Batches R2 (`261d0ba`, 17 lessons), N2 (`1ec3e0a`, 19) and R3 (`2bb5a7f`, 16) committed: **87** new or rewritten lessons. Full compile found two validator gates the author check lacked (authored key position bias >85%, titles without script letters); nine lessons rotated with `scripts/ang100-rotate.cjs` (wording unchanged) and one title fixed; both gates now in `ang100-check.ts`. Staged 2.10.0 then compiled: 192 lessons, 64 archived, through `sg.68.PWTE`. Twenty audited Japji–Sohila lessons frozen (`5736eaf`) and revision batch V1 started (`scripts/workflows/revise-batch.workflow.js`, run `wf_d8f04f50-6b2`). N3 (`wf_cf4d7216-fab`) was cut off before any writer finished; relaunch.
  - Installed-app QA of 121 (evidence/ang100/android/README.md): clean installs on compact and large phones pass; invite-free Guide on device passes; LAB variants **122** and **123** built by QA (`SoulStride-122-LAB.apk`, `-123-LAB.apk`), silence 3/10/30 s held the passage with 0 false fresh matches and 1.2–1.5 s rejoin (lab replay). **Next family build must be ≥124.**
  - **D1:** emulators `SS1412Compact`, `SS1412Normal`, `SSPreview` and `SSRoot108` (Preview 120 upgrade state) were removed from `%USERPROFILE%/.android/avd` at about 23:58:59 on 24 Dec; ~14 GB of free space appeared at the same time. No command in this run's agent transcripts deleted them, the design owner confirmed it never touched them, and no other local Claude project references them. Cause unknown. The real-history upgrade check is therefore lost; QA is recreating a 120-seeded substitute (`SSUpgrade120`).
  - QA fixes `b6f403e`: D2 icon-font barrel import (1.8 MB of unused fonts), D3 Guide scroll restore after Read in context, D4 checklist for Android 13 permission revoke.

- **26 Dec 2026, evening** · V1 committed (`2043eaa`): 20 audited Japji–Sohila lessons revised, blind-solved and verified (`sohila.1` fidelity fixed). Release review found six over-long read sentences; split at their own colons (`7ad4eeb`) and the sentence-length gate added to the author check; synthetic fixtures given short sentences (`d389c4b`). QA of 121 finished: everything that could run passed, including a 120-seeded upgrade on new AVD `SSUpgrade120`, the LAB one-hour replay (3,599,000 ms, decode p95 171 ms, 456 MiB peak) and 3/10/30 s silences; the real-history upgrade remains unverifiable (D1).
  - **Interim Teaching 2.10.0 published on staging.** Built in clean checkout `C:/ss2412/edition` at `7ad4eeb` (no in-progress files): manifest `813e8acb4ba04780064131dd538873ed71a4f90ea85899870d020cdbcf2729bf`, 191 lessons, 2,292 profiles, 47 archived, inventory 216 rows / 2,737 occurrences through `sg.68.PWTE` (next `sg.68.38NS`), manifest 386,490 B. Checks: verify 243/243 (incl. Preview 120 acceptance), appendix successor check (0 undecided), choice review, teaching review 0 blockers. `course-admin stage` (objects verified on upload) → `activate 813e… 2.10.0 2.9.0` → active `verify` 505 objects → `test/candidate.ts gateway` 34 requests incl. successor continuity. Ledger `4febbcc`. Rollback: `SS_COURSE_BUILD=next SS_COURSE=verified tsx course-admin.ts activate 5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a 2.9.0 2.10.0`.
  - Edition chaining (2.11.0 over 2.10.0 and the 2.9.0 seed) handed to the compiler owner; no further activation until it lands. N3 relaunched.

- **28 Dec 2026** · Weekly spend limit reached on 26–27 Dec (reset 28 Dec 14:00 Sydney). Build 124 (QA fixes `b6f403e`) was stopped by Claude Code for low system memory before Gradle finished; held until RAM frees (the PC is shared with the owner's apps). Edition chaining merged (`d9f397a`, `441d316`, `ce9930b`, `17c02a4`; integration `0ae5763`): published 2.10.0 manifest stored at `curriculum/editions/2.10.0/manifest.json`; `next` is **2.11.0 after 2.10.0**; builds must be accepted by 2.9.0 and 2.10.0 and roll back only to 2.10.0; Preview 120's vendored code tests the chain; delivery gate, appendix port and ledger follow it. `RELEASE.md` lists the per-edition steps. Choice review's 100,089 "near" pairs split into 100,021 short prompt stems across lessons (situation carries the specifics) and 68 within-question option pairs, all sampled in archived 2.7 Siree lessons awaiting rewrite. N3 relaunched again.

- **28 Dec 2026, evening** · N3 committed (`e5d4669`, 24 lessons; staged 2.11.0 then compiles 215 lessons through `sg.81.6CAU`, 47 archived). R4 cut off by a session limit, resumed (`wf_1f1f62b9-b55`). Drive C fell to 1.0 GB free: Windows had grown `pagefile.sys` to 17 GB (peak use 14 GB) under memory pressure from the owner's apps and the run; page-file settings were not changed. Reclaimed space by removing this run's merged, clean worktrees `edition`, `course`, `access`, `design`, `guide`, `live`, `verify` (junctions unlinked first; shared node_modules verified intact): 9.7 GB free. Remaining worktrees: `int`, `lessons`, `rel`. The previous run's 13 Dec worktrees under `%LOCALAPPDATA%/SoulStride` (about 30 GB) were left for the owner to decide.

## Next concrete job

Finish batches N1/R1, commit their lessons, launch the next batches in source order (`scripts/workflows/jobs.py` over `curriculum/ang100/drafts`). Merge Guide and design when they report. Then build API v38 from the integration branch, reconcile the template drift (18 → current) with a reviewed change set, deploy to the staging alias with rollback to 37, run gateway checks, switch the Guide index if verified.
