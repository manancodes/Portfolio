import {
  Layers,
  Database,
  Smartphone,
  Navigation,
  Sparkle,
  Crosshair,
  Feather,
} from "lucide-react";
import { additional, career, skills } from "@/content";

const icons = [Smartphone, Database, Layers];
const route = "M25 70 C65 -2 115 -2 155 70 S245 142 285 70 S375 -2 415 70";
function Journey() {
  return (
    <svg
      className="journey"
      viewBox="0 0 440 140"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <g className="survey">
        <path d="M0 44H30V20H68V8H90V65H66V97H0M45 44H68V85H45ZM140 24H211V68H185V90H122V119H80V107H111M195 127V95H220V80H260V37H244V15H307V51H280V81H317V99H370V79H430M340 0V66H392V0M350 17H382V54H350Z" />
        <circle cx="220" cy="55" r="32" />
        <circle cx="220" cy="55" r="25" />
        <path d="M175 55H265M220 10V100M34 116H67M50 100V132" />
      </g>
      <path d={route} opacity=".55" strokeDasharray="2 6" strokeWidth="2" />
      <path className="journey-line" d={route} pathLength="3" strokeWidth="2" />
      {additional.map(([name], i) => (
        <circle
          key={name}
          cx={25 + 130 * i}
          cy="70"
          r="5"
          fill="var(--paper)"
        />
      ))}
      <g className="traveller" style={{ offsetPath: 'path("' + route + '")' }}>
        <circle r="20" fill="var(--paper)" />
        <Sparkle x="-12" y="-12" className="magic" />
        <Navigation x="-12" y="-12" className="drive" />
        <Crosshair x="-12" y="-12" className="scanner" />
        <Feather x="-12" y="-12" className="game" />
      </g>
    </svg>
  );
}
const timeline = [...career].reverse();
export default function Career() {
  return (
    <>
      <section className="sequence" id="experience">
        <div className="index">
          <small>2019 — Present</small>
          <h2>Experience</h2>
          <div className="trail" aria-hidden="true">
            {timeline.map(([period, company], i) => (
              <div key={company}>
                <i />
                {i === timeline.length - 1 ? "Consulting" : company}
                <span>{period}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="entries">
          {timeline.map(([years, company, role, highlights], i) => (
            <article key={company}>
              <small>{years}</small>
              <h3>{company}</h3>
              <strong>{role}</strong>
              <ul className="highlights">
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="metric">
                {
                  [
                    "7+ client apps and websites",
                    "2 enterprise clients",
                    "60+ bootcamp participants",
                  ][timeline.length - 1 - i]
                }
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="sequence other-work" id="engagements">
        <div className="index">
          <small>Selected collaborations</small>
          <h2>
            Other <em>engagements</em>
          </h2>
          <Journey />
        </div>
        <div className="entries">
          {additional.map(([name, via, text]) => (
            <article key={name}>
              <small>{via}</small>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="sequence" id="expertise">
        <div className="index">
          <small>Applied engineering</small>
          <h2>
            Technical <em>focus</em>
          </h2>
          <div className="trail" aria-hidden="true">
            {skills.map(([name], i) => {
              const Icon = icons[i];
              return (
                <div key={name}>
                  <Icon />
                  {name}
                </div>
              );
            })}
          </div>
        </div>
        <div className="entries">
          {skills.map(([name, items]) => (
            <article key={name}>
              <h3>{name}</h3>
              <ul className="stack">
                {items.split(", ").map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
