"use client";
import { useRef, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Orbit, X, Check } from "lucide-react";
import { descriptions, names, worlds, worldKey, type World } from "./worlds";
export default function Atlas() {
  const path = usePathname();
  const router = useRouter();
  const [world, setWorld] = useState<World>("arcane");
  const [pending, setPending] = useState<World>();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.guide = "true";
    const endIntro = window.setTimeout(() => {
      root.removeAttribute("data-arrival");
      delete root.dataset.guide;
    }, 7000);
    const sync = () => {
      let key = root.dataset.world;
      try {
        key = localStorage.getItem(worldKey) ?? key;
      } catch {}
      if (key && names.includes(key as World)) {
        root.dataset.world = key;
        setWorld(key as World);
      }
    };
    sync();
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = (event: PointerEvent) => {
      if (
        media.matches ||
        root.dataset.quiet === "true" ||
        event.pointerType !== "mouse"
      )
        return;
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        ".visual",
      );
      if (!target) return;
      const bounds = target.getBoundingClientRect();
      target.style.setProperty(
        "--x",
        ((event.clientX - bounds.left) / bounds.width - 0.5) * -24 + "px",
      );
      target.style.setProperty(
        "--y",
        ((event.clientY - bounds.top) / bounds.height - 0.5) * -18 + "px",
      );
    };
    window.addEventListener("pageshow", sync);
    window.addEventListener("pointermove", pointer);
    return () => {
      window.clearTimeout(endIntro);
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("pointermove", pointer);
    };
  }, []);
  async function select(key: World) {
    if (key === world) {
      dialog.current?.close();
      return;
    }
    setPending(key);
    const img = new Image();
    img.src =
      "/worlds/" +
      key +
      (key === "arcane" && matchMedia("(max-width:680px)").matches
        ? "-mobile"
        : "") +
      ".webp";
    try {
      await img.decode();
    } catch {
      return;
    } finally {
      setPending(undefined);
    }
    if (!dialog.current?.open) return;
    const change = () => {
      document.documentElement.removeAttribute("data-arrival");
      dialog.current?.close();
      document.documentElement.dataset.world = key;
      setWorld(key);
      if (path !== "/") router.push("/");
      else {
        if (location.hash) history.replaceState(history.state, "", "/");
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      try {
        localStorage.setItem(worldKey, key);
      } catch {}
    };
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      document.documentElement.dataset.quiet !== "true"
    ) {
      document.documentElement.classList.add("warp");
      document
        .startViewTransition(change)
        .finished.finally(() =>
          document.documentElement.classList.remove("warp"),
        );
    } else change();
  }
  return (
    <>
      <button
        className="switcher"
        onClick={() => {
          delete document.documentElement.dataset.guide;
          dialog.current?.showModal();
        }}
        aria-haspopup="dialog"
        aria-label={"Switch flavour, current flavour " + worlds[world]}
      >
        <span className="orb" />
        <b>{worlds[world]}</b>
        <Orbit />
        <span className="nudge">Tap here to change flavour</span>
      </button>
      <dialog ref={dialog} className="selector" aria-labelledby="picker">
        <div className="choose">
          <h2 id="picker">
            Choose a <em>flavour.</em>
          </h2>
          <div className="speaker-slot" />
          <button
            aria-label="Close flavour picker"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="worlds">
          {names.map((n, i) => (
            <button
              key={n}
              data-flavour={n}
              disabled={!!pending}
              aria-pressed={world === n}
              onClick={() => select(n)}
            >
              <span
                style={{ backgroundImage: "url(/worlds/" + n + ".webp)" }}
              />
              <small>0{i + 1}</small>
              <div>
                <b>
                  {worlds[n]} {world === n && <Check />}
                  {pending === n && "…"}
                </b>
                <p>{descriptions[n]}</p>
              </div>
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}
