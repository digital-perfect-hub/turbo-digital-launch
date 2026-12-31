import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, PhoneCall, RotateCcw } from "lucide-react";
import { requestInterest } from "./AppShell";
import { Call, type CallPhase } from "./Call";
import { Film } from "./Film";
import { useMinWidth, useOnScreen } from "./media";
import { useSpeaker } from "./sound";
import { AUTOMATIONS, FILMS, POSTERS, WATCH, WATCH_CALL } from "./content";

/**
 * Automatisierungen, die bei uns laufen: zwei Poster und der KI-Leitstand, dazu ein Film, in dem der Leitstand selbst erzählt. Ein Ablauf
 * läuft einmal von selbst durch fünf Stationen. Bei den Postern folgt darunter ein Beispieltag, zu jeder Uhrzeit leuchtet ein Beitrag auf.
 * Themen und Bilder der Beiträge zeigt der Abschnitt bewusst nicht. Beim Leitstand folgt ein Beispielanruf (Call.tsx). Sind beide zugleich
 * im Bild, führt das Gespräch den Ablauf: Bei „Anruf“ klingelt es, und zur Entscheidung geht es erst nach dem Auflegen. Solange der Film
 * spricht, ruht alles darunter. Bei reduzierter Bewegung steht alles gleich fertig da.
 */
const DONE = 5;
const CALL_AT = WATCH.stations.indexOf("Anruf");
const STEP_OF: Record<CallPhase, number> = { ring: CALL_AT, talk: CALL_AT + 1, done: DONE };
const HOURS = [0, 6, 12, 18, 24];
// Andeutung weiterer Accounts: eine zweite, blasse Reihe. Wie viele es sind, steht nirgends.
const OTHERS = [6.6, 7.7, 8.9, 9.9, 11, 12.1, 13.2, 14.2, 15.3, 16.5, 17.6, 18.7, 19.7, 20.9, 22];
const hour = (time: number) => ({ "--t": time / 24 }) as CSSProperties;

const Day = ({ pick, live }: { pick: string; live: boolean }) => (
  <div className={`pv-day${live ? " is-live" : ""}`} role="img" aria-label="Beispieltag: Auf Facebook geht um 11, 17 und 20 Uhr ein Beitrag online, auf Pinterest über den ganzen Tag ein Pin nach dem anderen.">
    <div className="pv-day__hours">{HOURS.map((time) => <span key={time} style={hour(time)}>{time}<em> Uhr</em></span>)}</div>
    {POSTERS.map((item) => (
      <div key={item.key} className={`pv-day__lane pv-day__lane--${item.key}${item.key === pick ? " is-pick" : ""}`}>
        <b>{item.day.lane}</b>
        {item.day.times.map((time) => <i key={time} style={hour(time)} />)}
      </div>
    ))}
    <div className={`pv-day__lane pv-day__lane--others${pick === "pinterest" ? " is-pick" : ""}`}>
      <b>weitere Accounts</b>
      {OTHERS.map((time) => <s key={time} style={hour(time)} />)}
    </div>
    <span className="pv-day__clock" />
  </div>
);

