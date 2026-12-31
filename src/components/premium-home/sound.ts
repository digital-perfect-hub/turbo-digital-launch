import { useSyncExternalStore } from "react";

/**
 * Ton gibt es auf der Seite nur auf Wunsch und nie zweimal zugleich: Wer anfängt, hält den anderen an. Solange jemand spricht, ruht auch
 * die Bewegung daneben (siehe Automations.tsx).
 */
type Speaker = { id: string; stop: () => void };
let speaker: Speaker | null = null;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listener) => listener());

export const claimSound = (id: string, stop: () => void) => {
  const last = speaker;
  speaker = { id, stop };
  if (last && last.id !== id) last.stop();
  tell();
};
export const releaseSound = (id: string) => {
  if (speaker?.id !== id) return;
  speaker = null;
  tell();
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
/** Kennung dessen, was gerade Ton hat, sonst null. */
export const useSpeaker = () => useSyncExternalStore(subscribe, () => speaker?.id ?? null, () => null);
