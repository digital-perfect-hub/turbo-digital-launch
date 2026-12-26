import { Suspense, lazy, startTransition, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Star } from "lucide-react";
import { HeroAndPlatforms } from "./Hero";
import { VIDEO_TEST } from "./media";
import { Reveal } from "./motion";
import { PRICING_RELEASED, PricingSection, usePricing } from "./Pricing";
import { Services } from "./Services";
import { StudioResults } from "./Showcase";
import { STEPS_NOTE, StudioDemo } from "./StudioSteps";
import { requestInterest } from "./AppShell";
import { PremiumContact, PremiumShell, useReturning } from "./Shell";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContext } from "@/context/SiteContext";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { DEFAULT_SITE_ID } from "@/lib/site";
import { COST_POINTS, FOUNDER, GOOGLE_PROFILE, VOICE_LABELS, WAYS } from "./content";
import "@/styles/premium-stage.css";

// Prüfansicht für ein echtes Gerät, nur mit ?videotest in der Adresse geladen.
const VideoProbe = lazy(() => import("./VideoProbe"));

// Creator Studio auf der Startseite, ein Kapitel: was es ist, die sieben Vorführungen zum Durchklicken und echte Ergebnisse. Galerie mit
// Bilderring, freie Videos in voller Größe und die Kostenkontrolle stehen auf der Produktseite.
const StudioChapter = () => (
  <section id="creator-studio" className="pm-section pv-studio" aria-labelledby="pm-studio-title">
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <h2 id="pm-studio-title" className="pm-h2">Creator Studio. Unsere Software für <span className="pv-keep">KI-Content.</span></h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">
            Du entwickelst eine KI-Figur, die in jeder Szene wiedererkennbar bleibt, erstellst mit ihr Bilder und Videos, mischst freie
            Szenen dazu, und das Studio schneidet alles zu einem fertigen Video. Es läuft im Browser und ist derzeit in der Pilotphase.
          </p>
          <div className="pm-cta">
            <a className="pm-btn" href="#kontakt" onClick={() => requestInterest("Creator Studio: Pilotzugang")}>
              Pilotzugang anfragen <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link className="pm-textlink" to="/creator-studio">Creator Studio im Detail <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </Reveal>
      </div>
      <div id="studio" className="pv-studio__demo" role="group" aria-label="So funktioniert Creator Studio">
        <StudioDemo calm />
        <p className="pm-caption">{STEPS_NOTE}</p>
      </div>
      <StudioResults />
    </div>
  </section>
);

// Kostenkontrolle, ruhig und hell erklärt: vier einfache Zusagen, ohne Beispielbeträge.
// Preise: Die Preistabelle bleibt auf der öffentlichen Website ausgeblendet, bis der Verkauf ausdrücklich freigegeben ist
// (PRICING_RELEASED in Pricing.tsx). Bis dahin steht hier der Abschnitt, der beschreibt, wie das Studio abrechnet, und es wird
// keine Preisliste abgefragt. Nach der Freigabe gilt die bisherige Logik unverändert: Gibt das Studio eine gültige Preisliste aus,
// zeigt die Seite Tarife, Guthaben und Beispielpreise von dort; solange die Antwort aussteht, hält der Abschnitt nur seinen Platz.
const ReleasedPricing = () => {
  const state = usePricing();
  if (state.status === "ready") return <PricingSection pricing={state.pricing} planned={state.planned} />;
  if (state.status === "pending") return <section id="kosten" className="pm-section pm-light pm-cost pv-pricing--pending" aria-hidden="true" />;
  return <CurrentCost />;
};

export const CostSection = () => (PRICING_RELEASED ? <ReleasedPricing /> : <CurrentCost />);

