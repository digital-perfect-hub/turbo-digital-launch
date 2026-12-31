import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, Pause, Play } from "lucide-react";
import { requestInterest } from "./AppShell";
import { Blueprint } from "./Blueprint";
import { Reveal, useInViewOnce } from "./motion";
import { useRide } from "./Ride";
import { DockPlace, ProjectFacts, StageWindow } from "./Window";
import { GROUPS, PROJECTS, type Project } from "./content";

/**
 * Projektbühne: alle Projekte nebeneinander in einer Reihe, je Projekt eine große Fläche mit genau einem Fenster. Weiter geht es mit
 * den Pfeilen links und rechts, durch Wischen, mit den Pfeiltasten oder über die Namen darunter. Zuerst steht Creator Studio; am
 * Rechner bringt das Scrollen sein Fenster aus dem Hero hierher (siehe Hero.tsx). Steht die Reihe, fährt im Fenster des vorderen
 * Projekts die Kamera langsam durch die Seite (Ride.tsx). Darunter zeigt eine Übersicht, wie alles zusammenhängt (Blueprint.tsx).
 *
 * Die Reihe ist ein gewöhnlicher waagrechter Scrollbereich: Welches Projekt vorn steht, sagt allein seine Stellung. Die übrigen
 * Flächen sind solange nicht bedienbar (inert), bleiben aber im Dokument, auch für Sprungmarken wie #projekt-tiertarif.
 */
const COUNT = PROJECTS.length;
const HIDDEN = { inert: "" } as Record<string, string>;
const stepOf = (rail: HTMLElement) => {
  const [first, second] = [rail.children[0], rail.children[1]] as HTMLElement[];
  return first && second ? second.offsetLeft - first.offsetLeft : 0;
};

