import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FilmStage } from "@/components/premium-home/media";
import { HERO_NOTE, HERO_OWN, HERO_TALL } from "@/components/premium-home/content";

// Der Einstieg beginnt dunkel, nur der Text steht. Ein stehendes Bild darf beim Laden nicht aufblitzen: Der Film blendet ein, sobald
// er läuft. Das Standbild springt nur ein, wenn der Browser den Film nicht startet oder er zu lange braucht.
describe("Einstieg: Film und Standbild beim Laden", () => {
  let start: () => Promise<void>;
  beforeEach(() => {
    vi.useFakeTimers();
    start = () => new Promise(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => start());
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    document.body.classList.add("dp-app-ready");
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
    document.body.classList.remove("dp-app-ready");
    document.body.innerHTML = "";
  });

  const stage = () => {
    const { container } = render(<FilmStage reel={HERO_TALL} own={HERO_OWN} note={HERO_NOTE} />);
    const root = container.querySelector(".pv-stage") as HTMLElement;
    const film = container.querySelector("video") as HTMLVideoElement;
    const still = container.querySelector(".pv-stage__poster") as HTMLImageElement;
    return { film, still, lit: () => root.classList.contains("is-lit") };
  };
  const settle = () => act(async () => { await vi.advanceTimersByTimeAsync(0); });

  it("zeigt das Standbild nicht, solange der Film noch anläuft", async () => {
    const { still, lit } = stage();
    fireEvent.load(still);
    await settle();
    expect(lit()).toBe(false);
  });

  it("blendet den Film ein, sobald er läuft", async () => {
    const { film, lit } = stage();
    fireEvent.playing(film);
    await settle();
    expect(lit()).toBe(true);
  });

  it("blendet das geladene Standbild ein, wenn der Browser den Film nicht startet", async () => {
    start = () => Promise.reject(new DOMException("nur nach Berührung", "NotAllowedError"));
    const { still, lit } = stage();
    await settle();
    expect(lit()).toBe(false);
    fireEvent.load(still);
    await settle();
    expect(lit()).toBe(true);
  });

  it("nimmt das Standbild, wenn der Film zu lange braucht", async () => {
    const { still, lit } = stage();
    fireEvent.load(still);
    await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
    expect(lit()).toBe(true);
  });

  const underBoot = () => {
    document.body.classList.remove("dp-app-ready");
    const boot = document.createElement("div");
    boot.id = "dp-app-boot";
    document.body.appendChild(boot);
  };

  it("bleibt dunkel, solange das Ladebild über der Seite liegt", async () => {
    underBoot();
    const { still, lit } = stage();
    fireEvent.load(still);
    await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
    expect(lit()).toBe(false);
  });

  it("läuft unter dem Ladebild schon an und beginnt bei der Übergabe von vorn", async () => {
    underBoot();
    const { film, lit } = stage();
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
    fireEvent.playing(film);
    film.currentTime = 2.4;
    await act(async () => { document.body.classList.add("dp-app-ready"); await vi.advanceTimersByTimeAsync(0); });
    expect(lit()).toBe(true);
    expect(film.currentTime).toBe(0);
  });
});
