# Data safety and target audience: draft answers for the owner

**24 December 2026, 13:55 AEDT (Sydney).** Part of [PLAY-READINESS.md](../../../PLAY-READINESS.md). These are **draft answers for review**. The owner makes the attestations in Play Console.

Rules applied, all read on 24 December 2026:

- [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en): "collect" means transmitted off the device. Service providers are not "sharing". Ephemeral means "only stored in memory" and kept only to serve the request.
- [User Data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en).
- [Account deletion](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en).
- [Target audience](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en).
- [Families](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en).

**Baseline traced.** Repository `C:/ss2412/int` at baseline `57bd63d`, plus the signed Preview 120 manifest and JS bundle.

**WIP** marks an answer that depends on work still being built on other branches. None of that work was present in `int` at 13:44 AEDT:

- the anonymous device identity (access owner, `claude/ang100-access`)
- metering of anonymous use
- report and delete endpoints
- cloud Live through AWS Transcribe (live owner, `claude/ang100-live`)

**Freeze these answers only after those branches merge.** Then verify them with a network capture of the signed release candidate on a test device using synthetic data.

## 1. Data flow trace

| Data | Created | Leaves the device? | Recipient and location | Stored and retention | In transit | User control | Evidence |
|---|---|---|---|---|---|---|---|
| Microphone audio, on-device Live (current) | `AudioRecord` 16 kHz mono after a deliberate Listen tap | **No** | — | In memory only: a 4-second ring buffer, zeroed after use. Capture stops in the background, on exit or after 1 hour. | — | Opt-in sheet, Android runtime permission, Stop, Remove model | `modules/live/android/src/device/.../Input.kt`; `FollowModule.kt:46,99,106-146`; `mobile/live/Live.tsx:100-101,213-216` |
| Microphone audio, cloud Live (**WIP**) | Same capture | **Yes, if the user opts in** | AWS Transcribe streaming, Sydney (planned), as a service provider | Intended: none stored by SoulStride. **AWS may keep content for service improvement unless an AWS Organizations AI services opt-out covers Transcribe** ([AWS docs](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out_all.html), read today). | TLS (to confirm) | Needs its own disclosure and consent, Stop, withdrawal | Not in `int`. Brief §B item 5. |
| Speech recognition cues and transcripts | Ephemeral decoder output on the device | No (on-device). Cloud partial transcripts **WIP**. | — | Not stored. Never shown as scripture (`Recognizer.kt:11-12`). | — | — | `bench/README.md:40` |
| Speech model download | User taps Download | A request to Hugging Face. **No user data in it**, only network metadata such as the IP address. | huggingface.co and its CDN | — | HTTPS, host allow-list, pinned SHA-256 | Remove model in Settings | `ModelFiles.kt:9-79`; `Settings.tsx:95-96` |
| Guide question and recent turns | User types, or picks a preset (managed) | **Yes**, after Guide consent | Staging API (AWS Lambda, Sydney) → AWS Bedrock Qwen 3 and Titan embeddings, Sydney. Bedrock is not covered by the opt-out list, and invocation logging must stay off (`platform/README.md:53`, to recheck). | Server keeps only the cited line ID, or an "uncited" marker, for **20 minutes** (`platform/guide.ts:158-178`). The app sends `remember:false` (`mobile/guide/README.md:19`). The older `remember:true` path keeps up to 40 turns for 30 days and is used by no current client (`platform/README.md:119`). Logs hold categories only (`platform/guide.ts` `console.*` calls). | HTTPS | Consent on and off; Clear conversation; withdrawal deletes threads (`platform/member.ts:24`) | `mobile/guide/client.ts:143-148`; `Account.tsx:102` |
| Guide answer | Generated on the server | Returned to the device | — | Kept in device memory for up to 20 exchanges. Not saved after restart. | HTTPS | Clear conversation | `mobile/guide/README.md:19` |
| Guide draft | Typed | No | Device SecureStore, scoped to the subject | Until it is sent or cleared | — | Clear, sign-out | `mobile/guide/README.md:18` |
| Life stage (child, teen, young, adult) and locale | Welcome or Settings | **Yes**, with each Guide request | API | Validated per request (`platform/guide.ts:21`). Not stored separately. | HTTPS | Settings | — |
| Report on a Guide answer (**WIP**) | User taps Report | Yes | API → operator review | Retention to be defined (proposed 90 days). Includes text only if the user opts to include it. | HTTPS | — | PLAY-READINESS item 14 |
| Reader search text | Typed in Reader search | **Yes** | `POST /v2/search`, Sydney | Not stored. The rate limit uses a hashed IP bucket kept for 2 minutes (`platform/db.ts:13-19`). | HTTPS | — | `platform/content.ts:36-41`; `OPERATIONS.md:114` |
| Reader grant | `POST /v2/access` | Yes (random token) | API | Hashed, 900-second expiry (`platform/content.ts:12-22`) | HTTPS | — | `platform/README.md:21` |
| IP address | Network | Yes (inherent) | API Gateway and Lambda; Hugging Face for the model | Hashed for 2-minute rate-limit buckets. No API Gateway access log is defined in `platform/template.yml` (to confirm in the account). | HTTPS | — | `platform/db.ts:13-19` |
| Member subject, session token, invitation | Issued by the operator; the session is issued at sign-in | Yes | API and Railway Postgres (Singapore) | Session lasts one day. Member rows have no automatic deletion. Invitation stored as a hash. | HTTPS; TLS 1.3 to the database with a pinned certificate (`platform/README.md:37`) | Sign-out; operator revoke | `platform/001.sql:7-20`; `mobile/guide/session.ts` |
| Anonymous device identity (**WIP**) | Issued by the app or server at first Guide or cloud use | Yes | API and DB | To be defined | HTTPS | Must be deletable (§4) | Brief §C |
| Guest claim UUID (`x-guest-claim`) | Generated on the device | Only when a member chooses to bring in guest progress | API → `soul.claims` (hash only) | Kept with the member | HTTPS | Explicit confirmation | `mobile/guide/client.ts:87`; `platform/README.md:121` |
| Lesson progress and reviews | Completing lessons | Guests: **no** (AsyncStorage only). Members: yes, with sync. Anonymous identities: **WIP**. | API → `soul.progress` and `soul.repeats` | No retention limit and no user deletion today | HTTPS | — | `platform/api.ts:50-51`; `platform/001.sql:21-26` |
| Usage and metering records | Each Guide or Live request | Server-side record keyed by subject | `soul.usage` | No retention limit today. Needed for the A$10 monthly cap. | — | — | `platform/001.sql:55-63` |
| Consent records | Guide opt-in and withdrawal | Yes | `soul.guide_consent` | Kept with the member | HTTPS | Settings → Online Guide | `platform/003-content.sql:33-48` |
| Bookmarks, routine, reading position, themes, preferences | On the device | **No** | — | AsyncStorage, `allowBackup=false` | — | Uninstall | `mobile/device.ts`; `app.config.js:21` |
| Reminders | On the device | No | Android AlarmManager through expo-notifications | — | — | Settings and Android | `mobile/reminders.ts` |
| Crash reports and analytics | — | **None found.** No crash or analytics SDK in `package.json`. Firebase Messaging and Installations are linked but have no `google-services.json`. expo-updates is disabled in the preview. | — | Lambda logs: status categories and timings, 14 days (`platform/template.yml:115`). No user ID was seen in log calls. | — | — | 120 manifest; `platform/guide.ts`, `platform/lambda.ts` |
| OTA update check (production EAS build only, **if not disabled**) | App launch | Yes | Expo (`u.expo.dev`) | Expo's terms | HTTPS | — | `app.config.js:4,18` (owner decision) |
| Backups | Operator | — | Encrypted staging recovery snapshots on the release PC (DPAPI) | No defined expiry | — | — | `platform/README.md:15`; `STATUS.md:50` |

