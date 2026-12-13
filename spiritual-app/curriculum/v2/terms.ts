import type {Entry, T} from './author';
import {cue} from './cues';

// Only exact terms selected by the editor are projected into the glossary.
// The tests bind the Punjabi label to the lesson's verified source span.
export function term(id:string,original:string,meaning:T):Entry {
  return [id,[cue(original,'en'),cue(original,'hi'),original],meaning];
}
