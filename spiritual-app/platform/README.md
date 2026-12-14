# SoulStride staging API · family preview 120

## Verified 15 December 2026 · Preview 120

The dedicated Sydney API’s `preview` alias is on published version **37**. Mobile and service source are pinned to `9d955f10cbe2000967c6cc7b1765ea597d222183`. The two compiled server bundles agreed. The qualified Lambda archive SHA-256 is `c42bdee709a851da156588c85c164b2146fe3edcbbb1a1227d73602ba6f0da16`. Compare the decoded AWS CodeSha256 against the archive, never against a source tree or the unpacked file. Both the qualified function and the live API passed 35 requests including guest isolation, sign-in, consent, cancellation, logout, prior content access, continuity, reader windows, Roman search and rejection of an unknown digest. [Actual responses and limitations](../evidence/120/GUIDE.md).

The release stack is healthy. An earlier API stack update failed and completed rollback at 2026-12-14T10:41:49.831Z. The last stack template still specifies 18. The active alias was updated directly from 24 to 37 after comparing configuration and code and checking for concurrent changes. **Do not redeploy that old template as-is.** Reconcile its version and review the change set before the next infrastructure update. A changed stack event invalidates the installer exception. To recover the service, check the account, region, version 24 configuration and current alias revision. Move only the staging alias from 37 back to 24 with the current revision condition and repeat the gateway checks. Keep the database, prior versions and encrypted recovery export.

Teaching 2.9.0 serves 166 stories. Its 185 progress identities are preserved. 2.8.0 remains available for a separately verified, transactional content rollback. 2.7.0 remains pinned for earlier clients and the legacy channel is untouched. Check the [ledger](../curriculum/ledger.json) and [operations guide](../OPERATIONS.md) before a pointer change.

## Historical verification · Preview 115 · 14 December 2026

The dedicated Sydney stack `soulstride-staging-api` uses preview alias **18**. The deployed backend was built at `ae6e996713c60c3f91ea8784f00ede639e35b6e2`. Alias version **16** remains available for rollback. The [Android binary](../OPERATIONS.md) and [course manifest](../curriculum/ledger.json) are pinned separately. The release stack is `soulstride-staging-releases`. Keep the family download private and retain every older release. No production, main-branch or legacy Supabase changes are part of this deployment.

