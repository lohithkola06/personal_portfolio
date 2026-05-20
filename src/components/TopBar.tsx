import { PROFILE } from "../data/portfolio";

export function TopBar() {
  return (
    <header className="topbar">
      <div className="tb-left">
        <span className="logo-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="3" fill="currentColor" />
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="2 3"
              opacity="0.6"
            />
            <circle
              cx="12"
              cy="12"
              r="6.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.8"
              opacity="0.4"
            />
          </svg>
        </span>
        <span className="mono tb-call">{PROFILE.callsign}</span>
        <span className="tb-divider" />
        <span className="mono tb-name">{PROFILE.name}</span>
      </div>
      <div className="tb-right mono">
        <span className="status-dot" /> SIGNAL · STABLE
      </div>
    </header>
  );
}
