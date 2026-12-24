# Google Play readiness · SoulStride

**Dated 24 December 2026, 13:45 AEDT (Sydney).** Prepared for the owner's review during the Ang 100 run. Nothing was uploaded, no Play Console or Expo account was opened, and no legal attestation was made. Every policy statement below was read on the official page on 24 December 2026 (see [Sources](#sources-read-on-24-december-2026)). The repository state is worktree `C:/ss2412/int` on branch `claude/ang100-20261224` (baseline `57bd63d`), read at 13:44 AEDT. Binary evidence comes from the signed **Preview 120** APK (`%LOCALAPPDATA%\SoulStride\SoulStride-120.apk`, SHA-256 `40a88402…5c84cf00`, rechecked today). Preview 120 uses the preview package. **No production build of `com.soulstride.spiritualapp` exists yet. No App Bundle has been built or inspected.**

Companion drafts for the owner's review:

- [Rights for public distribution](evidence/ang100/play/rights.md)
- [Data safety and target audience draft](evidence/ang100/play/data-safety-draft.md)
- [Store listing draft and assets](evidence/ang100/play/listing-draft.md)

## Verdict

**The app is not ready for a Play production release.** The Android packaging is in good shape: target API 36, 16 KB alignment on every native library in Preview 120, no exact alarms and no advertising ID. The blockers are in policy, privacy, identity and production infrastructure.

### Top blockers, in priority order

1. **There is no production backend or production endpoint.** `EXPO_PUBLIC_API_URL` is set only by the preview script from the protected staging origin (`scripts/local-preview.ps1:17-19`). `eas.json:23-27` sets no environment for `production`. A production build would compile without a server, because `mobile/endpoint.ts:5` returns `''` and Reader, Guide and lessons then cannot reach a server. The only backend is the Sydney *staging* stack with a Railway staging database. Before a public release, the owner must decide whether the "staging" stack may serve the public or whether a separate production environment is needed. The brief rules out new costly persistent infrastructure in this run.
2. **No privacy policy exists** anywhere in the repository or app. Play requires one in the Console and inside the app [S6]. The Target audience section cannot be completed without it [S12].
3. **No in-app reporting of Guide answers.** Guide is a main tab with a text-to-text generative AI conversation. The AI-generated content policy requires in-app reporting or flagging without leaving the app [S10]. `mobile/guide/` currently has no report control, and `platform/api.ts:21-62` has no report route. The access owner is building this on another branch, but it is not in `int` yet.
4. **No account or data deletion path.** The anonymous identity being added in this run is created inside the app and stores server rows such as usage, consent and possibly progress. Treat it as an app account: Play then requires an in-app deletion path and a web resource [S8]. Today there is no user-facing deletion. Only *Clear conversation* (thread delete), consent withdrawal (thread delete, `platform/member.ts:24`; access changes also clear threads by trigger, `platform/001.sql:40-48`) and operator `revoke` (`platform/README.md:111-116`) exist. There is also no deletion request page. This work is in progress on another branch.
5. **The audience must be declared honestly, and that brings in Families obligations.** Welcome offers a **Young reader · Set up with a parent** stage (`mobile/ui.tsx:22`, `mobile/Welcome.tsx:35,58`), and every lesson has child variants. The target audience must therefore include under-13 age groups, and the Families policy applies [S9][S12]. Anyone can pick or change a stage, with no age screen (`mobile/Settings.tsx:117`). Once invitations are removed, a child who chooses "Adult" could reach free-text Guide and cloud Live. A neutral age screen and server-side enforcement must come before public release (see item 13).
6. **The production configuration contradicts the product.**
   - `app.config.js:26` blocks `RECORD_AUDIO` in production builds, so Live cannot listen in the store app.
   - `app.config.js:4,18` turns on OTA updates for **any** EAS cloud build, with a check against `u.expo.dev` on every launch. The documented release stance is "OTA is disabled" (`OPERATIONS.md:13`). Preview 120 has `expo.modules.updates.ENABLED=false`, but an EAS `production` build would have it on.
   - The owner must decide both points. The Data safety answers depend on them.
7. **No production signing or upload key is available in this environment, and the closed test has not started.** EAS is signed out (`STATUS.md:58`). No production keystore exists under `%LOCALAPPDATA%\SoulStride`; only the preview identity is there. A personal developer account created after 13 November 2023 must run a closed test with at least 12 testers opted in for 14 consecutive days before it can apply for production [S5]. Emulator checks do not count.
8. **Rights for public distribution are incomplete** (see [rights.md](evidence/ang100/play/rights.md)):
   - The trilingual study notes were written while comparing against quarantined commentary (Darpan). They need a close-paraphrase and scholarly review before public use.
   - The icon and splash PNGs (`assets/dawn.png`, `assets/sun.png`) have no recorded provenance.
   - Ionicons (MIT) and the other open-source notices (Apache-2.0, MIT) are not shown in the app.
   - The SoulStride name has had no trademark check.

## Sources read on 24 December 2026

