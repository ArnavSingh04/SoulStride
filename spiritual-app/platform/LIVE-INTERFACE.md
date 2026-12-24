# Follow Live · interface needed from access and metering

Owner of this request: Live (`claude/ang100-live`). Implementer: access owner (`platform/{auth,member,meter}.ts`, route registration in `api.ts`). The Live route itself lives in [live.ts](live.ts) and [transcribe.ts](transcribe.ts) and only calls what is listed here. Tests use a stub ([test/live.test.ts](test/live.test.ts)) until the access branch is merged.

## Status: disabled by default, honestly unavailable

Amazon Transcribe is denied for account 056235108029 by an AWS Organizations service control policy (see the owner action at the end). The on-device recogniser is the primary Follow Live route. The cloud adapter below is complete and tested against a stub, but `liveWindow` returns `503 {"error":"unavailable"}` and `GET /v2/live` returns `{"cloud":"unavailable"}` unless the operator sets `SS_LIVE_CLOUD=transcribe`. While disabled it never authenticates, reserves or contacts a provider. The app offers cloud listening only when the capability says `available`.

## Design in one paragraph

Cloud Live is **opt-in, per window and server-metered**. While the learner listens in the foreground, the phone posts contiguous, non-overlapping PCM windows (16 kHz mono s16le, at most 6 s) to `POST /v2/live/window`. Each request is authorised, reserved, transcribed by Amazon Transcribe streaming (pa-IN, Sydney) inside that one Lambda invocation, settled and answered with a short-lived cue. No socket outlives a request, no AWS credential or presigned URL reaches the phone, and revocation takes effect on the next window (at most 6 s later). Audio and cue text are never logged, stored or returned in errors.

## Functions the access owner provides

```ts
// platform/live-access.ts (or exported from auth/member/meter, any file is fine)
export type LiveSubject = {
  subject: string;        // member or anonymous identity, opaque
  managed: boolean;       // managed profile: always refused, no provider call
  adult: boolean;         // eligible for Listen (same rule the app uses)
  cloudAudio: boolean;    // explicit, revocable cloud-audio consent recorded server-side
};
export type LiveLease = {subject: string; id: string; deadline: number};
export type LiveLimits = {
  windowSeconds: 6;       // longest window accepted (body ≤ 6 × 32,000 bytes)
  sessionSeconds: 3600;   // one Sunday; windows after this are refused (403)
  concurrentSessions: 1;  // per subject
  windowsPerMinute: 20;   // contiguous 5 s windows need 12; leaves room for one retry-free reconnect
};
export interface LiveAccess {
  // 1. subject: verify the bearer (member session or anonymous identity). 401 if missing,
  //    expired or revoked. Applies the per-subject and aggregate rate limits.
  subject(bearer: string | undefined, now: Date): Promise<LiveSubject>;
  // 2. reserve: hold the cost of `seconds` (integer, 1..windowSeconds) under the shared A$10
  //    per UTC month ledger before any provider call. Request id = `live:${session}:${seq}`.
  //    Enforce limits: 402 exhausted, 409 duplicate id, 429 rate, 403 session over one hour or a
  //    second concurrent session, 503 stale price card. Session start = first reserved window.
  reserve(s: LiveSubject, w: {session: string; seq: number; seconds: number}, now: Date): Promise<LiveLease>;
  // 3. settle: idempotent. `billedSeconds` is already max(actual, card minimum), integer.
  //    Same Units shape as today: {seconds}. Returns AUD micros charged.
  settle(lease: LiveLease, billedSeconds: number): Promise<number>;
  // 3b. release: the provider was provably never contacted (validation or silence gate after
  //     reserve, connect refused). Drop the hold. Anything after connect is settled instead.
  release(lease: LiveLease): Promise<void>;
  // 4. revoke: consent withdrawal, profile change to managed/child, deletion or abuse.
  //    After it returns, subject().cloudAudio is false and reserve() refuses with 403.
  revoke(subject: string): Promise<void>;
  // 5. limits
  limits: LiveLimits;
}
```

The existing `Meter.reserve(subject,id,'live')` already holds `maximum.live = {seconds: 15}` with a 15 s deadline, and `settle(lease,{seconds})` already prices seconds with `CARD.second`. A thin wrapper is enough. Please keep `MAX_SEC` ≥ 6 and add `CARD.minimumSeconds` (0 per the current AWS page, see below) so the route can bill conservatively if AWS changes it.

## Route registration (api.ts and lambda.ts)

- `POST /v2/live/window`, binary body, `content-type: application/octet-stream`, headers `x-live-session` (`^[A-Za-z0-9_-]{16,64}$`), `x-live-seq` (integer ≥ 0), `x-live-rate` (`16000`). Response JSON `{cue:string, seconds:number, charged:boolean}` with `cache-control: no-store`.
- Dispatch it **before** the global 32 KiB check. Its own limit is 192,000 bytes of PCM (6 s). `lambda.ts` currently decodes base64 bodies to UTF-8, which corrupts PCM. For this path pass `Buffer.from(event.body,'base64')` unchanged as `bytes`.
- `GET /v2/live` (no auth) → `liveCapability({enabled: liveFlag(), access, recogniser})`.
- Call `liveWindow({enabled: liveFlag(), access, recogniser: transcribeRecogniser(), minimumSeconds: CARD.minimumSeconds ?? 0}, {bearer, bytes, session, seq, rate}, clock())` from [live.ts](live.ts). It returns `{statusCode, body}` with no audio or text in errors.
- Never log the request body or the response body for this path. `console.info('api status', code)` is fine.

## Template change for the lead (not deployed by Live)

Lambda execution role: `transcribe:StartStreamTranscriptionWebSocket` on `*` (Transcribe has no resource-level ARN for streaming). Nothing else. No new function, relay, EC2, ECS or bucket. The function timeout (25 s) and memory (512 MB) are enough: a 5 s window holds the invocation for about 2–3 s.

## Before enabling for real users (owner decisions)

0. **Organisation administrator (management account 342973270966):** service control policy `p-vdr8qv6h` explicitly denies Transcribe for member account 056235108029. Symptom on 24 Dec 2026: a single WebSocket `StartStreamTranscriptionWebSocket` handshake in ap-southeast-2 returned `AccessDeniedException … with an explicit deny in a service control policy`; `iam simulate-principal-policy` shows `explicitDeny`, `AllowedByOrganizations=false` for `transcribe:StartStreamTranscription`, `StartStreamTranscriptionWebSocket`, `StartTranscriptionJob` and `ListTranscriptionJobs`. No audio was processed or billed. Required action: exempt `transcribe:StartStreamTranscriptionWebSocket` (Sydney only) for this account, then set `SS_LIVE_CLOUD=transcribe` on staging after items 1 and 2.
1. The AWS Organization (`o-yemrnogytr`, management account not ours) has **no AI services opt-out policy enabled** (`describe-effective-policy` → policy type not enabled on 24 Dec 2026). AWS may store and use Transcribe content to improve the service until the management account enables `AISERVICES_OPT_OUT_POLICY` and opts out Transcribe (or all services). Do not enable cloud Live for real voices before that.
2. Verify billing granularity on the first Cost Explorer day after the test calls (see bench/cloud/README.md). The current AWS pricing page states one-second increments with no minimum for standard streaming.
