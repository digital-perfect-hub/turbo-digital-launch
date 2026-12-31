import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ChevronDown, Play } from "lucide-react";
import { useMinWidth, useOnScreen } from "./media";
import { claimSound, releaseSound } from "./sound";
import type { Explainer } from "./content";

/** Länge zum Lesen: unter einer Minute in Sekunden, sonst als 1:19 Minuten. */
const lengthOf = (seconds: number) => (seconds < 60 ? `${seconds} Sekunden` : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")} Minuten`);

/**
 * Film mit Ton. Bis jemand ihn antippt, lädt nur das Standbild. Am Telefon läuft die Fassung im Hochformat, und dabei bleibt es,
 * auch wenn man das Gerät dreht. Es spricht immer nur einer: Startet der nächste Film oder der Beispielanruf, hält dieser hier an.
 */
export const Film = ({ film, children }: { film: Explainer; children?: ReactNode }) => {
  const roomy = useMinWidth(560);
  const [ref, near] = useOnScreen<HTMLElement>(0.1, "0px", true);
  const [cut, setCut] = useState<Explainer["wide"] | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const id = `film-${film.id}`;

  useEffect(() => () => releaseSound(id), [id]);
  useEffect(() => {
    // Aus dem Bild gescrollt: nicht weiterreden. Im Vollbild zählt das nicht.
    if (!near && cut && !document.fullscreenElement) video.current?.pause();
  }, [near, cut]);

  const begin = () => {
    // Das Video muss noch im Tipp selbst starten, sonst lässt ein iPhone den Ton nicht zu.
    flushSync(() => setCut(roomy ? film.wide : film.tall));
    video.current?.play()?.catch(() => undefined);
  };
  const end = () => {
    releaseSound(id);
    setCut(null);
  };

  return (
    <figure ref={ref} className="pv-film">
      <div className={`pv-film__stage${cut ? (cut === film.wide ? " is-wide" : " is-tall") : ""}`}>
        {cut ? (
          <video
            ref={video}
            src={cut.src}
            poster={cut.poster}
            controls
            playsInline
            preload="auto"
            aria-label={`Film: ${film.title}`}
            onPlay={() => claimSound(id, () => video.current?.pause())}
            onPause={() => releaseSound(id)}
            onEnded={end}
          />
        ) : (
          <button type="button" className="pv-film__start" aria-label={`Film abspielen: ${film.title}, ${lengthOf(film.seconds)}, mit Ton`} onClick={begin}>
            <picture>
              <source media="(min-width: 560px)" srcSet={film.wide.poster} width={1600} height={900} />
              <img loading="lazy" src={film.tall.poster} alt="" width={864} height={1536} decoding="async" />
            </picture>
            <span className="pv-film__play" aria-hidden="true"><Play size={34} fill="currentColor" strokeWidth={0} /></span>
          </button>
        )}
      </div>
      <figcaption className="pv-film__cap">
        <p className="pv-film__title"><strong>{film.title}</strong> <span>{lengthOf(film.seconds)}, mit Ton</span></p>
        <p>{film.line}</p>
        {children}
        <details>
          <summary>Text zum Nachlesen <ChevronDown size={16} aria-hidden="true" /></summary>
          {film.script.map((line) => <p key={line}>{line}</p>)}
        </details>
        <small>{film.note}</small>
      </figcaption>
    </figure>
  );
};
