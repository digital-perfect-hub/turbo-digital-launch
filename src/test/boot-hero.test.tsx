import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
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

// Das Skript im Kopf der Seite läuft, bevor es das Ladebild gibt; ein zweites, winziges direkt dahinter setzt den Text ein.
describe("Text im Ladebild", () => {
  const scripts = [...index.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]);
  const settings = (value: string) => [{ key: "is_maintenance_mode", value }];
  let answer: (rows: unknown) => void;
  let fontLoaded: () => void;

  // fonts: Der Browser kennt die Schrift schon oder lädt sie noch.
  const load = (hostname: string, fonts: "da" | "unterwegs" = "da") => {
    document.head.innerHTML = '<link id="dp-boot-font" href="/assets/schrift.woff2">';
    document.body.innerHTML = '<div id="dp-app-boot"></div>';
    const loading = fonts === "da" ? Promise.resolve([]) : new Promise((done) => { fontLoaded = () => done([]); });
    Object.defineProperty(document, "fonts", { configurable: true, value: { load: () => loading } });
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    vi.stubGlobal("fetch", (url: string) => new Promise((done) => {
      if (url.includes("/site_settings?")) answer = (rows) => done({ ok: true, json: () => Promise.resolve(rows) });
    }));
    const source = scripts.join(";\n").replace("%VITE_SUPABASE_URL%", "https://beispiel.test").replace("%VITE_SUPABASE_PUBLISHABLE_KEY%", "oeffentlich");
    new Function("location", source)({ hostname, pathname: "/", search: "" });
  };
  const shown = () => document.querySelector("#dp-app-boot .pv-h1") !== null;
  const settle = () => new Promise((done) => setTimeout(done, 0));
  afterEach(() => {
    vi.unstubAllGlobals();
    delete (document as { fonts?: unknown }).fonts;
    document.head.innerHTML = "";
    document.body.innerHTML = "";
    document.documentElement.className = "";
    delete (window as { __dpBoot?: unknown }).__dpBoot;
    delete (window as { __dpBootText?: unknown }).__dpBootText;
  });

  it("zeigt kein Bild", () => {
    expect(index.match(/<style>[\s\S]*?<\/style>/)?.[0]).not.toMatch(/url\(|poster/);
    expect(index).not.toContain("--dp-boot-poster");
  });

  it("steht auf der Vorschau sofort da, ohne auf die Datenbank zu warten", async () => {
    load("preview.digital-perfect.com");
    await settle();
    expect(shown()).toBe(true);
  });

  it("holt die Schrift der Überschrift vorab und zeigt den Text erst mit ihr", async () => {
    load("preview.digital-perfect.com", "unterwegs");
    expect(document.querySelector('link[rel="preload"][as="font"]')?.getAttribute("href")).toContain("/assets/schrift.woff2");
    await settle();
    expect(shown()).toBe(false);
    fontLoaded();
    await settle();
    expect(shown()).toBe(true);
  });

  it("wartet nicht ewig auf die Schrift", async () => {
    vi.useFakeTimers();
    load("preview.digital-perfect.com", "unterwegs");
    await vi.advanceTimersByTimeAsync(1000);
    vi.useRealTimers();
    expect(shown()).toBe(true);
  });

  it("wartet auf der öffentlichen Adresse auf die Einstellungen und kommt dann ohne Umweg", async () => {
    load("digital-perfect.com");
    await settle();
    expect(shown()).toBe(false);
    answer(settings("false"));
    await settle();
    expect(shown()).toBe(true);
  });

  it("bleibt im Wartungsmodus für Besucher weg", async () => {
    load("digital-perfect.com");
    answer(settings("true"));
    await settle();
    expect(shown()).toBe(false);
  });
});
