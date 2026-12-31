import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { useInViewOnce } from "./motion";
import { Ride } from "./Ride";
import type { Project } from "./content";

/**
 * Fenster mit echten Ansichten, überall auf der Seite mit demselben Rahmen: flach in Übersichten (Frame), im Raum auf der
 * Projektbühne (StageWindow) und im Hero (HeroSystems.tsx). Das Aussehen steht in premium-v5.css unter „Fenster im Raum“.
 */
type View = Pick<Project, "name" | "host" | "shot" | "shotSmall">;
type Staged = View & Pick<Project, "id" | "film">;

const Bar = ({ host }: { host: string }) => (
  <span className="pv-sys__bar" aria-hidden="true"><i /><i /><i /><b>{host}</b></span>
);

const Shot = ({ view, sizes, alt = "", soon = false }: { view: View; sizes: string; alt?: string; soon?: boolean }) => (
  <img loading={soon ? "eager" : "lazy"} src={view.shotSmall} srcSet={`${view.shotSmall} 720w, ${view.shot} 1280w`} sizes={sizes} alt={alt} width={1280} height={800} decoding="async" draggable={false} />
);

export const Frame = ({ view, sizes, className }: { view: View; sizes: string; className?: string }) => (
  <span className={`pv-frame${className ? ` ${className}` : ""}`}>
    <Bar host={view.host} />
    <span className="pv-frame__shot"><Shot view={view} sizes={sizes} alt={`Ansicht von ${view.name}`} /></span>
  </span>
);

/**
 * Großes Fenster der Projektbühne. Beim ersten Projekt kommt es aus der Tiefe wie im Hero, sobald sein Platz im Bild ist, bei den
 * übrigen steht es schon da (`calm`): Dort bewegt sich nur die Reihe. `soon` lädt die Ansicht, bevor sie ins Bild kommt.
 */
export const StageWindow = ({ view, light, calm = false, soon = false }: { view: Staged; light: string; calm?: boolean; soon?: boolean }) => {
  const [ref, seen] = useInViewOnce<HTMLDivElement>("0px 0px -20% 0px");
  return (
    <div ref={ref} className={`pv-pan__stage${calm ? " is-calm" : ""}`} role="img" aria-label={`Ansicht von ${view.name}`} style={{ "--warm": light } as CSSProperties}>
      <span className={`pv-sys__win${seen || calm ? " is-here" : ""}`}>
        <span className="pv-sys__back" />
        <span className="pv-sys__face">
          <Bar host={view.host} />
          <span className="pv-sys__shot">
            <Shot view={view} soon={soon} sizes="(min-width: 900px) 52vw, 86vw" />
            {view.film ? <Ride id={view.id} film={view.film} /> : null}
          </span>
          <span className="pv-sys__light" />
        </span>
      </span>
    </div>
  );
};

/**
 * Platz, auf dem am Rechner das Fenster aus dem Hero landet. Sobald die Projektreihe sich bewegt (`handed`), steht hier dasselbe
 * Fenster an derselben Stelle; war es noch unterwegs, blendet es ein (`soft`). Blickpunkt und Tiefe setzt Hero.tsx.
 */
export const DockPlace = ({ view, light, handed, soft }: { view: Staged; light: string; handed: boolean; soft: boolean }) => (
  <div className="pv-pan__stage" role="img" aria-label={`Ansicht von ${view.name}`} style={{ "--warm": light } as CSSProperties}>
    <span className="pv-pan__dock">
      {handed ? (
        <span className={`pv-sys__win is-here${soft ? " is-soft" : ""}`}>
          <span className="pv-sys__back" />
          <span className="pv-sys__face">
            <Bar host={view.host} />
            <span className="pv-sys__shot">
              <img src={view.shot} alt="" width={1280} height={800} draggable={false} />
              {view.film ? <Ride id={view.id} film={view.film} /> : null}
            </span>
            <span className="pv-sys__light" />
          </span>
        </span>
      ) : null}
    </span>
  </div>
);

/** Was umgesetzt ist, welcher Teil von uns kommt und womit gebaut wurde. */
export const ProjectFacts = ({ project }: { project: Project }) => (
  <>
    <ul className="pv-built" aria-label={`Umgesetzt bei ${project.name}`}>
      {project.built.map((item) => (
        <li key={item}><Check size={16} strokeWidth={2.4} aria-hidden="true" />{item}</li>
      ))}
    </ul>
    <dl className="pv-share">
      <div><dt>Unser Anteil</dt><dd>{project.share}</dd></div>
      <div><dt>Technik</dt><dd>{project.tech.join(", ")}</dd></div>
    </dl>
  </>
);
