import type {Unit} from '../author';
import {so1} from './so1';
import {sp1praise} from './sp1praise';
import {sp1fear} from './sp1fear';
import {sd1} from './sd1';
import {j39} from './j39';
import {j37} from './j37';
import {j35} from './j35';
import {j34} from './j34';
import {j30} from './j30';
import {j29} from './j29';
import {j27} from './j27';
import {j19} from './j19';
import {j16a} from './j16a';
import {j15} from './j15';
import {j14} from './j14';
import {j12} from './j12';
import {j10} from './j10';
import {j06} from './j06';
import {j05} from './j05';
import {one} from './one';
import {j33} from './j33';

// 2.9.0 copies of manuscripts that have since been edited in place for the
// Ang 100 edition. Empty until the first such edit. Before editing a
// published lesson file, freeze its 2.9.0 text:
//   node scripts/freeze-29.cjs j33.ts
// which copies the file from the 2.9.0 release commit into this folder and
// registers it here. tests/published29.test.ts fails otherwise.
export const frozen:Record<string,Unit>={
  [so1.id]:so1,
  [sp1praise.id]:sp1praise,
  [sp1fear.id]:sp1fear,
  [sd1.id]:sd1,
  [j39.id]:j39,
  [j37.id]:j37,
  [j35.id]:j35,
  [j34.id]:j34,
  [j30.id]:j30,
  [j29.id]:j29,
  [j27.id]:j27,
  [j19.id]:j19,
  [j16a.id]:j16a,
  [j15.id]:j15,
  [j14.id]:j14,
  [j12.id]:j12,
  [j10.id]:j10,
  [j06.id]:j06,
  [j05.id]:j05,
  [one.id]:one,
  [j33.id]:j33,
};
