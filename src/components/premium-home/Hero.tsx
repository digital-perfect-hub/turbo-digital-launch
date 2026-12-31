import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { HeroCopy } from "./HeroCopy";
import { HeroSystems, type Dock } from "./HeroSystems";
import { FilmStage, useMinWidth, type StageState } from "./media";
import { Platforms } from "./Platforms";
import { HERO_NOTE, HERO_OWN, HERO_TALL, HERO_WIDE } from "./content";
import { COOKIE_CONSENT_EVENT, readCookieConsent } from "@/lib/cookie-consent";

// Solange der Cookie-Hinweis auf eine Entscheidung wartet, trägt die Seite die Klasse dp-ask (index.html setzt sie schon im
// Ladebild): Auf kleinen Bildschirmen steht der Text des Einstiegs damit über dem Hinweis. An der Einwilligung ändert das nichts.
const useRoomForConsent = () =>
  useLayoutEffect(() => {
    const page = document.documentElement;
    const sync = () => void page.classList.toggle("dp-ask", readCookieConsent() === null);
    sync();
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
      window.removeEventListener("storage", sync);
      page.classList.remove("dp-ask");
    };
  }, []);

// Hero: Der Einstieg spricht für die Dachmarke. Dahinter läuft ein Film aus Creator Studio (am Rechner Querformat, am Telefon
// Hochformat), davor steht je Kapitel ein Fenster mit einer eigenen Plattform. Beim Scrollen läuft der Einstieg wie eine Seite nach
// oben weg, der Text blendet dabei aus. Mehr bewegt sich hier nicht: Am Rechner gehört dieser Moment dem Fenster von Creator Studio,
// das in die Projektbühne wandert. Es zieht über die Kapitelsteuerung hinweg, die deshalb vorher ausblendet.
const Hero = ({ wide, onStage }: { wide: boolean; onStage?: (state: StageState) => void }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Als Funktion, nicht als Wertepaare: Dafür nimmt framer-motion eine Zeitleiste des Browsers und misst sie über die ganze Seite
  // statt über den Einstieg, weil dessen Element beim Aufbau noch fehlt. Der Text blieb dadurch in Chrome fast voll sichtbar.
  // Auf niedrigen Bildschirmen ist der Einstieg höher als das Fenster: Dort beginnt das Ausblenden erst, wenn der Text ganz zu sehen war.
  const fade = (progress: number, over: number) => {
    const below = ref.current ? Math.max(0, 1 - window.innerHeight / ref.current.offsetHeight) : 0;
    return 1 - Math.min(1, Math.max(0, progress - below) / over);
  };
  const copyFade = useTransform(scrollYProgress, (progress) => fade(progress, 0.65));
  const hudFade = useTransform(scrollYProgress, (progress) => fade(progress, 0.12));
  const reel = wide ? HERO_WIDE : HERO_TALL;

  return (
    <section ref={ref} className="pv-hero" aria-labelledby="pm-h1">
      <div className="pv-hero__film">
        <FilmStage key={wide ? "wide" : "tall"} reel={reel} own={HERO_OWN} note={HERO_NOTE} fade={onStage ? hudFade : undefined} onStage={onStage}>
          {onStage ? undefined : (stage) => <HeroSystems films={reel.films} wide={wide} {...stage} />}
        </FilmStage>
      </div>
      <motion.div className="pm-wrap pv-hero__copy" style={reduce ? undefined : { opacity: copyFade }}>
        <HeroCopy />
      </motion.div>
    </section>
  );
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

/**
 * Übergang vom Einstieg zur Projektbühne, nur am Rechner: Die Fenster stehen in einem Raum, der beim Scrollen im Bild bleibt,
 * während die Seite darunter weiterläuft. Creator Studio kommt vor und landet in seiner Fläche der Projektbühne, die übrigen
 * Fenster ziehen sich zurück. Gemessen wird in Pixeln: Der Weg endet, sobald die Fläche ganz im Bild steht. Ist sie höher als der
 * Bildschirm, endet er, wenn sie oben unter der Navigation ankommt.
 *
 * Danach gehört das Fenster der Projektreihe: Sobald sie sich bewegt, steht dort dasselbe Fenster an derselben Stelle (`handed`)
 * und läuft mit seiner Fläche mit. Damit beide deckungsgleich sind, bekommt der Platz in der Fläche Blickpunkt und Tiefe des Raums
 * im selben Maßstab. Zurück geht es beim Hinaufscrollen, wenn die Reihe wieder bei Creator Studio steht. Blättert jemand, bevor das
 * Fenster angekommen ist, blenden beide kurz über (`soft`), statt zu springen.
 */
const UNDER_NAV = 100;

const useDock = (on: boolean) => {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<HTMLElement | null>(null);
  const [phase, setPhase] = useState<Dock["phase"]>(0);
  const [home, setHome] = useState(true);
  const [handed, setHanded] = useState(false);
  const [soft, setSoft] = useState(false);
  if (!home && !handed) {
    setHanded(true);
    setSoft(phase < 2);
  }
  if (home && handed && phase < 2) setHanded(false);
  if (soft && (phase === 2 || (phase === 0 && !handed))) setSoft(false);
  const { scrollY } = useScroll();
  const span = useMotionValue(0);
  const toX = useMotionValue(0);
  const toY = useMotionValue(0);
  const toScale = useMotionValue(1);
  const way = useTransform(() => (span.get() > 0 ? clamp01(scrollY.get() / span.get()) : 0));
  const x = useTransform(() => toX.get() * smooth(way.get()));
  const y = useTransform(() => toY.get() * smooth(way.get()));
  const scale = useTransform(() => 1 + (toScale.get() - 1) * smooth(way.get()));

  const settle = (value: number) => setPhase(value * span.get() < 48 ? 0 : value < 0.999 ? 1 : 2);
  useMotionValueEvent(way, "change", settle);

  useLayoutEffect(() => {
    const [outer, rail, box] = [root.current, track.current, room.current];
    if (!on || !panel || !outer || !rail || !box) return;
    const measure = () => {
      const sys = box.querySelector<HTMLElement>(".pv-sys");
      const from = sys?.querySelector(".pv-sys__from")?.getBoundingClientRect();
      const place = panel.querySelector<HTMLElement>(".pv-pan__dock");
      if (!sys || !from?.width || !place) return;
      const to = place.getBoundingClientRect();
      // Steht die Reihe gerade bei einem anderen Projekt, zählt der Platz, den die erste Fläche in Ruhe hat.
      const left = to.left + (panel.parentElement?.scrollLeft ?? 0);
      const area = panel.getBoundingClientRect();
      const end = Math.min(area.bottom, area.top + box.offsetHeight - UNDER_NAV);
      const height = end - outer.getBoundingClientRect().top;
      rail.style.height = `${height}px`;
      const frame = box.getBoundingClientRect();
      const grow = to.width / from.width;
      toX.set(left - from.left);
      toY.set(frame.height - (end - to.top) - (from.top - frame.top));
      toScale.set(grow);
      span.set(Math.max(0, height - frame.height));
      // Blickpunkt des Raums, vom Platz in der Fläche aus gesehen, wenn das Fenster dort steht.
      const seen = sys.getBoundingClientRect();
      const style = getComputedStyle(sys);
      const [eyeX, eyeY] = style.perspectiveOrigin.split(" ").map(parseFloat);
      place.style.perspective = `${parseFloat(style.perspective) * grow}px`;
      place.style.perspectiveOrigin = `${seen.left + eyeX - left}px ${end - to.top - frame.height + seen.top - frame.top + eyeY}px`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    [outer, box, panel].forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      rail.style.height = "";
      span.set(0);
    };
  }, [on, panel, span, toX, toY, toScale]);

  return { root, track, room, setPanel, setHome, dock: { phase, handed, soft, x, y, scale } satisfies Dock };
};

const CALM: StageState = { front: 0, open: true, started: false };

/** Einstieg und Projektbühne. `rest` sagt, ob die Seite unter dem Einstieg schon aufgebaut wird. */
export const HeroAndPlatforms = ({ rest }: { rest: boolean }) => {
  const wide = useMinWidth(900);
  const reduce = useReducedMotion();
  const docking = wide && !reduce;
  const [stage, setStage] = useState<StageState>(CALM);
  const { root, track, room, setPanel, setHome, dock } = useDock(docking);
  useRoomForConsent();

  return (
    <div className={`pv-flight${docking ? " is-docking" : ""}`} ref={root}>
      <Hero wide={wide} onStage={docking ? setStage : undefined} />
      {rest ? <Platforms docking={docking} landed={dock.phase === 2} handed={dock.handed} soft={dock.soft} panelRef={setPanel} onHome={setHome} /> : null}
      {docking ? (
        <div className="pv-flight__track" ref={track}>
          <div className="pv-flight__room" ref={room}>
            <HeroSystems films={HERO_WIDE.films} wide dock={dock} {...stage} />
          </div>
        </div>
      ) : null}
    </div>
  );
};
