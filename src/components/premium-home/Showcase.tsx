import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Film as FilmIcon, Image as ImageIcon, ImagePlay, Type } from "lucide-react";
import { Depth, Reveal, Tilt } from "./motion";
import { Clip, MediaToggle, prefersLiteMedia, useAutoPlay, useMediaChoice, useMinWidth, useOnScreen, usePooledVideo } from "./media";
import { requestInterest } from "./AppShell";
import { AI_NOTE, CREATORS, WORLDS, type Scene } from "./content";

// Alle Szenen aller Creator, reihum gemischt, damit im Ring nie zwei Bilder derselben Figur nebeneinanderstehen.
type RingItem = { id: string; thumb: string; name: string; clip?: string };
const RING: RingItem[] = (() => {
  const lists = CREATORS.map((creator) => creator.scenes.map((scene: Scene): RingItem => ({ id: `${creator.id}-${scene.id}`, thumb: scene.thumb, name: creator.name, clip: scene.ring })));
  const longest = Math.max(...lists.map((list) => list.length));
  return Array.from({ length: longest }, (_, row) => lists.flatMap((list) => (list[row] ? [list[row]] : []))).flat();
})();

// Eine Umdrehung des Rings mit 16 Karten. Die Dauer geht als --pv-ring-turn an die Spur (pv-ring-spin in premium-v5.css).
const RING_TURN_MS = 70000;

// Eine Karte im Ring: Standbild, Name der Figur und, bei Videoszenen, eine sehr kleine Fassung des Videos (240 × 426). Das
// Video wird erst eingehängt, wenn die Karte zum ersten Mal vorn steht, und läuft nur, solange sie vorn ist.
const RingCard = ({ item, angle, live }: { item: RingItem; angle: number; live: boolean }) => {
  const host = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (live) setSeen(true);
  }, [live]);
  const [video, attached] = usePooledVideo(host, seen ? item.clip : null);
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    node.loop = true;
    node.preload = "auto";
  }, [video, attached]);
  useAutoPlay(video, attached && live, attached, true);
  return (
    <span className="pv-ring__card" style={{ "--pv-ring-a": `${angle.toFixed(3)}deg` } as CSSProperties}>
      <img loading="lazy" src={item.thumb} alt="" width={240} height={427} decoding="async" />
      <span className="pv-ring__media" ref={host} />
      <span className="pv-ring__name">{item.name}</span>
    </span>
  );
};

/**
 * Bilderring: alle Szenen der Galerie auf einem Zylinder, der sich langsam dreht. Die Drehung ist reines CSS (eine Drehung
 * der ganzen Spur) und läuft nur, solange der Ring im Bild ist; bei reduzierter Bewegung steht er. Die Karten, die gerade
 * vorn stehen, spielen ihr Video, höchstens drei zugleich und in einer sehr kleinen Fassung. Er zeigt nichts Neues, sondern
 * dieselben Szenen noch einmal als Ganzes, deshalb ist er für Vorleseprogramme ausgeblendet und nur der Text darunter zählt.
 * Am Rechner steht jede Szene zweimal im Ring: doppelter Umfang und doppelter Radius bei gleicher Kartengröße. So wird aus
 * dem engen Zylinder ein flacher, breiter Bogen über die ganze Seite. Die beiden Fassungen einer Szene stehen sich gegenüber,
 * vorn ist nie dieselbe Szene zweimal zu sehen. Die Drehung dauert dort doppelt so lang, die Karten ziehen also gleich schnell.
 */
