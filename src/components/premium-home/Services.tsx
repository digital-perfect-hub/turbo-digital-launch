import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { AuditTerminal, ServiceLinks } from "./OpsSection";
import { Pane } from "./Platforms";
import { useOnScreen } from "./media";
import { Decrypt, Depth, Reveal } from "./motion";
import { FIELDS, FLOWS, FLOW_STATIONS, STAGE_VIEWS, projectOf, systemShots } from "./content";

/**
 * Leistungen auf der Startseite: vier Bereiche, jeder mit einem Beleg statt eines Symbols, dahinter alle Leistungsseiten als
 * Verweise und ein KI-Ablauf zum Ausprobieren. Die Belege sind Beiwerk zum Text der Karte und für Screenreader ausgeblendet.
 */
const CHIPS = [
  { who: "Eingang", what: "Neue Anfrage", short: "Neue Anfrage" },
  { who: "KI", what: "Liest und ordnet zu", short: "Ordnet zu" },
  { who: "Du", what: "Prüfst und gibst frei", short: "Gibst frei" },
  { who: "System", what: "Versendet und legt ab", short: "Legt ab" },
] as const;

// Am Telefon steht eine kürzere Fassung, der volle Text ab 640 px (wie im Hero).
const Fit = ({ long, short }: { long: string; short: string }) => (
  <>
    <span className="pv-more">{long}</span>
    <span className="pv-less">{short}</span>
  </>
);

const PROOFS: Record<(typeof FIELDS)[number]["key"], () => ReactNode> = {
  software: () => (
    <>
      <Pane className="pv-piece--rear" host={projectOf("Sternencode").host} src={STAGE_VIEWS.starReports} light="150, 104, 240" />
      <Pane className="pv-piece--front" host={projectOf("Creator Studio").host} src={systemShots("creator-studio").shotSmall} />
    </>
  ),
  web: () => (
    <>
      <Pane className="pv-piece--rear" host={projectOf("TierTarif").host} src={systemShots("tiertarif").shotSmall} light="255, 214, 170" />
      <Pane className="pv-piece--front" host={projectOf("Pudel Schulz").host} src={STAGE_VIEWS.poodleGuides} light="236, 226, 190" />
    </>
  ),
  ki: () => CHIPS.map((chip) => (
    <span key={chip.who} className={`pv-piece pv-piece--chip${chip.who === "Du" ? " is-you" : ""}`}><small>{chip.who}</small><Fit long={chip.what} short={chip.short} /></span>
  )),
  seo: () => <div className="pv-piece pv-piece--term"><AuditTerminal /></div>,
};

const Fields = () => (
  <ul className="pv-fields">
    {FIELDS.map((field, index) => (
      <li key={field.key}>
        <Depth delay={(index % 2) * 0.08}>
          <Link className={`pv-field pv-field--${field.key}`} to={field.href}>
            <span className="pv-field__room" aria-hidden="true">{PROOFS[field.key]()}</span>
            <h3>{field.title}</h3>
            <p><Fit long={field.text} short={field.short} /></p>
            <span className="pv-field__proof">{field.proof}</span>
            <span className="pv-field__go">{"ctaShort" in field ? <Fit long={field.cta} short={field.ctaShort} /> : field.cta} <ArrowRight size={16} aria-hidden="true" /></span>
          </Link>
        </Depth>
      </li>
    ))}
  </ul>
);

// Station 4 (Index 3) wartet auf die Freigabe, danach folgt die letzte Station; 5 heißt fertig.
const WAIT = 3;
const DONE = 5;

