"use client";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Volume1, Volume2, VolumeX } from "lucide-react";
import { Score, type Playback } from "./score";
const sections = [
  "start",
  "about",
  "work",
  "experience",
  "engagements",
  "expertise",
  "contact",
];
const labels = [
  "Home",
  "About",
  "Projects",
  "Experience",
  "Engagements",
  "Expertise",
  "Contact",
];
export default function Director() {
  const path = usePathname();
  const score = useRef<Score | null>(null);

  const rail = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [audio, setAudio] = useState<Playback>("starting");
  const [slot, setSlot] = useState<Element | null>(null);

  const playing = audio === "playing" || audio === "starting";
  const audioAction = playing ? "Mute music" : audio === "waiting" ? "Play music" : "Enable music";

  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    const panels = sections.map((id) => document.getElementById(id));
    const stopSettling = installSceneStops(panels[1], panels[2], reduced);
    const sequences = Array.from(
      document.querySelectorAll<HTMLElement>(".sequence"),
    );
    const links = rail.current!.querySelectorAll("a");
    const track = rail.current!;
    const mouse = cursor.current!;
    const pointer = (e: PointerEvent) => {
      if (
        e.pointerType !== "mouse" ||
        reduced.matches ||
        root.dataset.quiet === "true"
      )
        return;
      mouse.style.transform =
        "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
      mouse.dataset.over = (e.target as Element).closest("a,button,input,video")
        ? "control"
        : "scene";
    };
    const hide = () => mouse.removeAttribute("data-over");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const height = innerHeight,
        max = Math.max(1, root.scrollHeight - height);
      const part = panels.reduce(
        (last, node, i) => {
          if (!node) return last;
          const top = node.getBoundingClientRect().top;
          const position =
            Math.min(100, Math.max(0, ((scrollY + top) / max) * 100)) + "%";
          if (links[i] && links[i].style.top !== position)
            links[i].style.top = position;
          return top < height * 0.47 ? i : last;
        },
        path === "/" ? 0 : 2,
      );
      track.style.setProperty("--read", Math.min(1, scrollY / max) * 100 + "%");
      links.forEach((link, i) => {
        const value = i === part ? "location" : "false";
        if (link.getAttribute("aria-current") !== value)
          link.setAttribute("aria-current", value);
      });
      for (const seq of sequences) {
        const rect = seq.getBoundingClientRect();
        if (rect.top >= height || rect.bottom <= 0) continue;
        const entries = Array.from(
          seq.querySelectorAll<HTMLElement>(".entries article"),
        );
        const distance = entries.map((e) => {
          const b = e.getBoundingClientRect();
          return Math.abs(b.top + b.height / 2 - height * 0.52);
        });
        const focus = distance.indexOf(Math.min(...distance));
        entries.forEach((entry, i) => {
          entry.dataset.current = String(i === focus);
        });
        seq.querySelectorAll<HTMLElement>(".trail > div").forEach((item, i) => {
          item.dataset.current = String(i === focus);
        });
        seq.style.setProperty("--position", String(focus));
      }
    };
    function request() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const observer = new MutationObserver(() => {
      request();
    });
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-world", "data-quiet"],
    });
    paint();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("pointermove", pointer);
    document.addEventListener("mouseleave", hide);

    return () => {
      stopSettling();
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      window.removeEventListener("pointermove", pointer);
      document.removeEventListener("mouseleave", hide);
    };
  }, [path]);
  useEffect(() => {
    const player = new Score(setAudio);
    score.current = player;
    const dialog = document.querySelector("dialog.selector")!;
    const syncSlot = () =>
      setSlot(
        dialog.hasAttribute("open")
          ? dialog.querySelector(".speaker-slot")
          : null,
      );
    const observer = new MutationObserver(syncSlot);
    observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    return () => {
      observer.disconnect();
      player.dispose();
    };
  }, []);
  function toggleAudio() {
    score.current?.toggle(!playing);
  }
  const speaker = (
    <button
      onClick={toggleAudio}
      aria-label={audioAction}
      title={audioAction}
    >
      {playing ? <Volume2 /> : audio === "waiting" ? <Volume1 /> : <VolumeX />}
      <span>{audioAction}</span>
    </button>
  );
  return (
    <>
      <div className="arrival" aria-hidden="true">
        <div>
          <i />
          <i />
          <i />
          <b>MS</b>
        </div>
      </div>
      <div className="cursor" ref={cursor} aria-hidden="true">
        <i />
        <b />
        <em />
      </div>
      <div className="read-rail" ref={rail}>
        <i />
        {path === "/" &&
          sections.map((id, i) => (
            <a key={id} href={"#" + id} aria-label={labels[i]}>
              <span>{labels[i]}</span>
            </a>
          ))}
      </div>
      <div className="mix">
        {speaker}
        {slot && createPortal(speaker, slot)}

        <span
          key={audio}
          data-audio={audio}
          className="hint"
          aria-hidden="true"
        >
          {audio === "waiting"
            ? "Tap to play music"
            : audio === "playing"
              ? "Tap speaker to mute"
              : ""}
        </span>
        {audio === "error" && <span role="alert">Audio unavailable</span>}
      </div>
    </>
  );
}

