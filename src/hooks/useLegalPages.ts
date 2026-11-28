import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContext } from "@/context/SiteContext";
import { DEFAULT_SITE_ID } from "@/lib/site";

export type LegalPageSlug = "impressum" | "datenschutz" | "agb" | "studio-impressum" | "studio-datenschutz" | "studio-agb" | "studio-ki-bedingungen" | "studio-avv";

// Die Rechtstexte von Creator Studio stehen zentral auf dieser Website unter /creator-studio/<Pfad>; das Studio verlinkt dorthin.
export const STUDIO_LEGAL_PATHS: Record<string, LegalPageSlug> = {
  impressum: "studio-impressum",
  datenschutz: "studio-datenschutz",
  agb: "studio-agb",
  "ki-nutzungsbedingungen": "studio-ki-bedingungen",
  auftragsverarbeitung: "studio-avv",
};

export type LegalPageRecord = {
  id: string;
  slug: LegalPageSlug;
  title: string;
  seo_title: string | null;
  seo_description: string | null;
  body: string | null;
  is_published: boolean;
  created_at?: string | null;
  updated_at?: string | null;
};

// Vorgabe für eine Rechtsseite von Creator Studio, solange in der Verwaltung noch kein Text steht.
const studioDefault = (slug: LegalPageSlug, title: string) => ({
  slug,
  title,
  seo_title: `${title} | Creator Studio`,
  seo_description: `${title} von Creator Studio, einem Dienst von Digital-Perfect.`,
  is_published: true,
  body: "<p>Bitte pflege diese Seite im Admin-Modul „Recht & SEO“.</p>",
});

export const legalPageDefaults: Record<LegalPageSlug, Pick<LegalPageRecord, "slug" | "title" | "seo_title" | "seo_description" | "body" | "is_published">> = {
  "studio-impressum": studioDefault("studio-impressum", "Impressum und Anbieterinformationen Creator Studio"),
  "studio-datenschutz": studioDefault("studio-datenschutz", "Datenschutzerklärung Creator Studio"),
  "studio-agb": studioDefault("studio-agb", "Allgemeine Geschäftsbedingungen Creator Studio"),
  "studio-ki-bedingungen": studioDefault("studio-ki-bedingungen", "KI-Nutzungsbedingungen und Content-Richtlinie"),
  "studio-avv": studioDefault("studio-avv", "Auftragsverarbeitungsvertrag Creator Studio"),
  impressum: {
    slug: "impressum",
    title: "Impressum",
    seo_title: "Impressum | Digital-Perfect",
    seo_description: "Anbieterkennzeichnung, Kontaktinformationen und rechtliche Hinweise.",
    is_published: true,
    body: `
      <h2>Angaben gemäß § 5 TMG / § 25 MedienG</h2>
      <p>Digital-Perfect</p>
      <h2>Kontakt</h2>
      <p>Bitte pflege diese Seite im Admin-Modul „Recht & SEO“.</p>
    `,
  },
  datenschutz: {
    slug: "datenschutz",
    title: "Datenschutzerklärung",
    seo_title: "Datenschutzerklärung | Digital-Perfect",
    seo_description: "Informationen zur Verarbeitung personenbezogener Daten auf dieser Website.",
    is_published: true,
    body: `
      <h2>1. Datenschutz auf einen Blick</h2>
      <p>Bitte pflege diese Seite vollständig im Admin-Modul „Recht & SEO“.</p>
    `,
  },
  agb: {
    slug: "agb",
    title: "Allgemeine Geschäftsbedingungen",
    seo_title: "AGB | Digital-Perfect",
    seo_description: "Vertragsbedingungen für digitale Leistungen, Projekte und Produkte.",
    is_published: true,
    body: `
      <h2>§ 1 Geltungsbereich</h2>
      <p>Bitte pflege diese Seite vollständig im Admin-Modul „Recht & SEO“.</p>
    `,
  },
};

// Sperre gegen Platzhalter: Ein Rechtstext wird nur gezeigt, wenn er aus der Datenbank kommt, veröffentlicht ist,
// eine Mindestlänge hat und keine Platzhalter enthält ("Bitte pflege diese Seite", "[[Angabe fehlt]]").
// Sonst zeigt die Seite einen neutralen Hinweis und ist für Suchmaschinen gesperrt (noindex).
// Auch die Vermerke der Entwürfe von Creator Studio sperren: [FEHLT: …], [ANWALT: …], [BETREIBER: …], [STEUER: …].
export const LEGAL_PLACEHOLDER_PATTERNS = [/bitte pflege/i, /\[\[/, /\]\]/, /\[(?:FEHLT|ANWALT|BETREIBER|STEUER)\b/, /platzhalter/i, /lorem ipsum/i];
export const MIN_LEGAL_TEXT_LENGTH = 250;

export const isLegalPagePublishable = (page?: Pick<LegalPageRecord, "id" | "body" | "is_published"> | null) => {
  if (!page || !page.is_published || String(page.id).startsWith("fallback-")) return false;
  const text = (page.body || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < MIN_LEGAL_TEXT_LENGTH) return false;
  return !LEGAL_PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(page.body || ""));
};

// Links auf Rechtsseiten, wie sie in der Fußzeile stehen. Der Link auf die AGB entfällt, solange dort kein echter,
// veröffentlichter Text liegt: Eine Fußzeile soll nicht auf Geschäftsbedingungen zeigen, die es nicht gibt. Impressum und
// Datenschutz bleiben immer verlinkt.
export const withoutUnpublishedTerms = <T extends { url: string }>(links: readonly T[], termsPublishable: boolean): T[] =>
  links.filter((link) => termsPublishable || !/^\/agb\/?(?:[?#].*)?$/i.test((link.url || "").trim()));

export const useLegalPage = (slug: LegalPageSlug, enabled = true) => {
  const { activeSiteId } = useSiteContext();
  const siteId = activeSiteId || DEFAULT_SITE_ID;

  return useQuery({
    queryKey: ["legal-page", siteId, slug],
    enabled: Boolean(siteId) && enabled,
    queryFn: async (): Promise<LegalPageRecord> => {
      const fallback = legalPageDefaults[slug];
      const { data, error } = await supabase
        .from("legal_pages" as never)
        .select("*")
        .eq("slug", slug)
        .eq("site_id", siteId)
        .maybeSingle();

      if (error) {
        return {
          id: `fallback-${slug}`,
          ...fallback,
        };
      }

      if (!data) {
        return {
          id: `fallback-${slug}`,
          ...fallback,
        };
      }

      return data as unknown as LegalPageRecord;
    },
  });
};

export const useLegalPages = () => {
  const { activeSiteId } = useSiteContext();
  const siteId = activeSiteId || DEFAULT_SITE_ID;

  return useQuery({
    queryKey: ["legal-pages", siteId],
    enabled: Boolean(siteId),
    queryFn: async (): Promise<LegalPageRecord[]> => {
      const { data, error } = await supabase
        .from("legal_pages" as never)
        .select("*")
        .eq("site_id", siteId)
        .order("slug", { ascending: true });

      if (error || !data) {
        return Object.values(legalPageDefaults).map((page) => ({
          id: `fallback-${page.slug}`,
          ...page,
        }));
      }

      return data as unknown as LegalPageRecord[];
    },
  });
};