export const SceneRing = () => {
  const reduce = useReducedMotion();
  const [lite] = useState(prefersLiteMedia);
  const choice = useMediaChoice();
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.05, "160px 0px");
  const track = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const wide = useMinWidth(1024);
  const cards = useMemo(() => (wide ? [...RING, ...RING] : RING), [wide]);
  const count = cards.length;
  const turnMs = RING_TURN_MS * (wide ? 2 : 1);
  const spacing = 1 / (2 * Math.tan(Math.PI / count));
  const playable = onScreen && (choice ?? (!reduce && !lite));

  // Welche Karte vorn steht, folgt aus dem Stand der Drehung.
  useEffect(() => {
    if (!playable) return;
    const read = () => {
      const animation = track.current?.getAnimations?.()[0];
      const time = Number(animation?.currentTime ?? 0);
      const turn = Number.isFinite(time) ? (time % turnMs) / turnMs : 0;
      setFront(Math.round(turn * count) % count);
    };
    read();
    const timer = window.setInterval(read, 500);
    return () => window.clearInterval(timer);
  }, [playable, count, turnMs]);

  return (
    <div className={`pv-ring${wide ? " pv-ring--wide" : ""}${onScreen ? " is-live" : ""}`} ref={ref}>
      <div className="pv-ring__scene" aria-hidden="true">
        <div className="pv-ring__track" ref={track} style={{ "--pv-ring-k": spacing.toFixed(4), "--pv-ring-turn": `${turnMs / 1000}s` } as CSSProperties}>
          {cards.map((item, position) => {
            const away = Math.abs(position - front);
            return <RingCard key={`${item.id}-${position}`} item={item} angle={(360 / count) * position} live={playable && Math.min(away, count - away) <= 1} />;
          })}
        </div>
      </div>
      <p className="pv-ring__line">{`${CREATORS.length} Creator, ${RING.length} Szenen, ein Studio.`}</p>
      <p className="pm-caption pv-ring__note">Alles in diesem Ring ist in Creator Studio entstanden.</p>
    </div>
  );
};

/**
 * Figuren und ihre Szenen, gemeinsam für die Galerie der Produktseite und die Ergebnisse auf der Startseite. Videos laufen stumm und
 * schalten am Ende zur nächsten Szene weiter, Bilder nach ein paar Sekunden. Wer selbst eine Szene wählt, hält das Weiterschalten an.
 */
const useScenes = () => {
  const reduce = useReducedMotion();
  const [who, setWho] = useState(0);
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [direction, setDirection] = useState(1);
  const [stageRef, onScreen] = useOnScreen<HTMLDivElement>(0.4);

  const creator = CREATORS[who];
  const scenes = creator.scenes;
  const total = scenes.length;
  const current = scenes[index % total];
  const next = () => {
    setDirection(1);
    setIndex((value) => (value + 1) % total);
  };
  const paused = useMediaChoice() === false;
  // Ein Clip, der gerade ausgeblendet wird, kann sein Ende noch melden: Weitergeschaltet wird nur, wenn die Szene, die
  // zu Ende ging, noch die gezeigte ist. Sonst würde nach einem Wechsel eine Szene übersprungen.
  const shown = useRef("");
  shown.current = `${creator.id}:${current.id}`;
  const endedOn = (key: string) => () => {
    if (shown.current === key) next();
  };

  // Bilder bleiben fünf Sekunden stehen, Videos melden ihr Ende selbst (auch wenn der Browser sie nicht anlaufen lässt, siehe Clip).
  useEffect(() => {
    if (!auto || !onScreen || reduce || paused || current.kind !== "bild") return;
    const timer = window.setTimeout(next, 5000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, onScreen, reduce, paused, current.id]);

  const pickCreator = (value: number) => {
    setDirection(value < who ? -1 : 1);
    setWho(value);
    setIndex(0);
    setAuto(true);
  };
  const pickScene = (value: number, towards = value < index % total ? -1 : 1) => {
    setDirection(towards);
    setAuto(false);
    setIndex(value);
  };
  const step = (delta: number) => pickScene((index + delta + total) % total, delta);

  return { reduce, who, creator, scenes, index, total, current, auto, direction, stageRef, onScreen, endedOn, pickCreator, pickScene, step };
};
type Scenes = ReturnType<typeof useScenes>;

const CreatorTabs = ({ who, pickCreator }: Scenes) => {
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  // Tab-Muster: Pfeiltasten, Pos1 und Ende wechseln den Creator und nehmen den Fokus mit; nur der gewählte Tab steht in der Tab-Reihenfolge.
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, position: number) => {
    const last = CREATORS.length - 1;
    const target = event.key === "ArrowRight" || event.key === "ArrowDown" ? (position === last ? 0 : position + 1) : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (position === 0 ? last : position - 1) : event.key === "Home" ? 0 : event.key === "End" ? last : -1;
    if (target < 0) return;
    event.preventDefault();
    pickCreator(target);
    tabs.current[target]?.focus();
  };
  return (
    <div className="pv-gal__who" role="tablist" aria-label="Creator wählen">
      {CREATORS.map((item, position) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          id={`pv-gal-tab-${item.id}`}
          aria-selected={position === who}
          aria-controls="pv-gal-panel"
          tabIndex={position === who ? 0 : -1}
          ref={(node) => { tabs.current[position] = node; }}
          onKeyDown={(event) => onTabKey(event, position)}
          className={`pv-who${position === who ? " is-active" : ""}`}
          onClick={() => pickCreator(position)}
        >
          <img loading="lazy" src={item.avatar} alt="" width={96} height={96} decoding="async" />
          <span>
            <strong>{item.name}</strong>
            <em>{item.line}</em>
          </span>
        </button>
      ))}
    </div>
  );
};

