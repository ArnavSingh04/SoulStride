# SoulStride private Android preview

## Install or update

On the release PC use `%LOCALAPPDATA%\SoulStride\Install-SoulStride-120.html`. Scan its QR on the Android phone or transfer `SoulStride-120.apk` from that same folder. The owner’s older root files and the previous release are preserved. Use the versioned file above. A link is usable by anyone who receives it until **22 December 2026 at 1:56:35 am AEDT**. The expiry only affects the download. Never paste the URL, the QR, the HTML or an invitation into public issues, Git or CI.

Android 7 or later, arm64 or x86_64. If Android requires it, temporarily allow this file manager to install apps and restore the setting afterwards. The button for an existing **SoulStride Preview** must offer an update. Stop if it asks to uninstall. Guest data belongs to the installed app. The original SoulStride uses a separate Android sandbox. Start online for the latest lessons and full Granth access. The ten selected paaths, Angs 1–13 and the two starting lessons have a local path.

[Release evidence](evidence/120/README.md) · [verification and recovery](STATUS.md) · [content ledger](curriculum/ledger.json) · [staging](platform/README.md) · [Live evidence](bench/README.md)

## Release records

The Android package is `com.soulstride.spiritualapp.preview`. Preview 120 is app version 2.0.0 with bundled Hermes code. OTA is disabled. The signing certificate fingerprint is `d559166e86694c8224e5f557aee32206aa98211cb4226d08186cb0f542d9f3da`. QA versions 109–111 have a separate audio input. Build 112 measured arm64 only and 113–114 tested earlier editorial passes. 116 was a lab build. 117–119 were verification builds. Only 120 is for this distribution.

| Build | Git commit | Pack | APK SHA-256 |
|---|---|---|---|
| 101 | `688cbc35830ad7447e5faa2c77cf722b94e78d8f` | 1.0.0 | `22891c04952c5632b09084bab393de415caedecf926b4567ce0426a18ca6503c` |
| 102 | `7803a6829ef8871215922d20d0a33d03d5d0b69e` | 1.1.0 | `cd7cb4129b2930c82bcb81ffa321a8ef33bf8dca5875176ac5f692af9caaa0b6` |
| 103 | `3e9f9fe6325778c36f6ecd62b76a45c63767116a` | 1.2.0 | `2553c0234216612e9d84ac620ece244a9a565cf1edba5c01552d32c079fe15ef` |
| 104 | `da81d98d2b5f70025a0a446cdc6475b5f4de207a` | 1.3.0 | `b81c5211e17369a6b43796986a743da1f3b854bd0e666e136d12bbb4905a98c5` |
| 105 · QA only | `7b787d7888f07c305689fec4ab6792e2d03dfb62` | 1.6.0 | `d3b464856e644c0b338b44bb3751696da0ed9ca870113c46224f1a2ccc7b9d87` |
| 106 | `5a0aad96f7b77ebc61ac38d1d693d1106d146f02` | 1.7.0 | `b785edc9f0fee5e8e03dbde6c2289783edac4ef36ca8be805ba7709bebc18ee7` |
| 107 · review | `88472ddb9d5a5cd58457ace4005abced450f94b7` | 1.8.0 | `d7a28026502b01e8de9f87ed86a05b9628a3c14529454b6e4c16a1929d90bb99` |
| 108 | `c3994033d0a0aa99cd32256b4febd88b2c12a561` | 1.8.0 | `968f2698572f9fb9e261a50172113b2a1b36481d877ab94edf90f62f6da99f39` |
| 115 | `83e4533daef56aa81d99fdbcebe2e67ee48ec0fd` | 2.7.0 | `7a5058835980bab24b18e43a87b021eb644a8f8acbc3056fbfd3499df47a9d31` |
| **120** | `9d955f10cbe2000967c6cc7b1765ea597d222183` | 2.9.0 | `40a88402e25ad8677f5c22fe23a732e326b16cce4a806b1e75bc6fac5c84cf00` |