// Finish short, forward transitions only after wheel or touch input ends.
// Never consume a scroll event, snap backwards, or intercept keyboard navigation.
function installSceneStops(
  about: HTMLElement | null,
  work: HTMLElement | null,
  reduced: MediaQueryList,
) {
  if (!about || !work) return () => {};
  const stage = about.querySelector<HTMLElement>(".stage")!;
  const count = stage.querySelectorAll("article").length;
  let timer = 0,
    forward = false,
    touching = false,
    previous = scrollY;
  function cancel() {
    window.clearTimeout(timer);
    forward = false;
  }
  function settle() {
    if (
      !forward ||
      touching ||
      reduced.matches ||
      document.hidden ||
      document.documentElement.dataset.quiet === "true" ||
      document.querySelector("dialog[open], :focus-visible")
    )
      return;
    cancel();
    const step = (about!.offsetHeight - stage.offsetHeight) / (count - 1);
    if (step <= 0) return;
    const top = about!.getBoundingClientRect().top;
    const stops = Array.from({ length: count }, (_, i) => top + i * step);
    stops.push(work!.getBoundingClientRect().top);
    const distance = stops.find((d) => d > 3 && d < innerHeight * 0.29);
    if (distance) window.scrollBy({ top: distance, behavior: "smooth" });
  }
  function wheel(e: WheelEvent) {
    cancel();
    forward = e.deltaY > 0 && !e.ctrlKey;
  }
  function start() {
    cancel();
    touching = true;
  }
  function end() {
    touching = false;
    if (forward) timer = window.setTimeout(settle, 180);
  }
  function scroll() {
    if (scrollY < previous) cancel();
    else if (touching) forward = true;
    previous = scrollY;
    window.clearTimeout(timer);
    if (forward && !touching) timer = window.setTimeout(settle, 180);
  }
  window.addEventListener("wheel", wheel, { passive: true });
  window.addEventListener("touchstart", start, { passive: true });
  window.addEventListener("touchend", end);
  window.addEventListener("touchcancel", end);
  window.addEventListener("keydown", cancel);
  window.addEventListener("pointerdown", cancel);
  window.addEventListener("scroll", scroll, { passive: true });
  return () => {
    cancel();
    window.removeEventListener("wheel", wheel);
    window.removeEventListener("touchstart", start);
    window.removeEventListener("touchend", end);
    window.removeEventListener("touchcancel", end);
    window.removeEventListener("keydown", cancel);
    window.removeEventListener("pointerdown", cancel);
    window.removeEventListener("scroll", scroll);
  };
}
