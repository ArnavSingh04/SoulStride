-- Additive and idempotent. Apply as the migration owner after 004. Staging only.
-- Adds scoped anonymous device identities, renewable device credentials for
-- invited members, shared spending pools and Guide answer reports. Existing
-- members, sessions, consent, usage and progress rows are untouched.
BEGIN;

-- An anonymous identity is a member row created by the service itself. It is
-- never managed, never has an invitation and always belongs to one pool.
ALTER TABLE soul.members ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'invite';
ALTER TABLE soul.members ADD COLUMN IF NOT EXISTS pool text;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='members_kind_check' AND conrelid='soul.members'::regclass) THEN
    ALTER TABLE soul.members ADD CONSTRAINT members_kind_check CHECK (
      kind IN ('invite','anonymous') AND (pool IS NULL OR pool IN ('anonymous','preview')) AND
      ((kind='anonymous')=(pool IS NOT NULL)) AND (kind='invite' OR NOT managed));
  END IF;
END $$;

-- A bearer minted from a device credential remembers it, so signing out
-- of an invited account on one phone also retires that phone's credential.
ALTER TABLE soul.sessions ADD COLUMN IF NOT EXISTS device text;

-- Only the SHA-256 of a namespaced 256-bit device secret is stored.
CREATE TABLE IF NOT EXISTS soul.devices (
  secret_hash text PRIMARY KEY CHECK (secret_hash ~ '^[0-9a-f]{64}$'),
  subject uuid NOT NULL REFERENCES soul.members,
  created timestamptz NOT NULL,
  renewed timestamptz NOT NULL,
  expires timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS devices_by_subject ON soul.devices(subject);

-- Pool attribution is fixed when the hold is created. NULL means an invited
-- member outside every anonymous pool. Older rows keep NULL for both columns.
ALTER TABLE soul.usage ADD COLUMN IF NOT EXISTS pool text;
ALTER TABLE soul.usage ADD COLUMN IF NOT EXISTS reserved timestamptz;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='usage_pool_check' AND conrelid='soul.usage'::regclass) THEN
    ALTER TABLE soul.usage ADD CONSTRAINT usage_pool_check CHECK (pool IS NULL OR pool IN ('anonymous','preview'));
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS usage_by_pool ON soul.usage(month,pool) WHERE pool IS NOT NULL;

-- A report holds the generated answer and the reporter's optional note. It
-- holds no subject, question, bearer, device or address.
CREATE TABLE IF NOT EXISTS soul.reports (
  id uuid PRIMARY KEY,
  created timestamptz NOT NULL,
  expires timestamptz NOT NULL,
  reason text NOT NULL CHECK (reason IN ('harmful','incorrect','source','offensive','other')),
  locale text NOT NULL CHECK (locale IN ('en','hi','pa')),
  managed boolean NOT NULL,
  matched boolean NOT NULL,
  answer text NOT NULL CHECK (length(answer) BETWEEN 1 AND 2000),
  line_ids text[] NOT NULL CHECK (cardinality(line_ids) <= 8),
  note text CHECK (note IS NULL OR length(note) BETWEEN 1 AND 500),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','dismissed','actioned')),
  reviewed timestamptz,
  resolution text CHECK (resolution IS NULL OR length(resolution) <= 500)
);
CREATE INDEX IF NOT EXISTS reports_open ON soul.reports(created) WHERE status='open';