Only use the [Railway project](https://railway.com/project/c607ec9c-6087-481e-8143-9ceb97f3a8d6) in the shared workspace with all three IDs verified. Project `c607ec9c-6087-481e-8143-9ceb97f3a8d6`, staging environment `e4bf097c-de0d-4506-90d8-b61aa40c9f50`, service `c4d73e49-dabe-4c88-b3d0-d98565c7c8d4`, name `postgres-vector`, running successfully in Singapore. The database remains behind pinned TLS. The pre-change encrypted recovery snapshot is local to the release account, SHA-256 `f089e20f3b802632a6bda00a3951c76b5576422654bd7de2aad4f0396675fef4`. Preserve it separately from the earlier recovery rehearsal. The server uses the additive [Guide](002-guide.sql) and [delivery](003-content.sql) migrations alongside [001](001.sql). Do not run an old pilot seed on staging.

The final deployment compared the tested and packaged handler byte for byte. The change set affected the function code, its published version and alias. The prior working version has retention protection. The code hash, pricing model selection, alias, old version availability and health were checked after execution. No runtime role change was needed. The 29-request gateway exercise confirmed scope isolation, cancellation, reviews, repeated progress, three Ang windows, lesson blocks in all languages, search and rejected unknown object IDs. The v1 smoke check verified 1.8.0 plus retained 1.7.0, a 100-event upload and retry, isolation and logout. AWS integration uses Sydney Bedrock Qwen 3 235B A22B and Titan Embeddings V2, 256 dimensions. The [Guide evaluation](guide-v2/README.md) records latency, strengths, failure cases and test boundaries.

| Route | Caller and result |
| --- | --- |
| `POST /v2/access` | Public app bootstrap. Returns a rate-limited 900-second Reader grant |
| `GET /v2/current` · `GET /v2/objects/{sha}` | Reader grant. Current edition and verified immutable segments |
| `POST /v2/search` | Reader grant. Typed full-edition search |
| `POST /v2/reviews` | Member bearer. Separate repeat-review identities, preserving the v1 completion history |
| `GET /v2/consent` · `POST /v2/consent` | Member. Check, grant or withdraw versioned access, including managed approval |
| `POST /v2/guide` | Member with explicit consent. Short context and references tied to exact occurrences |
| `DELETE /v1/guide/{thread}/pending/{request}` | Member. Cancel an outstanding reply without exposing another member’s data |

The active segmented edition is **2.7.0**, 493 objects including the manifest, fallback **2.6.0**. One inspection recomputed all 60,555 canonical, lexical and semantically covered records and 5,731 embeddings. The count of interpreted focus notes in retrieval remains 64. The connection and release procedures in [operations](../OPERATIONS.md) take precedence over the historical commands below.

## Historical deployment · 13 December 2026

This section records earlier builds and v1 behaviour. The four-passage index, previous aliases and initial provisioning examples in this section describe the pilot. Current rates and limits appear below under Cost controls and rollback.

For version 3 the source template was unchanged. Packaging changed only the artifact digest. Local cfn-lint 1.63.0 passed. CloudFormation Guard passed five applicable S3 rules and skipped four inapplicable rules. The AWS update change set reached CREATE_COMPLETE with no validation failures reported. The stack reached UPDATE_COMPLETE. CloudTrail event history recorded management calls. No persistent trail was visible, so the audit window is limited.

The dedicated [Railway project](https://railway.com/project/c607ec9c-6087-481e-8143-9ceb97f3a8d6) is in the connected arnav-unlshd workspace. Target only the staging environment `e4bf097c-de0d-4506-90d8-b61aa40c9f50`, service `postgres-vector` and its 500 MB volume. Deployment `3c8ce685-a38c-4239-80da-55df1286dd16` uses [the pgvector image wrapper](railway/Dockerfile) in Singapore. Data travels between Sydney and Singapore. The pinned TCP host certificate negotiated TLS 1.3. Rotate its key, certificate and client trust before 13 December 2027 or when the proxy host changes. The non-owner runtime login has 10 connections out of 30. Use [provision.ts](provision.ts) only for that dedicated service. Keep migration and runtime credentials separate.

Sydney stack `soulstride-staging-api` serves HTTP v1 with migration 001 and Lambda alias `preview` version 3. The shared release bucket comes from `soulstride-staging-releases`. The latest change set updated only the handler and its version and alias. Version 2 was retained. Run [the rehearsal script](../scripts/rehearse-api.ps1) with `-Prior 2` for a temporary alias. The 3 → 2 → 3 rehearsal passed live health and index probes with the family route on version 3 throughout. Exercise the full service again before rolling back the live alias.

Version 3 batches reconnect writes in input order. One hundred progress events take three SQL statements within the transaction, plus two for an optional guest claim. Late conflicts still roll back the whole batch. The Guide reserves usage under the same member lock as retrieval, commits before dispatch, rechecks consent and thread generation, settles actual usage independently and reads the resulting balance under the final lock. The provider runs outside all transactions. The schema and access roles are unchanged. All 13 platform tests passed, including thread expiry and revocation during inference. Twelve native PostgreSQL clients contending for one remaining reservation produced one approval and eleven refusals.

During the root APK verification, the earlier server peaked at 10,753 ms. Version 3 accepted 100 synthetic events in 2,414 ms and retried them in 2,405 ms. Reusing an event ID with a conflicting objective returned HTTP 409 without changing saved data. The four Guide probes returned the expected citations in 6,717–7,043 ms. The first post-deployment CloudWatch sample from 10:27 to 10:31 UTC recorded 42 invocations with a maximum Lambda duration of 6,946 ms, zero errors, zero throttles and zero reported HTTP 5xx. Recorded usage across all tests was 892 micro-AUD with no open holds. The default report includes the prior version for one hour. To inspect just a recent deployment, supply `-From` with an ISO timestamp within the past hour to `scripts/staging-report.ps1`.

The hosted smoke [test/staging.ts](test/staging.ts) verified private pack bytes, separate accounts, explicit consent, retry and duplicate handling, session revocation, saved chat isolation and deletion. The next hosted runs retrieved 1.7.0 with 1.6.0 and then 1.8.0 with 1.7.0. Both refused a managed free-text request with no history, charge or reservation. The original staging test used adult accounts. A repeated quote and a fabricated quote abstained without inference. Four real model replies linked to the expected sources. English and its follow-up used `jp.292`, Hindi used `jp.292` and Punjabi used `sg.10.5PF1`. The requests took 4779, 4817, 4928 and 5123 ms and cost 255 micro-AUD combined on the internal card. The [Android result](../evidence/104/hosted.png) and [Reader jump](../evidence/104/hosted-citation.png) were a fifth hosted request. Together the two synthetic accounts spent 299 micro-AUD and held zero at the next check. The Android test invitation was revoked. All are synthetic assessments. The English suggestion was generic. This small set does not establish model quality for free-form conversations or for children.

Four passages covering 25 indexed lines provided the original v1 Guide context. Reading and authored lessons are independent of that index. Invocation text logging was off during testing. Run `npm run admin -- report` under the staging configuration for aggregate counts and the [local staging report](../scripts/staging-report.ps1) for provider errors and alerts. The migration operator is the only pack publisher.

## Earlier isolated tests · 13 December 2026

- Ran the migration twice against PGlite 0.6.3 with pgvector, bootstrapped the four reviewed passages from the source worker's `5106c4d`, and exercised the API handler with isolated user data. Run `npm ci`, `npm test` and `npm run build` from `spiritual-app/platform` after integrating the reader. Tests use the local TypeScript sources and no paid provider.
- On Windows with PostgreSQL 17 on PATH, `powershell.exe -NoProfile -ExecutionPolicy Bypass -File test/race.ps1` creates a disposable loopback cluster and exercises the accounting portion alone. One of twelve concurrent database connections reserved the last available amount. The other eleven were refused. The script stopped the server and removed that fixture.
- A **single real** [Sydney Nova Lite](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html) request from the local handler through the metered provider took 1,320 ms. A synthetic question about envy returned a brief reflection and the exact `jp.292` citation. 371 input and 14 output tokens settled at 46 micro-AUD after a 32,097 micro-AUD reservation. The SDK used the `soulstride` login profile, explicit `ap-southeast-2` and direct in-region invocation. The discovery API returned an active authorized model and no text invocation logging configuration. Check these again before exposing real questions. Keep invocation logging off.
- The twelve-case multilingual test uses a **stub** for prose. It checks English, Hindi and Punjabi retrieval of `jp.292` and `sg.10.5PF1`, Roman alias search, a job worry, diet, fabrication, repetition and unsupported questions. Separate assertions cover follow-ups, profile enforcement, history deletion and isolation, quota, timeout, fabricated output and retry behavior. The real English response was generic. This is early grounding evidence. Hindi and Punjabi model quality, physical citation links and real child-directed responses still need evaluation.
- The isolated suite never contacted legacy Supabase and simulated object storage and recovery. The integration run above separately exercised the real deployment. No microphone or real streaming session was tested here.

### Optional provider smoke

The smoke is deliberately outside CI. It uses synthetic credentials in a disposable database and **one paid** request. Each invocation is a new charge. Do not repeat a previous success without a reason. Check the provider permissions and current card first.

```powershell
$env:AWS_PROFILE='soulstride'
$env:AWS_REGION='ap-southeast-2'
$env:SS_BEDROCK_SMOKE='once'
npm.cmd run smoke:bedrock
Remove-Item Env:\SS_BEDROCK_SMOKE
```

## Historical v1 provisioning for an empty database

Do not use these seed or deployment commands for a live v2 system. The [current operator instructions](../OPERATIONS.md) preserve the active index and the release channel.

1. Create a dedicated staging database named `soulstride_staging` on an explicitly selected Railway Postgres service supporting `CREATE EXTENSION vector`. Keep the migration role separate from the Lambda login. Use a publicly routable TLS endpoint with a trusted certificate whose name matches the endpoint or documented TLS server name. The client verifies the certificate chain, peer name and `pg_stat_ssl.ssl`. A raw TCP URL without trusted TLS is insufficient. Set the connection limit on the non-owner runtime login and ensure it can accommodate the deployment below.
2. In a user-only file outside Git, store a JSON object with `url` set to the URL-encoded migration connection string and optional `ca` with its PEM trust chain and `hostname` for the TLS peer. Omit connection URL query parameters. Set `SS_STAGE_CONFIG` to that file's absolute path. Never put a password on a command line or use the old project as this endpoint.
3. Run the following from this folder. The CLI checks the staging name and verified TLS before running migrations. The migration needs database owner privileges plus permission to create the extension and the non-login role. The indexer validates the complete source context for each approved anchor, then replaces the active evidence in one transaction. It performs no inference. After migration a database administrator must grant `soul_api` to the non-owner login, for example `GRANT soul_api TO soulstride_runtime;` and set `ALTER ROLE soulstride_runtime CONNECTION LIMIT 10;`. Grant no owner, superuser or migration rights to this login.

```powershell
$env:SS_TARGET='soulstride-staging'
npm.cmd run admin -- check
npm.cmd run admin -- migrate
npm.cmd run admin -- seed
```

4. Store a **separate** runtime JSON object in AWS Secrets Manager under `soulstride/staging/` using the non-owner credentials and the same TLS format. The template grants read on the supplied secret ARN only. The Lambda retrieves it in memory and refreshes after five minutes. The AWS-managed Secrets Manager key is assumed. A customer-managed key needs a separate narrow decrypt grant.
5. The [HTTP API](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-resource-httpapi.html) is suitable for low-volume, short requests, with lower request cost than REST API and no provisioned capacity. The handler accepts API Gateway v2 proxy events, with 25 s Lambda timeout, 11 s model deadline, 512 MB RAM and at most one pg pool client per warm process. HTTP API throttling starts at 4 requests/s and burst 8. On 13 December the Sydney account reported 10 account concurrency and 10 unreserved. [AWS leaves 100 unreserved](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html) when setting a positive function reservation. The default `Concurrent=0` **omits** that setting. Do not set Lambda reserved concurrency to zero directly unless stopping traffic. Check actual `max_connections`, account limits and spare connections before launch. Idle clients can outlive invocations, so retain a database login limit and use a TLS pooler if necessary.
6. Package only this folder's generated `dist/index.js` using an existing private Sydney artifacts bucket. `SS_ARTIFACTS_BUCKET` and `SS_DB_SECRET_ARN` below are resource identifiers. The artifact prefix stays separate from signed APKs and user data. If the lead has already created a private release bucket, append `ExistingPackBucket=$env:SS_RELEASE_BUCKET` to the parameter overrides below after verifying that bucket blocks all public access. This reuses only the `preview/v1/` object prefix. Without that parameter a dedicated private versioned bucket is created. Run these [package](https://docs.aws.amazon.com/cli/latest/reference/cloudformation/package.html) and [deploy](https://docs.aws.amazon.com/cli/latest/reference/cloudformation/deploy.html) commands under the authorized staging deploy identity. No local SAM installation is needed.

```powershell
$env:AWS_PROFILE='soulstride'
$env:AWS_REGION='ap-southeast-2'
npm.cmd run build
New-Item -ItemType Directory -Path .aws-sam -Force | Out-Null
aws cloudformation package --region ap-southeast-2 --template-file template.yml --s3-bucket $env:SS_ARTIFACTS_BUCKET --s3-prefix api/v1 --output-template-file .aws-sam/packaged.yml
aws cloudformation deploy --region ap-southeast-2 --template-file .aws-sam/packaged.yml --stack-name soulstride-staging-api --capabilities CAPABILITY_IAM --parameter-overrides StagingDbSecretArn=$env:SS_DB_SECRET_ARN --no-fail-on-empty-changeset
$stack=aws cloudformation describe-stacks --region ap-southeast-2 --stack-name soulstride-staging-api | ConvertFrom-Json
$outputs=$stack.Stacks[0].Outputs
$origin=($outputs | Where-Object OutputKey -eq BaseUrl).OutputValue
$env:SS_PACK_BUCKET=($outputs | Where-Object OutputKey -eq PackBucket).OutputValue
Invoke-RestMethod -Uri "$origin/health"
```

Before the first deployment or any upgrade from the early preview, run the idempotent migration command above. It adds a random generation to each Guide thread. A pending reply can only update the exact generation it started with. Thread deletion, consent changes, profile changes and session revocation invalidate pending replies. Charges for previously dispatched inference still settle. During a schema upgrade, pause Guide traffic until older handlers have drained. Never roll Guide back to a handler that ignores the generation.

The health response must show `ok`, `schema:1` and `guideIndexed`. Before inviting testers, exercise a clean sign-in, a progress round trip and a quoted link. Check the incoming and outbound certificate chain and database connection headroom under load. The SAM template passed cfn-lint 1.63.0 locally for ap-southeast-2 and the Lambda bundle loaded in Node. Provisioning, private TLS, provider-side logging settings, provider pricing, and rollback must be checked again on the selected staging service.

## Sessions and recovery

The operator issues one random 256-bit invite per member. The table stores a hash and a stable UUID. Each phone gets an opaque one-day bearer after sign-in. Reusing an invite on reinstall preserves the same budget and progress. No public account creation or email matching. Treat the invite as sensitive, including when sharing it. Output files must be new, in an owner-only directory outside the repository. No date of birth, name or reflection is required. A managed invite enforces the child setting even if the client requests an adult profile.

```powershell
npm.cmd run admin -- invite adult $privateNewFile
npm.cmd run admin -- invite managed $privateNewChildFile
npm.cmd run admin -- consent $subject enable
npm.cmd run admin -- consent $subject disable
npm.cmd run admin -- revoke $subject
npm.cmd run admin -- prune
```

Only enable cloud Guide use after consent, with a parent for managed profiles. Disabling it removes thread data. Revoking also disables sign-in and existing tokens. A managed account cannot store chat text. Its Guide requests must match one of the on-screen presets in the selected language and scope. The server rejects free text before creating a thread or sending a question to the provider. Other accounts opt in using `remember:true` per request. Otherwise the server holds only the last line ID for follow-ups, expiring after 20 minutes. Saved threads expire after 30 days without activity and hold the most recent 40 turns. Expired rows cannot be read. Sign-in and the operator prune command clean them up. Schedule the latter daily on staging. App logs emit status/failure categories without raw questions or credentials.

Guest sync uses an optional high-entropy UUID `x-guest-claim` header for the first migration. A unique constraint binds its hash to one member. Repeating a completion or review returns its original event. A different account cannot claim the same guest batch. Keep guest keys separate from account keys and retire locally claimed events only after acknowledgment. Progress is self-reported study state and has no spending authority.

The scoped ACL rehearsal in `legacy-proposal.sql` applies **only** to a mock `legacy_preview` schema with synthetic users. The tests reproduce unrestricted writes and exposed progress, restrict content to read access, remove app writes and limit signed-in progress reads to `auth.uid()`. A live policy change would require a separate migration with an audited policy inventory, preserved backup and explicit authorization. See [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

For an approved offline identity claim, the owner can use `npm run admin -- link <absolute-private-claim-file>` with `SS_TRUSTED_JWKS` pointing to a separately verified public key set from the exact legacy project. The claim file holds only `invite` and a fresh `token` (the claimant's signed access JWT). Keep both out of logs and discard the file after verification. The operator checks [asymmetric JWT](https://supabase.com/docs/guides/auth/jwts) signature, issuer, authenticated role and audience, expiry, a ten-minute issue window, a nonanonymous subject and invite ownership. This only links the stable UUID once. Verified legacy progress stays in the access-controlled backup until an explicit lesson-ID mapping exists. Unverifiable legacy tokens and managed accounts require operator recovery. No application passwords or tokens are retained by the database.

## V1 compatibility

All private requests use `Authorization: Bearer <token>` over HTTPS. The health probe, invite exchange and v2 Reader grant request are unscoped. Private v1 replies use `Cache-Control: no-store`. No token may be put in a URL.

| Route | Payload and result |
| --- | --- |
| GET /health | Schema and index readiness |
| POST /v1/session | `{invite}` → `{token,subject,expiresAt,managed,cloud}`. Eight requests/minute/IP |
| DELETE /v1/session | Revoke current bearer |
| POST /v1/progress | v1 ProgressRequest → ProgressReply. Send empty events to read, up to 100 per upload |
| GET /v1/budget | v1 Budget in micro-AUD, calendar reset in UTC |
| POST /v1/guide | v1 GuideRequest → GuideReply. Eight questions/minute/member. `scope` omitted, `all`, `sggs`, `japji`, `japji-sahib` or a known passage ID |
| GET or DELETE /v1/guide/{threadId} | Saved history for this member or delete confirmation |
| GET /v1/manifest | v1 Manifest for the compatible preview |
| GET /v1/packs/{version} | Exact bytes of current or immediately previous pack |

IDs accept 1–96 alphanumeric characters plus underscore, period and hyphen. Requests are limited to 32 KiB and 60 per member per minute. HTTP 400 is invalid input, 401 needs sign-in, 409 is an already-used request or guest claim conflict, 429 is a short cooldown. A paid request ID is never dispatched twice. A repeated request for a lost response is rejected without a second charge. Recover saved history if available. A weak result uses `uncertain`. A provider failure, expired card or disabled service gives `unavailable`, while exhausted funds give `limit`. The Guide never serves generated scripture. Both Guide routes use the active retrieval index. The four-passage pilot remains available as a fallback when no full index is active. The current v2 context, retrieval, response validation and consent are documented in the [Guide release record](guide-v2/README.md).

## Cost controls and rollback

The meter uses an advisory transaction lock per member. A Guide attempt holds up to 8,192 embedding tokens, 332,000 combined input tokens, 768 answer tokens (384 for managed profiles) and 16 tokens for one semantic check of a selected source. Each generation call admits at most 300,000 input tokens. Only an answer receipt showing at most 32,000 input tokens allows that second call. A future relay window holds at most 15 seconds. The single A$10 monthly pool resets at UTC month boundaries. Unknown outcomes stay held, including a lost network reply after possible dispatch. An unused reservation expires and a late confirmed actual can be reconciled. No automatic stream endpoint is enabled. A future relay must close both ends on abort, meter each interval separately and validate actual billing granularity. Do not keep an hour-long microphone session in an HTTP Lambda.

| Input | Sydney basis |
| --- | --- |
| Qwen 3 235B A22B | [Sydney catalog](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonBedrock/20261211204013/ap-southeast-2/index.json) US$0.2266 input and US$0.9064 output per million tokens. SKUs S6S262W8M2584SQV and CTDGQ966MVU9K297 |
| Titan Embeddings V2 | Sydney SKU G5Z77SJV36KW79WS, US$0.000026004 per thousand tokens |
| Nova Lite | [AWS December catalog](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonBedrock/20261211204013/ap-southeast-2/index.json) US$0.000063 input and US$0.000252 output per thousand tokens. Effective 1 December 2026 |
| Streaming audio | [AWS November catalog](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/transcribe/20261121010841/ap-southeast-2/index.json) US$0.0001667 per second. Effective 1 November 2026 |
| FX | [RBA 11 December 2026](https://www.rba.gov.au/statistics/frequency/exchange-rates.html) USD 0.6494 per AUD plus a 10% internal margin |

`pricing.ts` expires on 10 January 2027 UTC. Refresh all pinned SKUs and FX together, advance the card ID, and rerun the cap and rollover tests before any renewal. Missing or stale pricing blocks paid work. At these rates the raw transcription estimate is about A$4.07 for 240 minutes or A$5.08 for 300, before interval rounding. Guide and transcription inference share the limit. Railway tenancy and fixed infrastructure, Secrets Manager, API requests, compute, transfer, tax and any future relay costs are excluded from that estimate. No staging bill or measured relay pricing is available. Track these separately and include additional variable rates before considering a future cloud listener. Preview 115 uses local speech inference. Hosting estimates require the selected Railway plan and actual usage.

For historical v1 only, use `npm run admin -- publish <validated-pack.json> <origin>` with `SS_PACK_BUCKET` set to the stack output. This invokes the shared editorial validator, [conditionally creates](https://docs.aws.amazon.com/AmazonS3/latest/userguide/conditional-writes.html) an immutable private object keyed by SHA-256 and confirms its bytes before switching the manifest pointer in a transaction. Keep each pack under 4 MiB. Always check the same HTTPS origin before sending the session token. The app must compare exact bytes against the digest before installation. `npm run admin -- rollback <current-version>` moves one step back atomically. The old pack stays private. Never reuse an old version number with different bytes.

For an API rollback, redeploy the previous retained packaged template and artifact to the same staging stack with the same secret. Keep the additive schema and existing user rows. Point to the last verified revision with the transaction guard in the [Guide release tool](guide-v2/README.md) if necessary. Review invocation errors, throttles, duration, unknown holds, rejected requests and active connections from aggregate metrics. Set alerts against observed staging traffic after a baseline exists. Logs and CI artifacts must never hold invite files, personal snapshots, raw exchanges or access URLs.
