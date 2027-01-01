import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { Maximize, Pause, Play, X } from "lucide-react";
import { claimSound, releaseSound } from "./sound";
import type { Explainer } from "./content";

/** Telefon: schmal, oder quer gehalten und niedrig. */
export const PHONE = "(max-width: 559.98px), (max-height: 500px) and (pointer: coarse)";
const UPRIGHT = "(orientation: portrait)";
/** So lange bleibt die Bedienung stehen, wenn niemand sie anfasst. */
const LINGER = 2600;

const fitting = (film: Explainer) => (window.matchMedia(UPRIGHT).matches ? film.tall : film.wide);
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
// Nur das iPhone kennt diesen Weg: Dort darf kein Teil der Seite ins Vollbild, sondern nur das Video selbst.
type PhoneVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void; webkitDisplayingFullscreen?: boolean };

/** Malt das aktuelle Filmbild ab. Es überbrückt nach dem Drehen die Zeit, bis die andere Datei geladen ist. */
const copyFrame = (clip: HTMLVideoElement, canvas: HTMLCanvasElement | null) => {
  if (!canvas || !clip.videoWidth || clip.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return false;
  canvas.width = clip.videoWidth;
  canvas.height = clip.videoHeight;
  canvas.getContext("2d")?.drawImage(clip, 0, 0);
  return true;
};

/**
 * Player am Telefon über den ganzen Bildschirm. Aufrecht läuft die Hochfassung, quer die Querfassung. Beim Drehen bekommt dasselbe Video die andere
 * Datei und spielt an derselben Stelle weiter: Nur für ein Element, das im Tipp gestartet wurde, erlaubt ein iPhone danach noch Ton. Bis die
 * andere Datei da ist, bleibt das letzte Bild stehen.
 * Liegt am Ende des Dokuments, damit nichts aus der Seite ihn beschneidet.
 */
export const FilmPlayer = ({ film, onClose }: { film: Explainer; onClose: () => void }) => {
  const id = `film-${film.id}`;
  const [cut, setCut] = useState(() => fitting(film));
  const [paused, setPaused] = useState(false);
  const [busy, setBusy] = useState(true);
  const [failed, setFailed] = useState(false);
  const [total, setTotal] = useState<number>(film.seconds);
  const [at, setAt] = useState(0);
  const [pulled, setPulled] = useState<number | null>(null);
  const [shown, setShown] = useState(true);
  const [held, setHeld] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<PhoneVideo>(null);
  const still = useRef<HTMLCanvasElement>(null);
  /** Stelle, an der es nach dem Drehen weitergeht, bis die andere Datei geladen ist. */
  const spot = useRef<{ at: number; run: boolean } | null>(null);
  const timer = useRef(0);
  const leave = useRef(onClose);
  leave.current = onClose;

  const run = () => void video.current?.play()?.catch(() => setPaused(video.current?.paused ?? true));
  const wake = () => {
    setShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(false), LINGER);
  };

  useLayoutEffect(() => {
    const box = dialog.current;
    const root = document.documentElement;
    // Läuft noch im Tipp, der den Film startet: Nur so gibt es am iPhone Ton und auf Android echtes Vollbild.
    if (box && !box.open) {
      if (typeof box.showModal === "function") box.showModal();
      else box.setAttribute("open", "");
    }
    run();
    stage.current?.requestFullscreen?.({ navigationUI: "hide" })?.catch(() => undefined);
    root.classList.add("pv-player-open");
    wake();

    const way = window.matchMedia(UPRIGHT);
    const clip = video.current;
    let now = fitting(film);
    const turn = () => {
      const next = fitting(film);
      // Im Vollbild des iPhones dreht das Telefon den Film selbst. Gewechselt wird erst, wenn man wieder hier ist.
      if (!clip || next === now || clip.webkitDisplayingFullscreen) return;
      now = next;
      if (copyFrame(clip, still.current)) setHeld(true);
      spot.current ??= { at: clip.currentTime, run: !clip.paused };
      setBusy(true);
      setCut(next);
    };
    // Wer das Vollbild mit der Geste des Telefons verlässt, will auch aus dem Film.
    const left = () => !document.fullscreenElement && leave.current();
    way.addEventListener("change", turn);
    clip?.addEventListener("webkitendfullscreen", turn);
    document.addEventListener("fullscreenchange", left);
    return () => {
      way.removeEventListener("change", turn);
      clip?.removeEventListener("webkitendfullscreen", turn);
      document.removeEventListener("fullscreenchange", left);
      window.clearTimeout(timer.current);
      root.classList.remove("pv-player-open");
      releaseSound(id);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
      // Erst schließen, dann verschwinden: So kehrt der Fokus zur Karte in der Seite zurück.
      if (box?.open && typeof box.close === "function") box.close();
    };
  }, [film, id]);

  // Nach dem Drehen lädt manches Telefon die andere Datei erst, wenn sie spielen soll.
  useEffect(() => void (spot.current?.run && run()), [cut]);

  const close = () => {
    video.current?.pause();
    onClose();
  };
  const seek = (to: number) => {
    setAt(to);
    if (spot.current) spot.current.at = to;
    else if (video.current) video.current.currentTime = to;
  };
  const drag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const bar = event.currentTarget;
    if (event.type === "pointerdown") bar.setPointerCapture(event.pointerId);
    else if (!bar.hasPointerCapture(event.pointerId)) return;
    const box = bar.getBoundingClientRect();
    const to = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)) * total;
    wake();
    if (event.type === "pointerup") {
      setPulled(null);
      seek(to);
    } else setPulled(to);
  };

  const here = pulled ?? at;
  // Solange der Film noch nicht läuft, bleibt alles stehen: Wer wartet, muss auch wieder hinauskommen.
  const open = at === 0 || shown || paused || failed || pulled !== null;

  return createPortal(
    <dialog ref={dialog} className="pv-player" aria-label={`Film: ${film.title}`} onClose={close}>
      <div ref={stage} className={`pv-player__stage${open ? " is-open" : ""}`}>
        <video
          ref={video}
          src={cut.src}
          poster={cut.poster}
          playsInline
          preload="auto"
          aria-label={`Film: ${film.title}`}
          onClick={() => (shown && !paused ? setShown(false) : wake())}
          onPointerMove={(event) => event.pointerType === "mouse" && wake()}
          onLoadedMetadata={(event) => {
            const clip = event.currentTarget;
            if (Number.isFinite(clip.duration)) setTotal(clip.duration);
            if (!spot.current) return;
            clip.currentTime = spot.current.at;
            spot.current = null;
          }}
          onTimeUpdate={(event) => !spot.current && setAt(event.currentTarget.currentTime)}
          onPlay={() => {
            setPaused(false);
            claimSound(id, () => video.current?.pause());
          }}
          onPlaying={() => {
            setBusy(false);
            setHeld(false);
            if (at === 0) wake();
          }}
          onSeeked={() => {
            setBusy(false);
            setHeld(false);
          }}
          onWaiting={() => setBusy(true)}
          onPause={() => {
            setPaused(true);
            releaseSound(id);
          }}
          onError={() => {
            setFailed(true);
            setHeld(false);
          }}
          onEnded={onClose}
        />
        <canvas ref={still} className={`pv-player__still${held ? " is-on" : ""}`} aria-hidden="true" />
        {busy && !failed ? <span className="pv-player__ring" aria-hidden="true" /> : null}
        <div className="pv-player__head">
          <strong>{film.title}</strong>
          <button type="button" aria-label="Film schließen" onClick={close}><X size={24} aria-hidden="true" /></button>
        </div>
        {failed ? (
          <p className="pv-player__fail" role="alert">
            Der Film lädt gerade nicht.
            <button type="button" onClick={() => { setFailed(false); setBusy(true); video.current?.load(); run(); }}>Nochmal versuchen</button>
          </p>
        ) : (
          <button
            type="button"
            className={`pv-player__toggle${paused ? " is-paused" : ""}`}
            aria-label={paused ? "Film weiterspielen" : "Film anhalten"}
            onFocus={wake}
            onClick={() => {
              wake();
              if (paused) run();
              else video.current?.pause();
            }}
          >
            {paused ? <Play size={34} fill="currentColor" strokeWidth={0} aria-hidden="true" /> : <Pause size={34} fill="currentColor" strokeWidth={0} aria-hidden="true" />}
          </button>
        )}
        <div className="pv-player__foot">
          <span>{clock(here)}</span>
          <div className="pv-player__bar" onPointerDown={drag} onPointerMove={drag} onPointerUp={drag} onPointerCancel={() => setPulled(null)}>
            <input
              type="range"
              min={0}
              max={total}
              step="any"
              value={here}
              style={{ backgroundSize: `${(here / total) * 100}% 100%` }}
              aria-label="Stelle im Film"
              aria-valuetext={`${clock(here)} von ${clock(Math.round(total))}`}
              onFocus={wake}
              onChange={(event) => { wake(); seek(Number(event.target.value)); }}
            />
          </div>
          <span>{clock(Math.round(total))}</span>
          {video.current?.webkitEnterFullscreen && !stage.current?.requestFullscreen ? (
            <button type="button" aria-label="Vollbild des Telefons" onClick={() => video.current?.webkitEnterFullscreen?.()}><Maximize size={20} aria-hidden="true" /></button>
          ) : null}
        </div>
      </div>
    </dialog>,
    document.body,
  );
};
