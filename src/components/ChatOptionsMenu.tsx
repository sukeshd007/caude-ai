import { useRef, useState } from "react";
import { useOutsideClose } from "../lib/useOutsideClose";
import ConfirmDialog from "./ConfirmDialog";

interface ChatOptionsMenuProps {
  chatTitle: string;
  onShare: () => void;
  onRename: () => void;
  onToggleStar: () => void;
  starred: boolean;
  onAddToProject: () => void;
  onAddToHome: () => void;
  onDelete: () => void;
}

export default function ChatOptionsMenu({
  chatTitle,
  onShare,
  onRename,
  onToggleStar,
  starred,
  onAddToProject,
  onAddToHome,
  onDelete,
}: ChatOptionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClose(ref, () => setOpen(false));

  function run(fn: () => void) {
    fn();
    setOpen(false);
  }

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button type="button" className="composer-icon-btn" aria-label="Chat options" onClick={() => setOpen((v) => !v)}>
        <DotsGlyph />
      </button>

      {open && (
        <div className="menu-popover" style={{ bottom: "auto", top: "calc(100% + 8px)", right: 0, left: "auto" }} role="menu">
          <div className="menu-chat-title">{chatTitle}</div>
          <div className="menu-divider" />
          <MenuRow icon={<ShareGlyph />} label="Share" onClick={() => run(onShare)} />
          <MenuRow icon={<RenameGlyph />} label="Rename" onClick={() => run(onRename)} />
          <MenuRow icon={<StarGlyph filled={starred} />} label="Star" onClick={() => run(onToggleStar)} />
          <MenuRow icon={<ProjectGlyph />} label="Add to project" onClick={() => run(onAddToProject)} />
          <MenuRow icon={<HomeGlyph />} label="Add to home" onClick={() => run(onAddToHome)} />
          <div className="menu-divider" />
          <MenuRow
            icon={<TrashGlyph />}
            label="Delete"
            onClick={() => {
              setOpen(false);
              setConfirmDeleteOpen(true);
            }}
            danger
          />
        </div>
      )}

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete conversation"
        message="Are you sure? This conversation will be gone for good."
        confirmLabel="Delete"
        onConfirm={() => {
          setConfirmDeleteOpen(false);
          onDelete();
        }}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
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
function ShareGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M6 12l12-7v5c-6 0-9 2-12 9 0-4 0-6 0-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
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
function ProjectGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h16M5 8l1.2 11h11.6L19 8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M4 8l1.5-3h13L20 8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function HomeGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M4 11l8-6 8 6v9h-5v-6H9v6H4v-9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function TrashGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
