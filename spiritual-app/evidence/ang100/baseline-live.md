# Ang 100 · live staging baseline (read-only)

**24 December 2026, 13:32–14:03 AEDT (Sydney)** · verifier worktree `C:/ss2412/verify`, branch `claude/ang100-verify` at `3f563fc` · tool [`scripts/verify-live.cjs`](../../scripts/verify-live.cjs)

This records what the staging service actually served before any remote change in the Ang 100 run. Every remote call was a describe, get or list call, a SELECT inside a read-only transaction, or the anonymous app bootstrap. Nothing was deployed, moved, migrated, written, reset, rotated or invited. Origins, tokens, database URLs, secret ARNs and download domains are redacted.

## Result in one table

| Item | Recorded (15 Dec) | Live on 24 Dec | Verdict |
|---|---|---|---|
| AWS identity | account 056235108029, profile `soulstride` | 056235108029, role `AccountFullAccessRole`, `ap-southeast-2` | matches |
| API stack `soulstride-staging-api` | rollback completed 2026-12-14T10:41:49.831Z | `UPDATE_ROLLBACK_COMPLETE`, same last event, no stack event since | matches |
| Release stack `soulstride-staging-releases` | complete | `UPDATE_COMPLETE` (2026-12-13T04:43:35Z) | matches |
| `preview` alias | version 37, no weighted routing | **37**, routing `null`, revision `b818e341-568e-4d98-ad3e-2745b588d3ab` | matches |
| Alias code | archive SHA-256 `c42bdee7…0da16` | CodeSha256 `c42bdee709a851da156588c85c164b2146fe3edcbbb1a1227d73602ba6f0da16`, 430,150 bytes | matches |
| Deployed code vs Git | built from `9d955f1` | archive `index.js` byte-identical to `esbuild` of `platform/` at `3f563fc` (no platform code change since `9d955f1`) | matches |
| Stack template version | 18 (drift recorded) | template alias → `RequestsVersion2738118ee5` = **18** (`6b4beb08…`) | **drift persists** |
| Teaching channel (Preview 120+) | 2.9.0 `5dc80b17…`, fallback 2.8.0 | 2.9.0 `5dc80b17…` 457 objects, fallback 2.8.0 `8147798a…` 493 objects | matches |
| Course channel (Preview 115) | 2.7.0 `5d973899…`, fallback 2.6.0 | 2.7.0 `5d973899…`, fallback 2.6.0 `5e43910a…` | matches |
| v1 channel | 1.8.0 `e3531a13…`, 1.7.0 retained | `preview` 1.8.0 `e3531a13…`, previous 1.7.0 `8528a0de…`, 9 packs | matches |
| Guide index | revision `64d2c715…`, 60,555 lines, 5,731 vectors | build 1, revision `64d2c715…`, full record-hash reconstruction passes | matches |
| Client path | 2.9.0 served | `/v2/teaching` → 2.9.0 `5dc80b17…`; all 456 + 492 objects of 2.9.0 and 2.8.0 hash-checked, unpacked and byte-identical to Git builds; `/v2/current` → 2.7.0 `5d973899…` | matches |
| Bundled seed and APK 120 | seed `5dc80b17…` | seed manifest byte-identical to the served manifest, 72/72 bundled variants identical; APK 120 bundle carries the seed digest and all 456 chunk digests | matches |
| Recovery export | `f089e20f…` | present; newest export (14 Dec 16:46) predates 2.8.0 and 2.9.0 | **refresh before any write** |
| Transcribe | not used | **explicitly denied by an organization SCP** | blocks cloud Live speech |

## 1 · AWS (Sydney, `ap-southeast-2`)

Commands (all with `AWS_PROFILE=soulstride`, `--region ap-southeast-2`, `AWS_PAGER=''`): `sts get-caller-identity`; `cloudformation describe-stacks | describe-stack-events | list-stack-resources | get-template` (Original and Processed); `lambda get-alias | list-aliases | list-versions-by-function | get-function-configuration (--qualifier $LATEST, 37, 24, 18) | get-function-concurrency | get-account-settings`; `apigatewayv2 get-integrations | get-routes | get-stages`; `s3api list-objects-v2` (release bucket, `api/` and `preview/v2/` prefixes) `| get-public-access-block | get-bucket-versioning`; `cloudtrail lookup-events`; `cloudwatch get-metric-statistics`; `bedrock get-model-invocation-logging-configuration | get-foundation-model | get-foundation-model-availability | list-inference-profiles | list-guardrails`; `transcribe list-vocabularies | list-language-models`.

