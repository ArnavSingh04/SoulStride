# SoulStride private Android preview

## Install on Android

On the release PC, open `View-SoulStride.html` in the project root. It includes eleven captured screens, a link to `Install-SoulStride.html` for the private QR, and a **Save APK** button. The single local root APK has the same filename as the archived copy in public Git. Keep the private replacement unstaged. The original is backed up at `%LOCALAPPDATA%\SoulStride\archive\SoulStride-original-1.0.0.apk`. Before sharing with family, verify the three copies and QR from `spiritual-app`.

```powershell
node scripts/check-install.cjs 108 c3994033d0a0aa99cd32256b4febd88b2c12a561 --root
```

On the Windows release PC, open `%LOCALAPPDATA%\SoulStride\Install-SoulStride-108.html`. Scan the QR with the phone's camera. Alternatively copy `SoulStride-108.apk` from that folder to Downloads on the phone. Open it and follow Android's installer. If necessary, temporarily allow that file manager to install this APK, then restore the setting. Keep the original SoulStride installed. An existing **SoulStride Preview** installation should offer **Update**. Stop if Android wants an uninstall. Removing the preview deletes its guest data.

Build 108 needs Android 7 or later on arm64 or x86_64. Make the first run in airplane mode. Choose a language, stage and course. Open **When your friend gets the win you wanted**. Try one wrong answer, retry it, then close the app midway. Resume, finish, force-close and reopen. Home should show 25 XP and one completed objective. Replay in another language and check XP stays at 25. Test large type, TalkBack, quiet reminders under the phone's battery settings and actual local-day rollover. Read through the family's own Rehras edition before assuming the sequence matches.

## Release records

The 13 December root install ran on an Android 13 emulator. A fresh guest resumed the interrupted question after a forced stop, earned 25 XP and reopened offline. All four paaths, manual Follow Live, bookmarking and quiet reminders passed. Opening an actual reminder resumed Jaap Sahib at lines 7–12. A disposable account imported the guest record by choice. A second account stayed at 0 XP across a restart and opened the hosted Guide citation in the Reader. Signing out returned to the 25 XP guest. Both invitations were revoked. Physical phone checks remain open.

The signed Android package is `com.soulstride.spiritualapp.preview`, app version 1.1.0. These are standalone local release builds with bundled Hermes JS and no OTA. The optional API is v1 with migration 001. No cloud account is needed. The [screenshots](evidence/) contain only disposable emulator data.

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

The current QR expires on 20 December 2026 at 17:13 Sydney time. The local 102,314,581-byte APK stays usable. The signed download matched it byte for byte. Build 108 includes all 62 lessons and fixes the display of the two requirements for the Pauri 28 salutation. Use **Learn → So Dar** to read later stories and open the exact passage without changing a saved exercise. Practice opens in course order. The 1.8.0 pack is the same 2,182,475 bytes as build 107, SHA-256 `e3531a13019a168d2208d0c214a6c89f207be8a68f75a9a71da46c22cc27cf40`. No new migration or API deployment was needed.

The 106 QR expires on 20 December 2026 at 16:44 Sydney time. The 102,081,717-byte APK stays usable. The QR was independently decoded and a full HTTPS download matched the local digest. Build 105 verified full Japji on device and stayed internal for QA. Use 106 for the revised Reader labels, recovery after repeated corruption and the first So Dar shabad. The subsequent API manifest and previous pointer are 1.8.0 and 1.7.0.

Build 104 added the hosted Guide and optional sync. On that build, 1.4.0 and 1.5.0 installed from private links and survived a cold launch in airplane mode. These releases add pauris 12–19 and 20–31. On 103 the previous 1.1.0 pack was recovered and 1.2.0 restored. The staging database channel was also rolled back from 1.2.0 to 1.1.0, verified and advanced again. See [device checks](evidence/README.md).

The exact content digests are in [the ledger](curriculum/ledger.json). S3 stores encrypted versioned objects in Sydney. CloudFront accepts signed requests for APKs and compiled JSON only. Keep each seven-day link, install page, DPAPI file, key, invite and backup out of Git, tickets and CI. A link can be forwarded by its holder. The expiry affects downloads only.

## Reproduce and test

Run from `spiritual-app` in a fresh worktree at the intended commit. The SDK, JDK, signer and encrypted files on the release PC are outside Git. Use Node 22.15 or newer, JDK 17, SDK 36, NDK 27.1.12297006 and CMake 3.22.1. This PC required long-path support and Ninja 1.13.2 in that CMake installation.

```powershell
$d=Join-Path $env:LOCALAPPDATA SoulStride
$env:JAVA_HOME=(Get-Item "$d/jdk-*/bin/java.exe").Directory.Parent.FullName
$env:ANDROID_HOME="$d/sdk"
$env:ANDROID_SDK_ROOT=$env:ANDROID_HOME
$env:Path="$env:JAVA_HOME/bin;$d/sdk/platform-tools;$d/sdk/emulator;$d/sdk/build-tools/36.0.0;$env:Path"
npm.cmd ci
npm.cmd run verify
node --test scripts/ci-paths.test.cjs scripts/review-choices.test.cjs
npm.cmd run pack:build
node scripts/review-choices.cjs
py -3.12 -B sources/import_reader.py --fetch
py -3.12 -B sources/test_import.py
py -3.12 -B -m unittest discover -s bench
Push-Location platform
npm.cmd ci
npm.cmd test
npm.cmd run build
Pop-Location
```