// Die Karte kommt aus der Richtung, in die geblättert wird, und geht zur anderen Seite hinaus.
const CARD_MOVES = {
  enter: (direction: number) => ({ opacity: 0, scale: 0.9, x: 56 * direction, rotateY: -16 * direction }),
  shown: { opacity: 1, scale: 1, x: 0, rotateY: 0 },
  leave: (direction: number) => ({ opacity: 0, scale: 1.05, x: -48 * direction, rotateY: 10 * direction }),
};

/**
 * Szenen einer Figur als Kartenstapel im Raum: Die nächsten liegen wirklich hinter der Karte und verschieben sich beim Neigen gegen
 * sie. Die Karte lässt sich mit dem Finger (oder der Maus) nach links und rechts wischen; die Pfeile tun dasselbe.
 */
const SceneStack = ({ reduce, creator, scenes, index, total, current, auto, direction, stageRef, onScreen, endedOn, step, tilt }: Scenes & { tilt: number }) => {
  // Wischen: weit genug oder schnell genug gezogen, blättert die Karte; sonst federt sie zurück.
  const onSwipe = (_event: unknown, info: PanInfo) => {
    if (info.offset.x < -56 || info.velocity.x < -420) step(1);
    else if (info.offset.x > 56 || info.velocity.x > 420) step(-1);
  };
  return (
    <div className={`pv-gal__stage${onScreen ? " is-onscreen" : ""}`} ref={stageRef}>
      <Tilt className="pv-gal__deck" max={tilt}>
        <span className="pv-gal__ghost pv-gal__ghost--2" aria-hidden="true">
          <img loading="lazy" src={scenes[(index + 2) % total].poster} alt="" decoding="async" />
        </span>
        <span className="pv-gal__ghost pv-gal__ghost--1" aria-hidden="true">
          <img loading="lazy" src={scenes[(index + 1) % total].poster} alt="" decoding="async" />
        </span>
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.figure
            key={`${creator.id}-${current.id}`}
            className="pv-gal__card"
            style={{ transformPerspective: 1200 }}
            custom={direction}
            variants={CARD_MOVES}
            initial={reduce ? false : "enter"}
            animate="shown"
            exit={reduce ? undefined : "leave"}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            drag={total > 1 ? "x" : false}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.55}
            dragSnapToOrigin
            onDragEnd={onSwipe}
          >
            {current.kind === "video" ? (
              <Clip src={current.src} poster={current.poster} label={`${creator.name}: ${current.title}`} loop={!auto} onEnded={auto ? endedOn(`${creator.id}:${current.id}`) : undefined} />
            ) : (
              <div className="pv-clip"><img loading="lazy" src={current.src} alt={`${creator.name}: ${current.title}`} decoding="async" draggable={false} /></div>
            )}
            <figcaption>
              <span>{current.kind === "video" ? <FilmIcon size={12} aria-hidden="true" /> : <ImageIcon size={12} aria-hidden="true" />}{current.kind === "video" ? "Video" : "Bild"}</span>
              <strong>{current.title}</strong>
              <em>{`${(index % total) + 1} / ${total}`}</em>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </Tilt>
      <MediaToggle className="pv-media-toggle--stage" />
      <div className="pv-gal__nav">
        <button type="button" onClick={() => step(-1)} aria-label="Vorige Szene"><ArrowLeft size={18} aria-hidden="true" /></button>
        <button type="button" onClick={() => step(1)} aria-label="Nächste Szene"><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  );
};