const Workflow = () => {
  const reduce = useReducedMotion();
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(0);
  const flow = FLOWS[pick];
  const at = Math.min(step, FLOW_STATIONS.length - 1);

  // Läuft von selbst bis zur Freigabe, solange der Bereich im Bild ist. Bei reduzierter Bewegung steht er gleich dort.
  useEffect(() => {
    if (step === WAIT || step === DONE) return;
    if (reduce) {
      setStep(step < WAIT ? WAIT : DONE);
      return;
    }
    if (!onScreen) return;
    const timer = window.setTimeout(() => setStep((value) => value + 1), 1250);
    return () => window.clearTimeout(timer);
  }, [step, pick, onScreen, reduce]);

  const choose = (index: number) => {
    setPick(index);
    setStep(0);
  };

  return (
    <div className="pv-run" ref={ref} role="group" aria-labelledby="pv-run-title">
      <Reveal className="pv-run__head">
        <div>
          <h3 id="pv-run-title">Ein Ablauf zum Ausprobieren.</h3>
          <p>Beispiel wählen und zusehen: Die Routine übernimmt die Technik, die Entscheidung triffst du.</p>
        </div>
        <div className="pv-run__tabs" role="group" aria-label="Beispiel wählen">
          {FLOWS.map((item, index) => (
            <button key={item.key} type="button" aria-pressed={index === pick} onClick={() => choose(index)}>{item.tab}{item.more ? <span className="pv-more"> {item.more}</span> : null}</button>
          ))}
        </div>
      </Reveal>
      <div className="pv-run__track" style={{ "--at": (at + 0.5) / FLOW_STATIONS.length } as CSSProperties}>
        <ol className="pv-run__list">
          {flow.steps.map((item, index) => (
            <li
              key={FLOW_STATIONS[index]}
              className={`pv-run__stop${index < step ? " is-done" : ""}${index === step ? " is-now" : ""}${index > step ? " is-next" : ""}${index === WAIT ? " is-you" : ""}`}
              aria-current={index === step ? "step" : undefined}
            >
              <small>{`${index + 1} · ${FLOW_STATIONS[index]}`}</small>
              <strong>{item.title}</strong>
              {item.text ? <p>{item.text}</p> : null}
              {item.tags ? <span className="pv-run__tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</span> : null}
              {index === WAIT ? (
                // Bleibt nach dem Klick dasselbe Element: Der Fokus der Tastatur geht nicht verloren.
                <button type="button" className="pv-run__ok" aria-disabled={step !== WAIT} onClick={() => step === WAIT && setStep(WAIT + 1)}>
                  {step > WAIT ? <><Check size={16} aria-hidden="true" /> Freigegeben</> : "Freigeben"}
                </button>
              ) : null}
            </li>
          ))}
        </ol>
        <span className="pv-run__line" aria-hidden="true"><i /><b /></span>
      </div>
      <div className="pv-run__foot">
        <p>Beispielablauf mit erfundenen Daten.</p>
        <button type="button" className={step === DONE ? "is-on" : undefined} onClick={() => choose(pick)}>
          <RotateCcw size={15} aria-hidden="true" /> Noch einmal
        </button>
      </div>
      <p className="pm-sr" aria-live="polite">{step > WAIT ? `Freigegeben. ${flow.steps[4].title}: ${flow.steps[4].text ?? ""}` : ""}</p>
    </div>
  );
};

export const Services = () => (
  <section id="leistungen" className="pm-section pm-ops pv-serv" aria-labelledby="pm-services-title">
    <div className="pm-ops__bg" aria-hidden="true" />
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <p className="pm-kicker">Leistungen für Unternehmen</p>
          <Decrypt as="h2" id="pm-services-title" className="pm-h2" text="Vier Bereiche. Ein Ansprechpartner." />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">
            Wir entwickeln Software, Websites und KI-Abläufe für Unternehmen. Dahinter stehen rund zehn Jahre Webdesign und SEO
            aus Linz. Jeder Bereich lässt sich einzeln beauftragen.{" "}
            <span className="pv-more">Den größten Nutzen bringen Technik, Sichtbarkeit und Abläufe, wenn sie gemeinsam geplant werden.</span>
          </p>
          <div className="pm-cta">
            <a className="pm-btn" href="#kontakt">
              Projekt besprechen <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link className="pm-btn pm-btn--ghost" to="/leistungen">Alle Leistungen</Link>
          </div>
        </Reveal>
      </div>
    </div>
    <Fields />
    <div className="pm-wrap"><ServiceLinks /></div>
    <Workflow />
  </section>
);