export const Automations = () => {
  const reduce = useReducedMotion();
  const roomy = useMinWidth(1100);
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const [dayRef, dayOnScreen] = useOnScreen<HTMLDivElement>(0.6);
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(0);
  const [live, setLive] = useState(false);
  const [run, setRun] = useState(0);
  const item = AUTOMATIONS[pick];
  const calling = item === WATCH;
  const led = calling && roomy;
  const filming = (useSpeaker() ?? "").startsWith("film-");
  const frame = useRef<HTMLDivElement>(null);
  const at = Math.min(step, DONE - 1);

  useEffect(() => {
    if (step === DONE) return;
    if (reduce) {
      setStep(DONE);
      return;
    }
    if (!onScreen || filming || (led && step >= CALL_AT)) return;
    const timer = window.setTimeout(() => setStep((value) => value + 1), 1400);
    return () => window.clearTimeout(timer);
  }, [step, pick, onScreen, reduce, led, filming]);

  // Eine Bewegung nach der anderen: Am Rechner sind Ablauf und Tag zugleich im Bild, dort wartet der Tag, bis der Ablauf steht, und der
  // Anruf, bis er an der Reihe ist.
  const due = calling ? !led || step >= CALL_AT : dayOnScreen && (step === DONE || !roomy);
  useEffect(() => {
    if (!live && due && !filming) setLive(true);
  }, [live, due, filming]);
  const follow = useCallback((phase: CallPhase) => {
    if (led) setStep(STEP_OF[phase]);
  }, [led]);

  const choose = (index: number) => {
    if (calling !== (AUTOMATIONS[index] === WATCH)) setLive(false);
    setPick(index);
    setStep(0);
  };
  // Vom Film zum Beispielanruf: Der steht unter dem dritten Knopf.
  const openCall = () => {
    choose(AUTOMATIONS.indexOf(WATCH));
    window.setTimeout(() => {
      const listen = frame.current?.querySelector<HTMLElement>(".pv-call__ear button");
      listen?.focus({ preventScroll: true });
      frame.current?.querySelector(".pv-out")?.scrollIntoView?.({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 0);
  };
  const again = () => {
    choose(pick);
    setLive(false);
    setRun((value) => value + 1);
  };

  return (
    <div id="automatisierungen" className="pv-run" role="group" aria-labelledby="pv-run-title" ref={frame}>
      <div className="pv-run__head">
        <h3 id="pv-run-title">Das läuft bei uns jeden Tag von selbst.</h3>
        <p>Was wir für Kunden automatisieren, nutzen wir selbst. Drei Beispiele: Zwei machen aus Artikeln fertige Beiträge, das dritte greift zum Telefon, wenn eine Website ausfällt.</p>
      </div>
      <Film film={FILMS.kein}>
        <button type="button" className="pv-film__more" onClick={openCall}><PhoneCall size={17} aria-hidden="true" /> Beispielanruf öffnen</button>
      </Film>
      <div className="pv-run__tabs" role="group" aria-label="Automatisierung wählen">
        {AUTOMATIONS.map((entry, index) => (
          <button key={entry.key} type="button" aria-pressed={index === pick} onClick={() => choose(index)}>{entry.tab[0]}{entry.tab[1] ? <span>{entry.tab[1]}</span> : null}</button>
        ))}
      </div>
      <p className="pv-run__problem"><strong>{item.rhythm}</strong> {item.text}</p>
      <div className="pv-run__track" ref={ref} style={{ "--at": (at + 0.5) / DONE } as CSSProperties}>
        <ol className="pv-run__list">
          {item.steps.map((entry, index) => (
            <li
              key={item.stations[index]}
              className={`pv-run__stop${index < step ? " is-done" : ""}${index === step ? " is-now" : ""}${index > step ? " is-next" : ""}`}
              aria-current={index === step ? "step" : undefined}
            >
              <small>{item.stations[index]}</small>
              <strong>{entry.title}</strong>
              <p>{entry.text}</p>
              <em>{entry.system}</em>
            </li>
          ))}
        </ol>
        <span className="pv-run__line" aria-hidden="true"><i /><b /></span>
      </div>
      <div className="pv-out" ref={dayRef}>
        <div className="pv-out__head">
          <h4>{calling ? "Beispiel: So läuft ein Anruf ab" : "So sieht ein Tag aus"}</h4>
          {/* Der Anruf hat seinen eigenen Knopf. */}
          {calling ? null : (
            <button type="button" className={step === DONE && !reduce ? "is-on" : undefined} onClick={again}>
              <RotateCcw size={15} aria-hidden="true" /> <b>Noch mal<span> zeigen</span></b>
            </button>
          )}
        </div>
        {calling ? <Call call={WATCH_CALL} live={live} onPhase={follow} /> : <Day key={run} pick={item.key} live={live} />}
        <dl className={`pv-day__sum${calling ? " pv-day__sum--facts" : ""}`}>
          {calling ? WATCH_CALL.facts.map((fact) => (
            <div key={fact.title}>
              <dt>{fact.title}</dt>
              <dd><strong>{fact.count}</strong> <span>{fact.unit}<small>{fact.more}</small></span></dd>
            </div>
          )) : POSTERS.map((entry) => (
            <div key={entry.key} className={entry.key === item.key ? "is-pick" : undefined}>
              <dt>{entry.day.title}</dt>
              <dd><strong>{entry.day.count}</strong> <span>{entry.day.unit}<small>{entry.day.month}</small></span></dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="pv-run__foot">
        <p>{item.note}</p>
        <a className="pv-site" href="#kontakt" onClick={() => requestInterest("KI-Automatisierung & KI-Agenten")}>Für deinen Betrieb besprechen <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </div>
  );
};
