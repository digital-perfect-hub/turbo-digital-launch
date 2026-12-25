import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import * as content from "@/components/premium-home/content";
import { PREMIUM_PAGES } from "@/components/premium-home/pages";

const { FIELDS, FLOWS, FLOW_STATIONS, HERO_TALL, HERO_WIDE, PLATFORM_CARDS } = content;

// Alle Medienpfade, die irgendwo in den Inhalten stehen, auch in verschachtelten Listen.
const mediaPaths = (value: unknown, found = new Set<string>()): Set<string> => {
  if (typeof value === "string") {
    for (const match of value.matchAll(/\/media\/[\w./-]+\.(?:webp|mp4|jpg|png)/g)) found.add(match[0]);
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((entry) => mediaPaths(entry, found));
  }
  return found;
};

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

  it("führt jeden Leistungsbereich auf eine vorhandene Seite", () => {
    const pages = Object.keys(PREMIUM_PAGES).map((slug) => `/${slug}`);
    expect(FIELDS).toHaveLength(4);
    FIELDS.forEach((field) => expect(pages).toContain(field.href));
    expect(PLATFORM_CARDS).toHaveLength(3);
  });

  it("zeigt je Beispielablauf fünf Stationen und die Freigabe an vierter Stelle", () => {
    expect(FLOW_STATIONS[3]).toBe("Du entscheidest");
    FLOWS.forEach((flow) => expect(flow.steps).toHaveLength(FLOW_STATIONS.length));
  });
});
