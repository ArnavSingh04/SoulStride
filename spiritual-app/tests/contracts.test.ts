import { strict as assert } from 'node:assert';
import {test} from 'node:test';
import { eligible, locales, stages, type GuideReply, type LiveEvent, type ProgressRequest } from '../shared/v1';
import {pilotLines} from '../shared/pilot';
test('mobile references survive a Guide response and ambiguous Live events',()=>{
  const line=pilotLines[4];
  const reply:GuideReply={status:'ok',message:'',citations:[{lineId:line.id,quote:line.original}]};
  const live:LiveEvent={state:'candidates',lineIds:['a','b'],elapsedMs:1000,confidence:0.3};
  const update:ProgressRequest={events:[{eventId:'test',objectiveId:'japji.28',kind:'complete',at:new Date(0).toISOString(),score:50}]};
  assert.equal(reply.citations[0].lineId,'jp.292');
  assert.equal(live.lineIds.length,2);
  assert.equal(update.events.length,1);
  assert.equal(eligible(line,[]),false);
  assert.equal(stages.length*locales.length,12);
});
