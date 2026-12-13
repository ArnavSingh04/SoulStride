-- Apply as the migration owner after 001. The pilot, its vector(5) column
-- and all member records are untouched. Publications are append-only. A
-- nullable pointer restores the old pilot without deleting an index.
BEGIN;

CREATE TABLE IF NOT EXISTS soul.guide_builds (
  build integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  revision text NOT NULL UNIQUE CHECK (revision ~ '^[a-f0-9]{64}$'),
  manifest jsonb NOT NULL,
  created timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS soul.guide_channel (
  id smallint PRIMARY KEY CHECK (id = 1),
  build integer REFERENCES soul.guide_builds,
  changed timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS soul.guide_batches (
  build int NOT NULL REFERENCES soul.guide_builds,
  kind text NOT NULL CHECK (kind IN ('lines','text','focus')),
  batch int NOT NULL CHECK (batch >= 0),
  digest text NOT NULL CHECK (digest ~ '^[a-f0-9]{64}$'),
  records int NOT NULL CHECK (records > 0),
  PRIMARY KEY (build,kind,batch)
);

-- Occurrence identity is independent of repeated text, headings or Ang.
-- Preserve the physical Ang and source group as well as reading passage
-- boundaries (Japji opening and first pauri share one upstream group).
CREATE TABLE IF NOT EXISTS soul.guide_lines (
  build int NOT NULL REFERENCES soul.guide_builds,
  seq int NOT NULL CHECK (seq BETWEEN 1 AND 60555),
  id text NOT NULL, ang smallint NOT NULL CHECK (ang BETWEEN 1 AND 1430),
  author text NOT NULL, edition text NOT NULL, passage text NOT NULL,
  group_id text NOT NULL, section_id text NOT NULL,
  original text NOT NULL CHECK (length(original)>0),
  roman text NOT NULL, deva text NOT NULL,
  heading boolean NOT NULL, rahao boolean NOT NULL,
  searchable text NOT NULL, initials text NOT NULL,
  PRIMARY KEY(build,seq), UNIQUE(build,id)
);
CREATE INDEX IF NOT EXISTS guide_lines_passage ON soul.guide_lines(build,passage,seq);
CREATE INDEX IF NOT EXISTS guide_lines_ang ON soul.guide_lines(build,ang,seq);

-- Text spans tile the complete corpus. Additional focus vectors are separate
-- author-written search aids, never represented as scripture or translations.
-- NULL vectors permit an explicit lexical-only release during an outage.
CREATE TABLE IF NOT EXISTS soul.guide_spans (
  build int NOT NULL REFERENCES soul.guide_builds,
  kind text NOT NULL CHECK (kind IN ('text','focus')),
  first_seq int NOT NULL, last_seq int NOT NULL CHECK (last_seq>=first_seq),
  passage text NOT NULL, terms text[] NOT NULL,
  note text NOT NULL, input_hash text NOT NULL CHECK (input_hash ~ '^[a-f0-9]{64}$'),
  embedding vector(256),
  PRIMARY KEY(build,kind,first_seq),
  FOREIGN KEY(build,first_seq) REFERENCES soul.guide_lines(build,seq),
  FOREIGN KEY(build,last_seq) REFERENCES soul.guide_lines(build,seq),
  CHECK ((kind='text' AND note='') OR (kind='focus' AND first_seq=last_seq AND note<>''))
);
CREATE INDEX IF NOT EXISTS guide_spans_passage ON soul.guide_spans(build,passage);
-- At this scale exact cosine search is inexpensive and avoids ANN recall
-- loss. GIN only accelerates the complementary lexical branch.
CREATE INDEX IF NOT EXISTS guide_spans_terms ON soul.guide_spans USING gin(terms);

GRANT SELECT ON soul.guide_builds,soul.guide_channel,soul.guide_lines,soul.guide_spans TO soul_api;
COMMIT;
