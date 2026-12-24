import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {hosting,liveHourMicros,turnMicros,variable} from '../estimate';
import {CAP,cost,maximum} from '../pricing';

test('four and five one-hour Sundays plus normal Guide use stay inside the unchanged A$10 ceiling',()=>{
  assert.equal(CAP,10_000_000);
  // 240 settled 15-second windows, each 2,500,500 nano-USD rounded up to 4,236 micro-AUD.
  assert.equal(liveHourMicros(),1_016_640);
  assert.equal(turnMicros(),5_685);
  assert.deepEqual(variable({sundays:4,questions:60}),{live:4_066_560,guide:341_100,total:4_407_660,cap:CAP,withinCap:true});
  assert.deepEqual(variable({sundays:5,questions:60}),{live:5_083_200,guide:341_100,total:5_424_300,cap:CAP,withinCap:true});
  assert.equal(variable({sundays:5,questions:300}).total,6_788_700);
  // Ten full hours would not fit. The meter refuses the hold, never raises the cap.
  assert.equal(variable({sundays:10,questions:0}).withinCap,false);
  // A whole Live window costs the same through the meter.
  assert.equal(cost({seconds:15})*240,liveHourMicros());
  assert.ok(cost(maximum.live)>0);
});

test('fixed hosting is separate and small at preview scale',()=>{
  const h=hosting();
  assert.ok(h.awsUsd>0.4&&h.awsUsd<0.7,String(h.awsUsd));
  assert.ok(h.aws.secrets>=0.4);
  assert.deepEqual(h.railwayUsd,{hobby:5,pro:20});
});