Preview 120 is 62,564,376 bytes. Its seed manifest has SHA-256 `5dc80b17cc83ff87d635680a781db385e1eea6c6ee3da44adfeaf9f276a0209a`. The Teaching channel updates compatible lessons independently of Android. The earlier v2 channel remains at 2.7.0. V1 1.8.0 stays at `e3531a13019a168d2208d0c214a6c89f207be8a68f75a9a71da46c22cc27cf40`, with 1.7.0 retained. Keep those old objects, the encrypted staging recovery point, previous binaries, the protected signing files and the current manifests. The public repository never carries a new release binary.

## Reproduce and test

Use a short clean worktree at the exact binary source, under the same Windows user. Use Node 22.15 or newer, JDK 17, SDK 36, NDK 27.1.12297006 and CMake 3.22.1. This PC uses long paths and Ninja 1.13.2. Leave the old APK and all signing material in place. Run from `spiritual-app`. In PowerShell stop on any failed native exit.

```powershell
function Confirm-SoulStrideExit { if ($LASTEXITCODE -ne 0) { throw "Command failed ($LASTEXITCODE)" } }
$d = Join-Path $env:LOCALAPPDATA SoulStride
$env:JAVA_HOME=(Get-Item "$d/jdk-*/bin/java.exe").Directory.Parent.FullName
$env:ANDROID_HOME="$d/sdk"
$env:ANDROID_SDK_ROOT=$env:ANDROID_HOME
$env:Path="$env:JAVA_HOME/bin;$d/sdk/platform-tools;$d/sdk/emulator;$d/sdk/build-tools/36.0.0;$env:Path"
$env:CI='1'
npm.cmd ci
Confirm-SoulStrideExit
node --test scripts/ci-paths.test.cjs scripts/review-choices.test.cjs scripts/review-choices-delta.test.cjs
Confirm-SoulStrideExit
npm.cmd run pack:build
Confirm-SoulStrideExit
npm.cmd run verify
Confirm-SoulStrideExit
node scripts/review-choices.cjs
Confirm-SoulStrideExit
node scripts/review-choices-v2.cjs
Confirm-SoulStrideExit
node scripts/review-choices-delta.cjs
Confirm-SoulStrideExit
node --import tsx scripts/audit-reader.cjs
Confirm-SoulStrideExit
node scripts/ledger.cjs --v2 --candidate
Confirm-SoulStrideExit
py -3.12 -X utf8 -B sources/import_reader.py --fetch
Confirm-SoulStrideExit
py -3.12 -B sources/test_import.py
Confirm-SoulStrideExit
node sources/aids/repair.cjs
Confirm-SoulStrideExit
py -3.12 -B -m unittest discover -s bench
Confirm-SoulStrideExit
py -3.12 -B bench/family.py
Confirm-SoulStrideExit
Push-Location platform
try {
  npm.cmd ci
  Confirm-SoulStrideExit
  npm.cmd test
  Confirm-SoulStrideExit
  npm.cmd run build
  Confirm-SoulStrideExit
  $env:SS_GUIDE_MODEL='qwen.qwen3-235b-a22b-2507-v1:0'
  npm.cmd test
  Confirm-SoulStrideExit
  npm.cmd run build
  Confirm-SoulStrideExit
} finally { Pop-Location }
```

Expect zero importer differences. No paid model calls belong in CI. Test the disposable fixture build using the Android job in [preview.yml](../.github/workflows/preview.yml) and isolate it from the signing tree. The command `--fixture` depends on the test-only loopback build and a dedicated AVD called `smoke`. Use an isolated Metro cache by assigning a new temporary directory to `TMPDIR` and also `TEMP` and `TMP` on Windows for this build process only. Use a clean native tree. Run `python -B scripts/fixture_apk.py android/app/build/outputs/apk/release/app-release.apk` from a worktree that includes the CI gate before installing any disposable test client. A cached staging transform can otherwise survive an environment change. Production traffic, the release keystore and personal devices have no role there.

For a future build, choose an unused integer greater than every recorded local, lab and hosted build. Use a new clean worktree when native inputs change. Check that the protected files `preview.p12`, `preview.dpapi` and `rail/origin` already exist. The helper verifies the certificate before building and refuses to replace a file. Never generate a replacement key. Set `$build`, `$serial` and `$avd` for this test. Use dedicated emulators launched with host audio and cameras disabled, `-no-window -no-audio -no-snapshot`. Verify each AVD name before installing.

