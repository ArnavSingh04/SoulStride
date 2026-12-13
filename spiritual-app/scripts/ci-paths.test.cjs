const test=require('node:test');
const {deepEqual,equal}=require('node:assert/strict');
const {checks}=require('./ci-paths.cjs');
test('an editorial revision runs the default pack gate without rebuilding Android',()=>{
  deepEqual(checks(['spiritual-app/curriculum/path/voices.ts']),{native:false,mobile:false,sources:false,platform:false,bench:false});
});
test('mobile JS needs smoke, dependencies require a fresh binary and SQL only needs platform checks',()=>{
  const js=checks(['spiritual-app/mobile/Lesson.tsx']);
  equal(js.mobile,true); equal(js.native,false);
  const native=checks(['spiritual-app/package-lock.json']);
  equal(native.native,true);equal(native.mobile,true);
  const db=checks(['spiritual-app/platform/001.sql']);
  equal(db.platform,true);equal(db.mobile,false);
  const corpus=checks(['spiritual-app/sources/reader.ts']);
  equal(corpus.platform&&corpus.sources&&corpus.bench,true);
});
