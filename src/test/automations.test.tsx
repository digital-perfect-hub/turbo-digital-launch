import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Automations } from "@/components/premium-home/Automations";
import { POSTERS } from "@/components/premium-home/content";

afterEach(cleanup);

describe("Automatisierungen auf der Startseite", () => {
  it("zeigt den Tag beider Poster als Zeitleiste, ohne Bilder aus den Beiträgen", () => {
    const { container } = render(<Automations />);
    // Das Standbild des Films darf es geben, Bilder aus Beiträgen nicht.
    expect(container.querySelector(".pv-run__track img, .pv-out img")).toBeNull();
    expect(screen.getByRole("img", { name: /Beispieltag/ })).toBeTruthy();
    POSTERS.forEach((item) => expect(container.querySelectorAll(`.pv-day__lane--${item.key} i`)).toHaveLength(item.day.times.length));
    expect(container.textContent).toContain("12–18");
    expect(container.textContent).toContain("bis zu 540 im Monat");
    expect(container.textContent).toContain("rund 90 im Monat");
  });
});
