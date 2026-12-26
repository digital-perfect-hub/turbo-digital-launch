import { useContext, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { StillContext } from "./motion";
import { GOOGLE_PROFILE } from "./content";

// Drei belegte Angaben unter dem Einstieg: Erfahrung, Bewertungen im Google-Unternehmensprofil, ein Ansprechpartner.
const PROOF = [
  { mark: "10", text: "Jahre Erfahrung" },
  { mark: GOOGLE_PROFILE.rating, text: `Sterne, ${GOOGLE_PROFILE.count} Google-Bewertungen` },
  { mark: "1", text: "Ansprechpartner" },
] as const;

// Steht die Überschrift schon im Ladebild, läuft ihre Einblendung auf der Seite an derselben Stelle weiter, statt neu zu beginnen.
// Wer mit „Zurück“ kommt, findet sie fertig vor.
const riseSoFar = (still: boolean): CSSProperties | undefined => {
  if (still) return { "--rise": "-2s" } as CSSProperties;
  const last = typeof document === "undefined" ? null : document.querySelector("#dp-app-boot .pm-line:last-child > span");
  const time = last?.getAnimations?.()[0]?.currentTime;
  return typeof time === "number" ? ({ "--rise": `${-Math.round(time)}ms` } as CSSProperties) : undefined;
};

/**
 * Text des Einstiegs. Derselbe Text steht im Ladebild (Skript in index.html), damit die Überschrift schon zu lesen ist, während
 * das Skript der Seite noch lädt. Wer hier etwas ändert, ändert es auch dort; src/test/boot-hero.test.tsx vergleicht beide.
 */
export const HeroCopy = () => {
  const still = useContext(StillContext);
  const [rise] = useState(() => riseSoFar(still));
  return (
    <>
      <p className="pm-eyebrow"><span><span className="pv-more">Digital-Perfect · </span>Software, Webdesign, KI und SEO aus Linz</span></p>
      <h1 id="pm-h1" className="pm-h1 pv-h1 pv-h1--brand" style={rise}>
        <span className="pm-line"><span>Wir entwickeln.</span></span>
        <span className="pm-line"><span>Wir automatisieren.</span></span>
        <span className="pm-line pm-line--accent"><span>Wir verbinden digitale Systeme</span></span>
      </h1>
      <p className="pm-lead">
        <span className="pv-more">
          Digital-Perfect entwickelt individuelle Software, Apps, <span className="pv-word">KI-Automatisierungen</span> und digitale
          Plattformen, von der Idee bis zum laufenden Betrieb. Sechs eigene Plattformen zeigen, wie wir arbeiten.
        </span>
        <span className="pv-less">
          Individuelle Software, Apps, <span className="pv-word">KI-Automatisierung</span> und digitale Plattformen. Sechs eigene zeigen, wie wir arbeiten.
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
};
