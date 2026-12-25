import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import CookieBanner from "@/components/CookieBanner";
import { readCookieConsent } from "@/lib/cookie-consent";

// Der Hinweis lag über dem eigenen Einstellungsdialog und verdeckte dort Schalter und „Auswahl speichern“.

const banner = () => screen.getByText("Wir respektieren deine Entscheidung.").closest(".fixed");
const choice = () => {
  const saved = readCookieConsent();
  return saved && { analytics: saved.analytics, marketing: saved.marketing };
};

describe("Cookie-Hinweis", () => {
  beforeAll(() => {
    // Die Schalter messen ihre Größe, das kennt die Testumgebung nicht.
    globalThis.ResizeObserver ??= class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("speichert „Nur essenzielle“ und „Alle akzeptieren“ und verschwindet danach", () => {
    render(<CookieBanner />);
    fireEvent.click(screen.getByRole("button", { name: "Nur essenzielle" }));
    expect(choice()).toEqual({ analytics: false, marketing: false });
    expect(screen.queryByText("Wir respektieren deine Entscheidung.")).toBeNull();

    cleanup();
    window.localStorage.clear();
    render(<CookieBanner />);
    fireEvent.click(screen.getByRole("button", { name: "Alle akzeptieren" }));
    expect(choice()).toEqual({ analytics: true, marketing: true });
  });

  it("tritt hinter die Einstellungen zurück, damit eine eigene Auswahl gespeichert werden kann", async () => {
    render(<CookieBanner />);
    expect(banner()).not.toHaveClass("hidden");

    // Am Telefon steht der Weg im Text, sonst als eigene Schaltfläche. Beide öffnen denselben Dialog.
    const ways = screen.getAllByRole("button", { name: "Einstellungen" });
    expect(ways).toHaveLength(2);
    for (const way of ways) {
      fireEvent.click(way);
      await screen.findByRole("dialog");
      expect(banner()).toHaveClass("hidden");
      fireEvent.click(screen.getByRole("button", { name: "Abbrechen" }));
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      expect(banner()).not.toHaveClass("hidden");
      expect(choice()).toBeNull();
    }

    fireEvent.click(ways[0]);
    fireEvent.click(await screen.findByRole("switch", { name: "Analyse Cookies" }));
    fireEvent.click(screen.getByRole("button", { name: "Auswahl speichern" }));
    expect(choice()).toEqual({ analytics: true, marketing: false });
  });
});
