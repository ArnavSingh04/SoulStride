import type {Unit} from './author';
import {units} from './units';
import {frozen} from './frozen29';
import record from './frozen29/manuscripts.json';

// The manuscripts of Teaching 2.9.0, in its order. The Ang 100 edition edits
// units.ts and its files in place; 2.9.0 keeps compiling from the frozen copy
// of any lesson changed or removed since (curriculum/life/frozen29), so its
// manifest stays 5dc80b17…209a. Hashes of every 2.9.0 manuscript are recorded
// in frozen29/manuscripts.json and checked by tests/published29.test.ts.
export const published29:Unit[]=Object.keys(record.sha256).map(id=>{
  const u=frozen[id]??units.find(x=>x.id===id);
  if(!u)throw Error(id+' left units.ts. Freeze its 2.9.0 file first: node scripts/freeze-29.cjs <file>.ts');
  return u;
});