### Stacks

- `soulstride-staging-api` · created 2026-12-13T04:59:36Z · status `UPDATE_ROLLBACK_COMPLETE` · last update started 2026-12-14T10:41:41Z. The last event is still the reviewed rollback at **2026-12-14T10:41:49.831Z**. Cause: `Requests UPDATE_FAILED — The security token included in the request is invalid` (operator credentials expired mid-update). Parameters `ExistingPackBucket` (the release bucket), `Concurrent=0`, `StagingDbSecretArn` (`soulstride/staging/pg-v1-…`, redacted). Outputs `BaseUrl` (redacted, equals `rail/origin` used to build the APK) and `PackBucket`. Drift detection status `NOT_CHECKED` (not run: it is not a describe/get/list call).
- `soulstride-staging-releases` · `UPDATE_COMPLETE`, last event 2026-12-13T04:43:35Z (TLS bucket policy). Bucket `soulstride-staging-releases-releases-…` blocks all public access and has versioning enabled. 1,556 objects under `preview/v2/`.
- The deployed template is semantically identical to `platform/template.yml` in Git. The only difference is `CodeUri` (`dist/` versus the packaged artifact `api/v2/0db4d501…`, 407,096 bytes).
- CloudTrail (management events): no CloudFormation write between 15 Dec 00:36 AEDT and now. The only Lambda writes since 15 Dec 01:36 AEDT are `UpdateFunctionCode` at 01:38:36 and 01:41:35 and `UpdateAlias preview → 37` at **01:42:31 AEDT 15 Dec**. Nothing has touched the function since.

### Lambda `soulstride-staging-api`

| Qualifier | CodeSha256 | Bytes | Modified (UTC) | Managed by |
|---|---|---|---|---|
| `preview` → **37** | `c42bdee709a851da156588c85c164b2146fe3edcbbb1a1227d73602ba6f0da16` | 430,150 | 2026-12-14T14:41:35 | direct publish (outside the stack) |
| `$LATEST` | `c42bdee709a851da156588c85c164b2146fe3edcbbb1a1227d73602ba6f0da16` | 430,150 | 2026-12-14T14:41:35 | direct `UpdateFunctionCode` |
| 24 (documented rollback target) | `4d70b5d4326876d02deaa43a7314d07944cd66cfac728dd6f30d2ff723271c34` | 402,731 | 2026-12-14T10:18:21 | direct publish |
| 18 (stack template) | `6b4beb08f0f56c67dfe51aaca4903e0cc1879650b4676a935167a14efabbc880` | 407,096 | 2026-12-13T23:00:10 | stack, `DeletionPolicy: Retain` |

- 37 published versions (1–37) plus `$LATEST`. Nothing above 37. Only `RequestsVersion2738118ee5` (18) is a stack resource. Versions 1–17 were retained by earlier stack updates (`DELETE_SKIPPED`). Versions 19–37 were published outside CloudFormation.
- Configuration of 37, 24, 18 and `$LATEST` is identical except code: `nodejs22.x`, arm64, 512 MB, 25 s, same role, same three environment keys with identical values, `SS_GUIDE_MODEL=qwen.qwen3-235b-a22b-2507-v1:0`, no layers, tracing PassThrough, SnapStart off. No reserved concurrency. Account concurrency 10 (10 unreserved).
- All three HTTP API integrations (`/health`, `/v1/{proxy+}`, `/v2/{proxy+}`) target `soulstride-staging-api:preview`. Stage `$default`, auto-deploy, throttling 4 rps / burst 8, no access log.
- **Code provenance.** The v37 archive is not in the release bucket (`api/` holds 3 v1 and 7 v2 packaged artifacts plus one template; none is 430,150 bytes). It exists only on this PC as `C:/ss1412/app/spiritual-app/platform/.aws-sam/operator-c37.zip`, SHA-256 `c42bdee7…0da16`, equal to the AWS CodeSha256. Its single file `index.js` (1,595,764 bytes, SHA-256 `b0b25996930fe5f8e5b2baf10687f155aab049fd431ea542169c9d929f6c5d40`) is **byte-identical** to `esbuild lambda.ts --bundle --minify --platform=node --target=node22 --format=cjs --external:pg-native` run from `platform/` in this worktree, whose platform and shared sources are unchanged since `9d955f1`. No `operator-c24.zip` exists locally; version 24 remains published.
- CloudWatch for `soulstride-staging-api:preview`, 15–24 Dec (Sydney days): 198, 12, 2, 4, 0, 0, 2, 0, 0, 4 invocations before this run; zero errors and throttles; maximum duration 20,470 ms on 15 Dec (release-window testing), about 2.1–2.5 s since.