| Ref | Official page | Point relied on |
|---|---|---|
| S1 | [Target API level requirements](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en) | New apps and updates must target API 36 from 31 Aug 2026, with an extension available to 1 Nov 2026. Existing apps must target API 35 or higher to stay available to new users on newer Android versions. |
| S2 | [About Android App Bundles](https://developer.android.com/guide/app-bundle) | New apps must publish with the AAB format (since August 2021). The compressed download limit is 4 GB, and OBB files are not supported. |
| S3 | [Play App Signing](https://support.google.com/googleplay/android-developer/answer/9842756?hl=en) | Upload key vs app signing key. The upload key must be RSA 2048 or larger. An existing key can be transferred with PEPK. An upload key can be reset. |
| S4 | [Support 16 KB page sizes](https://developer.android.com/guide/practices/page-sizes) | Apps targeting API 35+ must support 16 KB on 64-bit devices. From 1 Feb 2027, updates without 16 KB support cannot be released. The page also covers ELF, zip and RELRO checks. |
| S5 | [Testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) | Applies to personal accounts created after 13 Nov 2023. Requires at least 12 testers opted in for 14 consecutive days on a closed test, then an *Apply for production* review that usually takes 7 days or less. |
| S6 | [User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en) | Prominent disclosure and consent rules. A privacy policy is required in the Console and in the app. Deletion must be available in the app and on the web. Data must be sent over HTTPS. |
| S7 | [Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en) | Required for closed, open and production tracks. Gives the definitions of collection, sharing and ephemeral processing, and the deletion question. |
| S8 | [Account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en) | Apps that let users create an account must offer an in-app path and a web link, and the link must appear in the Data safety form. |
| S9 | [Families policies](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en) | No AAID for child-only apps. SDK restrictions. Mixed audiences need a neutral age screen. Misrepresenting the audience can lead to removal. |
| S10 | [AI-generated content](https://support.google.com/googleplay/android-developer/answer/13985936) | In-app reporting or flagging without leaving the app. Reports should inform filtering and moderation. |
| S11 | [Maximum size limits](https://support.google.com/googleplay/android-developer/answer/9859372?hl=en) | Base module up to 500 MB. Users on mobile data see a dialog above 200 MB. |
| S12 | [Target audience and content](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en) | Age groups. Under-13 selections bring in Families rules. Teen groups may count as children in some locales. A privacy policy is required first. Listings that appeal to children are reviewed. |
| S13 | [Metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842?hl=en) | Title of 30 characters or fewer. No ranking claims, no anonymous testimonials, no misleading text. |
| S14 | [Preview assets](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en) | Requirements for the icon, feature graphic and screenshots. |
| S15 | [Content ratings](https://support.google.com/googleplay/android-developer/answer/9898843?hl=en) | The IARC questionnaire is mandatory and must be resubmitted when features change. |
| S16 | [Android developer verification](https://developer.android.com/developer-verification) | Enforcement for apps from participating stores began 30 Sep 2026 in Brazil, Indonesia, Singapore and Thailand. Google plans to extend verification to all apps on certified devices globally in 2027. |
| S17 | [Device and Network Abuse](https://support.google.com/googleplay/android-developer/answer/9888379?hl=en) | Apps may not download executable code (dex, JAR or .so) from outside Play. Code that runs in a VM or interpreter is exempt. |
| S18 | [Prepare your app for review](https://support.google.com/googleplay/android-developer/answer/9859455?hl=en) | Declarations for privacy policy, ads, app access (sign-in details), target audience, permissions and content rating. |

Non-Google references read today for provider and rights facts:

- [AWS AI services opt-out](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html) and its [list of covered services](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out_all.html). **Amazon Transcribe is covered and Bedrock is not listed.**
- The [Shabad OS database notice](https://github.com/shabados/database).
- The [speech model card](https://huggingface.co/karansea/indicconformer-stt-pa-ctc-shabad-preview).
- The npm registry record for `gurmukhi-utils@3.2.2`, which declares **GPL-3.0**.

## Preview and production identities

Facts below come from `app.config.js` (lines cited), `app.json` (lines cited) and `eas.json` (lines cited). The Preview 120 column is from `aapt2 dump badging` and `dump xmltree`.

| Property | Preview (signed 120) | Production as configured |
|---|---|---|
| Package | `com.soulstride.spiritualapp.preview` (`app.config.js:22`) | `com.soulstride.spiritualapp` (`app.json:24`) |
| Label · scheme | SoulStride Preview · `soulstride-preview` | SoulStride · `spiritualapp` (`app.config.js:14-15`) |
| versionName · versionCode | 2.0.0 · 120 | 1.1.0 (`app.config.js:16`) · EAS remote version source (`eas.json:3`). The production profile has no `autoIncrement`. The local fallback would be `SS_BUILD` or 101 (`app.config.js:21`). |
| Format | Universal APK, arm64-v8a and x86_64 only, compressed libraries (`scripts/local-preview.ps1:56-57`) | AAB (`eas.json:26`). The template default covers four ABIs and uncompressed libraries (`expo.useLegacyPackaging=false` in the generated `android/gradle.properties`). **Never built.** |
| Signing | Preview certificate SHA-256 `d559166e…f3da`, checked by `local-preview.ps1:23-28` | Unknown. Either EAS-managed credentials (signed out) or a key the owner holds. **Not available here.** |
| Microphone | `RECORD_AUDIO` declared | `RECORD_AUDIO` in `blockedPermissions` (`app.config.js:26`). **Live cannot listen.** |
| OTA (expo-updates) | `ENABLED=false` in the 120 manifest. Local builds refuse `EAS_BUILD_PROFILE` (`local-preview.ps1:3`). | Enabled for any EAS build (`app.config.js:4,18`), with launch checks against `u.expo.dev/96c8fbe3-…` |
| API origin | Staging `*.execute-api.ap-southeast-2.amazonaws.com`, compiled in (`local-preview.ps1:17-19`) | **Undefined.** A production build has no server. |
| Backup | `allowBackup=false` | Same (`app.config.js:21`) |
| Secrets in binary | 120 JS bundle scan: no AWS key patterns, no `sk-` patterns, no Supabase project reference. Hosts found: the staging API, Expo and documentation hosts, Wikisource. | Not built |

## Checklist

Status legend: **OK** means verified for what exists. **Gap** means action is needed before production. **Owner** means a decision or attestation is needed. **WIP** means the item depends on work in progress on another branch.

### 1. Android App Bundle · Gap

- **Requirement.** New apps must publish with the Android App Bundle [S2]. Generated APKs must stay within the size limits [S11].
- **Applies.** Always, for the production package.
- **Repo state.** The production profile builds an app bundle (`eas.json:23-27`). The only local build path is `scripts/local-preview.ps1`. It builds a signed preview APK only and refuses any other `applicationId` (`:38`). No AAB exists, so neither its manifest nor its native libraries could be inspected.
- **Action.** In a clean production worktree, build a release AAB with the production package, the production API origin and an explicit OTA setting. Then validate it:
  - `bundletool dump manifest` checks package, targetSdk and permissions.
  - `bundletool dump config` must report `PAGE_ALIGNMENT_16K`.
  - `bundletool build-apks --connected-device` followed by an install on a 16 KB emulator image confirms the install path.
  - Repeat the ELF and RELRO checks from item 4 on the generated splits.
  - Record the AAB SHA-256.
  - Keep the AAB and keys out of Git (`.gitignore` already covers `*.aab`, `*.jks`, `*.keystore` and `*.p12`).

### 2. Play App Signing and upload key · Owner

- **Requirement.** New apps are enrolled in Play App Signing by default. Google holds the app signing key, and the developer signs uploads with an upload key (RSA 2048 or larger). An existing key can be transferred with PEPK, and a lost upload key can be reset [S3].
- **Applies.** Always.
- **Repo state.**
  - The production signing identity is not present.
  - The preview key is protected and must stay preview-only (`local-preview.ps1:20-28`).
  - `STATUS.md` and `OPERATIONS.md` mention an "original SoulStride" installation with a separate sandbox. Its signer is not recorded in the repository.
- **Gap and decision.**
  - (a) Generate a new upload key and let Google generate the app signing key. This is simplest, but the original sideloaded `com.soulstride.spiritualapp` cannot be updated in place from Play; the user must uninstall it, which deletes its guest data.
  - (b) If that original install must update in place, its exact signing key must be transferred to Play with PEPK *before* the first release.
  - In either case, the Play app cannot update the **preview** package. Preview guest progress lives in the preview sandbox, and `allowBackup` is false. Plan an explicit export/import or a member sync before asking family testers to move.
  - **Never reuse the preview key as the production upload key without a deliberate decision.**

### 3. Target API level · OK for Preview 120 · verify on the AAB

- **Requirement.** New apps and updates must target **Android 16 (API 36)** from 31 Aug 2026. The page offered an extension to 1 Nov 2026, and both dates have passed. Existing apps must target API 35 or higher to stay visible to new users on newer Android versions [S1]. The page announces no later deadline as of today.
- **Applies.** Every new app and every update.
- **Repo state.** Preview 120 has `targetSdkVersion 36`, `compileSdk 36` and `minSdk 24` (aapt2). React Native 0.81.5 sets `targetSdk = "36"` (`node_modules/react-native/gradle/libs.versions.toml:4`).
- **Action.** Confirm on the production AAB (item 1). Recheck [S1] before each future update. Google usually announces the next level months ahead, but no announcement was on the page today.

### 4. 16 KB memory page size · OK for Preview 120 · unverified for the AAB and for new native code

- **Requirement.** Apps targeting API 35+ must support 16 KB pages on 64-bit devices. From **1 Feb 2027**, updates without 16 KB support cannot be released [S4]. Checks: ELF `PT_LOAD` alignment of at least 2^14, `zipalign -c -P 16` for uncompressed libraries, and a compliant `GNU_RELRO` end.
- **Applies.** To this app, which ships native code (Hermes, React Native, Expo modules, ONNX Runtime).
- **Evidence (Preview 120, checked today with a read-only script on the APK):**
  - All **44** shared libraries (22 each for arm64-v8a and x86_64) have every `PT_LOAD` aligned at `0x4000`.
  - Every `GNU_RELRO` is compliant. Either its end is 16 KB aligned or it fills its `LOAD` segment.
  - `zipalign.exe -c -P 16 4` from build-tools 36.0.0 reports *Verification successful*.
  - Libraries include `libhermes.so`, `libreactnative.so`, `libexpo-modules-core.so`, `libreanimated.so`, `libworklets.so`, `libc++_shared.so`, Fresco image libraries, and `libonnxruntime.so` plus `libonnxruntime4j_jni.so` from `com.microsoft.onnxruntime:onnxruntime-android:1.32.0` (`modules/live/android/build.gradle:21`).
  - Preview builds use compressed libraries (`extractNativeLibs=true`, `-Pexpo.useLegacyPackaging=true`).
- **Unverified.**
  - (a) The production AAB, which would use uncompressed libraries. AGP is 8.11.0, which is 8.5.1 or later and therefore 16 KB zip-aligned by default per [S4], but this still needs the `bundletool dump config` check.
  - (b) armeabi-v7a and x86 libraries in a four-ABI AAB. 32-bit libraries are outside the 16 KB rule, but list them.
  - (c) Any native dependency added in this run, for example a cloud Live streaming client or a design dependency. Rerun the check on the release candidate.
  - (d) No runtime test on a 16 KB emulator or device has been done.
- **Action.** Run `adb shell getconf PAGE_SIZE` (expect `16384`) on a 16 KB Android 15+ emulator image. Exercise Reader, Lesson, Guide and the Live model load, because the ONNX session maps the 184 MB model.

### 5. Device support · Owner

- **Repo state.** Preview APKs contain arm64-v8a and x86_64 only. A default AAB would add armeabi-v7a and x86. minSdk is 24 (Android 7). `supports-screens` covers small to xlarge. Production locks portrait, while the preview allows any orientation (`app.config.js:13`). The microphone feature is `required=false` (`modules/live/android/src/main/AndroidManifest.xml:2`).
- **Action.**
  - Decide whether to ship 32-bit ABIs. They add size and need their own ONNX Runtime test, or the Live module needs a guard.
  - Decide whether tablets are supported in portrait only. This determines whether tablet screenshots are needed.
  - Use the Play Console device catalog to exclude devices that cannot run the speech model.

### 6. App size and delivery · OK, with one owner decision

- **Requirement.** Base and feature modules up to 500 MB each. Users on mobile data are warned above 200 MB [S11]. Apps may not download executable code (dex, JAR or .so) from outside Play [S17].
- **Evidence.**
  - Preview 120 is 62,564,376 bytes in total. Compressed native libraries take 42.1 MB, mostly ONNX Runtime (36.3 MB uncompressed on arm64). The Hermes bundle is 6.0 MB, dex about 10.4 MB, and seven fonts 0.54 MB.
  - A per-device arm64 split from an AAB should be well under 200 MB. Uncompressed libraries in the AAB raise the install size.
  - The 184 MB speech model is **not** in the APK. It downloads on demand over HTTPS from Hugging Face at a pinned revision with a SHA-256 check (`modules/live/android/src/main/java/app/soulstride/live/ModelFiles.kt:9-13,37-79`).
- **Assessment.**
  - The ONNX model is data interpreted by the bundled runtime, not dex, JAR or .so. On the policy wording this is not downloading executable code, but [S17] does not mention ML models explicitly.
  - Hugging Face receives the device's IP address and request metadata. Availability depends on a third party.
- **Owner option.** Deliver the model as a Play Asset Delivery on-demand asset pack (MIT permits redistribution). This keeps it inside Play, but it changes the native module and adds a Play Core dependency.

### 7. Testing requirement for newer personal accounts · Owner · conditional

- **Requirement.** Personal developer accounts **created after 13 November 2023** must run a closed test with **at least 12 testers opted in for 14 consecutive days**. They then apply for production, which usually takes 7 days or less. Production and pre-registration stay disabled until then. Test credentials must be supplied if the app needs a login [S5]. The page does not address organisation accounts. Confirm their status in the Console.
- **Applies.** Only if the owner's account is a personal account created after that date. **The owner must state the account type and creation date.**
- **Repo state.** No Play test track exists. Emulator results in `evidence/115`, `evidence/120` and this run **do not count**.
- **Action.**
  - Recruit at least 12 real testers (family and Gurdwara volunteers, each with their own Google account and physical device).
  - Ship the release candidate to the closed track with the production package.
  - Keep testers opted in for 14 unbroken days, then prepare honest answers for the three *Apply for production* sections.
  - Budget at least about 3 weeks of calendar time (14 days plus review).

### 8. Android developer verification for sideloaded previews · Owner

- **Requirement.** Verification protections for apps installed from participating stores began 30 Sep 2026 in Brazil, Indonesia, Singapore and Thailand. Google plans to extend verification to all apps on certified devices globally in 2027 [S16]. Play Console automatically registers most Play apps. Apps distributed outside Play must be registered manually.
- **Applies.** To the **private sideloaded preview** (`com.soulstride.spiritualapp.preview`, certificate `d559166e…f3da`) once enforcement reaches Australia. The QR and HTML installer flow in `OPERATIONS.md` will depend on it.
- **Action.** After the developer account exists, register the preview package and its signing certificate in Play Console or the Android Developer Console, so family preview updates keep installing in 2027.

### 9. Privacy policy · Gap (blocker)

- **Requirement.** A privacy policy link is required in the Play Console and inside the app. It must disclose access, collection, use and sharing, give a developer contact, and state retention and deletion. It must be public and non-geofenced, and not a PDF. Apps that collect no data still need one [S6].
- **Repo state.** None exists. `mobile/guide/README.md` and the consent copy (`mobile/guide/Account.tsx:99-102`) cover part of the content.
- **Action.**
  - Write a policy from the data trace in [data-safety-draft.md](evidence/ang100/play/data-safety-draft.md), in English and preferably Hindi and Punjabi.
  - Host it at a stable HTTPS URL the owner controls.
  - Link it from Settings → Account and privacy and from the Console.
  - The owner must supply the legal entity or name and a contact address.

### 10. Data safety form · Owner · WIP

- **Requirement.** The form is required for closed, open and production tracks; internal-only apps are exempt. "Collection" means data transmitted off the device. Service-provider transfers are not "sharing". Ephemeral processing must be declared per data type. The form asks whether users can request deletion [S7].
- **Repo state.** Traced end to end in [data-safety-draft.md](evidence/ang100/play/data-safety-draft.md).
- **Main open points.**
  - Cloud Live audio would be **collected** (ephemeral if not stored). It is not built yet.
  - Guide questions and answers are collected (`/v2/guide`, `remember:false`; server keeps only a 20-minute line-ID anchor, `platform/guide.ts:158-178`).
  - Reader search text is collected and processed ephemerally.
  - Member or anonymous identifiers are collected. The anonymous identity is WIP.
  - Lesson progress is collected for members with sync. Whether anonymous users sync is WIP.
  - Life stage (an age range) is sent with Guide requests.
  - The deletion answer is currently "No", which makes it a blocker.
  - Firebase Messaging and Installations SDKs are linked by `expo-notifications`, but there is no `google-services.json`. With no Firebase configuration they should not send data, but no network capture has been done. Verify with a capture on the release candidate.
- **Action.** Freeze the answers only after the access and live branches merge. Rerun the trace against the release candidate's actual requests, using a proxy capture on a test device with synthetic data.

### 11. User Data policy: prominent disclosure for the microphone · Partly OK · WIP for cloud Live

- **Requirement.** Data access that users may not reasonably expect needs an in-app disclosure in normal use. It must describe the data and its use or sharing, come immediately before the consent and runtime permission, require an affirmative action, and not count navigating away as consent. Runtime permissions must be used [S6].
- **Repo state (on-device Live).**
  - The opt-in sheet says: *"Download the Punjabi model from Hugging Face over Wi-Fi. Tap Listen afterwards to grant microphone access. The model runs here. No audio or transcripts are saved or sent. Stop any time. Listening also ends if you leave or after one hour."* (`mobile/live/Live.tsx:213`). It has an explicit **Allow** or **Download** button (`:216`).
  - The Android runtime permission is requested only on a deliberate **Listen** tap (`:100-101`).
  - Capture runs in the foreground only and stops in the background (`FollowModule.kt:45-47`), with a one-hour native watchdog (`:20,99`).
  - Managed and child profiles cannot listen (`Live.tsx:42,92`).
  - Signed denial was tested in 115 (`bench/README.md:73`).
  - For on-device recognition this meets the pattern.
- **Gap.**
  - Cloud Live (WIP) sends audio off the device to AWS Transcribe in Sydney. That needs a **separate** disclosure and consent stating what is sent, to whom, for what purpose and for how long. It must come immediately before the system permission or before the first cloud session, and give a way to withdraw. It must not fall back silently to the cloud.
  - Amazon Transcribe is covered by AWS AI services opt-out policies. Without an Organizations opt-out, AWS may store content, possibly outside the region, for service improvement. **Confirm the opt-out before claiming "not stored" or "ephemeral".**
  - Production currently blocks `RECORD_AUDIO` (item 6 of the blockers).

### 12. Account and data deletion · Gap (blocker) · WIP

- **Requirement.** Apps that let users create an account in the app must provide an in-app path, preferably in account settings, and a web resource that works without reinstalling the app. The web link goes in the Data safety form. Account deletion must delete associated data. Data kept for security, fraud or legal reasons must be disclosed [S8]. Temporary deactivation does not count [S6]. Accounts created and operated offline are out of scope [S8].
- **Applies.**
  - **The guest-only offline mode is out of scope.** Progress stays in on-device AsyncStorage.
  - Invitation members are created by the operator outside the app (`platform/README.md:106-116`). The new **anonymous identity** is issued by the app and stored on the server (WIP). **Treat it as in scope.** The owner must confirm.
- **Repo state.** No delete-account route (`platform/api.ts:21-62`). No Settings item. No web page. Server rows keyed by `subject`: `members`, `sessions`, `progress`, `repeats`, `claims`, `threads`, `guide_consent`, `usage` (`platform/001.sql`, `003-content.sql`). Lambda logs hold categories only and are kept 14 days (`platform/template.yml:115`). Encrypted recovery snapshots of staging exist on the release PC (`platform/README.md:15`).
- **Action (access owner).**
  - Add `DELETE` for the caller's subject, which removes or irreversibly anonymises all rows above. Keep only a non-identifying usage aggregate if needed for spend controls, and disclose it.
  - Add a localised Settings → Account and privacy → *Delete my online data* item with confirmation.
  - Add a static web page that explains in-app deletion. For anonymous identities that cannot be identified from the web, offer a deletion code shown in the app that can be pasted into a web form, plus a contact address.
  - State the backup retention in the privacy policy.

### 13. Target audience and Families: the actual child and teen experience · Owner · Gap

- **Requirement.**
  - Declare age groups accurately; misrepresentation can lead to removal.
  - Under-13 selections bring in the Families policy. Teens may count as children in some locales.
  - A mixed audience needs a neutral age screen, and the store listing is reviewed for appeal to children [S12].
  - Apps that solely target children must not send the AAID, must not request location and may only use approved SDKs. Comply with COPPA and GDPR [S9].
- **What the app actually does.**
  - Welcome step 2 asks *"Which stories fit your life?"* and offers Young reader (*"Set up with a parent"*), Teen (*"Ages 13–17"*), Young adult and Adult (`mobile/ui.tsx:21-25`, `Welcome.tsx:56-59`).
  - Choosing Young reader sets `managed:true` locally (`Welcome.tsx:35`).
  - In Settings, any user can switch stage; leaving child clears `managed` (`Settings.tsx:117`).
  - Child and managed profiles cannot use Live (`Live.tsx:42`) and get no saved draft.
  - Guide for managed accounts needs a **managed invitation plus parent re-approval**. It allows prepared questions only, with no free typing and no history, enforced on the server (`mobile/guide/README.md:24`, `platform/guide.ts:152`, `client.ts:143-146`).
  - The Teen profile is not managed. Teens get adult Guide behaviour if they hold an invitation.
  - No ads and no AD_ID permission (120 manifest). No location, camera or storage permissions.
- **Honest classification.** Lessons ship child-stage variants in English, Hindi and Punjabi, and Welcome invites young readers with a parent. **The audience includes children.** Declaring 18+ or 13+ while shipping the child path would misrepresent the app. Recommended declaration: a mixed audience covering all groups the content suits, for example 6–8, 9–12, 13–15, 16–17 and 18+. The owner must decide whether to include 6–8.
- **Gaps before release.**
  1. **Neutral age screen.** Add one before any cloud feature (Guide or cloud Live) is enabled without an invitation. Under-13 should map to the managed, preset-only path with no cloud audio. The life-stage picker is not an age screen, and anyone can change it in Settings.
  2. **Teen policy.** Decide whether 13–17 get free-text Guide and cloud Live, and with what safety limits. The AI policy prohibits generating content that exploits or abuses children [S10].
  3. **Server enforcement.** The anonymous identity (WIP) must carry an age band set by the age screen and enforce it on the server. The client stage is user-editable.
  4. **SDKs.** Firebase Messaging and Installations, the install referrer and `androidx.biometric` are linked through Expo modules but not used. Remove or block them where possible, because child-directed apps carry SDK restrictions [S9]. At minimum, document that Firebase is not initialised.
  5. **Parental consent and legal review.** Free text from children is personal information. The owner should get advice on COPPA, GDPR and Australian privacy law for the managed flow. Without invitations, a parent-approval mechanism must replace the managed invitation.
  6. **Store listing.** It must not use child-appealing marketing unless the Families declaration is made [S12].

### 14. AI-generated content · Gap (blocker) · WIP

- **Requirement.** Generative chatbots that are a central feature must prevent restricted content and provide **in-app reporting or flagging without exiting the app**. Reports should inform filtering and moderation [S10].
- **Repo state (existing safeguards).**
  - "AI reflection. Check the source." label (`mobile/guide/index.tsx:223,298,320`).
  - Explicit cloud consent copy naming AWS Bedrock in Sydney (`mobile/guide/Account.tsx:102`).
  - Local responses for crisis, danger and specialist requests.
  - Deterministic validation that rejects unverified citations, copied lines, unsafe directions and advice to endure mistreatment.
  - An independent review call using the same model. It can block but never rewrite.
  - Managed preset-only mode.
  - No storage of answer text in logs (`platform/guide-v2/README.md:50-53,138,182`).
  - The review is the same model family. The README itself says the filter "cannot establish the safety or accuracy of every generated response".
- **Gaps.**
  - No report control.
  - No report storage or triage.
  - No moderation runbook.
  - No reviewer for reports.
- **Action (access owner plus lead).**
  - Add a *Report this reply* control on every generated answer, including managed preset answers, with a few categories (harmful, wrong source, disrespectful, other).
  - Send only the reply ID, category, build, locale and stage by default. Include the answer text and question only if the user ticks a box, and say so.
  - Store reports with a fixed retention (for example 90 days), viewable only by the operator.
  - Define who reviews reports weekly, how validated failures become regression tests and validation rules, and how a pattern of reports triggers a Guide index or model rollback.
  - Test submission end to end on staging.

### 15. Permissions · OK, with clean-up

From the Preview 120 manifest: `INTERNET`, `ACCESS_NETWORK_STATE`, `RECORD_AUDIO` (preview only), `VIBRATE`, `WAKE_LOCK`, `RECEIVE_BOOT_COMPLETED`, `POST_NOTIFICATIONS`, `USE_BIOMETRIC`, `USE_FINGERPRINT`, `com.google.android.c2dm.permission.RECEIVE`, `BIND_GET_INSTALL_REFERRER_SERVICE`, `READ_APP_BADGE` and eleven launcher-badge permissions from ShortcutBadger.

| Permission | Source | Used? | Action |
|---|---|---|---|
| `RECORD_AUDIO` | `app.config.js:25-26` | Live, foreground, on Listen | Decide whether production allows it (blocked today). Disclosure as in item 11. |
| `POST_NOTIFICATIONS` | expo-notifications | Routine reminders. Requested only when the user enables a reminder (`mobile/reminders.ts:15-21`). | OK |
| `SCHEDULE_EXACT_ALARM` / `USE_EXACT_ALARM` | — | **Not present.** Reminders use inexact weekly triggers (`reminders.ts:44`). | OK. No exact-alarm declaration needed. |
| `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK`, `VIBRATE` | expo-notifications | Reschedule after reboot | OK |
| `USE_BIOMETRIC`, `USE_FINGERPRINT` | `androidx.biometric` through expo-secure-store (`node_modules/expo-secure-store/android/build.gradle:18`) | No | Add to `blockedPermissions`. Test SecureStore afterwards. |
| `c2dm.RECEIVE` and FCM services | expo-notifications | No push; no `google-services.json` | Leave, or block the receiver. Declare as not collecting. |
| `BIND_GET_INSTALL_REFERRER_SERVICE` | expo-application (`installreferrer:2.2`) | No app code reads it | Block it or confirm it is unused |
| Launcher-badge permissions | expo-notifications | `shouldSetBadge:false` | Optional block |
| Location, camera, storage, contacts, AD_ID | — | Not present (storage and overlay explicitly blocked, `app.config.js:26`) | OK |

No permission on this list needs a Play Permissions Declaration Form [S18] as far as the pages read today indicate. Recheck in the Console when submitting.

### 16. Production and preview separation: secrets, endpoints, OTA · Gap

- **Requirement.** The brief requires separate preview and production secrets and endpoints. Personal data must travel over modern cryptography [S6].
- **Repo state.**
  - The preview origin comes from a protected file and is checked against a Sydney execute-api pattern (`local-preview.ps1:13-19`).
  - The client accepts only compiled HTTPS origins (`mobile/endpoint.ts:5`) and rejects redirects (`mobile/delivery.ts:34-35`).
  - Database and model credentials stay in Secrets Manager or protected local files (`platform/README.md:84`).
  - No production origin, stack, database, secret prefix, budget or alarm exists.
  - Legacy `@supabase/supabase-js` is still a dependency (`package.json:46`) but is not imported by the app. The 120 bundle has no Supabase project reference.
- **Action.**
  - Decide the production environment: a separate stack, alias, database and secrets under a `soulstride/production/` prefix, separate pricing card and budgets.
  - Add a production build script parallel to `local-preview.ps1` that refuses the preview key, the preview package and the staging origin.
  - Decide OTA for production (see the runbook below). Until then set `updates.enabled:false` for production explicitly, so an EAS build cannot silently enable it.

### 17. Content rating (IARC) · Owner

- **Requirement.** The questionnaire is mandatory. Unrated apps are removed. It must be resubmitted when content or features change [S15]. The page read today does not mention AI chat or user interaction.
- **Implications.**
  - Answer accurately for: scripture that mentions death, violence in historical and spiritual imagery and the body; an AI conversation that can discuss grief, relationships and diet; no user-to-user interaction; no purchases; no ads.
  - If the questionnaire asks about user-generated content or unrestricted text input, Guide free text counts.
  - Resubmit when cloud Live or a new Guide capability ships.
- **Owner attestation.**

### 18. Store listing claims · Owner

- **Requirement.** No misleading text, no ranking claims, no anonymous testimonials. Title of 30 characters or fewer, without emoji [S13]. Screenshots must show the actual in-app experience [S14].
- **Draft.** [listing-draft.md](evidence/ang100/play/listing-draft.md).
- **Rules applied.**
  - No claim of perfect or general recognition. Live is marked experimental.
  - No endorsement by SGPC, Shabad OS, any Gurdwara or any scholar. The source credit is worded as a digital edition.
  - No claim of scholarly or native-speaker review, because none has happened (`sources/aids/README.md:7`).
  - Screenshots only from the signed release candidate.

### 19. App access, ads and other declarations · Owner

- **App access [S18].** If Guide still needs an invitation at review time, give reviewers a dedicated adult test invitation in the Console. It must not be the owner's or a family member's. Revoke it after review. Once the anonymous identity ships, no credentials should be needed. Explain the managed (parent) path in the instructions.
- **Ads.** No.
- **Advertising ID.** Not used; the AD_ID permission is absent.
- **Other declarations.** Complete the remaining App content items shown in the Console (financial features, health, government, news). The expected answer for each is "No". These items were not re-read on official pages today.

### 20. Rights for public distribution · Gap (see [rights.md](evidence/ang100/play/rights.md))

- **Cleared for the public store (free).**
  - Gurbani, Dasam and Panthic primary text from Shabad OS (public-domain notice, integrity condition).
  - The Macauliffe 1909 translation.
  - The OFL fonts, which already have notices.
  - Ionicons (MIT), which still needs a notice.
  - Original lesson and UI text, subject to owner attestation.
- **Unknown, needing action.**
  - Trilingual study notes (close-paraphrase and scholarly review).
  - Icon and splash PNG provenance.
  - Fine-tuning data provenance of the speech model.
  - An open-source licence screen.
  - The machine transliteration tool, which is GPL-3.0. It runs at import only; its output is shipped, its code is not.
  - The trademark.
- **Never ship.** BaniDB, DSSK, Darpan and Hindi Darpan text, any recordings, scans, and legacy `data/`. Verified: none is imported by the app, and the 120 bundle has no occurrences of those source names.

### 21. Release evidence still to produce

- [ ] Production AAB built, with hash recorded, bundletool checks done and 16 KB checks rerun (items 1 and 4).
- [ ] Closed test running with at least 12 real testers for 14 consecutive days, if applicable (item 7).
- [ ] Network capture of the release candidate on a test device to confirm the Data safety answers (item 10).
- [ ] Privacy policy URL live, deletion web page live, report flow tested (items 9, 12 and 14).
- [ ] Real store screenshots captured from the signed release candidate (listing draft).
- [ ] IARC questionnaire answered and Target audience declared by the owner (items 13 and 17).

## Owner decisions and attestations

1. **Developer account.** Personal or organisation, and its creation date. This decides whether the 12 testers × 14 days rule applies [S5]. Also the legal name and contact for the listing and privacy policy.
2. **Production backend.** Whether staging may serve public users or a separate production stack is needed. Also the monthly budget for public anonymous use.
3. **Production package and key.** Whether `com.soulstride.spiritualapp` is new on Play. Whether the original sideloaded install must update in place (PEPK transfer) or users reinstall. How preview testers move their progress.
4. **Live in production.** Unblock `RECORD_AUDIO`, keep Live on-device only, or ship Live later. Whether to enable cloud Live given the Transcribe opt-out requirement.
5. **OTA.** Disabled in production (recommended until tested) or enabled with the compatibility policy below.
6. **Audience.** Which age groups to declare, the teen policy, the neutral age screen design, and a parent approval mechanism without invitations. Obtain legal advice on children's data. **Do not declare 18+ while the child path ships.**
7. **Religious-belief data.** Guide questions can reveal faith practice. Decide whether to declare *Personal info → Religious or political beliefs* (recommended, conservatively) and record the lawful basis.
8. **Rights.** Accept or replace the study notes for public use. Commission or replace the icon artwork. Run the trademark check. Accept the speech-model provenance risk or delay Live.
9. **Attestations in the Console** are the owner's alone: Data safety, Target audience, content rating, ads and app access.

## Subsequent rollouts runbook

### Components and how each is versioned today

| Component | Version and pointer | Who reads it | Compatibility guard in code |
|---|---|---|---|
| v1 lesson pack | `soul.channel` and `soul.packs` (1.8.0, with 1.7.0 retained). Immutable. | v1-contract builds (101–108) through `GET /v1/manifest` and `/v1/packs/{v}` (`platform/api.ts:44-48`) | Old client validators. Never republish a version number with different bytes (`platform/README.md:159`). |
| v2 course channel | `soul.course_channel` (2.7.0, fallback 2.6.0) through `GET /v2/current` | Build 115 | `validateManifest` in that binary |
| v2 teaching channel | `soul.teaching_channel` (2.9.0, fallback 2.8.0) through `GET /v2/teaching` (`platform/content.ts:30-35`, `platform/004-teaching.sql`) | Build 120 (`mobile/delivery.ts:61-65`) | Covered in the next subsection |
| Content objects | Content-addressed (`/v2/objects/{sha}`). Served only if they belong to the current or fallback version of either v2 channel (`platform/content.ts:42-53`). | All v2 clients | SHA-256 and byte length checked on the server and the client (`mobile/delivery.ts:78-98`) |
| Guide index | `soul.guide_channel` build pointer, server-side only | API | `guide-v2/release.ts verify` and a transactional pointer switch (`OPERATIONS.md:140`, `platform/guide-v2/README.md`) |
| API | Lambda alias `preview` (staging; recorded at 37) | All clients | Additive routes only. Old v1 and v2 routes are kept. Additive migrations. |
| Mobile binary | Preview package with versionCode 120 and above (local signed APK). The production package is not released. | Phones | Higher versionCode, same signer |
| OTA (expo-updates) | **Disabled** in Preview 120 (manifest `ENABLED=false`, `OPERATIONS.md:13`); local builds refuse EAS profiles. Would be enabled by any EAS build (`app.config.js:4,18`), with `runtimeVersion: fingerprint`. | — | The fingerprint runtime version scopes an update to binaries with identical native code. OTA rollback is **unverified** (`STATUS.md:58`). |

### What stops an older client receiving incompatible data

Each binary validates content with the `shared/v2.ts` compiled into it.

- `validateManifest` requires schema 2 and an edition matching `^2\.\d+\.\d+$`. It also requires the pinned primary `projection` hash, `sourceIds === 'ss-japji-1,ss-sggs-1'`, `review:'verified'`, rights `bundle`/`offline` `allowed`, a catalog of 3,000 entries or fewer, segments of 768 KiB or less, a manifest of 2 MiB or less, and every Ang block hash **identical** to the prior and seed manifests (`shared/v2.ts:6-8,43-53,79-99`).
- `acceptManifest` rejects a reused version with different bytes and revalidates against the bundled seed (`mobile/delivery.ts:99-105`).

A **Teaching 3.0.0** edition therefore fails the 120 validator by construction. Never point `/v2/teaching` at it.

Rules:

1. **One pointer per client contract.** A breaking format (a new major version, a new manifest schema or new reading layers in Ang blocks) gets a **new route and table**, for example `GET /v3/teaching` with `soul.teaching_v3_channel` added in an additive migration. The new binary is the only reader. `/v2/teaching` stays on the newest edition that the 120 validator accepts. `/v2/current` and `/v1/manifest` stay frozen.
2. **Never change bytes behind a version.** Objects are content-addressed. A changed Ang block means a new edition **and** a new route. Older binaries pin the primary hashes.
3. **Dry-run against every live client generation before any pointer change.** Check out the exact source commit of each supported binary (101–108 → v1; 115 → `/v2/current`; 120 → `/v2/teaching`; the release candidate → its route). Run that commit's `validateManifest` and `validateBlock` offline against the candidate manifest and every referenced object. A rejection blocks activation on that pointer.
4. **Deprecate by binary, not by content.** Withdraw an older route only after Play Console statistics, or for the preview the family's known devices, show no active installs below the required versionCode. Then add a server-side minimum-version notice rather than serving incompatible data.

### Dry run, validate, activate, roll back

**Teaching pack** (commands from `OPERATIONS.md:126-147`, run in `platform/` with the verified staging variables):

1. **Dry run.** Run `npm.cmd run pack:build` in the clean source worktree, then `node scripts/review-choices-v2.cjs` and `node scripts/ledger.cjs --v2 --candidate`. Then run `node --import tsx course-admin.ts status` and `plan`, followed by the per-client validator dry run in rule 3 above.
2. **Stage.** Set `SS_COURSE=verified` only after confirming the service and the clean tested source. Run `course-admin.ts stage $digest`. Objects are written conditionally and immutably before any pointer moves. Then run `course-admin.ts verify $digest`.
3. **Activate.** Run `course-admin.ts activate $digest $targetVersion $expectedVersion`. This is transactional and takes the expected prior version under a lock. Refetch `/v2/teaching` and every object with a disposable reader grant, compare hashes, and open the edition on a test phone.
4. **Roll back.** Run `activate` with the retained predecessor's digest and version, passing the current version as expected. Progress and the Guide pointer are unaffected. Restart the test phone and check the unfinished step and the cached prayers. Record the change with `node scripts/ledger.cjs --v2 $sha $testedBuild $nextId`.

**Guide index.**

1. **Dry run.** Run `release.ts plan` and `check.ts offline`.
2. **Stage.** Run `release.ts stage`, then `release.ts verify <digest>`.
3. **Switch the pointer.** Use the transaction guard.
4. **Roll back.** Point back to the last verified build. See `platform/guide-v2/README.md`.

Never seed the old four-passage data over the live index.

**API.**

1. **Dry run.** Review a change set. The template is reconciled first, because the template still says 18 while the live alias is 37 (`platform/README.md:7`).
2. **Deploy.** Publish a new version and run the gateway checks against the qualified version.
3. **Move the alias.** Move it with the revision condition.
4. **Roll back.** Move the alias back to the retained version and repeat the gateway checks. Migrations stay additive. Pause Guide traffic during a schema upgrade until older handlers have drained.

**Mobile binary.**

- **Preview.** Use a new versionCode above every recorded build and the same preview signer, through `local-preview.ps1` and then `private-release.cjs --check`. The installer check runs separately (`OPERATIONS.md:88-123`).
- **Production.**
  - Upload the AAB to the closed track first.
  - Promote to production with a staged rollout percentage and halt the rollout if vitals or reports regress. The staged rollout controls are standard Play Console features and were not re-read today.
  - A rollback on Play means shipping the previous code under a **higher** versionCode, because Play does not downgrade.
  - Content and API must stay compatible with every production versionCode still installed.

**OTA policy (if the owner enables it later).**

- **Allowed.** JavaScript-only fixes and copy changes that keep the content contracts (`shared/v2.ts`) and API routes unchanged. The fingerprint runtime version must match.
- **Not allowed.**
  - Changes to validators, manifest schemas, permissions, consent flows, data collection or Data safety answers. These need a reviewed binary and possibly updated Console declarations.
  - Changes that would make an older binary request a route it does not support.
- **Before publishing.** Publish to a separate EAS channel first and test on a closed-track device. Keep the previous update for `eas update:rollback`, and rehearse that rollback before relying on it; it is currently unverified.
- **Disclosure.** OTA means the app checks `u.expo.dev` on launch. Disclose this in the privacy policy before enabling it.

### Template for the next content group

Use the authoring contract in `curriculum/ang100/AUTHORING.md` and the plan generator `node scripts/ang100-plan.cjs --write`. New editions follow the pointer rules above. Never edit the bytes of a published edition.
