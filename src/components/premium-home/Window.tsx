import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { useInViewOnce } from "./motion";
import type { Project } from "./content";

/**
 * Fenster mit echten Ansichten, überall auf der Seite mit demselben Rahmen: flach in Übersichten (Frame), im Raum auf der
 * Projektbühne (StageWindow) und im Hero (HeroSystems.tsx). Das Aussehen steht in premium-v5.css unter „Fenster im Raum“.
 */
type View = Pick<Project, "name" | "host" | "shot" | "shotSmall">;

const Bar = ({ host }: { host: string }) => (
  <span className="pv-sys__bar" aria-hidden="true"><i /><i /><i /><b>{host}</b></span>
);

const Shot = ({ view, sizes, alt = "" }: { view: View; sizes: string; alt?: string }) => (
  <img loading="lazy" src={view.shotSmall} srcSet={`${view.shotSmall} 720w, ${view.shot} 1280w`} sizes={sizes} alt={alt} width={1280} height={800} decoding="async" draggable={false} />
);

export const Frame = ({ view, sizes, className }: { view: View; sizes: string; className?: string }) => (
  <span className={`pv-frame${className ? ` ${className}` : ""}`}>
    <Bar host={view.host} />
    <span className="pv-frame__shot"><Shot view={view} sizes={sizes} alt={`Ansicht von ${view.name}`} /></span>
  </span>
);

/** Großes Fenster der Projektbühne: kommt aus der Tiefe wie im Hero, sobald sein Platz im Bild ist, und bleibt dann stehen. */
export const StageWindow = ({ view, light }: { view: View; light: string }) => {
  const [ref, seen] = useInViewOnce<HTMLDivElement>("0px 0px -20% 0px");
  return (
    <div ref={ref} className="pv-pan__stage" role="img" aria-label={`Ansicht von ${view.name}`} style={{ "--warm": light } as CSSProperties}>
      <span className={`pv-sys__win${seen ? " is-here" : ""}`}>
        <span className="pv-sys__back" />
        <span className="pv-sys__face">
          <Bar host={view.host} />
          <span className="pv-sys__shot"><Shot view={view} sizes="(min-width: 900px) 52vw, 86vw" /></span>
          <span className="pv-sys__light" />
        </span>
      </span>
    </div>
  );
};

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
