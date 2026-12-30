import { describe, expect, it } from "vitest";
import { PREMIUM_PAGES } from "@/components/premium-home/pages";
import { COST_POINTS } from "@/components/premium-home/content";

// Die festen Premium-Unterseiten: Titel und Beschreibung passen vollständig in die Grenzen der Suchergebnisse (60 und 155 Zeichen),
// damit nichts mitten im Wort endet, und die Texte versprechen keine Nennungen in KI-Antworten. Die Seite von Creator Studio sagt klar,
// was der Kunde selbst mitbringt.

describe("die Kopfdaten der Premium-Unterseiten", () => {
  it("passen ohne Kürzung in Titel und Beschreibung", () => {
    for (const [slug, page] of Object.entries(PREMIUM_PAGES)) {
      expect(page.seoTitle.length, `Titel von /${slug}`).toBeLessThanOrEqual(60);
      expect(page.seoDescription.length, `Beschreibung von /${slug}`).toBeLessThanOrEqual(155);
      expect(page.seoTitle, `Titel von /${slug}`).toMatch(/\| Digital-Perfect$/);
    }
  });

  it("versprechen keine Nennung durch KI-Systeme", () => {
    const texts = JSON.stringify(PREMIUM_PAGES) + JSON.stringify(COST_POINTS);
    expect(texts).not.toMatch(/gefunden werden \|/);
    expect(texts).not.toMatch(/kennen, verstehen und nennen|kennen, richtig verstehen und in ihren Antworten nennen\./);
  });

  it("sagen beim Creator Studio, was der Preis nicht umfasst und was der Kunde dafür braucht", () => {
    const page = PREMIUM_PAGES["creator-studio"];
    const answers = page.faq.map((entry) => `${entry.q} ${entry.a}`).join("\n");
    expect(answers).toMatch(/API-Konto/);
    expect(answers).toMatch(/Higgsfield-Abo (reicht|genügt) (dafür )?nicht/);
    expect(answers).toMatch(/schlagen (wir )?nichts auf/);
    expect(page.steps).toHaveLength(4);
    // Kein eigenes Guthaben mehr: Das Wort steht nur für das Konto des Kunden bei Higgsfield, und Beträge des Tarifs stehen in keiner Antwort.
    const texts = JSON.stringify(page) + JSON.stringify(COST_POINTS);
    expect(texts).not.toMatch(/Credits?\b/);
    expect(texts).not.toMatch(/\d+(,\d+)?\s?(€|Euro)/);
  });
});
