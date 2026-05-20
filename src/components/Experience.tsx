import { EXPERIENCE } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="section" data-screen-label="02 Experience">
      <SectionHeader
        code="02"
        label="MISSION LOG"
        title="Experience"
        subtitle="Roles flown, ordered most recent first."
      />

      <div className="timeline">
        <div className="timeline-rail" aria-hidden="true" />
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.company} className="mission" delay={i * 80}>
            <div className="mission-marker" aria-hidden="true">
              <span className="mm-ring" />
              <span className="mm-dot" />
            </div>
            <div className="mission-body">
              <div className="mission-meta mono">
                <span>{e.coord}</span>
                <span className="m-sep">·</span>
                <span>{e.period}</span>
              </div>
              <h3 className="mission-role">{e.role}</h3>
              <div className="mission-company">{e.company}</div>
              <p className="mission-blurb">{e.blurb}</p>
              <ul className="chip-row">
                {e.tags.map((t) => (
                  <li key={t} className="chip mono">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
