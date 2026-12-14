-- A second pointer shares immutable objects with 115. The older app never
-- requests a teaching manifest. Its current and fallback editions stay live.
BEGIN;
CREATE TABLE IF NOT EXISTS soul.teaching_versions (
  version text PRIMARY KEY REFERENCES soul.course_versions
);
CREATE TABLE IF NOT EXISTS soul.teaching_channel (
  id integer PRIMARY KEY CHECK(id=1),
  version text NOT NULL REFERENCES soul.course_versions,
  fallback text REFERENCES soul.course_versions
);
REVOKE ALL ON soul.teaching_versions,soul.teaching_channel FROM PUBLIC;
GRANT SELECT ON soul.teaching_channel TO soul_api;
-- Only the verified old channel can initialise this pointer. A second run
-- after promotion must not rewind it.
INSERT INTO soul.teaching_channel(id,version,fallback)
 SELECT 1,c.version,c.fallback FROM soul.course_channel c JOIN soul.course_versions v USING(version)
 WHERE id=1 AND c.version='2.7.0' AND v.digest='5d973899ec5bff58e6d5e06b6e60f712f6b340d2513ce995f4225c347f4f55ef'
 ON CONFLICT(id) DO NOTHING;
COMMIT;
