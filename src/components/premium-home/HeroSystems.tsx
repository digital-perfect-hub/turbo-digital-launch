import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";
import { FILM_CHAPTER, HERO_CARD, HERO_TALL, HERO_WIDE, type Film } from "./content";
import { prefersLiteMedia, useAutoPlay, usePooledVideo, type StageState } from "./media";

/**
 * Die eigenen Plattformen als Fenster im Raum, vor dem Hero-Film. Vorn steht die Plattform des laufenden Kapitels, die
 * anderen warten dahinter. Beim Kapitelwechsel zieht das vordere Fenster am Betrachter vorbei, alle rücken auf, und es
 * stellt sich hinten wieder an. Im Kapitel von Creator Studio treten die Fenster zur Seite: Dort füllt der Film die Bühne.
 *
 * Die Bewegung ist CSS (Perspektive, transform, opacity). React setzt nur beim Kapitelwechsel neue Plätze, die Größe folgt
 * aus --u im Stylesheet. Alles hier ist Beiwerk zum Text daneben und für Screenreader ausgeblendet; Namen und Auswahl der
 * Kapitel stehen in der Abspielleiste.
 */
type Place = { x: number; y: number; z: number; turn?: number; size?: number; dim?: number; show?: number };
type Room = { queue: (slot: number) => Place; corner: (slot: number) => Place; out: Place };

// Plätze in Einheiten des Entwurfs: 1440 × 900 am Rechner, 390 × 844 am Telefon. Platz 0 steht vorn, die nächsten dahinter.
const WIDE: Room = {
  queue: (slot) => ({ x: 752 + slot * 262, y: 200 - slot * 78, z: 30 - slot * 360, dim: slot * 0.12 }),
  corner: (slot) => ({ x: 1046 + slot * 250, y: 474 - slot * 40, z: 40 - slot * 240, size: 0.66, dim: slot * 0.12, show: slot < 3 ? 1 : 0 }),
  out: { x: 1082, y: 240, z: 550, turn: -29, show: 0 },
};
const TALL: Room = {
  queue: (slot) => ({ x: 34 + slot * 118, y: 158 - slot * 34, z: 20 - slot * 210, dim: slot * 0.16 }),
  corner: (slot) => ({ x: 196 + slot * 120, y: 300 - slot * 20, z: 20 - slot * 160, size: 0.62, dim: slot * 0.16, show: slot < 3 ? 1 : 0 }),
  out: { x: -84, y: 192, z: 230, show: 0 },
};
// So lange zieht ein Fenster vorn vorbei, bevor es hinten wieder erscheint.
const PASSING = 950;

// Das vordere Fenster wird auf der Startseite schon geholt, sobald das Skript da ist, nicht erst, wenn die Seite aufgebaut ist:
// Am langsamen Telefon liegt dazwischen gut eine Sekunde. Die Kennung setzt index.html, andere Adressen laden nichts.
if (typeof document !== "undefined" && document.documentElement.classList.contains("dp-boot-home")) {
  new Image().src = window.matchMedia("(min-width: 900px)").matches ? HERO_WIDE.films[0].shot : HERO_TALL.films[0].shotSmall;
  void document.fonts?.load("16px Inter");
}

const style = (place: Place, film: Film, order: number) =>
  ({
    "--x": place.x,
    "--y": place.y,
    "--z": place.z,
    "--turn": `${place.turn ?? -15}deg`,
    "--size": place.size ?? 1,
    "--dim": place.dim ?? 0,
    "--show": place.show ?? 1,
    "--order": order,
    "--warm": film.light[0],
    "--cool": film.light[1],
  }) as CSSProperties;