### Bedrock and Transcribe

- Model invocation logging: **not configured** (empty configuration).
- `qwen.qwen3-235b-a22b-2507-v1:0`, `amazon.titan-embed-text-v2:0`, `amazon.nova-lite-v1:0`: `ACTIVE`, `AUTHORIZED`, entitlement, agreement and region `AVAILABLE`. 55 inference profiles visible, no guardrails. No model was invoked.
- **Transcribe**: `ListVocabularies` and `ListLanguageModels` return `AccessDeniedException … with an explicit deny in a service control policy` for the operator role. SCPs apply to every principal in the member account, so the Lambda role is almost certainly denied too. `StartStreamTranscription` was not attempted (it would start a billed session).

### Template drift and what a safe reconciliation requires

Exact drift on `soulstride-staging-api`:

1. `Requests` code: the stack believes `api/v2/0db4d501…` (version 18 code `6b4beb08…`); the function's `$LATEST` is `c42bdee7…` (version 37 code).
2. `RequestsAliaspreview.FunctionVersion`: the stack believes 18 (`!GetAtt RequestsVersion2738118ee5.Version`); live is 37 at revision `b818e341-…`.
3. Versions 19–37 are unmanaged by the stack. All other resources (API, stage, routes, permissions, role, log group) match the template.

Hazards:

- Deploying the recorded packaged template unchanged is a no-op and reconciles nothing.
- Any stack update that touches `Requests` makes CloudFormation's rollback target the **template state (code `0db4d501…`, alias 18)**. If such an update fails after the alias update, the automatic rollback would move the live alias from 37 to 18, the Preview 115-era API, which predates the teaching channel used by Preview 120. That is exactly the inadvertent rollback the brief forbids. During the 14 Dec rollback CloudFormation re-applied the template's function properties (`Requests UPDATE_COMPLETE` at 10:41:47Z), so it does write the template state back to `$LATEST`.
- Repackaging from source produces a new zip whose bytes (timestamps) differ from `operator-c37.zip`, so Lambda would publish a new version even for identical `index.js`.

A safe reconciliation (lead only; none of this was done here):

1. Refresh credentials with at least an hour of validity (the last failure was an expired token).
2. Upload `operator-c37.zip` (SHA-256 `c42bdee7…`) unchanged as an immutable packaged artifact in the release bucket, and point a copy of the packaged template's `CodeUri` at it. Keep `ExistingPackBucket`, `Concurrent=0`, the same secret ARN and the same capabilities.
3. Create a change set, do not execute it yet. Expect only: `Requests` Modify (code), one new `RequestsVersion<hash>` Add, `RequestsVersion2738118ee5` Remove (retained, so version 18 survives), `RequestsAliaspreview` Modify. Reject the change set if it touches the API, stage, permissions, role or log group.
4. Immediately before executing, re-check: alias 37 at revision `b818e341-568e-4d98-ad3e-2745b588d3ab`, no weighted routing, no version above 37, `$LATEST` = `c42bdee7…`, stack still `UPDATE_ROLLBACK_COMPLETE` with the same last event. Because the code is byte-identical to `$LATEST`, Lambda should return version 37 rather than publish a new one, leaving the alias on 37. If the change set or result shows any other version number, stop and keep 37 by alias.
5. After executing, re-run `scripts/verify-live.cjs` (all sections) and the gateway checks. Only then deploy new code (which becomes 38) so that a failed update rolls back to 37, not 18. Keep versions 24 and 37 and the encrypted recovery export.

