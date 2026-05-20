import { PROFILE, SKILLS } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section id="about" className="section" data-screen-label="01 About">
      <SectionHeader
        code="01"
        label="PILOT DOSSIER"
        title="About"
        subtitle="A quick read of the file before the briefing."
      />

      <div className="about-grid">
        <Reveal className="about-bio">
          <div className="dossier-card">
            <div className="dossier-head mono">
              <span>DOSSIER · {PROFILE.callsign}</span>
              <span>CLEARANCE · OPEN</span>
            </div>
            <p className="bio">{PROFILE.bio}</p>
            <dl className="bio-facts mono">
              <div>
                <dt>Name</dt>
                <dd>{PROFILE.name}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>CSE Undergraduate</dd>
              </div>
              <div>
                <dt>Base</dt>
                <dd>IIIT Hyderabad</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Full-stack · Applied ML · AI systems</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal className="about-skills" delay={120}>
          <div className="skills-coord mono">SYSTEMS MAP</div>
          <div className="skills-grid">
            {SKILLS.map((g) => (
              <div className="skill-cluster" key={g.group}>
                <div className="skill-group mono">{g.group}</div>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>
                      <span className="skill-star" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
