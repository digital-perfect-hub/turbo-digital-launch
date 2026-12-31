import { useContext, useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";
import { HERO_DOCK, type Film } from "./content";
import type { StageState } from "./media";
import { StillContext } from "./motion";
import { Ride } from "./Ride";

/**
 * Die eigenen Plattformen als Fenster im Raum, vor dem Hero-Film: je Kapitel genau eines. Zuerst steht die Szene für sich
 * (`open`), dann kommt das Fenster aus der Tiefe, bleibt ruhig stehen und geht vor der nächsten Szene denselben Weg zurück. Im
 * Kapitel von Creator Studio (`full`) trägt der Film allein.
 *
 * Bewegt wird in CSS (Perspektive, transform, opacity): React setzt nur, welches Fenster da ist (is-here). Größe und Platz stehen
 * im Stylesheet. Alles hier ist Beiwerk zum Text daneben und für Screenreader ausgeblendet; Namen und Auswahl der Kapitel stehen
 * in der Abspielleiste.
 */

/** Übergabe des Fensters von Creator Studio an die Projektbühne (nur am Rechner), gesteuert vom Scrollen in Hero.tsx. */
export type Dock = {
  /** 0: am Platz im Einstieg, 1: unterwegs, 2: angekommen. */
  phase: 0 | 1 | 2;
  /** Die Projektreihe hat das Fenster übernommen: Dort steht dasselbe an derselben Stelle, hier ist es unsichtbar. */
  handed: boolean;
  /** Die Reihe bewegte sich, bevor das Fenster angekommen war: Beide blenden kurz über. */
  soft: boolean;
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
};

// Die Schrift des Absatzes lädt, sobald das Skript da ist: Im Ladebild steht er in einer gleich breiten Ersatzschrift.
if (typeof document !== "undefined" && document.documentElement.classList.contains("dp-boot-home")) void document.fonts?.load("16px Inter");

type Props = StageState & { films: readonly Film[]; wide: boolean; dock?: Dock };
type Pane = Pick<Film, "id" | "host" | "shot" | "shotSmall" | "light" | "full">;

export const HeroSystems = ({ films, wide, dock, front: chapter, open, started }: Props) => {
  const reduce = useReducedMotion();
  const look = useRef<HTMLDivElement>(null);
  const [asked, setAsked] = useState<readonly string[]>([]);
  const [loaded, setLoaded] = useState<readonly string[]>([]);

  // Unterwegs zur Projektbühne steht Creator Studio allein im Raum, gleich was der Film gerade zeigt. Sein Fenster liegt hinter den
  // Kapiteln und kommt nur auf diesem Weg vor.
  const panes: readonly Pane[] = dock ? [...films, { id: "dock", ...HERO_DOCK }] : films;
  const flying = dock ? dock.phase > 0 : false;
  const here = flying ? films.length : open || films[chapter].full ? -1 : chapter;

  // Der Film hat Vorrang: Eine Ansicht lädt, wenn ihr Fenster gebraucht wird, und ab dem ersten Filmbild immer schon die nächste.
  const due = [here, ...(started ? [chapter, (chapter + 1) % films.length, ...(dock ? [films.length] : [])] : [])].flatMap((index) => (index < 0 || panes[index].full ? [] : [panes[index].id]));
  if (due.some((id) => !asked.includes(id))) setAsked([...new Set([...asked, ...due])]);

  // Wer mit „Zurück“ kommt, findet das Fenster an seinem Platz vor: Beim ersten Mal steht es ohne Anfahrt da.
  const [still, setStill] = useState(useContext(StillContext));
  const shown = here >= 0 && loaded.includes(panes[here].id);
  useEffect(() => {
    if (!still || !shown) return;
    const timer = window.setTimeout(() => setStill(false), 200);
    return () => window.clearTimeout(timer);
  }, [still, shown]);

  // Mit der Maus dreht sich der Raum ein wenig mit, bis das Fenster gelandet ist. Die Werte gehen als CSS-Variablen direkt ans
  // Element, ohne neu zu rendern.
  const landed = dock?.phase === 2;
  useEffect(() => {
    const node = look.current;
    const area = node?.closest<HTMLElement>(".pv-flight");
    if (!node || !area || reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (landed) {
      node.style.removeProperty("--look-y");
      node.style.removeProperty("--look-x");
      return;
    }
    let frame = 0;
    const turnTo = (x: number, y: number) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        node.style.setProperty("--look-y", `${(x * 3).toFixed(2)}deg`);
        node.style.setProperty("--look-x", `${(y * -2).toFixed(2)}deg`);
      });
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse") turnTo(event.clientX / window.innerWidth - 0.5, event.clientY / window.innerHeight - 0.5);
    };
    const leave = () => turnTo(0, 0);
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      window.cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, [reduce, landed]);

  return (
    <div className={`pv-sys${landed ? " is-landed" : ""}${still ? " is-still" : ""}`} aria-hidden="true">
      {dock ? <i className="pv-sys__from" /> : null}
      <div className="pv-sys__look" ref={look}>
        <motion.div className="pv-sys__dock" style={dock ? { x: dock.x, y: dock.y, scale: dock.scale } : undefined}>
          {panes.map((film, index) =>
            film.full ? null : (
              <div key={film.id} className={`pv-sys__hold${film.id !== "dock" ? "" : `${dock?.handed ? " is-handed" : ""}${dock?.soft ? " is-soft" : ""}`}`}>
                <div className={`pv-sys__win${index === here && loaded.includes(film.id) ? " is-here" : ""}`} style={{ "--warm": film.light } as CSSProperties}>
                  <span className="pv-sys__back" />
                  <span className="pv-sys__face">
                    <span className="pv-sys__bar"><i /><i /><i /><b>{film.host}</b></span>
                    <span className="pv-sys__shot">
                      {asked.includes(film.id) ? (
                        <img
                          src={wide ? film.shot : film.shotSmall}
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
                        />
                      ) : null}
                      {film.id === "dock" ? <Ride id="creator-studio" film={HERO_DOCK.film} /> : null}
                    </span>
                    <span className="pv-sys__light" />
                  </span>
                </div>
              </div>
            ),
          )}
        </motion.div>
      </div>
    </div>
  );
};