## 2 · Railway PostgreSQL (staging)

- Railway CLI 5.77.1, signed in to the shared workspace. Project `c607ec9c-6087-481e-8143-9ceb97f3a8d6` (`soulstride-staging`), environment `e4bf097c-de0d-4506-90d8-b61aa40c9f50` (`staging`), service `c4d73e49-dabe-4c88-b3d0-d98565c7c8d4` (`postgres-vector`) all match [platform/README.md](../../platform/README.md) and the operator records in `%LOCALAPPDATA%/SoulStride/rail`. The project also has a `production` environment (`bacf4a45-…`) that nothing in this repository targets. The CLI was not linked.
- Connection: documented operator config `staging-secrets/migration.json` (`SS_STAGE_CONFIG`), whose host and port equal the recorded Railway TCP proxy. Session `default_transaction_read_only=on`; one `REPEATABLE READ READ ONLY` transaction with `statement_timeout 25s`, `lock_timeout 2s`, `idle_in_transaction_session_timeout 120s`; ended with `ROLLBACK`. Confirmed in-session: database `soulstride_staging`, login `soulstride_migration`, TLS 1.3, `transaction_read_only=on`, PostgreSQL 17.12, pgvector 1.0.0.
- Not read at all: `members`, `sessions`, `progress`, `claims`, `threads`, `usage`, `limits`, `repeats`, `guide_consent`, `guest_access`. The verifier refuses SQL that names them. `soul.packs.url` was not selected (it contains the origin). The legacy Supabase project was not contacted.
- Schema `soul` has the tables of migrations 001–004 and nothing newer: `channel, claims, course_channel, course_objects, course_versions, evidence, guest_access, guide_batches, guide_builds, guide_channel, guide_consent, guide_lines, guide_spans, limits, members, packs, passages, progress, repeats, sessions, teaching_channel, teaching_versions, threads, usage`.

### Course editions

| Version | Manifest SHA-256 | Manifest bytes | Previous | Objects | Object bytes | Registered (UTC) |
|---|---|---|---|---|---|---|
| 2.0.0 | `563c9fb9…` | 103,038 | – | 265 | 21,909,602 | 2026-12-13 13:14 |
| 2.1.0 | `b2d90af8…` | 111,275 | 2.0.0 | 277 | 22,846,128 | 2026-12-13 13:38 |
| 2.2.0 | `de413cae…` | 111,275 | 2.1.0 | 277 | 24,097,953 | 2026-12-13 14:08 |
| 2.3.0 | `abde20c3…` | 118,390 | 2.2.0 | 289 | 24,538,104 | 2026-12-13 15:35 |
| 2.4.0 | `bc9a85e8…` | 133,149 | 2.3.0 | 313 | 25,412,264 | 2026-12-13 16:08 |
| 2.5.0 | `0e53b4e3…` | 155,464 | 2.4.0 | 349 | 26,548,026 | 2026-12-13 20:43 |
| 2.6.0 | `5e43910a…` | 206,730 | 2.5.0 | 433 | 29,477,763 | 2026-12-13 22:33 |
| 2.7.0 | `5d973899…` | 248,523 | 2.6.0 | 493 | 31,767,881 | 2026-12-13 22:48 |
| 2.8.0 | `8147798aacd068c570b4323922963a958072f37b817d772c07cf88d354e74f6d` | 358,797 | 2.7.0 | 493 | 31,709,842 | 2026-12-14 06:15 |
| 2.9.0 | `5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a` | 327,544 | 2.8.0 | 457 | 30,826,100 | 2026-12-14 13:30 |

All ten digests equal `curriculum/ledger.json` (`courseV2.published` and `courseTeaching.published`). `teaching_versions` = {2.8.0, 2.9.0}.

| Pointer | Current | Fallback | Clients |
|---|---|---|---|
| `soul.teaching_channel` | **2.9.0** `5dc80b17…`, 327,544 B, 457 objects (456 segments + manifest) | **2.8.0** `8147798a…`, 358,797 B, 493 objects | Preview 120 |
| `soul.course_channel` | **2.7.0** `5d973899…`, 248,523 B, 493 objects | **2.6.0** `5e43910a…`, 206,730 B, 433 objects | Preview 115 and older v2 |
| `soul.channel` (v1) | `preview` **1.8.0** `e3531a13…` | 1.7.0 `8528a0de…` | Preview ≤ 108 |

