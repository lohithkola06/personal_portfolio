import { NAV } from "../data/portfolio";

type Props = {
  active: string;
  onJump: (id: string) => void;
};

export function SideNav({ active, onJump }: Props) {
  return (
    <nav className="sidenav" aria-label="Sections">
      <div className="sidenav-rail" />
      <ul>
        {NAV.map((n) => (
          <li key={n.id} className={active === n.id ? "is-active" : ""}>
            <button onClick={() => onJump(n.id)}>
              <span className="sn-code mono">{n.code}</span>
              <span className="sn-label mono">{n.label}</span>
              <span className="sn-dot" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
