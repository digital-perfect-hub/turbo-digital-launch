import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Download, Mic, Music2, Scissors } from "lucide-react";
import { Depth, Reveal } from "./motion";
import { Clip, useImagesAhead, useOnScreen } from "./media";
import { CREATORS, MARIA_NEAR, MARIA_REFS, PRODUCTION, STEPS, WORLDS } from "./content";

// „So funktioniert's“: die sieben Schritte im Studio. Links die Schritte, rechts ein nachgebautes Studio-Fenster,
// das zu jedem Schritt zeigt, was man dort tut. Die Fenster sind vereinfachte Nachbauten mit echten Ergebnissen.

const pad = (value: number) => String(value).padStart(2, "0");
const maria = CREATORS[0];
const gipfel = maria.scenes.find((item) => item.id === "maria-gipfel") ?? maria.scenes[0];

const Window = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="pv-win">
    <div className="pv-win__bar" aria-hidden="true">
      <i /><i /><i />
      <span>Creator Studio</span>
      <b>{title}</b>
    </div>
    <div className="pv-win__body">{children}</div>
  </div>
);

const Chip = ({ children }: { children: ReactNode }) => <span className="pv-chip">{children}</span>;

// 1: Marias fünf Referenzbilder, so wie sie im Studio bestätigt sind.
const DemoCreator = () => (
  <Window title="Creator">
    <div className="pv-d-refs">
      {MARIA_REFS.map((view) => (
        <figure key={view.id} className={view.id === "haupt" ? "is-main" : undefined}>
          <img loading="lazy" src={view.src} alt={`Maria Noelle, ${view.label}`} decoding="async" />
          <figcaption>{view.label}</figcaption>
        </figure>
      ))}
      <p><strong>Maria Noelle</strong> braunes, welliges Haar, blaue Augen, Sommersprossen</p>
    </div>
  </Window>
);

// 2: links die Vorlage und die Beschreibung, rechts neue Szenen mit demselben Gesicht. Umrandet ist die Szene zur Beschreibung.
const DemoImages = () => (
  <Window title="Bilder">
    <div className="pv-d-same">
      <figure><img loading="lazy" src={MARIA_REFS[0].src} alt="Hauptbild von Maria Noelle" decoding="async" /><figcaption>Vorlage</figcaption></figure>
      <div className="pv-d-prompt"><span>Beschreibung</span><p>Maria auf einem Gipfel über den Wolken, olivgrüne Jacke, Morgenlicht</p></div>
      <ArrowRight size={24} aria-hidden="true" />
      <ul>
        {MARIA_NEAR.map((item) => (
          <li key={item.id} className={item.id === "gipfel" ? "is-now" : undefined}><img loading="lazy" src={item.src} alt={`Maria Noelle: ${item.label}`} decoding="async" /><span>{item.label}</span></li>
        ))}
      </ul>
    </div>
  </Window>
);

// 3: Das Standbild ist das erste Bild des Videos daneben.
const DemoVideo = () => (
  <Window title="Creator-Video">
    <div className="pv-d-i2v">
      <figure><img loading="lazy" src={gipfel.poster} alt="Maria auf dem Gipfel, Standbild" decoding="async" /><figcaption>Bild</figcaption></figure>
      <ArrowRight size={24} aria-hidden="true" />
      <figure><Clip src={gipfel.src} poster={gipfel.poster} label="Maria auf dem Gipfel, als Video" /><figcaption>Video</figcaption></figure>
    </div>
    <div className="pv-d-row">
      <Chip>Länge und Format wählbar</Chip>
      <Chip>Preis vor dem Start</Chip>
    </div>
  </Window>
);

// 4: ein Satz, ein Film, keine Person.
const DemoFree = () => (
  <Window title="Freies Video">
    <div className="pv-d-prompt"><span>Beschreibung</span><p>{WORLDS[0].prompt}</p></div>
    <div className="pv-d-wide"><Clip src={WORLDS[0].small} poster={WORLDS[0].poster} label={WORLDS[0].title} /></div>
    <div className="pv-d-row">
      <Chip>Text zu Video</Chip>
      <Chip>Querformat 16:9</Chip>
      <Chip>8 s</Chip>
    </div>
  </Window>
);

