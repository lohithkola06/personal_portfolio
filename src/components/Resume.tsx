import { PROFILE } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const RESUME_HREF = "/assets/Lohith_Kola_Resume.pdf";

export function Resume() {
  return (
    <section id="resume" className="section" data-screen-label="04 Resume">
      <SectionHeader
        code="04"
        label="SERVICE RECORD"
        title="Resume"
        subtitle="The full file — for download, review, and reference."
      />
      <Reveal>
        <div className="resume-card">
          <div className="resume-left">
            <div className="resume-coord mono">
              <span className="dot" /> RECORD · {PROFILE.callsign} / 2026
            </div>
            <h3 className="resume-title">Lohith Kola · CV</h3>
            <p className="resume-sub">
              PDF · Education, experience, projects, and skills — formatted for review.
            </p>
            <div className="resume-actions">
              <a
                className="btn btn-primary"
                href={RESUME_HREF}
                target="_blank"
                rel="noreferrer noopener"
              >
                <span>Download PDF</span>
                <svg viewBox="0 0 16 16" width="14" height="14">
                  <path
                    d="M8 2v9M4 8l4 4 4-4M3 14h10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </a>
              <a
                className="btn btn-ghost"
                href={RESUME_HREF}
                target="_blank"
                rel="noreferrer noopener"
              >
                Open in tab
              </a>
            </div>
          </div>
          <div className="resume-right" aria-hidden="true">
            <div className="resume-doc">
              <div className="rd-bar" />
              <div className="rd-bar w70" />
              <div className="rd-bar w50" />
              <div className="rd-block">
                <div className="rd-bar w40" />
                <div className="rd-bar w90" />
                <div className="rd-bar w80" />
              </div>
              <div className="rd-block">
                <div className="rd-bar w40" />
                <div className="rd-bar w85" />
                <div className="rd-bar w70" />
              </div>
              <div className="rd-block">
                <div className="rd-bar w35" />
                <div className="rd-bar w95" />
              </div>
              <div className="rd-scan" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
