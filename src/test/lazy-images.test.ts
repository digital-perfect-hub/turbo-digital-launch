import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

// React setzt die Angaben eines Elements in der Reihenfolge, in der sie im Code stehen. Steht `src` vor `loading="lazy"`, lädt
// Chrome ein Bild sofort, sobald seine Adresse ein zweites Mal auf der Seite vorkommt, auch weit unterhalb des Bildschirms. Auf der
// Startseite teilte sich der Film im Einstieg dadurch die Leitung mit solchen Bildern und lief am langsamen Telefon später an.

const dir = resolve(process.cwd(), "src/components/premium-home");

describe("Nachladende Bilder", () => {
  it("nennen loading vor src", () => {
    const tags = readdirSync(dir)
      .filter((name) => name.endsWith(".tsx"))
      .flatMap((name) => (readFileSync(join(dir, name), "utf8").match(/<img\s(?:(?!\/>)[\s\S])*/g) ?? []).map((tag) => `${name}: ${tag}`))
      .filter((tag) => tag.includes('loading="lazy"'));
    expect(tags.length).toBeGreaterThan(12);
    expect(tags.filter((tag) => tag.indexOf(" src=") < tag.indexOf(' loading="lazy"'))).toEqual([]);
  });
});