// 5: die Szenenliste einer Produktion, Creator-Szenen und freie Szenen gemischt.
const DemoScenes = () => (
  <Window title="Produktion">
    <p className="pv-d-line"><strong>{PRODUCTION.title}</strong> vier Szenen, Hochformat 9:16</p>
    <ol className="pv-d-scenes">
      {PRODUCTION.scenes.map((item, index) => (
        <li key={item.id}>
          <img loading="lazy" src={item.thumb} alt="" decoding="async" />
          <div>
            <b>{`${index + 1}. ${item.title}`}</b>
            <span>{item.kind}</span>
          </div>
          <em><Check size={14} aria-hidden="true" /> Clip fertig</em>
        </li>
      ))}
    </ol>
  </Window>
);

// 6 und 7: dieselbe Produktion. Das Video hat die Schnittfunktion des Studios aus den vier Clips gemacht, je drei Sekunden.
const CLIP_SECONDS = PRODUCTION.seconds / PRODUCTION.scenes.length;

const DemoCut = () => {
  const [now, setNow] = useState(0);
  return (
    <Window title="Schnitt">
      <div className="pv-d-cut">
        <ol aria-label="Vier Clips">
          {PRODUCTION.scenes.map((item, index) => (
            <li key={item.id} className={index === now ? "is-now" : undefined}>
              <img loading="lazy" src={item.thumb} alt={item.title} decoding="async" />
              <span>{index + 1}</span>
            </li>
          ))}
        </ol>
        <ArrowRight size={24} aria-hidden="true" />
        <figure>
          <Clip src={PRODUCTION.film} poster={PRODUCTION.poster} label="Fertiges Video aus vier Clips" onTime={(seconds) => setNow(Math.min(PRODUCTION.scenes.length - 1, Math.floor(seconds / CLIP_SECONDS)))} />
          <figcaption>Fertiges Video</figcaption>
        </figure>
      </div>
      <div className="pv-d-row">
        <Chip><Scissors size={13} aria-hidden="true" /> Automatisch geschnitten</Chip>
        <Chip><Mic size={13} aria-hidden="true" /> Stimme der Figur</Chip>
        <Chip><Music2 size={13} aria-hidden="true" /> Eigene Musik</Chip>
      </div>
    </Window>
  );
};

const DemoEdit = () => {
  const [seconds, setSeconds] = useState(0);
  return (
    <Window title="Editor">
      <div className="pv-d-edit">
        <figure><Clip src={PRODUCTION.film} poster={PRODUCTION.poster} label="Vorschau im Editor" onTime={setSeconds} /></figure>
        <ul aria-label="Werkzeuge">
          {["Kürzen", "Teilen", "Ordnen", "Musik unterlegen"].map((tool) => <li key={tool}>{tool}</li>)}
          <li className="is-main"><Download size={15} aria-hidden="true" /> Als MP4 exportieren</li>
        </ul>
      </div>
      <div className="pv-d-timeline" aria-hidden="true" style={{ "--at": seconds / PRODUCTION.seconds } as CSSProperties}>
        <div className="pv-d-track">
          {PRODUCTION.scenes.map((item) => <span key={item.id} style={{ backgroundImage: `url(${item.thumb})` }} />)}
        </div>
        <div className="pv-d-track pv-d-track--voice"><span><Mic size={12} /> Stimme</span></div>
        <div className="pv-d-track pv-d-track--music"><span><Music2 size={12} /> Musik</span></div>
        <i className="pv-d-playhead" />
      </div>
    </Window>
  );
};

const DEMOS: Record<(typeof STEPS)[number]["key"], () => JSX.Element> = {
  creator: DemoCreator,
  bilder: DemoImages,
  videos: DemoVideo,
  frei: DemoFree,
  szenen: DemoScenes,
  autoschnitt: DemoCut,
  editor: DemoEdit,
};
// Die Bilder der Schritte 2 bis 7, damit sie beim ersten Öffnen schon da sind.
const LATER = [...MARIA_NEAR.map((item) => item.src), gipfel.poster, WORLDS[0].poster, ...PRODUCTION.scenes.map((item) => item.thumb), PRODUCTION.poster];
// So lange bleibt eine Vorführung stehen, bevor die nächste kommt. Das fertige Video soll einmal ganz zu sehen sein.
const holdOf = (key: string) => (key === "autoschnitt" ? 13000 : 6500);

