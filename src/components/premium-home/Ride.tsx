import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMinWidth, useMotionChoice, useOnScreen } from "./media";
import { rideOrigin, rideTime, scheduleOf, setRide, useRideNow } from "./rideClock";
import type { Project, Take } from "./content";

/**
 * Die Kamerafahrt in einem Fenster (Zeitplan und Uhr: rideClock.ts). Sie liegt über der ruhenden Ansicht, die ihrem ersten Bild
 * gleicht: Start und Ende sind deshalb nicht zu sehen. Bewegt werden Bilder, kein Video und kein GIF. Das bleibt scharf, wiegt wenig und
 * läuft auch dort, wo ein Telefon Videos nicht von selbst startet.
 */
const GLIDE = "cubic-bezier(0.37, 0, 0.63, 1)";
const NONE: readonly Take[] = [];
const srcOf = (take: Take, roomy: boolean) => (roomy ? take.shot : take.shotSmall);
// Was auf der echten Seite beim Scrollen stehen bleibt, bleibt auch hier stehen: links die Leiste, oben die Kopfzeile.
const pinned = ([side, head]: readonly [number, number]) => {
  const [x, y] = [`${side / 12.8}%`, `${head / 8}%`];
  return `polygon(0 0, 100% 0, 100% ${y}, ${x} ${y}, ${x} 100%, 0 100%)`;
};

const Layers = ({ film, on, running }: { film: readonly Take[]; on: boolean; running: boolean }) => {
  const root = useRef<HTMLSpanElement>(null);
  const moves = useRef<Animation[]>([]);
  const roomy = useMinWidth(900);

  useLayoutEffect(() => {
    const node = root.current;
    if (!node || typeof node.animate !== "function") return;
    const { total, tracks } = scheduleOf(film);
    const timing = { duration: total, iterations: Infinity };
    moves.current = tracks.flatMap(({ show, move }, index) => {
      const take = node.children[index];
      return [
        take.animate(show.map(({ offset, value }) => ({ offset, opacity: value })), timing),
        take.children[0].animate(move.map(({ offset, value }) => ({ offset, transform: `translateY(${value}%)`, easing: GLIDE })), timing),
      ];
    });
    return () => {
      moves.current.forEach((item) => item.cancel());
      moves.current = [];
    };
  }, [film]);

  useLayoutEffect(() => {
    moves.current.forEach((item) => {
      if (running) {
        item.startTime = rideOrigin();
        return;
      }
      item.pause();
      // Beim Ausblenden bleibt das Bild stehen, das gerade zu sehen war.
      if (on) item.currentTime = rideTime();
    });
  }, [film, on, running]);

  const image = (take: Take) => <img src={srcOf(take, roomy)} alt="" width={1280} height={take.height} decoding="sync" draggable={false} />;
  return (
    <span className={`pv-ride${on ? " is-on" : ""}`} ref={root}>
      {film.map((take) => (
        <span key={take.shot} className="pv-ride__take">
          <span className="pv-ride__strip">{image(take)}</span>
          {take.pin ? <span className="pv-ride__pin" style={{ clipPath: pinned(take.pin) }}>{image(take)}</span> : null}
        </span>
      ))}
    </span>
  );
};

export const Ride = ({ id, film }: { id: string; film: readonly Take[] }) => {
  const now = useRideNow();
  const on = now.id === id;
  const [open, setOpen] = useState(on);
  if (on && !open) setOpen(true);
  useEffect(() => {
    if (on || !open) return;
    const timer = window.setTimeout(() => setOpen(false), 600);
    return () => window.clearTimeout(timer);
  }, [on, open]);
  return open ? <Layers film={film} on={on} running={on && now.running} /> : null;
};

// true, sobald alle Bilder da und entpackt sind. Vorher fährt nichts, sonst zöge ein leeres Fenster vorbei.
const useDecoded = (sources: readonly string[], wanted: boolean) => {
  const key = sources.join(" ");
  const [done, setDone] = useState("");
  useEffect(() => {
    if (!wanted || !key || done === key) return;
    let alive = true;
    const images = key.split(" ").map((src) => {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = src;
      return image.decode();
    });
    Promise.all(images).then(() => alive && setDone(key), () => undefined);
    return () => {
      alive = false;
    };
  }, [key, wanted, done]);
  return key !== "" && done === key;
};

/**
 * Lässt das Projekt fahren, das vorn steht: sobald sein Fenster im Bild ist (`eye`), die Reihe ruht (`resting`) und die Bilder da sind.
 * `parked` heißt, das Fenster steht an seinem Platz und ist nicht gerade aus dem Hero unterwegs. Angehalten und gestartet wird mit
 * derselben Wahl wie bei den Filmen der Seite.
 */
export const useRide = (project: Project, parked: boolean, resting: boolean) => {
  const [eye, inView] = useOnScreen<HTMLSpanElement>(0.6);
  const [wanted, toggle] = useMotionChoice();
  const roomy = useMinWidth(900);
  const running = parked && resting && inView && wanted;
  const ready = useDecoded((project.film ?? NONE).map((take) => srcOf(take, roomy)), running);
  const id = ready && parked ? project.id : null;
  useLayoutEffect(() => setRide(id, id !== null && running), [id, running]);
  useEffect(() => () => setRide(null, false), []);
  return { eye, wanted, toggle };
};
