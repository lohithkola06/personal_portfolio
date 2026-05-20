import { FEATURED_PROJECTS, OTHER_PROJECTS } from "../data/portfolio";
import type { Project } from "../types";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function ProjectCard({ p, idx }: { p: Project; idx: number }) {
  const num = String(idx + 1).padStart(2, "0");
  return (
    <Reveal className="proj-card" delay={(idx % 3) * 80}>
      <div className="proj-head mono">
        <span>SHIP-{num}</span>
        <span className="proj-label">{p.label}</span>
      </div>
      <h3 className="proj-name">{p.name}</h3>
      <p className="proj-desc">{p.desc}</p>
      <ul className="chip-row">
        {p.tags.map((t) => (
          <li key={t} className="chip mono">
            {t}
          </li>
        ))}
      </ul>
      <div className="proj-links">
        {p.links.map((l) =>
          l.href ? (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer noopener"
              className="proj-link"
            >
              <span>{l.label}</span>
              <svg viewBox="0 0 16 16" width="11" height="11">
                <path
                  d="M5 11l6-6M6 5h5v5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </a>
          ) : (
            <span key={l.label} className="proj-link is-locked mono">
              <svg viewBox="0 0 16 16" width="11" height="11">
                <rect
                  x="3.5"
                  y="7"
                  width="9"
                  height="6"
                  rx="1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <path
                  d="M5.5 7V5a2.5 2.5 0 015 0v2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
              <span>{l.label}</span>
            </span>
          )
        )}
      </div>
      <div className="proj-corner" aria-hidden="true" />
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section" data-screen-label="03 Projects">
      <SectionHeader
        code="03"
        label="FLEET ARCHIVE"
        title="Projects"
        subtitle="Selected work — full-stack apps, applied ML, and systems."
      />
      <div className="proj-grid">
        {FEATURED_PROJECTS.map((p, i) => (
          <ProjectCard p={p} idx={i} key={p.name} />
        ))}
      </div>

      <Reveal className="other-projects">
        <div className="other-head mono">
          <span>OTHER VESSELS</span>
          <span className="other-rule" />
        </div>
        <ul className="other-list">
          {OTHER_PROJECTS.map((o) => (
            <li key={o.name}>
              <a href={o.href} target="_blank" rel="noreferrer noopener">
                <span className="other-name">{o.name}</span>
                <span className="other-desc">{o.desc}</span>
                <span className="other-arrow" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12">
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
