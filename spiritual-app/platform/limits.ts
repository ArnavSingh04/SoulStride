// Server-enforced access and spending limits, in one place. Every value here
// is a ceiling. An environment variable can only lower it. Raising one needs a
// reviewed code change, so a cap can never rise silently through configuration.
// Amounts are micro-AUD, like pricing.ts. The per-subject A$10 monthly CAP stays
// in pricing.ts and applies to anonymous identities and invited members alike.
export type Limits={
  bearerSeconds:number; sessionsPerSubject:number; devicesPerMember:number; anonymousIdleDays:number;
  identityPerIpMinute:number; issuePerIpHour:number; issuePerIpDay:number;
  issuePerDay:{anonymous:number;preview:number}; renewPerDeviceHour:number;
  guidePerIpMinute:number; guidePerDay:number;
  reportsPerDay:number; reportsPerIpDay:number; erasePerIpHour:number;
  inflightPerSubject:number; inflightAnonymous:number;
  live:{windowSeconds:number;sessionSeconds:number;concurrentSessions:number;windowsPerMinute:number;servicePerMinute:number;idleSeconds:number};
  pool:{month:number;day:number;previewMonth:number};
};
export const CEILINGS:Readonly<Limits>=Object.freeze({
  // Short-lived bearers. A device renews silently with its own secret.
  bearerSeconds:3600, sessionsPerSubject:4, devicesPerMember:4,
  // An anonymous identity unused for this long expires and is pruned.
  anonymousIdleDays:180,
  // New anonymous identities. A shared address (a Gurdwara or family Wi-Fi)
  // still allows several installs. The daily totals bound reset abuse.
  identityPerIpMinute:12, issuePerIpHour:6, issuePerIpDay:20,
  issuePerDay:{anonymous:500, preview:60}, renewPerDeviceHour:30,
  // Anonymous Guide traffic, in addition to eight questions a minute per subject.
  guidePerIpMinute:30, guidePerDay:150,
  reportsPerDay:10, reportsPerIpDay:30, erasePerIpHour:20,
  // Holds that may be awaiting a provider at the same moment.
  inflightPerSubject:3, inflightAnonymous:12,
  // Cloud Live (platform/LIVE-INTERFACE.md): windows of at most 6 s, one
  // listening session at a time per subject, one hour per session. Twelve
  // contiguous 5 s windows a minute leave room for a reconnect. A session
  // counts as current while its last window is under idleSeconds old.
  live:{windowSeconds:6,sessionSeconds:3600,concurrentSessions:1,windowsPerMinute:20,servicePerMinute:300,idleSeconds:15},
  // Every anonymous identity together, Guide and Live combined. The preview
  // pool (installs without a verified integrity verdict) has its own smaller
  // ceiling inside the anonymous total.
  pool:{month:60_000_000, day:15_000_000, previewMonth:40_000_000}
});

type Env=Record<string,string|undefined>;
function lower(env:Env,name:string,ceiling:number){
  const raw=env[name];
  if(raw===undefined||raw==='')return ceiling;
  const value=Number(raw);
  // A malformed value fails closed to zero rather than to the ceiling.
  if(!Number.isSafeInteger(value)||value<0)return 0;
  return Math.min(value,ceiling);
}
export function limits(env:Env=process.env):Limits{
  const c=CEILINGS;
  return {...c,live:{...c.live,servicePerMinute:lower(env,'SS_LIVE_SERVICE_PER_MINUTE',c.live.servicePerMinute)},
    issuePerIpDay:lower(env,'SS_ISSUE_PER_IP_DAY',c.issuePerIpDay),
    issuePerDay:{anonymous:lower(env,'SS_ISSUE_ANONYMOUS_DAY',c.issuePerDay.anonymous),
      preview:lower(env,'SS_ISSUE_PREVIEW_DAY',c.issuePerDay.preview)},
    pool:{month:lower(env,'SS_POOL_MONTH_MICROS',c.pool.month),day:lower(env,'SS_POOL_DAY_MICROS',c.pool.day),
      previewMonth:lower(env,'SS_POOL_PREVIEW_MONTH_MICROS',c.pool.previewMonth)},
    inflightAnonymous:lower(env,'SS_INFLIGHT_ANONYMOUS',c.inflightAnonymous)
  };
}
