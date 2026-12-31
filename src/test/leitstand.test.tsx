import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Automations } from "@/components/premium-home/Automations";
import { speechOf, spokenAt } from "@/components/premium-home/callTiming";
import { AUTOMATIONS, PROJECTS, SYSTEM_NODES, WATCH, WATCH_CALL } from "@/components/premium-home/content";
import { setMediaChoice } from "@/components/premium-home/media";

// KI-Leitstand: überwacht unsere Websites und ruft von selbst an. Auf der Startseite steht dazu ein erfundenes Beispielgespräch.

describe("Inhalt des Leitstands", () => {
  it("steht als dritte Automatisierung da und erklärt den Weg bis zum Anruf in fünf Stationen", () => {
    expect(AUTOMATIONS.map((item) => item.key)).toEqual(["facebook", "pinterest", "leitstand"]);
    expect(WATCH.stations).toEqual(["Wache", "Gegenprobe", "Anruf", "Gespräch", "Entscheidung"]);
    expect(WATCH.steps).toHaveLength(5);
  });

  it("nennt im Beispiel kein echtes Projekt und sagt, dass es erfunden ist", () => {
    const words = JSON.stringify([WATCH, WATCH_CALL]);
    PROJECTS.forEach((project) => expect(words.toLowerCase()).not.toContain(project.name.toLowerCase()));
    expect(words).not.toMatch(/rank|tier|pudel|media-?bro|stern|kraft|seeds|\bpool/i);
    expect(WATCH.note).toMatch(/Beispiel/);
    expect(WATCH.note).toMatch(/erfunden/);
  });

  it("verspricht nur, was der Leitstand kann: melden und antworten, nicht ändern oder freigeben", () => {
    expect(WATCH.steps[4].text).toMatch(/ändert nichts/);
    expect(JSON.stringify([WATCH, WATCH_CALL])).not.toMatch(/behebt|repariert|startet .* neu|garantiert/i);
  });

  it("hängt in der Aufbau-Grafik an Digital-Perfect, am Server und an den überwachten Websites", () => {
    const node = SYSTEM_NODES.find((item) => item.id === "leitstand");
    expect(node?.links).toEqual(expect.arrayContaining(["digital-perfect", "server", "rank-scout", "tiertarif", "pudel-schulz", "media-bro"]));
    expect(SYSTEM_NODES.find((item) => item.id === "server")?.links).toContain("leitstand");
  });
});

describe("Sprechtempo", () => {
  const { lines, total } = speechOf(WATCH_CALL.lines);

  it("lässt eine Stimme nach der anderen reden, in ruhigem Tempo", () => {
    lines.forEach((line, index) => {
      expect(line.until).toBeGreaterThan(line.from);
      if (index) expect(line.from).toBeGreaterThan(lines[index - 1].until);
      const perSecond = line.words.length / ((line.until - line.from) / 1000);
      expect(perSecond).toBeGreaterThan(1.6);
      expect(perSecond).toBeLessThan(3.6);
    });
    expect(total).toBeGreaterThan(lines[lines.length - 1].until);
    expect(total).toBeLessThan(50_000);
  });

  it("weiß zu jedem Zeitpunkt, wer spricht und bis zu welchem Wort", () => {
    expect(spokenAt(lines, 0)).toEqual({ line: -1, words: 0 });
    expect(spokenAt(lines, lines[1].from + 1)).toEqual({ line: 1, words: 1 });
    expect(spokenAt(lines, lines[1].until)).toEqual({ line: 1, words: lines[1].words.length });
    expect(spokenAt(lines, total)).toEqual({ line: lines.length, words: 0 });
  });
});

describe("Anruf auf der Startseite", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private tell: (entries: { isIntersecting: boolean; target: Element }[]) => void) {}
      observe(target: Element) { this.tell([{ isIntersecting: true, target }]); }
      unobserve() {}
      disconnect() {}
    });
  });
  afterEach(() => {
    cleanup();
    act(() => setMediaChoice(true));
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });
  const pass = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
  const open = async () => {
    const view = render(<Automations />);
    fireEvent.click(screen.getByRole("button", { name: "KI-Leitstand" }));
    await pass(50);
    return { ...view, call: view.container.querySelector(".pv-call") as HTMLElement };
  };
  const said = (call: HTMLElement) => [...call.querySelectorAll(".pv-call__line")].map((node) => node.querySelector(".is-said")?.textContent ?? "");

  it("kennzeichnet das Gespräch schon in der Überschrift als Beispiel", async () => {
    await open();
    expect(screen.getByRole("heading", { name: /^Beispiel: / })).toBeTruthy();
  });

  it("zeigt das ganze Gespräch von Anfang an als Text, auch bevor es gesprochen ist", async () => {
    const { call, container } = await open();
    WATCH_CALL.lines.forEach((line) => expect(call.textContent).toContain(line.text));
    expect(within(call).getAllByText(/^(Leitstand|Markus)$/)).toHaveLength(WATCH_CALL.lines.length);
    expect(container.querySelector(".pv-day")).toBeNull();
    expect(container.querySelectorAll(".pv-day__sum dt")).toHaveLength(WATCH_CALL.facts.length);
  });

  it("klingelt zuerst, spricht dann Satz für Satz und meldet am Ende, dass alles wieder läuft", async () => {
    const { call } = await open();
    expect(call.textContent).toContain("ruft an");
    expect(said(call).join("")).toBe("");
    await pass(6000);
    expect(call.textContent).toContain("im Gespräch");
    expect(said(call)[0].length).toBeGreaterThan(10);
    expect(said(call)[1]).toBe("");
    await pass(60_000);
    expect(call.textContent).toContain("aufgelegt");
    expect(said(call)).toEqual(WATCH_CALL.lines.map((line) => line.text));
    expect(call.querySelector(".pv-call__after.is-here")?.textContent).toContain(WATCH_CALL.after.text);
    fireEvent.click(screen.getByRole("button", { name: "Gespräch noch mal abspielen" }));
    expect(call.textContent).toContain("ruft an");
    await pass(6000);
    expect(said(call)[0].length).toBeGreaterThan(10);
  });

  it("lässt sich anhalten und läuft danach an derselben Stelle weiter", async () => {
    const { call } = await open();
    await pass(6000);
    fireEvent.click(screen.getByRole("button", { name: "Gespräch anhalten" }));
    const held = said(call)[0];
    await pass(5000);
    expect(said(call)[0]).toBe(held);
    fireEvent.click(screen.getByRole("button", { name: "Gespräch abspielen" }));
    await pass(1500);
    expect(said(call)[0].length).toBeGreaterThan(held.length);
    expect(said(call)[0].startsWith(held)).toBe(true);
  });

  it("steht ohne bewegte Medien gleich fertig da", async () => {
    act(() => setMediaChoice(false));
    const { call } = await open();
    expect(said(call)).toEqual(WATCH_CALL.lines.map((line) => line.text));
    expect(call.textContent).toContain("aufgelegt");
    fireEvent.click(screen.getByRole("button", { name: "Gespräch abspielen" }));
    expect(call.textContent).toContain("ruft an");
  });
});
