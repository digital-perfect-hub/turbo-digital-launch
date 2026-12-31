import { ArrowRight } from "lucide-react";
import { GOOGLE_PROFILE } from "./content";

// Drei Angaben unter dem Einstieg: Erfahrung und eigene Plattformen (Angaben von Markus Schulz, 31.12.2026), Bewertungen im Google-Unternehmensprofil.
const PROOF = [
  { mark: "10+", text: "Jahre Erfahrung" },
  { mark: "10+", text: "eigene Plattformen" },
  { mark: GOOGLE_PROFILE.rating, text: `Sterne, ${GOOGLE_PROFILE.count} Google-Bewertungen` },
] as const;

/**
 * Text des Einstiegs. Derselbe Text steht im Ladebild (Skript in index.html), damit die Überschrift schon zu lesen ist, während
 * das Skript der Seite noch lädt. Wer hier etwas ändert, ändert es auch dort; src/test/boot-hero.test.tsx vergleicht beide.
 * Er steht von Anfang an fertig da und fährt nicht ein: Beim Laden waren die Zeilen sonst kurz halb abgeschnitten zu sehen.
 */
export const HeroCopy = () => (
  <>
    <p className="pm-eyebrow"><span><span className="pv-more">Digital-Perfect · </span>Software, Webdesign, KI und SEO aus Linz</span></p>
    <h1 id="pm-h1" className="pm-h1 pv-h1 pv-h1--brand">
      <span className="pm-line"><span>Wir entwickeln.</span></span>
      <span className="pm-line"><span>Wir automatisieren.</span></span>
      <span className="pm-line pm-line--accent"><span>Wir verbinden digitale Systeme</span></span>
    </h1>
    <p className="pm-lead">
      <span className="pv-more">
        Individuelle Software, Websites, Vergleichsportale und <span className="pv-word">KI-Automatisierung</span>, von der ersten Idee bis zum
        laufenden Betrieb. Was wir für Kunden bauen, nutzen wir selbst, auf über zehn eigenen Plattformen.
      </span>
      <span className="pv-less">
        Individuelle Software, Websites, Vergleichsportale und <span className="pv-word">KI-Automatisierung</span>. Was wir für Kunden bauen, nutzen wir selbst.
      </span>
    </p>
    <div className="pm-cta">
      <a className="pm-btn" href="#kontakt">
        Projekt besprechen <ArrowRight size={18} aria-hidden="true" />
      </a>
      <a className="pm-btn pm-btn--ghost" href="#projekte">
        <span><span className="pv-more">Unsere </span>Projekte entdecken</span>
      </a>
    </div>
    <ul className="pv-quick" aria-label="Kurz zu Digital-Perfect">
      {PROOF.map((item) => (
        <li key={item.text}><b>{item.mark}</b>{item.text}</li>
      ))}
    </ul>
  </>
);