const SceneThumbs = ({ creator, scenes, index, total, pickScene }: Scenes) => (
  <ul className="pv-gal__thumbs" aria-label={`Szenen von ${creator.name}`}>
    {scenes.map((item, position) => (
      <li key={item.id}>
        <button
          type="button"
          className={position === index % total ? "is-active" : undefined}
          aria-pressed={position === index % total}
          aria-label={`${item.title} (${item.kind === "video" ? "Video" : "Bild"})`}
          onClick={() => pickScene(position)}
        >
          <img loading="lazy" src={item.thumb} alt="" width={160} height={284} decoding="async" />
          {item.kind === "video" ? <i aria-hidden="true"><FilmIcon size={11} /></i> : null}
        </button>
      </li>
    ))}
  </ul>
);

const FIGURES_TITLE = "Vier Figuren. Jede bleibt wiedererkennbar.";
const FREE_TITLE = "Ein Satz reicht für eine ganze Szene.";

/** Creator-Galerie der Produktseite: Figur wählen, Kartenstapel, alle Szenen zum Anklicken und darunter der Bilderring. */
export const CreatorGallery = () => {
  const gallery = useScenes();
  const { reduce, creator, total } = gallery;
  return (
    <section id="creator" className="pm-section pv-gal" aria-labelledby="pv-gal-title">
      <div className="pv-gal__bg" aria-hidden="true" />
      <div className="pm-wrap">
        <div className="pv-head">
          <Reveal>
            <p className="pm-kicker">Echte Beispiele aus unserem Studio</p>
            <h2 id="pv-gal-title" className="pm-h2">{FIGURES_TITLE}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="pm-body">
              Maria, Laura, Maya und Leon sind KI-Figuren aus unserem eigenen Studio. Jede Szene ist aus denselben Referenzbildern
              entstanden: anderer Ort, andere Kleidung, anderes Licht, dasselbe Gesicht.
            </p>
          </Reveal>
        </div>

        <CreatorTabs {...gallery} />

        <div className="pv-gal__grid" role="tabpanel" id="pv-gal-panel" aria-labelledby={`pv-gal-tab-${creator.id}`}>
          <Depth className="pv-gal__stage-wrap">
            <SceneStack {...gallery} tilt={10} />
          </Depth>

          <div className="pv-gal__side">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={creator.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="pm-label">{creator.line}</p>
                <h3 className="pv-gal__name">{creator.name}</h3>
                <p className="pm-body">{creator.about}</p>
                <SceneThumbs {...gallery} />
                <p className="pv-gal__fact">{`${total} Szenen, alle aus denselben Referenzbildern entstanden.`}</p>
              </motion.div>
            </AnimatePresence>
            <a className="pm-btn" href="#kontakt" onClick={() => requestInterest("Creator Studio: Pilotzugang")}>
              Pilotzugang anfragen <ArrowRight size={18} aria-hidden="true" />
            </a>
            <p className="pm-caption">{AI_NOTE}</p>
          </div>
        </div>
      </div>
      <SceneRing />
    </section>
  );
};

// Tippt einen Text Zeichen für Zeichen, wenn er wechselt.
const useTyped = (text: string, enabled: boolean) => {
  const [count, setCount] = useState(enabled ? 0 : text.length);
  useEffect(() => {
    if (!enabled) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let value = 0;
    const timer = window.setInterval(() => {
      value += 2;
      setCount(value);
      if (value >= text.length) window.clearInterval(timer);
    }, 22);
    return () => window.clearInterval(timer);
  }, [text, enabled]);
  return text.slice(0, count);
};

const WORLD_FACTS = [
  { icon: Type, title: "Aus einem Satz", text: "Du beschreibst, was zu sehen sein soll. Das Studio erzeugt daraus ein Video im Quer- oder Hochformat, auf Wunsch auch ein einzelnes Bild." },
  { icon: ImagePlay, title: "Oder aus einem Bild", text: "Ein eigenes Bild oder eines aus deiner Bibliothek dient als Startbild für das Video." },
  { icon: FilmIcon, title: "Weiterverwenden", text: "Freie Videos liegen in derselben Bibliothek. Du mischst sie mit Creator-Clips, und das Studio schneidet daraus ein fertiges Video." },
] as const;

/** Fünf freie Videos, die aus je einem Satz entstanden sind. Am Ende eines Videos geht es von selbst zum nächsten, bis jemand wählt. */
const useWorlds = () => {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const world = WORLDS[active];
  // Wie in der Galerie: Nur der Film, der gerade gezeigt wird, schaltet an seinem Ende weiter.
  const shown = useRef("");
  shown.current = world.id;
  const endedOn = (key: string) => () => {
    if (shown.current === key) setActive((value) => (value + 1) % WORLDS.length);
  };
  const pick = (index: number) => {
    setAuto(false);
    setActive(index);
  };
  return { active, auto, world, endedOn, pick };
};
type Worlds = ReturnType<typeof useWorlds>;

const WorldFilm = ({ world, auto, endedOn, zoom = false }: Worlds & { zoom?: boolean }) => {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={world.id}
        className="pv-world__film"
        initial={reduce ? false : zoom ? { opacity: 0, scale: 1.06 } : { opacity: 0 }}
        animate={zoom ? { opacity: 1, scale: 1 } : { opacity: 1 }}
        exit={reduce ? undefined : { opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.2, 0, 0, 1] }}
      >
        <Clip src={world.src} small={world.small} poster={world.poster} label={world.title} loop={!auto} onEnded={auto ? endedOn(world.id) : undefined} />
      </motion.div>
    </AnimatePresence>
  );
};

