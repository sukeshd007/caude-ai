import { useRef, useState } from "react";
import { useOutsideClose } from "../lib/useOutsideClose";

interface ProjectOptionsMenuProps {
  starred: boolean;
  onToggleStar: () => void;
  onRename: () => void;
  onArchive: () => void;
  onDelete: () => void;
}

export default function ProjectOptionsMenu({
  starred,
  onToggleStar,
  onRename,
  onArchive,
  onDelete,
}: ProjectOptionsMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClose(ref, () => setOpen(false));

  function run(fn: () => void) {
    fn();
    setOpen(false);
  }

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button type="button" className="composer-icon-btn" aria-label="Project options" onClick={() => setOpen((v) => !v)}>
        <DotsGlyph />
      </button>

      {open && (
        <div
          className="menu-popover"
          style={{ bottom: "auto", top: "calc(100% + 8px)", right: 0, left: "auto" }}
          role="menu"
        >
          <MenuRow icon={<StarGlyph filled={starred} />} label="Star" onClick={() => run(onToggleStar)} />
          <MenuRow icon={<RenameGlyph />} label="Rename" onClick={() => run(onRename)} />
          <MenuRow icon={<ArchiveGlyph />} label="Archive" onClick={() => run(onArchive)} />
          <div className="menu-divider" />
          <MenuRow icon={<TrashGlyph />} label="Delete" onClick={() => run(onDelete)} danger />
        </div>
      )}
    </div>
  );
}

function MenuRow({
  icon,
  label,
  onClick,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      className="menu-item"
      onClick={onClick}
      style={danger ? { color: "#d64545" } : undefined}
    >
      {icon}
      <span style={{ flex: 1, textAlign: "left" }}>{label}</span>
    </button>
  );
}

function DotsGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="5" cy="12" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="19" cy="12" r="1.8" />
    </svg>
  );
}
function StarGlyph({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "var(--accent)" : "none"}>
      <path
        d="M12 3.5l2.6 5.5 6 .7-4.4 4.1 1.2 5.9-5.4-3-5.4 3 1.2-5.9L3.4 9.7l6-.7L12 3.5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function RenameGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M4 20l1-4L16 5l3 3L8 19l-4 1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function ArchiveGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="4" width="17" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 8v11h14V8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 12.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function TrashGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
