import { existsSync, statSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Automations } from "@/components/premium-home/Automations";
import { FILMS, WATCH_CALL, type Explainer } from "@/components/premium-home/content";
import { Film } from "@/components/premium-home/Film";

// Erklärfilme mit Ton: Vor dem Antippen lädt nur das Standbild, danach läuft genau einer, und nichts davon startet von selbst.

const all: readonly Explainer[] = Object.values(FILMS);
const start = (film: Explainer) => screen.getByRole("button", { name: new RegExp(`^Film abspielen: ${film.title}`) });

let wide = true;
const play = vi.fn(async function (this: HTMLMediaElement) { fireEvent(this, new Event("play")); });
const pause = vi.fn(function (this: HTMLMediaElement) { fireEvent(this, new Event("pause")); });
beforeEach(() => {
  wide = true;
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: wide && query.includes("min-width"), media: query, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined }));
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Erklärfilm", () => {
  it("lädt vor dem Antippen nur das Standbild, und das erst in der Nähe", () => {
    const { container } = render(<Film film={FILMS.mass} />);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("loading")).toBe("lazy");
    expect(container.innerHTML).not.toContain(".mp4");
  });

  it("startet mit einem Tipp, mit Ton und mit Bedienknöpfen", () => {
    const { container } = render(<Film film={FILMS.mass} />);
    fireEvent.click(start(FILMS.mass));
    const video = container.querySelector("video") as HTMLVideoElement;
    expect(video.getAttribute("src")).toBe(FILMS.mass.wide.src);
    expect([video.controls, video.muted, video.autoplay]).toEqual([true, false, false]);
    expect(video.hasAttribute("playsinline")).toBe(true);
    // Noch im Tipp selbst: Nur dann lässt ein iPhone den Ton zu.
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("nimmt am Telefon das Hochformat und bleibt dabei, auch wenn man das Gerät dreht", () => {
    wide = false;
    const { container, rerender } = render(<Film film={FILMS.sonntag} />);
    fireEvent.click(start(FILMS.sonntag));
    expect(container.querySelector("video")?.getAttribute("src")).toBe(FILMS.sonntag.tall.src);
    wide = true;
    rerender(<Film film={FILMS.sonntag} />);
    expect(container.querySelector("video")?.getAttribute("src")).toBe(FILMS.sonntag.tall.src);
  });

  it("hält den ersten Film an, wenn der zweite startet", () => {
    render(<><Film film={FILMS.mass} /><Film film={FILMS.sonntag} /></>);
    fireEvent.click(start(FILMS.mass));
    expect(pause).not.toHaveBeenCalled();
    fireEvent.click(start(FILMS.sonntag));
    expect(pause).toHaveBeenCalledTimes(1);
    expect((pause.mock.instances[0] as unknown as HTMLVideoElement).getAttribute("src")).toBe(FILMS.mass.wide.src);
  });

  it("zeigt nach dem Ende wieder das Standbild", () => {
    const { container } = render(<Film film={FILMS.mass} />);
    fireEvent.click(start(FILMS.mass));
    fireEvent.ended(container.querySelector("video") as HTMLVideoElement);
    expect(container.querySelector("video")).toBeNull();
    expect(start(FILMS.mass)).toBeTruthy();
  });

  it("hat den gesprochenen Text zum Nachlesen und sagt, was mit KI gemacht ist", () => {
    all.forEach((film) => {
      const { container, unmount } = render(<Film film={film} />);
      const text = container.querySelector("details")?.textContent ?? "";
      film.script.forEach((line) => expect(text).toContain(line));
      expect(film.note).toMatch(/KI/);
      expect(container.textContent).toContain(film.note);
      unmount();
    });
    expect(FILMS.sonntag.note).toMatch(/erfunden/);
  });
});

describe("Inhalt der Filme", () => {
  it("verspricht nichts, was der Leitstand nicht kann", () => {
    const text = FILMS.sonntag.script.join(" ");
    expect(text).toMatch(/Entscheiden musst du/);
    expect(text).toMatch(/Alle fünf Minuten/);
    expect(text).not.toMatch(/repariere|behebe|garantier|nie wieder|immer erreichbar/i);
  });

  it("sagt, dass bei uns ein Mensch jede Änderung prüft", () => {
    expect(FILMS.mass.script.join(" ")).toMatch(/jede Änderung prüft ein Mensch/);
  });

  it("liegt als Datei bereit und bleibt klein genug", () => {
    const size = (path: string) => (existsSync(`public${path}`) ? statSync(`public${path}`).size : Number.NaN);
    all.forEach((film) => {
      expect(size(film.wide.src)).toBeLessThan(6_500_000);
      expect(size(film.tall.src)).toBeLessThan(5_500_000);
      expect(size(film.wide.poster)).toBeLessThan(140_000);
      expect(size(film.tall.poster)).toBeLessThan(110_000);
    });
    expect(size(WATCH_CALL.sound)).toBeLessThan(500_000);
  });
});

describe("Film und Automatisierungen", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private tell: (entries: { isIntersecting: boolean; target: Element }[]) => void) {}
      observe(target: Element) { this.tell([{ isIntersecting: true, target }]); }
      unobserve() {}
      disconnect() {}
    });
  });
  afterEach(() => void vi.useRealTimers());
  const pass = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
  const now = (root: HTMLElement) => root.querySelector(".pv-run__stop.is-now small")?.textContent;

  it("lässt den Ablauf darunter ruhen, solange der Film läuft", async () => {
    const { container } = render(<Automations />);
    await pass(1500);
    const before = now(container);
    fireEvent.click(start(FILMS.sonntag));
    await pass(6000);
    expect(now(container)).toBe(before);
    fireEvent.ended(container.querySelector("video") as HTMLVideoElement);
    await pass(1500);
    expect(now(container)).not.toBe(before);
  });

  it("führt vom Film zum Beispielanruf", async () => {
    const { container } = render(<Automations />);
    fireEvent.click(screen.getByRole("button", { name: "Beispielanruf öffnen" }));
    await pass(50);
    const call = container.querySelector(".pv-call") as HTMLElement;
    expect(within(call).getByRole("button", { name: "Mit Ton anhören" })).toBeTruthy();
  });
});
