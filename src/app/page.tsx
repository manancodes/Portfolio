import HeroLayer from "@/components/HeroLayer";
import { preload } from "react-dom";
import Career from "@/components/Career";
import About from "@/components/About";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { projects, title, site, profiles } from "@/content";
import Cover from "@/components/Cover";
import Link from "next/link";
import Rewind from "@/components/Rewind";

export default function Home() {
  preload("/worlds/arcane.webp", {
    as: "image",
    media: "(min-width:681px)",
    fetchPriority: "high",
  });
  preload("/worlds/arcane-mobile.webp", {
    as: "image",
    media: "(max-width:680px)",
    fetchPriority: "high",
  });
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Manan Sadana",
            jobTitle: title,
            url: site,
            sameAs: Object.values(profiles),
          }),
        }}
      />
      <section className="visual intro" id="start">
        <div className="landscape" />
        <HeroLayer />
        <div className="intro-copy">
          <small>
            <i />
            Senior Software Engineer
          </small>
          <h1>
            Manan <br />
            Sadana<span>.</span>
          </h1>
          <p>
            <strong>Frontend &amp; Mobile</strong> <span> / </span> 7+ years
            building production applications with React, Next.js and React
            Native.
          </p>
          <div className="actions">
            <a className="cta" href="#work">
              Explore work <ArrowDown />
            </a>
          </div>
        </div>
        <a className="scroll" href="#about">
          <ArrowDown /> Scroll to explore
        </a>
      </section>
      <About />

      <section id="work" aria-label="Selected work" className="screenings">
        {projects.map((p, i) => (
          <article className="shot" key={p.slug} id={p.slug}>
            <div className="screen">
              <Cover index={i} />
              <canvas className="sculpture" aria-hidden="true" />
              <div className="film-copy">
                <small>Selected work　 /　0{i + 1} — 03</small>
                <h2>{p.name}</h2>
                <p>
                  {
                    [
                      "Offline telemetry for agricultural balers. My Bluetooth simulator saved an estimated $10,000 in equipment and shipping costs.",
                      "AI-generated training plans and wearable data across two React Native apps for athletes and coaches.",
                      "Delegated purchasing and consolidated order tracking for sales teams managing multiple customer accounts.",
                    ][i]
                  }
                </p>
                <Link
                  href={"/work/" + p.slug}
                  className="cta"
                  aria-label={p.name + " case study"}
                >
                  Case study <ArrowUpRight />
                </Link>
              </div>
              <div className="film-progress" aria-hidden="true">
                <i />
              </div>
            </div>
          </article>
        ))}
      </section>
      <Rewind />
      <Career />
    </>
  );
}