-- Cloud Live: explicit, revocable cloud-audio consent, separate from Guide
-- consent, and one row per listening session for the one-hour and
-- one-at-a-time rules. No audio, transcript or cue is stored anywhere.
CREATE TABLE IF NOT EXISTS soul.live_consent (
  subject uuid PRIMARY KEY REFERENCES soul.members,
  approved boolean NOT NULL,
  adult boolean NOT NULL,
  changed timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS soul.live_sessions (
  subject uuid NOT NULL REFERENCES soul.members,
  session text NOT NULL CHECK (session ~ '^[A-Za-z0-9_-]{16,64}$'),
  started timestamptz NOT NULL,
  last timestamptz NOT NULL,
  PRIMARY KEY (subject,session)
);
CREATE OR REPLACE FUNCTION soul.invalidate_live() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  UPDATE soul.live_consent SET approved=false,changed=now() WHERE subject=NEW.subject;
  DELETE FROM soul.live_sessions WHERE subject=NEW.subject;
  RETURN NEW;
END $$;
CREATE OR REPLACE TRIGGER invalidate_live_on_access_change
  AFTER UPDATE OF active, managed, cloud ON soul.members
  FOR EACH ROW WHEN ((OLD.active,OLD.managed,OLD.cloud) IS DISTINCT FROM (NEW.active,NEW.managed,NEW.cloud))
  EXECUTE FUNCTION soul.invalidate_live();

-- The runtime login cannot update member flags. These definer functions are
-- its only way to create an anonymous member, extend one, or erase personal data.
CREATE OR REPLACE FUNCTION soul.create_anonymous(p_subject uuid, p_secret text, p_pool text,
  p_now timestamptz, p_expires timestamptz) RETURNS void
  LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
BEGIN
  IF p_pool NOT IN ('anonymous','preview') OR p_expires <= p_now OR p_expires > p_now + interval '400 days'
     OR p_secret !~ '^[0-9a-f]{64}$' THEN
    RAISE EXCEPTION 'invalid anonymous identity';
  END IF;
  INSERT INTO soul.members(subject,invite_hash,active,managed,cloud,expires,kind,pool)
    VALUES (p_subject,'anonymous:'||p_subject::text,true,false,true,p_expires,'anonymous',p_pool);
  INSERT INTO soul.devices(secret_hash,subject,created,renewed,expires)
    VALUES (p_secret,p_subject,p_now,p_now,p_expires);
END $$;

CREATE OR REPLACE FUNCTION soul.extend_anonymous(p_subject uuid, p_now timestamptz, p_expires timestamptz)
  RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
BEGIN
  IF p_expires > p_now + interval '400 days' THEN RAISE EXCEPTION 'invalid expiry'; END IF;
  UPDATE soul.members SET expires=greatest(expires,p_expires)
    WHERE subject=p_subject AND kind='anonymous' AND active;
  RETURN FOUND;
END $$;

-- Removes every personal record of one subject and retires its credentials.
-- Spending rows stay for the shared monthly ceilings. They hold amounts and
-- token or second counts only, never text.
CREATE OR REPLACE FUNCTION soul.erase_member(p_subject uuid, p_now timestamptz)
  RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM soul.members WHERE subject=p_subject) THEN RETURN false; END IF;
  DELETE FROM soul.threads WHERE subject=p_subject;
  DELETE FROM soul.guide_consent WHERE subject=p_subject;
  DELETE FROM soul.live_consent WHERE subject=p_subject;
  DELETE FROM soul.live_sessions WHERE subject=p_subject;
  DELETE FROM soul.sessions WHERE subject=p_subject;
  DELETE FROM soul.devices WHERE subject=p_subject;
  DELETE FROM soul.progress WHERE subject=p_subject;
  DELETE FROM soul.repeats WHERE subject=p_subject;
  DELETE FROM soul.claims WHERE subject=p_subject;
  UPDATE soul.members SET active=false, cloud=false, legacy_sub=NULL, expires=least(expires,p_now),
      invite_hash='erased:'||subject::text
    WHERE subject=p_subject AND invite_hash NOT LIKE 'erased:%';
  RETURN true;
END $$;

REVOKE ALL ON soul.devices, soul.reports, soul.live_consent, soul.live_sessions FROM PUBLIC;
GRANT SELECT,INSERT,UPDATE,DELETE ON soul.live_consent, soul.live_sessions TO soul_api;
REVOKE ALL ON FUNCTION soul.create_anonymous(uuid,text,text,timestamptz,timestamptz) FROM PUBLIC;
REVOKE ALL ON FUNCTION soul.extend_anonymous(uuid,timestamptz,timestamptz) FROM PUBLIC;
REVOKE ALL ON FUNCTION soul.erase_member(uuid,timestamptz) FROM PUBLIC;
GRANT USAGE ON SCHEMA soul TO soul_api;
GRANT SELECT,INSERT,UPDATE,DELETE ON soul.devices TO soul_api;
GRANT INSERT ON soul.reports TO soul_api;
GRANT EXECUTE ON FUNCTION soul.create_anonymous(uuid,text,text,timestamptz,timestamptz) TO soul_api;
GRANT EXECUTE ON FUNCTION soul.extend_anonymous(uuid,timestamptz,timestamptz) TO soul_api;
GRANT EXECUTE ON FUNCTION soul.erase_member(uuid,timestamptz) TO soul_api;
COMMIT;
