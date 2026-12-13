-- Isolated rehearsal ONLY. Schema legacy_preview and mock auth.uid() are required.
-- Never run against Supabase. Live changes require a reviewed, separate migration.
BEGIN;
DO $$ DECLARE
  item text;
  prior record;
BEGIN
  FOREACH item IN ARRAY ARRAY['holy_books','prayers','bani_lines','prayer_lines','lessons','lesson_blocks','lesson_progress']
  LOOP
    EXECUTE format('ALTER TABLE legacy_preview.%I ENABLE ROW LEVEL SECURITY',item);
    EXECUTE format('REVOKE ALL ON TABLE legacy_preview.%I FROM PUBLIC,anon,authenticated',item);
    FOR prior IN SELECT policyname FROM pg_policies WHERE schemaname='legacy_preview' AND tablename=item
    LOOP
      EXECUTE format('DROP POLICY %I ON legacy_preview.%I',prior.policyname,item);
    END LOOP;
    IF item='lesson_progress' THEN
      GRANT SELECT ON legacy_preview.lesson_progress TO authenticated;
      CREATE POLICY own_only ON legacy_preview.lesson_progress FOR SELECT TO authenticated
        USING ((SELECT auth.uid()) = user_id);
    ELSE
      EXECUTE format('GRANT SELECT ON TABLE legacy_preview.%I TO anon,authenticated',item);
      EXECUTE format('CREATE POLICY content_read ON legacy_preview.%I FOR SELECT TO anon,authenticated USING (true)',item);
    END IF;
  END LOOP;
END $$;
COMMIT;
