# Spiritual Guide on Android

The offline edition opens the reviewed passages for the opening, pauri 28 and Ang 10. It also accepts phrase searches in the selected scope. A study note comes from an authored lesson. Only the invited cloud flow requests a generated suggestion.

## Connect a private build

1. Deploy the staging API and seed the same edition used by the handset. The session response needs the managed and cloud flags from the platform sign-in handler.
2. Set `EXPO_PUBLIC_API_URL` to the HTTPS API origin, with its stage path if applicable. Omit the `/v1` suffix. Build the bundle with that setting. An unset or malformed address disables all remote Guide calls.
3. Enter the member's invitation inside Guide. Keep invitations and bearer tokens out of build settings, app logs, captures and issue reports. Invitations and AWS credentials never belong in the repo.
4. The host should key the app's private state by session subject, persist transitions through `storeSession`, and flush pending progress only for the active account. Send an optional guest claim only for an explicitly requested one-time import. An expired session preserves access to the account's local progress but requires a fresh invitation login for network operations.

## Privacy and evidence

The session and optional chat identifier live in SecureStore. A saved identifier is scoped to account, language and API origin. No transcript or draft is saved on the handset by the Guide. A temporary thread stores the current passage anchor on the server for 20 minutes. Explicitly remembered chats can be reopened on that device and deleted from the server. The server expires a saved chat 30 days after its last saved answer. Provider-side processing and retention require separate review.

The server must enable the member for cloud use. Managed invites additionally require a parent to opt in for the current visit. Managed profiles get fixed question choices without saved chats. The in-app prompt is a consent reminder. Server-side invite flags enforce eligibility.

The client validates the response before displaying an application. Each live reference must resolve to an eligible line in scope with an exact Unicode match. The displayed quotation and any attributed translation come from the installed edition. Saved turns carry their source ID and are resolved locally on reopening. Errors omit provider details. A failed turn never triggers an automatic paid retry.

## Test

Run `npm run verify` from `spiritual-app`. The Guide tests use a local transport fixture and the real source index. They do not contact a model.

For a handset smoke, turn on airplane mode. Use the topic controls to open `jp.292`, `jp.001` and `sg.10.5PF1`. Search for `ਆਦੇਸੁ ਤਿਸੈ ਆਦੇਸੁ` and verify the two source links `jp.293` and `jp.298` open different occurrences. Switch between English, Hindi and Punjabi and confirm the labels and study notes change.

On an authorized staging build, use test invites for two distinct members. Verify a jealousy question and a pauri follow-up, open the exact Reader occurrence, delete an opted-in saved chat, switch accounts, check the balance and simulate an outage. Confirm the managed invitation cannot persist a chat. The local transport tests provide no device or hosted-service attestation.
