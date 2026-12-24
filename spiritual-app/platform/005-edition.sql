-- Teaching editions with a new major version get a pointer of their own.
-- A client asks for one with the X-Teaching-Major header. Preview 120 and
-- earlier never send it and keep reading soul.teaching_channel (2.x), which
-- this migration does not touch. Additive: nothing is dropped from the data,
-- rewritten or activated here. The pointer is set by course-admin after
-- staging. Rerunnable.
BEGIN;
-- Widen the version check from 2.x to 2.x or 3.x. Existing rows are
-- revalidated. activateCourse still refuses a 3.x edition on the 2.x pointers.
ALTER TABLE soul.course_versions DROP CONSTRAINT IF EXISTS course_versions_version_check;
ALTER TABLE soul.course_versions ADD CONSTRAINT course_versions_version_check
  CHECK(version ~ '^[23][.][0-9]{1,5}[.][0-9]{1,5}$');
CREATE TABLE IF NOT EXISTS soul.edition_channel (
  major integer PRIMARY KEY CHECK(major BETWEEN 3 AND 99),
  version text NOT NULL REFERENCES soul.course_versions,
  fallback text REFERENCES soul.course_versions
);
REVOKE ALL ON soul.edition_channel FROM PUBLIC;
GRANT SELECT ON soul.edition_channel TO soul_api;
COMMIT;
