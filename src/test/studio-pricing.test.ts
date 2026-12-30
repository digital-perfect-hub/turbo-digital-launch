import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { PRICING_RELEASED, euro, isPreviewHost, planPoints, planQuotas, pricingReleased, showsPricing, usablePricing, yearNote } from "@/components/premium-home/Pricing";
import planned from "@/components/premium-home/pricing-preview.json";

// Die Preise von Creator Studio auf der Website: Sie kommen aus der Preisliste des Studios, stehen nie im Code, und die geplante
// Liste erscheint nur auf der Vorschau.

const planOf = (key: string) => planned.plans.find((plan) => plan.key === key)!;

describe("Preise von Creator Studio", () => {
  it("nimmt nur eine eingeschaltete Preisliste, bei der Kunden ihren eigenen Schlüssel mitbringen", () => {
    expect(usablePricing({ active: false })).toBe(false);
    expect(usablePricing({ active: true, billing: "own_key", plans: [] })).toBe(false);
    expect(usablePricing({ ...planned, billing: "credits" })).toBe(false);
    expect(usablePricing({ ...planned, plans: [{ key: "creator", name: "Creator" }] })).toBe(false);
    expect(usablePricing(null)).toBe(false);
    expect(usablePricing(planned)).toBe(true);
  });

  it("blendet die Preistabelle auf der Website aus, solange der Verkauf nicht ausdrücklich freigegeben ist", () => {
    expect(PRICING_RELEASED).toBe(false);
    for (const value of [undefined, "", "1", "false"]) expect(pricingReleased(value)).toBe(false);
    expect(pricingReleased("true")).toBe(true);
    expect(showsPricing(false, "digital-perfect.com")).toBe(false);
    expect(showsPricing(false, "www.digital-perfect.com")).toBe(false);
    expect(showsPricing(true, "digital-perfect.com")).toBe(true);
  });

  it("zeigt die geplante Preisliste nur auf der Vorschau und lokal", () => {
    expect(isPreviewHost("preview.digital-perfect.com")).toBe(true);
    expect(isPreviewHost("localhost")).toBe(true);
    expect(isPreviewHost("digital-perfect.com")).toBe(false);
    expect(isPreviewHost("www.digital-perfect.com")).toBe(false);
    expect(showsPricing(false, "preview.digital-perfect.com")).toBe(true);
  });

  it("beschreibt einen Tarif aus dessen Schaltern und Kontingenten", () => {
    expect(planPoints(planOf("business"))).toEqual(expect.arrayContaining(["15 KI-Figuren", "Produkte und Produktvideos", "Social-Media-Planung im Kalender"]));
    expect(planPoints(planOf("creator"))).toContain("2 KI-Figuren");
    expect(planPoints(planOf("creator"))).not.toContain("Produkte und Produktvideos");
    expect(planQuotas(planOf("creator"))).toEqual(["10.000 Zeichen Sprecherstimme", "rund 500 Texte vom Prompt-Assistenten"]);
    expect(planQuotas({ ...planOf("creator"), voice_characters_month: 0, text_helps_month: 0 })).toEqual([]);
  });

  it("schreibt Preise wie im Deutschen üblich und rechnet den Jahrespreis ehrlich um", () => {
    expect(euro(2990)).toMatch(/^29,90\s€$/);
    expect(euro(29900)).toMatch(/^299\s€$/);
    expect(euro(149900)).toMatch(/^1\.499\s€$/);
    for (const plan of planned.plans) expect(yearNote(plan)).toBe("12 Monate zum Preis von 10");
    expect(yearNote({ ...planOf("creator"), price_year_cents: 30000 })).toMatch(/^entspricht 25\s€ pro Monat$/);
    expect(yearNote({ ...planOf("creator"), price_year_cents: 0 })).toBeNull();
    expect(yearNote({ ...planOf("creator"), price_year_cents: 12 * 2990 })).toBeNull();
  });

  it("hat keinen eigenen Preis im Code der Seite und verkauft kein Guthaben", () => {
    const source = readFileSync(resolve(__dirname, "../components/premium-home/Pricing.tsx"), "utf8");
    expect(source).not.toMatch(/\b(29[.,]90|69[.,]90|149[.,]90|299|699|1[.]?499)\b/);
    expect(source).not.toMatch(/Credits?\b|Guthaben|Listenpreis|Einkauf/);
    expect(JSON.stringify(planned)).not.toMatch(/_usd|factor|margin|advantage|credit/i);
  });
});
