import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { requestInterest } from "./AppShell";
import { useImagesAhead, useOnScreen } from "./media";
import { AUTOMATIONS, AUTO_STATIONS } from "./content";

/**
 * Automatisierungen, die bei uns laufen: Facebook-Poster und Pinterest-Poster. Der Weg eines Beitrags läuft einmal von selbst durch
 * fünf Stationen, darunter stehen echte, öffentliche Ergebnisse. Bei reduzierter Bewegung ist der Weg gleich fertig.
 */
const DONE = AUTO_STATIONS.length;
// Ergebnisse, die erst nach dem Umschalten zu sehen sind.
const LATER = AUTOMATIONS.slice(1).flatMap((entry) => entry.results.map((result) => result.image));

export const Automations = () => {
  const reduce = useReducedMotion();
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  useImagesAhead(onScreen, LATER);
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(0);
  const item = AUTOMATIONS[pick];
  const at = Math.min(step, DONE - 1);

  useEffect(() => {
    if (step === DONE) return;
    if (reduce) {
      setStep(DONE);
      return;
    }
    if (!onScreen) return;
    const timer = window.setTimeout(() => setStep((value) => value + 1), 1400);
    return () => window.clearTimeout(timer);
  }, [step, pick, onScreen, reduce]);

  const choose = (index: number) => {
    setPick(index);
    setStep(0);
  };

  return (
    <div id="automatisierungen" className="pv-run" ref={ref} role="group" aria-labelledby="pv-run-title">
      <div className="pv-run__head">
        <div>
          <h3 id="pv-run-title">Automatisierungen, die bei uns laufen.</h3>
          <p>Diese beiden Poster veröffentlichen jeden Tag von selbst. So entsteht ein Beitrag, vom Zeitplan bis online.</p>
        </div>
        <div className="pv-run__tabs" role="group" aria-label="Automatisierung wählen">
          {AUTOMATIONS.map((entry, index) => (
            <button key={entry.key} type="button" aria-pressed={index === pick} onClick={() => choose(index)}>{entry.tab}</button>
          ))}
        </div>
      </div>
      <p className="pv-run__problem"><strong>{item.rhythm}</strong> {item.text}</p>
      <div className="pv-run__track" style={{ "--at": (at + 0.5) / DONE } as CSSProperties}>
        <ol className="pv-run__list">
          {item.steps.map((entry, index) => (
            <li
              key={AUTO_STATIONS[index]}
              className={`pv-run__stop${index < step ? " is-done" : ""}${index === step ? " is-now" : ""}${index > step ? " is-next" : ""}`}
              aria-current={index === step ? "step" : undefined}
            >
              <small>{AUTO_STATIONS[index]}</small>
              <strong>{entry.title}</strong>
              <p>{entry.text}</p>
              <em>{entry.system}</em>
            </li>
          ))}
        </ol>
        <span className="pv-run__line" aria-hidden="true"><i /><b /></span>
      </div>
      <div className="pv-out">
        <div className="pv-out__head">
          <h4>{item.resultTitle}</h4>
          <button type="button" className={step === DONE && !reduce ? "is-on" : undefined} onClick={() => choose(pick)}>
            <RotateCcw size={15} aria-hidden="true" /> Ablauf noch einmal zeigen
          </button>
        </div>
        <ul className={`pv-out__list pv-out__list--${item.key}`}>
          {item.results.map((result) => (
            <li key={result.image}>
              <img loading="lazy" src={result.image} alt={result.alt} decoding="async" />
              {result.text ? <p>{`„${result.text}“`}</p> : null}
              <span>{result.when}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pv-run__foot">
        <p>Der Ablauf ist vereinfacht dargestellt. Beiträge und Pins sind echt und öffentlich.</p>
        <a className="pv-site" href="#kontakt" onClick={() => requestInterest("KI-Automatisierung & KI-Agenten")}>Für deinen Betrieb besprechen <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </div>
  );
};
