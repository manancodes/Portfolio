"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function HomeLink({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <Link
      className="mark"
      href="/"
      aria-label={path === "/" ? "Back to top" : "Back to homepage"}
      onNavigate={(event) => {
        if (path !== "/") return;
        event.preventDefault();
        if (location.hash) history.replaceState(history.state, "", "/");
        window.scrollTo({ top: 0, behavior: "instant" });
      }}
    >
      {children}
    </Link>
  );
}
