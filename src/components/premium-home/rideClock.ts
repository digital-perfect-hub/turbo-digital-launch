import { useSyncExternalStore } from "react";
import type { Take } from "./content";

/**
 * Kamerafahrt durch ein Projekt: Im Fenster gleitet eine lange Aufnahme der Seite langsam nach oben und hält an den Stellen, die
 * sehenswert sind. Mehrere Einstellungen blenden weich ineinander. Am Ende steht die erste Ansicht wieder frei, dann geht es von vorn los.
 *
 * Es fährt immer nur ein Projekt. Seine Uhr steht hier und nicht in den Fenstern: Creator Studio hat am Rechner zwei, im Hero und auf
 * der Projektbühne. Beim Blättern und Scrollen lösen sie sich ab und müssen dabei dasselbe Bild zeigen.
 */
const FIRST = 1700;
const HOLD = 1300;
const LAST = 2000;
const FADE = 900;
/** Millisekunden für eine Strecke, gemessen in der Ansicht mit 1280 Punkten Breite: nie schneller als 300 Punkte in der Sekunde. */
const travel = (way: number) => 1000 + way / 0.3;

export type Key = { offset: number; value: number };
/** `show` ist die Deckkraft einer Einstellung, `move` ihre Lage in Prozent der eigenen Höhe. */
export type Track = { show: Key[]; move: Key[] };

export const scheduleOf = (film: readonly Take[]): { total: number; tracks: Track[] } => {
  let time = 0;
  const shots = film.map((take, index) => {
    const from = time;
    const place = (stop: number) => (stop ? (-stop / take.height) * 100 : 0);
    const move = [{ at: 0, value: place(take.stops[0]) }];
    if (index) time += FADE;
    take.stops.forEach((stop, at) => {
      if (at) {
        time += travel(Math.abs(stop - take.stops[at - 1]));
        move.push({ at: time, value: place(stop) });
      }
      const last = at === take.stops.length - 1;
      time += last ? LAST : at === 0 && index === 0 ? FIRST : HOLD;
      move.push({ at: time, value: place(stop) });
    });
    return { from, until: time, move };
  });
  const total = time + FADE;
  const keys = (list: readonly { at: number; value: number }[]): Key[] => list.map(({ at, value }) => ({ offset: at / total, value }));
  return {
    total,
    tracks: shots.map(({ from, until, move }, index) => {
      const come = index ? [{ at: 0, value: 0 }, { at: from, value: 0 }, { at: from + FADE, value: 1 }] : [{ at: 0, value: 1 }];
      // Eine Einstellung bleibt stehen, bis die nächste sie ganz verdeckt. Die letzte gibt die erste Ansicht darunter wieder frei.
      const go = index === shots.length - 1 ? [{ at: until, value: 1 }] : [{ at: until + FADE, value: 1 }, { at: until + FADE, value: 0 }];
      return { show: keys([...come, ...go, { at: total, value: 0 }]), move: keys([...move, { at: total, value: move[move.length - 1].value }]) };
    }),
  };
};

type Now = { id: string | null; running: boolean };
let now: Now = { id: null, running: false };
/** Zeitpunkt, an dem die laufende Fahrt begonnen hätte, wäre sie nie angehalten worden. */
let origin = 0;
let held = 0;
const watchers = new Set<() => void>();
const clock = () => Number(document.timeline?.currentTime ?? performance.now());

export const rideOrigin = () => origin;
export const rideTime = () => (now.running ? clock() - origin : held);

/** Welches Projekt fährt und ob es gerade läuft. Dasselbe Projekt macht da weiter, wo es angehalten hat, ein anderes beginnt von vorn. */
export const setRide = (id: string | null, running: boolean) => {
  if (id === now.id && running === now.running) return;
  const time = id === now.id ? rideTime() : 0;
  now = { id, running };
  origin = clock() - time;
  held = time;
  watchers.forEach((watcher) => watcher());
};
const watch = (watcher: () => void) => {
  watchers.add(watcher);
  return () => void watchers.delete(watcher);
};
const REST: Now = { id: null, running: false };
export const useRideNow = () => useSyncExternalStore(watch, () => now, () => REST);
