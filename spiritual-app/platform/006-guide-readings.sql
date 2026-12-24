-- Additive. Apply as the migration owner after 002-guide.sql and 005-access.sql. Adds the
-- contextual-reading layer used by Guide index schema 3. Schema 2 builds,
-- the active pointer and every existing row are untouched. Rolling back the
-- pointer to a schema 2 build needs no schema change.
BEGIN;

-- Allow reading batches in the shared publication ledger.
ALTER TABLE soul.guide_batches DROP CONSTRAINT IF EXISTS guide_batches_kind_check;
ALTER TABLE soul.guide_batches ADD CONSTRAINT guide_batches_kind_check
  CHECK (kind IN ('lines','text','focus','readings'));

-- An interpretation of a span of occurrences, bound to one exact witness.
-- `reading` and `cautions` may reach the answer writer as interpretation.
-- `concerns` are search hints only. None of these is scripture, a quotation
-- or a translation; the original always comes from soul.guide_lines.
CREATE TABLE IF NOT EXISTS soul.guide_readings (
  build int NOT NULL REFERENCES soul.guide_builds,
  id text NOT NULL CHECK (id ~ '^[a-z]+:[A-Za-z0-9._:-]{1,96}$'),
  lang text NOT NULL CHECK (lang IN ('en','hi','pa')),
  layer text NOT NULL CHECK (layer IN ('aid','course','focus','note','unit')),
  source text NOT NULL,
  passage text NOT NULL,
  first_seq int NOT NULL, last_seq int NOT NULL CHECK (last_seq>=first_seq),
  witness text NOT NULL, witness_seq int NOT NULL,
  author text NOT NULL, ang smallint NOT NULL CHECK (ang BETWEEN 1 AND 1430),
  reading text NOT NULL CHECK (length(reading)>0),
  concerns text NOT NULL, cautions text NOT NULL,
  tags text[] NOT NULL, terms text[] NOT NULL,
  input_hash text NOT NULL CHECK (input_hash ~ '^[a-f0-9]{64}$'),
  embedding vector(256),
  PRIMARY KEY(build,id,lang),
  FOREIGN KEY(build,first_seq) REFERENCES soul.guide_lines(build,seq),
  FOREIGN KEY(build,last_seq) REFERENCES soul.guide_lines(build,seq),
  FOREIGN KEY(build,witness_seq) REFERENCES soul.guide_lines(build,seq),
  CHECK (witness_seq BETWEEN first_seq AND last_seq)
);
CREATE INDEX IF NOT EXISTS guide_readings_passage ON soul.guide_readings(build,passage);
CREATE INDEX IF NOT EXISTS guide_readings_terms ON soul.guide_readings USING gin(terms);

GRANT SELECT ON soul.guide_readings TO soul_api;
COMMIT;
