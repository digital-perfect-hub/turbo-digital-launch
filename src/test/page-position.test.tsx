import { lazy, Suspense } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { usePagePosition } from "@/components/premium-home/Shell";

const Home = () => {
  usePagePosition();
  return <Link to="/leistungen">Leistungen</Link>;
};
const Ready = () => {
  usePagePosition();
  return <p>Alle Leistungen</p>;
};
// Kommt nie an: so, als wäre die Verbindung langsam.
const Slow = lazy(() => new Promise<{ default: typeof Ready }>(() => undefined));

const jump = vi.fn();
const scrollBy = (top: number) => {
  Object.defineProperty(window, "scrollY", { configurable: true, value: top });
  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
};
const site = (next: JSX.Element) =>
  render(
    <BrowserRouter>
      <Suspense fallback={<p>Bitte kurz warten</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/leistungen" element={next} />
        </Routes>
      </Suspense>
    </BrowserRouter>,
  );

describe("Stelle auf der Seite beim Zurückgehen", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
    vi.stubGlobal("scrollTo", jump);
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    jump.mockReset();
  });

  it("führt an die letzte Stelle zurück", async () => {
    site(<Ready />);
    scrollBy(4317);
    fireEvent.click(screen.getByText("Leistungen"));
    await screen.findByText("Alle Leistungen");
    expect(jump).toHaveBeenLastCalledWith({ top: 0, behavior: "instant" });
    scrollBy(0);
    window.history.back();
    await screen.findByText("Leistungen");
    expect(jump).toHaveBeenLastCalledWith({ top: 4317, behavior: "instant" });
  });

  it("auch dann, wenn die nächste Seite beim Zurückgehen noch lädt", async () => {
    site(<Slow />);
    scrollBy(4317);
    fireEvent.click(screen.getByText("Leistungen"));
    await screen.findByText("Bitte kurz warten");
    // Die Startseite ist jetzt nur versteckt. Das Fenster ist dadurch kürzer und steht ganz oben.
    scrollBy(0);
    jump.mockReset();
    window.history.back();
    await waitFor(() => expect(screen.queryByText("Bitte kurz warten")).toBeNull());
    expect(jump).toHaveBeenLastCalledWith({ top: 4317, behavior: "instant" });
  });

  it("lässt Sprungmarken innerhalb der Seite in Ruhe", async () => {
    site(<Ready />);
    scrollBy(1200);
    act(() => {
      window.history.pushState({ key: "marke" }, "", "/#projekte");
      window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
    });
    scrollBy(900);
    jump.mockReset();
    window.history.back();
    await waitFor(() => expect(window.location.hash).toBe(""));
    await act(async () => undefined);
    expect(jump).not.toHaveBeenCalled();
  });
});
