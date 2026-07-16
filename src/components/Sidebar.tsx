import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  recentChats: { id: string; title: string }[];
}

export default function Sidebar({ open, onClose, recentChats }: SidebarProps) {
  const navigate = useNavigate();
  const { profile } = useAuth();

  function go(path: string) {
    navigate(path);
    onClose();
  }

  return (
    <>
      {open && <div className="sidebar-scrim" onClick={onClose} />}
      <aside className={`sidebar-drawer ${open ? "sidebar-drawer-open" : ""}`}>
        <div className="sidebar-header">
          <span className="wordmark" style={{ fontSize: 22 }}>
            <span className="wordmark-mark" style={{ width: 24, height: 24 }} />
            Caude
          </span>
        </div>

        <nav className="sidebar-nav">
          <SidebarLink icon={<PlusGlyph />} label="New chat" onClick={() => go("/chat")} accent />
          <SidebarLink icon={<ChatsGlyph />} label="Chats" onClick={() => go("/chats")} />
          <SidebarLink icon={<ProjectsGlyph />} label="Projects" onClick={() => go("/projects")} />
          <SidebarLink icon={<FilesGlyph />} label="Files" onClick={() => go("/files")} />
        </nav>

        {recentChats.length > 0 && (
          <div className="sidebar-recents">
            <div className="menu-section-label">Recents</div>
            {recentChats.slice(0, 6).map((c) => (
              <button key={c.id} type="button" className="sidebar-recent-item" onClick={() => go(`/chat/${c.id}`)}>
                {c.title}
              </button>
            ))}
          </div>
        )}

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="message-avatar user">
              {(profile?.displayName ?? profile?.email ?? "?").charAt(0).toUpperCase()}
            </div>
            <span style={{ fontSize: 13.5 }}>{profile?.displayName ?? profile?.email}</span>
          </div>
          <button type="button" className="composer-icon-btn" aria-label="Settings" onClick={() => go("/settings")}>
            <GearGlyph />
          </button>
        </div>
      </aside>
    </>
  );
}

function SidebarLink({
  icon,
  label,
  onClick,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  accent?: boolean;
}) {
  return (
    <button
      type="button"
      className="sidebar-link"
      onClick={onClick}
      style={accent ? { color: "var(--accent)" } : undefined}
    >
      {icon}
      {label}
    </button>
  );
}

function PlusGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function ChatsGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M20 12a7 7 0 01-10.4 6.1L5 19l1-3.6A7 7 0 1120 12z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function ProjectsGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h16M5 8l1.2 11h11.6L19 8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4 8l1.5-3h13L20 8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function FilesGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 3h8l5 5v13H6V3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function GearGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
