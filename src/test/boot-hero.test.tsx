import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { HeroCopy } from "@/components/premium-home/HeroCopy";
import { HERO_TALL, HERO_WIDE } from "@/components/premium-home/content";
import { COOKIE_CONSENT_STORAGE_KEY } from "@/lib/cookie-consent";

const index = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

// Der Text im Ladebild ist im Skript als Liste von Zeichenketten hinterlegt.
const bootMarkup = () => {
  const list = index.match(/var copy = (\[[\s\S]*?\])\.join\(""\)/)?.[1];
  if (!list) throw new Error("Text des Ladebilds in index.html nicht gefunden");
  return (new Function(`return ${list}`)() as string[]).join("");
};

const inside = (markup: string) => {
  const root = document.createElement("div");
  root.innerHTML = markup;
  root.querySelectorAll("svg").forEach((icon) => icon.remove());
  const copy = root.querySelector(".pv-hero__copy") ?? root;
  return [...copy.querySelectorAll("*")].map((node) => ({
    className: node.className,
    text: (node.textContent ?? "").replace(/\s+/g, " ").trim(),
  }));
};

describe("Ladebild der Startseite", () => {
  it("zeigt denselben Text mit denselben Klassen wie der Einstieg der Seite", () => {
    expect(inside(bootMarkup())).toEqual(inside(renderToStaticMarkup(<HeroCopy />)));
  });

  it("enthält keine zweite Hauptüberschrift und keine Verweise, die noch nicht funktionieren", () => {
    expect(bootMarkup()).not.toMatch(/<h1|<a\s/);
  });

  it("erkennt den ersten Besuch am selben Speicherplatz wie der Cookie-Hinweis", () => {
    expect(index).toContain(`localStorage.getItem("${COOKIE_CONSENT_STORAGE_KEY}")`);
  });

  it("holt dieselben Standbilder wie der Hero-Film", () => {
    const names = [...index.matchAll(/"(hero-film-[a-z0-9-]+)"/g)].map((match) => `${match[1]}.webp`);
    expect(names).toHaveLength(2);
    expect(HERO_WIDE.poster.endsWith(names[0])).toBe(true);
    expect(HERO_TALL.poster.endsWith(names[1])).toBe(true);
  });
});

describe("Übergabe der Überschrift vom Ladebild an die Seite", () => {
  afterEach(() => {
    cleanup();
    document.body.innerHTML = "";
    delete (Element.prototype as { getAnimations?: unknown }).getAnimations;
  });

  // jsdom kennt keine laufenden Einblendungen. Jede Zeile bekommt deshalb eine nachgestellte mit eigener Startzeit.
  // reported: Der Browser meldet die Startzeit im Ladebild erst später, obwohl die Zeile dort schon läuft.
  const withAnimations = (bootStart: number | null, reported?: Promise<void>) => {
    const running = new Map<Element, { startTime: number | null; ready: Promise<unknown> }>();
    Element.prototype.getAnimations = function (this: Element) {
      if (!this.matches(".pm-line > span")) return [];
      if (!running.has(this)) {
        const line = { startTime: this.closest("#dp-app-boot") && !reported ? bootStart : null, ready: Promise.resolve() as Promise<unknown> };
        if (this.closest("#dp-app-boot") && reported) line.ready = reported.then(() => { line.startTime = bootStart; });
        running.set(this, line);
      }
      return [running.get(this)] as unknown as Animation[];
    };
  };
  const starts = (root: Element) => [...root.querySelectorAll(".pm-line > span")].map((line) => line.getAnimations()[0].startTime);

  it("lässt jede Zeile dort weiterlaufen, wo sie im Ladebild gerade ist", () => {
    withAnimations(1234);
    document.body.innerHTML = `<div id="dp-app-boot">${bootMarkup()}</div>`;
    expect(starts(render(<HeroCopy />).container)).toEqual([1234, 1234, 1234]);
  });

  it("holt die Startzeit nach, wenn der Browser sie unter Last erst später meldet", async () => {
    let report = () => {};
    withAnimations(1234, new Promise((done) => { report = done; }));
    document.body.innerHTML = `<div id="dp-app-boot">${bootMarkup()}</div>`;
    const { container } = render(<HeroCopy />);
    expect(starts(container)).toEqual([null, null, null]);
    report();
    await waitFor(() => expect(starts(container)).toEqual([1234, 1234, 1234]));
  });

  it("beginnt von selbst, wenn das Ladebild keinen Text gezeigt hat", () => {
    withAnimations(null);
    expect(starts(render(<HeroCopy />).container)).toEqual([null, null, null]);
  });
});