2.9.0 and 2.8.0 share 120 objects (the Ang windows); their union is 830. The API can serve 1,229 distinct objects across both channels' current and fallback editions.

### Guide index

- `soul.guide_channel`: build **1**, revision **`64d2c71517df8302798d15eab3342dc68286b2eb6566e5afa0aa287594173ccd`**, changed 2026-12-13T13:20:13Z. Only one build exists (created 2026-12-13T12:46:08Z): schema 2, embedding model `amazon.titan-embed-text-v2:0`, 256 dimensions, 5,667 text spans + 64 focus notes, 125 batches.
- `guide_lines` (build 1): 60,555 rows, seq 1–60,555 with no gaps, 60,555 unique IDs, 1,430 Angs (1–1,430, never decreasing or skipping), **4,031 lines on Angs 1–100**, 14–75 lines per Ang, 5,549 groups, 5,550 passages, 51 sections, 2 editions, 35 authors, 4,771 headings, 2,686 rahao lines; Roman, Devanagari, lexical and initials present on all 60,555.
- The ID order digest (`6ed2dbbc…`) and per-Ang count digest (`03898f51…`) equal the same digests computed from `sources/data/ang-*.json` in Git.
- `guide_spans` (build 1): text 5,667 spans tiling 1–60,555 exactly (0 breaks, 0 overlaps), 0 missing embeddings; focus 64 notes, 0 missing embeddings. `guide_batches`: lines 76 / 60,555, text 48 / 5,667, focus 1 / 64.
- `platform/guide-v2/publication.ts verifyIndex` run inside the same read-only transaction **passes**: manifest hash equals the revision, every stored batch hash reconstructs from the stored rows (including vectors), 5,731 vectors, 60,555 semantically covered occurrences.

## 3 · Real client path (anonymous)

Traced code: `mobile/segments.ts` → `mobile/delivery.ts channel()` → `POST /v2/access {}` (15-minute reader grant) → `GET /v2/teaching` (descriptor) → `GET /v2/objects/{sha256}` (manifest, then lesson blocks per locale and stage and Ang windows), each checked by `delivery()` for exact UTF-8 length and SHA-256 and by `acceptManifest`/`validateManifest`/`validateBlock`/`validateAngs` from `shared/v2.ts`. Server side: `platform/api.ts` → `content.ts grant / reader / current / objectBytes`. `/v2/teaching` reads `soul.teaching_channel`; `/v2/current` reads `soul.course_channel` (Preview 115). Objects are served only when registered to the current or fallback edition of either channel, after the Lambda re-hashes the S3 bytes.

Run `verify-live.cjs` with `SS_VERIFY_SECTIONS=aws,db,http`, 13:48:20–14:02:59 AEDT: 838 HTTP requests paced at 2 per second, one `POST /v2/access`, no member route. The API origin came from the stack output and equals `rail/origin`, the origin compiled into the APK.

| Request | Result |
|---|---|
| `GET /health` | 200 `{ok:true, schema:1, guideIndexed:true}` (`guideIndexed` reflects the v1 pilot table only) |
| `GET /v2/teaching` without a grant | 401 |
| `POST /v2/access {}` | 200, 43-character token, `ttl` 900 |
| `GET /v2/teaching` | `{sha256:"5dc80b17…0209a", bytes:327544}`, `application/json`, `no-store`. Equals `soul.teaching_channel` and `ledger.courseTeaching` |
| `GET /v2/current` | `{sha256:"5d973899…f55ef", bytes:248523}`. Equals `soul.course_channel` and `ledger.courseV2` |
| `GET /v2/objects/<random digest>` | 404 |
| `GET /v2/objects/<sha>` | `private, max-age=86400, immutable`, ETag equals the digest, gzip decoded to exactly the registered bytes |