export const HeroSystems = ({ films, wide, lift, front, moving, started }: StageState & { films: readonly Film[]; wide: boolean; lift?: MotionValue<number> }) => {
  const total = films.length;
  const reduce = useReducedMotion();
  const [lite] = useState(prefersLiteMedia);
  const look = useRef<HTMLDivElement>(null);
  const cardFilm = useRef<HTMLSpanElement>(null);
  const [loaded, setLoaded] = useState<readonly string[]>([]);
  const room = wide ? WIDE : TALL;
  const aside = front === FILM_CHAPTER;

  // Welche Fenster beim letzten Wechsel vorn vorbeigezogen sind und ob sie schon wieder hinten stehen.
  const [turn, setTurn] = useState<{ front: number; gone: readonly number[]; back: boolean }>({ front, gone: [], back: true });
  if (turn.front !== front) {
    const steps = (front - turn.front + total) % total;
    setTurn({ front, gone: Array.from({ length: steps }, (_, step) => (turn.front + step) % total), back: false });
  }
  useEffect(() => {
    if (turn.back) return;
    const timer = window.setTimeout(() => setTurn((last) => ({ ...last, back: true })), PASSING);
    return () => window.clearTimeout(timer);
  }, [turn]);

  // Zuerst lädt nur das vordere Fenster, die übrigen folgen danach. Im Datenspar-Modus kommen sie erst, wenn jemand abspielt.
  const first = loaded.includes(films[0].id);
  const rest = (first || front > 0) && (!lite || started);

  // Der kleine Film auf der Karte beginnt erst, wenn der große läuft, und ruht, solange die Karte nicht zu sehen ist.
  const withCard = started && !aside;
  const [clip, attached] = usePooledVideo(cardFilm, started ? (wide ? HERO_CARD.wide : HERO_CARD.tall) : null);
  useEffect(() => {
    if (clip.current) clip.current.loop = true;
  }, [clip, attached]);
  useAutoPlay(clip, attached && moving && withCard, attached, true);

  // Mit der Maus dreht sich der Raum ein wenig mit. Die Werte gehen als CSS-Variablen direkt ans Element, ohne neu zu rendern.
  useEffect(() => {
    const node = look.current;
    const hero = node?.closest<HTMLElement>(".pv-hero");
    if (!node || !hero || reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    const turnTo = (x: number, y: number) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        node.style.setProperty("--look-y", `${(x * 5).toFixed(2)}deg`);
        node.style.setProperty("--look-x", `${(y * -3).toFixed(2)}deg`);
      });
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse") turnTo(event.clientX / window.innerWidth - 0.5, event.clientY / window.innerHeight - 0.5);
    };
    const leave = () => turnTo(0, 0);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    return () => {
      window.cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, [reduce]);

  return (
    <motion.div className={`pv-sys${aside ? " is-aside" : ""}${moving ? " is-moving" : ""}`} style={lift ? { y: lift } : undefined} aria-hidden="true">
      <div className="pv-sys__look" ref={look}>
        <div className="pv-sys__sway">
          {films.map((film, index) => {
            const slot = (index - front + total) % total;
            const passed = turn.gone.includes(index);
            const place = passed && !turn.back ? room.out : aside ? room.corner(slot) : room.queue(slot);
            const src = index === 0 || rest ? (wide ? film.shot : film.shotSmall) : undefined;
            return (
              <div
                key={film.id}
                className={`pv-sys__win${loaded.includes(film.id) ? " is-in" : ""}${slot === 0 ? " is-front" : ""}${passed && turn.back ? " is-returning" : ""}`}
                style={style(place, film, index)}
              >
                <span className="pv-sys__glow" />
                <span className="pv-sys__back" />
                <span className="pv-sys__face">
                  <span className="pv-sys__bar"><i /><i /><i /><b>{film.host}</b></span>
                  <span className="pv-sys__shot">
                    {src ? (
                      <img
                        src={src}
                        alt=""
                        width={wide ? 1280 : 720}
                        height={wide ? 800 : 450}
                        decoding="async"
                        draggable={false}
                        onLoad={(event) => {
                          // Erst zeigen, wenn das Bild entpackt ist: Sonst fährt für einen Moment ein leeres Fenster ein.
                          const show = () => setLoaded((list) => (list.includes(film.id) ? list : [...list, film.id]));
                          event.currentTarget.decode().then(show, show);
                        }}
                        {...({ fetchpriority: index === 0 ? "high" : "low" } as Record<string, string>)}
                      />
                    ) : null}
                  </span>
                  <span className="pv-sys__light" />
                  <span className="pv-sys__dim" />
                </span>
              </div>
            );
          })}
          <div className={`pv-sys__card${first ? " is-in" : ""}`} style={{ "--warm": films[front].light[0] } as CSSProperties}>
            <span className="pv-sys__cardface">
              <span className="pv-sys__film" ref={cardFilm}>
                {first ? <img src={HERO_CARD.poster} alt="" width={240} height={426} decoding="async" draggable={false} /> : null}
              </span>
              <span className="pv-sys__name"><small>Creator Studio</small>{wide ? HERO_CARD.who : HERO_CARD.short}</span>
              <span className="pv-sys__light" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
