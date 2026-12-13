const test=require('node:test');
const {deepEqual,equal}=require('node:assert/strict');
const {checks}=require('./ci-paths.cjs');
test('an editorial revision exercises the published projection in Android and the platform',()=>{
  deepEqual(checks(['spiritual-app/curriculum/path/voices.ts']),{native:false,mobile:true,sources:false,platform:true,bench:false});
});
test('mobile JS needs smoke, dependencies require a fresh binary and SQL only needs platform checks',()=>{
  const js=checks(['spiritual-app/mobile/Lesson.tsx']);
  equal(js.mobile,true); equal(js.native,false);
  const native=checks(['spiritual-app/package-lock.json']);
  equal(native.native,true);equal(native.mobile,true);
  const audio=checks(['spiritual-app/modules/live/android/build.gradle']);
  equal(audio.native&&audio.mobile&&audio.bench,true);
  for(const name of ['fixture_server.py','fixture_apk.py','fixture-network.cjs','android-smoke.py','course.ts','local-preview.ps1'])
    equal(checks(['spiritual-app/scripts/'+name]).mobile,true);
  const db=checks(['spiritual-app/platform/001.sql']);
  equal(db.platform,true);equal(db.mobile,false);
  const corpus=checks(['spiritual-app/sources/reader.ts']);
  equal(corpus.platform&&corpus.sources&&corpus.bench,true);
});
