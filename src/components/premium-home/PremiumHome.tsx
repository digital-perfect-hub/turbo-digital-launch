import { Suspense, lazy, startTransition, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Star } from "lucide-react";
import { FilmStage, VIDEO_TEST, useMinWidth } from "./media";
import { Depth, Reveal, Tilt } from "./motion";
import { OpsServices } from "./OpsSection";
import { PRICING_RELEASED, PricingSection, usePricing } from "./Pricing";
import { CreatorGallery, FreeWorlds } from "./Showcase";
import { requestInterest } from "./AppShell";
import { PremiumContact, PremiumShell } from "./Shell";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContext } from "@/context/SiteContext";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { DEFAULT_SITE_ID } from "@/lib/site";
import { AI_NOTE, CLIENT_PROJECTS, COST_POINTS, FOUNDER, GOOGLE_PROFILE, HERO_TALL, HERO_WIDE, MODEL_FAMILIES, OWN_PLATFORMS, STUDIO_SHORT } from "./content";

// Prüfansicht für ein echtes Gerät, nur mit ?videotest in der Adresse geladen.
const VideoProbe = lazy(() => import("./VideoProbe"));

const pad = (value: number) => String(value).padStart(2, "0");

// Drei belegte Angaben unter dem Einstieg: Erfahrung, Bewertungen im Google-Unternehmensprofil, ein Ansprechpartner.
const PROOF = [
  { mark: "10", text: "Jahre Erfahrung" },
  { mark: GOOGLE_PROFILE.rating, text: `Sterne, ${GOOGLE_PROFILE.count} Google-Bewertungen` },
  { mark: "1", text: "Ansprechpartner" },
] as const;

