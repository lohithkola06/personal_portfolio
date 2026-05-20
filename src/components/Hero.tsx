import { PROFILE } from "../data/portfolio";
import { TypingTaglines } from "./TypingTaglines";

export function Hero() {
  return (
    <section id="entry" className="section hero" data-screen-label="00 Entry">
      <div className="hero-grid" aria-hidden="true">
        <div className="hero-orbit hero-orbit-1" />
        <div className="hero-orbit hero-orbit-2" />
        <div className="hero-orbit hero-orbit-3" />
        <div className="hero-planet" />
      </div>

      <div className="hero-content">
        <div className="hero-coord mono">
          <span className="dot" /> TRANSMISSION · 001 / ORIGIN — {PROFILE.location.toUpperCase()}
        </div>
        <h1 className="hero-name">
          <span className="hero-name-line">{PROFILE.name}</span>
        </h1>
        <div className="hero-role mono">{PROFILE.role}</div>
        <div className="hero-tag">
          <span className="hero-prompt mono">$</span> <TypingTaglines items={PROFILE.taglines} />
        </div>

        <div className="hero-cta">
          <a className="btn btn-primary" href="#projects">
            <span>Open Fleet Archive</span>
            <svg viewBox="0 0 16 16" width="14" height="14">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </a>
          <a className="btn btn-ghost" href="#contact">
            Open Channel
          </a>
        </div>

        <div className="hero-meta mono">
          <div>
            <span className="m-k">LAT</span> 17.4435°N
          </div>
          <div>
            <span className="m-k">LON</span> 78.3772°E
          </div>
          <div>
            <span className="m-k">STATUS</span> Available · 2026
          </div>
        </div>
      </div>

      <div className="hero-scroll mono" aria-hidden="true">
        SCROLL ↓ <span className="scroll-bar" />
      </div>
    </section>
  );
}
