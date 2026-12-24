// Shared by bundled content, Android, API and deterministic editorial tooling.
export const schema = 1 as const;
export const locales = ['en','hi','pa'] as const;
export const stages = ['child','teen','young','adult'] as const;
export type Locale = typeof locales[number];
export type Stage = typeof stages[number];
export type Localized = Record<Locale,string>;
export type Rights = Record<'comparison'|'editorial'|'bundle'|'offline'|'publicRepo'|'paid', 'allowed'|'unknown'|'denied'>;
export type Review = 'verified'|'pending'|'quarantined';
export interface Edition {
  id:string; name:string; source:string; sha256:string; rights:Rights; review:Review;
}
export interface Layer {
  text:string; attribution:string; edition:string;
}
export interface Line {
  id:string; edition:string; composition:string; order:number; ang?:number;
  author:string; original:string; roman?:string; devanagari?:string;
  translations?:Partial<Record<Locale,Layer>>; meanings?:Partial<Record<Locale,Layer>>;
  review:Review;
}
export interface Passage {id:string; lineIds:string[]; title:Localized}
export interface Prayer extends Passage {edition:string; complete:boolean}
export interface Corpus {editions:Edition[]; lines:Line[]; passages:Passage[]; prayers:Prayer[]}
export type Option = {id:string; text:string; feedback:string; conceptId?:string};
export interface Exercise {
  id:string; kind:'words'|'application'|'recall'|'reading'; prompt:string;
  options:Option[]; correctId:string;
  // The teaching player can introduce a new fact between decisions.
  situation?:string;
}
export interface Variant {
  locale:Locale; stage:Stage; title:string; scene:string; explanation:string;
  // Private reflection lives on the story screen. It has no answer key.
  pause?:{prompt:string;choices:{text:string;response:string}[]};
  beforeReading?:boolean;
  glossary?:{conceptId:string;term:string;meaning:string}[];
  goal:string; misconception:string; exercises:Exercise[]; recall:Exercise; reflection:string;
}
export interface Objective {
  id:string; order:number; passageId:string; lineIds:string[]; quote:string;
  author:string; ang:number; prerequisites:string[]; variants:Variant[];
}
export interface Pack {
  schema:1; version:string; previous:string|null; sourceIds:string[];
  review:Review; rights:Rights; objectives:Objective[];
}
export interface Manifest {
  schema:1; version:string; sha256:string; url:string; previous:string|null;
}
export interface Profile {locale:Locale; stage:Stage; dailyMinutes?:number}
export interface ProgressEvent {
  eventId:string; objectiveId:string; kind:'complete'|'review'; at:string; score:number;
}
export interface ProgressRequest {events:ProgressEvent[]}
export interface ProgressReply {events:ProgressEvent[]}
export interface Budget {spentMicros:number; heldMicros:number; limitMicros:number; resetAt:string}
export interface Citation {lineId:string; quote:string}
export interface GuideRequest extends Profile {requestId:string; question:string; threadId:string; scope?:string; remember?:boolean;
  hideOriginal?:boolean; recent?:{question:string;message:string}[];
  /** Unanswered text supplied for this turn only. Never an answer, source or history entry. */
  pendingQuestion?:string;
}
export interface GuideReply {
  status:'ok'|'uncertain'|'limit'|'offline'|'unavailable'; message:string;
  citations:Citation[]; budget?:Budget;
}
export interface LiveEvent {
  state:'searching'|'candidates'|'confirmed'|'lost'|'stopped'; lineIds:string[];
  confidence:number; elapsedMs:number; budget?:Budget;
}
export function variantFor(objective:Objective,profile:Profile) {
  return objective.variants.find(v=>v.locale===profile.locale && v.stage===profile.stage);
}
export function eligible(line:Line,editions:Edition[]) {
  const e=editions.find(x=>x.id===line.edition);
  return line.review==='verified' && e?.review==='verified' && e.rights.bundle==='allowed' && e.rights.offline==='allowed';
}
