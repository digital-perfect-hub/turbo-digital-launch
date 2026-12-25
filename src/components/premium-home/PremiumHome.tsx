import { Suspense, lazy, startTransition, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Star } from "lucide-react";
import { HeroAndPlatforms } from "./Hero";
import { VIDEO_TEST } from "./media";
import { Depth, Reveal, Tilt } from "./motion";
import { PRICING_RELEASED, PricingSection, usePricing } from "./Pricing";
import { Services } from "./Services";
import { CreatorGallery, FreeWorlds } from "./Showcase";
import { StudioSteps } from "./StudioSteps";
import { requestInterest } from "./AppShell";
import { PremiumContact, PremiumShell } from "./Shell";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContext } from "@/context/SiteContext";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { DEFAULT_SITE_ID } from "@/lib/site";
import { CLIENT_PROJECTS, COST_POINTS, FOUNDER, GOOGLE_PROFILE, MODEL_FAMILIES } from "./content";
import "@/styles/premium-stage.css";

// Prüfansicht für ein echtes Gerät, nur mit ?videotest in der Adresse geladen.
const VideoProbe = lazy(() => import("./VideoProbe"));

const Ticker = () => (
  <div className="pm-ticker" role="group" aria-label="Über die Higgsfield-API angebundene Modelle">
    <span className="pm-ticker__label">KI-Modelle im Studio</span>
    <div className="pm-ticker__track" aria-hidden="true">
      {[0, 1].map((copy) => (
        <ul key={copy}>
          {MODEL_FAMILIES.map((model) => (
            <li key={model}>{model}</li>
          ))}
        </ul>
      ))}
    </div>
    <ul className="pm-sr">
      {MODEL_FAMILIES.map((model) => (
        <li key={model}>{model}</li>
      ))}
    </ul>
  </div>
);

