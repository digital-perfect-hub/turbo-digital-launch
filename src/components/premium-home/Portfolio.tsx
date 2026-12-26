import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { requestInterest } from "./AppShell";
import { Reveal } from "./motion";
import { Frame, ProjectFacts } from "./Window";
import { INTERNAL_SYSTEMS, PROJECTS, type Project } from "./content";

/**
 * Alle übrigen Projekte in einem Raster: Ansicht, Name, Art und die Aufgabe, die gelöst wird. Umsetzung, Anteil, Technik und Verweis
 * klappen darunter auf, am Rechner über die ganze Breite der Reihe, am Telefon direkt unter dem Eintrag. Es ist immer nur ein Projekt offen.
 */
const ON_STAGE = ["rank-scout", "tiertarif"];
const of = (group: Project["group"]) => PROJECTS.filter((project) => project.group === group && !ON_STAGE.includes(project.id));
const GROUPS = [
  { key: "own", title: "Weitere eigene Plattformen", projects: of("own") },
  { key: "software", title: "Individuelle Software", projects: of("software") },
  { key: "client", title: "Kundenprojekte", projects: of("client") },
] as const;

const Visit = ({ project }: { project: Project }) => {
  if (!project.href) return <a className="pv-site" href="#kontakt" onClick={() => requestInterest("Individuelle Software oder App")}>Ähnliches Projekt besprechen <ArrowRight size={16} aria-hidden="true" /></a>;
  if (project.href.startsWith("/")) return <Link className="pv-site" to={project.href}>{project.name} im Detail <ArrowRight size={16} aria-hidden="true" /></Link>;
  return <a className="pv-site" href={project.href} target="_blank" rel="noopener noreferrer">{project.host} ansehen <ArrowUpRight size={16} aria-hidden="true" /></a>;
};

export const Portfolio = () => {
  const [open, setOpen] = useState<string | null>(null);
  // Klappt weiter oben ein Projekt zu, bleibt der angetippte Eintrag trotzdem an seiner Stelle auf dem Bildschirm.
  const touched = useRef<{ node: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    const last = touched.current;
    touched.current = null;
    if (last) window.scrollBy({ top: last.node.getBoundingClientRect().top - last.top, behavior: "instant" });
  }, [open]);

  return (
    <div className="pm-wrap pv-port">
      {GROUPS.map((group) => (
        <div key={group.key} className={`pv-port__group pv-port__group--${group.key}`} role="group" aria-labelledby={`pv-port-${group.key}`}>
          <h3 id={`pv-port-${group.key}`} className="pv-port__title">{group.title}</h3>
          {group.projects.map((project, index) => {
            const isOpen = open === project.id;
            return (
              <Fragment key={project.id}>
                <article id={`projekt-${project.id}`} className={`pv-card${isOpen ? " is-open" : ""}`} aria-labelledby={`pv-card-${project.id}`}>
                  <Reveal className="pv-card__in" delay={(index % 4) * 0.06}>
                    <Frame view={project} sizes="(min-width: 1100px) 312px, (min-width: 640px) 44vw, 120px" />
                    <h4 id={`pv-card-${project.id}`}>{project.name}</h4>
                    <p className="pv-card__kind">{project.kind}</p>
                    <p className="pv-card__problem">{project.problem}</p>
                    <button
                      type="button"
                      className="pv-card__more"
                      aria-expanded={isOpen}
                      aria-controls={`pv-more-${project.id}`}
                      onClick={(event) => {
                        touched.current = { node: event.currentTarget, top: event.currentTarget.getBoundingClientRect().top };
                        setOpen(isOpen ? null : project.id);
                      }}
                    >
                      <span>{isOpen ? "Schließen" : "Details"}<span className="pm-sr"> zu {project.name}</span></span>
                      <Plus size={18} aria-hidden="true" />
                    </button>
                  </Reveal>
                </article>
                <div id={`pv-more-${project.id}`} className="pv-more-panel" hidden={!isOpen}>
                  <ProjectFacts project={project} />
                  <Visit project={project} />
                </div>
              </Fragment>
            );
          })}
        </div>
      ))}
      <div className="pv-intern" role="group" aria-labelledby="pv-port-intern">
        <Reveal>
          <h3 id="pv-port-intern" className="pv-port__title">Interne Systeme und Automatisierungen</h3>
          <dl>
            {INTERNAL_SYSTEMS.map((item) => (
              <div key={item.name}><dt>{item.name}</dt><dd>{item.text}</dd></div>
            ))}
          </dl>
          <p className="pv-intern__note">Hier zeigen wir keine Ansichten, weil darin Geschäftsdaten stehen. Im Gespräch erklären wir gern, wie sie aufgebaut sind.</p>
        </Reveal>
      </div>
    </div>
  );
};