```powershell
$sha=(git rev-parse HEAD).Trim()
Confirm-SoulStrideExit
if (git status --porcelain) { throw 'Use the clean binary worktree' }
powershell.exe -NoProfile -NonInteractive -File scripts/local-preview.ps1 -Build $build
Confirm-SoulStrideExit
py -3.12 -B scripts/inspect-preview.py $build
Confirm-SoulStrideExit
if ($serial -notmatch '^emulator-[0-9]{4,5}$' -or !(adb.exe -s $serial emu avd name | Where-Object { $_ -eq $avd })) { throw 'Wrong emulator' }
adb.exe -s $serial install -r "$d/SoulStride-$build.apk"
Confirm-SoulStrideExit
py -3.12 -B -X utf8 scripts/android-smoke.py --serial $serial --avd $avd --family all
Confirm-SoulStrideExit
```

Repeat the guarded replacement install on a **different** AVD seeded on 115 with two completions, 50 XP, Japji line 292 and a bookmark, plus two Jaap sittings including line 7. Use `--upgrade` instead of `--family all` on that instance. Never clear data or uninstall for this check. Capture reminder state before and after. Use separate output folders with `--out`. The optional `--timings` mode requires the separate observer from `scripts/android-metrics`. Neither the fixture nor that observer ships in the family APK.


## Private accounts and guest data