// Creator Studio auf der Startseite: unser eigenes Produkt, kurz vorgestellt. Direkt darunter folgen die sieben Schritte der
// Oberfläche zum Durchklicken, die Galerie und die freien Videos. Die Kostenkontrolle steht auf der Produktseite.
const StudioIntro = () => (
  <>
    <section id="creator-studio" className="pm-section pm-light" aria-labelledby="pm-studio-title">
      <div className="pm-wrap">
        <div className="pv-head">
          <Reveal>
            <p className="pm-kicker">Creator Studio · unser eigenes Produkt · in der Pilotphase</p>
            <h2 id="pm-studio-title" className="pm-h2">Deine Vision. Dein Creator. Dein Content.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="pm-body">
              Creator Studio ist unsere Plattform für KI-Content. Du entwickelst eine KI-Figur, die in jeder Szene wiedererkennbar
              bleibt, und produzierst mit ihr Bilder und Videos in Serie. Dazu kommen freie Videos ohne Figur, ein Schnittprogramm
              und ein Kalender für deine Beiträge.
            </p>
            <div className="pm-cta">
              <a className="pm-btn" href="#kontakt" onClick={() => requestInterest("Creator Studio: Pilotzugang")}>
                Pilotzugang anfragen <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link className="pm-textlink" to="/creator-studio">Creator Studio im Detail <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    <Ticker />
  </>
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

// Ein Kundenprojekt als breite Karte mit Fensterrahmen, öffnet in einem neuen Fenster.
const ClientProject = ({ project }: { project: (typeof CLIENT_PROJECTS)[number] }) => (
  <Tilt className="pv-tilt--card" max={4}>
    <a className="pm-project pv-client" href={project.href} target="_blank" rel="noopener noreferrer">
      <span className="pm-project__chrome" aria-hidden="true"><i /><i /><i /><b>{project.host}</b></span>
      <span className="pm-project__shot">
        <img src={project.image} alt={`Ansicht von ${project.name}`} loading="lazy" decoding="async" />
      </span>
      <span className="pm-project__meta">
        <strong>{project.name}</strong>
        <span>{project.kind}</span>
        <span className="pv-client__text">{project.text}</span>
        <em>{project.host} <ArrowUpRight size={14} aria-hidden="true" /></em>
      </span>
    </a>
  </Tilt>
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

export const OWN_PLATFORMS_TEXT = "Hier sind wir Entwickler und Betreiber zugleich. Die Plattformen belegen unsere technische Bandbreite: Datenbanken, redaktionelle Systeme, Zahlungsabwicklung und KI.";
export const CLIENTS_TEXT = "Für Kunden arbeiten wir an Websites, Onlineshops und Sichtbarkeit. Ihre Rückmeldungen stehen hier und öffentlich in unserem Google-Unternehmensprofil.";

type Voice = { name: string; role: string; text: string };

const toVoices = (entries: unknown): Voice[] =>
  (Array.isArray(entries) ? entries : []).flatMap((entry) => {
    const item = (entry ?? {}) as Record<string, unknown>;
    const pick = (key: string) => (typeof item[key] === "string" ? (item[key] as string).trim() : "");
    const name = pick("name");
    const text = pick("quote") || pick("text") || pick("content");
    const role = [pick("role"), pick("company")].filter(Boolean).join(", ");
    return name && text ? [{ name, role, text }] : [];
  });

// Kundenstimmen aus der Verwaltung der Website, in derselben Rangfolge wie auf der bisherigen Startseite: zuerst die sichtbaren
// Einträge des Bereichs „Testimonials“, sonst die vorhandenen Kundenstimmen aus den Einstellungen (home_testimonials).
// Nichts davon steht im Code; ohne Einträge entfällt die Liste.
export const ClientVoices = () => {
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
  if (voices.length === 0) return null;
  return (
    <ul className="pm-tiles pv-voices" aria-label="Kundenstimmen">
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

// Kundenarbeit für sich, getrennt von den eigenen Plattformen (Projektbühne): Projekt, Bewertungen, Kundenstimmen.
const ClientsSection = () => (
  <section id="kunden" className="pm-section pm-light" aria-labelledby="pm-clients-title">
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <p className="pm-kicker">Referenzen</p>
          <h2 id="pm-clients-title" className="pm-h2">Kundenprojekte und Kundenstimmen.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">{CLIENTS_TEXT}</p>
        </Reveal>
      </div>
      <div className="pv-proof pv-proof--wide">
        <ul className="pv-clients">
          {CLIENT_PROJECTS.map((project, index) => (
            <li key={project.name}>
              <Depth delay={index * 0.06}>
                <ClientProject project={project} />
              </Depth>
            </li>
          ))}
        </ul>
        <Depth delay={0.1}>
          <TrustCard />
        </Depth>
      </div>
      <ClientVoices />
    </div>
  </section>
);

export const FounderSection = () => (
  <section id="gruender" className="pm-section pv-founder" aria-labelledby="pm-founder-title">
    <div className="pm-wrap pm-founder">
      <Depth className="pm-founder__photo">
        <img src={FOUNDER.image} alt={`${FOUNDER.name}, Gründer von Digital-Perfect`} loading="lazy" decoding="async" />
      </Depth>
      <Reveal className="pm-founder__copy" delay={0.1}>
        <p className="pm-kicker">Dein Ansprechpartner</p>
        <h2 id="pm-founder-title" className="pm-h2 pm-h2--small">{FOUNDER.name}</h2>
        <p className="pm-label">{FOUNDER.role}</p>
        <p className="pm-body">{FOUNDER.text}</p>
        <p className="pm-body">{FOUNDER.promise}</p>
        <ul className="pv-founder__points">
          {FOUNDER.points.map((point) => (
            <li key={point}><Check size={15} aria-hidden="true" />{point}</li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

// Erst der Hero, dann der Rest. Die ganze Seite auf einmal aufzubauen hält ein Telefon über eine Sekunde lang fest, und so lange
// startet auch der Film nicht. Der Rest folgt gleich nach dem ersten Bild als unterbrechbare Arbeit in zwei Teilen: Der erste ist
// groß genug, dass der Film loslaufen kann, bevor er eingesetzt wird, und kürzer als alles auf einmal. Bis dahin hält ein
// Platzhalter die Höhe, damit die Fußzeile nicht unter dem Hero aufblitzt.
const PremiumHome = () => {
  // 0: nur der Einstieg, 1: dazu alles bis zur Creator-Galerie, 2: die ganze Seite
  const [step, setStep] = useState(0);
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
    if (!rest || !window.location.hash) return;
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
  }, [rest]);
  // Reihenfolge: Dachmarke mit eigenen Plattformen, vier Bereiche mit KI-Ablauf, Creator Studio, Kundenarbeit, Gründer, Kontakt.
  return (
    <PremiumShell>
      {VIDEO_TEST ? <Suspense fallback={null}><VideoProbe /></Suspense> : null}
      <HeroAndPlatforms rest={step > 0} />
      {step > 0 ? (
        <>
          <Services />
          <StudioIntro />
          <StudioSteps />
          <CreatorGallery ring={false} />
        </>
      ) : null}
      {rest ? (
        <>
          <FreeWorlds />
          <ClientsSection />
          <FounderSection />
          <PremiumContact />
        </>
      ) : (
        <div className="pv-rest-hold" aria-hidden="true" />
      )}
    </PremiumShell>
  );
};

export default PremiumHome;
