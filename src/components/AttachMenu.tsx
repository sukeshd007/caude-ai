import { useRef, useState } from "react";
import { useOutsideClose } from "../lib/useOutsideClose";
import Toggle from "./Toggle";

export type ToolAccessMode = "auto" | "on-demand" | "always";

interface AttachMenuProps {
  webSearchEnabled: boolean;
  onWebSearchChange: (v: boolean) => void;
  toolAccess: ToolAccessMode;
  onToolAccessChange: (v: ToolAccessMode) => void;
  onPickFiles: (kind: "camera" | "photos" | "files") => void;
}

type Panel = "root" | "tool-access" | "connectors";

export default function AttachMenu({
  webSearchEnabled,
  onWebSearchChange,
  toolAccess,
  onToolAccessChange,
  onPickFiles,
}: AttachMenuProps) {
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState<Panel>("root");
  const ref = useRef<HTMLDivElement>(null);
  useOutsideClose(ref, () => {
    setOpen(false);
    setPanel("root");
  });

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        type="button"
        aria-label="Add to chat"
        className="composer-icon-btn"
        onClick={() => setOpen((v) => !v)}
      >
        <PlusGlyph />
      </button>

      {open && (
        <div className="menu-popover" role="menu">
          {panel === "root" && (
            <>
              <div className="menu-section-label">Add to chat</div>
              <MenuItem icon={<CameraGlyph />} label="Camera" onClick={() => onPickFiles("camera")} />
              <MenuItem icon={<ImageGlyph />} label="Photos" onClick={() => onPickFiles("photos")} />
              <MenuItem icon={<FileGlyph />} label="Files" onClick={() => onPickFiles("files")} />

              <div className="menu-divider" />

              <div className="menu-row">
                <span className="menu-row-label">Web search</span>
                <Toggle checked={webSearchEnabled} onChange={onWebSearchChange} />
              </div>

              <MenuItem
                label="Tool access"
                trailing={<ChevronGlyph />}
                onClick={() => setPanel("tool-access")}
              />
              <MenuItem
                label="Connectors"
                trailing={<ChevronGlyph />}
                onClick={() => setPanel("connectors")}
              />
            </>
          )}

          {panel === "tool-access" && (
            <>
              <MenuItem label="← Back" onClick={() => setPanel("root")} muted />
              <div className="menu-divider" />
              <ToolAccessOption
                title="Auto"
                description="Caude decides what's needed for each message."
                active={toolAccess === "auto"}
                onClick={() => onToolAccessChange("auto")}
              />
              <ToolAccessOption
                title="On demand"
                description="Loads tools only when a message needs them. More messages, lower accuracy."
                active={toolAccess === "on-demand"}
                onClick={() => onToolAccessChange("on-demand")}
              />
              <ToolAccessOption
                title="Always available"
                description="Tools are ready from the start. Fewer messages, better accuracy."
                active={toolAccess === "always"}
                onClick={() => onToolAccessChange("always")}
              />
            </>
          )}

          {panel === "connectors" && (
            <>
              <MenuItem label="← Back" onClick={() => setPanel("root")} muted />
              <div className="menu-divider" />
              <div className="menu-empty">
                No connectors added yet. Connect an account to bring its data into
                chat.
              </div>
              <MenuItem label="Add a connector" onClick={() => {}} />
            </>
          )}
        </div>
      )}
    </div>
  );
}

function ToolAccessOption({
  title,
  description,
  active,
  onClick,
}: {
  title: string;
  description: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" className="tool-access-option" onClick={onClick} role="menuitemradio" aria-checked={active}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontWeight: 500, fontSize: 13 }}>{title}</span>
        {active && <CheckGlyph />}
      </div>
      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{description}</span>
    </button>
  );
}

function MenuItem({
  icon,
  label,
  trailing,
  onClick,
  muted,
}: {
  icon?: React.ReactNode;
  label: string;
  trailing?: React.ReactNode;
  onClick: () => void;
  muted?: boolean;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      className="menu-item"
      onClick={onClick}
      style={muted ? { color: "var(--text-muted)" } : undefined}
    >
      {icon}
      <span style={{ flex: 1, textAlign: "left" }}>{label}</span>
      {trailing}
    </button>
  );
}

function PlusGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function CameraGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h3l2-2h6l2 2h3v11H4V8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="13" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
function ImageGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8.5" cy="9.5" r="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M21 16l-5.5-5.5L7 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function FileGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M6 3h8l5 5v13H6V3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function ChevronGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function CheckGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 13l4 4L19 7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
