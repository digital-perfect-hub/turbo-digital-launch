-- Die Rechtstexte von Creator Studio werden zentral auf der Website veröffentlicht (/creator-studio/...).
-- Dafür lässt die Tabelle legal_pages fünf weitere Slugs zu. Bestehende Zeilen bleiben unverändert.
DO $$
DECLARE
  con_name text;
BEGIN
  FOR con_name IN
    SELECT c.conname
    FROM pg_constraint c
    WHERE c.conrelid = 'public.legal_pages'::regclass
      AND c.contype = 'c'
      AND pg_get_constraintdef(c.oid) ILIKE '%slug%'
  LOOP
    EXECUTE format('ALTER TABLE public.legal_pages DROP CONSTRAINT %I', con_name);
  END LOOP;
END $$;

ALTER TABLE public.legal_pages
  ADD CONSTRAINT legal_pages_slug_check CHECK (
    slug IN ('impressum', 'datenschutz', 'agb', 'studio-impressum', 'studio-datenschutz', 'studio-agb', 'studio-ki-bedingungen', 'studio-avv')
  );
