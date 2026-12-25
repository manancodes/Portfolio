import { currentWorld } from "./worlds";
export type Playback = "starting" | "playing" | "waiting" | "muted" | "error";

// Owned by the root layout. Only a flavour change can replace a track.
export class Score {
  private player = new Audio();
  private theme = currentWorld();
  private serial = 0;
  private enabled = true;
  private pending = false;
  private frame = 0;
  private observer = new MutationObserver(() => this.change());
  constructor(private report: (state: Playback) => void) {
    try {
      this.enabled = sessionStorage.getItem("music") !== "off";
    } catch {}
    this.player.loop = true;
    this.player.preload = this.enabled ? "auto" : "none";
    this.player.volume = 0.27;
    this.player.src = "/sound/" + this.theme + ".mp3";
    this.observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-world"],
    });
    document.addEventListener("pointerdown", this.unlock, true);
    document.addEventListener("touchend", this.unlock, true);
    document.addEventListener("click", this.unlock, true);
    document.addEventListener("keydown", this.unlock, true);
    document.addEventListener("visibilitychange", this.visibility);
    if (this.enabled) void this.play();
    else this.report("muted");
  }
  private unlock = (event: Event) => {
    if (
      !this.pending ||
      !this.enabled ||
      (event.target as Element)?.closest?.(".mix, .speaker-slot")
    )
      return;
    void this.play();
  };
  private visibility = () => {
    if (document.hidden) this.pause();
    else if (this.enabled) void this.play();
  };
  private pause() {
    this.serial++;
    this.player.pause();
  }
  private async play() {
    if (document.hidden || !this.enabled) return;
    const token = ++this.serial;
    this.pending = false;
    this.report("starting");
    try {
      await this.player.play();
      if (token === this.serial) this.report("playing");
    } catch (error) {
      if (token !== this.serial) return;
      this.pending = true;
      this.report(
        error instanceof DOMException && error.name === "NotAllowedError"
          ? "waiting"
          : "error",
      );
    }
  }
  private change() {
    const next = currentWorld();
    if (this.theme === next) return;
    this.theme = next;
    this.pause();
    cancelAnimationFrame(this.frame);
    this.player.src = "/sound/" + next + ".mp3";
    this.player.volume = 0.27;
    if (this.enabled) {
      // Soft entrance on the new score is the only theme-change sound.
      const start = performance.now();
      const fade = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / 850));
        this.player.volume = 0.27 * t;
        if (t < 1) this.frame = requestAnimationFrame(fade);
      };
      fade(start);
      void this.play();
    }
  }
  toggle(on: boolean) {
    this.enabled = on;
    try {
      sessionStorage.setItem("music", on ? "on" : "off");
    } catch {}
    if (on) void this.play();
    else {
      this.pause();
      this.report("muted");
    }
  }
  dispose() {
    this.observer.disconnect();
    document.removeEventListener("pointerdown", this.unlock, true);
    document.removeEventListener("touchend", this.unlock, true);
    document.removeEventListener("click", this.unlock, true);
    document.removeEventListener("keydown", this.unlock, true);
    document.removeEventListener("visibilitychange", this.visibility);
    cancelAnimationFrame(this.frame);
    this.pause();
    this.player.removeAttribute("src");
  }
}