**Third parties and processors.**

- AWS: Lambda, API Gateway, Bedrock, Secrets Manager, S3 and CloudFront in Sydney; Transcribe planned.
- Railway: PostgreSQL in Singapore. Data travels Sydney ↔ Singapore.
- Hugging Face: model download only.
- Expo: only if OTA is enabled.

Each acts as a service provider or is a content host. **Nothing is sold or shared for advertising.**

## 2. Draft answers: Data collection and security

| Question | Draft answer | Depends on |
|---|---|---|
| Does your app collect or share any of the required user data types? | **Yes** | — |
| Is all of the user data collected by your app encrypted in transit? | **Yes.** HTTPS to API Gateway; TLS 1.3 from the API to the database; HTTPS to Hugging Face. | Confirm the release candidate's endpoints and the cloud Live transport (**WIP**) |
| Do you provide a way for users to request that their data is deleted? | **Currently no → must become yes before release.** Draft after the build: "Yes: in-app Settings → Account and privacy → Delete my online data, and a web request page." | **WIP** delete endpoint, Settings item and web page |
| Account deletion URL | *To be created by the owner* | **WIP** |
| Committed to follow the Play Families Policy (badge) | Opt in only after PLAY-READINESS item 13 is complete | Owner |
| Independent security review | No | — |

## 3. Draft answers: data types

"Collected" uses the Data safety definition. AWS and Railway are service providers, so **Shared is "No" for every row** unless the owner adds a non-processor recipient.

