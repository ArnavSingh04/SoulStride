import type {Unit} from '../author';
import {j33} from './j33';

// 2.9.0 copies of manuscripts that have since been edited in place for the
// Ang 100 edition. Empty until the first such edit. Before editing a
// published lesson file, freeze its 2.9.0 text:
//   node scripts/freeze-29.cjs j33.ts
// which copies the file from the 2.9.0 release commit into this folder and
// registers it here. tests/published29.test.ts fails otherwise.
export const frozen:Record<string,Unit>={
  [j33.id]:j33,
};
