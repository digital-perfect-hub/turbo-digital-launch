import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FILMS } from "@/components/premium-home/content";
import { Film } from "@/components/premium-home/Film";

// Player am Telefon: in der Seite eine kleine Karte im Querformat, nach dem Tippen der ganze Bildschirm. Aufrecht läuft die Hochfassung, quer die
// Querfassung, und beim Drehen geht es an derselben Stelle weiter.

const film = FILMS.ein;
let phone = true;
let upright = true;
let turned: Set<() => void>;
const matches = (query: string) => {
  if (query.includes("orientation")) return query.includes("portrait") === upright;
  if (query.startsWith("(max-width")) return phone;
  return query.includes("min-width") && !(phone && upright);
};
const play = vi.fn(async function (this: HTMLMediaElement) { Object.defineProperty(this, "paused", { value: false, configurable: true }); fireEvent(this, new Event("play")); });
const pause = vi.fn(function (this: HTMLMediaElement) { Object.defineProperty(this, "paused", { value: true, configurable: true }); fireEvent(this, new Event("pause")); });

beforeEach(() => {
  phone = true;
  upright = true;
  turned = new Set();
  vi.stubGlobal("matchMedia", (query: string) => ({
    get matches() { return matches(query); },
    media: query,
    addEventListener: (_: string, listener: () => void) => void (query.includes("orientation") && turned.add(listener)),
    removeEventListener: (_: string, listener: () => void) => void turned.delete(listener),
  }));
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
  // jsdom kennt kein scrollIntoView. Der Player ruft es nach dem Schließen auf, wenn die Karte nicht mehr zu sehen ist.
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const open = () => {
  const view = render(<Film film={film} />);
  fireEvent.click(screen.getByRole("button", { name: /^Film abspielen: Ein Mensch/ }));
  return view;
};
const player = () => document.querySelector("dialog.pv-player") as HTMLDialogElement;
const video = () => player().querySelector("video") as HTMLVideoElement;
const turn = (to: "hoch" | "quer") => act(() => { upright = to === "hoch"; [...turned].forEach((listener) => listener()); });
const loaded = (seconds = 87.6) => act(() => { Object.defineProperty(video(), "duration", { value: seconds, configurable: true }); fireEvent(video(), new Event("loadedmetadata")); });

describe("Filmplayer am Telefon", () => {
  it("zeigt in der Seite nur die kleine Karte im Querformat", () => {
    const { container } = render(<Film film={film} />);
    expect(container.querySelector("img")?.getAttribute("src")).toBe(film.card);
    expect(container.innerHTML).not.toContain(film.tall.poster);
    expect(player()).toBeNull();
  });

  it("öffnet mit einem Tipp den ganzen Bildschirm und startet noch im Tipp mit Ton", () => {
    const { container } = open();
    expect(player().open).toBe(true);
    expect(container.contains(player())).toBe(false);
    expect(container.querySelector("video")).toBeNull();
    expect(video().getAttribute("src")).toBe(film.tall.src);
    expect([video().controls, video().muted, video().hasAttribute("playsinline")]).toEqual([false, false, true]);
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("nimmt am quer gehaltenen Telefon gleich die Querfassung", () => {
    upright = false;
    open();
    expect(video().getAttribute("src")).toBe(film.wide.src);
  });

  it("wechselt beim Drehen auf die andere Fassung und spielt an derselben Stelle weiter", () => {
    open();
    loaded();
    const same = video();
    same.currentTime = 31.5;
    turn("quer");
    // Dasselbe Element: Nur dafür gilt am iPhone die Erlaubnis, mit Ton weiterzuspielen.
    expect(video()).toBe(same);
    expect(video().getAttribute("src")).toBe(film.wide.src);
    same.currentTime = 0;
    loaded();
    expect(same.currentTime).toBe(31.5);
    expect(play).toHaveBeenCalledTimes(2);
    turn("hoch");
    expect(video().getAttribute("src")).toBe(film.tall.src);
  });

  it("merkt sich die Stelle auch, wenn man zweimal schnell dreht", () => {
    open();
    loaded();
    video().currentTime = 20;
    turn("quer");
    video().currentTime = 0;
    turn("hoch");
    loaded();
    expect(video().currentTime).toBe(20);
  });

  it("lässt beim Drehen das letzte Bild stehen, bis die andere Fassung zu sehen ist", () => {
    const drawImage = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ drawImage } as unknown as RenderingContext);
    const held = () => player().querySelector(".pv-player__still")?.classList.contains("is-on");
    open();
    turn("quer");
    // Noch nichts geladen: Es gibt kein Bild, das stehen bleiben könnte.
    expect(held()).toBe(false);
    turn("hoch");
    loaded();
    Object.entries({ videoWidth: 864, videoHeight: 1536, readyState: 4 }).forEach(([key, value]) => Object.defineProperty(video(), key, { value, configurable: true }));
    turn("quer");
    expect(drawImage).toHaveBeenCalledWith(video(), 0, 0);
    expect(held()).toBe(true);
    loaded();
    expect(held()).toBe(true);
    fireEvent(video(), new Event("seeked"));
    expect(held()).toBe(false);
  });

  it("lässt im Vollbild des iPhones das Drehen dem Telefon und wechselt erst danach", () => {
    open();
    loaded();
    Object.defineProperty(video(), "webkitDisplayingFullscreen", { value: true, configurable: true });
    turn("quer");
    expect(video().getAttribute("src")).toBe(film.tall.src);
    Object.defineProperty(video(), "webkitDisplayingFullscreen", { value: false, configurable: true });
    act(() => void fireEvent(video(), new Event("webkitendfullscreen")));
    expect(video().getAttribute("src")).toBe(film.wide.src);
  });

  it("bleibt nach dem Drehen angehalten, wenn der Film angehalten war", () => {
    open();
    loaded();
    fireEvent.click(screen.getByRole("button", { name: "Film anhalten" }));
    video().currentTime = 12;
    turn("quer");
    loaded();
    expect(video().currentTime).toBe(12);
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Film weiterspielen" })).toBeTruthy();
  });

  it("springt über die Leiste an eine andere Stelle und sagt, wo man ist", () => {
    open();
    loaded();
    const bar = screen.getByRole("slider", { name: "Stelle im Film" });
    fireEvent.change(bar, { target: { value: "65" } });
    expect(video().currentTime).toBe(65);
    fireEvent.timeUpdate(video());
    expect(bar.getAttribute("aria-valuetext")).toBe("1:05 von 1:28");
  });

  it("lässt die Bedienung stehen, bis der Film läuft, und räumt sie danach weg", () => {
    vi.useFakeTimers();
    open();
    const visible = () => player().querySelector(".pv-player__stage")?.classList.contains("is-open");
    act(() => void vi.advanceTimersByTime(8000));
    expect(visible()).toBe(true);
    act(() => void fireEvent(video(), new Event("playing")));
    video().currentTime = 0.3;
    fireEvent.timeUpdate(video());
    act(() => void vi.advanceTimersByTime(3000));
    expect(visible()).toBe(false);
    vi.useRealTimers();
  });

  it("schließt mit dem Kreuz, hält den Ton an und gibt die Seite wieder frei", () => {
    open();
    expect(document.documentElement.classList.contains("pv-player-open")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Film schließen" }));
    expect(pause).toHaveBeenCalled();
    expect(player()).toBeNull();
    expect(document.documentElement.classList.contains("pv-player-open")).toBe(false);
    expect(screen.getByRole("button", { name: /^Film abspielen: Ein Mensch/ })).toBeTruthy();
  });

  it("stellt den Fokus nach dem Schließen zurück auf die Karte", async () => {
    open();
    fireEvent.click(screen.getByRole("button", { name: "Film schließen" }));
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: /^Film abspielen: Ein Mensch/ })));
  });

  it("schließt am Ende des Films und über die Zurück-Taste", () => {
    open();
    fireEvent.ended(video());
    expect(player()).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /^Film abspielen: Ein Mensch/ }));
    act(() => void fireEvent(player(), new Event("close")));
    expect(player()).toBeNull();
  });

  it("lässt am Rechner alles beim Alten: Der Film läuft in der Seite", () => {
    phone = false;
    const { container } = open();
    expect(player()).toBeNull();
    expect(container.querySelector("video")?.getAttribute("src")).toBe(film.wide.src);
    expect(container.querySelector("video")?.controls).toBe(true);
  });
});