The importer should report zero differences. Its pinned archive and source comparisons remain local. No model calls belong in this workflow. Use a fresh Android prebuild after changing dependencies or app config. Keep the generated android folder out of Git. Avoid modifying signing or production config to fix a staging issue.

```powershell
$sha=git rev-parse HEAD
$build=109   # replace with the next unused versionCode
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/local-preview.ps1 -Build $build
adb.exe -s emulator-5582 install -r "$d/SoulStride-$build.apk"
py -3.12 -X utf8 scripts/android-smoke.py --serial emulator-5582 --upgrade
```

On a fresh disposable emulator with 108, replace `--upgrade` with `--prerequisites`. It checks both outstanding titles and completes the pilot in three locales. Use `--short` for English only. Follow with `--family all` on the fresh test state. This creates two Jaap sittings and tests denial before granting permission on that emulator. Then `--family notify` schedules an upcoming reminder and opens it. The checks force airplane mode and intentionally refuse physical serials. Use the [Android evidence](evidence/) to compare renders.

For the course on 108, run the following from the tested 25 XP state in English. Use currently valid private links on the operator PC. The script types them to a local emulator without sending them to logs.

```powershell
py -3.12 -X utf8 scripts/android-smoke.py --serial emulator-5582 --family path
py -3.12 -X utf8 scripts/android-smoke.py --serial emulator-5582 --family ahead
py -3.12 -X utf8 scripts/android-smoke.py --serial emulator-5582 --family editions --packs 1.7.0 1.8.0
```

Use `--family locales` to replay the sample from Learn on the 25 XP device. Use `--family opening` last to complete the next lesson and verify 50 XP. The `--onboarded` flag is only for a guest still at zero completions. It assumes the featured lesson is the Pauri 28 story.

## Private accounts and guest data

On the release PC the owner invitation is in `%LOCALAPPDATA%\SoulStride\staging-secrets\SoulStride-Invite.txt`. Treat it as an account password. Use **Home → Spiritual Guide → Use an invitation** and paste it on an adult device. On first use choose whether to send a question. Chats are temporary by default. The guest profile stays local. **Settings → Import guest lessons once** transfers eligible guest lesson events only with explicit confirmation. Sign out to return to the guest. The bearer expires after a day and the invite after 90 days. Repeat sign-in with the same valid invitation for the same account. Do not give the owner invitation to family members. Issue each a separate invite, using managed accounts and parental consent for children. See [account commands and data handling](platform/README.md).

The staging database is in Singapore and the API, private downloads origin and inference are in Sydney. The app sends Guide questions to the service only for connected use. Follow Live uses manual search and does not collect audio. Local builds 104 and up read the nonsecret HTTPS API origin from `%LOCALAPPDATA%\SoulStride\rail\origin` at build time.

## Private publishing and recovery

After verifying the signing certificate SHA-256 `d559166e86694c8224e5f557aee32206aa98211cb4226d08186cb0f542d9f3da` and smoke result, publish using the operator's `soulstride` AWS login in Sydney. A repeat must reproduce the same APK and pack hashes. To renew an expired QR, use the existing APK, its exact source SHA and that commit's rebuilt pack with the current release helper. The release script verifies object checksums, blocked public access and a signed download. No release keys go into Actions.

```powershell
node scripts/private-release.cjs $build $sha
node scripts/check-install.cjs $build $sha
Invoke-Item "$d/Install-SoulStride-$build.html"
```

The second command decodes the generated QR, checks the button, verifies that unsigned access is refused and compares the complete signed download with the local APK. The local tool dependency is already installed on the release machine. To set it up elsewhere run `npm.cmd install --prefix "$d/qr-verify" --ignore-scripts --save-exact jsqr@1.4.0`. The verifier is for the current private CloudFront distribution.

