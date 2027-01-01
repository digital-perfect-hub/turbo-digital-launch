import { existsSync, statSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Automations } from "@/components/premium-home/Automations";
import { FILMS, WATCH_CALL, type Explainer } from "@/components/premium-home/content";
import { Film } from "@/components/premium-home/Film";

// Erklärfilme mit Ton: Vor dem Antippen lädt nur das Standbild, danach läuft genau einer, und nichts davon startet von selbst.

const all: readonly Explainer[] = Object.values(FILMS);
const start = (film: Explainer) => screen.getByRole("button", { name: new RegExp(`^Film abspielen: ${film.title}`) });

const play = vi.fn(async function (this: HTMLMediaElement) { fireEvent(this, new Event("play")); });
const pause = vi.fn(function (this: HTMLMediaElement) { fireEvent(this, new Event("pause")); });
beforeEach(() => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.startsWith("(min-width"), media: query, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined }));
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

  it("setzt den Abspielknopf dorthin, wo das Plakat ihn vorsieht", () => {
    const knob = (film: Explainer) => render(<Film film={film} />).container.querySelector(".pv-film__play") as HTMLElement;
    const ein = knob(FILMS.ein);
    expect([ein.style.left, ein.style.top, ein.dataset.stands]).toEqual([`${FILMS.ein.play.x}%`, `${FILMS.ein.play.y}%`, undefined]);
    cleanup();
    // „Keine Kamera“: Der Knopf steht auf dem Stativ, genau dort, wo die Kamera fehlt.
    const kamera = knob(FILMS.kamera);
    expect([kamera.style.left, kamera.style.top, kamera.dataset.stands]).toEqual([`${FILMS.kamera.play.x}%`, `${FILMS.kamera.play.y}%`, "true"]);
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

  it("nimmt am Rechner das Querformat", () => {
    const { container } = render(<Film film={FILMS.kamera} />);
    fireEvent.click(start(FILMS.kamera));
    expect(container.querySelector("video")?.getAttribute("src")).toBe(FILMS.kamera.wide.src);
  });

  it("hält den ersten Film an, wenn der zweite startet", () => {
    render(<><Film film={FILMS.ein} /><Film film={FILMS.kamera} /></>);
    fireEvent.click(start(FILMS.ein));
    expect(pause).not.toHaveBeenCalled();
    fireEvent.click(start(FILMS.kamera));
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
      expect(film.note).toMatch(/Plakat, Filmszenen und Stimme sind mit KI erstellt\./);
      expect(container.textContent).toContain(film.note);
      unmount();
    });
    // Der zweite Film zeigt, wie der erste entstanden ist: nachgestellt, mit zwei erfundenen Gesichtern.
    expect(FILMS.kamera.note).toMatch(/nachgestellt/);
    expect(FILMS.kamera.note).toMatch(/erfunden/);
    // Der Scherz mit der Mondlandung steht nie allein da.
    expect(FILMS.kamera.note).toMatch(/Mondlandung war trotzdem echt/);
  });
});

describe("Inhalt der Filme", () => {
  it("stellt Creator Studio vor, lässt den Menschen entscheiden und verkauft noch nichts", () => {
    const text = FILMS.kamera.script.join(" ");
    expect(text).toMatch(/Das ist Creator Studio\. Unsere eigene Software\./);
    expect(text).toMatch(/Das letzte Wort hat ein Mensch\./);
    // Registrierung und Verkauf sind aus, also darf auch der Film nichts davon versprechen.
    expect(JSON.stringify(FILMS.kamera)).not.toMatch(/registrier|anmelden|kaufen|abo\b|kostenlos|gratis|preis|garantier/i);
  });

  it("sagt, dass am Ende ein Mensch die Verantwortung trägt, und nennt keine Umsätze", () => {
    const text = FILMS.ein.script.join(" ");
    expect(text).toMatch(/menschliche Verantwortung/);
    // Umsatzzahlen erst, wenn sie belegt und freigegeben sind.
    expect(text).not.toMatch(/umsatz|umsätze|siebenstellig|million/i);
  });

  it("liegt als Datei bereit und bleibt klein genug", () => {
    const size = (path: string) => (existsSync(`public${path}`) ? statSync(`public${path}`).size : Number.NaN);
    all.forEach((film) => {
      expect(size(film.wide.src)).toBeLessThan(13_000_000);
      expect(size(film.tall.src)).toBeLessThan(13_000_000);
      // Das breite Plakat ist 2400 Pixel breit und damit auch auf feinen Bildschirmen scharf. Am Telefon lädt nur die kleine Karte.
      expect(size(film.wide.poster)).toBeLessThan(200_000);
      expect(size(film.tall.poster)).toBeLessThan(170_000);
      expect(size(film.card)).toBeLessThan(80_000);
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
    fireEvent.click(start(FILMS.kamera));
    await pass(6000);
    expect(now(container)).toBe(before);
    fireEvent.ended(container.querySelector("video") as HTMLVideoElement);
    await pass(1500);
    expect(now(container)).not.toBe(before);
  });

  it("führt vom Film weiter zu Creator Studio, der Beispielanruf bleibt unter dem dritten Knopf", async () => {
    const { container } = render(<Automations />);
    expect(screen.getByRole("link", { name: "Creator Studio ansehen" }).getAttribute("href")).toBe("#creator-studio");
    fireEvent.click(screen.getByRole("button", { name: "KI-Leitstand" }));
    await pass(50);
    const call = container.querySelector(".pv-call") as HTMLElement;
    expect(within(call).getByRole("button", { name: "Mit Ton anhören" })).toBeTruthy();
  });
});
