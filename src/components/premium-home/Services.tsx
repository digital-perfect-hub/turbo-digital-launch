import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { useOnScreen } from "./media";
import { Reveal } from "./motion";
import { Frame } from "./Window";
import { FIELDS, FLOWS, FLOW_STATIONS, SOFTWARE_VIEW, projectOf } from "./content";

/**
 * Leistungen auf der Startseite: vier Bereiche als große Zeilen, Software zuerst und mit einer echten Ansicht. Jede Zeile nennt, was
 * dazugehört, an welchen Projekten es zu sehen ist und welche Leistungsseite mehr erklärt. Darunter ein KI-Ablauf zum Ausprobieren.
 */
type Field = (typeof FIELDS)[number];

const Skills = ({ field }: { field: Field }) => (
  <ul className="pv-field__skills" aria-label={`Leistungen: ${field.title}`}>
    {field.skills.map((skill) => <li key={skill}>{skill}</li>)}
  </ul>
);

// Der Pfeil bleibt beim letzten Wort, auch wenn der Text umbricht.
const WithArrow = ({ text }: { text: string }) => {
  const cut = text.lastIndexOf(" ") + 1;
  return <>{text.slice(0, cut)}<span className="pv-keep">{text.slice(cut)} <ArrowRight size={16} aria-hidden="true" /></span></>;
};

const Proof = ({ field }: { field: Field }) => (
  <div className="pv-field__proof">
    <p>
      <span>Zu sehen an</span>
      {field.proof.map((id) => <a key={id} href={`#projekt-${id}`}>{projectOf(id).name}</a>)}
    </p>
    <ul>
      {field.links.map((link) => (
        <li key={link.href}><Link to={link.href}><WithArrow text={link.label} /></Link></li>
      ))}
    </ul>
  </div>
);

const Fields = () => (
  <ul className="pv-fields">
    {FIELDS.map((field) => (
      <li key={field.key} className={`pv-field pv-field--${field.key}`}>
        <Reveal className="pv-field__in">
          <h3>{field.title}</h3>
          <div className="pv-field__text">
            <p>{field.text}</p>
            <Skills field={field} />
          </div>
          <Proof field={field} />
          {field.key === "software" ? <Frame className="pv-field__view" view={SOFTWARE_VIEW} sizes="(min-width: 960px) 600px, 88vw" /> : null}
        </Reveal>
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
      <div className="pv-run__head">
        <div>
          <h3 id="pv-run-title">Ein Ablauf zum Ausprobieren.</h3>
          <p>Die KI bereitet vor, deine vorhandenen Systeme erledigen den Rest. Dazwischen entscheidest du.</p>
        </div>
        <div className="pv-run__tabs" role="group" aria-label="Beispiel wählen">
          {FLOWS.map((item, index) => (
            <button key={item.key} type="button" aria-pressed={index === pick} onClick={() => choose(index)}>{item.tab}{item.more ? <span className="pv-more"> {item.more}</span> : null}</button>
          ))}
        </div>
      </div>
      <p className="pv-run__problem"><strong>Ausgangslage</strong> {flow.problem}</p>
      <div className="pv-run__track" style={{ "--at": (at + 0.5) / FLOW_STATIONS.length } as CSSProperties}>
        <ol className="pv-run__list">
          {flow.steps.map((item, index) => (
            <li
              key={FLOW_STATIONS[index]}
              className={`pv-run__stop${index < step ? " is-done" : ""}${index === step ? " is-now" : ""}${index > step ? " is-next" : ""}${index === WAIT ? " is-you" : ""}`}
              aria-current={index === step ? "step" : undefined}
            >
              <small>{FLOW_STATIONS[index]}</small>
              <strong>{item.title}</strong>
              {item.text ? <p>{item.text}</p> : null}
              {item.tags ? <span className="pv-run__tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</span> : null}
              {index === WAIT ? (
                // Bleibt nach dem Klick dasselbe Element: Der Fokus der Tastatur geht nicht verloren.
                <button type="button" className="pv-run__ok" aria-disabled={step !== WAIT} onClick={() => step === WAIT && setStep(WAIT + 1)}>
                  {step > WAIT ? <><Check size={16} aria-hidden="true" /> Freigegeben</> : "Freigeben"}
                </button>
              ) : null}
              <em>{item.system}</em>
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
  <section id="leistungen" className="pm-section pm-light pv-serv" aria-labelledby="pm-services-title">
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <h2 id="pm-services-title" className="pm-h2">Was wir entwickeln.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">
            Wir planen und entwickeln digitale Projekte für Unternehmen, vom ersten Konzept bis zum laufenden Betrieb. Jeder Bereich
            lässt sich einzeln beauftragen, und bei größeren Vorhaben greifen sie ineinander.
          </p>
          <Link className="pm-textlink" to="/leistungen">Alle Leistungen im Überblick <ArrowRight size={16} aria-hidden="true" /></Link>
        </Reveal>
      </div>
      <Fields />
      <Workflow />
    </div>
  </section>
);
