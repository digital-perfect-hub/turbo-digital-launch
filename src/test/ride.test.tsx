import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Ride } from "@/components/premium-home/Ride";
import { Platforms } from "@/components/premium-home/Platforms";
import { PROJECTS, projectOf } from "@/components/premium-home/content";
import { setMediaChoice } from "@/components/premium-home/media";
import { rideTime, scheduleOf, setRide } from "@/components/premium-home/rideClock";

// Kamerafahrt in den Projektfenstern: eine lange Aufnahme der Seite gleitet im Fenster nach oben und hält an den sehenswerten Stellen.

const VIEW = 800;
const films = PROJECTS.flatMap((project) => (project.film ? [{ project, film: project.film }] : []));

describe("Zeitplan der Fahrt", () => {
  it("gibt es für alle Projekte, deren Seite öffentlich zu sehen ist", () => {
    // M&M Pools: Shop noch zu. Kraftstamm: steht hinter einer Altersabfrage.
    expect(PROJECTS.filter((project) => !project.film).map((project) => project.id)).toEqual(["mm-pools", "kraftstamm"]);
  });

  it("beginnt mit der ruhenden Ansicht und endet damit, dass sie wieder frei steht", () => {
    films.forEach(({ film }) => {
      const { tracks } = scheduleOf(film);
      expect(film[0].stops[0]).toBe(0);
      expect(tracks[0].show[0]).toEqual({ offset: 0, value: 1 });
      expect(tracks[0].move[0]).toEqual({ offset: 0, value: 0 });
      tracks.forEach(({ show }) => expect(show[show.length - 1]).toEqual({ offset: 1, value: 0 }));
    });
  });

  it("bleibt im Bild und läuft in der Zeit nie rückwärts", () => {
    films.forEach(({ film }) => {
      film.forEach((take) => take.stops.forEach((stop) => expect(stop >= 0 && stop + VIEW <= take.height).toBe(true)));
      scheduleOf(film).tracks.forEach(({ show, move }) => {
        [show, move].forEach((keys) => {
          const offsets = keys.map((key) => key.offset);
          expect(offsets).toEqual([...offsets].sort((a, b) => a - b));
          expect([offsets[0], offsets[offsets.length - 1]]).toEqual([0, 1]);
        });
      });
    });
  });

  it("fährt langsam und bleibt an jedem Halt so lange stehen, dass man ihn lesen kann", () => {
    films.forEach(({ film }) => {
      const { total, tracks } = scheduleOf(film);
      film.forEach((take, index) => {
        const { move } = tracks[index];
        for (let at = 1; at < move.length; at += 1) {
          const seconds = ((move[at].offset - move[at - 1].offset) * total) / 1000;
          const way = Math.abs(((move[at].value - move[at - 1].value) / 100) * take.height);
          if (way > 1) expect(way / seconds).toBeLessThan(300);
        }
        take.stops.forEach((stop) => {
          const here = move.filter((key) => Math.abs((-key.value / 100) * take.height - stop) < 0.5);
          expect(((here[here.length - 1].offset - here[0].offset) * total) / 1000).toBeGreaterThan(1);
        });
      });
    });
  });

  it("blendet von einer Einstellung weich in die nächste, ohne dass dazwischen die erste Ansicht durchscheint", () => {
    const { tracks } = scheduleOf(projectOf("creator-studio").film ?? []);
    expect(tracks.length).toBeGreaterThan(2);
    tracks.slice(1).forEach(({ show }, index) => {
      const full = show.find((key) => key.value === 1)?.offset ?? 0;
      const gone = tracks[index].show.filter((key) => key.value === 1);
      expect(gone[gone.length - 1].offset).toBeGreaterThanOrEqual(full);
    });
  });
});

type Played = { node: Element; frames: Keyframe[]; startTime: number | null; currentTime: number | null; playing: boolean };
let played: Played[] = [];
const animate = function (this: Element, frames: Keyframe[]) {
  const state: Played = { node: this, frames, startTime: null, currentTime: 0, playing: true };
  played.push(state);
  return {
    pause: () => { state.playing = false; state.startTime = null; },
    cancel: () => { played = played.filter((item) => item !== state); },
    set startTime(value: number) { state.startTime = value; state.playing = true; },
    set currentTime(value: number) { state.currentTime = value; },
  } as unknown as Animation;
};

