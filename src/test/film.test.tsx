import { existsSync, statSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Automations } from "@/components/premium-home/Automations";
import { FILMS, PROJECTS, WATCH_CALL, type Explainer } from "@/components/premium-home/content";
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
    const { container } = render(<Film film={FILMS.ein} />);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("loading")).toBe("lazy");
    expect(container.innerHTML).not.toContain(".mp4");
  });

  it("startet mit einem Tipp, mit Ton und mit Bedienknöpfen", () => {
    const { container } = render(<Film film={FILMS.ein} />);
    fireEvent.click(start(FILMS.ein));
    const video = container.querySelector("video") as HTMLVideoElement;
    expect(video.getAttribute("src")).toBe(FILMS.ein.wide.src);
    expect([video.controls, video.muted, video.autoplay]).toEqual([true, false, false]);
    expect(video.hasAttribute("playsinline")).toBe(true);
    // Noch im Tipp selbst: Nur dann lässt ein iPhone den Ton zu.
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("nimmt am Telefon das Hochformat und bleibt dabei, auch wenn man das Gerät dreht", () => {
    wide = false;
    const { container, rerender } = render(<Film film={FILMS.kein} />);
    fireEvent.click(start(FILMS.kein));
    expect(container.querySelector("video")?.getAttribute("src")).toBe(FILMS.kein.tall.src);
    const stage = container.querySelector(".pv-film__stage") as HTMLElement;
    expect(stage.classList.contains("is-tall")).toBe(true);
    wide = true;
    rerender(<Film film={FILMS.kein} />);
    expect(container.querySelector("video")?.getAttribute("src")).toBe(FILMS.kein.tall.src);
    expect(stage.classList.contains("is-tall")).toBe(true);
  });

  it("nimmt am Rechner das Querformat", () => {
    const { container } = render(<Film film={FILMS.kein} />);
    fireEvent.click(start(FILMS.kein));
    expect(container.querySelector("video")?.getAttribute("src")).toBe(FILMS.kein.wide.src);
    expect(container.querySelector(".pv-film__stage")?.className).toBe("pv-film__stage is-wide");
  });

  it("hält den ersten Film an, wenn der zweite startet", () => {
    render(<><Film film={FILMS.ein} /><Film film={FILMS.kein} /></>);
    fireEvent.click(start(FILMS.ein));
    expect(pause).not.toHaveBeenCalled();
    fireEvent.click(start(FILMS.kein));
    expect(pause).toHaveBeenCalledTimes(1);
    expect((pause.mock.instances[0] as unknown as HTMLVideoElement).getAttribute("src")).toBe(FILMS.ein.wide.src);
  });

  it("zeigt nach dem Ende wieder das Standbild", () => {
    const { container } = render(<Film film={FILMS.ein} />);
    fireEvent.click(start(FILMS.ein));
    fireEvent.ended(container.querySelector("video") as HTMLVideoElement);
    expect(container.querySelector("video")).toBeNull();
    expect(start(FILMS.ein)).toBeTruthy();
  });

  it("nennt die Länge ab einer Minute in Minuten", () => {
    const { container, unmount } = render(<Film film={{ ...FILMS.ein, seconds: 79 }} />);
    expect(container.textContent).toContain("1:19 Minuten, mit Ton");
    unmount();
    const { container: short } = render(<Film film={{ ...FILMS.ein, seconds: 45 }} />);
    expect(short.textContent).toContain("45 Sekunden, mit Ton");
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
    expect(FILMS.kein.note).toMatch(/erfunden/);
  });
});

describe("Inhalt der Filme", () => {
  it("verspricht nichts, was der Leitstand nicht kann", () => {
    const text = FILMS.kein.script.join(" ");
    expect(text).toMatch(/Die Entscheidung triffst du\./);
    expect(text).toMatch(/prüfe ein zweites Mal/);
    expect(text).not.toMatch(/repariere|behebe|garantier|nie wieder|immer erreichbar/i);
  });

  it("sagt, dass am Ende ein Mensch die Verantwortung trägt, und nennt keine Umsätze", () => {
    const text = FILMS.ein.script.join(" ");
    expect(text).toMatch(/menschliche Verantwortung/);
    // Umsatzzahlen erst, wenn sie belegt und freigegeben sind.
    expect(text).not.toMatch(/umsatz|umsätze|siebenstellig|million/i);
  });

  it("nennt im Film kein echtes Projekt als ausgefallen", () => {
    const text = JSON.stringify(FILMS.kein).toLowerCase();
    PROJECTS.forEach((project) => expect(text).not.toContain(project.name.toLowerCase()));
  });

  it("liegt als Datei bereit und bleibt klein genug", () => {
    const size = (path: string) => (existsSync(`public${path}`) ? statSync(`public${path}`).size : Number.NaN);
    all.forEach((film) => {
      expect(size(film.wide.src)).toBeLessThan(13_000_000);
      expect(size(film.tall.src)).toBeLessThan(13_000_000);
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
    fireEvent.click(start(FILMS.kein));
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