// Hero: Der Einstieg spricht für die Dachmarke. Dahinter laufen die Filme aus Creator Studio, unserem eigenen Produkt (am Rechner
// Querformat, am Telefon Hochformat). Beim Scrollen zieht sich die Filmfläche wie ein Fenster zurück, der Text fährt nach oben weg.
const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const wide = useMinWidth(900);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const radius = useTransform(scrollYProgress, [0, 0.6], [0, 40]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyFade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={ref} className="pv-hero" aria-labelledby="pm-h1">
      <motion.div className="pv-hero__film" style={reduce ? undefined : { scale, borderRadius: radius }}>
        <FilmStage key={wide ? "wide" : "tall"} reel={wide ? HERO_WIDE : HERO_TALL} note={AI_NOTE} />
      </motion.div>
      <motion.div className="pm-wrap pv-hero__copy" style={reduce ? undefined : { y: copyY, opacity: copyFade }}>
        <p className="pm-eyebrow">Digital-Perfect · Webdesign, SEO und KI aus Linz</p>
        <h1 id="pm-h1" className="pm-h1 pv-h1 pv-h1--brand">
          <span className="pm-line"><span>Wir entwickeln.</span></span>
          <span className="pm-line"><span>Wir automatisieren.</span></span>
          <span className="pm-line pm-line--accent"><span>Wir schaffen Sichtbarkeit</span></span>
        </h1>
        <p className="pm-lead">
          Digital-Perfect ist ein Technologieunternehmen aus Linz. Wir entwickeln Websites, Onlineshops und individuelle Software,
          sorgen für Sichtbarkeit bei Google und in KI-Antworten und automatisieren Abläufe mit KI.{" "}
          <span className="pv-lead__more">
            Die Filme im Hintergrund stammen aus Creator Studio, unserer eigenen Plattform für KI-Content.
          </span>
        </p>
        <div className="pm-cta">
          <a className="pm-btn" href="#kontakt">
            Projekt besprechen <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="pm-btn pm-btn--ghost" href="#leistungen">Leistungen ansehen</a>
        </div>
        <ul className="pv-quick" aria-label="Kurz zu Digital-Perfect">
          {PROOF.map((item) => (
            <li key={item.text}><b>{item.mark}</b>{item.text}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
};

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

// Creator Studio auf der Startseite: unser eigenes Produkt, kurz vorgestellt. Die Galerie, die freien Videos und die
// Kostenkontrolle folgen direkt darunter; die sieben Schritte der Oberfläche stehen auf der Produktseite.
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
    <section className="pm-section pv-flow" aria-labelledby="pm-studio-steps">
      <div className="pm-wrap">
        <Reveal>
          <p className="pm-kicker">So arbeitest du damit</p>
          <h2 id="pm-studio-steps" className="pm-h2">Vom ersten Bild bis zum fertigen Beitrag.</h2>
        </Reveal>
        <ol className="pm-flow">
          {STUDIO_SHORT.map((step, index) => (
            <li key={step.title}>
              <Depth delay={index * 0.07} className="pm-flow__item">
                <span className="pm-flow__no" aria-hidden="true">{pad(index + 1)}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Depth>
            </li>
          ))}
        </ol>
      </div>
    </section>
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

type Project = (typeof OWN_PLATFORMS)[number] | (typeof CLIENT_PROJECTS)[number];

// Eine Referenz als Karte mit Fensterrahmen. Eigene Seiten (Creator Studio) öffnen im selben Fenster, fremde in einem neuen.
const ProjectCard = ({ project }: { project: Project }) => {
  const internal = project.href.startsWith("/");
  const body = (
    <>
      <span className="pm-project__chrome" aria-hidden="true"><i /><i /><i /><b>{project.host}</b></span>
      <span className="pm-project__shot">
        <img src={project.image} alt={`Ansicht von ${project.name}`} loading="lazy" decoding="async" />
      </span>
      <span className="pm-project__meta">
        <strong>{project.name}</strong>
        <span>{project.kind}</span>
        <em>{internal ? "Zur Produktseite" : project.host} <ArrowUpRight size={14} aria-hidden="true" /></em>
      </span>
    </>
  );
  return (
    <Tilt className="pv-tilt--card" max={7}>
      {internal ? (
        <Link className="pm-project" to={project.href}>{body}</Link>
      ) : (
        <a className="pm-project" href={project.href} target="_blank" rel="noopener noreferrer">{body}</a>
      )}
    </Tilt>
  );
};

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

export const OWN_PLATFORMS_TEXT = "Hier sind wir Entwickler und Betreiber zugleich. Die Plattformen belegen unsere technische Bandbreite: Datenbanken, Rechner, redaktionelle Systeme, Zahlungsabwicklung und KI.";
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

// Referenzen in zwei Gruppen: was wir selbst betreiben und was wir für Kunden umgesetzt haben. Daneben die Bewertungen.
export const ProjectsSection = ({ more = true }: { more?: boolean }) => (
  <section id="projekte" className="pm-section pm-light" aria-labelledby="pm-projects-title">
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <p className="pm-kicker">Referenzen</p>
          <h2 id="pm-projects-title" className="pm-h2">Gebaut, betrieben, überprüfbar.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">Alle Projekte sind online und einsehbar. Einen Teil betreiben wir selbst, den anderen haben wir für Kunden umgesetzt.</p>
          {more ? <Link className="pm-textlink" to="/projekte">Alle Referenzen im Detail <ArrowRight size={16} aria-hidden="true" /></Link> : null}
        </Reveal>
      </div>

      <Reveal className="pv-refs__group">
        <h3 className="pm-h3">Eigene Plattformen</h3>
        <p className="pm-body">{OWN_PLATFORMS_TEXT}</p>
      </Reveal>
      <ul className="pm-projects pm-projects--five">
        {OWN_PLATFORMS.map((project, index) => (
          <li key={project.name}>
            <Depth delay={index * 0.06}>
              <ProjectCard project={project} />
            </Depth>
          </li>
        ))}
      </ul>

      <Reveal className="pv-refs__group">
        <h3 className="pm-h3">Kundenprojekte und Kundenstimmen</h3>
        <p className="pm-body">{CLIENTS_TEXT}</p>
      </Reveal>
      <div className="pv-proof">
        <ul className="pm-projects pv-proof__list">
          {CLIENT_PROJECTS.map((project, index) => (
            <li key={project.name}>
              <Depth delay={index * 0.06}>
                <ProjectCard project={project} />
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
// startet auch der Film nicht. Der Rest folgt gleich nach dem ersten Bild als unterbrechbare Arbeit; bis dahin hält ein Platzhalter
// die Höhe, damit die Fußzeile nicht unter dem Hero aufblitzt.
const PremiumHome = () => {
  const [rest, setRest] = useState(false);
  useEffect(() => {
    let timer = 0;
    const frame = window.requestAnimationFrame(() => {
      timer = window.setTimeout(() => startTransition(() => setRest(true)), 0);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);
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
  // Reihenfolge: Dachmarke, vier Bereiche, Creator Studio als eigenes Produkt, Referenzen mit Bewertungen, Gründer, Kontakt.
  return (
    <PremiumShell>
      {VIDEO_TEST ? <Suspense fallback={null}><VideoProbe /></Suspense> : null}
      <Hero />
      {rest ? (
        <>
          <OpsServices />
          <StudioIntro />
          <CreatorGallery ring={false} />
          <FreeWorlds />
          <CostSection />
          <ProjectsSection />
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
