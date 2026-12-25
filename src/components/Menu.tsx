"use client";
import Link from "next/link";

import { useRef, useState } from "react";
import { Menu as Bars, X, ArrowUpRight } from "lucide-react";
export default function Menu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <nav
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        aria-expanded={open}
        aria-controls="links"
        ref={button}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
        {open ? <X /> : <Bars />}
      </button>
      <div id="links" data-open={open}>
        {[
          ["start", "Home"],
          ["about", "About"],
          ["work", "Selected work"],
          ["experience", "Experience"],
          ["engagements", "Other engagements"],
          ["expertise", "Technical focus"],
          ["contact", "Contact"],
        ].map(([id, item]) => (
          <Link
            key={item}
            href={"/#" + id}
            onClick={() => {
              setOpen(false);
              const section = document.getElementById(id);
              if (section) section.scrollIntoView({ behavior: "instant" });
            }}
          >
            {item}
            {item === "Contact" && <ArrowUpRight />}
          </Link>
        ))}
        <a href="/Resume.pdf" download onClick={() => setOpen(false)}>
          Résumé
        </a>
      </div>
    </nav>
  );
}
