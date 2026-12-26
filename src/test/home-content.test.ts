import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import * as content from "@/components/premium-home/content";
import { PREMIUM_PAGES } from "@/components/premium-home/pages";

const { AUTOMATIONS, AUTO_STATIONS, CLIENT_PROJECTS, FIELDS, GROUPS, HERO_TALL, HERO_WIDE, OWN_PLATFORMS, PRODUCTION, PROJECTS, SYSTEM_NODES } = content;

// Alle Medienpfade, die irgendwo in den Inhalten stehen, auch in verschachtelten Listen.
const mediaPaths = (value: unknown, found = new Set<string>()): Set<string> => {
  if (typeof value === "string") {
    for (const match of value.matchAll(/\/media\/[\w./-]+\.(?:webp|mp4|jpg|png)/g)) found.add(match[0]);
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((entry) => mediaPaths(entry, found));
  }
  return found;
};

// Eine eigene Website oder eine vorhandene Seite dieser Website.
const reachable = (href: string) => /^https:\/\//.test(href) || Object.keys(PREMIUM_PAGES).includes(href.slice(1));

describe("Inhalte der Startseite", () => {
  it("beginnt am Telefon mit Maria in Creator Studio, am Rechner mit RankScout", () => {
    expect(HERO_TALL.films.map((film) => film.id)).toEqual(["creator-studio", "rank-scout", "tiertarif", "pudel-schulz", "media-bro"]);
    expect(HERO_WIDE.films.map((film) => film.id)).toEqual(["rank-scout", "tiertarif", "creator-studio", "pudel-schulz", "media-bro"]);
  });

  it("zeigt im Einstieg nur eigene Plattformen, denn darüber steht „Unser eigenes Portfolio“", () => {
    const own = PROJECTS.filter((project) => project.group === "own").map((project) => project.id);
    [...HERO_TALL.films, ...HERO_WIDE.films].forEach((film) => expect(own).toContain(film.id));
  });

  it("hat aufsteigende Kapitel, die vor dem Ende des Films beginnen", () => {
    for (const reel of [HERO_TALL, HERO_WIDE]) {
      const starts = reel.films.map((film) => film.start);
      expect(starts).toEqual([...starts].sort((a, b) => a - b));
      expect(starts[0]).toBe(0);
      expect(starts[starts.length - 1]).toBeLessThan(reel.wrap);
      expect(reel.wrap).toBeLessThan(reel.duration);
    }
  });

  it("verweist nur auf Bilder und Filme, die es gibt", () => {
    const paths = [...mediaPaths(content)];
    expect(paths.length).toBeGreaterThan(40);
    expect(paths.filter((path) => !existsSync(resolve(process.cwd(), `public${path}`)))).toEqual([]);
  });

  it("führt jeden Leistungsbereich auf vorhandene Seiten und belegt ihn mit vorhandenen Projekten", () => {
    const pages = Object.keys(PREMIUM_PAGES).map((slug) => `/${slug}`);
    const projects = PROJECTS.map((project) => project.id);
    expect(FIELDS.map((field) => field.key)).toEqual(["software", "ki", "plattformen", "seo"]);
    FIELDS.forEach((field) => {
      expect(field.links.length).toBeGreaterThan(0);
      field.links.forEach((link) => expect(pages).toContain(link.href));
      expect(field.proof.length).toBeGreaterThan(0);
      field.proof.forEach((id) => expect(projects).toContain(id));
    });
  });

  it("enthält alle zehn Projekte, jedes mit Aufgabe, Umfang und Anteil", () => {
    expect(PROJECTS.map((project) => project.id)).toEqual([
      "creator-studio", "rank-scout", "tiertarif", "pudel-schulz", "media-bro", "pv-lead-system", "sternencode", "mm-pools", "seedsnmore", "kraftstamm",
    ]);
    expect(PROJECTS.filter((project) => project.group === "client").map((project) => project.id)).toEqual(["sternencode", "mm-pools", "seedsnmore", "kraftstamm"]);
    PROJECTS.forEach((project) => {
      expect(GROUPS.map((group) => group.key)).toContain(project.group);
      expect(project.problem.length).toBeGreaterThan(40);
      expect(project.built.length).toBeGreaterThan(1);
      expect(project.share.length).toBeGreaterThan(10);
      if (project.href) expect(reachable(project.href)).toBe(true);
    });
  });

  it("zeigt auf den Unterseiten nur Projekte, die öffentlich erreichbar sind", () => {
    [...OWN_PLATFORMS, ...CLIENT_PROJECTS].forEach((project) => expect(reachable(project.href ?? "")).toBe(true));
    expect(OWN_PLATFORMS.length + CLIENT_PROJECTS.length).toBeGreaterThan(7);
  });

  it("zeigt je Automatisierung einen Schritt pro Station und echte Ergebnisse", () => {
    expect(AUTOMATIONS.map((item) => item.key)).toEqual(["facebook", "pinterest"]);
    AUTOMATIONS.forEach((item) => {
      expect(item.steps).toHaveLength(AUTO_STATIONS.length);
      expect(item.results.length).toBeGreaterThan(2);
      item.results.forEach((result) => expect(result.when).toMatch(/^\d{2}\.\d{2}\.\d{4}/));
    });
  });

  it("verbindet in der Aufbau-Grafik nur Bausteine, die es gibt, und hängt jedes Projekt an Digital-Perfect", () => {
    const ids = SYSTEM_NODES.map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    SYSTEM_NODES.forEach((node) => {
      expect(node.links.length).toBeGreaterThan(0);
      node.links.forEach((link) => expect(ids).toContain(link));
      expect(node.links).not.toContain(node.id);
    });
    PROJECTS.forEach((project) => expect(SYSTEM_NODES.find((node) => node.id === project.id)?.links).toContain("digital-perfect"));
  });

  it("mischt in der gezeigten Produktion Szenen mit Maria und freie Szenen", () => {
    expect(new Set(PRODUCTION.scenes.map((scene) => scene.kind)).size).toBe(2);
    expect(PRODUCTION.seconds % PRODUCTION.scenes.length).toBe(0);
  });
});
