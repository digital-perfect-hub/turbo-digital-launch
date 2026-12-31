import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { MessageSquareText, Pause, PhoneCall, Play, RotateCcw } from "lucide-react";
import { speechOf, spokenAt } from "./callTiming";
import { useMotionChoice, useOnScreen } from "./media";
import type { ExampleCall } from "./content";

/**
 * Beispielanruf des KI-Leitstands: Es klingelt, dann läuft das Gespräch mit wie Untertitel. Der ganze Text steht von Anfang an da, nur
 * blasser, und jedes Wort wird hell, wenn es an der Reihe ist. So verschiebt sich nichts, und wer schneller liest, muss nicht warten.
 * Einen Ton gibt es nicht. Ohne bewegte Medien steht das Gespräch gleich fertig da.
 */
const TICK = 100;
const BARS = Array.from({ length: 56 }, (_, index) => ({
  "--h": (0.3 + 0.7 * Math.abs(Math.sin(index * 0.83) * Math.cos(index * 0.31))).toFixed(2),
  "--d": `${((index * 137) % 100) * -9}ms`,
}) as CSSProperties);
const minutes = (ms: number) => `${Math.floor(ms / 60_000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`;

export type CallPhase = "ring" | "talk" | "done";

export const Call = ({ call, live, onPhase }: { call: ExampleCall; live: boolean; onPhase: (phase: CallPhase) => void }) => {
  const [wanted, toggle] = useMotionChoice();
  // Am Telefon ist das Gespräch höher als der Bildschirm: Es beginnt, sobald die Leiste zu sehen ist, und läuft, solange etwas davon im Bild ist.
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.14);
  const speech = useMemo(() => speechOf(call.lines), [call]);
  const [time, setTime] = useState(0);
  const over = time >= speech.total;
  const running = live && onScreen && wanted && !over;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setTime((value) => Math.min(speech.total, value + TICK)), TICK);
    return () => window.clearInterval(timer);
  }, [running, speech]);

  // Wer bewegte Medien ausgeschaltet hat, bevor es klingelt, bekommt das fertige Gespräch.
  const shown = time === 0 && !wanted ? speech.total : time;
  const at = spokenAt(speech.lines, shown);
  const phase: CallPhase = at.line < 0 ? "ring" : at.line < call.lines.length ? "talk" : "done";
  const voice = phase === "talk" && shown < speech.lines[at.line].until ? call.lines[at.line].who : null;
  useEffect(() => {
    if (live && onScreen) onPhase(phase);
  }, [live, onScreen, phase, onPhase]);

  const press = () => {
    if (over) setTime(0);
    if (!over || !wanted) toggle();
  };
  const [label, Icon] = !wanted ? ["Gespräch abspielen", Play] : over ? ["Gespräch noch mal abspielen", RotateCcw] : ["Gespräch anhalten", Pause];

  return (
    <div ref={ref} className={`pv-call is-${phase}${running ? " is-running" : ""}`}>
      <div className="pv-call__bar">
        <span className="pv-call__face" aria-hidden="true"><PhoneCall size={24} /></span>
        <p className="pv-call__who">
          <strong>KI-Leitstand</strong>
          <span>{phase === "ring" ? "ruft an …" : phase === "talk" ? "im Gespräch" : "aufgelegt"}</span>
        </p>
        <span className={`pv-call__wave${voice ? " is-loud" : ""}${voice === "Markus" ? " is-human" : ""}`} aria-hidden="true">
          {BARS.map((style, index) => <i key={index} style={style} />)}
        </span>
        <span className="pv-call__time" aria-hidden="true">{phase === "ring" ? "" : minutes(Math.min(shown, speech.total) - speech.talk)}</span>
        <button type="button" className="pv-call__toggle" aria-label={label} onClick={press}><Icon size={17} aria-hidden="true" /></button>
      </div>
      <ol className="pv-call__lines">
        {call.lines.map((line, index) => {
          const words = line.text.split(" ");
          const said = index < at.line ? words.length : index === at.line ? at.words : 0;
          return (
            <li key={line.text} className={`pv-call__line${line.who === "Markus" ? " is-human" : ""}${index === at.line ? " is-now" : ""}`}>
              <b>{line.who}</b>
              <p><span className="is-said">{words.slice(0, said).join(" ")}</span>{said && said < words.length ? " " : ""}{words.slice(said).join(" ")}</p>
            </li>
          );
        })}
      </ol>
      <p className={`pv-call__after${phase === "done" ? " is-here" : ""}`}>
        <MessageSquareText size={19} aria-hidden="true" />
        <span><b>{call.after.time}</b> {call.after.text}</span>
      </p>
    </div>
  );
};