const WorldTabs = ({ active, pick }: Worlds) => (
  <ul className="pv-world__tabs" aria-label="Freie Videos">
    {WORLDS.map((item, index) => (
      <li key={item.id}>
        <button type="button" className={index === active ? "is-active" : undefined} aria-pressed={index === active} onClick={() => pick(index)}>
          <img loading="lazy" src={item.thumb} alt="" width={320} height={180} decoding="async" />
          <span className="pv-more">{item.title}</span>
          <span className="pv-less" aria-hidden="true">{item.short}</span>
        </button>
      </li>
    ))}
  </ul>
);

/** Freie Videos auf der Produktseite. Die Bühne zeigt den Satz, tippt ihn beim Wechsel neu und spielt das Video dazu. */
export const FreeWorlds = () => {
  const reduce = useReducedMotion();
  const worlds = useWorlds();
  const { world } = worlds;
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.35);
  const typed = useTyped(world.prompt, onScreen && !reduce);

  return (
    <section id="welten" className="pm-section pv-worlds" aria-labelledby="pv-worlds-title">
      <div className="pv-worlds__bg" aria-hidden="true" />
      <div className="pm-wrap">
        <div className="pv-head">
          <Reveal>
            <p className="pm-kicker">Freie Videos ohne Creator</p>
            <h2 id="pv-worlds-title" className="pm-h2">{FREE_TITLE}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="pm-body">
              Nicht jeder Inhalt braucht eine Figur. Du beschreibst eine Landschaft oder eine Filmszene, und Creator Studio
              erzeugt daraus ein Video. Diese fünf Clips sind auf diesem Weg entstanden.
            </p>
          </Reveal>
        </div>

        <Depth className="pv-world">
          <Tilt className="pv-tilt--stage" max={3}>
          <div className="pv-world__stage" ref={ref}>
            <WorldFilm {...worlds} zoom />
            <span className="pv-world__shade" aria-hidden="true" />
            <MediaToggle className="pv-media-toggle--world" />
            <div className="pv-world__prompt">
              <span>Beschreibung</span>
              <p aria-hidden="true">{typed}<i /></p>
              <p className="pm-sr">{world.prompt}</p>
            </div>
            <p className="pv-world__title">{world.title}</p>
          </div>
          </Tilt>
          <WorldTabs {...worlds} />
        </Depth>

        <ul className="pv-facts">
          {WORLD_FACTS.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <li key={fact.title}>
                <Reveal delay={index * 0.07} className="pv-fact">
                  <span aria-hidden="true"><Icon size={18} strokeWidth={1.7} /></span>
                  <h3>{fact.title}</h3>
                  <p>{fact.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <p className="pm-caption">KI-generiert in Creator Studio mit MiniMax H3 (Text zu Video). Die Beschreibungen sind sinngemäß aus dem Englischen übersetzt.</p>
      </div>
    </section>
  );
};

/* ───── Startseite: Figuren und freie Videos in einer Fläche, zum Umschalten ───── */

const Figures = () => {
  const gallery = useScenes();
  const { creator } = gallery;
  return (
    <>
      <div className="pv-res__pick">
        <CreatorTabs {...gallery} />
        <p className="pv-res__text">{creator.about}</p>
      </div>
      <div className="pv-res__stage pv-res__stage--stack" role="tabpanel" id="pv-gal-panel" aria-labelledby={`pv-gal-tab-${creator.id}`}>
        <SceneStack {...gallery} tilt={5} />
        <SceneThumbs {...gallery} />
      </div>
    </>
  );
};

const Worlds = () => {
  const worlds = useWorlds();
  const { world } = worlds;
  return (
    <>
      <div className="pv-res__pick">
        <WorldTabs {...worlds} />
        <p className="pv-res__text"><strong>Beschreibung</strong> {world.prompt}</p>
      </div>
      <div className="pv-res__stage">
        <div className="pv-world__stage">
          <WorldFilm {...worlds} />
          <MediaToggle className="pv-media-toggle--world" />
        </div>
      </div>
    </>
  );
};

// anchor: Verweise auf /#creator und /#welten führen hierher und zeigen gleich die passende Ansicht.
const RESULTS = [
  { anchor: "creator", tab: "KI-Figuren", title: FIGURES_TITLE, text: "Jede Szene ist aus denselben Referenzbildern entstanden: anderer Ort, andere Kleidung, dasselbe Gesicht.", View: Figures },
  { anchor: "welten", tab: "Freie Videos", title: FREE_TITLE, text: "Du beschreibst, was zu sehen sein soll, und bekommst das Video dazu, ganz ohne Figur. Wenn du nur ein Bild brauchst, geht das auch.", View: Worlds },
] as const;

export const StudioResults = () => {
  const { hash } = useLocation();
  const [pick, setPick] = useState(() => (hash === "#welten" ? 1 : 0));
  useEffect(() => {
    const index = RESULTS.findIndex((item) => hash === `#${item.anchor}`);
    if (index >= 0) setPick(index);
  }, [hash]);
  const { title, text, View } = RESULTS[pick];

  return (
    <div className="pv-res" role="group" aria-labelledby="pv-res-title">
      {RESULTS.map((item) => <i key={item.anchor} id={item.anchor} className="pv-res__mark" />)}
      <Reveal className="pv-res__head">
        <div>
          <h3 id="pv-res-title">{title}</h3>
          <p>{text}</p>
        </div>
        <div className="pv-run__tabs" role="group" aria-label="Ergebnisse wählen">
          {RESULTS.map((item, index) => (
            <button key={item.anchor} type="button" aria-pressed={index === pick} onClick={() => setPick(index)}>{item.tab}</button>
          ))}
        </div>
      </Reveal>
      <div className="pv-res__grid"><View /></div>
      <p className="pm-caption">{AI_NOTE} Die Beschreibungen der freien Videos sind sinngemäß aus dem Englischen übersetzt.</p>
    </div>
  );
};
