"use client";
import { sculpture, project } from "../../tools/geometry";
import { useEffect, useRef } from "react";

const firstYear = 2019;
const currentYear = new Date().getUTCFullYear();
const dates = Array.from(
  { length: currentYear - firstYear + 1 },
  (_, i) => currentYear - i,
);
export default function Rewind() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current!,
      root = document.documentElement;
    const next = document.getElementById("experience")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const years = node.querySelectorAll<HTMLElement>("b");
    const shots = Array.from(document.querySelectorAll<HTMLElement>(".shot"));
    const models = new Map<number, ReturnType<typeof sculpture>>();
    const timers = new Map<HTMLElement, number>();
    let last = scrollY,
      frame = 0,
      previousFrame = 0,
      travel:
        | {
            start: number;
            from: number;
            distance: number;
            duration: number;
            speed: number;
          }
        | undefined,
      interacting = false,
      touchOrigin = 0,
      intent = false;
    const quiet = () => reduced.matches || root.dataset.quiet === "true";
    function update(now: number) {
      frame = 0;
      const elapsed = Math.min(24, now - previousFrame);
      previousFrame = now;
      const h = innerHeight;
      let top = node.getBoundingClientRect().top;
      // The pinned scene overlaps the first viewport of Experience.
      const height = node.offsetHeight - node.firstElementChild!.clientHeight;
      if (
        quiet() ||
        document.hidden ||
        document.querySelector("dialog[open]")
      ) {
        stop();
      }
      if (intent && !interacting && top < h * 0.86 && top + height > 2) {
        // Rebase on each new input and carry the previous speed into the
        // next curve so a second wheel gesture never stalls the transition.
        if (!travel || scrollY > last) {
          const distance =
            next.getBoundingClientRect().top -
            parseFloat(getComputedStyle(next).scrollMarginTop);
          if (distance <= 1) {
            stop();
            return;
          }
          const duration = Math.max(
            600,
            3900 * Math.sqrt(distance / (height + h * 0.86)),
          );
          const previous = travel;
          const fraction = previous
            ? Math.min(1, (now - previous.start) / previous.duration)
            : 0;
          const velocity = previous
            ? (previous.distance / previous.duration) *
              (1 - fraction) *
              (6 * fraction + previous.speed * (1 - 3 * fraction))
            : 0;
          travel = {
            start: previous ? now - elapsed : now,
            from: scrollY,
            distance,
            duration,
            speed: Math.max(
              0.35,
              Math.min(2, (velocity * duration) / distance),
            ),
          };
        }
        if (travel) {
          const p = Math.min(1, (now - travel.start) / travel.duration);
          const eased = p * p * (3 - 2 * p) + travel.speed * p * (1 - p) ** 2;
          const target = travel.from + travel.distance * eased;
          const before = scrollY;
          if (target > before)
            window.scrollTo({ top: target, behavior: "instant" });
          top -= scrollY - before;
          if (p === 1 || top + height <= 1) stop();
        }
        if (intent) schedule();
      }
      for (const [index, shot] of shots.entries()) {
        const rect = shot.getBoundingClientRect();
        if (rect.top > h || rect.bottom < 0) continue;
        // Once a cut starts, finish the wipe even if the visitor stops here.
        const live = rect.top < h * 0.66;
        if (shot.dataset.live !== String(live))
          shot.dataset.live = String(live);
        const p = Math.min(
          1,
          Math.max(
            0,
            (h - rect.top) /
              (rect.height -
                (index && !quiet()
                  ? shot.querySelector(".screen")!.clientHeight
                  : 0)),
          ),
        );
        shot.style.setProperty("--film", String(p));
        const phase = Math.max(0, 1 - Math.abs(p - 0.255) * 6.3);
        shot.style.setProperty("--phase", String(phase));
        if (phase > 0.01 && !quiet()) {
          window.clearTimeout(timers.get(shot));
          timers.set(
            shot,
            window.setTimeout(
              () => shot.style.setProperty("--phase", "0"),
              820,
            ),
          );
          const canvas = shot.querySelector("canvas")!;
          if (!models.has(index)) models.set(index, sculpture(index));
          const style = getComputedStyle(root);
          project(
            canvas,
            models.get(index)!,
            p * 242,
            index,
            style.getPropertyValue("--ink"),
            style.getPropertyValue("--accent"),
          );
        }
      }
      const progress = Math.min(
        1,
        Math.max(0, (h * 0.45 - top) / Math.max(1, height - h * 0.4)),
      );
      if (top < h && top > -height - h) {
        const reveal = Math.min(
          1,
          Math.max(0, (h * 0.85 - top - height) / (h * 0.68)),
        );
        node.style.setProperty(
          "--reveal",
          String(reveal * reveal * (3 - 2 * reveal)),
        );
        years.forEach((el, i) => {
          const z = progress * (years.length - 1) - i;
          const opacity = Math.max(0, 1 - Math.abs(z));
          if (!opacity && el.style.opacity === "0") return;
          el.style.opacity = String(opacity);
          if (opacity)
            el.style.transform = `scale(${1 - z * 0.32}) rotateX(${z * 12}deg)`;
        });
        node.style.setProperty("--rewind", String(progress));
      }
      last = scrollY;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function stop() {
      travel = undefined;
      intent = false;
    }
    function wheel(e: WheelEvent) {
      if (e.deltaY <= 0 || e.ctrlKey) stop();
      else intent = true;
    }
    function onScroll() {
      if (scrollY < last) stop();
      schedule();
    }
    function down() {
      stop();
      touchOrigin = scrollY;
      interacting = true;
    }
    function up() {
      interacting = false;
      intent = scrollY > touchOrigin;
      schedule();
    }
    function reveal(event: FocusEvent) {
      const card = (event.target as HTMLElement).closest(".shot");
      if (
        card &&
        (event.target as HTMLElement).matches(":focus-visible") &&
        !quiet()
      )
        card.scrollIntoView({ behavior: "instant" });
    }
    const events = {
      focusin: reveal,
      scroll: onScroll,
      resize: schedule,
      wheel,
      keydown: stop,
      pointerdown: stop,
      touchstart: down,
      touchend: up,
      touchcancel: up,
    };
    const observer = new MutationObserver(() => {
      stop();
      schedule();
    });
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-world", "data-quiet"],
    });
    for (const [name, fn] of Object.entries(events))
      window.addEventListener(name, fn as EventListener, { passive: true });
    update(performance.now());
    return () => {
      stop();
      timers.forEach((timer) => window.clearTimeout(timer));
      observer.disconnect();
      cancelAnimationFrame(frame);
      for (const [name, fn] of Object.entries(events))
        window.removeEventListener(name, fn as EventListener);
    };
  }, []);
  return (
    <div ref={ref} className="rewind" aria-hidden="true">
      <div>
        <span>Career timeline</span>
        {dates.map((year) => (
          <b key={year}>{year}</b>
        ))}
        <i />
      </div>
    </div>
  );
}
