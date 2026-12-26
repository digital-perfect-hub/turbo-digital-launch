import { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { requestInterest } from "./AppShell";
import { Portfolio } from "./Portfolio";
import { Reveal } from "./motion";
import { ProjectFacts, StageWindow } from "./Window";
import { projectOf } from "./content";

/**
 * Projektbühne: RankScout und TierTarif bekommen je eine große Fläche mit genau einem Fenster, darunter stehen alle übrigen
 * Projekte in einer einheitlichen Übersicht (Portfolio.tsx). Am Rechner bringt das Scrollen das Fenster von RankScout aus dem Hero
 * hierher (siehe Hero.tsx); am Telefon und bei reduzierter Bewegung steht es schon hier.
 */
const RANK = projectOf("rank-scout");
const TIER = projectOf("tiertarif");

export const Platforms = memo(({ docking, panelRef }: { docking: boolean; panelRef: (node: HTMLElement | null) => void }) => (
  <section id="projekte" className="pv-plat" aria-labelledby="pm-projects-title">
    <div className="pm-wrap pv-plat__head">
      <Reveal>
        <h2 id="pm-projects-title" className="pm-h2">Gebaut, betrieben, überprüfbar.</h2>
        <p className="pm-body">
          Was wir entwickeln können, zeigen unsere eigenen Projekte am besten. RankScout und TierTarif sind zwei davon: von uns
          entwickelt, online und im laufenden Betrieb.
        </p>
        <Link className="pm-textlink" to="/projekte">Alle Referenzen im Detail <ArrowRight size={16} aria-hidden="true" /></Link>
      </Reveal>
    </div>

    <article id={`projekt-${RANK.id}`} className="pv-pan pv-pan--rank" ref={panelRef} aria-labelledby="pv-rank-title">
      <Reveal className="pv-pan__text">
        <h3 id="pv-rank-title">{RANK.name}</h3>
        <p className="pv-pan__kind">{RANK.kind}</p>
        <p className="pv-pan__lead">{RANK.problem}</p>
        <ProjectFacts project={RANK} />
        <div className="pv-pan__links">
          <a className="pm-btn" href="#kontakt" onClick={() => requestInterest("Plattform oder Portal")}>Ähnliches Projekt besprechen</a>
          <a className="pv-site" href={RANK.href} target="_blank" rel="noopener noreferrer">{RANK.host} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </Reveal>
      {docking ? (
        <div className="pv-pan__stage" role="img" aria-label={`Ansicht von ${RANK.name}`}><i className="pv-pan__dock" /></div>
      ) : (
        <StageWindow view={RANK} light="110, 160, 255" />
      )}
    </article>

    <article id={`projekt-${TIER.id}`} className="pv-pan pv-pan--tier" aria-labelledby="pv-tier-title">
      <Reveal className="pv-pan__text">
        <h3 id="pv-tier-title">{TIER.name}</h3>
        <p className="pv-pan__kind">{TIER.kind}</p>
        <p className="pv-pan__lead">{TIER.problem}</p>
        <ProjectFacts project={TIER} />
        <div className="pv-pan__links">
          <a className="pm-btn" href={TIER.href} target="_blank" rel="noopener noreferrer">{TIER.host} ansehen <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </Reveal>
      <StageWindow view={TIER} light="255, 214, 170" />
    </article>

    <Portfolio />
  </section>
));
Platforms.displayName = "Platforms";
