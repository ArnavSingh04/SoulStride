import type { Exercise, Option } from '../shared/v1';

// Keep the choice, ID and its response together, including when a learner shuffles.
export const option = (id:string, text:string, feedback:string):Option => ({id, text, feedback});
export const ask = (kind:Exercise['kind'], prompt:string, correctId:string, ...options:Option[]):Exercise =>
  ({id:kind, kind, prompt, correctId, options});
