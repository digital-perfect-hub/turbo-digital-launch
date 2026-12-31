import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MotionGlobalConfig } from "framer-motion";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Automations } from "@/components/premium-home/Automations";
import { StudioDemo } from "@/components/premium-home/StudioSteps";

// Die Vorführungen zeigen ihre Bilder erst nach einem Klick. Was nicht vorab geholt wird, fehlt beim ersten Öffnen kurz:
// Dann stehen dort leere Felder. Neue Bilder in einer Vorführung gehören deshalb auch in die Liste, die vorab geladen wird.

const fetched = new Set<string>();

const shown = (root: Element) => [
  ...[...root.querySelectorAll("img")].map((node) => node.getAttribute("src") ?? ""),
  ...[...root.querySelectorAll<HTMLElement>("[style*='background-image']")].map((node) => node.style.backgroundImage.replace(/^url\(["']?|["']?\)$/g, "")),
];

beforeEach(() => {
  MotionGlobalConfig.skipAnimations = true;
  vi.stubGlobal("Image", class { set src(value: string) { fetched.add(value); } });
  // Alles gilt als sichtbar, nur die Clips nicht: Videos kann diese Umgebung nicht abspielen.
  vi.stubGlobal("IntersectionObserver", class {
    constructor(private tell: (entries: { isIntersecting: boolean; target: Element }[]) => void) {}
    observe(target: Element) { if (!target.matches(".pv-clip")) this.tell([{ isIntersecting: true, target }]); }
    unobserve() {}
    disconnect() {}
  });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  MotionGlobalConfig.skipAnimations = false;
});

describe("Bilder hinter einem Klick", () => {
  it("Vorführungen von Creator Studio", async () => {
    const { container } = render(<StudioDemo calm />);
    const title = () => container.querySelector(".pv-win__bar b")?.textContent;
    const first = shown(container);
    const later: string[] = [];
    for (const button of [...container.querySelectorAll(".pv-step")].slice(1)) {
      const before = title();
      fireEvent.click(button);
      await waitFor(() => expect(title()).not.toBe(before));
      later.push(...shown(container));
    }
    expect(new Set(later).size).toBeGreaterThan(8);
    expect([...new Set(later)].filter((src) => !first.includes(src) && !fetched.has(src))).toEqual([]);
  });

  it("Poster kommen ohne Bilder aus, sie würden das Thema verraten", () => {
    const { container } = render(<Automations />);
    // Der Film darüber handelt vom Leitstand und darf sein Standbild zeigen.
    const film = shown(container.querySelector(".pv-film") as HTMLElement);
    expect(film).toHaveLength(1);
    expect(shown(container)).toEqual(film);
    fireEvent.click(screen.getByRole("button", { name: /Pinterest/ }));
    expect(shown(container)).toEqual(film);
    expect(container.querySelectorAll(".pv-day__lane--pinterest :is(i, s)").length).toBeGreaterThan(11);
  });
});
