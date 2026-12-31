import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { MessageSquareText, Pause, PhoneCall, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { speechOf, spokenAt } from "./callTiming";
import { useMotionChoice, useOnScreen } from "./media";
import { claimSound, releaseSound, useSpeaker } from "./sound";
import type { ExampleCall } from "./content";

/**
 * Beispielanruf des KI-Leitstands: Es klingelt, dann läuft das Gespräch mit wie Untertitel. Der ganze Text steht von Anfang an da, nur
 * blasser, und jedes Wort wird hell, wenn es an der Reihe ist. So verschiebt sich nichts, und wer schneller liest, muss nicht warten.
 * Von selbst läuft das Gespräch stumm. Auf Wunsch beginnt es mit Ton von vorn, dann gibt die Aufnahme den Takt vor. Zu hören ist nur der
 * Leitstand, Markus' Zeilen bleiben Text. Ohne bewegte Medien steht das Gespräch gleich fertig da.
 */
const TICK = 100;
const SPEAKER = "anruf";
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
  const [sound, setSound] = useState<"off" | "on" | "held">("off");
  const voice = useRef<HTMLAudioElement | null>(null);
  const speaker = useSpeaker();
  const over = time >= speech.total;
  const silent = sound === "off";
  const running = silent ? live && onScreen && wanted && !over && speaker === null : sound === "on" && onScreen;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setTime((value) => Math.min(speech.total, silent || !voice.current ? value + TICK : voice.current.currentTime * 1000)), TICK);
    return () => window.clearInterval(timer);
  }, [running, silent, speech]);

  const mute = useCallback(() => {
    voice.current?.pause();
    releaseSound(SPEAKER);
    setSound("off");
  }, []);
  // Der Tipp selbst startet den Ton, sonst lässt ihn ein iPhone nicht zu.
  const speak = (from: "start" | "here") => {
    if (!voice.current) {
      voice.current = new Audio(call.sound);
      voice.current.addEventListener("ended", () => {
        setTime(speech.total);
        mute();
      });
    }
    if (from === "start") {
      voice.current.currentTime = 0;
      setTime(0);
    }
    claimSound(SPEAKER, mute);
    setSound("on");
    voice.current.play().catch((error: DOMException) => {
      if (error?.name !== "AbortError") mute();
    });
  };
  // Aus dem Bild gescrollt: nicht weiterreden, beim Zurückkommen geht es an derselben Stelle weiter.
  const away = sound === "on" && !onScreen;
  useEffect(() => {
    if (!away) return;
    const player = voice.current;
    player?.pause();
    return () => void player?.play().catch(() => undefined);
  }, [away]);
  useEffect(() => () => {
    voice.current?.pause();
    releaseSound(SPEAKER);
  }, []);

  // Wer bewegte Medien ausgeschaltet hat, bevor es klingelt, bekommt das fertige Gespräch.
  const shown = silent && time === 0 && !wanted ? speech.total : time;
  const at = spokenAt(speech.lines, shown);
  const phase: CallPhase = at.line < 0 ? "ring" : at.line < call.lines.length ? "talk" : "done";
  const talking = phase === "talk" && shown < speech.lines[at.line].until ? call.lines[at.line].who : null;
  useEffect(() => {
    if ((live || !silent) && onScreen) onPhase(phase);
  }, [live, silent, onScreen, phase, onPhase]);

  const press = () => {
    if (sound === "on") {
      voice.current?.pause();
      setSound("held");
    } else if (sound === "held") speak("here");
    else {
      if (over) setTime(0);
      if (!over || !wanted) toggle();
    }
  };
  const moves = silent ? wanted : sound === "on";
  const [label, Icon] = !moves ? ["Gespräch abspielen", Play] : over ? ["Gespräch noch mal abspielen", RotateCcw] : ["Gespräch anhalten", Pause];

  return (
    <div ref={ref} className={`pv-call is-${phase}${running ? " is-running" : ""}`}>
      <div className="pv-call__bar">
        <span className="pv-call__face" aria-hidden="true"><PhoneCall size={24} /></span>
        <p className="pv-call__who">
          <strong>KI-Leitstand</strong>
          <span>{phase === "ring" ? "ruft an …" : phase === "talk" ? "im Gespräch" : "aufgelegt"}</span>
        </p>
        <span className={`pv-call__wave${talking ? " is-loud" : ""}${talking === "Markus" ? " is-human" : ""}`} aria-hidden="true">
          {BARS.map((style, index) => <i key={index} style={style} />)}
        </span>
        <span className="pv-call__time" aria-hidden="true">{phase === "ring" ? "" : minutes(Math.min(shown, speech.total) - speech.talk)}</span>
        <button type="button" className="pv-call__toggle" aria-label={label} onClick={press}><Icon size={17} aria-hidden="true" /></button>
      </div>
      <div className="pv-call__ear">
        <button type="button" className={silent ? undefined : "is-on"} onClick={silent ? () => speak("start") : mute}>
          {silent ? <Volume2 size={19} aria-hidden="true" /> : <VolumeX size={19} aria-hidden="true" />} {silent ? "Mit Ton anhören" : "Ton ausschalten"}
        </button>
        <span>Du hörst den Leitstand, Markus liest du mit. Stimme mit KI erzeugt.</span>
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
