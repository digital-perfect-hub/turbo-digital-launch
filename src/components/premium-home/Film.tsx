import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ChevronDown, Play } from "lucide-react";
import { FilmPlayer, PHONE } from "./FilmPlayer";
import { useOnScreen } from "./media";
import { claimSound, releaseSound } from "./sound";
import type { Explainer } from "./content";

/** Länge zum Lesen: unter einer Minute in Sekunden, sonst als 1:19 Minuten. */
const lengthOf = (seconds: number) => (seconds < 60 ? `${seconds} Sekunden` : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")} Minuten`);

/**
 * Film mit Ton. Bis jemand ihn antippt, lädt nur das Plakat. Am Rechner und am Tablet läuft er dann an Ort und Stelle, am Telefon im Player
 * über den ganzen Bildschirm (FilmPlayer.tsx). Es spricht immer nur einer: Startet der nächste Film oder der Beispielanruf, hält dieser hier an.
 */
export const Film = ({ film, children }: { film: Explainer; children?: ReactNode }) => {
  const [ref, near] = useOnScreen<HTMLElement>(0.1, "0px", true);
  const [on, setOn] = useState<"page" | "phone" | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const id = `film-${film.id}`;

  useEffect(() => () => releaseSound(id), [id]);
  useEffect(() => {
    // Aus dem Bild gescrollt: nicht weiterreden. Im Vollbild zählt das nicht.
    if (!near && !document.fullscreenElement) video.current?.pause();
  }, [near]);

  const begin = () => {
    // Das Video muss noch im Tipp selbst starten, sonst lässt ein iPhone den Ton nicht zu.
    flushSync(() => setOn(window.matchMedia(PHONE).matches ? "phone" : "page"));
    video.current?.play()?.catch(() => undefined);
  };
  const end = () => {
    releaseSound(id);
    setOn(null);
  };
  const back = () => {
    end();
    // Erst wenn der Player zu ist, nimmt die Seite den Fokus wieder an. Nach dem Drehen ist sie anders hoch: zurück zur Karte, falls sie nicht
    // mehr zu sehen ist.
    window.requestAnimationFrame(() => {
      ref.current?.querySelector<HTMLElement>(".pv-film__start")?.focus({ preventScroll: true });
      const box = ref.current?.getBoundingClientRect();
      if (box && (box.bottom < 80 || box.top > window.innerHeight - 80)) ref.current?.scrollIntoView({ block: "center" });
    });
  };

  return (
    <figure ref={ref} className="pv-film">
      <div className="pv-film__stage">
        {on === "page" ? (
          <video
            ref={video}
            src={film.wide.src}
            poster={film.wide.poster}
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
              <source media="(min-width: 560px)" srcSet={film.wide.poster} width={2400} height={1350} />
              <img loading="lazy" src={film.card} alt="" width={1080} height={608} decoding="async" />
            </picture>
            <span className="pv-film__play" data-stands={film.play.stands} style={{ left: `${film.play.x}%`, top: `${film.play.y}%` }} aria-hidden="true">
              <Play size={34} fill="currentColor" strokeWidth={0} />
            </span>
          </button>
        )}
      </div>
      {on === "phone" ? <FilmPlayer film={film} onClose={back} /> : null}
      <figcaption className="pv-film__cap">
        {/* Der Titel steht groß im Plakat. Hier nur noch für Vorleseprogramme. */}
        <p className="pv-film__title"><strong className="sr-only">{film.title}</strong> <span>{lengthOf(film.seconds)}, mit Ton</span></p>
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