- **Lessons** · Review each batch across four stages and three locales. Publish only after the independent editorial pass. Bump the content version and previous pointer in `mobile/content.ts`, run the pack checks and commit. For a content-only release run `node scripts/private-release.cjs pack $sha`. For packs through 1.5.0, preview 103 or later can use Settings → Lesson updates, paste the private link from `Lessons-<version>.txt` and select Verify and install. Preview 106 does not have the passage metadata for 1.8.0. Install 108 over it first. Build 108 also recognises the source groups through Sohila. The older guest link installer stops at 1,800,000 bytes. The larger editions use app-private files with a verified prior copy and a 4 MiB ceiling. A parent or adult handles updates. All local profiles use the same pack. A content update cannot add a new scripture source or native capability. Use the immediately preceding verified version to roll back. Compatible forward snapshots can skip intervening versions. A later shell must pin the preceding digest in `mobile/packs.ts`. Test offline restore before recording publication with `node scripts/ledger.cjs $sha $build sg.10.5Z1H` where the final ID is the next unclaimed heading after 1.8.0 and the optional final argument is a JSON claims array. For a content-only release record the minimum tested build, not a new binary.
- **Android** · Preserve the preview signing certificate and protected password under the same Windows identity. Do not regenerate a missing key. Rebuild the prior good source with a higher unused versionCode, matching package and signing certificate. Check an upgrade over the failed build before distributing. An APK signed by another key cannot replace it in place. The legacy `com.soulstride.spiritualapp` sandbox needs its own matching signing identity.
- **Expo** · After project access is restored, check `npx.cmd eas-cli whoami` and `npx.cmd eas-cli project:info`. Verify project ID `96c8fbe3-55a5-420b-a894-04d1c67cc56a` and preview signing continuity before inviting testers. Use `npx.cmd eas-cli build --platform android --profile development` with `npx.cmd expo start --dev-client` for development. Use the preview profile for [internal APKs](https://docs.expo.dev/build/internal-distribution/). Local APKs above cannot receive EAS updates. In a matching EAS preview build, set `$env:EAS_BUILD_PROFILE='preview'` and run `npx.cmd eas-cli update --channel preview --platform android --message "Reviewed preview change"` only for [compatible runtimes](https://docs.expo.dev/eas-update/runtime-versions/). Verify a cold restart on a test install. For a [rollback](https://docs.expo.dev/eas-update/rollbacks/), use `npx.cmd eas-cli update:rollback`, select preview and the same runtime, then recheck a cold launch. Native or fingerprint changes require a new binary. Clear the environment variable before local builds. Production AAB configuration is reserved for later. No store submission.
- **Service** · Follow [the API guide](platform/README.md) only on the selected dedicated Railway database. Apply migration 001, re-seed the reviewed passages, test ownership isolation, roll the API forward, check health, then use synthetic invites to test. Roll back with the previous retained deployment artifact and known good index. Keep the additive schema. Keep chat disabled if credentials, logging, quotas, consent or regional pricing are unverified. Signed APK downloads and guest flows remain independent.
- **Preservation** · `node scripts/preserve.cjs 1797134145004.dpapi` rehearses an isolated restore on the original Windows account. The original project remains read-only. Retain old routine keys, unsupported prayers and user mappings. A preview cannot migrate a different Android sandbox. Never overwrite progress or credit legacy lessons by ordinal.

## Cost and observability

Run `powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/staging-report.ps1`. The first baseline had 35 Lambda calls with a mean of 1,616 ms, maximum of 5,040 ms and zero errors or throttles. Check any HTTP 5xx, Lambda error or throttle, duration ≥ 9 s, runtime connections ≥ 8 of 10, uncertain reservations, expired threads, member cost ≥ 80%, missing index or edition, or a price card due within a week. The report exits nonzero on these conditions. Run `npm.cmd run admin -- prune` daily with the staging operator configuration to remove expired sessions, rate limits and conversations. Disabled or expired chats are inaccessible. No background cleanup schedule was installed.

For a non-disruptive API rollback check use `powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/rehearse-api.ps1 -Prior 1`. The commands check the AWS account before running. In a release shell with cfn-lint 1.63.0 on PATH, run `scripts/check-templates.ps1`. It expects the [Guard 3.4.0 Windows x64 binary](https://github.com/aws-cloudformation/cloudformation-guard/releases/tag/3.4.0) under `%LOCALAPPDATA%\SoulStride\cfn-guard-3.4.0`. The downloaded archive SHA-256 was `e57fdf88bf6c3b151c35a5b3e2463bc8660dbf1011d0e639c1096f920f87fdd0`. Nine pinned AWS registry rules passed 14 applicable checks across the two templates. The original deployment wrote the IAM transport condition as a string. Its live deny policy was confirmed separately. The local template now uses the equivalent YAML boolean for Guard. AWS service template validation also passed. Review change sets before deployment. These selected rules cover bucket protection and download HTTPS only.

The staging release store holds approximately 685 MB of APKs plus small packs. Meter storage, requests and data transfer separately using [S3](https://aws.amazon.com/s3/pricing/) and [CloudFront](https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/). Railway runs a dedicated Postgres service. A ten-minute sample near idle averaged 92 MB RAM and 0.001046 vCPU with about 87 MB stored. Applying [Railway usage rates](https://docs.railway.com/pricing/plans) gives roughly US$0.95 per month if sustained, before subscription, included credits, egress, backups or growth. This is an extrapolation. Include the runtime [secret](https://aws.amazon.com/secrets-manager/pricing/), API Gateway, Lambda, logs and transfer charges. Check the bills after the first week.

The [price card](platform/pricing.ts) blocks paid requests when stale. Modelled transcription for four and five hours is A$4.07 and A$5.08 before retries, relay, hosting and tax. Automatic audio is disabled. See [assumptions and denominators](bench/README.md). The A$10 monthly ceiling applies to variable Guide and Live usage combined. Watch denied reservations, failed reconciliations, rejected content digests and elevated API errors. Disable paid routes on unexplained usage. Do not record questions, audio, signed links or tokens. The local report checks the most recent hour. There is no outbound alert subscription.
