type Props = {
  code: string;
  label: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ code, label, title, subtitle }: Props) {
  return (
    <div className="section-header">
      <div className="section-coord">
        <span className="dot" />
        <span className="mono">
          {code} · {label}
        </span>
      </div>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}
