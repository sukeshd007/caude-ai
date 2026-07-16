import { useRef, useState } from "react";
import { useOutsideClose } from "../lib/useOutsideClose";

const APP_VERSION = "0.1.0";

export default function LegalMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClose(ref, () => setOpen(false));

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button type="button" className="composer-icon-btn" aria-label="About Caude" onClick={() => setOpen((v) => !v)}>
        <InfoGlyph />
      </button>

      {open && (
        <div
          className="menu-popover"
          style={{ bottom: "auto", top: "calc(100% + 8px)", right: 0, left: "auto", minWidth: 250 }}
          role="menu"
        >
          <LegalRow label="Terms of Service" href="/terms" />
          <LegalRow label="Acceptable Use Policy" href="/acceptable-use" />
          <LegalRow label="Privacy Policy" href="/privacy" />
          <LegalRow label="Open-source licenses" href="/licenses" />
          <LegalRow label="Help & Support" href="/support" />
          <div className="menu-divider" />
          <div className="menu-version">Version {APP_VERSION}</div>
        </div>
      )}
    </div>
  );
}

function LegalRow({ label, href }: { label: string; href: string }) {
  return (
    <a className="menu-item" href={href} target="_blank" rel="noreferrer">
      <span style={{ flex: 1 }}>{label}</span>
      <ExternalGlyph />
    </a>
  );
}

function InfoGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 11v6M12 7.5v.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function ExternalGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-muted)" }}>
      <path
        d="M7 17L17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
