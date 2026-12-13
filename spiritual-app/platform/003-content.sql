-- Additive. Existing sessions, packs and events remain untouched. Staging only.
BEGIN;
CREATE TABLE IF NOT EXISTS soul.course_versions (
  version text PRIMARY KEY CHECK(version ~ '^2[.][0-9]{1,5}[.][0-9]{1,5}$'),
  digest text UNIQUE NOT NULL CHECK(digest ~ '^[0-9a-f]{64}$'),
  bytes integer NOT NULL CHECK(bytes BETWEEN 1 AND 2097152),
  previous text REFERENCES soul.course_versions,
  created timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS soul.course_objects (
  version text NOT NULL REFERENCES soul.course_versions,
  digest text NOT NULL CHECK(digest ~ '^[0-9a-f]{64}$'),
  bytes integer NOT NULL CHECK(bytes BETWEEN 1 AND 2097152),
  PRIMARY KEY(version,digest)
);
CREATE TABLE IF NOT EXISTS soul.course_channel (
  id integer PRIMARY KEY CHECK(id=1),
  version text NOT NULL REFERENCES soul.course_versions,
  fallback text REFERENCES soul.course_versions
);
CREATE TABLE IF NOT EXISTS soul.guest_access (
  token_hash text PRIMARY KEY CHECK(token_hash ~ '^[0-9a-f]{64}$'),
  expires timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS guest_expiry ON soul.guest_access(expires);
CREATE TABLE IF NOT EXISTS soul.repeats (
  subject uuid NOT NULL REFERENCES soul.members,
  objective text NOT NULL,
  round integer NOT NULL CHECK(round BETWEEN 2 AND 100000),
  occurred timestamptz NOT NULL, score int NOT NULL CHECK(score BETWEEN 0 AND 100),
  PRIMARY KEY(subject,objective,round)
);
CREATE TABLE IF NOT EXISTS soul.guide_consent (
  subject uuid PRIMARY KEY REFERENCES soul.members,
  version integer NOT NULL CHECK(version=2),
  approved boolean NOT NULL, visit_hash text,
  changed timestamptz NOT NULL
);
CREATE OR REPLACE FUNCTION soul.invalidate_optin() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  UPDATE soul.guide_consent SET approved=false,visit_hash=NULL,changed=now() WHERE subject=NEW.subject;
  RETURN NEW;
END $$;
CREATE OR REPLACE TRIGGER invalidate_optin_on_access_change
  AFTER UPDATE OF active, managed, cloud, invite_hash ON soul.members
  FOR EACH ROW WHEN ((OLD.active,OLD.managed,OLD.cloud,OLD.invite_hash)
    IS DISTINCT FROM (NEW.active,NEW.managed,NEW.cloud,NEW.invite_hash))
  EXECUTE FUNCTION soul.invalidate_optin();
REVOKE ALL ON soul.course_versions,soul.course_objects,soul.course_channel,
  soul.guest_access,soul.repeats,soul.guide_consent FROM PUBLIC;
GRANT SELECT ON soul.course_versions,soul.course_objects,soul.course_channel TO soul_api;
GRANT SELECT,INSERT,DELETE ON soul.guest_access TO soul_api;
GRANT SELECT,INSERT ON soul.repeats TO soul_api;
GRANT SELECT,INSERT,UPDATE ON soul.guide_consent TO soul_api;
COMMIT;
