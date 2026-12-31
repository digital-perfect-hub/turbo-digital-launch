import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Platforms } from "@/components/premium-home/Platforms";
import { PROJECTS } from "@/components/premium-home/content";

/**
 * Die Projektreihe mit nachgestelltem Scrollen: Jede Fläche ist 100 breit, weiches Gleiten braucht 600 ms und meldet sich alle 50 ms.
 */
describe("Blättern durch die Projekte", () => {
  const STEP = 100;
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
    vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
    vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(function (this: HTMLElement) {
      return this.parentElement ? [...this.parentElement.children].indexOf(this) * STEP : 0;
    });
    let glide = 0;
    HTMLElement.prototype.scrollTo = function (this: HTMLElement, to?: ScrollToOptions | number) {
      if (typeof to !== "object") return;
      window.clearInterval(glide);
      const [from, left] = [this.scrollLeft, to.left ?? 0];
      const place = (part: number) => {
        this.scrollLeft = from + (left - from) * part;
        this.dispatchEvent(new Event("scroll"));
      };
      if (to.behavior !== "smooth") return place(1);
      let count = 0;
      glide = window.setInterval(() => {
        count += 1;
        place(count / 12);
        if (count === 12) window.clearInterval(glide);
      }, 50);
    } as typeof HTMLElement.prototype.scrollTo;
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
    delete (HTMLElement.prototype as { scrollTo?: unknown }).scrollTo;
  });

  const pass = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
  const pick = (index: number) => fireEvent.click(screen.getByRole("button", { name: PROJECTS[index].name }));
  const shown = () => document.querySelector(".pv-names button[aria-current]")?.textContent;

  // 700 ms nach dem ersten Klick ist das Gleiten gerade zu Ende, die Reihe gilt aber noch nicht als ruhend.
  it.each([0, 300, 550, 620, 700, 760, 1200])("landet beim zuletzt gewählten Projekt, wenn %i ms nach einem Klick der nächste kommt", async (pause) => {
    render(<MemoryRouter><Platforms docking={false} landed={false} handed={false} soft={false} panelRef={() => {}} onHome={() => {}} /></MemoryRouter>);
    pick(1);
    await pass(pause);
    pick(8);
    await pass(1500);
    expect(shown()).toBe(PROJECTS[8].name);
    pick(9);
    await pass(pause);
    pick(2);
    await pass(1500);
    expect(shown()).toBe(PROJECTS[2].name);
  });
});
