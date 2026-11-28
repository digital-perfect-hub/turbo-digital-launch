import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, Gauge, Layers, LayoutTemplate, Lock, ShieldCheck } from "lucide-react";
import { Decrypt, Depth, Reveal, useInViewOnce } from "./motion";
import { requestInterest } from "./AppShell";
import { AUDIT_LINES, DISCREET_NOTE, PILLARS, SERVICE_LINKS } from "./content";

// Die vier Geschäftsbereiche als dunkle Fläche mit Karten. Das Terminal mit dem Beispiel-Audit und der Hinweis auf
// anspruchsvolle Branchen stehen nur noch auf Unterseiten. Ehrlich bleiben: keine Garantien, keine Rechtsberatung.

const PILLAR_ICONS = { WEB: LayoutTemplate, SEO: Gauge, KI: Bot, SOFT: Layers } as const;

// Terminal, das beim ersten Sichtbarwerden Zeile für Zeile tippt.
export const AuditTerminal = () => {
  const reduce = useReducedMotion();
  const [ref, seen] = useInViewOnce<HTMLDivElement>();
  const [count, setCount] = useState(reduce ? AUDIT_LINES.length : 0);

  useEffect(() => {
    if (reduce || !seen) return;
    if (count >= AUDIT_LINES.length) return;
    const timer = window.setTimeout(() => setCount((value) => value + 1), count === 0 ? 250 : 420);
    return () => window.clearTimeout(timer);
  }, [seen, count, reduce]);

  return (
    <div ref={ref} className="pm-term" role="img" aria-label="Beispielablauf eines technischen Audits: Crawling, Indexierung, Ladezeit, strukturierte Daten und KI-Antworten prüfen, danach ein Bericht mit konkreten Schritten.">
      <div className="pm-term__bar" aria-hidden="true">
        <i /><i /><i />
        <span>dp@audit: ~</span>
        <b><Lock size={11} /> TLS</b>
      </div>
      <pre className="pm-term__body" aria-hidden="true">
        {AUDIT_LINES.slice(0, count).map((line) => (
          <span key={line.text} className={`pm-term__line pm-term__line--${line.kind}`}>{line.text}</span>
        ))}
        <span className="pm-term__cursor" />
      </pre>
      <p className="pm-term__note">Beispielablauf eines technischen Audits. Ergebnis: konkrete Schritte, keine Garantien.</p>
    </div>
  );
};

export const PillarCards = () => (
  <ul className="pm-mods pm-mods--four">
    {PILLARS.map((pillar, index) => {
      const Icon = PILLAR_ICONS[pillar.code];
      return (
        <li key={pillar.title}>
          <Depth delay={index * 0.07}>
            <Link to={pillar.href} className="pm-mod">
              <div className="pm-mod__top">
                <span className="pm-mod__icon" aria-hidden="true"><Icon size={20} strokeWidth={1.7} /></span>
                <span className="pm-mod__code" aria-hidden="true">{`0${index + 1} · ${pillar.code}`}</span>
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
              <span className="pm-mod__link">{pillar.cta} <ArrowRight size={15} aria-hidden="true" /></span>
            </Link>
          </Depth>
        </li>
      );
    })}
  </ul>
);

// Alle Leistungsseiten als Zeile von Verweisen, damit jede Seite von der Startseite und von jeder Unterseite aus erreichbar ist.
export const ServiceLinks = () => (
  <ul className="pm-ops__more pv-servicelinks" aria-label="Alle Leistungsseiten">
    {SERVICE_LINKS.map((item) => (
      <li key={item.href}>
        <Link to={item.href}>{item.label}</Link>
      </li>
    ))}
  </ul>
);

export const DiscreetNote = () => (
  <Reveal className="pm-discreet">
    <ShieldCheck size={20} aria-hidden="true" />
    <p>{DISCREET_NOTE}</p>
  </Reveal>
);

export const OpsServices = () => (
  <section id="leistungen" className="pm-section pm-ops" aria-labelledby="pm-services-title">
    <div className="pm-ops__bg" aria-hidden="true" />
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <p className="pm-kicker">Was wir für Unternehmen tun</p>
          <Decrypt as="h2" className="pm-h2" text="Vier Bereiche. Ein Ansprechpartner." />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">
            Webdesign und SEO aus Linz sind unser Handwerk seit rund zehn Jahren. Dazu kommen individuelle Software und
            KI-Automatisierung. Du kannst jeden Bereich einzeln beauftragen; am meisten bringt es, wenn Technik, Sichtbarkeit
            und Abläufe zusammen gedacht werden.
          </p>
          <div className="pm-cta">
            <a className="pm-btn" href="#kontakt" onClick={() => requestInterest("Webdesign oder Webentwicklung")}>
              Projekt besprechen <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link className="pm-btn pm-btn--ghost" to="/leistungen">Alle Leistungen</Link>
          </div>
        </Reveal>
      </div>
      <PillarCards />
      <ServiceLinks />
    </div>
  </section>
);
