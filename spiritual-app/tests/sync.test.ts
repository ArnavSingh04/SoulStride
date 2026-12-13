import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {empty} from '../mobile/model';
import {mergeProgress} from '../mobile/merge';
test('sync only acknowledges matching events and restores reviews, preserving unrelated work',()=>{
 const event={eventId:'a',kind:'complete' as const,at:'2026-12-12T00:00:00Z',score:50,objectiveId:'japji.28'};
 const s={...empty,pending:[event,{...event,objectiveId:'japji.time',eventId:'b'}],bookmarks:['jp.001']};
 const remote=[{...event,kind:'review' as const,eventId:'q'},event];
 const next=mergeProgress(s,remote);
 a.deepEqual(mergeProgress(next,remote),next);
 a.equal(next.pending[0].eventId,'b');a.equal(next.pending.length,1);
 a.equal(next.done['japji.28'].reviewed,event.at);a.deepEqual(next.bookmarks,s.bookmarks);
});