const fetched = new Set<string>();
let inView = true;
beforeEach(() => {
  vi.useFakeTimers();
  played = [];
  fetched.clear();
  inView = true;
  Element.prototype.animate = animate as typeof Element.prototype.animate;
  Element.prototype.scrollTo = vi.fn();
  vi.stubGlobal("Image", class { set src(value: string) { fetched.add(value); } decode() { return Promise.resolve(); } });
  vi.stubGlobal("IntersectionObserver", class {
    constructor(private tell: (entries: { isIntersecting: boolean; target: Element }[]) => void) {}
    observe(target: Element) { this.tell([{ isIntersecting: inView, target }]); }
    unobserve() {}
    disconnect() {}
  });
});
afterEach(() => {
  cleanup();
  act(() => { setRide(null, false); setMediaChoice(true); });
  delete (Element.prototype as Partial<Element>).animate;
  vi.unstubAllGlobals();
  vi.useRealTimers();
});
const pass = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });

describe("Uhr der Fahrt", () => {
  it("läuft nach einer Pause an derselben Stelle weiter und beginnt beim nächsten Projekt von vorn", async () => {
    setRide("tiertarif", true);
    await pass(3000);
    setRide("tiertarif", false);
    const held = rideTime();
    expect(held).toBeGreaterThan(2900);
    await pass(5000);
    expect(rideTime()).toBe(held);
    setRide("tiertarif", true);
    await pass(1000);
    expect(rideTime() - held).toBeGreaterThan(900);
    expect(rideTime() - held).toBeLessThan(1200);
    setRide("rank-scout", true);
    expect(rideTime()).toBeLessThan(50);
  });

  it("hält zwei Fenster desselben Projekts im Gleichschritt", async () => {
    const film = projectOf("creator-studio").film ?? [];
    const { container } = render(<><Ride id="creator-studio" film={film} /><Ride id="creator-studio" film={film} /></>);
    expect(container.querySelector("img")).toBeNull();
    act(() => setRide("creator-studio", true));
    expect(container.querySelectorAll(".pv-ride.is-on")).toHaveLength(2);
    expect(played.length).toBe(film.length * 4);
    expect(new Set(played.map((item) => item.startTime)).size).toBe(1);
    await pass(2000);
    act(() => setRide("creator-studio", false));
    expect(played.every((item) => !item.playing)).toBe(true);
    expect(new Set(played.map((item) => item.currentTime)).size).toBe(1);
  });

  it("blendet aus und räumt danach auf, sobald ein anderes Projekt an der Reihe ist", async () => {
    const { container } = render(<Ride id="tiertarif" film={projectOf("tiertarif").film ?? []} />);
    act(() => setRide("tiertarif", true));
    expect(container.querySelector(".pv-ride.is-on")).toBeTruthy();
    act(() => setRide(null, false));
    expect(container.querySelector(".pv-ride")).toBeTruthy();
    expect(container.querySelector(".pv-ride.is-on")).toBeNull();
    await pass(1000);
    expect(container.querySelector(".pv-ride")).toBeNull();
  });
});

describe("Fahrt auf der Projektbühne", () => {
  const stage = () => render(<MemoryRouter><Platforms docking={false} landed handed={false} soft={false} panelRef={() => {}} onHome={() => {}} /></MemoryRouter>);
  const tall = () => [...fetched].filter((src) => src.includes("/fahrt-"));

  it("startet beim Projekt, das vorn steht, sobald sein Fenster zu sehen ist und die Bilder da sind", async () => {
    const { container } = stage();
    await pass(400);
    expect(tall().length).toBeGreaterThan(0);
    expect(tall().every((src) => src.includes("creator-studio"))).toBe(true);
    expect(container.querySelector("#projekt-creator-studio .pv-ride.is-on")).toBeTruthy();
    expect(container.querySelectorAll(".pv-ride")).toHaveLength(1);
  });

  it("lädt nichts, solange das Fenster nicht zu sehen ist", async () => {
    inView = false;
    const { container } = stage();
    await pass(1000);
    expect(tall()).toEqual([]);
    expect(container.querySelector(".pv-ride")).toBeNull();
  });

  it("lässt sich anhalten und wieder starten", async () => {
    stage();
    await pass(400);
    fireEvent.click(screen.getByRole("button", { name: "Kamerafahrt anhalten" }));
    expect(played.length > 0 && played.every((item) => !item.playing)).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Kamerafahrt abspielen" }));
    expect(played.every((item) => item.playing)).toBe(true);
  });

  it("fährt nicht von selbst, wenn bewegte Medien aus sind, und holt die Bilder erst auf Wunsch", async () => {
    act(() => setMediaChoice(false));
    const { container } = stage();
    await pass(1000);
    expect(tall()).toEqual([]);
    expect(container.querySelector(".pv-ride")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Kamerafahrt abspielen" }));
    await pass(400);
    expect(container.querySelector(".pv-ride.is-on")).toBeTruthy();
  });
});