| Edition | Served manifest | Objects hash-checked | DB registrations | `validateManifest` | Unpacked with the client validators | Byte comparison with Git |
|---|---|---|---|---|---|---|
| Teaching **2.9.0** (current) | `5dc80b17…`, 327,544 B | 456 / 456, 30,826,100 B with the manifest | 457, exact set and sizes | pass | 166 lessons, 336 lesson blocks, **1,992 variants**, 6,489 exercises + 1,992 recall = 8,481 scored items; 120 Ang windows = 60,555 rows in `sources/data` order | `npm run pack:build` in this worktree (13:32): manifest and all 456 objects **identical**; review digest `32b97e39…` = ledger |
| Teaching **2.8.0** (fallback) | `8147798a…`, 358,797 B | 492 / 492, 31,709,842 B | 493, exact | pass | 183 lessons, 372 blocks, **2,196 variants**, 8,664 exercises + 2,196 recall; 60,555 Ang rows | `git archive 80365d36` (ledger commit) built in a temporary folder: manifest and all 492 objects **identical**; review digest `d6b3fc35…` = ledger |
| Course 2.7.0 (Preview 115) | `5d973899…`, 248,523 B | manifest only | 493, exact | pass | 185 catalogue entries (blocks not downloaded) | not compared |
| Course 2.6.0 (its fallback) | `5e43910a…`, 206,730 B | manifest only | 433, exact | pass | 151 catalogue entries | not compared |