/**
 * Die sieben Vorführungen: links die Schritte, rechts das Studio-Fenster dazu. Sie schalten von selbst weiter, bis jemand einen
 * Schritt wählt. Auf der Startseite (`calm`) laufen sie einmal durch, bleiben dann stehen und wechseln nur mit einer Überblendung.
 */
export const StudioDemo = ({ calm = false }: { calm?: boolean }) => {
  const reduce = useReducedMotion();
  // Weiterschalten nur, solange die Vorführung zu sehen ist: sonst verschiebt sich die Seite, während man weiter unten liest.
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(calm ? 0.55 : 0.12, "0px 0px -12% 0px");
  useImagesAhead(onScreen, LATER);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const running = onScreen && auto && !reduce;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      const last = active === STEPS.length - 1;
      if (last && calm) setAuto(false);
      setActive(last ? 0 : active + 1);
    }, holdOf(STEPS[active].key));
    return () => window.clearTimeout(timer);
  }, [running, active, calm]);

  const pick = (index: number) => {
    setAuto(false);
    setActive(index);
  };

  const step = STEPS[active];
  const Demo = DEMOS[step.key];
  const Enter = calm ? Reveal : Depth;

  return (
    <div className="pv-steps__grid" ref={ref}>
      <ol className="pv-steps__list">
        {STEPS.map((item, index) => (
          <li key={item.key}>
            <button
              type="button"
              className={`pv-step${index === active ? " is-active" : ""}`}
              aria-current={index === active ? "step" : undefined}
              onClick={() => pick(index)}
            >
              <span className="pv-step__no">{pad(index + 1)}</span>
              <span className="pv-step__body">
                <strong>{item.title}</strong>
                <span className="pv-step__tab">{item.tab}</span>
                <span className="pv-step__text">{item.text}</span>
              </span>
              {index === active && running ? <i className="pv-step__timer" key={`t-${active}`} style={{ animationDuration: `${holdOf(item.key)}ms` }} aria-hidden="true" /> : null}
            </button>
          </li>
        ))}
      </ol>
      <Enter className="pv-steps__demo">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.key}
            initial={reduce ? false : calm ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={calm ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : calm ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: calm ? 0.28 : 0.35, ease: [0.2, 0, 0, 1] }}
          >
            <Demo />
          </motion.div>
        </AnimatePresence>
        <div className="pv-steps__current" aria-live="polite">
          <p className="pv-steps__count">{`Schritt ${active + 1} von ${STEPS.length}`}</p>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </div>
      </Enter>
    </div>
  );
};

export const STEPS_NOTE = "Die Oberfläche ist vereinfacht dargestellt. Bilder und Clips sind echte Ergebnisse aus Creator Studio, und geschnitten hat sie das Studio selbst.";

/** Eigener Abschnitt mit den Vorführungen, für die Seite „Creator Studio“. */
export const StudioSteps = ({ id }: { id: string }) => (
  <section id={id} className="pm-section pm-light pv-steps" aria-labelledby="pv-steps-title">
    <div className="pm-wrap">
      <div className="pv-head">
        <Reveal>
          <p className="pm-kicker">So funktioniert Creator Studio</p>
          <h2 id="pv-steps-title" className="pm-h2">Vom ersten Bild bis zum fertigen Video.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="pm-body">
            Creator Studio läuft im Browser. Du legst eine Figur an, erstellst mit ihr Bilder und Videos, mischst freie Szenen dazu und
            lässt daraus das fertige Video schneiden. Technische Vorkenntnisse sind nicht nötig.
          </p>
        </Reveal>
      </div>
      <StudioDemo />
      <p className="pm-caption">{STEPS_NOTE}</p>
    </div>
  </section>
);