| Category → type | Collected? | Ephemeral? | Required or optional | Purposes | Notes and dependencies |
|---|---|---|---|---|---|
| Audio → Voice or sound recordings | **No today** (on-device only). **Yes if cloud Live ships.** | Yes, if Transcribe content is not kept: needs the AWS AI opt-out | Optional | App functionality | **WIP.** If production keeps `RECORD_AUDIO` blocked, or Live stays on-device, answer No. |
| Messages → Other in-app messages | **Yes** (Guide questions and the recent turns sent with them) | Yes for questions and answers. **No** for reports that include text (**WIP**). | Optional (Guide needs consent) | App functionality | The server keeps a line-ID anchor for 20 minutes, not the text |
| App activity → Other user-generated content | **Yes**, if reports with optional text are added (**WIP**). Otherwise covered by Messages. | No | Optional | App functionality; possibly safety and moderation (no separate purpose exists, so describe it in the privacy policy) | **WIP** |
| App activity → In-app search history | **Yes** (Reader search text) | Yes | Optional | App functionality | — |
| App activity → App interactions / Other actions (lesson completions, reviews) | **Yes for members with sync.** Anonymous: **WIP**. Guests: no. | No | Optional | App functionality | If anonymous users never sync progress, the answer stays "members only" |
| Device or other IDs | **Yes** (anonymous device identity **WIP**; guest-claim UUID; member subject) | No | Required for Guide and cloud Live; optional for the app as a whole | App functionality; Fraud prevention, security and compliance (rate limits and metering) | **WIP.** Confirm whether the identity is created at first launch or only when Guide or Live is first used. |
| Personal info → Other info (life stage or age band) | **Yes** (sent with each Guide request; an age band will be stored if the age screen is added) | Yes today; No if stored | Optional (Guide) | App functionality | Owner to confirm that "Other info" is the right category |
| Personal info → Religious or political beliefs | **Owner decision. Declaring is recommended.** Guide questions about Sikh practice and personal observance can reveal religious belief. | Yes | Optional | App functionality | Also special-category data under GDPR. Record the lawful basis. |
| Personal info → Name, email, phone, address | **No** | — | — | — | Invitations need no name or email (`platform/README.md:108`) |
| Location (approximate or precise) | **No** | — | — | — | The IP address is used only for hashed rate limits, never to derive location |
| App info and performance → Crash logs, Diagnostics | **No** | — | — | — | Server logs are categories without user identifiers, kept 14 days. Owner to confirm API Gateway access logging stays off. |
| Financial, health, contacts, calendar, photos, files, web history | **No** | — | — | — | — |

## 4. Deletion and retention statements for the privacy policy

These become true only once the **WIP** items exist.

- **On the device.** Guest progress, bookmarks, routines, reading preferences and drafts stay on the device. Uninstalling the app removes them. Android backup is off.
- **Guide.** Questions are processed to produce an answer and are not stored. A reference to the cited line is kept for 20 minutes to support a follow-up. *Clear conversation* or turning Guide off deletes it immediately.
- **Online identity.** *Delete my online data* removes the online identity, sessions, consent, synced progress and reviews, and pending Guide context. Usage records needed for spending limits are deleted or irreversibly anonymised within [N] days. Encrypted operator backups expire after [N] days.
- **Live.** Audio is processed on the phone. If cloud listening is chosen, audio is streamed to AWS in Sydney only during an active session and is not stored by SoulStride. This holds only with the AWS AI opt-out confirmed.
- **Reports.** Reports are kept for 90 days for safety review.
- **Not yet true.** Usage, progress, member, consent and claims rows have **no** retention limit, and **no** user-initiated deletion exists today.

## 5. Target audience and content: draft for the owner

| Question | Draft | Basis |
|---|---|---|
| Target age groups | **Mixed audience including children**, for example 9–12, 13–15, 16–17 and 18+. Owner decides whether 6–8 is included. **Do not select 18+ only.** | Welcome offers "Young reader · Set up with a parent" and "Teen · Ages 13–17" (`mobile/ui.tsx:22-23`). Every lesson has child and teen variants. |
| Could the store listing unintentionally appeal to children? | Moot, because children are declared. The listing should still stay calm and non-cartoonish. | [Target audience](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en) |
| Neutral age screen (mixed audience) | **Required, not built.** Ask for age or birth year neutrally before Guide or cloud Live is enabled without an invitation. Under-13 goes to the managed, preset-only path with no cloud audio. Store the age band with the anonymous identity and enforce it on the server. | Families page; PLAY-READINESS item 13 |
| Ads | None | 120 manifest has no ads SDK and no AD_ID |
| AAID / AD_ID permission | Not requested | 120 manifest |
| Location permission | Not requested | 120 manifest |
| SDKs in a child-directed context | Firebase Messaging and Installations (through expo-notifications, not initialised), Play Install Referrer (through expo-application, unused), androidx.biometric (unused). **Remove or block where possible.** Otherwise document that they are inactive. | `node_modules/expo-application/android/build.gradle:18`; `expo-secure-store/android/build.gradle:18` |
| Social features or chat with strangers | None. Guide is an AI assistant, not person-to-person chat. | — |
| Parental consent for children's data | The current managed flow needs a managed invitation plus parent re-approval, presets only, and no history (`mobile/guide/README.md:24`). **Without invitations, a new parent-approval mechanism is needed (WIP and owner).** Get legal advice (COPPA, GDPR, Australian Privacy Act). | Families page: comply with COPPA and GDPR |

## 6. Answers that change if the owner decides differently

- **Production blocks `RECORD_AUDIO`** (`app.config.js:26`): Audio is "No" and the Live disclosure is moot.
- **OTA enabled in production:** add Expo as a processor and add the launch update check to the privacy policy.
- **Staging backend reused for the public:** the privacy policy must say where data is stored: Sydney for compute, Singapore for the database.
- **Anonymous users sync progress:** App interactions becomes "Yes" for all online users.
