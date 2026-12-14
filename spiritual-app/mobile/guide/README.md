# Spiritual Guide on Android

Guide is the online conversation tab in the private Android preview. Guests can read and learn without an invitation. Reading a new passage may still need a connection to fetch its content. Guide answers are AI-assisted reflections. A reference opens the source for the reader to check.

## Using Guide

1. Open **Guide → Use invitation** or sign in from Settings. Enter the private invitation in the protected field. Guest progress stays separate. Eligible accounts can explicitly bring in guest lessons from Settings.
2. Choose **Set up online questions**. The app explains what goes to AWS in Sydney, how a draft is saved and how to turn questions off. A cloud-enabled account and version 2 permission are both required. An adult can withdraw permission in **Settings → Online Guide**.
3. Choose a starter or write up to 750 characters. The starters disappear after the first exchange. During a reply, the send button becomes **Stop reply**. Stopping keeps the question available for editing. An eligible failure offers **Try again**. A manual retry is a new request.
4. Ask a follow-up in the same conversation. Tap the book card to open the full passage at the cited occurrence. Back returns to the conversation. **Aa** uses the same script and reading preferences as the Reader.
5. Use **Clear conversation** to remove the visible turns and draft. Clearing starts a fresh thread and requests deletion of the previous server context. If the connection fails, the old temporary reference expires independently.

## What is kept or sent

| Data | Handling |
| --- | --- |
| Invitation and session | Entry uses a protected field. The session is held in SecureStore and checked against the compiled API origin. A new sign-in is needed after expiry. Keep invitations and bearer tokens out of builds, screenshots, logs and reports. |
| Draft | Signed-in readers with free typing have one subject-scoped SecureStore draft. It can survive an interruption. A successful exchange or a confirmed clear empties it. Sign-out and revocation also attempt to remove it. Managed profiles have no saved draft. |
| Conversation | The visible thread keeps up to 20 exchanges in memory. Switching account or interface language creates a new Guide view. This screen sends `remember: false`. It does not offer saved transcripts or restore previous conversations after restart. |
| Follow-up context | The phone can send up to three recent questions and answers with the latest question. With history off, the API stores only a reference ID or an uncited marker for up to 20 minutes after a successful generated or cited turn. An explicit change of subject clears the prior conversation from the model prompt. Avoid identifying details. |
| Permission | The service checks the active session and permission during a turn. Turning questions off blocks new questions on this phone. If offline, a pending revocation is retried on foregrounding, while active and on a subsequent sign-in. Online context is cleared once the server receives the revocation. |
| Charges and failures | The server limits requests and enforces the shared Guide and Live monthly allowance. No spend controls appear in chat. Stop cancels the local wait and sends a best-effort cancellation request. Provider work already dispatched can still count. A missing service receipt can keep an allowance reserved. Guide has no automatic paid retry. |

Managed invitations require a parent to confirm the managed invitation again for that signed-in session. A new token requires fresh approval. The app offers prepared questions only, including a follow-up after a reply. The API enforces the exact locale, scope, question and parent approval, rejects supplied recent turns and disables saved chat history. A child profile cannot use an ordinary adult invitation to enable free typing.

## Evidence and deployment

The app uses the compiled HTTPS `EXPO_PUBLIC_API_URL`. Supply the origin and stage path, if any, without a version suffix. Keep database and model credentials on the service. The Android preview signs in through `/v1/session`, checks `/v2/consent` and sends turns to `/v2/guide`. The original v1 contract remains available for older clients. The local loopback fixture is for isolated testing only.

The service retrieves from the separately versioned SGGS index. For exact locations, it matches the original, Roman or Devanagari reading and asks for context when a quotation repeats. For reflection, it combines lexical and semantic retrieval. Selected passages have provisional editorial observations in three languages. The model uses these as context for an original reply. The service expands one verified author slot when supported and checks the resolved answer with the selected evidence. A separate review uses the same Sydney model. Scripture text always comes from stored occurrences. Personal guidance can continue without a citation if no passage helps. Service failures leave the draft available.

Before showing a cited answer, `client.ts` loads any required Ang window, checks the edition and scope, and compares the original Unicode text with the server citation. A mismatch withholds the answer. The card names the local section or Japji part and Ang. It labels the first visible layer from the shared Reader settings and indicates a pronunciation fallback when required. Tapping opens the exact cited line with all selected layers. With Gurmukhi hidden in English or Hindi, generated prose is checked on both the server and device. A user’s own input is preserved.

See [the staging Guide runbook](../../platform/guide-v2/README.md) for candidate promotion, verified corpus coverage, billing, rollback, retrieval measurements and the separate real-service test harness.

## Release checks

Run `npm.cmd run verify` from `spiritual-app` and `npm.cmd test` from `spiritual-app/platform`. The transport fixtures and database tests use synthetic data. Record hosted and Android results separately.

* On a private build, confirm that a guest can open Read and Learn. With a disposable adult account, test opt-in, typing above the keyboard, interruption, stopping, retry, follow-up and a new topic. Reopen after a restart to check draft handling.
* Follow a citation outside the initial reading window. Check the complete passage and exact line, Back navigation, and **Aa** changes in English, Hindi and Punjabi. Test repeated lines, missing content and a corrupt citation.
* Check clear, sign-out, a second identity, offline revocation and reconnection. Check a separate managed invitation without approval, with approval and with a fresh token. Free typing and saved turns must stay unavailable to that profile.
* Keep real provider traffic outside pull-request jobs. Use disposable testers and the bounded operator harness only for authorised staging checks.
