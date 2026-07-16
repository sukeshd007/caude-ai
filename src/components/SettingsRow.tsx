interface SettingsRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onClick?: () => void;
  trailing?: React.ReactNode;
  danger?: boolean;
}

export default function SettingsRow({ icon, label, value, onClick, trailing, danger }: SettingsRowProps) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      className="settings-row"
      onClick={onClick}
      style={danger ? { color: "#d64545" } : undefined}
    >
      <span className="settings-row-icon">{icon}</span>
      <span className="settings-row-text">
        <span className="settings-row-label">{label}</span>
        {value && <span className="settings-row-value">{value}</span>}
      </span>
      {trailing ?? (onClick && <ChevronGlyph />)}
    </Tag>
  );
}

function ChevronGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-muted)", flexShrink: 0 }}>
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
