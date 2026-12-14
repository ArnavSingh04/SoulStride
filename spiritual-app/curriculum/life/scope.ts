import {isDeepStrictEqual as same} from 'node:util';
import type {Objective} from '../../shared/v1';
import type {Story} from './compile';

// Scope for the first complete teaching edition through Sohila. A change
// in absolute position or chunk does not change any Siree learning content.
export function throughSohila(archive:Objective[],stories:Story[]){
  const preserved=archive.filter(o=>o.id.startsWith('siree.'));
  const rewritten=archive.filter(o=>!o.id.startsWith('siree.'));
  if(preserved.length!==108||rewritten.length!==77||
     !rewritten.every(o=>/^(japji|sodar|sopurakh|sohila)\./u.test(o.id)))
    throw Error('Unexpected 2.7.0 inventory');
  const pending=stories.filter(o=>o.focus.archived);
  if(!same(pending.map(o=>o.id),preserved.map(o=>o.id)))throw Error('Expected exactly the original Siree Raag sequence');
  for(const [i,{focus,...o}] of pending.entries()){
    const old=preserved[i];
    if(!same({...o,order:old.order},old)||!same(focus.origins,[old.id])||!same(focus.spans,[old.lineIds]))
      throw Error('Changed deferred story '+o.id);
  }
  const covered=stories.filter(o=>!o.focus.archived);
  const ids=covered.flatMap(o=>o.focus.origins).sort();
  if(!same(ids,rewritten.map(o=>o.id).sort())||covered.some(o=>!o.focus.origins.includes(o.id)))
    throw Error('Incomplete rewrite through Sohila or unapproved expansion');
  return {rewritten:ids.length,deferred:pending.length,
    deferredVariants:pending.reduce((n,o)=>n+o.variants.length,0),
    deferredOccurrences:pending.reduce((n,o)=>n+o.lineIds.length,0)};
}
