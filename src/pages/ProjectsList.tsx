import { useNavigate } from "react-router-dom";

const MOCK_PROJECTS = [{ id: "example", name: "Example", updated: "Edited 4 minutes ago" }];

export default function ProjectsList() {
  const navigate = useNavigate();

  return (
    <div className="list-page">
      <div className="list-page-topbar">
        <button className="composer-icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackGlyph />
        </button>
      </div>

      <h1 className="list-page-title">Projects</h1>

      <div className="field" style={{ padding: "0 20px" }}>
        <input placeholder="Search projects" />
      </div>

      {MOCK_PROJECTS.length === 0 ? (
        <div className="list-empty-state">
          <FolderGlyph />
          <p>Group related chats and documents into a project to keep them organized.</p>
        </div>
      ) : (
        <div className="list-page-items">
          {MOCK_PROJECTS.map((p) => (
            <button key={p.id} type="button" className="list-row" onClick={() => navigate(`/projects/${p.id}`)}>
              <span className="list-row-title">{p.name}</span>
              <span className="list-row-meta">{p.updated}</span>
            </button>
          ))}
        </div>
      )}

      <button type="button" className="fab">
        <PlusGlyph /> New project
      </button>
    </div>
  );
}

function BackGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function PlusGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function FolderGlyph() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-muted)" }}>
      <path d="M4 8h16M5 8l1.2 11h11.6L19 8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M4 8l1.5-3h13L20 8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