- **Bundled seed** (`dist/v2/seed.json` from this worktree's build): digest `5dc80b17…` equals the served digest; `JSON.stringify(seed.manifest)` is byte-identical to the served manifest; all 72 bundled variants (6 starter lessons × 12 profiles) are identical to the served lesson blocks. `mobile/delivery.ts acceptManifest` accepts the served 2.9.0 with this seed and accepts the served 2.8.0 as a rollback from 2.9.0, so a teaching-pointer rollback to 2.8.0 is acceptable to a Preview 120 client.
- **APK 120 on disk** (`%LOCALAPPDATA%/SoulStride/SoulStride-120.apk`, SHA-256 `40a88402…84cf00`, as recorded): its Hermes bundle contains the seed digest `5dc80b17…` and all 456 seed chunk digests, and neither `8147798a…` nor `5d973899…`.
- **Ledger**: lesson and variant counts for 2.9.0 (166 / 1,992) and 2.8.0 (183 / 2,196) equal `courseTeaching.published`.
- **Side effects** of this pass: the service stored one hashed guest grant (expires after 900 s) and per-minute `access`/`read` rate-limit counters (expire after 2 minutes), exactly as one app launch would, and served about 840 Lambda invocations with S3 reads. Earlier, `run 1` (13:45–13:46, AWS and database only) made no HTTP request.

## 4 · Mismatches

None. Both verifier runs exited 0 with zero mismatches against the recorded release, the ledger, the Git builds, the seed, the database registrations and the client validators.

Findings that are not failures:

1. Template drift: stack template version 18 (`6b4beb08…`), live alias and `$LATEST` 37 (`c42bdee7…`). See section 1.
2. `soulstride-staging-api` remains `UPDATE_ROLLBACK_COMPLETE` from the expired-token update on 14 Dec.
3. The live v37 archive is not in the release bucket. Its only byte-exact copy outside Lambda is `C:/ss1412/app/spiritual-app/platform/.aws-sam/operator-c37.zip`.
4. Transcribe is denied by an organization SCP.
5. Maximum Lambda duration 20,470 ms on 15 Dec (Sydney), above the 9-second review line in [OPERATIONS.md](../../OPERATIONS.md). Durations since then are about 2–2.5 s.
6. The newest encrypted staging export (`snapshots/soulstride-staging-pre1412.dpapi`, 14 Dec 16:46 AEDT, 20,206,118 bytes, SHA-256 `0bd5e8f3…`) predates the 2.8.0 and 2.9.0 registrations and the teaching pointer move. The recorded `f089e20f…` export (`soulstride-staging-pre1312.dpapi`) is present.

## 5 · Not verified, and why

- **Installed phone and upgraded app.** There is no device access by design. Only the APK file on disk was inspected.
- **Member routes** (`/v2/guide`, `/v2/consent`, `/v2/reviews`, `/v1/*`). These need a member session, and the rules forbid creating one. Guide answers, consent, metering and saved threads were not exercised. The Guide index was verified only at database level.
- **`POST /v2/search`** was not exercised (outside the requested path).
- **2.7.0 and 2.6.0 segment bytes** were not downloaded and were not compared with Git. Only their manifests and registrations were checked. `SS_VERIFY_FULL=all` adds them.
- **Transcribe for the Lambda role.** Not attempted, because `StartStreamTranscription` opens a billed session. The listing calls are SCP-denied for the operator role.
- **CloudFormation drift detection** was not run: `detect-stack-drift` starts an operation and is not a describe/get/list call. The drift above comes from resources, the template and the Lambda state.
- **Code of Lambda versions other than 37** was not compared with Git. There is no local archive for 24.
- **Railway deployment, volume and backups** were not inspected beyond the project, environment and service IDs and the live connection. The CLI was not linked, to avoid writing link state.
- **CloudTrail coverage** is event history only. No persistent trail was visible earlier.
- **Legacy Supabase** was left untouched as instructed.
- **Private tables** (`members`, `sessions`, `progress`, `threads`, `usage`, `guest_access` and the others) were deliberately not read, not even counted.

## 6 · What blocks a safe deployment

1. **Template drift (18 vs 37) must be reconciled first** (section 1). Until the stack's last-known-good state is 37, any failed stack update that touches the function can roll the live alias back to 18, the Preview 115-era API. Do not deploy the recorded packaged template, and do not use the stack for new code before the "adopt 37" change set.
2. **Preserve `operator-c37.zip`.** Keep `C:/ss1412/app/spiritual-app/platform/.aws-sam/` (do not clean that worktree) and upload the archive unchanged as an immutable artifact before reconciliation. Lambda version 37 itself remains the runtime rollback point.
3. **Fresh credentials** with enough lifetime for change-set creation, execution and verification. The last stack failure was an expired session token.
4. **A new encrypted recovery export** of the staging database before any migration or pointer change. No existing export covers the 2.8.0/2.9.0 state.
5. **Cloud Live speech through Amazon Transcribe is blocked** by an organization SCP in account 056235108029. This needs an organization administrator, or a design that does not call Transcribe from this account. It cannot be fixed from this role.
6. **Pointers to expect at change time.** Teaching activation must name expected version 2.9.0 (fallback becomes 2.9.0). The Preview 115 course channel (2.7.0/2.6.0) and v1 (1.8.0/1.7.0) must stay as they are. Guide activation must name expected revision `64d2c715…`. The live schema is migrations 001–004 only. Any anonymous-identity schema must be additive.
7. From the repository rather than live state: `platform/pricing.ts` expires 10 January 2027 UTC, and paid Guide calls fail closed after that.

The database content, the Guide index and the served course editions are consistent and do not block deployment.

## 7 · Re-run

From `spiritual-app`, with nothing secret on the command line (PowerShell):

```powershell
$d = Join-Path $env:LOCALAPPDATA SoulStride
$env:SS_TARGET='soulstride-staging'; $env:AWS_PROFILE='soulstride'; $env:AWS_REGION='ap-southeast-2'; $env:AWS_PAGER=''
$env:SS_STAGE_CONFIG = Join-Path $d 'staging-secrets/migration.json'
$env:SS_API_ORIGIN_FILE = Join-Path $d 'rail/origin'
$env:SS_EXPECT_API='37:c42bdee709a851da156588c85c164b2146fe3edcbbb1a1227d73602ba6f0da16'
$env:SS_EXPECT_GUIDE='64d2c71517df8302798d15eab3342dc68286b2eb6566e5afa0aa287594173ccd'
npm.cmd run pack:build                      # local build for the byte comparison
$env:SS_VERIFY_SECTIONS='aws,db'            # add ',http' and set SS_VERIFY_HTTP='anonymous' for the client path
node scripts/verify-live.cjs
```

Optional: `SS_VERIFY_FALLBACK_DIST` (a local build of the fallback edition, e.g. `git archive 80365d36 spiritual-app` built in a temporary folder), `SS_VERIFY_FULL=all` (also download the 2.7.0/2.6.0 objects), `SS_VERIFY_OUT` (aggregate JSON). Exit 0 means every expectation held; findings such as the template drift are reported without failing.
