"use client";
import { useEffect, useRef } from "react";
import { currentWorld } from "./worlds";
import { illustration } from "./scenes";
import type { World } from "./worlds";
const scenes = [
  [
    "Complexity, made simple.",
    "Engineering experiences that feel effortless, no matter how complex the systems behind them.",
  ],
  [
    "Connecting the physical and digital.",
    "Transforming raw agricultural machine data into reliable mobile experiences that work beyond the reach of the internet.",
  ],
  [
    "Two products. One foundation.",
    "Building a shared mobile architecture that allows two distinct applications to evolve without duplicating engineering effort.",
  ],
  [
    "Simplifying enterprise commerce.",
    "Making complex, multi-account purchasing workflows feel as intuitive as everyday online shopping.",
  ],
];
export default function About() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = section.current!;
    const canvas = node.querySelector("canvas")!;
    const illustrationCanvas = node.querySelectorAll("canvas")[1];
    let current: World | undefined;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const articles = node.querySelectorAll<HTMLElement>("article");
    const meter = node.querySelector<HTMLElement>(".meter")!;
    let fallback: ReturnType<typeof illustration>;
    let gpu: ReturnType<typeof import("./observatory").observatory> | undefined;
    let loading = false,
      disposed = false;
    let frame = 0,
      last = 0,
      time = 0,
      position = -1,
      caption = -1,
      x = 0,
      y = 0,
      mouseX = 0,
      mouseY = 0;
    const paused = () => reduced.matches || root.dataset.quiet === "true";
    function schedule() {
      if (!frame && !disposed && !document.hidden && !paused())
        frame = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      frame = 0;
      if (disposed || paused() || document.hidden) return;
      const rect = node.getBoundingClientRect();
      if (rect.top >= innerHeight || rect.bottom <= 0) {
        position = caption = -1;
        return;
      }
      const target = Math.min(
        1,
        Math.max(0, -rect.top / (rect.height - canvas.clientHeight)),
      );
      const delta = Math.min(0.08, (now - last) / 1000);
      if (delta < 0.03 && Math.abs(position - target) < 0.001) {
        schedule();
        return;
      }
      last = now;
      time += delta;
      const ease = 1 - Math.exp(-delta * 10);
      position = position < 0 ? target : position + (target - position) * ease;
      x += (mouseX - x) * ease;
      y += (mouseY - y) * ease;
      const world = currentWorld();
      if (world !== current) {
        fallback = illustration(illustrationCanvas, world);
        current = world;
      }
      if (world === "arcane" && !loading) {
        loading = true;
        import("./observatory")
          .then(({ observatory }) => {
            if (
              !disposed &&
              canvas.getContext("webgl2", { antialias: true, alpha: true })
            )
              gpu = observatory(canvas);
          })
          .catch(() => {
            /* The canvas chart remains available. */
          });
      }
      const hardware = world === "arcane" && gpu;
      canvas.style.visibility = hardware ? "visible" : "hidden";
      illustrationCanvas.style.visibility = hardware ? "hidden" : "visible";
      const renderer = hardware || fallback;
      renderer.draw(position, x, y, time);
      const next = Math.round(position * 3);
      // Let the text complete its entrance even if the camera stops mid-cut.
      caption =
        caption < 0 || Math.abs(next - caption) > 1.05
          ? next
          : caption + (next - caption) * ease;

      meter.style.transform = "scaleX(" + position + ")";
      articles.forEach((a, i) => {
        const offset = caption - i;
        const distance = Math.abs(offset);
        a.style.opacity = String(
          Math.min(1, Math.max(0, (0.5 - distance) * 5)),
        );
        const turn =
          world === "arcane"
            ? "perspective(900px) rotateX(" + offset * 60 + "deg)"
            : world === "coast"
              ? "rotate(" + offset * 12 + "deg)"
              : world === "neon"
                ? "skewX(" + offset * 28 + "deg)"
                : "translateX(" + offset * -115 + "px)";
        a.style.transform =
          turn +
          " translateY(" +
          -offset * 96 +
          "px) scale(" +
          (1 + offset * 0.24) +
          ")";
      });
      schedule();
    }
    // A scroll or a viewport change can bring the canvas back on screen.
    // Check its live bounds on the next frame, including after a flavour swap.
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    const change = () => {
      if (paused()) {
        articles.forEach((a) => a.removeAttribute("style"));
        position = -1;
        caption = -1;
      }
      schedule();
    };
    const watch = new MutationObserver(change);
    watch.observe(root, {
      attributes: true,
      attributeFilter: ["data-quiet", "data-world"],
    });
    function move(e: PointerEvent) {
      mouseX = (e.clientX / innerWidth - 0.5) * 0.42;
      mouseY = (0.5 - e.clientY / innerHeight) * 0.33;
    }
    window.addEventListener("pointermove", move);
    reduced.addEventListener("change", change);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      watch.disconnect();
      gpu?.dispose();
      window.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", change);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);
  return (
    <section
      className="passage ready"
      id="about"
      ref={section}
      aria-label="About me"
    >
      <div className="stage">
        <canvas aria-hidden="true" />
        <canvas aria-hidden="true" />
        <div className="chapters" aria-hidden="true">
          <i className="meter" />
        </div>
        {scenes.map(([label, copy], i) => (
          <article key={label}>
            <small>
              0{i + 1} / {label}
            </small>
            <h2>{copy}</h2>
          </article>
        ))}
        <a className="skip-scene" href="#work">
          Selected work ↓
        </a>
      </div>
    </section>
  );
}