const useRail = (onHome: (home: boolean) => void) => {
  const rail = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [jumping, setJumping] = useState(false);
  const [resting, setResting] = useState(true);
  // Ziel der Bewegung: Schnelle Klicks zählen vom letzten Ziel weiter, nicht von der Fläche, die gerade vorbeizieht.
  const goal = useRef(0);
  // Weiter Sprung, der gleich kommt: Bis dahin darf das Ausklingen der vorigen Bewegung sein Ziel nicht zurücksetzen.
  const leap = useRef(0);

  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    let rest = 0;
    const read = () => {
      const step = stepOf(node);
      if (!step) return;
      const index = Math.min(COUNT - 1, Math.max(0, Math.round(node.scrollLeft / step)));
      setActive(index);
      setResting(false);
      onHome(node.scrollLeft < 2);
      window.clearTimeout(rest);
      rest = window.setTimeout(() => {
        if (!leap.current) goal.current = index;
        setResting(true);
      }, 160);
    };
    node.addEventListener("scroll", read, { passive: true });
    return () => {
      window.clearTimeout(rest);
      node.removeEventListener("scroll", read);
    };
  }, [onHome]);

  // Dreht sich das Telefon oder ändert sich die Breite, bleibt dasselbe Projekt vorn.
  useEffect(() => {
    const node = rail.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    let width = node.clientWidth;
    const observer = new ResizeObserver(() => {
      if (node.clientWidth === width) return;
      width = node.clientWidth;
      node.scrollTo({ left: goal.current * stepOf(node), behavior: "instant" });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const go = useCallback(
    (index: number) => {
      const node = rail.current;
      if (!node) return;
      const next = (index + COUNT) % COUNT;
      const far = Math.abs(next - goal.current) > 1;
      if (next === goal.current) return;
      goal.current = next;
      if (next !== 0) onHome(false);
      const left = next * stepOf(node);
      if (reduce) {
        node.scrollTo({ left, behavior: "instant" });
      } else if (!far) {
        node.scrollTo({ left, behavior: "smooth" });
      } else {
        // Weite Sprünge blenden kurz über, statt an allen Projekten vorbeizufahren.
        setJumping(true);
        window.clearTimeout(leap.current);
        leap.current = window.setTimeout(() => {
          leap.current = 0;
          node.scrollTo({ left: goal.current * stepOf(node), behavior: "instant" });
          setJumping(false);
        }, 200);
      }
    },
    [onHome, reduce],
  );

  return { rail, active, jumping, resting, go, goal };
};

const Visit = ({ project }: { project: Project }) => {
  const own = project.id === "creator-studio";
  return (
    <div className="pv-pan__links">
      <a className="pm-btn" href="#kontakt" onClick={() => requestInterest(project.interest)}>{own ? "Pilotzugang anfragen" : "Ähnliches Projekt besprechen"}</a>
      {!project.href ? (
        project.soon ? <span className="pv-soon"><Clock3 size={16} aria-hidden="true" /> {project.soon}</span> : null
      ) : project.href.startsWith("/") ? (
        <Link className="pv-site" to={project.href}>Mehr über {project.name} <ArrowRight size={16} aria-hidden="true" /></Link>
      ) : (
        <a className="pv-site" href={project.href} target="_blank" rel="noopener noreferrer">{project.host} <ArrowUpRight size={16} aria-hidden="true" /></a>
      )}
    </div>
  );
};

type Props = { docking: boolean; landed: boolean; handed: boolean; soft: boolean; panelRef: (node: HTMLElement | null) => void; onHome: (home: boolean) => void };

const ProjectRail = ({ docking, landed, handed, soft, panelRef, onHome }: Props) => {
  const { rail, active, jumping, resting, go, goal } = useRail(onHome);
  const [area, close] = useInViewOnce<HTMLDivElement>("300px 0px");
  const [moved, setMoved] = useState(false);
  const current = PROJECTS[active];
  const parked = active > 0 || !docking || landed;
  const { eye, wanted, toggle } = useRide(current, parked, resting);

  const step = (by: number) => {
    setMoved(true);
    go(goal.current + by);
  };
  const keys = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    const ahead = event.key === "ArrowRight";
    // Die Fläche mit dem Fokus wird gleich unbedienbar, der Knopf der Fahrt fehlt bei manchen Projekten: Der Fokus geht vorher an den Pfeil.
    if (!(event.target as Element).closest(".pv-arrow, .pv-names")) event.currentTarget.querySelector<HTMLElement>(ahead ? ".pv-arrow--next" : ".pv-arrow--prev")?.focus({ preventScroll: true });
    step(ahead ? 1 : -1);
  };

  return (
    <div ref={area} className="pv-show" role="group" aria-roledescription="Karussell" aria-label="Unsere Projekte" onKeyDown={keys}>
      <div className="pv-show__stage">
        <button type="button" className="pv-arrow pv-arrow--prev" aria-label="Vorheriges Projekt" aria-controls="pv-rail" onClick={() => step(-1)}><ArrowLeft size={22} aria-hidden="true" /></button>
        <button type="button" className="pv-arrow pv-arrow--next" aria-label="Nächstes Projekt" aria-controls="pv-rail" onClick={() => step(1)}><ArrowRight size={22} aria-hidden="true" /></button>
        <span className="pv-show__eye" ref={eye} aria-hidden="true" />
        {current.film && parked ? (
          <button type="button" className="pv-ride-btn" aria-label={wanted ? "Kamerafahrt anhalten" : "Kamerafahrt abspielen"} onClick={toggle}>
            {wanted ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
        ) : null}
        <div id="pv-rail" className={`pv-rail${jumping ? " is-jumping" : ""}`} ref={rail}>
          {PROJECTS.map((project, index) => {
            const group = GROUPS.find((item) => item.key === project.group);
            const near = close && Math.abs(index - active) <= 1;
            return (
              <article
                key={project.id}
                id={`projekt-${project.id}`}
                className={`pv-pan${index === active ? " is-active" : ""}`}
                style={{ "--glow": project.glow } as CSSProperties}
                ref={index === 0 ? panelRef : undefined}
                aria-roledescription={`Projekt ${index + 1} von ${COUNT}`}
                aria-labelledby={`pv-pan-${project.id}`}
                {...(index === active ? {} : HIDDEN)}
              >
                <div className="pv-pan__text">
                  <h3 id={`pv-pan-${project.id}`}>{project.name}</h3>
                  <p className="pv-pan__kind"><span>{group?.one}</span>{project.kind}</p>
                  <p className="pv-pan__lead">{project.problem}</p>
                  <ProjectFacts project={project} />
                  <Visit project={project} />
                </div>
                {index === 0 && docking ? (
                  <DockPlace view={project} light={project.light} handed={handed} soft={soft} />
                ) : (
                  <StageWindow view={project} light={project.light} calm={index > 0} soon={index > 0 && near} />
                )}
              </article>
            );
          })}
        </div>
      </div>
      <nav className="pm-wrap pv-names" aria-label="Projekt wählen">
        {GROUPS.map((group) => (
          <div key={group.key} role="group" aria-labelledby={`pv-names-${group.key}`}>
            <p id={`pv-names-${group.key}`}>{group.title}</p>
            <ul>
              {PROJECTS.map((project, index) =>
                project.group === group.key ? (
                  <li key={project.id}>
                    <button
                      type="button"
                      aria-current={index === active ? "true" : undefined}
                      onClick={() => {
                        setMoved(true);
                        go(index);
                      }}
                    >
                      {project.name}
                    </button>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ))}
      </nav>
      <p className="pm-sr" aria-live="polite">{moved ? `Projekt ${active + 1} von ${COUNT}: ${current.name}, ${current.kind}` : ""}</p>
    </div>
  );
};

export const Platforms = memo((props: Props) => (
  <section id="projekte" className="pv-plat" aria-labelledby="pm-projects-title">
    <div className="pm-wrap pv-plat__head">
      <Reveal>
        <h2 id="pm-projects-title" className="pm-h2">Unser Portfolio. Klick dich durch.</h2>
        <p className="pm-body">
          Über zehn eigene Plattformen haben wir aufgebaut und betreiben sie selbst. Hier siehst du eine Auswahl: vorn Creator Studio, das
          Hauptprojekt von <span className="pv-keep">Digital-Perfect,</span> danach weitere eigene Plattformen und ein paar Kundenprojekte.
        </p>
        <Link className="pm-textlink" to="/projekte">Alle Referenzen im Detail <ArrowRight size={16} aria-hidden="true" /></Link>
      </Reveal>
    </div>
    <ProjectRail {...props} />
    <Blueprint />
  </section>
));
Platforms.displayName = "Platforms";
