import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import * as content from "@/components/premium-home/content";
import { PREMIUM_PAGES } from "@/components/premium-home/pages";

const { CLIENT_PROJECTS, FIELDS, FLOWS, FLOW_STATIONS, GROUP_LABEL, HERO_TALL, HERO_WIDE, OWN_PLATFORMS, PROJECTS } = content;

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
    expect(HERO_TALL.films.map((film) => film.id)).toEqual(["creator-studio", "rank-scout", "tiertarif", "pudel-schulz", "sternencode"]);
    expect(HERO_WIDE.films.map((film) => film.id)).toEqual(["rank-scout", "tiertarif", "creator-studio", "pudel-schulz", "sternencode"]);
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
      "rank-scout", "tiertarif", "creator-studio", "pudel-schulz", "sternencode", "media-bro", "pv-lead-system", "mm-pools", "seedsnmore", "kraftstamm",
    ]);
    PROJECTS.forEach((project) => {
      expect(Object.keys(GROUP_LABEL)).toContain(project.group);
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

  it("zeigt je Beispielablauf fünf Stationen und die Freigabe an vierter Stelle", () => {
    expect(FLOW_STATIONS[3]).toBe("Du entscheidest");
    FLOWS.forEach((flow) => expect(flow.steps).toHaveLength(FLOW_STATIONS.length));
  });
});
