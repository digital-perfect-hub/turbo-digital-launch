import { describe, expect, it } from "vitest";
import { HERO_TALL, HERO_WIDE, mediaOrigin } from "@/components/premium-home/content";

// Die Medienadresse für Videos: nur eine https-Adresse ohne Pfad zählt, alles andere lässt die Videos bei der Seite selbst.

describe("Medienadresse der Videos", () => {
  it("nimmt nur eine https-Adresse ohne Pfad an", () => {
    expect(mediaOrigin("https://media.digital-perfect.com")).toBe("https://media.digital-perfect.com");
    expect(mediaOrigin(" https://media.digital-perfect.com/ ")).toBe("https://media.digital-perfect.com");
    expect(mediaOrigin("http://media.digital-perfect.com")).toBe("");
    expect(mediaOrigin("https://media.digital-perfect.com/media")).toBe("");
    expect(mediaOrigin("javascript:alert(1)")).toBe("");
    expect(mediaOrigin(undefined)).toBe("");
  });

  it("lässt ohne Einstellung Videos und Bilder bei der Seite selbst", () => {
    expect(HERO_TALL.src).toBe("/media/studio/hero-film-v4-hoch.mp4");
    expect(HERO_WIDE.src).toBe("/media/studio/hero-film-v4-quer.mp4");
    expect(HERO_TALL.poster.startsWith("/media/studio/")).toBe(true);
  });
});
