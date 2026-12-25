import HomeLink from "@/components/HomeLink";
import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/chakra-petch/latin-600.css";

import "./globals.css";
import "@fontsource/anton/latin-400.css";
import "./flavours.css";
import "./motion.css";
import "./cinema.css";
import Director from "@/components/Director";
import Menu from "@/components/Menu";
import Atlas from "@/components/Atlas";
import CopyEmail from "@/components/CopyEmail";
import { names, worldKey } from "@/components/worlds";
import { site, title, email, profiles } from "@/content";
import { ArrowUpRight, Download } from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Manan Sadana | " + title, template: "%s | Manan Sadana" },
  description:
    "7+ years building production web and mobile software with React, Next.js and React Native. Engineering case studies in agricultural IoT, fitness and commerce.",
};
const boot = `try{if(!sessionStorage.getItem("intro")){document.documentElement.dataset.arrival="true";sessionStorage.setItem("intro","1")}const value=localStorage.getItem("${worldKey}");if(${JSON.stringify(names)}.includes(value))document.documentElement.dataset.world=value}catch{}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html data-world="arcane" lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body id="top">
        <a href="#main" className="skip">
          Skip to content
        </a>

        <header>
          <HomeLink>
            <svg viewBox="0 0 64 40" aria-hidden="true">
              <path
                d="M1 36 21 3l10 17L42 3l21 33H52L42 19 31 36 21 19 11 36Z"
                fill="currentColor"
              />
              <circle cx="42" cy="33" r="3.5" fill="var(--accent)" />
            </svg>
          </HomeLink>
          <div className="control-dock">
            <Director />
            <Atlas />
          </div>
          <a className="resume" href="/Resume.pdf" download>
            Résumé <Download />
          </a>
          <Menu />
        </header>
        <main id="main">{children}</main>
        <footer id="contact" className="visual">
          <div className="landscape" />
          <div className="outro">
            <small>Contact · Amritsar, India</small>
            <h2>
              Let’s <em>talk.</em>
            </h2>
            <div className="contact-line">
              <a className="mail" href={"mailto:" + email}>
                <span>{email}</span>
                <ArrowUpRight />
              </a>
              <CopyEmail email={email} />
            </div>
            <div className="links">
              {Object.entries(profiles).map(([name, url]) => (
                <a key={name} href={url}>
                  {name}
                  <ArrowUpRight />
                </a>
              ))}
              <a href="/Resume.pdf" download>
                Résumé <Download />
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
