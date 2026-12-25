import { useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { GOOGLE_PROFILE } from "./content";

// Drei belegte Angaben unter dem Einstieg: Erfahrung, Bewertungen im Google-Unternehmensprofil, ein Ansprechpartner.
const PROOF = [
  { mark: "10", text: "Jahre Erfahrung" },
  { mark: GOOGLE_PROFILE.rating, text: `Sterne, ${GOOGLE_PROFILE.count} Google-Bewertungen` },
  { mark: "1", text: "Ansprechpartner" },
] as const;

// Steht die Überschrift schon im Ladebild, läuft ihre Einblendung auf der Seite an derselben Stelle weiter, statt neu zu beginnen.
const riseSoFar = (): CSSProperties | undefined => {
  const last = typeof document === "undefined" ? null : document.querySelector("#dp-app-boot .pm-line:last-child > span");
  const time = last?.getAnimations?.()[0]?.currentTime;
  return typeof time === "number" ? ({ "--rise": `${-Math.round(time)}ms` } as CSSProperties) : undefined;
};

/**
 * Text des Einstiegs. Derselbe Text steht im Ladebild (Skript in index.html), damit die Überschrift schon zu lesen ist, während
 * das Skript der Seite noch lädt. Wer hier etwas ändert, ändert es auch dort; src/test/boot-hero.test.tsx vergleicht beide.
 */
export const HeroCopy = () => {
  const [rise] = useState(riseSoFar);
  return (
    <>
      <p className="pm-eyebrow"><span><span className="pv-more">Digital-Perfect · </span>Software, Webdesign, KI und SEO aus Linz</span></p>
      <h1 id="pm-h1" className="pm-h1 pv-h1 pv-h1--brand" style={rise}>
        <span className="pm-line"><span>Wir entwickeln.</span></span>
        <span className="pm-line"><span>Wir automatisieren.</span></span>
        <span className="pm-line pm-line--accent"><span>Wir schaffen Sichtbarkeit</span></span>
      </h1>
      <p className="pm-lead">
        <span className="pv-more">
          Digital-Perfect ist ein Technologieunternehmen aus Linz. Wir entwickeln individuelle Software, Websites und Onlineshops,
          automatisieren Abläufe mit KI und sorgen für Sichtbarkeit bei Google und in <span className="pv-word">KI-Antworten</span>.{" "}
        </span>
        <span className="pv-less">Software, Websites, <span className="pv-word">KI-Automatisierung</span> und SEO. </span>
        Fünf eigene Plattformen zeigen, wie wir arbeiten.
      </p>
      <div className="pm-cta">
        <a className="pm-btn" href="#kontakt">
          Projekt besprechen <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a className="pm-btn pm-btn--ghost" href="#projekte">
          <span><span className="pv-more">Eigene </span>Plattformen<span className="pv-more"> ansehen</span></span>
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
