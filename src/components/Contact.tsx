import { PROFILE } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const LINKS = [
  { label: "Email", value: "lohithkola06@gmail.com", href: "mailto:lohithkola06@gmail.com" },
  { label: "GitHub", value: "github.com/lohithkola06", href: "https://github.com/lohithkola06" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/lohithkola",
    href: "https://www.linkedin.com/in/lohithkola/",
  },
];

export function Contact() {
  return (
    <section id="contact" className="section" data-screen-label="05 Contact">
      <SectionHeader
        code="05"
        label="OPEN CHANNEL"
        title="Contact"
        subtitle="The transmitter is on. Send a signal."
      />
      <Reveal>
        <div className="contact-card">
          <div className="cc-head mono">
            <span>CHANNEL · OPEN</span>
            <span className="cc-pulse" />
          </div>
          <div className="cc-grid">
            <div className="cc-id">
              <div className="cc-name">{PROFILE.name}</div>
              <div className="cc-role mono">{PROFILE.role}</div>
              <div className="cc-loc mono">{PROFILE.location.toUpperCase()} · GMT+5:30</div>
            </div>
            <ul className="cc-links">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer noopener">
                    <span className="cc-k mono">{l.label}</span>
                    <span className="cc-v">{l.value}</span>
                    <span className="cc-arr" aria-hidden="true">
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
          </div>
          <div className="cc-foot mono">
            <span>END · OF · TRANSMISSION</span>
            <span>{PROFILE.callsign} / 2026</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
