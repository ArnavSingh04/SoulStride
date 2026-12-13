-- Staging database only, run as the migration owner. The API login is not this role.
BEGIN;
CREATE EXTENSION IF NOT EXISTS vector;
CREATE SCHEMA IF NOT EXISTS soul;
REVOKE ALL ON SCHEMA soul FROM PUBLIC;

CREATE TABLE IF NOT EXISTS soul.members (
  subject uuid PRIMARY KEY,
  invite_hash text UNIQUE NOT NULL,
  active boolean NOT NULL DEFAULT true,
  managed boolean NOT NULL DEFAULT false,
  cloud boolean NOT NULL DEFAULT false,
  expires timestamptz NOT NULL,
  legacy_sub uuid UNIQUE
);
CREATE TABLE IF NOT EXISTS soul.sessions (
  token_hash text PRIMARY KEY,
  subject uuid NOT NULL REFERENCES soul.members,
  expires timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS soul.progress (
  subject uuid NOT NULL REFERENCES soul.members,
  objective text NOT NULL, kind text NOT NULL CHECK (kind IN ('review','complete')),
  event_id text NOT NULL, occurred timestamptz NOT NULL, score int NOT NULL CHECK(score BETWEEN 0 AND 100),
  PRIMARY KEY(subject,objective,kind), UNIQUE(subject,event_id)
);
CREATE TABLE IF NOT EXISTS soul.claims (
  guest_hash text PRIMARY KEY,
  subject uuid NOT NULL REFERENCES soul.members
);
CREATE TABLE IF NOT EXISTS soul.threads (
  subject uuid NOT NULL REFERENCES soul.members, thread text NOT NULL,
  anchor text NOT NULL, expires timestamptz NOT NULL, history jsonb,
  PRIMARY KEY(subject,thread)
);
-- A deleted thread cannot be recreated by an older in-flight provider reply.
-- Re-running migration 001 upgrades pre-release databases without dropping rows.
ALTER TABLE soul.threads ADD COLUMN IF NOT EXISTS generation uuid NOT NULL DEFAULT gen_random_uuid();

CREATE OR REPLACE FUNCTION soul.invalidate_threads() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  DELETE FROM soul.threads WHERE subject=NEW.subject;
  RETURN NEW;
END $$;
CREATE OR REPLACE TRIGGER invalidate_guide_on_access_change
  AFTER UPDATE OF active, managed, cloud ON soul.members
  FOR EACH ROW WHEN ((OLD.active,OLD.managed,OLD.cloud) IS DISTINCT FROM (NEW.active,NEW.managed,NEW.cloud))
  EXECUTE FUNCTION soul.invalidate_threads();

CREATE TABLE IF NOT EXISTS soul.limits (
  bucket text PRIMARY KEY, count int NOT NULL, expires timestamptz NOT NULL
);
-- The member row serializes every charge and request-id check. A dispatched
-- request which times out retains its full bound until actual usage arrives.
CREATE TABLE IF NOT EXISTS soul.usage (
  subject uuid NOT NULL REFERENCES soul.members, request_id text NOT NULL,
  service text NOT NULL CHECK(service IN ('guide','live')), month text NOT NULL,
  price_version text NOT NULL, hold int NOT NULL CHECK(hold>0), actual int,
  status text NOT NULL CHECK(status IN ('held','sent','unknown','settled','expired')),
  deadline timestamptz NOT NULL, units jsonb,
  CHECK(actual BETWEEN 0 AND hold), PRIMARY KEY(subject,request_id)
);
CREATE INDEX IF NOT EXISTS by_month ON soul.usage(subject,month);
CREATE TABLE IF NOT EXISTS soul.packs (
  version text PRIMARY KEY, digest text UNIQUE NOT NULL, url text NOT NULL, previous text REFERENCES soul.packs
);
CREATE TABLE IF NOT EXISTS soul.channel (
  channel text PRIMARY KEY, version text NOT NULL REFERENCES soul.packs
);
CREATE TABLE IF NOT EXISTS soul.passages (
  id text PRIMARY KEY, composition text NOT NULL, lines jsonb NOT NULL
);
CREATE TABLE IF NOT EXISTS soul.evidence (
  id text PRIMARY KEY, passage text NOT NULL REFERENCES soul.passages,
  original text NOT NULL, searchable text NOT NULL,
  concept vector(5) NOT NULL, ang int, annotation text NOT NULL
);
CREATE INDEX IF NOT EXISTS by_passage ON soul.evidence(passage);
-- Empty means unique. NULL means the operator must rebuild the occurrence index.
ALTER TABLE soul.evidence ADD COLUMN IF NOT EXISTS repeated_sggs text;
ALTER TABLE soul.evidence ADD COLUMN IF NOT EXISTS repeated_japji text;

-- Runtime login must be granted this non-login role separately by the database owner.
DO $$ BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='soul_api') THEN
    CREATE ROLE soul_api NOLOGIN;
  END IF;
END $$;
GRANT USAGE ON SCHEMA soul TO soul_api;
GRANT SELECT ON ALL TABLES IN SCHEMA soul TO soul_api;
GRANT INSERT,UPDATE,DELETE ON soul.sessions,soul.limits,soul.threads TO soul_api;
GRANT INSERT ON soul.progress,soul.claims TO soul_api;
GRANT INSERT,UPDATE ON soul.usage TO soul_api;
-- FOR UPDATE requires update privilege on a column. A transaction advisory
-- lock on the stable subject avoids granting update on member permissions.
COMMIT;