From the Ang 100 access change (not yet deployed), no invitation is needed for Guide. An adult allows questions, confirms 18+, and the phone registers its own anonymous Guide ID. Family invitations become optional, renew silently on their phone and keep managed (parent) profiles as described below. Limits, threat model, deletion, reports and the deployment order are in [platform/README.md](platform/README.md#anonymous-access-and-spending-ang-100). The paragraph below describes Preview 120.

The owner invitation remains in protected local storage. Each person needs their own invitation. Use the Guide tab, enter the invitation in the protected field and choose whether to allow questions. Never submit a real invitation to a test account. Invited progress is separate. Importing the eligible guest events takes an explicit confirmation. Signing out returns to that device’s guest. The invitation represents an account and can outlive the one-day session. Keep recovery materials private.

The staging API, downloads origin and inference run in Sydney. The dedicated database is in Singapore. [Account operations](platform/README.md) and [the phone privacy notes](mobile/guide/README.md) detail the boundaries for guest data, revocation, recent replies, optional sync and managed profiles. Public reading and lesson access uses a short-lived guest grant. No database or model key is embedded.

The experimental Live option downloads a checked model on demand. It uses the Android foreground microphone permission only on intentional Listen, keeps audio on the device and ends on exit. Manual search can send the phrase typed to the staging search endpoint. Keep incidental or identifying material out of search. The family build has no recorded test source. No cloud speech is enabled.

## Private publishing and recovery

1. Use only the dedicated [staging service](platform/README.md) and profile `soulstride` in `ap-southeast-2`. Confirm the account, stack IDs, release store, Railway service and recovery snapshot. Keep the v1 channel immutable. For v2 use `course-admin.ts` in the platform directory with the environment below. Verify the caller and review the current write target before any changes. Stage and verify every immutable object before changing a pointer. Activation takes the expected prior version under a transaction lock.
2. From the clean signed source worktree, with the same SDK environment, run `node scripts/private-release.cjs $build $sha --check`. It inspects package identity and bytecode, protected origins, SQL registration, encrypted storage and the active manifest. Run `node scripts/private-release.cjs $build $sha` only for a tested binary matching the active edition. Then run `node scripts/check-install.cjs $build $sha`. The second helper rasterises the actual inline SVG, decodes it, checks the button, certificate, version and expiry, tests anonymous denial and hashes the entire signed response. Do not run the publish helper simply to inspect an existing page. It issues a new expiring link and replaces the local page.

   For 120 the mobile, installer and API code are in the same clean source commit. Use build `120` at the source above, with the active 2.9.0 manifest. Check the [staging recovery note](platform/README.md) first. Confirm the release stack is complete, the reviewed API rollback event is still the latest event, and the live alias has no weighted routing. Verify the current archive and alias before setting `$env:SS_QUALIFIED_API="37:c42bdee709a851da156588c85c164b2146fe3edcbbb1a1227d73602ba6f0da16"` for this release. Leave `SS_RELEASE_SOURCE` unset when operating directly at that commit. A separate operator checkout can point it at the clean pinned source in the same repository only when the intervening changes are restricted to service, installer or evidence. Use a new verification after any infrastructure change.

3. After a compatible content-only release, recheck the existing installer with `check-install.cjs` at the original binary commit, and recheck content separately from the new course tree. The publication helper intentionally requires the current active manifest to match the binary. It never mutates an edition. Restore an expired link via a fresh validated release against the then-current content. Do not downgrade the family’s content simply to pass an installer check.
4. Preserve each encrypted APK and compiled pack in its own location. Rebuild the prior known-good application code under a higher, unused versionCode if a binary needs to be replaced. Preserve the signing key and recheck migration with real data on a dedicated synthetic device. Avoid downgrades, clearing data or using an unrelated signing identity.

### Inspect the active edition

```powershell
$env:AWS_PROFILE='soulstride'
$env:AWS_REGION='ap-southeast-2'
$env:AWS_PAGER=''
$env:SS_TARGET='soulstride-staging'
$env:SS_STAGE_CONFIG=Join-Path $d 'staging-secrets/migration.json'
$env:SS_PACK_BUCKET=aws cloudformation describe-stacks --stack-name soulstride-staging-api --query "Stacks[0].Outputs[?OutputKey=='PackBucket'].OutputValue" --output text
Confirm-SoulStrideExit
Push-Location platform
try {
  node --import tsx course-admin.ts status
  Confirm-SoulStrideExit
  node --import tsx guide-v2/release.ts verify 64d2c71517df8302798d15eab3342dc68286b2eb6566e5afa0aa287594173ccd
  Confirm-SoulStrideExit
  node --import tsx course-admin.ts plan
  Confirm-SoulStrideExit
} finally { Pop-Location }
```

In the matching app worktree after `npm.cmd run pack:build`, obtain `$digest` from the reviewed [ledger](curriculum/ledger.json) independently of the local manifest. In `platform`, `node --import tsx course-admin.ts verify $digest` compares every active registration and file. Keep the same checked variables. For future changes set `$env:SS_COURSE='verified'` only after confirming the service and clean tested source, then use `stage $digest` followed by `activate $digest $targetVersion $expectedVersion` on that same CLI. To roll back to a retained predecessor, use its verified digest and version with the current version as the expected value. Confirm the channel, restart the test phone, verify the exact unfinished step, progress and cached prayers, then rerun the gateway checks. Course rollback affects neither user progress nor the Guide pointer. Record new publications using `node scripts/ledger.cjs --v2 $sha $testedBuild $nextId` from the app directory.

For the API, preserve the additive schema and encrypted recovery export. Inspect the retained previous version and known working index before a change. Use the [Guide release procedure](platform/guide-v2/README.md) for a pointer change and a reviewed stack change set for API code. Keep the preview alias scoped to staging. Do not seed the old four-passage data over the live index. Do not touch the legacy Supabase project. The older isolated restore rehearsal remains available via `node scripts/preserve.cjs 1797134145004.dpapi` on the original Windows account.

## Cost and observability

Run `powershell.exe -NoProfile -NonInteractive -File scripts/staging-report.ps1` with the current card selected by setting `$env:SS_GUIDE_MODEL` to `qwen.qwen3-235b-a22b-2507-v1:0`. Inspect every Lambda error, throttle, HTTP 5xx, duration of at least 9 seconds, open hold, unknown dispatch, expired thread, high connection count, 80% budget warning, missing index or near-expiry price card. The script reads the last hour. Its legacy index count is for v1. Use the separate Guide verification command above for full-corpus coverage. Review the [recorded timing warning](evidence/120/README.md) before any wider rollout. Use the staging operator’s `npm.cmd run admin -- prune` for expired records after review. No new automation, persistent service or alert subscription was installed.

The shared A$10 per member per UTC month applies to variable Guide and Live usage. Refresh and verify the [price card](platform/pricing.ts) before 10 January 2027 UTC. Paid calls fail closed on expiry. The on-device experimental listener adds no inference charge to the meter. Account separately for the model download, Railway, private object storage, logs, requests, distribution and other hosting. See [observed Guide usage](platform/guide-v2/README.md) and [Live assumptions](bench/README.md). Never retry an uncertain billed request automatically.
