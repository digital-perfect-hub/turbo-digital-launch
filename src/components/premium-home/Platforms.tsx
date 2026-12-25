import { memo, useRef, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { requestInterest } from "./AppShell";
import { RankScoutPieces } from "./HeroSystems";
import { Depth, Reveal, Tilt } from "./motion";
import { PLATFORM_CARDS, STAGE_AREAS, STAGE_VIEWS, projectOf, systemShots } from "./content";

/**
 * Projektbühne: RankScout und TierTarif bekommen je einen eigenen Raum, darunter stehen die drei übrigen Plattformen. Zu
 * sehen sind Ansichten der echten Seiten. Am Rechner bringt das Scrollen das Fenster von RankScout aus dem Hero hierher
 * (siehe Hero.tsx); am Telefon und bei reduzierter Bewegung steht es schon hier.
 */

/** Fenster einer Plattform, mit denselben Teilen wie im Hero. Größe und Platz stehen im Stylesheet. */
export const Pane = ({ host, src, srcSet, sizes, light, className }: { host: string; src: string; srcSet?: string; sizes?: string; light?: string; className: string }) => (
  <span className={`pv-piece pv-piece--win ${className}`} style={light ? ({ "--warm": light } as CSSProperties) : undefined}>
    <span className="pv-sys__back" />
    <span className="pv-sys__face">
      <span className="pv-sys__bar"><i /><i /><i /><b>{host}</b></span>
      <span className="pv-sys__shot"><img src={src} srcSet={srcSet} sizes={sizes} alt="" width={1280} height={800} loading="lazy" decoding="async" draggable={false} /></span>
      <span className="pv-sys__light" />
    </span>
  </span>
);

const both = (id: Parameters<typeof systemShots>[0]) => {
  const { shot, shotSmall } = systemShots(id);
  return { src: shot, srcSet: `${shotSmall} 720w, ${shot} 1280w` };
};

/** Gruppe von Fenstern, die mit dem Scrollen aus der Tiefe an ihren Platz fährt. */
const Group = ({ label, children }: { label: string; children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 0.82"] });
  // Als Funktion, siehe copyFade in Hero.tsx.
  const come = useTransform(scrollYProgress, (value) => 1 - (1 - Math.min(1, value)) ** 2);
  return (
    <motion.div ref={ref} className="pv-pan__stage" role="img" aria-label={label} style={reduce ? undefined : ({ "--come": come } as Record<string, unknown>)}>
      {children}
    </motion.div>
  );
};

const Areas = ({ list }: { list: readonly string[] }) => (
  <ul className="pv-pan__areas" aria-label="Themen">
    {list.map((item) => <li key={item}>{item}</li>)}
  </ul>
);

export const Platforms = memo(({ docking, panelRef }: { docking: boolean; panelRef: (node: HTMLElement | null) => void }) => {
  const rankScout = projectOf("RankScout");
  const tierTarif = projectOf("TierTarif");
  return (
    <section id="projekte" className="pv-plat" aria-labelledby="pm-projects-title">
      <div className="pm-wrap pv-plat__head">
        <Reveal>
          <p className="pm-kicker">Eigene Plattformen</p>
          <h2 id="pm-projects-title" className="pm-h2">Gebaut, betrieben, überprüfbar.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">Plattformen, die wir selbst aufbauen und betreiben. Alle sind online, jede lässt sich ansehen und ausprobieren.</p>
          <Link className="pm-textlink" to="/projekte">Alle Referenzen im Detail <ArrowRight size={16} aria-hidden="true" /></Link>
        </Reveal>
      </div>

      <article className="pv-pan pv-pan--rank" ref={panelRef} aria-labelledby="pv-rank-title">
        <div className="pv-pan__bg" aria-hidden="true">
          <picture>
            <source media="(min-width: 900px)" srcSet={STAGE_VIEWS.space} />
            <img src={STAGE_VIEWS.spaceSmall} alt="" loading="lazy" decoding="async" />
          </picture>
        </div>
        <Reveal className="pv-pan__text">
          <p className="pv-pan__tag">Vergleichsportal</p>
          <h3 id="pv-rank-title">{rankScout.name}</h3>
          <p>{rankScout.text}</p>
          <Areas list={STAGE_AREAS.rankScout} />
          <div className="pv-pan__links">
            <a className="pm-btn" href="#kontakt" onClick={() => requestInterest("Individuelle Software")}>Ähnliches Projekt besprechen</a>
            <a className="pv-pan__site" href={rankScout.href} target="_blank" rel="noopener noreferrer">{rankScout.host} <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </Reveal>
        {docking ? (
          <div className="pv-pan__stage" role="img" aria-label={STAGE_VIEWS.rankScoutLabel}><i className="pv-pan__dock" /></div>
        ) : (
          <Group label={STAGE_VIEWS.rankScoutLabel}>
            <Pane className="pv-piece--rank" host={rankScout.host} src={STAGE_VIEWS.rankScout} srcSet={`${STAGE_VIEWS.rankScoutSmall} 720w, ${STAGE_VIEWS.rankScout} 1280w`} sizes="(min-width: 900px) 52vw, 84vw" light="110, 160, 255" />
            <RankScoutPieces />
          </Group>
        )}
      </article>

      <article className="pv-pan pv-pan--tier" aria-labelledby="pv-tier-title">
        <div className="pv-pan__bg" aria-hidden="true" />
        <Group label={STAGE_VIEWS.tierTarifLabel}>
          <Pane className="pv-piece--tier" host={tierTarif.host} {...both("tiertarif")} sizes="(min-width: 900px) 52vw, 82vw" light="255, 214, 170" />
          <Pane className="pv-piece--dog" host={tierTarif.host} src={STAGE_VIEWS.tierTarifDog} srcSet={`${STAGE_VIEWS.tierTarifDogSmall} 480w, ${STAGE_VIEWS.tierTarifDog} 880w`} sizes="(min-width: 900px) 30vw, 52vw" light="255, 214, 170" />
        </Group>
        <Reveal className="pv-pan__text">
          <p className="pv-pan__tag">Tierversicherungen</p>
          <h3 id="pv-tier-title">{tierTarif.name}</h3>
          <p>{tierTarif.text}</p>
          <Areas list={STAGE_AREAS.tierTarif} />
          <div className="pv-pan__links">
            <a className="pm-btn" href={tierTarif.href} target="_blank" rel="noopener noreferrer">{tierTarif.host} ansehen <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </Reveal>
      </article>

      <ul className="pv-row">
        {PLATFORM_CARDS.map((card, index) => {
          const project = projectOf(card.name);
          const inner = (
            <>
              <span className="pv-mini__scene" aria-hidden="true"><img src={card.scene} alt="" width={880} height={548} loading="lazy" decoding="async" /></span>
              <span className="pv-mini__room" aria-hidden="true">
                <Pane className="pv-piece--mini" host={project.host} {...both(card.id)} sizes="280px" light={card.light} />
              </span>
              <span className="pv-mini__text">
                <strong>{project.name}</strong>
                <span>{project.kind}</span>
              </span>
              <span className="pv-mini__go" aria-hidden="true">{project.href.startsWith("/") ? <ArrowRight size={18} /> : <ArrowUpRight size={18} />}</span>
            </>
          );
          return (
            <li key={project.name}>
              <Depth delay={index * 0.08}>
                <Tilt className="pv-tilt--card" max={6}>
                  {project.href.startsWith("/") ? (
                    <Link className="pv-mini" to={project.href}>{inner}</Link>
                  ) : (
                    <a className="pv-mini" href={project.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                  )}
                </Tilt>
              </Depth>
            </li>
          );
        })}
      </ul>
    </section>
  );
});
Platforms.displayName = "Platforms";