const CurrentCost = () => (
  <section id="kosten" className="pm-section pm-light pm-cost" aria-labelledby="pm-cost-title">
    <div className="pm-wrap">
      <div className="pm-cost__head">
        <Reveal>
          <p className="pm-kicker">Kosten im Blick</p>
          <h2 id="pm-cost-title" className="pm-h2">Du kennst den Preis, bevor etwas entsteht.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">
            KI-Bilder und -Videos werden pro Auftrag abgerechnet. Creator Studio zeigt den Betrag vor jedem Start und hält
            feste Ausgabengrenzen ein.
          </p>
        </Reveal>
      </div>
      <ul className="pm-cost__points">
        {COST_POINTS.map((point, index) => (
          <li key={point.title}>
            <Reveal delay={(index % 2) * 0.06} className="pm-tile">
              <span className="pm-tile__check" aria-hidden="true"><Check size={15} /></span>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

// Bewertungen aus dem Google-Unternehmensprofil: nur die Summe mit Datum und der Verweis auf das Profil, keine Zitate.
export const TrustCard = () => (
  <a className="pm-figure pv-trust" href={GOOGLE_PROFILE.url} target="_blank" rel="noopener noreferrer">
    <span className="pv-trust__stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((star) => (
        <Star key={star} size={20} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
    <strong>{`${GOOGLE_PROFILE.rating} von 5 Sternen`}</strong>
    <span>{`${GOOGLE_PROFILE.count} Bewertungen im Google-Unternehmensprofil von Digital-Perfect, Stand ${GOOGLE_PROFILE.asOf}.`}</span>
    <em>Bewertungen auf Google lesen <ArrowUpRight size={14} aria-hidden="true" /></em>
  </a>
);

export const OWN_PLATFORMS_TEXT = "Hier sind wir Entwickler und Betreiber zugleich. Die Plattformen belegen unsere technische Bandbreite: Datenbanken, redaktionelle Systeme, Automatisierung und KI.";
export const CLIENTS_TEXT = "Für Kunden arbeiten wir an Software, Websites, Onlineshops und Sichtbarkeit. Alle Google-Bewertungen stehen öffentlich in unserem Unternehmensprofil.";

type Voice = { name: string; role: string; text: string };

const toVoices = (entries: unknown): Voice[] =>
  (Array.isArray(entries) ? entries : []).flatMap((entry) => {
    const item = (entry ?? {}) as Record<string, unknown>;
    const pick = (key: string) => (typeof item[key] === "string" ? (item[key] as string).trim() : "");
    const name = pick("name");
    const text = pick("quote") || pick("text") || pick("content");
    const role = [pick("role"), pick("company")].filter(Boolean).join(", ");
    const label = VOICE_LABELS.find((entry) => text.startsWith(entry.starts));
    return name && text ? [{ name: label?.name ?? name, role: label?.role ?? role, text }] : [];
  });

// Kundenstimmen aus der Verwaltung der Website, in derselben Rangfolge wie auf der bisherigen Startseite: zuerst die sichtbaren
// Einträge des Bereichs „Testimonials“, sonst die Kundenstimmen aus den Einstellungen (home_testimonials, Voreinstellung in
// useSiteSettings.ts). Ohne Einträge entfällt die Liste. `lead` steht als erste Kachel davor.
export const ClientVoices = ({ lead }: { lead?: ReactNode }) => {
  const { activeSiteId } = useSiteContext();
  const siteId = activeSiteId || DEFAULT_SITE_ID;
  const { getJsonSetting } = useSiteSettings();
  const { data: rows = [] } = useQuery({
    queryKey: ["premium-testimonials", siteId],
    queryFn: async (): Promise<unknown[]> => {
      // Ohne die erzeugten Tabellentypen abgefragt: Die Zeilen werden unten ohnehin Feld für Feld geprüft (toVoices).
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data, error } = await (supabase as any).from("testimonials").select("*").eq("site_id", siteId).eq("is_visible", true).order("sort_order", { ascending: true });
      if (error) throw error;
      return (data as unknown[] | null) ?? [];
    },
  });
  const managed = toVoices(rows);
  const voices = managed.length > 0 ? managed : toVoices(getJsonSetting<unknown>("home_testimonials", []));
  if (voices.length === 0 && !lead) return null;
  return (
    <ul className="pm-tiles pv-voices" aria-label="Kundenstimmen">
      {lead ? <li><Reveal className="pv-voices__lead">{lead}</Reveal></li> : null}
      {voices.map((voice, index) => (
        <li key={`${voice.name}-${index}`}>
          <Reveal delay={(index % 3) * 0.06} className="pm-tile pv-voice">
            <figure>
              <blockquote><p>{`„${voice.text}“`}</p></blockquote>
              <figcaption>
                <strong>{voice.name}</strong>
                {voice.role ? <span>{voice.role}</span> : null}
              </figcaption>
            </figure>
          </Reveal>
        </li>
      ))}
    </ul>
  );
};

// Was Kunden sagen: die Bewertungen auf Google und die Kundenstimmen in einem Raster. Die Projekte selbst stehen im Portfolio.
const VoicesSection = () => (
  <section id="kunden" className="pm-section pm-light" aria-labelledby="pm-clients-title">
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <h2 id="pm-clients-title" className="pm-h2">Was Kunden über die Zusammenarbeit sagen.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">{CLIENTS_TEXT}</p>
        </Reveal>
      </div>
      <ClientVoices lead={<TrustCard />} />
    </div>
  </section>
);

// Der Firmenname bricht nicht am Bindestrich um.
const keep = (text: string) => text.split(/(Digital-Perfect)/).map((part, index) => (index % 2 ? <span key={index} className="pv-keep">{part}</span> : part));

// Wer antwortet und wie ein Projekt abläuft.
const FounderSection = () => (
  <section id="gruender" className="pm-section pv-founder" aria-labelledby="pm-founder-title">
    <div className="pm-wrap">
      <div className="pm-founder">
        <Reveal className="pm-founder__photo">
          <img loading="lazy" src={FOUNDER.image} alt={`${FOUNDER.name}, Gründer von Digital-Perfect`} decoding="async" />
        </Reveal>
        <Reveal className="pm-founder__copy" delay={0.08}>
          <h2 id="pm-founder-title" className="pm-h2">Dein Ansprechpartner: {FOUNDER.name}.</h2>
          <p className="pm-body pv-founder__lead">{keep(FOUNDER.text)}</p>
          <blockquote className="pv-founder__quote">
            {FOUNDER.quote.map((part, index) => <p key={part} className="pm-body">{`${index === 0 ? "„" : ""}${part}${index === FOUNDER.quote.length - 1 ? "“" : ""}`}</p>)}
          </blockquote>
          <ul className="pv-founder__points">
            {FOUNDER.points.map((point) => (
              <li key={point}><Check size={16} strokeWidth={2.4} aria-hidden="true" />{point}</li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Reveal className="pv-ways">
        <h3 id="pv-ways-title">So läuft ein Projekt ab.</h3>
        <ol aria-labelledby="pv-ways-title">
          {WAYS.map((way) => (
            <li key={way.title}><strong>{way.title}</strong><p>{way.text}</p></li>
          ))}
        </ol>
      </Reveal>
    </div>
  </section>
);

// Erst der Hero, dann der Rest. Die ganze Seite auf einmal aufzubauen hält ein Telefon über eine Sekunde lang fest, und so lange
// startet auch der Film nicht. Der Rest folgt gleich nach dem ersten Bild als unterbrechbare Arbeit in zwei Teilen: Der erste ist
// groß genug, dass der Film loslaufen kann, bevor er eingesetzt wird, und kürzer als alles auf einmal. Bis dahin hält ein
// Platzhalter die Höhe, damit die Fußzeile nicht unter dem Hero aufblitzt.
const PremiumHome = () => {
  // 0: nur der Einstieg, 1: dazu Projekte und Leistungen, 2: die ganze Seite. Wer mit „Zurück“ hierher kommt, bekommt sie gleich ganz:
  // Nur dann gibt es die Stelle schon, an der die Person war.
  const returning = useReturning();
  const [step, setStep] = useState(returning ? 2 : 0);
  const rest = step === 2;
  useEffect(() => {
    if (step === 2) return;
    let timer = 0;
    const frame = window.requestAnimationFrame(() => {
      timer = window.setTimeout(() => startTransition(() => setStep(step + 1)), 0);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [step]);
  // Ein Link auf einen Abschnitt (zum Beispiel /#kontakt) findet sein Ziel erst, wenn der Rest steht. Bilder und Abschnitte darüber
  // bekommen ihre Höhe erst nach und nach: Das Ziel wird nachgeführt, bis die Seite ruhig ist oder die Person selbst scrollt.
  useEffect(() => {
    if (!rest || returning || !window.location.hash) return;
    let id = "";
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    let following = true;
    const stop = () => {
      following = false;
    };
    const align = () => {
      if (following) target.scrollIntoView({ block: "start", behavior: "instant" });
    };
    align();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(align);
    observer?.observe(document.body);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((name) => window.addEventListener(name, stop, { once: true, passive: true }));
    const timer = window.setTimeout(stop, 4000);
    return () => {
      stop();
      observer?.disconnect();
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [rest, returning]);
  // Reihenfolge: Einstieg, Projekte und ihr Aufbau (dunkel), Leistungen mit den laufenden Automatisierungen (hell), Creator Studio (dunkel), Kundenstimmen (hell),
  // Ansprechpartner und Kontakt (dunkel).
  return (
    <PremiumShell>
      {VIDEO_TEST ? <Suspense fallback={null}><VideoProbe /></Suspense> : null}
      <HeroAndPlatforms rest={step > 0} />
      {step > 0 ? <Services /> : null}
      {rest ? (
        <>
          <StudioChapter />
          <VoicesSection />
          <FounderSection />
          <PremiumContact kicker={false} />
        </>
      ) : (
        <div className="pv-rest-hold" aria-hidden="true" />
      )}
    </PremiumShell>
  );
};

export default PremiumHome;
